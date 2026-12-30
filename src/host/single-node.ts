import { StudioError } from './errors'
import type { NodeExecutionOutcome } from './nodes'
import { runNodeAttempts } from './node-runner'
import { defaultFallbackOutcome, isCancellationError } from './error-handling'
import { summarizeOutputs } from './engine'
import type { StudioHostConfig } from './storage'
import { triggerTypeOfKind } from '../shared/workflow'
import type { StudioRunEvent } from '../shared/run-events'
import type {
  StudioErrorStrategy,
  StudioRunResult,
  StudioRunStep,
  StudioWorkflow,
} from '../shared/workflow'

function cancelled(): StudioError {
  return new StudioError('运行已取消', 'RUN_CANCELLED', 499)
}

/**
 * Execute exactly one node of a workflow ("single-node run", docs/SINGLE-NODE.md).
 *
 * The graph is never validated and no upstream node runs: the target node is
 * looked up by id in `workflow.workflow.graph.nodes` (missing -> NODE_NOT_FOUND,
 * 404) and executed once with empty `variables` / `outputs`, so references to
 * upstream nodes or variables fail naturally (VARIABLE_NOT_FOUND). The input is
 * the requested `input`, else the Start node's default `data.input`, else ''.
 *
 * Event order mirrors the engine for a one-node run:
 *   run-start -> node-start {index: 1} -> (node-token* via NodeExecutionInput.emit)
 *   -> node-end {step} -> run-end {result}
 * `node-end.step` and `result.steps[0]` are the same object, and `run-end.result`
 * equals the returned value. Step/usage construction matches `runWorkflow`.
 *
 * Cancellation follows the engine: an already-aborted signal throws RUN_CANCELLED
 * (499) immediately without emitting any event; a signal aborted while the node
 * runs normalizes node errors to RUN_CANCELLED instead of wrapping them as a
 * node failure, and no run-end is emitted. Node errors otherwise keep the
 * engine's `节点「title」失败：<message>` format with their own code/status.
 */
export async function runSingleNode(
  ctx: { get(name: string): unknown },
  config: StudioHostConfig,
  workflow: StudioWorkflow,
  nodeId: string,
  input?: string,
  onEvent?: (event: StudioRunEvent) => void,
  options?: { signal?: AbortSignal },
): Promise<StudioRunResult> {
  const signal = options?.signal
  // Pre-cancelled: fail before any event goes out.
  if (signal?.aborted) throw cancelled()
  const emit = (event: StudioRunEvent): void => {
    onEvent?.(event)
  }
  emit({ type: 'run-start', at: Date.now() })

  // No graph validation: a plain id lookup over the raw node list.
  const node = workflow.workflow.graph.nodes.find((candidate) => candidate.id === nodeId)
  if (!node) throw new StudioError(`节点不存在：${nodeId}`, 'NODE_NOT_FOUND', 404)
  if (node.type === 'human-input') {
    throw new StudioError('人工介入节点不能单独运行，请在完整工作流中运行并提交表单', 'HUMAN_INPUT_PREVIEW_UNSUPPORTED', 400)
  }

  // Requested input wins; otherwise the Start node default, else ''.
  let runInput = typeof input === 'string' ? input : undefined
  if (runInput === undefined) {
    const start = workflow.workflow.graph.nodes.find((candidate) => candidate.type === 'start')
    runInput = typeof start?.data.input === 'string' ? start.data.input : ''
  }

  emit({ type: 'node-start', at: Date.now(), nodeId: node.id, nodeType: node.type, title: node.data.title, index: 1 })
  const startedAt = Date.now()
  // Upstream never runs: empty variables/outputs for this single execution.
  const variables: Record<string, string> = {}
  const outputs: Record<string, Record<string, string>> = {}
  let attempt: Awaited<ReturnType<typeof runNodeAttempts>>
  try {
    attempt = await runNodeAttempts({
      node,
      input: runInput,
      variables,
      outputs,
      nodes: workflow.workflow.graph.nodes,
      config,
      ctx,
      environmentVariables: workflow.workflow.environmentVariables ?? [],
      ...(triggerTypeOfKind(node.type) !== undefined
        ? {
            trigger: {
              nodeId: node.id,
              type: triggerTypeOfKind(node.type)!,
              source: 'manual' as const,
              firedAt: new Date().toISOString(),
            },
          }
        : {}),
      ...(onEvent ? { emit } : {}),
      ...(signal ? { signal } : {}),
    })
  } catch (error) {
    // A node that failed because the run was cancelled surfaces as
    // RUN_CANCELLED, never as a wrapped "node ... failed" error.
    if (signal?.aborted) throw cancelled()
    if (error instanceof StudioError) {
      throw new StudioError(`节点「${node.data.title}」失败：${error.message}`, error.code, error.status)
    }
    const message = error instanceof Error ? error.message : String(error)
    throw new StudioError(`节点「${node.data.title}」失败：${message}`, 'NODE_ERROR', 500)
  }
  if (signal?.aborted) throw cancelled()
  let outcome: NodeExecutionOutcome
  let fallback: StudioErrorStrategy | undefined
  if (attempt.outcome) {
    outcome = attempt.outcome
  } else {
    const error = attempt.error ?? new StudioError('节点执行失败', 'NODE_ERROR', 500)
    if (!isCancellationError(error) && node.data.errorStrategy === 'default-value') {
      const fallbackOutcome = defaultFallbackOutcome(node, error)
      outcome = { text: fallbackOutcome.text, fields: fallbackOutcome.fields }
      fallback = 'default-value'
    } else {
      throw new StudioError(`节点「${node.data.title}」失败：${error.message}`, error.code, error.status)
    }
  }
  const ms = Date.now() - startedAt
  outputs[node.id] = { text: outcome.text, ...(outcome.fields ?? {}) }
  const step: StudioRunStep = {
    nodeId: node.id,
    nodeType: node.type,
    title: node.data.title,
    input: runInput,
    output: outcome.text,
    ms,
  }
  if (typeof outcome.branch === 'boolean') step.branch = outcome.branch ? 'true' : 'false'
  if (typeof outcome.route === 'string') step.route = outcome.route
  if (outcome.fields && Object.keys(outcome.fields).length > 0) step.fields = { ...outcome.fields }
  if (outcome.provider) step.provider = outcome.provider
  if (outcome.model) step.model = outcome.model
  if (attempt.retries > 0) step.retries = attempt.retries
  if (fallback) step.fallback = fallback

  emit({ type: 'node-end', at: Date.now(), nodeId: node.id, step })

  const resultOutputs = outcome.outputs ?? {}
  const hasOutputs = Object.keys(resultOutputs).length > 0
  const childSteps = outcome.childSteps ?? []
  const result: StudioRunResult = {
    output: hasOutputs ? summarizeOutputs(resultOutputs) : outcome.text,
    steps: [step, ...childSteps],
    variables: {},
    ...(hasOutputs ? { outputs: resultOutputs } : {}),
    ...(outcome.usage
      ? {
          usage: {
            inputTokens: outcome.usage.inputTokens ?? 0,
            outputTokens: outcome.usage.outputTokens ?? 0,
            totalTokens: outcome.usage.totalTokens ?? (outcome.usage.inputTokens ?? 0) + (outcome.usage.outputTokens ?? 0),
          },
        }
      : {}),
  }
  emit({ type: 'run-end', at: Date.now(), result })
  return result
}
