import { defaultFallbackOutcome, isCancellationError, normalizeNodeFailure } from './error-handling'
import { StudioError } from './errors'
import type { ModelCallUsage } from './llm'
import { runNodeAttempts } from './node-runner'
import { resolveTemplate } from './template'
import type { NodeExecutionInput, NodeExecutionOutcome } from './nodes'
import {
  STUDIO_ITERATION_BODY_KINDS,
  STUDIO_ITERATION_MAX_ITEMS,
  STUDIO_ITERATION_MAX_PARALLEL,
  type StudioNode,
  type StudioRunStep,
} from '../shared/workflow'

interface RoundSuccess {
  ok: true
  index: number
  output: string | null
  steps: StudioRunStep[]
  variables: Record<string, string>
  usage?: ModelCallUsage
}

function cancelled(): StudioError {
  return new StudioError('运行已取消', 'RUN_CANCELLED', 499)
}

function itemText(item: unknown): string {
  if (typeof item === 'string') return item
  if (item === null || item === undefined) return item === null ? 'null' : ''
  if (typeof item === 'number' || typeof item === 'boolean') return String(item)
  try {
    return JSON.stringify(item) ?? ''
  } catch {
    return String(item)
  }
}

function parseItems(raw: string): unknown[] {
  const text = raw.trim()
  if (text === '') return []
  let parsed: unknown
  try {
    parsed = JSON.parse(text)
  } catch {
    throw new StudioError('迭代输入必须解析为 JSON 数组', 'ITERATION_INPUT_NOT_ARRAY', 400)
  }
  if (!Array.isArray(parsed)) {
    throw new StudioError('迭代输入必须解析为 JSON 数组', 'ITERATION_INPUT_NOT_ARRAY', 400)
  }
  if (parsed.length > STUDIO_ITERATION_MAX_ITEMS) {
    throw new StudioError(
      `迭代输入项过多（${parsed.length}，上限 ${STUDIO_ITERATION_MAX_ITEMS}）`,
      'ITERATION_TOO_MANY_ITEMS',
      400,
    )
  }
  return parsed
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

function wrapRoundFailure(error: unknown, index: number, childTitle?: string): StudioError {
  const normalized = normalizeNodeFailure(error)
  const where = childTitle ? `子节点「${childTitle}」` : '子节点'
  return new StudioError(
    `迭代第 ${index + 1} 项${where}失败：${normalized.message}`,
    normalized.code,
    normalized.status,
  )
}

function flattenRoundOutputs(outputs: unknown[]): unknown[] | undefined {
  const nonNull = outputs.filter((value) => value !== null)
  if (nonNull.length === 0) return undefined
  const flattened: unknown[] = []
  for (const value of nonNull) {
    if (typeof value !== 'string') return undefined
    const text = value.trim()
    if (!text.startsWith('[')) return undefined
    try {
      const parsed: unknown = JSON.parse(text)
      if (!Array.isArray(parsed)) return undefined
      flattened.push(...parsed)
    } catch {
      return undefined
    }
  }
  return flattened
}

/**
 * Execute an iteration node: parse its input array, run the linear body for
 * every item (serial or with a bounded concurrency window), and collect one
 * selected output per item. Child node attempts keep their own retry and
 * default-value handling. Streaming events for child steps are intentionally
 * not emitted by this first iteration implementation; the returned
 * `childSteps` are appended to the run result by the engine.
 */
export async function executeIterationNode(exec: NodeExecutionInput): Promise<NodeExecutionOutcome> {
  const data = exec.node.data
  const iterationId = exec.node.id
  const bodyOrder = data.bodyOrder ?? []

  if (bodyOrder.length === 0) {
    throw new StudioError('迭代节点缺少子步骤', 'ITERATION_BODY_EMPTY', 400)
  }
  const childIds = new Set(bodyOrder)
  const children: StudioNode[] = []
  for (const childId of bodyOrder) {
    const child = exec.nodes.find((node) => node.id === childId)
    if (!child || child.containerId !== iterationId) {
      throw new StudioError(`迭代体子节点不存在或归属错误：${childId}`, 'ITERATION_BODY_INVALID', 400)
    }
    if (!(STUDIO_ITERATION_BODY_KINDS as readonly string[]).includes(child.type)) {
      throw new StudioError(
        `迭代体暂不支持「${child.data.title}」节点（${child.type}）；仅支持顺序执行的普通节点`,
        'ITERATION_BODY_UNSUPPORTED',
        400,
      )
    }
    if (child.data.errorStrategy === 'fail-branch') {
      throw new StudioError(
        `迭代体子节点「${child.data.title}」暂不支持异常分支；请改用默认值或移除异常处理`,
        'ITERATION_BODY_UNSUPPORTED',
        400,
      )
    }
    children.push(child)
  }
  // Any other node claiming this iteration is ignored by bodyOrder, which
  // keeps execution deterministic; normalization already appends orphans.

  const outputNodeId = typeof data.outputNodeId === 'string' ? data.outputNodeId.trim() : ''
  if (outputNodeId === '') {
    throw new StudioError('迭代节点未配置输出变量', 'ITERATION_OUTPUT_REQUIRED', 400)
  }
  if (!childIds.has(outputNodeId)) {
    throw new StudioError(
      `迭代输出节点不属于当前迭代体：${outputNodeId}`,
      'ITERATION_OUTPUT_NOT_FOUND',
      400,
    )
  }
  const outputField = typeof data.outputField === 'string' && data.outputField.trim() !== ''
    ? data.outputField.trim()
    : 'text'

  const sourceTemplate = typeof data.iteratorSource === 'string' && data.iteratorSource.trim() !== ''
    ? data.iteratorSource
    : '{{input}}'
  const source = resolveTemplate(sourceTemplate, {
    input: exec.input,
    variables: exec.variables,
    outputs: exec.outputs,
  })
  const items = parseItems(source)
  const total = items.length

  const runRound = async (index: number): Promise<RoundSuccess> => {
    if (exec.signal?.aborted) throw cancelled()
    const item = items[index]
    const itemString = itemText(item)
    const roundVariables: Record<string, string> = { ...exec.variables }
    const roundOutputs: Record<string, Record<string, string>> = {
      ...exec.outputs,
      [iterationId]: { text: itemString, item: itemString, index: String(index) },
    }
    let childInput = itemString
    const steps: StudioRunStep[] = []
    const usage: ModelCallUsage = {}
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
        throw wrapRoundFailure(normalized, index, child.data.title)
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
          throw wrapRoundFailure(error, index, child.data.title)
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
        iterationId,
        iterationIndex: index,
        iterationLength: total,
      }
      if (outcome.fields && Object.keys(outcome.fields).length > 0) step.fields = { ...outcome.fields }
      if (outcome.provider) step.provider = outcome.provider
      if (outcome.model) step.model = outcome.model
      if (attempt.retries > 0) step.retries = attempt.retries
      if (fallback) step.fallback = fallback
      steps.push(step)
      addUsage(usage, outcome.usage)
      childInput = outcome.text
    }

    const selected = roundOutputs[outputNodeId]
    let output: string | null = null
    if (selected) {
      const value = selected[outputField]
      output = typeof value === 'string' ? value : null
    }
    return {
      ok: true,
      index,
      output,
      steps,
      variables: roundVariables,
      ...(hasUsage(usage) ? { usage } : {}),
    }
  }

  // Run all items. Serial mode shares variable writes from one item to the
  // next; parallel mode starts every item from the parent snapshot and merges
  // successful rounds in input-index order after all workers settle.
  const parallel = data.isParallel === true
  const requestedParallel = typeof data.parallelNums === 'number' && Number.isFinite(data.parallelNums)
    ? Math.floor(data.parallelNums)
    : 10
  const concurrency = parallel
    ? Math.max(1, Math.min(STUDIO_ITERATION_MAX_PARALLEL, requestedParallel))
    : 1
  const results: Array<RoundSuccess | undefined> = new Array(total)
  const failedIndexes = new Set<number>()

  if (!parallel) {
    for (let index = 0; index < total; index += 1) {
      if (exec.signal?.aborted) throw cancelled()
      try {
        const result = await runRound(index)
        results[index] = result
        for (const [name, value] of Object.entries(result.variables)) {
          exec.variables[name] = value
        }
      } catch (error) {
        if (exec.signal?.aborted) throw cancelled()
        const normalized = normalizeNodeFailure(error)
        if (isCancellationError(normalized)) throw normalized
        failedIndexes.add(index)
        if ((data.errorHandleMode ?? 'terminated') === 'terminated') throw normalized
      }
    }
  } else {
    let nextIndex = 0
    let terminatedStop = false
    let firstFailure: StudioError | undefined
    const worker = async (): Promise<void> => {
      while (true) {
        if (exec.signal?.aborted) return
        if (terminatedStop) return
        const index = nextIndex
        nextIndex += 1
        if (index >= total) return
        try {
          const result = await runRound(index)
          results[index] = result
        } catch (error) {
          if (exec.signal?.aborted) return
          const normalized = normalizeNodeFailure(error)
          if (isCancellationError(normalized)) return
          failedIndexes.add(index)
          if ((data.errorHandleMode ?? 'terminated') === 'terminated') {
            if (!firstFailure) firstFailure = normalized
            terminatedStop = true
            return
          }
        }
      }
    }
    await Promise.all(Array.from({ length: Math.min(concurrency, total) }, () => worker()))
    if (exec.signal?.aborted) throw cancelled()
    if (firstFailure) throw firstFailure
    for (let index = 0; index < total; index += 1) {
      const result = results[index]
      if (result?.ok) {
        for (const [name, value] of Object.entries(result.variables)) {
          exec.variables[name] = value
        }
      }
    }
  }

  const mode = data.errorHandleMode ?? 'terminated'
  const roundOutputs: unknown[] = []
  const childSteps: StudioRunStep[] = []
  const usage: ModelCallUsage = {}
  for (let index = 0; index < total; index += 1) {
    const result = results[index]
    if (result?.ok) {
      roundOutputs.push(result.output)
      childSteps.push(...result.steps)
      addUsage(usage, result.usage)
      continue
    }
    if (mode === 'continue-on-error') roundOutputs.push(null)
    // remove-abnormal-output: omit the whole item output.
  }

  const flattened = data.flattenOutput !== false ? flattenRoundOutputs(roundOutputs) : undefined
  const output = flattened ?? roundOutputs
  const text = JSON.stringify(output)
  return {
    text,
    fields: {
      output: text,
      iteration_length: String(total),
      failed: String(failedIndexes.size),
      succeeded: String(total - failedIndexes.size),
      ...(hasUsage(usage) ? {
        inputTokens: String(usage.inputTokens ?? 0),
        outputTokens: String(usage.outputTokens ?? 0),
        ...(typeof usage.totalTokens === 'number' ? { totalTokens: String(usage.totalTokens) } : {}),
      } : {}),
    },
    ...(childSteps.length > 0 ? { childSteps } : {}),
    ...(hasUsage(usage) ? { usage } : {}),
  }
}
