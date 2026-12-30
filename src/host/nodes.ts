import { StudioError } from './errors'
import { callModel, type ModelCallUsage } from './llm'
import { readFile } from 'node:fs/promises'
import { basename, extname } from 'node:path'
import { executeCode } from './code-node'
import { executeHttp } from './http-node'
import { executeAgentNode } from './agent-node'
import { executeDocumentExtractor } from './document-extractor'
import { executeListOperator } from './list-operator'
import { executeIterationNode } from './iteration'
import { executeLoopNode } from './loop'
import { createKnowledgeStore } from './knowledge'
import { buildIntegrationManualFields } from '../shared/integration'
import { buildWebhookManualFields } from '../shared/webhook'
import { compareValues, resolveTemplate, type TemplateContext } from './template'
import { buildJinja2Values, renderJinja2Template } from './jinja2'
import {
  parseStructuredOutput,
  parseStructuredOutputSchema,
  structuredOutputInstruction,
} from './structured-output'
import { resolveDataDir, type StudioHostConfig } from './storage'
import type {
  StudioEnvironmentVariable,
  StudioNode,
  StudioNodeKind,
  StudioOutputValueType,
  StudioParameterExtractorParameter,
  StudioRunStep,
  StudioTriggerContext,
} from '../shared/workflow'
import type { StudioRunEvent } from '../shared/run-events'

/** State visible to a node executor. `variables` and `outputs` are live maps. */
export interface NodeExecutionInput {
  node: StudioNode
  input: string
  variables: Record<string, string>
  outputs: Record<string, Record<string, string>>
  /** Full normalized node list (including iteration body children). */
  nodes: StudioNode[]
  config: StudioHostConfig
  ctx: { get(name: string): unknown }
  /** Optional event sink for streaming runs; only set when the caller passes one. */
  emit?: (event: StudioRunEvent) => void
  /** External cancellation signal for this run; forwarded to cancelling executors. */
  signal?: AbortSignal
  /** App-level LLM environment variables for the current workflow. */
  environmentVariables?: StudioEnvironmentVariable[]
  /** Present only when the currently executing node is a trigger root. */
  trigger?: StudioTriggerContext
}

export interface NodeExecutionOutcome {
  /** Primary output text; passed to the next node as `{{input}}`. */
  text: string
  /** Additional output fields exposed as `{{#nodes.<id>.<field>#}}`. */
  fields?: Record<string, string>
  /** if-else only: whether the true branch was taken. */
  branch?: boolean
  /** question-classifier only: selected class id (edge source handle). */
  branchHandle?: string
  /** question-classifier only: display label of the selected class. */
  route?: string
  /** Output nodes: typed named values merged into the run result `outputs`. */
  outputs?: Record<string, unknown>
  usage?: ModelCallUsage
  provider?: string
  model?: string
  /** Iteration nodes: child steps produced while executing body items. */
  childSteps?: StudioRunStep[]
}

type NodeExecutor = (exec: NodeExecutionInput) => Promise<NodeExecutionOutcome>

function templateContext(exec: NodeExecutionInput): TemplateContext {
  return { input: exec.input, variables: exec.variables, outputs: exec.outputs }
}

const CONTEXT_PLACEHOLDER = /\{\{\s*#\s*context\s*#\s*\}\}/
const NODE_REFERENCE = /^\{\{\s*#\s*(?:nodes\.)?([A-Za-z0-9_-]+)\.[^{}]+#\s*\}\}$/
const VISION_MEDIA_TYPES: Readonly<Record<string, string>> = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
}

/**
 * Resolve a normal prompt template, substituting Dify's `{{#context#}}`
 * placeholder with the already-resolved context text. Context content is
 * inserted verbatim and never re-parsed as a template.
 */
function resolveTemplateWithContext(text: string, context: TemplateContext, contextText: string): string {
  if (!CONTEXT_PLACEHOLDER.test(text)) return resolveTemplate(text, context)
  return text.split(CONTEXT_PLACEHOLDER).map((part) => resolveTemplate(part, context)).join(contextText)
}

/** Best-effort citation source: the referenced upstream node's `sources` field. */
function resolveContextSources(reference: string, outputs: TemplateContext['outputs']): string {
  const match = reference.trim().match(NODE_REFERENCE)
  if (!match) return ''
  return outputs[match[1]]?.sources ?? ''
}

interface AttachmentServiceLike {
  saveImage?: (input: { data: Uint8Array; mediaType: string; name?: string }) => Promise<unknown>
}

/**
 * Read configured local images and turn them into DSH attachment references.
 * Dify file variables/upload are not available in this workflow model; these
 * paths are the plugin's explicit local-image adaptation.
 */
async function resolveVisionImages(
  exec: NodeExecutionInput,
  imagePaths: readonly string[] | undefined,
): Promise<Array<Record<string, unknown>>> {
  const paths = (imagePaths ?? []).map((path) => path.trim()).filter((path) => path !== '')
  if (paths.length === 0) return []
  const rawAttachments = exec.ctx.get('attachments')
  if (!rawAttachments || typeof rawAttachments !== 'object' || Array.isArray(rawAttachments)) {
    throw new StudioError('DSH 附件服务不可用（ctx.attachments），无法发送图片', 'LLM_VISION_UNAVAILABLE', 503)
  }
  const attachments = rawAttachments as AttachmentServiceLike
  if (typeof attachments.saveImage !== 'function') {
    throw new StudioError('DSH 附件服务不支持图片保存（saveImage），无法发送图片', 'LLM_VISION_UNAVAILABLE', 503)
  }
  const images: Array<Record<string, unknown>> = []
  for (const path of paths) {
    const extension = extname(path).toLowerCase()
    const mediaType = VISION_MEDIA_TYPES[extension]
    if (!mediaType) {
      throw new StudioError(`不支持的图片格式：${extension || path}（支持 png/jpeg/webp/gif）`, 'LLM_VISION_UNSUPPORTED_TYPE', 400)
    }
    let bytes: Buffer
    try {
      bytes = await readFile(path)
    } catch {
      throw new StudioError(`无法读取图片文件：${path}`, 'LLM_VISION_FILE_NOT_FOUND', 400)
    }
    try {
      const ref = await attachments.saveImage({ data: new Uint8Array(bytes), mediaType, name: basename(path) })
      if (!ref || typeof ref !== 'object' || Array.isArray(ref)) throw new Error('附件服务未返回图片引用')
      images.push(ref as Record<string, unknown>)
    } catch (error) {
      throw new StudioError(
        `图片附件保存失败：${error instanceof Error ? error.message : String(error)}`,
        'LLM_VISION_ATTACHMENT_FAILED',
        400,
      )
    }
  }
  return images
}

interface ResolvedNodeModelSettings {
  provider?: string
  model?: string
  temperature?: number
  maxTokens?: number
  reasoningEffort?: string
}

/** Resolve node-level model overrides, including shared workflow model variables. */
function resolveNodeModelSettings(exec: NodeExecutionInput, label: string): ResolvedNodeModelSettings {
  const data = exec.node.data
  let provider = data.provider
  let model = data.model
  let temperature = typeof data.temperature === 'number' ? data.temperature : undefined
  let maxTokens = typeof data.maxTokens === 'number' ? data.maxTokens : undefined
  let reasoningEffort = data.reasoningEffort
  if (data.modelSelector && data.modelSelector[0] === 'env') {
    const variableName = data.modelSelector[1]
    const variable = (exec.environmentVariables ?? []).find((item) => item.name === variableName)
    if (!variable) {
      throw new StudioError(`${label}引用的环境变量模型不存在：${variableName}`, 'LLM_ENV_MODEL_NOT_FOUND', 400)
    }
    if (variable.value.mode !== 'chat') {
      throw new StudioError(`环境变量模型「${variableName}」不是 chat 模式`, 'LLM_ENV_MODEL_MODE_INVALID', 400)
    }
    provider = variable.value.provider
    model = variable.value.model
    if (variable.value.completionParams) {
      temperature = variable.value.completionParams.temperature
      maxTokens = variable.value.completionParams.maxTokens
      reasoningEffort = variable.value.completionParams.reasoningEffort
    }
  }
  return { provider, model, temperature, maxTokens, reasoningEffort }
}

const CLASSIFIER_SYSTEM_PROMPT = [
  'You are a text classification engine.',
  'Analyze the input text and assign exactly one category from the categories provided.',
  'Return only a JSON object, without markdown fences or extra text, with exactly these fields:',
  '"keywords" (an array of the key words related to the classification),',
  '"category_id" (the id of the selected category), and',
  '"category_name" (the name of the selected category).',
  'Choose exactly one category and never invent a category.',
  'If classification instructions are provided, follow them.',
].join(' ')

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function parseModelJson(raw: string): unknown | undefined {
  const cleaned = String(raw ?? '').replace(/<think[^>]*>[\s\S]*?<\/think>/gi, '').trim()
  if (cleaned === '') return undefined
  const candidates = [cleaned]
  const fenced = cleaned.match(/```(?:json)?\s*([\s\S]*?)```/i)
  if (fenced?.[1]) candidates.push(fenced[1].trim())
  const objectStart = cleaned.indexOf('{')
  const objectEnd = cleaned.lastIndexOf('}')
  if (objectStart >= 0 && objectEnd > objectStart) candidates.push(cleaned.slice(objectStart, objectEnd + 1))
  const arrayStart = cleaned.indexOf('[')
  const arrayEnd = cleaned.lastIndexOf(']')
  if (arrayStart >= 0 && arrayEnd > arrayStart) candidates.push(cleaned.slice(arrayStart, arrayEnd + 1))
  for (const candidate of candidates) {
    try {
      const parsed: unknown = JSON.parse(candidate)
      return parsed
    } catch {
      // Try the next candidate form.
    }
  }
  return undefined
}

function parseClassifierJson(raw: string): Record<string, unknown> | undefined {
  const parsed = parseModelJson(raw)
  if (isPlainRecord(parsed)) return parsed
  if (Array.isArray(parsed) && isPlainRecord(parsed[0])) return parsed[0]
  return undefined
}

function selectClassifierClass(
  classes: ReadonlyArray<{ id: string; name: string; label: string }>,
  responseText: string,
): { id: string; name: string; label: string } {
  const parsed = parseClassifierJson(responseText)
  if (!parsed) return classes[0]
  const categoryId = typeof parsed.category_id === 'string' ? parsed.category_id.trim() : ''
  if (categoryId !== '') {
    const byId = classes.find((item) => item.id === categoryId)
    if (byId) return byId
  }
  const categoryName = typeof parsed.category_name === 'string' ? parsed.category_name.trim() : ''
  if (categoryName !== '') {
    const byName = classes.find((item) => item.name === categoryName)
    if (byName) return byName
  }
  return classes[0]
}

function buildExtractorSchema(parameters: readonly StudioParameterExtractorParameter[]): Record<string, unknown> {
  const properties: Record<string, unknown> = {}
  const required: string[] = []
  const arrayItemType: Readonly<Record<string, string>> = {
    'array[string]': 'string',
    'array[number]': 'number',
    'array[object]': 'object',
    'array[boolean]': 'boolean',
  }
  for (const parameter of parameters) {
    const itemType = arrayItemType[parameter.type]
    const schema: Record<string, unknown> = {
      type: itemType ? 'array' : parameter.type,
      description: parameter.description,
      ...(itemType ? { items: { type: itemType } } : {}),
      ...(parameter.type === 'string' && parameter.options && parameter.options.length > 0
        ? { enum: parameter.options }
        : {}),
    }
    properties[parameter.name] = schema
    if (parameter.required) required.push(parameter.name)
  }
  return { type: 'object', properties, required }
}

function isValidExtractorValue(parameter: StudioParameterExtractorParameter, value: unknown): boolean {
  if (parameter.type === 'string') return typeof value === 'string'
  if (parameter.type === 'number') return typeof value === 'number' && Number.isFinite(value)
  if (parameter.type === 'boolean') return typeof value === 'boolean'
  if (!Array.isArray(value)) return false
  if (parameter.type === 'array[string]') return value.every((item) => typeof item === 'string')
  if (parameter.type === 'array[number]') {
    return value.every((item) => typeof item === 'number' && Number.isFinite(item))
  }
  if (parameter.type === 'array[boolean]') return value.every((item) => typeof item === 'boolean')
  if (parameter.type === 'array[object]') return value.every((item) => isPlainRecord(item))
  return false
}

function validateExtractorResult(
  parameters: readonly StudioParameterExtractorParameter[],
  result: Record<string, unknown>,
): string | undefined {
  if (Object.keys(result).length !== parameters.length) {
    return `参数数量不匹配：期望 ${parameters.length} 个，模型返回 ${Object.keys(result).length} 个`
  }
  for (const parameter of parameters) {
    const hasValue = Object.prototype.hasOwnProperty.call(result, parameter.name)
    if (parameter.required && !hasValue) return `缺少必填参数「${parameter.name}」`
    const value = result[parameter.name]
    if (!isValidExtractorValue(parameter, value)) {
      return `参数「${parameter.name}」的值类型不符合 ${parameter.type}`
    }
    if (
      parameter.options
      && parameter.options.length > 0
      && typeof value === 'string'
      && !parameter.options.includes(value)
    ) {
      return `参数「${parameter.name}」的值不在枚举范围内`
    }
  }
  return undefined
}

function transformExtractorNumber(value: unknown): number | undefined {
  if (typeof value === 'number' && Number.isFinite(value)) return value
  if (typeof value === 'boolean') return value ? 1 : 0
  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number(value)
    if (Number.isFinite(parsed)) return parsed
  }
  return undefined
}

/**
 * Coerce one extracted value like the reference implementation: invalid or
 * missing values fall back to that type's empty value rather than failing the
 * whole run; `__is_success` reports whether validation passed.
 */
function transformExtractorValue(parameter: StudioParameterExtractorParameter, value: unknown): unknown {
  if (parameter.type === 'string') return typeof value === 'string' ? value : ''
  if (parameter.type === 'number') return transformExtractorNumber(value) ?? 0
  if (parameter.type === 'boolean') {
    if (typeof value === 'boolean') return value
    if (typeof value === 'number' && Number.isInteger(value)) return value !== 0
    return false
  }
  if (!Array.isArray(value)) return []
  if (parameter.type === 'array[string]') return value.filter((item) => typeof item === 'string')
  if (parameter.type === 'array[number]') {
    const out: number[] = []
    for (const item of value) {
      const transformed = transformExtractorNumber(item)
      if (transformed !== undefined) out.push(transformed)
    }
    return out
  }
  if (parameter.type === 'array[boolean]') return value.filter((item) => typeof item === 'boolean')
  if (parameter.type === 'array[object]') return value.filter((item) => isPlainRecord(item))
  return []
}

function serializeExtractorValue(value: unknown): string {
  return typeof value === 'string' ? value : JSON.stringify(value) ?? ''
}

function coerceOutputValue(name: string, raw: string, type: StudioOutputValueType): unknown {
  const fail = (detail: string): never => {
    throw new StudioError(`输出变量「${name}」类型为 ${type}，但值${detail}`, 'OUTPUT_TYPE_MISMATCH', 400)
  }
  const parseJson = (): unknown => {
    try {
      return JSON.parse(raw)
    } catch {
      return fail('不是合法 JSON')
    }
  }
  switch (type) {
    case 'string':
      return raw
    case 'number': {
      const value = raw.trim() === '' ? Number.NaN : Number(raw)
      return Number.isFinite(value) ? value : fail('不是合法数字')
    }
    case 'integer': {
      const value = raw.trim() === '' ? Number.NaN : Number(raw)
      return Number.isInteger(value) ? value : fail('不是合法整数')
    }
    case 'boolean': {
      const lowered = raw.trim().toLowerCase()
      if (lowered === 'true') return true
      if (lowered === 'false') return false
      return fail('不是 true/false')
    }
    case 'object': {
      const value = parseJson()
      return value !== null && typeof value === 'object' && !Array.isArray(value)
        ? value
        : fail('不是 JSON 对象')
    }
    case 'file':
      return raw
    case 'array[string]':
    case 'array[number]':
    case 'array[object]':
    case 'array[boolean]':
    case 'array[file]': {
      const value = parseJson()
      if (!Array.isArray(value)) return fail('不是 JSON 数组')
      if (type === 'array[number]' && !value.every((item) => typeof item === 'number' && Number.isFinite(item))) {
        return fail('包含非数字元素')
      }
      if (type === 'array[boolean]' && !value.every((item) => typeof item === 'boolean')) {
        return fail('包含非布尔元素')
      }
      if (type === 'array[object]' && !value.every((item) => item !== null && typeof item === 'object' && !Array.isArray(item))) {
        return fail('包含非对象元素')
      }
      if (type === 'array[string]' && !value.every((item) => typeof item === 'string')) {
        return fail('包含非字符串元素')
      }
      return value
    }
    default:
      return raw
  }
}

/**
 * Append tool-name guidance to the user task. This text is advisory only:
 * DSH exposes no per-tool allow-list on an Agent run, so enforcement remains
 * with the selected Agent preset and DSH's own execution/approval pipeline.
 */
function withToolHints(task: string, hints: readonly string[]): string {
  const names: string[] = []
  const seen = new Set<string>()
  for (const raw of hints) {
    const name = raw.trim()
    if (name === '' || seen.has(name)) continue
    seen.add(name)
    names.push(name)
    if (names.length >= 50) break
  }
  if (names.length === 0 || task.trim() === '') return task
  return `${task}\n\n[DSH 工具提示] 本任务建议优先尝试以下工具：${names.join('、')}。`
    + '这只是提示，不构成强制限制；实际可用工具范围由所选 DSH Agent preset 决定。'
}

async function executeAgentBridge(
  exec: NodeExecutionInput,
  mode: 'agent' | 'tool',
): Promise<NodeExecutionOutcome> {
  const data = exec.node.data
  const context = templateContext(exec)
  const taskTemplate = typeof data.prompt === 'string' && data.prompt.trim() !== '' ? data.prompt : '{{input}}'
  const baseTask = resolveTemplate(taskTemplate, context)
  const task = mode === 'tool' ? withToolHints(baseTask, data.allowedTools ?? []) : baseTask
  const systemPrompt = typeof data.systemPrompt === 'string' && data.systemPrompt.trim() !== ''
    ? resolveTemplate(data.systemPrompt, context)
    : undefined
  const result = await executeAgentNode({
    ctx: exec.ctx,
    config: exec.config,
    task,
    ...(systemPrompt !== undefined ? { systemPrompt } : {}),
    ...(data.presetId ? { agentPreset: data.presetId } : {}),
    ...(data.provider ? { provider: data.provider } : {}),
    ...(data.model ? { model: data.model } : {}),
    ...(data.reasoningEffort ? { reasoningEffort: data.reasoningEffort } : {}),
    ...(data.cwd ? { cwd: data.cwd } : {}),
    ...(typeof data.timeoutMs === 'number' ? { timeoutMs: data.timeoutMs } : {}),
    ...(typeof data.maxSteps === 'number' ? { maxSteps: data.maxSteps } : {}),
    ...(exec.signal ? { signal: exec.signal } : {}),
  })
  const fields: Record<string, string> = {
    sessionId: result.sessionId,
    provider: result.provider,
    model: result.model,
    steps: String(result.steps),
    toolCalls: String(result.toolCalls),
    turnEndReason: result.turnEndReason,
    ...(result.preset ? { preset: result.preset } : {}),
    ...(result.usage ? {
      inputTokens: String(result.usage.inputTokens ?? 0),
      outputTokens: String(result.usage.outputTokens ?? 0),
      ...(typeof result.usage.totalTokens === 'number' ? { totalTokens: String(result.usage.totalTokens) } : {}),
    } : {}),
  }
  return {
    text: result.text,
    fields,
    ...(result.usage ? { usage: result.usage } : {}),
    provider: result.provider,
    model: result.model,
  }
}

const executors: Record<StudioNodeKind, NodeExecutor> = {
  async start(exec) {
    return { text: exec.input, fields: { input: exec.input } }
  },

  async 'trigger-schedule'(exec) {
    const trigger = exec.trigger
    return {
      text: '',
      fields: {
        trigger_type: 'schedule',
        trigger_source: trigger?.source ?? 'manual',
        scheduled_at: trigger?.scheduledAt ?? '',
        triggered_at: trigger?.firedAt ?? new Date().toISOString(),
        ...(trigger?.payload ?? {}),
      },
    }
  },

  async 'trigger-integration'(exec) {
    const trigger = exec.trigger
    // A manual Run has no event payload; expose declared fields (with static
    // parameter values) so downstream references can still be tested.
    const payload = trigger?.source === 'manual'
      ? buildIntegrationManualFields(
          exec.node.data.integrationOutputSchema,
          exec.node.data.integrationEventParameters,
        )
      : trigger?.payload ?? {}
    return {
      text: JSON.stringify(payload),
      fields: {
        ...payload,
        trigger_type: 'integration',
        trigger_source: trigger?.source ?? 'manual',
        triggered_at: trigger?.firedAt ?? new Date().toISOString(),
      },
    }
  },

  async 'trigger-webhook'(exec) {
    const trigger = exec.trigger
    // Manual runs have no HTTP request; expose configured output fields so
    // downstream references can still be tested.
    const payload = trigger?.source === 'manual'
      ? buildWebhookManualFields(exec.node.data)
      : trigger?.payload ?? {}
    return {
      text: JSON.stringify(payload),
      fields: {
        ...payload,
        trigger_type: 'webhook',
        trigger_source: trigger?.source ?? 'manual',
        triggered_at: trigger?.firedAt ?? new Date().toISOString(),
      },
    }
  },

  async end(exec) {
    const outputVariables = exec.node.data.outputs ?? []
    if (outputVariables.length === 0) return { text: exec.input }
    const context = templateContext(exec)
    const outputs: Record<string, unknown> = {}
    const fields: Record<string, string> = {}
    for (const output of outputVariables) {
      const raw = resolveTemplate(output.value, context)
      const value = coerceOutputValue(output.name, raw, output.type)
      outputs[output.name] = value
      fields[output.name] = typeof value === 'string' ? value : JSON.stringify(value)
    }
    return { text: exec.input, fields, outputs }
  },

  async answer(exec) {
    // Terminal output node: renders its own reply template (default `{{input}}`)
    // instead of passing the upstream text through like `end` does.
    const source = typeof exec.node.data.answer === 'string' && exec.node.data.answer.trim() !== ''
      ? exec.node.data.answer
      : '{{input}}'
    return { text: resolveTemplate(source, templateContext(exec)) }
  },

  async llm(exec) {
    const data = exec.node.data
    const context = templateContext(exec)
    // Shared model variables replace the node's provider/model and, when they
    // carry completionParams, its temperature/maxTokens/reasoning effort.
    const modelConfig = resolveNodeModelSettings(exec, 'LLM 节点')
    const structuredSchema = data.structuredOutputEnabled === true
      ? parseStructuredOutputSchema(data.structuredOutputSchema)
      : undefined
    const contextEnabled = data.context?.enabled === true
    const contextVariable = contextEnabled ? (data.context?.variable ?? '').trim() : ''
    let contextText = ''
    let citations = ''
    if (contextVariable !== '') {
      contextText = resolveTemplate(contextVariable, context)
      citations = resolveContextSources(contextVariable, context.outputs)
    }
    const visionImages = data.vision?.enabled === true
      ? await resolveVisionImages(exec, data.vision.imagePaths)
      : []
    const promptMessageList = Array.isArray(data.promptMessages) ? data.promptMessages : []
    const useMessages = promptMessageList.length > 0
    const hasJinja2 = useMessages && promptMessageList.some((message) => message.editionType === 'jinja2')
    const jinja2Values = hasJinja2 ? buildJinja2Values(data.jinja2Variables, context) : {}
    let promptMessages = useMessages
      ? promptMessageList.map((message) => message.editionType === 'jinja2'
        ? { role: message.role, text: renderJinja2Template(message.jinja2Text ?? '', jinja2Values) }
        : { role: message.role, text: resolveTemplateWithContext(message.text, context, contextText) })
      : undefined
    let resolvedPrompt: string | undefined
    let systemPrompt: string | undefined
    if (!useMessages) {
      const promptSource = typeof data.prompt === 'string' && data.prompt.trim() !== '' ? data.prompt : '{{input}}'
      resolvedPrompt = resolveTemplateWithContext(promptSource, context, contextText)
      systemPrompt = typeof data.systemPrompt === 'string' && data.systemPrompt.trim() !== ''
        ? resolveTemplateWithContext(data.systemPrompt, context, contextText)
        : undefined
    }
    if (structuredSchema) {
      const instruction = structuredOutputInstruction(structuredSchema)
      if (promptMessages) {
        promptMessages = [{ role: 'system', text: instruction }, ...promptMessages]
      } else {
        systemPrompt = systemPrompt !== undefined ? `${instruction}\n\n${systemPrompt}` : instruction
      }
    }
    const result = await callModel(exec.ctx, exec.config, {
      ...(promptMessages ? { messages: promptMessages } : {
        ...(systemPrompt !== undefined ? { systemPrompt } : {}),
        userText: resolvedPrompt,
      }),
      ...(modelConfig.provider ? { provider: modelConfig.provider } : {}),
      ...(modelConfig.model ? { model: modelConfig.model } : {}),
      ...(modelConfig.reasoningEffort ? { reasoningEffort: modelConfig.reasoningEffort } : {}),
      ...(typeof modelConfig.temperature === 'number' ? { temperature: modelConfig.temperature } : {}),
      ...(typeof modelConfig.maxTokens === 'number' ? { maxTokens: modelConfig.maxTokens } : {}),
      ...(visionImages.length > 0 ? { images: visionImages } : {}),
      ...(data.separateReasoning === true ? { separateReasoning: true } : {}),
      ...(exec.signal ? { signal: exec.signal } : {}),
      ...(exec.emit
        ? {
          onTextDelta: (delta: string) => {
            exec.emit?.({ type: 'node-token', at: Date.now(), nodeId: exec.node.id, delta })
          },
          onReasoningDelta: (delta: string) => {
            exec.emit?.({ type: 'node-reasoning', at: Date.now(), nodeId: exec.node.id, delta })
          },
        }
        : {}),
    })
    let text = result.text
    const fields: Record<string, string> = { reasoning_content: result.reasoning ?? '' }
    if (contextEnabled) fields.citations = citations
    if (structuredSchema) {
      const structured = parseStructuredOutput(result.text, structuredSchema)
      text = structured.canonical
      Object.assign(fields, structured.fields)
    }
    return {
      text,
      fields,
      ...(result.usage ? { usage: result.usage } : {}),
      provider: result.provider,
      model: result.model,
    }
  },

  async 'template-transform'(exec) {
    const source = typeof exec.node.data.template === 'string' ? exec.node.data.template : '{{input}}'
    return { text: resolveTemplate(source, templateContext(exec)) }
  },

  async 'if-else'(exec) {
    const data = exec.node.data
    const conditions = Array.isArray(data.conditions) ? data.conditions : []
    if (conditions.length === 0) {
      throw new StudioError('条件分支至少需要一个条件', 'INVALID_CONDITION', 400)
    }
    const context = templateContext(exec)
    const results = conditions.map((condition) => {
      const left = resolveTemplate(condition.left ?? '', context)
      const right = resolveTemplate(condition.right ?? '', context)
      return compareValues(left, condition.operator, right)
    })
    const passed = data.logic === 'or' ? results.some(Boolean) : results.every(Boolean)
    return { text: exec.input, branch: passed, fields: { result: passed ? 'true' : 'false' } }
  },

  async 'variable-assigner'(exec) {
    const assignments = Array.isArray(exec.node.data.assignments) ? exec.node.data.assignments : []
    for (const assignment of assignments) {
      const value = resolveTemplate(assignment.value ?? '', templateContext(exec))
      exec.variables[assignment.name] = value
    }
    return { text: exec.input }
  },

  async code(exec) {
    const data = exec.node.data
    const result = await executeCode({
      ctx: exec.ctx,
      config: exec.config,
      code: data.code ?? '',
      language: data.language === 'javascript' ? 'javascript' : 'python',
      input: exec.input,
      variables: exec.variables,
      outputs: exec.outputs,
      ...(exec.signal ? { signal: exec.signal } : {}),
    })
    return { text: result.text, fields: result.fields }
  },

  async http(exec) {
    const data = exec.node.data
    const result = await executeHttp({
      method: data.method ?? 'GET',
      url: data.url ?? '',
      headers: data.headers ?? [],
      body: data.body ?? '',
      ...(typeof data.timeoutMs === 'number' ? { timeoutMs: data.timeoutMs } : {}),
      input: exec.input,
      variables: exec.variables,
      outputs: exec.outputs,
      config: exec.config,
      ...(exec.signal ? { signal: exec.signal } : {}),
    })
    return { text: result.text, fields: result.fields }
  },

  async agent(exec) {
    return executeAgentBridge(exec, 'agent')
  },

  async tool(exec) {
    return executeAgentBridge(exec, 'tool')
  },

  async iteration(exec) {
    return executeIterationNode(exec)
  },

  async loop(exec) {
    return executeLoopNode(exec)
  },

  async 'loop-end'(exec) {
    return { text: exec.input, fields: { loop_break: '1' } }
  },

  async 'human-input'() {
    // The engine intercepts this kind before executor dispatch so it can
    // persist a pause checkpoint. Reaching this entry means a single-node or
    // otherwise unsupported execution path tried to run it directly.
    throw new StudioError('人工介入节点需要在工作流运行中暂停并等待提交，不能单独执行', 'HUMAN_INPUT_UNAVAILABLE', 400)
  },

  async 'question-classifier'(exec) {
    const data = exec.node.data
    const context = templateContext(exec)
    const classes = data.classes ?? []
    if (classes.length === 0) {
      throw new StudioError('问题分类器至少需要一个分类', 'CLASSIFIER_CLASSES_REQUIRED', 400)
    }
    const querySource = typeof data.query === 'string' && data.query.trim() !== '' ? data.query : '{{input}}'
    const query = resolveTemplate(querySource, context).trim()
    if (query === '') {
      throw new StudioError('问题分类器的输入不能为空', 'CLASSIFIER_QUERY_EMPTY', 400)
    }
    const instruction = typeof data.instruction === 'string' && data.instruction.trim() !== ''
      ? resolveTemplate(data.instruction, context).trim()
      : ''
    const modelConfig = resolveNodeModelSettings(exec, '问题分类器')
    const resolvedClasses = classes.map((item, index) => {
      const resolvedName = resolveTemplate(item.name, context).trim()
      return {
        id: item.id,
        name: resolvedName !== '' ? resolvedName : (item.name || `类别 ${index + 1}`),
        label: item.label || `CLASS ${index + 1}`,
      }
    })
    const payload = {
      input_text: [query],
      categories: resolvedClasses.map((item) => ({ category_id: item.id, category_name: item.name })),
      classification_instructions: instruction !== '' ? [instruction] : [],
    }
    const visionImages = data.vision?.enabled === true
      ? await resolveVisionImages(exec, data.vision.imagePaths)
      : []
    const result = await callModel(exec.ctx, exec.config, {
      messages: [
        { role: 'system', text: CLASSIFIER_SYSTEM_PROMPT },
        { role: 'user', text: `Classify the following input and return only the JSON object:\n${JSON.stringify(payload, null, 2)}` },
      ],
      ...(modelConfig.provider ? { provider: modelConfig.provider } : {}),
      ...(modelConfig.model ? { model: modelConfig.model } : {}),
      ...(modelConfig.reasoningEffort ? { reasoningEffort: modelConfig.reasoningEffort } : {}),
      ...(typeof modelConfig.temperature === 'number' ? { temperature: modelConfig.temperature } : {}),
      ...(typeof modelConfig.maxTokens === 'number' ? { maxTokens: modelConfig.maxTokens } : {}),
      ...(visionImages.length > 0 ? { images: visionImages } : {}),
      ...(exec.signal ? { signal: exec.signal } : {}),
    })
    const selected = selectClassifierClass(resolvedClasses, result.text)
    return {
      text: selected.name,
      branchHandle: selected.id,
      route: selected.label,
      fields: {
        class_name: selected.name,
        class_label: selected.label,
        class_id: selected.id,
        usage: JSON.stringify(result.usage ?? {}),
      },
      ...(result.usage ? { usage: result.usage } : {}),
      provider: result.provider,
      model: result.model,
    }
  },

  async 'parameter-extractor'(exec) {
    const data = exec.node.data
    const context = templateContext(exec)
    const parameters = data.parameters ?? []
    if (parameters.length === 0) {
      throw new StudioError('参数提取器至少需要一个提取参数', 'PARAMETER_EXTRACTOR_PARAMETERS_REQUIRED', 400)
    }
    const querySource = typeof data.query === 'string' && data.query.trim() !== '' ? data.query : '{{input}}'
    const query = resolveTemplate(querySource, context).trim()
    if (query === '') {
      throw new StudioError('参数提取器的输入不能为空', 'PARAMETER_EXTRACTOR_QUERY_EMPTY', 400)
    }
    const instruction = typeof data.instruction === 'string' && data.instruction.trim() !== ''
      ? resolveTemplate(data.instruction, context).trim()
      : ''
    const modelConfig = resolveNodeModelSettings(exec, '参数提取器')
    const schema = buildExtractorSchema(parameters)
    const systemPrompt = [
      'You are a parameter extraction engine.',
      'Extract the requested parameters from the input text and return exactly one JSON object.',
      'The object must contain exactly the keys listed in schema.properties, with no extra keys.',
      'Follow the JSON types, descriptions, enums and required list in the schema.',
      'For an optional parameter missing from the text, still include its key with the empty value for its type',
      '(empty string, 0, false, or an empty array).',
      'Do not invent values for required parameters.',
      'Return only the JSON object, without markdown fences or explanation.',
    ].join(' ')
    const payload = {
      input_text: query,
      schema,
      instructions: instruction,
    }
    const visionImages = data.vision?.enabled === true
      ? await resolveVisionImages(exec, data.vision.imagePaths)
      : []
    const result = await callModel(exec.ctx, exec.config, {
      messages: [
        { role: 'system', text: systemPrompt },
        { role: 'user', text: `Extract parameters from this request:\n${JSON.stringify(payload, null, 2)}` },
      ],
      ...(modelConfig.provider ? { provider: modelConfig.provider } : {}),
      ...(modelConfig.model ? { model: modelConfig.model } : {}),
      ...(modelConfig.reasoningEffort ? { reasoningEffort: modelConfig.reasoningEffort } : {}),
      ...(typeof modelConfig.temperature === 'number' ? { temperature: modelConfig.temperature } : {}),
      ...(typeof modelConfig.maxTokens === 'number' ? { maxTokens: modelConfig.maxTokens } : {}),
      ...(visionImages.length > 0 ? { images: visionImages } : {}),
      ...(exec.signal ? { signal: exec.signal } : {}),
    })
    const parsed = parseModelJson(result.text)
    const rawResult: Record<string, unknown> = isPlainRecord(parsed) ? parsed : {}
    let reason = ''
    if (!isPlainRecord(parsed)) {
      reason = '无法从模型响应中解析 JSON 对象，已使用默认值'
    } else {
      reason = validateExtractorResult(parameters, rawResult) ?? ''
    }
    const extracted: Record<string, unknown> = {}
    const fields: Record<string, string> = {}
    for (const parameter of parameters) {
      const value = transformExtractorValue(parameter, rawResult[parameter.name])
      extracted[parameter.name] = value
      fields[parameter.name] = serializeExtractorValue(value)
    }
    fields.__is_success = reason === '' ? '1' : '0'
    fields.__reason = reason
    fields.__usage = JSON.stringify(result.usage ?? {})
    return {
      text: JSON.stringify(extracted),
      fields,
      ...(result.usage ? { usage: result.usage } : {}),
      provider: result.provider,
      model: result.model,
    }
  },

  async 'variable-aggregator'(exec) {
    const data = exec.node.data
    const context = templateContext(exec)
    const pick = (references: readonly string[]): string | undefined => {
      for (const reference of references) {
        try {
          return resolveTemplate(reference, context)
        } catch {
          // A reference to an unexecuted branch is unavailable; try the next one.
        }
      }
      return undefined
    }
    const settings = data.advancedSettings
    if (settings?.groupEnabled === true) {
      const groups: Array<{ name: string; value: string }> = []
      for (const group of settings.groups) {
        const value = pick(group.variables)
        if (value !== undefined) groups.push({ name: group.groupName, value })
      }
      if (groups.length === 0) {
        return { text: '' }
      }
      const fields: Record<string, string> = {}
      for (const group of groups) {
        fields[`${group.name}.output`] = group.value
      }
      return { text: groups[0].value, fields }
    }
    const value = pick(data.variables ?? [])
    if (value === undefined) return { text: '' }
    return { text: value, fields: { output: value } }
  },

  async 'document-extractor'(exec) {
    const sourceTemplate = typeof exec.node.data.documentSource === 'string'
      ? exec.node.data.documentSource
      : '{{input}}'
    const source = sourceTemplate.trim() === ''
      ? ''
      : resolveTemplate(sourceTemplate, templateContext(exec))
    return executeDocumentExtractor({
      ctx: exec.ctx,
      config: exec.config,
      source,
      ...(exec.signal ? { signal: exec.signal } : {}),
    })
  },

  async 'list-operator'(exec) {
    const data = exec.node.data
    const context = templateContext(exec)
    const source = resolveTemplate(data.listSource ?? '{{input}}', context)
    return executeListOperator({
      source,
      itemType: data.listItemType ?? 'string',
      filter: data.listFilter ?? { enabled: false, conditions: [] },
      extract: data.listExtract ?? { enabled: false, serial: '1' },
      order: data.listOrder ?? { enabled: false, key: '', direction: 'asc' },
      limit: data.listLimit ?? { enabled: false, size: 10 },
      context,
    })
  },

  async 'knowledge-retrieval'(exec) {
    const data = exec.node.data
    const kbId = typeof data.knowledgeBaseId === 'string' ? data.knowledgeBaseId.trim() : ''
    if (kbId === '') {
      throw new StudioError('知识检索节点未选择知识库', 'KNOWLEDGE_BASE_REQUIRED', 400)
    }
    const queryTemplate = typeof data.query === 'string' && data.query.trim() !== '' ? data.query : '{{input}}'
    const query = resolveTemplate(queryTemplate, templateContext(exec)).trim()
    if (query === '') {
      throw new StudioError('知识检索的查询不能为空', 'INVALID_REQUEST', 400)
    }
    // Local lexical store; store errors (KB_NOT_FOUND / KB_CORRUPT / ...) keep
    // their code and status — the engine wraps them as node failures.
    const store = createKnowledgeStore(resolveDataDir(exec.config))
    const result = await store.query({
      kbId,
      query,
      ...(typeof data.topK === 'number' ? { topK: data.topK } : {}),
      ...(typeof data.scoreThreshold === 'number' ? { scoreThreshold: data.scoreThreshold } : {}),
    })
    const text = result.hits
      .map((hit, index) => `[${index + 1}] ${hit.title} (chunk ${hit.chunkIndex + 1}, score ${hit.score.toFixed(3)})\n${hit.text}`)
      .join('\n\n')
    const fields: Record<string, string> = {
      kbId: result.kbId,
      kbName: result.kbName,
      count: String(result.hits.length),
      totalChunks: String(result.totalChunks),
      topK: String(result.topK),
      tookMs: String(result.tookMs),
      sources: result.hits.map((hit) => `${hit.title}#${hit.chunkIndex + 1}`).join(', '),
      // Alias matching Dify's knowledge-retrieval `result` output. The plugin
      // stores formatted context text rather than Dify's raw array of objects.
      result: text,
    }
    return { text, fields }
  },
}

export async function executeNode(kind: StudioNodeKind, exec: NodeExecutionInput): Promise<NodeExecutionOutcome> {
  const executor = executors[kind]
  if (!executor) throw new StudioError(`不支持的节点类型：${String(kind)}`, 'UNSUPPORTED_NODE', 400)
  return executor(exec)
}
