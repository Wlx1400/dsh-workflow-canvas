import { StudioError } from './errors'
import { callModel } from './llm'
import type { StudioHostConfig } from './storage'
import {
  StudioValidationError,
  linearOrder,
  renderPrompt,
  type StudioRunResult,
  type StudioRunStep,
  type StudioWorkflow,
} from '../shared/workflow'

/**
 * P0 executor: run the single linear DAG Start -> LLM* -> End.
 * Each LLM node receives the upstream text; `{{input}}` in its prompt is
 * replaced with that text. The End node emits the final text.
 */
export async function runWorkflow(
  ctx: { get(name: string): unknown },
  config: StudioHostConfig,
  workflow: StudioWorkflow,
  requestedInput?: string,
): Promise<StudioRunResult> {
  let order
  try {
    order = linearOrder(workflow)
  } catch (error) {
    if (error instanceof StudioValidationError) throw new StudioError(error.message, error.code, 400)
    throw error
  }
  const start = order[0]
  if (!start || start.type !== 'start') throw new StudioError('工作流必须以「开始」节点开头', 'INVALID_WORKFLOW', 400)

  let currentInput = typeof requestedInput === 'string' ? requestedInput : (start.data.input ?? '')
  const steps: StudioRunStep[] = []
  let inputTokens = 0
  let outputTokens = 0
  let totalTokens = 0
  let hasUsage = false

  for (const node of order) {
    const startedAt = Date.now()
    if (node.type === 'start') {
      steps.push({
        nodeId: node.id,
        nodeType: 'start',
        title: node.data.title,
        input: currentInput,
        output: currentInput,
        ms: Date.now() - startedAt,
      })
      continue
    }
    if (node.type === 'end') {
      steps.push({
        nodeId: node.id,
        nodeType: 'end',
        title: node.data.title,
        input: currentInput,
        output: currentInput,
        ms: Date.now() - startedAt,
      })
      continue
    }
    if (node.type !== 'llm') {
      throw new StudioError(`P0 不支持节点类型：${String(node.type)}`, 'UNSUPPORTED_NODE', 400)
    }
    const template = typeof node.data.prompt === 'string' && node.data.prompt.trim() !== ''
      ? node.data.prompt
      : '{{input}}'
    const promptText = renderPrompt(template, currentInput)
    const result = await callModel(ctx, config, {
      ...(node.data.systemPrompt ? { systemPrompt: node.data.systemPrompt } : {}),
      userText: promptText,
      ...(node.data.provider ? { provider: node.data.provider } : {}),
      ...(node.data.model ? { model: node.data.model } : {}),
      ...(node.data.reasoningEffort ? { reasoningEffort: node.data.reasoningEffort } : {}),
      ...(typeof node.data.temperature === 'number' ? { temperature: node.data.temperature } : {}),
    })
    if (result.usage) {
      hasUsage = true
      inputTokens += result.usage.inputTokens ?? 0
      outputTokens += result.usage.outputTokens ?? 0
      totalTokens += result.usage.totalTokens ?? (result.usage.inputTokens ?? 0) + (result.usage.outputTokens ?? 0)
    }
    steps.push({
      nodeId: node.id,
      nodeType: 'llm',
      title: node.data.title,
      input: promptText,
      output: result.text,
      ms: Date.now() - startedAt,
      provider: result.provider,
      model: result.model,
    })
    currentInput = result.text
  }

  return {
    output: currentInput,
    steps,
    ...(hasUsage ? { usage: { inputTokens, outputTokens, totalTokens } } : {}),
  }
}
