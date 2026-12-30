import { StudioError } from './errors'
import type { NodeExecutionOutcome } from './nodes'
import { runNodeAttempts } from './node-runner'
import { defaultFallbackOutcome, failBranchOutcome, isCancellationError } from './error-handling'
import { humanPromptBase, submitHumanInput, type HumanPauseRequest } from './human-input'
import type { StudioHostConfig } from './storage'
import type { StudioRunEvent } from '../shared/run-events'
import { isRootNodeKind, isTriggerNodeKind, triggerTypeOfKind } from '../shared/workflow'
import type {
  StudioEdge,
  StudioErrorStrategy,
  StudioHumanInputPrompt,
  StudioHumanResumeCheckpoint,
  StudioNode,
  StudioRunResult,
  StudioRunStep,
  StudioTriggerContext,
  StudioWorkflow,
} from '../shared/workflow'

interface GraphIndex {
  byId: Map<string, StudioNode>
  outgoing: Map<string, StudioEdge[]>
  incoming: Map<string, StudioEdge[]>
  roots: StudioNode[]
}

function invalid(message: string): StudioError {
  return new StudioError(message, 'INVALID_GRAPH', 400)
}

function cancelled(): StudioError {
  return new StudioError('运行已取消', 'RUN_CANCELLED', 499)
}

export function summarizeOutputs(outputs: Record<string, unknown>): string {
  const keys = Object.keys(outputs)
  if (keys.length === 1) {
    const value = outputs[keys[0] as string]
    return typeof value === 'string' ? value : JSON.stringify(value)
  }
  return JSON.stringify(outputs)
}

/** Display name of a terminal node kind (Output or Answer), used in validation messages. */
function terminalLabel(node: StudioNode): string {
  return node.type === 'answer' ? '回答' : '输出'
}

function isTerminal(node: StudioNode): boolean {
  return node.type === 'end' || node.type === 'answer'
}

function edgeHandle(edge: StudioEdge): string {
  return typeof edge.sourceHandle === 'string' && edge.sourceHandle !== '' ? edge.sourceHandle : 'out'
}

function requireOutgoing(index: GraphIndex, node: StudioNode, handle: string): StudioEdge {
  const edges = (index.outgoing.get(node.id) ?? []).filter((edge) => edgeHandle(edge) === handle)
  if (edges.length !== 1) {
    throw invalid(`节点「${node.data.title}」需要恰好一条「${handle}」出线，当前 ${edges.length} 条`)
  }
  return edges[0]
}

/**
 * Validate the deterministic-path graph and return its adjacency index.
 * Terminals are `end` (Output) and `answer` nodes: the graph needs at least one of
 * them (multiple terminal branches are allowed), each terminal needs at least
 * one incoming edge and must not have outgoing edges.
 * The executor follows one active branch (if-else true/false or one
 * question-classifier class); inactive branches are validated structurally but
 * not executed.
 */
function buildIndex(workflow: StudioWorkflow): GraphIndex {
  const allNodes = workflow.workflow.graph.nodes
  // Iteration body nodes are stored in the same node list but owned by an
  // iteration container. The top-level path runs only over unowned nodes.
  const nodes = allNodes.filter((node) => !node.containerId)
  const childIds = new Set(allNodes.filter((node) => node.containerId).map((node) => node.id))
  const edges = workflow.workflow.graph.edges
  const byId = new Map<string, StudioNode>()
  for (const node of nodes) {
    if (byId.has(node.id)) throw invalid(`节点 id 重复：${node.id}`)
    byId.set(node.id, node)
  }
  const normalStarts = nodes.filter((node) => node.type === 'start')
  const triggerRoots = nodes.filter((node) => isTriggerNodeKind(node.type))
  if (normalStarts.length > 0 && triggerRoots.length > 0) {
    throw invalid('触发器节点不能与「开始」节点共存')
  }
  if (normalStarts.length > 1) throw invalid('工作流最多只能有一个「开始」节点')
  const starts = [...normalStarts, ...triggerRoots]
  const terminals = nodes.filter(isTerminal)
  if (starts.length === 0) throw invalid('工作流需要一个「开始」节点或触发器节点')
  if (terminals.length === 0) throw invalid('工作流至少需要一个「输出」或「回答」节点')

  const outgoing = new Map<string, StudioEdge[]>()
  const incoming = new Map<string, StudioEdge[]>()
  for (const edge of edges) {
    if (childIds.has(edge.source) || childIds.has(edge.target)) {
      throw invalid('迭代/循环体内子节点暂不支持显式连线；请在容器节点中配置顺序步骤')
    }
    const source = byId.get(edge.source)
    const target = byId.get(edge.target)
    if (!source || !target) throw invalid(`连线引用了不存在的节点：${edge.source} → ${edge.target}`)
    if (edge.source === edge.target) throw invalid('不允许自环连线')
    if (isTerminal(source)) throw invalid(`「${terminalLabel(source)}」节点不能有出线`)
    const validTargetHandle = edge.targetHandle === null || edge.targetHandle === undefined || edge.targetHandle === '' || edge.targetHandle === 'in'
    if (!validTargetHandle) throw invalid(`不支持的入线句柄：${String(edge.targetHandle)}`)
    if (source.type === 'if-else') {
      if (edge.sourceHandle !== 'true' && edge.sourceHandle !== 'false') {
        throw invalid(`条件分支「${source.data.title}」的出线必须来自 true 或 false 出口`)
      }
    } else if (source.type === 'question-classifier') {
      const classIds = new Set((source.data.classes ?? []).map((item) => item.id))
      const handle = edge.sourceHandle ?? ''
      if (!classIds.has(handle)) {
        throw invalid(`问题分类器「${source.data.title}」的出线必须来自某个分类`)
      }
    } else if (source.type === 'human-input') {
      const actionIds = new Set((source.data.humanActions ?? []).map((item) => item.id))
      const handle = edge.sourceHandle ?? ''
      if (!actionIds.has(handle)) {
        throw invalid(`人工介入节点「${source.data.title}」的出线必须来自某个动作按钮`)
      }
    } else {
      const handle = edgeHandle(edge)
      const failBranchAllowed = handle === 'fail-branch' && source.data.errorStrategy === 'fail-branch'
      if (handle !== 'out' && !failBranchAllowed) {
        throw invalid(`节点「${source.data.title}」不支持名为「${handle}」的出线`)
      }
    }
    outgoing.set(edge.source, [...(outgoing.get(edge.source) ?? []), edge])
    incoming.set(edge.target, [...(incoming.get(edge.target) ?? []), edge])
  }

  const index: GraphIndex = { byId, outgoing, incoming, roots: starts }
  for (const node of nodes) {
    const inEdges = incoming.get(node.id) ?? []
    if (node.type === 'start' || isTriggerNodeKind(node.type)) {
      if (inEdges.length !== 0) {
        throw invalid(node.type === 'start' ? '「开始」节点不能有入线' : `触发器节点「${node.data.title}」不能有入线`)
      }
      requireOutgoing(index, node, 'out')
    } else if (isTerminal(node)) {
      if (inEdges.length === 0) throw invalid(`「${terminalLabel(node)}」节点至少需要一条入线`)
    } else if (node.type === 'if-else') {
      if (inEdges.length === 0) throw invalid(`节点「${node.data.title}」缺少入线`)
      requireOutgoing(index, node, 'true')
      requireOutgoing(index, node, 'false')
    } else if (node.type === 'question-classifier') {
      if (inEdges.length === 0) throw invalid(`节点「${node.data.title}」缺少入线`)
      const classes = node.data.classes ?? []
      if (classes.length === 0) throw invalid(`问题分类器「${node.data.title}」缺少分类`)
      const outEdges = outgoing.get(node.id) ?? []
      if (outEdges.length === 0) throw invalid(`问题分类器「${node.data.title}」至少需要一条分类出线`)
      for (const item of classes) {
        const matched = outEdges.filter((edge) => edge.sourceHandle === item.id)
        if (matched.length > 1) {
          throw invalid(`问题分类器「${node.data.title}」的分类「${item.label}」最多只能有一条出线`)
        }
      }
    } else if (node.type === 'human-input') {
      if (inEdges.length === 0) throw invalid(`节点「${node.data.title}」缺少入线`)
      const actions = node.data.humanActions ?? []
      if (actions.length === 0) throw invalid(`人工介入节点「${node.data.title}」缺少动作按钮`)
      const outEdges = outgoing.get(node.id) ?? []
      if (outEdges.length === 0) throw invalid(`人工介入节点「${node.data.title}」至少需要一条动作出线`)
      for (const action of actions) {
        const matched = outEdges.filter((edge) => edge.sourceHandle === action.id)
        if (matched.length > 1) {
          throw invalid(`人工介入节点「${node.data.title}」的动作「${action.title}」最多只能有一条出线`)
        }
      }
    } else {
      if (inEdges.length === 0) throw invalid(`节点「${node.data.title}」缺少入线`)
      requireOutgoing(index, node, 'out')
      if (node.data.errorStrategy === 'fail-branch') requireOutgoing(index, node, 'fail-branch')
    }
  }

  // Every node must be reachable from a start/trigger root.
  const reachable = new Set<string>()
  const queue = starts.map((node) => node.id)
  while (queue.length > 0) {
    const id = queue.shift() as string
    if (reachable.has(id)) continue
    reachable.add(id)
    for (const edge of outgoing.get(id) ?? []) queue.push(edge.target)
  }
  for (const node of nodes) {
    if (!reachable.has(node.id)) throw invalid(`节点「${node.data.title}」从「开始」或触发器不可达`)
  }

  // The whole graph must be acyclic (including inactive branches).
  const color = new Map<string, 0 | 1 | 2>()
  const visit = (id: string): void => {
    color.set(id, 1)
    for (const edge of outgoing.get(id) ?? []) {
      const state = color.get(edge.target) ?? 0
      if (state === 1) throw invalid('工作流存在环')
      if (state === 0) visit(edge.target)
    }
    color.set(id, 2)
  }
  for (const root of starts) {
    if ((color.get(root.id) ?? 0) === 0) visit(root.id)
  }

  return index
}

/**
 * Execute the deterministic path from Start to a terminal (End or Answer). Each node's primary text
 * output becomes the next node's upstream input; if-else picks true or false.
 * Variables assigned by variable-assigner nodes live for the whole run.
 *
 * `options.stopAtNodeId` enables a preview/debug run ("run to this node"): the
 * run still starts from Start and follows the real active path, but returns
 * right after the target node completes (result carries `stoppedAt`) and the
 * remaining nodes are not executed. Calling with 4 or 5 arguments behaves
 * exactly as before.
 *
 * `options.signal` cancels the run: an already-aborted signal fails immediately
 * (no node events, no node execution); otherwise the signal is re-checked at
 * every node boundary (before each node, after it returns) and forwarded to
 * each node executor. A cancellation throws RUN_CANCELLED (499) instead of
 * run-end and is never wrapped as a node failure. Cancellation takes priority
 * over preview semantics when both are present.
 */
export async function runWorkflow(
  ctx: { get(name: string): unknown },
  config: StudioHostConfig,
  workflow: StudioWorkflow,
  requestedInput?: string,
  onEvent?: (event: StudioRunEvent) => void,
  options?: {
    stopAtNodeId?: string
    signal?: AbortSignal
    /** Root to start from when a workflow has trigger roots (or to pick Start explicitly). */
    startNodeId?: string
    /** Context for a trigger root run; omitted for manual /run calls. */
    trigger?: StudioTriggerContext
    onPause?: (request: HumanPauseRequest) => Promise<StudioHumanInputPrompt> | StudioHumanInputPrompt
    resume?: {
      checkpoint: StudioHumanResumeCheckpoint
      actionId: string
      values: Record<string, unknown>
    }
  },
): Promise<StudioRunResult> {
  const signal = options?.signal
  if (signal?.aborted) throw cancelled()
  const emit = (event: StudioRunEvent): void => {
    onEvent?.(event)
  }
  emit({ type: 'run-start', at: Date.now() })
  let index: GraphIndex
  try {
    index = buildIndex(workflow)
  } catch (error) {
    if (error instanceof StudioError) throw error
    throw invalid(error instanceof Error ? error.message : String(error))
  }
  const stopAtNodeId = typeof options?.stopAtNodeId === 'string' && options.stopAtNodeId !== ''
    ? options.stopAtNodeId
    : undefined
  if (stopAtNodeId !== undefined && !index.byId.has(stopAtNodeId)) {
    const child = workflow.workflow.graph.nodes.find((node) => node.id === stopAtNodeId)
    if (child?.containerId) {
      throw new StudioError(
        `目标节点「${child.data.title}」位于迭代/循环体内，暂不支持运行到此子步骤`,
        'PREVIEW_TARGET_NOT_REACHED',
        400,
      )
    }
    throw new StudioError(`目标节点不存在：${stopAtNodeId}`, 'PREVIEW_TARGET_NOT_FOUND', 400)
  }

  const requestedRootId = typeof options?.startNodeId === 'string' && options.startNodeId !== ''
    ? options.startNodeId
    : undefined
  let root = index.roots[0]
  if (requestedRootId !== undefined) {
    const found = index.roots.find((node) => node.id === requestedRootId)
    if (!found) {
      throw new StudioError(`起始节点不是工作流根节点：${requestedRootId}`, 'START_NODE_NOT_FOUND', 400)
    }
    root = found
  }
  const triggerType = triggerTypeOfKind(root.type)
  const triggerContext: StudioTriggerContext | undefined = triggerType !== undefined
    ? {
        nodeId: root.id,
        type: triggerType,
        source: options?.trigger?.source ?? 'manual',
        firedAt: options?.trigger?.firedAt ?? new Date().toISOString(),
        ...(options?.trigger?.scheduledAt !== undefined ? { scheduledAt: options.trigger.scheduledAt } : {}),
        ...(options?.trigger?.payload !== undefined ? { payload: options.trigger.payload } : {}),
      }
    : undefined
  let current: StudioNode | undefined = root
  let input = root.type === 'start'
    ? (typeof requestedInput === 'string' ? requestedInput : (root.data.input ?? ''))
    : ''
  const outputs: Record<string, Record<string, string>> = {}
  const resultOutputs: Record<string, unknown> = {}
  const variables: Record<string, string> = {}
  const steps: StudioRunStep[] = []
  const visited = new Set<string>()
  let inputTokens = 0
  let outputTokens = 0
  let totalTokens = 0
  let hasUsage = false
  let order = 0
  let resumingHuman = false
  const resume = options?.resume
  if (resume !== undefined) {
    if (stopAtNodeId !== undefined) {
      throw new StudioError('人工介入恢复不支持运行到节点/预览', 'HUMAN_INPUT_PREVIEW_UNSUPPORTED', 400)
    }
    const checkpoint = resume.checkpoint
    const resumedNode = index.byId.get(checkpoint.nodeId)
    if (!resumedNode || resumedNode.type !== 'human-input') {
      throw new StudioError('人工介入恢复点无效：目标不是人工介入节点', 'HUMAN_PAUSE_INVALID', 400)
    }
    if (
      !Array.isArray(checkpoint.steps)
      || !Array.isArray(checkpoint.visited)
      || typeof checkpoint.order !== 'number'
      || typeof checkpoint.input !== 'string'
      || checkpoint.outputs === null
      || typeof checkpoint.outputs !== 'object'
      || checkpoint.variables === null
      || typeof checkpoint.variables !== 'object'
    ) {
      throw new StudioError('人工介入恢复点损坏', 'HUMAN_PAUSE_INVALID', 400)
    }
    current = resumedNode
    input = checkpoint.input
    Object.assign(outputs, JSON.parse(JSON.stringify(checkpoint.outputs)) as Record<string, Record<string, string>>)
    Object.assign(resultOutputs, JSON.parse(JSON.stringify(checkpoint.resultOutputs ?? {})) as Record<string, unknown>)
    Object.assign(variables, checkpoint.variables)
    steps.push(...JSON.parse(JSON.stringify(checkpoint.steps)) as StudioRunStep[])
    for (const id of checkpoint.visited) visited.add(id)
    order = checkpoint.order
    inputTokens = checkpoint.usage?.inputTokens ?? 0
    outputTokens = checkpoint.usage?.outputTokens ?? 0
    totalTokens = checkpoint.usage?.totalTokens ?? 0
    hasUsage = checkpoint.usage?.hasUsage === true
    resumingHuman = true
  }

  while (current) {
    if (signal?.aborted) throw cancelled()
    // A Human Input node pauses before it is added to the visited/order state;
    // the checkpoint therefore describes the state immediately before the node.
    // The node-start event is still emitted now so live clients mark the node
    // as waiting. On resume the loop starts at the same node and emits
    // node-start again with the same 1-based index.
    if (current.type === 'human-input' && !resumingHuman) {
      if (stopAtNodeId !== undefined) {
        throw new StudioError(
          `目标路径包含人工介入节点「${current.data.title}」，暂不支持运行到节点/预览`,
          'HUMAN_INPUT_PREVIEW_UNSUPPORTED',
          400,
        )
      }
      const node = current
      const pauseOrder = order + 1
      emit({ type: 'node-start', at: Date.now(), nodeId: node.id, nodeType: node.type, title: node.data.title, index: pauseOrder })
      const context = { input, variables, outputs }
      let base: ReturnType<typeof humanPromptBase>
      try {
        base = humanPromptBase(node, context)
      } catch (error) {
        if (signal?.aborted) throw cancelled()
        if (error instanceof StudioError) {
          throw new StudioError(`节点「${node.data.title}」失败：${error.message}`, error.code, error.status)
        }
        const message = error instanceof Error ? error.message : String(error)
        throw new StudioError(`节点「${node.data.title}」失败：${message}`, 'NODE_ERROR', 500)
      }
      if (!options?.onPause) {
        throw new StudioError('人工介入节点需要暂停持久化支持', 'HUMAN_INPUT_UNAVAILABLE', 500)
      }
      const checkpoint: StudioHumanResumeCheckpoint = {
        nodeId: node.id,
        input,
        outputs: JSON.parse(JSON.stringify(outputs)) as Record<string, Record<string, string>>,
        resultOutputs: JSON.parse(JSON.stringify(resultOutputs)) as Record<string, unknown>,
        variables: { ...variables },
        steps: JSON.parse(JSON.stringify(steps)) as StudioRunStep[],
        visited: [...visited],
        order,
        usage: { inputTokens, outputTokens, totalTokens, hasUsage },
      }
      let prompt: StudioHumanInputPrompt
      try {
        prompt = await options.onPause({
          nodeId: node.id,
          nodeTitle: node.data.title,
          ...base,
          checkpoint,
        })
      } catch (error) {
        if (signal?.aborted) throw cancelled()
        if (error instanceof StudioError) {
          throw new StudioError(`节点「${node.data.title}」失败：${error.message}`, error.code, error.status)
        }
        const message = error instanceof Error ? error.message : String(error)
        throw new StudioError(`节点「${node.data.title}」失败：${message}`, 'HUMAN_PAUSE_SAVE_FAILED', 500)
      }
      if (!prompt || typeof prompt.pauseId !== 'string' || prompt.pauseId === '') {
        throw new StudioError('人工介入暂停记录无效', 'HUMAN_PAUSE_INVALID', 500)
      }
      if (signal?.aborted) throw cancelled()
      const result: StudioRunResult = {
        output: steps.length > 0 ? steps[steps.length - 1].output : input,
        steps,
        variables,
        ...(Object.keys(resultOutputs).length > 0 ? { outputs: resultOutputs } : {}),
        ...(hasUsage ? { usage: { inputTokens, outputTokens, totalTokens } } : {}),
        paused: prompt,
      }
      emit({ type: 'run-paused', at: Date.now(), pause: prompt })
      return result
    }
    if (visited.has(current.id)) throw invalid('工作流存在环')
    visited.add(current.id)
    const node = current
    order += 1
    emit({ type: 'node-start', at: Date.now(), nodeId: node.id, nodeType: node.type, title: node.data.title, index: order })
    const startedAt = Date.now()
    let attempt: Awaited<ReturnType<typeof runNodeAttempts>>
    if (node.type === 'human-input') {
      if (!resume || !resumingHuman) throw invalid(`人工介入节点「${node.data.title}」缺少恢复数据`)
      resumingHuman = false
      try {
        attempt = {
          outcome: submitHumanInput(node, resume.actionId, resume.values, { input, variables, outputs }),
          retries: 0,
        }
      } catch (error) {
        if (signal?.aborted) throw cancelled()
        if (error instanceof StudioError) {
          throw new StudioError(`节点「${node.data.title}」失败：${error.message}`, error.code, error.status)
        }
        const message = error instanceof Error ? error.message : String(error)
        throw new StudioError(`节点「${node.data.title}」失败：${message}`, 'NODE_ERROR', 500)
      }
    } else {
      try {
        attempt = await runNodeAttempts({
          node,
          input,
          variables,
          outputs,
          nodes: workflow.workflow.graph.nodes,
          config,
          ctx,
          environmentVariables: workflow.workflow.environmentVariables ?? [],
          ...(triggerContext && node.id === root.id ? { trigger: triggerContext } : {}),
          ...(onEvent ? { emit } : {}),
          ...(signal ? { signal } : {}),
        })
      } catch (error) {
        // A node that failed because the run was cancelled must surface as
        // RUN_CANCELLED, never as a wrapped "node ... failed" error.
        if (signal?.aborted) throw cancelled()
        if (error instanceof StudioError) {
          throw new StudioError(`节点「${node.data.title}」失败：${error.message}`, error.code, error.status)
        }
        const message = error instanceof Error ? error.message : String(error)
        throw new StudioError(`节点「${node.data.title}」失败：${message}`, 'NODE_ERROR', 500)
      }
    }
    if (signal?.aborted) throw cancelled()

    let outcome: NodeExecutionOutcome
    let fallback: StudioErrorStrategy | undefined
    const retries = attempt.retries
    if (attempt.outcome) {
      outcome = attempt.outcome
    } else {
      const error = attempt.error ?? new StudioError('节点执行失败', 'NODE_ERROR', 500)
      if (isCancellationError(error)) {
        throw new StudioError(`节点「${node.data.title}」失败：${error.message}`, error.code, error.status)
      }
      if (node.data.errorStrategy === 'default-value') {
        const fallbackOutcome = defaultFallbackOutcome(node, error)
        outcome = { text: fallbackOutcome.text, fields: fallbackOutcome.fields }
        fallback = 'default-value'
      } else if (node.data.errorStrategy === 'fail-branch') {
        const fallbackOutcome = failBranchOutcome(error)
        outcome = { text: fallbackOutcome.text, fields: fallbackOutcome.fields }
        fallback = 'fail-branch'
      } else {
        throw new StudioError(`节点「${node.data.title}」失败：${error.message}`, error.code, error.status)
      }
      if (signal?.aborted) throw cancelled()
    }
    const ms = Date.now() - startedAt
    outputs[node.id] = { text: outcome.text, ...(outcome.fields ?? {}) }
    if (outcome.outputs !== undefined) Object.assign(resultOutputs, outcome.outputs)
    const step: StudioRunStep = {
      nodeId: node.id,
      nodeType: node.type,
      title: node.data.title,
      input,
      output: outcome.text,
      ms,
    }
    if (typeof outcome.branch === 'boolean') step.branch = outcome.branch ? 'true' : 'false'
    if (typeof outcome.route === 'string') step.route = outcome.route
    if (outcome.fields && Object.keys(outcome.fields).length > 0) step.fields = { ...outcome.fields }
    if (outcome.provider) step.provider = outcome.provider
    if (outcome.model) step.model = outcome.model
    if (retries > 0) step.retries = retries
    if (fallback) step.fallback = fallback
    steps.push(step)
    if (outcome.childSteps && outcome.childSteps.length > 0) {
      steps.push(...outcome.childSteps)
    }
    emit({ type: 'node-end', at: Date.now(), nodeId: node.id, step })

    if (outcome.usage) {
      hasUsage = true
      inputTokens += outcome.usage.inputTokens ?? 0
      outputTokens += outcome.usage.outputTokens ?? 0
      totalTokens += outcome.usage.totalTokens ?? (outcome.usage.inputTokens ?? 0) + (outcome.usage.outputTokens ?? 0)
    }

    // Preview/debug run: stop right after the target node completes. Checked
    // before the terminal handling so targeting the terminal node itself stops early
    // (with stoppedAt) instead of finishing the run normally.
    if (stopAtNodeId !== undefined && node.id === stopAtNodeId) {
      const result: StudioRunResult = {
        output: Object.keys(resultOutputs).length > 0 ? summarizeOutputs(resultOutputs) : outcome.text,
        steps,
        variables,
        ...(Object.keys(resultOutputs).length > 0 ? { outputs: resultOutputs } : {}),
        ...(hasUsage ? { usage: { inputTokens, outputTokens, totalTokens } } : {}),
        stoppedAt: node.id,
      }
      emit({ type: 'run-end', at: Date.now(), result })
      return result
    }

    if (isTerminal(node)) {
      if (stopAtNodeId !== undefined) {
        // The target was never reached (e.g. it sits on an unselected if-else
        // branch): report it instead of emitting a misleading run-end.
        const target = index.byId.get(stopAtNodeId)
        throw new StudioError(
          `未到达目标节点「${target?.data.title ?? stopAtNodeId}」：该节点可能位于未选中的分支`,
          'PREVIEW_TARGET_NOT_REACHED',
          400,
        )
      }
      const result: StudioRunResult = {
        output: Object.keys(resultOutputs).length > 0 ? summarizeOutputs(resultOutputs) : outcome.text,
        steps,
        variables,
        ...(Object.keys(resultOutputs).length > 0 ? { outputs: resultOutputs } : {}),
        ...(hasUsage ? { usage: { inputTokens, outputTokens, totalTokens } } : {}),
      }
      emit({ type: 'run-end', at: Date.now(), result })
      return result
    }

    const handle = fallback === 'fail-branch'
      ? 'fail-branch'
      : node.type === 'if-else'
        ? (typeof outcome.branch === 'boolean' ? (outcome.branch ? 'true' : 'false') : undefined)
        : node.type === 'question-classifier' || node.type === 'human-input'
          ? (outcome.branchHandle || undefined)
          : 'out'
    if (!handle) {
      if (node.type === 'question-classifier') throw invalid(`问题分类器「${node.data.title}」没有返回分类结果`)
      if (node.type === 'human-input') throw invalid(`人工介入节点「${node.data.title}」没有返回动作结果`)
      throw invalid(`条件分支「${node.data.title}」没有返回分支结果`)
    }
    const edges = (index.outgoing.get(node.id) ?? []).filter((edge) => edgeHandle(edge) === handle)
    if (edges.length !== 1) {
      const label = (node.type === 'question-classifier' || node.type === 'human-input') && outcome.route
        ? outcome.route
        : handle
      throw invalid(`节点「${node.data.title}」没有可用的「${label}」出线`)
    }
    const nextNode = index.byId.get(edges[0].target)
    if (!nextNode) throw invalid(`连线指向不存在的节点：${edges[0].target}`)
    input = outcome.text
    current = nextNode
  }

  throw invalid('工作流未能到达终端节点（「输出」或「回答」）')
}
