import { defaultFallbackOutcome, isCancellationError, normalizeNodeFailure } from './error-handling'
import { StudioError } from './errors'
import type { ModelCallUsage } from './llm'
import { runNodeAttempts } from './node-runner'
import { compareValues, resolveTemplate } from './template'
import type { NodeExecutionInput, NodeExecutionOutcome } from './nodes'
import {
  STUDIO_LOOP_BODY_KINDS,
  STUDIO_LOOP_MAX_COUNT,
  type StudioNode,
  type StudioRunStep,
} from '../shared/workflow'

function cancelled(): StudioError {
  return new StudioError('运行已取消', 'RUN_CANCELLED', 499)
}

function addUsage(total: ModelCallUsage, next: ModelCallUsage | undefined): void {
  if (!next) return
  if (next.inputTokens === undefined && next.outputTokens === undefined && next.totalTokens === undefined) return
  total.inputTokens = (total.inputTokens ?? 0) + (next.inputTokens ?? 0)
  total.outputTokens = (total.outputTokens ?? 0) + (next.outputTokens ?? 0)
  total.totalTokens = (total.totalTokens ?? 0)
    + (next.totalTokens ?? ((next.inputTokens ?? 0) + (next.outputTokens ?? 0)))
}

function hasUsage(usage: ModelCallUsage): boolean {
  return usage.inputTokens !== undefined || usage.outputTokens !== undefined || usage.totalTokens !== undefined
}

function wrapRoundFailure(error: unknown, round: number, childTitle: string): StudioError {
  const normalized = normalizeNodeFailure(error)
  return new StudioError(
    `循环第 ${round + 1} 轮子节点「${childTitle}」失败：${normalized.message}`,
    normalized.code,
    normalized.status,
  )
}

/**
 * Execute a loop node: initialize typed loop variables, run the linear body
 * serially for up to loopCount rounds, write updated loop variables back between
 * rounds, and stop on an explicit loop-end step or matching break conditions.
 *
 * Loop variables are stored as text. A variable-assigner inside the body that
 * targets an initialized loop variable label updates that loop variable; other
 * variable writes still merge into the parent workflow variables.
 */
export async function executeLoopNode(exec: NodeExecutionInput): Promise<NodeExecutionOutcome> {
  const data = exec.node.data
  const loopId = exec.node.id
  const bodyOrder = data.bodyOrder ?? []
  if (bodyOrder.length === 0) {
    throw new StudioError('循环节点缺少子步骤', 'LOOP_BODY_EMPTY', 400)
  }
  const children: StudioNode[] = []
  for (const childId of bodyOrder) {
    const child = exec.nodes.find((node) => node.id === childId)
    if (!child || child.containerId !== loopId) {
      throw new StudioError(`循环体子节点不存在或归属错误：${childId}`, 'LOOP_BODY_INVALID', 400)
    }
    if (!(STUDIO_LOOP_BODY_KINDS as readonly string[]).includes(child.type)) {
      throw new StudioError(
        `循环体暂不支持「${child.data.title}」节点（${child.type}）；仅支持线性步骤`,
        'LOOP_BODY_UNSUPPORTED',
        400,
      )
    }
    if (child.data.errorStrategy === 'fail-branch') {
      throw new StudioError(
        `循环体子节点「${child.data.title}」暂不支持异常分支；请改用默认值或移除异常处理`,
        'LOOP_BODY_UNSUPPORTED',
        400,
      )
    }
    children.push(child)
  }

  const loopCount = typeof data.loopCount === 'number' && Number.isFinite(data.loopCount)
    ? Math.floor(data.loopCount)
    : 10
  if (loopCount < 1 || loopCount > STUDIO_LOOP_MAX_COUNT) {
    throw new StudioError(`循环次数必须为 1–${STUDIO_LOOP_MAX_COUNT}`, 'LOOP_COUNT_INVALID', 400)
  }

  // Initialize loop variables in declaration order; variable-mode initializers
  // may reference earlier loop variables, outer nodes, workflow variables or input.
  const loopVars: Record<string, string> = {}
  for (const variable of data.loopVariables ?? []) {
    if (variable.valueType === 'variable') {
      const value = resolveTemplate(variable.value, {
        input: exec.input,
        variables: { ...exec.variables, ...loopVars },
        outputs: {
          ...exec.outputs,
          [loopId]: { ...loopVars },
        },
      })
      loopVars[variable.label] = value
    } else {
      loopVars[variable.label] = variable.value
    }
  }
  const loopLabels = new Set(Object.keys(loopVars))
  const breakConditions = data.breakConditions ?? []
  const breakLogic = data.breakLogic === 'or' ? 'or' : 'and'

  const childSteps: StudioRunStep[] = []
  const totalUsage: ModelCallUsage = {}
  let roundsCompleted = 0
  let completedReason: 'loop_completed' | 'loop_break' = 'loop_completed'

  for (let round = 0; round < loopCount; round += 1) {
    if (exec.signal?.aborted) throw cancelled()
    const roundVariables: Record<string, string> = { ...exec.variables, ...loopVars }
    const roundOutputs: Record<string, Record<string, string>> = {
      ...exec.outputs,
      [loopId]: { ...loopVars, loop_round: String(round + 1), loop_index: String(round) },
    }
    let childInput = exec.input
    let reachedBreak = false
    const roundSteps: StudioRunStep[] = []
    const roundUsage: ModelCallUsage = {}

    for (const child of children) {
      if (exec.signal?.aborted) throw cancelled()
      const startedAt = Date.now()
      let attempt: Awaited<ReturnType<typeof runNodeAttempts>>
      try {
        attempt = await runNodeAttempts({
          node: child,
          input: childInput,
          variables: roundVariables,
          outputs: roundOutputs,
          nodes: exec.nodes,
          config: exec.config,
          ctx: exec.ctx,
          environmentVariables: exec.environmentVariables ?? [],
          ...(exec.signal ? { signal: exec.signal } : {}),
        })
      } catch (error) {
        if (exec.signal?.aborted) throw cancelled()
        const normalized = normalizeNodeFailure(error)
        if (isCancellationError(normalized)) throw normalized
        throw wrapRoundFailure(normalized, round, child.data.title)
      }
      if (exec.signal?.aborted) throw cancelled()

      let outcome: NodeExecutionOutcome
      let fallback: StudioRunStep['fallback']
      if (attempt.outcome) {
        outcome = attempt.outcome
      } else {
        const error = attempt.error ?? new StudioError('子节点执行失败', 'NODE_ERROR', 500)
        if (isCancellationError(error)) throw error
        if (child.data.errorStrategy === 'default-value') {
          const fallbackOutcome = defaultFallbackOutcome(child, error)
          outcome = { text: fallbackOutcome.text, fields: fallbackOutcome.fields }
          fallback = 'default-value'
        } else {
          throw wrapRoundFailure(error, round, child.data.title)
        }
      }
      const ms = Date.now() - startedAt
      roundOutputs[child.id] = { text: outcome.text, ...(outcome.fields ?? {}) }
      const step: StudioRunStep = {
        nodeId: child.id,
        nodeType: child.type,
        title: child.data.title,
        input: childInput,
        output: outcome.text,
        ms,
        loopId,
        loopIndex: round,
        loopLength: loopCount,
      }
      if (outcome.fields && Object.keys(outcome.fields).length > 0) step.fields = { ...outcome.fields }
      if (outcome.provider) step.provider = outcome.provider
      if (outcome.model) step.model = outcome.model
      if (attempt.retries > 0) step.retries = attempt.retries
      if (fallback) step.fallback = fallback
      roundSteps.push(step)
      addUsage(roundUsage, outcome.usage)
      childInput = outcome.text

      // A variable-assigner in this round may have updated a loop variable.
      // Make that write visible to later body steps immediately.
      const loopOutput = roundOutputs[loopId]
      if (loopOutput) {
        for (const label of loopLabels) {
          if (typeof roundVariables[label] === 'string') loopOutput[label] = roundVariables[label]
        }
      }
      if (child.type === 'loop-end') {
        reachedBreak = true
        break
      }
    }

    // Commit successful round results. Aborted/failed rounds throw before this.
    for (const label of loopLabels) {
      if (typeof roundVariables[label] === 'string') loopVars[label] = roundVariables[label]
    }
    for (const [name, value] of Object.entries(roundVariables)) {
      if (!loopLabels.has(name)) exec.variables[name] = value
    }
    const loopOutput = roundOutputs[loopId]
    if (loopOutput) {
      for (const label of loopLabels) loopOutput[label] = loopVars[label] ?? ''
      loopOutput.loop_round = String(round + 1)
      loopOutput.loop_index = String(round)
    }
    childSteps.push(...roundSteps)
    addUsage(totalUsage, roundUsage)
    roundsCompleted = round + 1

    let conditionBreak = false
    if (!reachedBreak && breakConditions.length > 0) {
      const context = {
        input: exec.input,
        variables: { ...exec.variables, ...loopVars },
        outputs: roundOutputs,
      }
      const results = breakConditions.map((condition) => {
        const left = resolveTemplate(condition.left ?? '', context)
        const right = resolveTemplate(condition.right ?? '', context)
        return compareValues(left, condition.operator, right)
      })
      conditionBreak = breakLogic === 'or' ? results.some(Boolean) : results.every(Boolean)
    }
    if (reachedBreak || conditionBreak) {
      completedReason = 'loop_break'
      break
    }
    if (roundsCompleted >= loopCount) {
      completedReason = 'loop_completed'
      break
    }
  }

  const outputObject: Record<string, string> = { ...loopVars, loop_round: String(roundsCompleted) }
  const text = JSON.stringify(outputObject)
  return {
    text,
    fields: {
      ...outputObject,
      loop_count: String(loopCount),
      completed_reason: completedReason,
      output: text,
      ...(hasUsage(totalUsage) ? {
        inputTokens: String(totalUsage.inputTokens ?? 0),
        outputTokens: String(totalUsage.outputTokens ?? 0),
        ...(typeof totalUsage.totalTokens === 'number' ? { totalTokens: String(totalUsage.totalTokens) } : {}),
      } : {}),
    },
    ...(childSteps.length > 0 ? { childSteps } : {}),
    ...(hasUsage(totalUsage) ? { usage: totalUsage } : {}),
  }
}
