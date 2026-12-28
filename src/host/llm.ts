import { StudioError } from './errors'
import type { StudioHostConfig } from './storage'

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
  provider: string
  model: string
  usage?: ModelCallUsage
}

export interface ModelCallRequest {
  systemPrompt?: string
  userText: string
  provider?: string
  model?: string
  reasoningEffort?: string
  temperature?: number
  /** Optional sink for visible text deltas, invoked synchronously per `text-delta` chunk. */
  onTextDelta?: (delta: string) => void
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
  const userText = request.userText
  const options: Record<string, unknown> = {
    provider: selection.provider,
    model: selection.model,
    messages: [{ role: 'user', content: [{ type: 'text', text: userText }] }],
  }
  if (request.systemPrompt && request.systemPrompt.trim() !== '') options.system = request.systemPrompt
  if (selection.reasoningEffort) options.reasoningEffort = selection.reasoningEffort
  if (typeof request.temperature === 'number') options.temperature = request.temperature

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
  const blockTexts: string[] = []
  let usage: ModelCallUsage | undefined
  let finishFailure: { message?: string; code?: string } | undefined
  let sawFinish = false

  try {
    for await (const rawChunk of llm.stream(options)) {
      if (!isRecord(rawChunk)) continue
      const type = rawChunk.type
      if (type === 'text-delta' && typeof rawChunk.text === 'string') {
        text += rawChunk.text
        if (request.onTextDelta) {
          try {
            request.onTextDelta(rawChunk.text)
          } catch {
            // A failing delta sink must never interrupt the model call.
          }
        }
      } else if (type === 'block-end' && isRecord(rawChunk.block) && rawChunk.block.type === 'text' && typeof rawChunk.block.text === 'string') {
        blockTexts.push(rawChunk.block.text)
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
  if (text === '' && blockTexts.length > 0) text = blockTexts.join('')
  return { text, provider: selection.provider, model: selection.model, ...(usage ? { usage } : {}) }
}
