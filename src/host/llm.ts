import { randomUUID } from 'node:crypto'

import { StudioError } from './errors'
import type { StudioHostConfig } from './storage'
import type { LlmPromptMessage } from '../shared/workflow'

/**
 * Narrow structural contract for the DSH LLM and default-model services.
 * The plugin carries no compile-time dependency on DSH packages; services are
 * resolved at runtime through `ctx.get(name)` and validated where used.
 */
interface LlmServiceLike {
  listProviders?: () => unknown
  listModels?: (provider: string) => Promise<unknown>
  stream?: (options: Record<string, unknown>) => AsyncIterable<unknown>
}

interface DefaultModelServiceLike {
  currentSelection?: () => unknown
}

export interface ModelSelection {
  provider: string
  model: string
  reasoningEffort?: string
}

export interface ModelOption {
  provider: string
  model: string
  name?: string
}

export interface ModelCallUsage {
  inputTokens?: number
  outputTokens?: number
  totalTokens?: number
  cacheReadTokens?: number
  cacheWriteTokens?: number
  reasoningTokens?: number
}

export interface ModelCallResult {
  text: string
  /** Reasoning content: native DSH reasoning chunks plus (optionally) `<think>` tag content. */
  reasoning?: string
  provider: string
  model: string
  usage?: ModelCallUsage
}

export interface ModelCallRequest {
  /** Legacy single system prompt; ignored when `messages` is present. */
  systemPrompt?: string
  /** Legacy single user prompt; ignored when `messages` is present. */
  userText?: string
  /** Ordered Dify-style chat messages; replaces the legacy systemPrompt+userText pair. */
  messages?: LlmPromptMessage[]
  provider?: string
  model?: string
  reasoningEffort?: string
  temperature?: number
  /** Optional output cap forwarded as DSH GenerateOptions.maxTokens. */
  maxTokens?: number
  /** Resolved DSH image attachment refs to attach to the last user prompt. */
  images?: ReadonlyArray<Record<string, unknown>>
  /** When true, split `<think>…</think>` tags from the text stream into reasoning. */
  separateReasoning?: boolean
  /** Optional sink for visible text deltas, invoked synchronously per `text-delta` chunk. */
  onTextDelta?: (delta: string) => void
  /** Optional sink for reasoning deltas (native DSH reasoning and separated think tags). */
  onReasoningDelta?: (delta: string) => void
  /** External cancellation (workflow/run cancel); aborts the underlying stream immediately. */
  signal?: AbortSignal
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function stringField(value: unknown): string | undefined {
  return typeof value === 'string' && value !== '' ? value : undefined
}

function modelOfUnknown(value: unknown): { provider: string; model: string; name?: string } | undefined {
  if (typeof value === 'string') return undefined
  if (!isRecord(value)) return undefined
  const provider = stringField(value.provider)
  const model = stringField(value.id) ?? stringField(value.name)
  if (!provider || !model) return undefined
  const name = stringField(value.name)
  return name ? { provider, model, name } : { provider, model }
}

function getLlm(ctx: { get(name: string): unknown }): LlmServiceLike | undefined {
  const llm = ctx.get('llm')
  if (!isRecord(llm) && typeof llm !== 'object') return undefined
  return isRecord(llm) || typeof llm === 'object' ? (llm as LlmServiceLike) : undefined
}

function isObjectService(value: unknown): value is LlmServiceLike {
  return value !== null && typeof value === 'object'
}

/** Resolve the model route: node override > DSH default selection > plugin config > first catalog model. */
export async function resolveModelSelection(
  ctx: { get(name: string): unknown },
  config: StudioHostConfig,
  overrides: { provider?: string; model?: string; reasoningEffort?: string } = {},
): Promise<ModelSelection> {
  if (overrides.provider && overrides.model) {
    return {
      provider: overrides.provider,
      model: overrides.model,
      ...(overrides.reasoningEffort ? { reasoningEffort: overrides.reasoningEffort } : {}),
    }
  }
  const defaultServiceRaw = ctx.get('agentDefaultModel')
  const defaultService = isObjectService(defaultServiceRaw) ? (defaultServiceRaw as DefaultModelServiceLike) : undefined
  let selection: unknown
  try {
    selection = defaultService?.currentSelection?.()
  } catch {
    selection = undefined
  }
  if (isRecord(selection)) {
    const provider = stringField(selection.provider)
    const model = stringField(selection.model)
    if (provider && model) {
      const effort = stringField(selection.reasoningEffort) ?? overrides.reasoningEffort
      return { provider, model, ...(effort ? { reasoningEffort: effort } : {}) }
    }
  }
  if (config.provider && config.model) {
    const effort = overrides.reasoningEffort ?? config.reasoningEffort
    return { provider: config.provider, model: config.model, ...(effort ? { reasoningEffort: effort } : {}) }
  }
  const options = await listModelOptions(ctx)
  const first = options[0]
  if (first) {
    const effort = overrides.reasoningEffort ?? config.reasoningEffort
    return { provider: first.provider, model: first.model, ...(effort ? { reasoningEffort: effort } : {}) }
  }
  throw new StudioError('未找到可用的 DSH 模型：请先在 DSH 中配置模型，或为 LLM 节点指定 provider/model。', 'NO_MODEL', 503)
}

/** Best-effort catalog listing for the UI and fallback selection. */
export async function listModelOptions(ctx: { get(name: string): unknown }): Promise<ModelOption[]> {
  const llm = getLlm(ctx)
  if (!llm || typeof llm.listProviders !== 'function' || typeof llm.listModels !== 'function') return []
  const out: ModelOption[] = []
  let providers: unknown
  try {
    providers = llm.listProviders()
  } catch {
    return []
  }
  if (!Array.isArray(providers)) return []
  for (const entry of providers.slice(0, 24)) {
    const provider = typeof entry === 'string' ? entry : isRecord(entry) ? stringField(entry.id) ?? stringField(entry.name) : undefined
    if (!provider) continue
    try {
      const models = await llm.listModels(provider)
      if (!Array.isArray(models)) continue
      for (const rawModel of models.slice(0, 80)) {
        const model = typeof rawModel === 'string' ? rawModel : isRecord(rawModel) ? stringField(rawModel.id) ?? stringField(rawModel.name) : undefined
        if (!model) continue
        const name = isRecord(rawModel) ? stringField(rawModel.name) : undefined
        out.push({ provider, model, ...(name && name !== model ? { name } : {}) })
      }
    } catch {
      // One provider's catalog failing must not hide the rest.
    }
  }
  return out
}

/** Best-effort summary for the bootstrap endpoint; never blocks the editor from opening. */
export async function modelSummary(
  ctx: { get(name: string): unknown },
  config: StudioHostConfig,
): Promise<{ selection: ModelSelection | null; models: ModelOption[] }> {
  let selection: ModelSelection | null = null
  try {
    selection = await resolveModelSelection(ctx, config)
  } catch {
    selection = null
  }
  let models: ModelOption[] = []
  try {
    models = await listModelOptions(ctx)
  } catch {
    models = []
  }
  return { selection, models: models.slice(0, 100) }
}

function timeoutError(): StudioError {
  return new StudioError('LLM 调用超时', 'LLM_TIMEOUT', 504)
}

function cancelledError(): StudioError {
  return new StudioError('LLM 调用已取消', 'LLM_CANCELLED', 499)
}

/**
 * Build durable DSH messages from ordered prompt messages. The DSH LLM
 * contract expects durable messages for non-user roles (and accepts durable
 * user messages too); ids are ephemeral because workflow runs are one-shot
 * hand-built calls and nothing is appended to a session log.
 */
function buildDshPromptMessages(
  messages: LlmPromptMessage[],
  selection: ModelSelection,
): Record<string, unknown>[] {
  const out: Record<string, unknown>[] = []
  for (const message of messages) {
    if (message.text.trim() === '') continue
    const base: Record<string, unknown> = {
      id: randomUUID(),
      role: message.role,
      content: [{ type: 'text', text: message.text }],
    }
    if (message.role === 'system') {
      base.source = { kind: 'system-prompt' }
    } else if (message.role === 'assistant') {
      base.source = { kind: 'model', provider: selection.provider, model: selection.model }
    } else {
      base.source = { kind: 'user' }
    }
    out.push(base)
  }
  return out
}

/**
 * Attach image blocks to the last user message of a DSH request. DSH accepts
 * image blocks in user content; when a prompt has no user message, a new
 * durable user message carrying only the images is appended.
 */
function attachImagesToMessages(
  messages: Record<string, unknown>[],
  images: ReadonlyArray<Record<string, unknown>> | undefined,
): Record<string, unknown>[] {
  const blocks = (images ?? [])
    .filter((image) => isRecord(image))
    .map((image) => ({ type: 'image', attachment: image }))
  if (blocks.length === 0) return messages
  let index = -1
  for (let i = messages.length - 1; i >= 0; i -= 1) {
    if (messages[i].role === 'user') {
      index = i
      break
    }
  }
  if (index >= 0) {
    return messages.map((message, current) => {
      if (current !== index) return message
      const content = Array.isArray(message.content) ? [...message.content as unknown[]] : []
      content.push(...blocks)
      return { ...message, content }
    })
  }
  return [
    ...messages,
    {
      id: randomUUID(),
      role: 'user',
      content: blocks,
      source: { kind: 'user' },
    },
  ]
}

function longestTagPrefixSuffix(value: string, tag: string): number {
  const max = Math.min(value.length, tag.length - 1)
  for (let length = max; length > 0; length--) {
    if (tag.startsWith(value.slice(value.length - length))) return length
  }
  return 0
}

/**
 * Incremental splitter for `<think>…</think>` blocks in streamed text.
 * Partial tags at a chunk boundary are buffered until they can be resolved,
 * and unclosed think blocks flush as reasoning at the end of the stream.
 */
function createThinkTagSplitter(
  emitText: (delta: string) => void,
  emitReasoning: (delta: string) => void,
): { feed(delta: string): void; flush(): void } {
  const open = '<think>'
  const close = '</think>'
  let inThink = false
  let pending = ''

  const drain = (final: boolean): void => {
    for (;;) {
      if (!inThink) {
        const openAt = pending.indexOf(open)
        if (openAt === -1) {
          const keep = final ? 0 : longestTagPrefixSuffix(pending, open)
          const emit = pending.slice(0, pending.length - keep)
          if (emit !== '') emitText(emit)
          pending = pending.slice(pending.length - keep)
          return
        }
        if (openAt > 0) emitText(pending.slice(0, openAt))
        pending = pending.slice(openAt + open.length)
        inThink = true
      } else {
        const closeAt = pending.indexOf(close)
        if (closeAt === -1) {
          const keep = final ? 0 : longestTagPrefixSuffix(pending, close)
          const emit = pending.slice(0, pending.length - keep)
          if (emit !== '') emitReasoning(emit)
          pending = pending.slice(pending.length - keep)
          return
        }
        if (closeAt > 0) emitReasoning(pending.slice(0, closeAt))
        pending = pending.slice(closeAt + close.length)
        inThink = false
      }
    }
  }

  return {
    feed(delta: string): void {
      pending += delta
      drain(false)
    },
    flush(): void {
      drain(true)
    },
  }
}

/**
 * Stream one model call through the DSH LLM service and return the assembled
 * visible text. The DSH LLM contract guarantees one terminal `finish` chunk;
 * error/aborted finishes are surfaced as StudioError.
 */
export async function callModel(
  ctx: { get(name: string): unknown },
  config: StudioHostConfig,
  request: ModelCallRequest,
): Promise<ModelCallResult> {
  const llmRaw = ctx.get('llm')
  const llm = isObjectService(llmRaw) ? (llmRaw as LlmServiceLike) : undefined
  if (!llm || typeof llm.stream !== 'function') {
    throw new StudioError('DSH LLM 服务不可用（ctx.llm）', 'LLM_UNAVAILABLE', 503)
  }
  const selection = await resolveModelSelection(ctx, config, {
    ...(request.provider ? { provider: request.provider } : {}),
    ...(request.model ? { model: request.model } : {}),
    ...(request.reasoningEffort ? { reasoningEffort: request.reasoningEffort } : {}),
  })
  const explicitMessages = Array.isArray(request.messages) && request.messages.length > 0
  let dshMessages = explicitMessages
    ? buildDshPromptMessages(request.messages as LlmPromptMessage[], selection)
    : [{ role: 'user', content: [{ type: 'text', text: request.userText ?? '' }] }]
  const imageAttachments = Array.isArray(request.images)
    ? request.images.filter((image): image is Record<string, unknown> => isRecord(image))
    : []
  if (explicitMessages && dshMessages.length === 0 && imageAttachments.length === 0) {
    throw new StudioError('LLM 提示词为空：至少需要一条非空消息', 'LLM_PROMPT_EMPTY', 400)
  }
  dshMessages = attachImagesToMessages(dshMessages, imageAttachments)
  const options: Record<string, unknown> = {
    provider: selection.provider,
    model: selection.model,
    messages: dshMessages,
  }
  if (!explicitMessages && request.systemPrompt && request.systemPrompt.trim() !== '') options.system = request.systemPrompt
  if (selection.reasoningEffort) options.reasoningEffort = selection.reasoningEffort
  if (typeof request.temperature === 'number') options.temperature = request.temperature
  if (typeof request.maxTokens === 'number' && Number.isFinite(request.maxTokens) && request.maxTokens >= 1) {
    options.maxTokens = Math.floor(request.maxTokens)
  }

  const timeoutMs = typeof config.requestTimeoutMs === 'number' && config.requestTimeoutMs > 0
    ? config.requestTimeoutMs
    : 180_000
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  // Merge the external cancellation signal with the timeout controller: an
  // external abort stops the stream immediately and is reported as
  // LLM_CANCELLED (499), while the timeout alone stays LLM_TIMEOUT (504).
  const externalSignal = request.signal
  const onExternalAbort = (): void => { controller.abort() }
  if (externalSignal) {
    if (externalSignal.aborted) controller.abort()
    else externalSignal.addEventListener('abort', onExternalAbort, { once: true })
  }
  options.signal = controller.signal

  let text = ''
  let reasoning = ''
  const blockTexts: string[] = []
  const blockReasonings: string[] = []
  let sawTextDelta = false
  let sawReasoningDelta = false
  let usage: ModelCallUsage | undefined
  let finishFailure: { message?: string; code?: string } | undefined
  let sawFinish = false

  const emitText = (delta: string): void => {
    if (delta === '') return
    text += delta
    if (request.onTextDelta) {
      try {
        request.onTextDelta(delta)
      } catch {
        // A failing delta sink must never interrupt the model call.
      }
    }
  }
  const emitReasoning = (delta: string): void => {
    if (delta === '') return
    reasoning += delta
    if (request.onReasoningDelta) {
      try {
        request.onReasoningDelta(delta)
      } catch {
        // A failing delta sink must never interrupt the model call.
      }
    }
  }
  const splitter = request.separateReasoning ? createThinkTagSplitter(emitText, emitReasoning) : undefined
  const acceptText = (delta: string): void => {
    if (splitter) splitter.feed(delta)
    else emitText(delta)
  }

  try {
    for await (const rawChunk of llm.stream(options)) {
      if (!isRecord(rawChunk)) continue
      const type = rawChunk.type
      if (type === 'text-delta' && typeof rawChunk.text === 'string') {
        sawTextDelta = true
        acceptText(rawChunk.text)
      } else if (type === 'reasoning-delta' && typeof rawChunk.text === 'string') {
        sawReasoningDelta = true
        emitReasoning(rawChunk.text)
      } else if (type === 'block-end' && isRecord(rawChunk.block)) {
        if (rawChunk.block.type === 'text' && typeof rawChunk.block.text === 'string') {
          blockTexts.push(rawChunk.block.text)
        } else if (rawChunk.block.type === 'reasoning' && typeof rawChunk.block.text === 'string') {
          blockReasonings.push(rawChunk.block.text)
        }
      } else if (type === 'usage' && isRecord(rawChunk.usage)) {
        const u = rawChunk.usage
        usage = {
          ...(typeof u.inputTokens === 'number' ? { inputTokens: u.inputTokens } : {}),
          ...(typeof u.outputTokens === 'number' ? { outputTokens: u.outputTokens } : {}),
          ...(typeof u.totalTokens === 'number' ? { totalTokens: u.totalTokens } : {}),
          ...(typeof u.cacheReadTokens === 'number' ? { cacheReadTokens: u.cacheReadTokens } : {}),
          ...(typeof u.cacheWriteTokens === 'number' ? { cacheWriteTokens: u.cacheWriteTokens } : {}),
          ...(typeof u.reasoningTokens === 'number' ? { reasoningTokens: u.reasoningTokens } : {}),
        }
      } else if (type === 'finish') {
        sawFinish = true
        const reason = isRecord(rawChunk.reason) ? rawChunk.reason : undefined
        if (reason && (reason.kind === 'error' || reason.kind === 'aborted')) {
          const failure = isRecord(reason.failure) ? reason.failure : undefined
          finishFailure = {
            ...(typeof failure?.message === 'string' ? { message: failure.message } : {}),
            ...(typeof failure?.code === 'string' ? { code: failure.code } : {}),
          }
        } else if (reason && reason.kind === 'tool-calls') {
          finishFailure = { message: '模型请求了工具调用，P0 的 LLM 节点不支持工具', code: 'TOOL_CALLS_UNSUPPORTED' }
        }
      }
    }
  } catch (error) {
    if (controller.signal.aborted) throw externalSignal?.aborted ? cancelledError() : timeoutError()
    const message = error instanceof Error ? error.message : String(error)
    const code = (error as { code?: unknown } | null)?.code
    throw new StudioError(`LLM 调用失败：${message}`, typeof code === 'string' ? code : 'LLM_FAILED', 502)
  } finally {
    clearTimeout(timer)
    externalSignal?.removeEventListener('abort', onExternalAbort)
  }

  if (controller.signal.aborted) throw externalSignal?.aborted ? cancelledError() : timeoutError()
  if (finishFailure) {
    throw new StudioError(`LLM 调用失败：${finishFailure.message ?? finishFailure.code ?? '未知错误'}`, finishFailure.code ?? 'LLM_FAILED', 502)
  }
  if (!sawFinish) throw new StudioError('LLM 流没有正常结束', 'LLM_INCOMPLETE', 502)
  if (!sawTextDelta && blockTexts.length > 0) acceptText(blockTexts.join(''))
  splitter?.flush()
  if (!sawReasoningDelta && blockReasonings.length > 0) emitReasoning(blockReasonings.join(''))
  const finalReasoning = reasoning.trim()
  return {
    text,
    ...(finalReasoning !== '' ? { reasoning: finalReasoning } : {}),
    provider: selection.provider,
    model: selection.model,
    ...(usage ? { usage } : {}),
  }
}
