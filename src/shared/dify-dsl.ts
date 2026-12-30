/**
 * Dify DSL subset adapter for dsh-workflow-canvas.
 *
 * Converts between a Dify workflow DSL export (versions 0.1.0 - 0.7.0, the
 * `{version, kind:'app', app, workflow:{graph:{nodes,edges}}}` envelope) and
 * this plugin's `StudioWorkflow` (v0.2.0, see ./workflow.ts).
 *
 * Supported Dify node types (P1 subset):
 *   start, end, answer, llm, code, http-request, if-else, template-transform,
 *   variable-assigner (and the legacy alias `assigner`), knowledge-retrieval
 *   (lossy: local knowledge bases cannot be derived from Dify dataset_ids),
 *   question-classifier (classes map to branch handles), parameter-extractor
 *   variable-aggregator, document-extractor (local paths instead of files) and
 *   list-operator (JSON array text instead of typed arrays), plus iteration,
 *   loop (linear body steps only; nested/branching bodies are lossy),
 *   trigger-schedule (root scheduling node), trigger-plugin (local event
 *   injection; provider subscriptions are not migrated), trigger-webhook
 *   (local authenticated HTTP entry; public webhook URLs are not migrated)
 *   and human-input (local form plus action branches; external delivery
 *   channels and file uploads are not migrated).
 *
 * Every other Dify node type (tool, agent-v2, other trigger-*, ...) is skipped:
 * the node is dropped, edges touching it are
 * removed, and a warning plus a `skippedNodes` entry explains why. Studio's
 * Tool node (a DSH Agent bridge) has no Dify import counterpart, but exports
 * as a non-runnable Dify `tool` placeholder that must be reconfigured there.
 * `answer` nodes map to Studio answer nodes (template converted like other
 * text fields; Dify's extra `variables` declarations are dropped with a
 * warning). The import result always passes `normalizeWorkflow`; when the
 * result cannot be a valid workflow (missing graph, no start/terminal node
 * after skipping, ...) a `DifyDslError` with a stable code is thrown.
 *
 * Lossy mappings are collected in `warnings` instead of failing; see
 * docs/DIFY-DSL.md for the full support matrix and known limitations.
 */

import {
  ERROR_HANDLING_NODE_KINDS,
  HTTP_METHODS,
  STUDIO_ITERATION_ERROR_MODES,
  STUDIO_ITERATION_MAX_PARALLEL,
  STUDIO_HUMAN_INPUT_ACTION_STYLES,
  STUDIO_HUMAN_INPUT_DEFAULT_TIMEOUT,
  STUDIO_HUMAN_INPUT_FIELD_TYPES,
  STUDIO_HUMAN_INPUT_MAX_ACTIONS,
  STUDIO_HUMAN_INPUT_MAX_FIELDS,
  STUDIO_HUMAN_INPUT_MAX_TIMEOUT,
  STUDIO_LOOP_MAX_COUNT,
  STUDIO_LOOP_VARIABLE_TYPES,
  STUDIO_LIST_ITEM_TYPES,
  STUDIO_LIST_OPERATORS,
  STUDIO_AGGREGATOR_VALUE_TYPES,
  STUDIO_PARAMETER_EXTRACTOR_MAX_PARAMETERS,
  STUDIO_PARAMETER_EXTRACTOR_TYPES,
  STUDIO_QUESTION_CLASSIFIER_MAX_CLASSES,
  STUDIO_OUTPUT_VALUE_TYPES,
  effectiveLlmPromptMessages,
  isRootNodeKind,
  normalizeDefaultValues,
  normalizeErrorStrategy,
  normalizeModelVariableParams,
  normalizeRetryConfig,
  normalizeWorkflow,
  StudioValidationError,
} from './workflow'
import {
  defaultScheduleVisualConfig,
  type StudioScheduleFrequency,
  type StudioScheduleMode,
  type StudioScheduleMonthlyDay,
  type StudioScheduleWeekday,
} from './schedule'
import type {
  ComparisonOperator,
  HttpMethod,
  IfElseCondition,
  StudioHumanInputAction,
  StudioHumanInputField,
  StudioHumanInputFieldType,
  LlmJinja2Variable,
  LlmPromptMessage,
  LlmPromptRole,
  StudioDefaultValue,
  StudioEdge,
  StudioEnvironmentVariable,
  StudioIterationErrorMode,
  StudioLoopVariable,
  StudioLoopVariableType,
  StudioAggregatorGroup,
  StudioAggregatorValueType,
  StudioListFilterCondition,
  StudioListItemType,
  StudioListOperator,
  StudioNode,
  StudioNodeData,
  StudioNodeKind,
  StudioOutputValueType,
  StudioOutputVariable,
  StudioParameterExtractorParameter,
  StudioQuestionClassifierClass,
  StudioWorkflow,
  VariableAssignment,
} from './workflow'

/** Dify DSL version emitted by exportDifyDsl. */
export const DIFY_DSL_VERSION = '0.7.0'

/** Error thrown by import/export when the input cannot be handled. */
export class DifyDslError extends Error {
  readonly code: string
  constructor(message: string, code = 'DIFY_DSL_INVALID') {
    super(message)
    this.name = 'DifyDslError'
    this.code = code
  }
}

export interface DifySkippedNode {
  id: string
  type: string
  reason: string
}

export interface DifyImportResult {
  /** Always a normalized (valid) StudioWorkflow v0.2.0. */
  workflow: StudioWorkflow
  warnings: string[]
  skippedNodes?: DifySkippedNode[]
}

export interface DifyExportResult {
  dsl: Record<string, unknown>
  warnings: string[]
}

const ERROR_HANDLING_KINDS = ERROR_HANDLING_NODE_KINDS as readonly string[]

/** Dify default-value keys -> Studio output keys. */
const DIFY_DEFAULT_KEY_MAP: Partial<Record<StudioNodeKind, Record<string, string>>> = {
  http: { body: 'text', status_code: 'status' },
}

/** Studio output keys -> Dify default-value keys. */
const STUDIO_DEFAULT_KEY_MAP: Partial<Record<StudioNodeKind, Record<string, string>>> = {
  http: { text: 'body', status: 'status_code' },
}

function isErrorHandlingKind(kind: StudioNodeKind): boolean {
  return ERROR_HANDLING_KINDS.includes(kind)
}

/** Import Dify `default_value` entries, mapping node-specific output keys. */
function importDifyDefaultValues(kind: StudioNodeKind, raw: unknown, warnings: string[]): StudioDefaultValue[] {
  const mapped = DIFY_DEFAULT_KEY_MAP[kind] ?? {}
  const out: StudioDefaultValue[] = []
  const seen = new Set<string>()
  for (const item of normalizeDefaultValues(raw)) {
    if (item.key === 'error_message' || item.key === 'error_type') continue
    const key = mapped[item.key] ?? item.key
    if (seen.has(key)) {
      warnings.push(`Dify 节点默认值字段 "${item.key}" 映射后重复，已跳过`)
      continue
    }
    seen.add(key)
    out.push({ ...item, key })
  }
  return out
}

/** Convert one Studio default value to the typed value Dify DSL expects. */
function exportDefaultValue(item: StudioDefaultValue, warnings: string[], label: string): unknown | undefined {
  const raw = item.value
  if (item.type === 'string') return raw
  if (item.type === 'array[file]') {
    warnings.push(`${label} 的文件类型默认值 "${item.key}" 仅作为文本保留，Dify 侧需要重新配置文件`)
    return raw
  }
  if (item.type === 'number') {
    const parsed = raw.trim() === '' ? Number.NaN : Number(raw)
    if (!Number.isFinite(parsed)) {
      warnings.push(`${label} 默认值 "${item.key}" 不是合法数字，已忽略`)
      return undefined
    }
    return parsed
  }
  if (item.type === 'boolean') {
    const normalized = raw.trim().toLowerCase()
    if (normalized === 'true') return true
    if (normalized === 'false') return false
    warnings.push(`${label} 默认值 "${item.key}" 不是合法布尔值，已忽略`)
    return undefined
  }
  try {
    const parsed: unknown = JSON.parse(raw)
    if (item.type === 'object') {
      if (!isRecord(parsed)) {
        warnings.push(`${label} 默认值 "${item.key}" 不是 JSON 对象，已忽略`)
        return undefined
      }
      return parsed
    }
    if (!Array.isArray(parsed)) {
      warnings.push(`${label} 默认值 "${item.key}" 不是 JSON 数组，已忽略`)
      return undefined
    }
    return parsed
  } catch {
    warnings.push(`${label} 默认值 "${item.key}" 不是合法 JSON（${item.type}），已忽略`)
    return undefined
  }
}

/** Export Studio defaults to Dify `default_value`, mapping node-specific keys and types. */
function exportDifyDefaultValues(
  kind: StudioNodeKind,
  values: StudioDefaultValue[],
  warnings: string[],
  label: string,
): Array<{ key: string; type: string; value: unknown }> {
  const mapped = STUDIO_DEFAULT_KEY_MAP[kind] ?? {}
  const out: Array<{ key: string; type: string; value: unknown }> = []
  for (const item of values) {
    if (item.key === 'error_message' || item.key === 'error_type') continue
    const value = exportDefaultValue(item, warnings, label)
    if (value === undefined) continue
    out.push({ key: mapped[item.key] ?? item.key, type: item.type, value })
  }
  return out
}

/** Export Studio retry settings to Dify `retry_config` (with optional backoff). */
function exportDifyRetryConfig(data: StudioNodeData): Record<string, unknown> | undefined {
  const retry = data.retryConfig
  if (!retry) return undefined
  return {
    retry_enabled: retry.enabled,
    max_retries: retry.maxRetries,
    retry_interval: retry.retryIntervalMs,
    ...(retry.exponentialBackoff
      ? {
          exponential_backoff: {
            enabled: retry.exponentialBackoff.enabled,
            multiplier: retry.exponentialBackoff.multiplier,
            max_interval: retry.exponentialBackoff.maxIntervalMs,
          },
        }
      : {}),
  }
}

const ENV_NAME = /^[A-Za-z_][A-Za-z0-9_]*$/
const SUPPORTED_ENV_COMPLETION_KEYS = new Set(['temperature', 'max_tokens', 'maxTokens', 'reasoning_effort', 'reasoningEffort'])

/** Import Dify `environment_variables` entries of the `llm` type. */
function convertDifyEnvironmentVariables(raw: unknown, warnings: string[]): StudioEnvironmentVariable[] {
  if (raw === undefined || raw === null) return []
  if (!Array.isArray(raw)) {
    warnings.push('workflow.environment_variables 不是数组，已忽略')
    return []
  }
  const out: StudioEnvironmentVariable[] = []
  const names = new Set<string>()
  const ids = new Set<string>()
  for (const item of raw.slice(0, 50)) {
    if (!isRecord(item)) {
      warnings.push('环境变量项不是对象，已跳过')
      continue
    }
    const name = asString(item.name)?.trim() ?? ''
    if (!ENV_NAME.test(name)) {
      warnings.push(`环境变量名「${name || '(空)'}」不合法，已跳过`)
      continue
    }
    const valueType = item.value_type ?? item.valueType
    if (valueType !== 'llm') {
      warnings.push(`环境变量「${name}」类型为 ${String(valueType)}：当前仅支持 LLM 类型环境变量，已跳过`)
      continue
    }
    const value = isRecord(item.value) ? item.value : undefined
    if (!value) {
      warnings.push(`环境变量「${name}」缺少 value，已跳过`)
      continue
    }
    const provider = asString(value.provider)?.trim() ?? ''
    const model = (asString(value.name) ?? asString(value.model) ?? '').trim()
    if (provider === '' || model === '') {
      warnings.push(`环境变量「${name}」缺少 provider/model，已跳过`)
      continue
    }
    const mode = asString(value.mode) ?? 'chat'
    if (mode !== 'chat') {
      warnings.push(`环境变量「${name}」mode="${mode}" 不支持（DSH 仅使用 chat），已跳过`)
      continue
    }
    if (names.has(name)) {
      warnings.push(`环境变量「${name}」名称重复，已跳过`)
      continue
    }
    const completionRaw = value.completion_params ?? value.completionParams
    if (isRecord(completionRaw)) {
      const unsupported = Object.keys(completionRaw).filter((key) => !SUPPORTED_ENV_COMPLETION_KEYS.has(key))
      if (unsupported.length > 0) {
        warnings.push(`环境变量模型「${name}」的 completion_params 字段 ${unsupported.join(', ')} 在 DSH 中不支持，已忽略`)
      }
    }
    const completionParams = normalizeModelVariableParams(completionRaw)
    let id = asString(item.id)?.trim() ?? ''
    if (id === '') id = `env-${name}`
    let uniqueId = id
    let suffix = 2
    while (ids.has(uniqueId)) {
      uniqueId = `${id}-${suffix}`
      suffix += 1
    }
    names.add(name)
    ids.add(uniqueId)
    const description = asString(item.description)?.slice(0, 500)
    out.push({
      id: uniqueId,
      name,
      valueType: 'llm',
      value: {
        provider,
        model,
        mode: 'chat',
        ...(completionParams ? { completionParams } : {}),
      },
      ...(description ? { description } : {}),
    })
  }
  if (raw.length > 50) warnings.push('环境变量超过 50 个，仅导入前 50 个')
  return out
}

/** Export Studio LLM environment variables to Dify `environment_variables`. */
function exportDifyEnvironmentVariables(variables: StudioEnvironmentVariable[]): Array<Record<string, unknown>> {
  return variables.map((variable) => {
    const completion = variable.value.completionParams
    const completionParams = completion
      ? {
          ...(completion.temperature !== undefined ? { temperature: completion.temperature } : {}),
          ...(completion.maxTokens !== undefined ? { max_tokens: completion.maxTokens } : {}),
          ...(completion.reasoningEffort !== undefined ? { reasoning_effort: completion.reasoningEffort } : {}),
        }
      : undefined
    return {
      id: variable.id,
      name: variable.name,
      description: variable.description ?? '',
      value_type: 'llm',
      value: {
        provider: variable.value.provider,
        name: variable.value.model,
        mode: variable.value.mode,
        ...(completionParams ? { completion_params: completionParams } : {}),
      },
    }
  })
}

/** Dify block type -> Studio node kind. */
const DIFY_TYPE_TO_KIND: Readonly<Record<string, StudioNodeKind>> = {
  start: 'start',
  'trigger-schedule': 'trigger-schedule',
  'trigger-plugin': 'trigger-integration',
  'trigger-webhook': 'trigger-webhook',
  end: 'end',
  answer: 'answer',
  llm: 'llm',
  code: 'code',
  'http-request': 'http',
  'if-else': 'if-else',
  'template-transform': 'template-transform',
  'variable-assigner': 'variable-assigner',
  agent: 'agent',
  iteration: 'iteration',
  loop: 'loop',
  'loop-end': 'loop-end',
  'human-input': 'human-input',
  'question-classifier': 'question-classifier',
  'parameter-extractor': 'parameter-extractor',
  'variable-aggregator': 'variable-aggregator',
  'document-extractor': 'document-extractor',
  'list-operator': 'list-operator',
  assigner: 'variable-assigner', // legacy alias
  'knowledge-retrieval': 'knowledge-retrieval',
  'human-input-v2': 'human-input',
}

/** Studio node kind -> Dify block type emitted by export. */
const KIND_TO_DIFY_TYPE: Readonly<Record<StudioNodeKind, string>> = {
  start: 'start',
  'trigger-schedule': 'trigger-schedule',
  'trigger-integration': 'trigger-plugin',
  'trigger-webhook': 'trigger-webhook',
  end: 'end',
  answer: 'answer',
  llm: 'llm',
  code: 'code',
  http: 'http-request',
  'if-else': 'if-else',
  'template-transform': 'template-transform',
  'variable-assigner': 'variable-assigner',
  agent: 'agent',
  tool: 'tool',
  iteration: 'iteration',
  loop: 'loop',
  'loop-end': 'loop-end',
  'human-input': 'human-input',
  'question-classifier': 'question-classifier',
  'parameter-extractor': 'parameter-extractor',
  'variable-aggregator': 'variable-aggregator',
  'document-extractor': 'document-extractor',
  'list-operator': 'list-operator',
  'knowledge-retrieval': 'knowledge-retrieval',
}

/** Dify if-else comparison operator strings -> Studio operators. */
const DIFY_OPERATOR_TO_STUDIO: Readonly<Record<string, ComparisonOperator>> = {
  contains: 'contains',
  'not contains': 'notContains',
  'start with': 'startsWith',
  'end with': 'endsWith',
  is: 'equals',
  '=': 'equals',
  'is not': 'notEquals',
  '≠': 'notEquals',
  empty: 'isEmpty',
  'not empty': 'isNotEmpty',
  'is null': 'isEmpty',
  'is not null': 'isNotEmpty',
  '>': 'gt',
  '<': 'lt',
  '≥': 'gte',
  '≤': 'lte',
}

/** Studio operators -> Dify if-else comparison operator strings. */
const STUDIO_OPERATOR_TO_DIFY: Readonly<Record<ComparisonOperator, string>> = {
  equals: '=',
  notEquals: '≠',
  contains: 'contains',
  notContains: 'not contains',
  startsWith: 'start with',
  endsWith: 'end with',
  isEmpty: 'empty',
  isNotEmpty: 'not empty',
  gt: '>',
  lt: '<',
  gte: '≥',
  lte: '≤',
}

const VARIABLE_NAME = /^[A-Za-z_][A-Za-z0-9_]*$/
const HEADER_NAME = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/
const SAFE_NODE_ID = /^[A-Za-z0-9_-]+$/
const REF_TOKEN = /\{\{\s*#([^{}#]+?)#\s*\}\}/g
const REF_ANY = /\{\{\s*([^{}]+?)\s*\}\}/g
const TEXT_START_TYPES = new Set(['text-input', 'paragraph', 'text'])
const MIN_TIMEOUT_MS = 1000
const MAX_TIMEOUT_MS = 120_000

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function asString(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined
  return value
}

function asFiniteNumber(value: unknown): number | undefined {
  return typeof value === 'number' && Number.isFinite(value) ? value : undefined
}

function clampTimeoutMs(value: number): number {
  return Math.min(MAX_TIMEOUT_MS, Math.max(MIN_TIMEOUT_MS, Math.floor(value)))
}

// ---------------------------------------------------------------------------
// Variable reference conversion
// ---------------------------------------------------------------------------

interface ImportRefContext {
  /** Original Dify node id -> final Studio node id. */
  idMap: Map<string, string>
  /** Final ids of start nodes (their variables collapse to `{{input}}`). */
  startIds: Set<string>
  warnings: string[]
}

/**
 * Map a Dify value selector (e.g. ['llm_1','text'], ['sys','query']) onto a
 * Studio template reference.
 */
function selectorToRef(selector: readonly string[], ctx: ImportRefContext): string {
  const parts = selector.map((part) => ctx.idMap.get(part) ?? part).filter((part) => part !== '')
  if (parts.length === 0) return ''
  if (parts[0] === 'sys') {
    if (parts[1] === 'query') return '{{input}}'
    if (parts.length === 2 && VARIABLE_NAME.test(parts[1])) return `{{#vars.${parts[1]}#}}`
    ctx.warnings.push(`无法映射的 sys 引用，按原样保留：{{#${parts.join('.')}#}}`)
    return `{{#${parts.join('.')}#}}`
  }
  if (ctx.startIds.has(parts[0])) return '{{input}}'
  return `{{#${parts.join('.')}#}}`
}

/**
 * Convert Dify `{{#...#}}` references inside a text field to Studio syntax.
 * `{{#sys.query#}}` and start-node variable references become `{{input}}`;
 * other `sys.<name>` references become `{{#vars.<name>#}}` (the export side
 * writes variable-assigner targets back as `sys.<name>`, so this round-trips).
 */
function convertImportText(text: string, ctx: ImportRefContext): string {
  let out = String(text ?? '')
  // Ids rewritten during sanitization: fix literal `{{#<rawId>.<field>#}}`
  // mentions first (a dotted raw id would otherwise be split by the parser).
  for (const [rawId, id] of ctx.idMap) {
    if (rawId === id) continue
    out = out.split(`{{#${rawId}.`).join(`{{#${id}.`)
    out = out.split(`{{#${rawId}#}}`).join(`{{#${id}#}}`)
  }
  return out.replace(REF_TOKEN, (match, innerRaw: string) => {
    const inner = String(innerRaw).trim()
    const parts = inner.split('.').map((part) => part.trim()).filter((part) => part !== '')
    if (parts.length === 0) return match
    return selectorToRef(parts, ctx)
  })
}

/**
 * Convert Studio template references inside a text field to Dify syntax:
 * `{{input}}` -> `{{#sys.query#}}`, `{{#vars.<name>#}}` -> `{{#sys.<name>#}}`,
 * `{{#nodes.<id>.<field>#}}` -> `{{#<id>.<field>#}}`. Anything else is kept.
 */
function convertExportText(text: string): string {
  return String(text ?? '').replace(REF_ANY, (match, raw: string) => {
    const token = String(raw).trim()
    if (token === 'input') return '{{#sys.query#}}'
    if (token.length >= 2 && token.startsWith('#') && token.endsWith('#')) {
      const inner = token.slice(1, -1).trim()
      const parts = inner.split('.').map((part) => part.trim()).filter((part) => part !== '')
      if (parts.length === 0) return match
      if (parts[0] === 'vars' && parts.length >= 2) return `{{#sys.${parts.slice(1).join('.')}#}}`
      if (parts[0] === 'nodes' && parts.length >= 3) {
        return `{{#${parts[1]}.${parts.slice(2).join('.')}#}}`
      }
      return match // already Dify style ({{#<id>.<field>#}}) or unknown
    }
    return match
  })
}

/** If the whole text is exactly one reference, return its Dify selector. */
function refToSelector(text: string): string[] | null {
  const trimmed = String(text ?? '').trim()
  const match = trimmed.match(/^\{\{\s*([^{}]+?)\s*\}\}$/)
  if (!match) return null
  const token = match[1].trim()
  if (token === 'input') return ['sys', 'query']
  if (token.length >= 2 && token.startsWith('#') && token.endsWith('#')) {
    const parts = token.slice(1, -1).trim().split('.').map((part) => part.trim()).filter((part) => part !== '')
    if (parts.length === 0) return null
    if (parts[0] === 'vars') return parts.length >= 2 ? ['sys', ...parts.slice(1)] : null
    if (parts[0] === 'nodes') return parts.length >= 3 ? [parts[1], ...parts.slice(2)] : null
    return parts
  }
  return null
}

function hasReference(text: string): boolean {
  REF_ANY.lastIndex = 0
  return REF_ANY.test(String(text ?? ''))
}

// ---------------------------------------------------------------------------
// Import
// ---------------------------------------------------------------------------

interface ParsedNode {
  rawId: string
  id: string
  kind: StudioNodeKind
  data: Record<string, unknown>
  position: { x: number; y: number }
  rawParentId: string
}

function sanitizeNodeId(raw: string, used: Set<string>): string {
  let id = raw.replace(/[^A-Za-z0-9_-]/g, '_').slice(0, 160)
  if (id === '') id = 'node'
  if (!SAFE_NODE_ID.test(id)) id = 'node'
  let candidate = id
  let suffix = 2
  while (used.has(candidate)) {
    candidate = `${id}_${suffix}`
    suffix += 1
    if (suffix > 10_000) {
      candidate = `node_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`
      break
    }
  }
  used.add(candidate)
  return candidate
}

function parseHeaderPairs(value: unknown, warnings: string[]): VariableAssignment[] {
  const out: VariableAssignment[] = []
  if (typeof value === 'string') {
    for (const line of value.split(/\r?\n/)) {
      const trimmed = line.trim()
      if (trimmed === '') continue
      const idx = trimmed.indexOf(':')
      if (idx <= 0) {
        warnings.push(`HTTP Header 行无法解析，已跳过：${trimmed.slice(0, 80)}`)
        continue
      }
      const name = trimmed.slice(0, idx).trim()
      const headerValue = trimmed.slice(idx + 1).trim()
      if (!HEADER_NAME.test(name)) {
        warnings.push(`HTTP Header 名不合法，已跳过：${name.slice(0, 80)}`)
        continue
      }
      out.push({ name, value: headerValue })
    }
    return out
  }
  if (Array.isArray(value)) {
    for (const item of value) {
      if (!isRecord(item)) continue
      const name = asString(item.key) ?? asString(item.name) ?? ''
      const headerValue = asString(item.value) ?? ''
      if (name.trim() === '') continue
      if (!HEADER_NAME.test(name.trim())) {
        warnings.push(`HTTP Header 名不合法，已跳过：${name.slice(0, 80)}`)
        continue
      }
      out.push({ name: name.trim(), value: headerValue })
    }
  }
  return out
}

function parseParamPairs(value: unknown, warnings: string[]): Array<[string, string]> {
  const out: Array<[string, string]> = []
  if (typeof value !== 'string') return out
  for (const line of value.split(/\r?\n/)) {
    const trimmed = line.trim()
    if (trimmed === '') continue
    const idx = trimmed.indexOf(':')
    if (idx <= 0) {
      warnings.push(`HTTP 查询参数行无法解析，已跳过：${trimmed.slice(0, 80)}`)
      continue
    }
    const key = trimmed.slice(0, idx).trim()
    const paramValue = trimmed.slice(idx + 1).trim()
    if (key === '') continue
    out.push([key, paramValue])
  }
  return out
}

function appendQueryParams(url: string, params: Array<[string, string]>, warnings: string[]): string {
  if (params.length === 0) return url
  try {
    const parsed = new URL(url)
    for (const [key, value] of params) parsed.searchParams.append(key, value)
    return parsed.toString()
  } catch {
    warnings.push('HTTP URL 无法解析，查询参数未并入 URL')
    return url
  }
}

function convertHttpTimeout(value: unknown, warnings: string[]): number | undefined {
  const candidates: number[] = []
  const collect = (record: Record<string, unknown>): void => {
    for (const key of ['connect', 'read', 'write', 'max_connect_timeout', 'max_read_timeout', 'max_write_timeout']) {
      const num = asFiniteNumber(record[key])
      if (num !== undefined) candidates.push(num)
    }
  }
  if (isRecord(value)) collect(value)
  const direct = asFiniteNumber(value)
  if (direct !== undefined) candidates.push(direct)
  if (candidates.length === 0) return undefined
  let max = Math.max(...candidates)
  // Dify's UI stores timeouts in seconds; values <= 120 are treated as seconds.
  if (max <= 120) max *= 1000
  const clamped = clampTimeoutMs(max)
  if (clamped !== max) warnings.push(`HTTP 超时 ${max}ms 超出范围，已限制为 ${clamped}ms`)
  return clamped
}

function convertHttpBody(value: unknown, warnings: string[]): string {
  if (typeof value === 'string') return value
  if (!isRecord(value)) return ''
  const type = asString(value.type) ?? 'none'
  const data = value.data
  if (type === 'none') return ''
  if (type === 'json' || type === 'raw-text') {
    if (typeof data === 'string') return data
    if (data === undefined || data === null) return ''
    warnings.push(`HTTP body（${type}）的 data 不是字符串，已置空`)
    return ''
  }
  if (type === 'form-data' || type === 'x-www-form-urlencoded') {
    if (typeof data === 'string') return data
    if (Array.isArray(data)) {
      const pairs: string[] = []
      for (const item of data) {
        if (!isRecord(item)) continue
        const key = asString(item.key)
        if (!key) continue
        const itemValue = asString(item.value) ?? ''
        pairs.push(type === 'x-www-form-urlencoded'
          ? `${encodeURIComponent(key)}=${encodeURIComponent(itemValue)}`
          : `${key}=${itemValue}`)
      }
      if (pairs.length > 0) {
        warnings.push(`HTTP body 类型 ${type} 已序列化为字符串（文件字段不支持）`)
        return pairs.join('&')
      }
    }
    return ''
  }
  warnings.push(`HTTP body 类型 ${type} 不支持，已置空`)
  return ''
}

function convertAuthorization(value: unknown, headers: VariableAssignment[], ctx: ImportRefContext, warnings: string[]): void {
  if (!isRecord(value)) return
  const type = asString(value.type) ?? 'no-auth'
  if (type === 'no-auth' || type === 'none') return
  if (type !== 'api-key') {
    warnings.push(`HTTP authorization 类型 ${type} 不支持，已忽略`)
    return
  }
  const config = isRecord(value.config) ? value.config : undefined
  const apiKey = config ? asString(config.api_key) ?? '' : ''
  if (apiKey === '') {
    warnings.push('HTTP authorization 缺少 api_key，已忽略')
    return
  }
  const configType = config ? asString(config.type) ?? 'custom' : 'custom'
  const headerName = config && asString(config.header) ? asString(config.header) as string : 'Authorization'
  if (!HEADER_NAME.test(headerName)) {
    warnings.push(`HTTP authorization Header 名不合法，已忽略：${headerName}`)
    return
  }
  const headerValue = configType === 'bearer' ? `Bearer ${apiKey}`
    : configType === 'basic' ? `Basic ${apiKey}`
    : apiKey
  headers.push({ name: headerName, value: convertImportText(headerValue, ctx) })
}

function convertLlmPromptTemplate(value: unknown, warnings: string[]): { system: string[]; user: string[] } {
  const system: string[] = []
  const user: string[] = []
  const items = Array.isArray(value) ? value : isRecord(value) ? [value] : []
  for (const item of items) {
    if (!isRecord(item)) continue
    const role = asString(item.role) ?? 'user'
    const text = asString(item.text) ?? ''
    if (role === 'system') system.push(text)
    else if (role === 'user') user.push(text)
    else warnings.push(`LLM prompt 中 role="${role}" 的消息不支持，已丢弃`)
  }
  return { system, user }
}

/**
 * Full prompt-template conversion for LLM nodes: preserves system/user/assistant
 * ordering and repetition. Jinja2 items are reported and skipped until the
 * template engine supports them.
 */
function convertDifyPromptMessages(value: unknown, warnings: string[]): LlmPromptMessage[] {
  const items = Array.isArray(value) ? value : isRecord(value) ? [value] : []
  const messages: LlmPromptMessage[] = []
  for (const item of items) {
    if (!isRecord(item)) continue
    const roleRaw = asString(item.role) ?? 'user'
    if (roleRaw !== 'system' && roleRaw !== 'user' && roleRaw !== 'assistant') {
      warnings.push(`LLM prompt 中 role="${roleRaw}" 的消息不支持，已丢弃`)
      continue
    }
    const role: LlmPromptRole = roleRaw
    const edition = asString(item.edition_type)
    const plain = asString(item.text)
    const jinja2 = asString(item.jinja2_text)
    if (edition === 'jinja2' || (plain === undefined && jinja2 !== undefined)) {
      messages.push({
        role,
        text: plain ?? '',
        editionType: 'jinja2',
        jinja2Text: jinja2 ?? '',
      })
      continue
    }
    messages.push({ role, text: plain ?? '' })
  }
  return messages
}

/** Import Dify `prompt_config.jinja2_variables` into Studio template-reference mappings. */
function convertDifyJinja2Variables(
  raw: unknown,
  ctx: ImportRefContext,
  warnings: string[],
): LlmJinja2Variable[] {
  if (!Array.isArray(raw)) return []
  const out: LlmJinja2Variable[] = []
  const names = new Set<string>()
  for (const item of raw.slice(0, 32)) {
    if (!isRecord(item)) continue
    const name = (asString(item.variable) ?? asString(item.name) ?? '').trim()
    if (!ENV_NAME.test(name)) {
      warnings.push(`Jinja2 输入变量名「${name || '(空)'}」不合法，已跳过`)
      continue
    }
    if (names.has(name)) {
      warnings.push(`Jinja2 输入变量「${name}」重复，已跳过`)
      continue
    }
    const selector = Array.isArray(item.value_selector)
      ? item.value_selector.filter((part): part is string => typeof part === 'string')
      : []
    if (selector.length === 0) {
      warnings.push(`Jinja2 输入变量「${name}」缺少 value_selector，已跳过`)
      continue
    }
    const value = selectorToRef(selector, ctx)
    if (value === '') {
      warnings.push(`Jinja2 输入变量「${name}」的 value_selector 无法映射，已跳过`)
      continue
    }
    names.add(name)
    out.push({ name, value })
  }
  return out
}

function convertDifyCondition(
  raw: unknown,
  ctx: ImportRefContext,
  label = 'if-else',
): IfElseCondition | undefined {
  if (!isRecord(raw)) return undefined
  const selector = Array.isArray(raw.variable_selector) ? raw.variable_selector.filter((part): part is string => typeof part === 'string') : []
  let left = ''
  if (selector.length > 0) {
    left = selectorToRef(selector, ctx)
  } else {
    ctx.warnings.push(`${label} 条件缺少 variable_selector，left 置空`)
  }
  const operatorRaw = asString(raw.comparison_operator)
  let operator: ComparisonOperator = 'equals'
  if (operatorRaw !== undefined) {
    const mapped = DIFY_OPERATOR_TO_STUDIO[operatorRaw]
    if (mapped !== undefined) operator = mapped
    else ctx.warnings.push(`${label} 比较运算符 "${operatorRaw}" 不支持，按 equals 处理`)
  }
  const value = raw.value
  let right = ''
  if (typeof value === 'string') right = value
  else if (typeof value === 'boolean' || typeof value === 'number') right = String(value)
  else if (Array.isArray(value)) right = value.map((part) => (typeof part === 'string' ? part : JSON.stringify(part))).join(', ')
  return { left, operator, right: convertImportText(right, ctx) }
}

const LOOP_TYPE_ALIASES: Readonly<Record<string, StudioLoopVariableType>> = {
  string: 'string',
  number: 'number',
  boolean: 'boolean',
  object: 'object',
  'array[string]': 'array[string]',
  'array[number]': 'array[number]',
  'array[object]': 'array[object]',
  'array[boolean]': 'array[boolean]',
  array_string: 'array[string]',
  array_number: 'array[number]',
  array_object: 'array[object]',
  array_boolean: 'array[boolean]',
}

function convertDifyLoopVariables(raw: unknown, ctx: ImportRefContext): StudioLoopVariable[] {
  if (!Array.isArray(raw)) return []
  const out: StudioLoopVariable[] = []
  const labels = new Set<string>()
  for (const item of raw.slice(0, 40)) {
    if (!isRecord(item)) continue
    const label = (asString(item.label) ?? asString(item.name) ?? '').trim()
    if (!VARIABLE_NAME.test(label)) {
      ctx.warnings.push(`循环变量名「${label || '(空)'}」不合法，已跳过`)
      continue
    }
    if (labels.has(label)) {
      ctx.warnings.push(`循环变量「${label}」重复，已跳过`)
      continue
    }
    const typeRaw = (asString(item.var_type) ?? asString(item.varType) ?? 'string').trim().toLowerCase()
    const varType = LOOP_TYPE_ALIASES[typeRaw]
    if (!varType) {
      ctx.warnings.push(`循环变量「${label}」的类型「${typeRaw || '(空)'}」不支持，已跳过`)
      continue
    }
    const modeRaw = (asString(item.value_type) ?? asString(item.valueType) ?? 'constant').trim().toLowerCase()
    const valueType: StudioLoopVariable['valueType'] = modeRaw === 'variable' ? 'variable' : 'constant'
    if (modeRaw !== 'constant' && modeRaw !== 'variable') {
      ctx.warnings.push(`循环变量「${label}」的取值方式「${modeRaw}」不支持，按 constant 导入`)
    }
    const rawValue = item.value ?? item.value_selector
    let value = ''
    if (valueType === 'variable') {
      if (Array.isArray(rawValue)) {
        value = selectorToRef(rawValue.filter((part): part is string => typeof part === 'string'), ctx)
      } else if (typeof rawValue === 'string') {
        value = convertImportText(rawValue, ctx)
      }
      if (value.trim() === '') {
        ctx.warnings.push(`循环变量「${label}」缺少可映射的变量引用，已跳过`)
        continue
      }
    } else if (typeof rawValue === 'string') {
      value = rawValue
    } else if (rawValue === undefined || rawValue === null) {
      value = ''
    } else if (typeof rawValue === 'object') {
      value = JSON.stringify(rawValue)
    } else {
      value = String(rawValue)
    }
    labels.add(label)
    out.push({ label, varType, valueType, value })
  }
  if (out.length > 20) {
    ctx.warnings.push('循环变量超过 20 个，已在导入时截断')
    return out.slice(0, 20)
  }
  return out
}

function convertDifyLoopBreakConditions(raw: unknown, ctx: ImportRefContext): IfElseCondition[] {
  if (!Array.isArray(raw)) return []
  if (raw.length > 20) ctx.warnings.push('循环终止条件超过 20 个，已在导入时截断')
  const out: IfElseCondition[] = []
  for (const item of raw.slice(0, 20)) {
    if (!isRecord(item)) continue
    if (item.sub_variable_condition !== undefined && item.sub_variable_condition !== null) {
      ctx.warnings.push('循环终止条件的 sub_variable_condition 暂不支持，已忽略子条件')
    }
    const condition = convertDifyCondition(item, ctx, 'loop')
    if (!condition || condition.left === '') continue
    out.push(condition)
  }
  return out
}

const HUMAN_FIELD_TYPE_ALIASES: Readonly<Record<string, StudioHumanInputFieldType>> = {
  paragraph: 'paragraph',
  'text-input': 'paragraph',
  text: 'paragraph',
  select: 'select',
  file: 'file',
  'file-list': 'file-list',
  file_list: 'file-list',
}

function convertDifyHumanInputFields(raw: unknown, ctx: ImportRefContext): StudioHumanInputField[] {
  if (raw === undefined || raw === null) return []
  if (!Array.isArray(raw)) {
    ctx.warnings.push('人工介入节点的 inputs 不是数组，已忽略表单字段')
    return []
  }
  if (raw.length > STUDIO_HUMAN_INPUT_MAX_FIELDS) {
    ctx.warnings.push(`人工介入表单字段超过 ${STUDIO_HUMAN_INPUT_MAX_FIELDS} 个，已在导入时截断`)
  }
  const out: StudioHumanInputField[] = []
  const names = new Set<string>()
  let fileWarned = false
  for (const item of raw.slice(0, STUDIO_HUMAN_INPUT_MAX_FIELDS)) {
    if (!isRecord(item)) {
      ctx.warnings.push('人工介入表单字段不是对象，已跳过')
      continue
    }
    const name = (asString(item.output_variable_name) ?? asString(item.name) ?? '').trim()
    if (name.length > 30 || !VARIABLE_NAME.test(name)) {
      ctx.warnings.push(`人工介入字段名「${name || '(空)'}」不合法（需为最长 30 字符的标识符），已跳过`)
      continue
    }
    if (names.has(name)) {
      ctx.warnings.push(`人工介入字段「${name}」重复，已跳过`)
      continue
    }
    const typeRaw = (asString(item.type) ?? 'paragraph').trim().toLowerCase()
    const type = HUMAN_FIELD_TYPE_ALIASES[typeRaw]
    if (!type) {
      ctx.warnings.push(`人工介入字段「${name}」的类型「${typeRaw || '(空)'}」不支持，已跳过`)
      continue
    }
    const field: StudioHumanInputField = { name, type }
    if (type === 'paragraph') {
      const def = isRecord(item.default) ? item.default : undefined
      const source = def?.type === 'variable' ? 'variable' : 'constant'
      let value = def?.value === undefined || def?.value === null ? '' : String(def.value)
      if (source === 'variable') {
        const selector = Array.isArray(def?.selector)
          ? def.selector.filter((part): part is string => typeof part === 'string')
          : []
        const ref = selector.length > 0 ? selectorToRef(selector, ctx) : ''
        if (ref.trim() === '') {
          ctx.warnings.push(`人工介入字段「${name}」的变量默认值没有可映射的 selector，已按空常量导入`)
          value = ''
        } else {
          value = ref
        }
        field.defaultSource = 'variable'
        field.defaultValue = value
      } else {
        field.defaultSource = 'constant'
        field.defaultValue = convertImportText(value, ctx)
      }
    } else if (type === 'select') {
      const optionSource = isRecord(item.option_source) ? item.option_source : undefined
      if (optionSource?.type === 'variable') {
        ctx.warnings.push(`人工介入字段「${name}」的选项来自变量，Studio 仅支持常量选项；请导入后补全选项`)
        field.options = []
      } else {
        const options: string[] = []
        const rawOptions = Array.isArray(optionSource?.value) ? optionSource.value : []
        for (const optionRaw of rawOptions.slice(0, 50)) {
          const option = typeof optionRaw === 'string'
            ? optionRaw
            : optionRaw === undefined || optionRaw === null
              ? ''
              : String(optionRaw)
          if (option.trim() === '' || options.includes(option)) continue
          options.push(option)
        }
        field.options = options
      }
    } else if (!fileWarned) {
      ctx.warnings.push('人工介入文件/文件列表字段仅按本地路径文本导入导出；Dify 的文件上传配置不会迁移')
      fileWarned = true
    }
    names.add(name)
    out.push(field)
  }
  return out
}

function convertDifyHumanInputActions(raw: unknown, ctx: ImportRefContext): StudioHumanInputAction[] {
  if (raw === undefined || raw === null) return []
  if (!Array.isArray(raw)) {
    ctx.warnings.push('人工介入节点的 user_actions 不是数组，已忽略动作按钮')
    return []
  }
  if (raw.length > STUDIO_HUMAN_INPUT_MAX_ACTIONS) {
    ctx.warnings.push(`人工介入动作超过 ${STUDIO_HUMAN_INPUT_MAX_ACTIONS} 个，已在导入时截断`)
  }
  const out: StudioHumanInputAction[] = []
  const ids = new Set<string>()
  for (const item of raw.slice(0, STUDIO_HUMAN_INPUT_MAX_ACTIONS)) {
    if (!isRecord(item)) {
      ctx.warnings.push('人工介入动作不是对象，已跳过')
      continue
    }
    const id = (asString(item.id) ?? '').trim()
    if (id === '__timeout') {
      ctx.warnings.push('人工介入动作 __timeout 是 Dify 保留值，已跳过')
      continue
    }
    if (id.length > 20 || !VARIABLE_NAME.test(id)) {
      ctx.warnings.push(`人工介入动作 id「${id || '(空)'}」不合法，已跳过`)
      continue
    }
    if (ids.has(id)) {
      ctx.warnings.push(`人工介入动作 id「${id}」重复，已跳过`)
      continue
    }
    const titleRaw = (asString(item.title) ?? '').trim()
    const title = titleRaw === '' ? id : titleRaw
    if (titleRaw === '') {
      ctx.warnings.push(`人工介入动作「${id}」缺少标题，已用 id 代替`)
    }
    const styleRaw = (asString(item.button_style) ?? 'default').trim()
    const buttonStyle = (STUDIO_HUMAN_INPUT_ACTION_STYLES as readonly string[]).includes(styleRaw)
      ? styleRaw as StudioHumanInputAction['buttonStyle']
      : 'default'
    if (buttonStyle !== styleRaw) {
      ctx.warnings.push(`人工介入动作「${id}」的按钮样式「${styleRaw}」不支持，已按 default 导入`)
    }
    ids.add(id)
    out.push({ id, title, ...(buttonStyle ? { buttonStyle } : {}) })
  }
  return out
}

function convertDifyHumanTimeout(
  raw: unknown,
  unitRaw: unknown,
  ctx: ImportRefContext,
  label: string,
): { timeout: number; unit: 'hour' | 'day' } {
  let timeout = STUDIO_HUMAN_INPUT_DEFAULT_TIMEOUT
  const rawNumber = asFiniteNumber(raw)
  if (raw !== undefined && raw !== null) {
    if (rawNumber === undefined || !Number.isInteger(rawNumber) || rawNumber < 1) {
      ctx.warnings.push(`${label} 的 timeout 不是正整数，已按 ${STUDIO_HUMAN_INPUT_DEFAULT_TIMEOUT} 小时导入`)
    } else if (rawNumber > STUDIO_HUMAN_INPUT_MAX_TIMEOUT) {
      ctx.warnings.push(`${label} 的 timeout=${rawNumber} 超过 ${STUDIO_HUMAN_INPUT_MAX_TIMEOUT}，已限制`)
      timeout = STUDIO_HUMAN_INPUT_MAX_TIMEOUT
    } else {
      timeout = rawNumber
    }
  }
  const unitRawText = (asString(unitRaw) ?? 'hour').trim().toLowerCase()
  let unit: 'hour' | 'day' = 'hour'
  if (unitRawText === 'day') unit = 'day'
  else if (unitRawText !== 'hour') {
    ctx.warnings.push(`${label} 的 timeout_unit「${unitRawText}」不支持，已按 hour 导入`)
  }
  return { timeout, unit }
}

function convertAssignerItems(
  items: unknown,
  ctx: ImportRefContext,
  loopRawId?: string,
): VariableAssignment[] {
  const assignments: VariableAssignment[] = []
  const names = new Set<string>()
  if (!Array.isArray(items)) return assignments
  for (const item of items) {
    if (!isRecord(item)) continue
    const selector = Array.isArray(item.variable_selector)
      ? item.variable_selector.filter((part): part is string => typeof part === 'string')
      : []
    const loopTarget = loopRawId !== undefined && selector.length === 2 && selector[0] === loopRawId
    const sysTarget = selector[0] === 'sys' && selector.length === 2
    if (!loopTarget && !sysTarget) {
      ctx.warnings.push(`variable-assigner 目标 ${JSON.stringify(selector)} 不是 sys.* 工作流变量或当前循环变量，已跳过`)
      continue
    }
    const name = selector[1]
    if (!VARIABLE_NAME.test(name)) {
      ctx.warnings.push(`variable-assigner 变量名不合法，已跳过：${name}`)
      continue
    }
    if (names.has(name)) {
      ctx.warnings.push(`variable-assigner 变量名重复，已跳过：${name}`)
      continue
    }
    names.add(name)
    const inputType = asString(item.input_type) ?? 'constant'
    let value = ''
    if (inputType === 'variable') {
      const valueSelector = Array.isArray(item.value_selector)
        ? item.value_selector.filter((part): part is string => typeof part === 'string')
        : []
      if (valueSelector.length > 0) value = selectorToRef(valueSelector, ctx)
      else {
        value = asString(item.value) ?? ''
        ctx.warnings.push(`variable-assigner "${name}" 声明为 variable 但缺少 value_selector，按常量处理`)
      }
    } else {
      const rawValue = item.value
      value = typeof rawValue === 'string' ? rawValue
        : rawValue === undefined || rawValue === null ? ''
        : String(rawValue)
      value = convertImportText(value, ctx)
    }
    assignments.push({ name, value })
  }
  return assignments
}

/**
 * Import a Dify DSL export into a StudioWorkflow.
 *
 * @throws DifyDslError with a stable code when the input has no graph, or the
 *   converted result would not be a valid workflow (e.g. no start/end node
 *   after skipping unsupported node types).
 */
export function importDifyDsl(dsl: unknown, fallbackName?: string): DifyImportResult {
  if (!isRecord(dsl)) {
    throw new DifyDslError('Dify DSL 必须是一个 JSON 对象', 'DIFY_DSL_INVALID')
  }
  const workflowRoot = isRecord(dsl.workflow) ? dsl.workflow : undefined
  const graph = workflowRoot && isRecord(workflowRoot.graph) ? workflowRoot.graph : isRecord(dsl.graph) ? dsl.graph : undefined
  if (!graph) {
    throw new DifyDslError('Dify DSL 缺少 workflow.graph', 'DIFY_DSL_NO_GRAPH')
  }
  const rawNodes = graph.nodes
  const rawEdges = graph.edges
  if (!Array.isArray(rawNodes) || !Array.isArray(rawEdges)) {
    throw new DifyDslError('workflow.graph.nodes 和 edges 必须是数组', 'DIFY_DSL_NO_GRAPH')
  }

  const warnings: string[] = []
  const skippedNodes: DifySkippedNode[] = []
  const idMap = new Map<string, string>()
  const usedIds = new Set<string>()
  const startIds = new Set<string>()
  const containerStartRawIds = new Set<string>()
  const ctx: ImportRefContext = { idMap, startIds, warnings }
  const environmentVariables = convertDifyEnvironmentVariables(workflowRoot?.environment_variables, warnings)

  // Pass 1: classify nodes, assign stable ids, remember start node ids.
  const parsed: ParsedNode[] = []
  for (const rawNode of rawNodes) {
    if (!isRecord(rawNode)) {
      warnings.push('跳过非法节点（不是对象）')
      continue
    }
    const rawId = asString(rawNode.id) ?? ''
    const data = isRecord(rawNode.data) ? rawNode.data : {}
    const difyType = asString(data.type) ?? asString(rawNode.type) ?? ''
    const rawParentId = asString(rawNode.parentId)
      ?? asString(data.container_id)
      ?? asString(data.iteration_id)
      ?? asString(data.loop_id)
      ?? ''
    if (
      difyType === 'iteration-start'
      || difyType === 'custom-iteration-start'
      || difyType === 'loop-start'
      || difyType === 'custom-loop-start'
    ) {
      if (rawId !== '') containerStartRawIds.add(rawId)
      continue
    }
    const kind = DIFY_TYPE_TO_KIND[difyType]
    if (!kind) {
      skippedNodes.push({ id: rawId || '(无 id)', type: difyType || '(未知)', reason: '不支持的 Dify 节点类型' })
      warnings.push(`节点「${rawId || difyType || '(未知)'}」类型 ${difyType || '(未知)'} 不支持，已跳过（相关连线已删除）`)
      continue
    }
    const id = sanitizeNodeId(rawId, usedIds)
    if (id !== rawId) {
      idMap.set(rawId, id)
      warnings.push(`节点 id「${rawId}」含非法字符或为空，已重写为「${id}」（引用已同步改写）`)
    }
    if (kind === 'start') startIds.add(id)
    const position = isRecord(rawNode.position)
      ? { x: asFiniteNumber(rawNode.position.x) ?? 0, y: asFiniteNumber(rawNode.position.y) ?? 0 }
      : { x: 0, y: 0 }
    parsed.push({ rawId, id, kind, data, position, rawParentId })
  }

  if (parsed.length === 0) {
    throw new DifyDslError('Dify DSL 中没有本插件支持的节点', 'DIFY_DSL_NO_SUPPORTED_NODES')
  }
  const loopRawIds = new Set(parsed.filter((entry) => entry.kind === 'loop').map((entry) => entry.rawId))

  // Iteration bodies: Dify stores body children in the same node list with a
  // parentId (plus legacy iteration_id); edges from the synthetic
  // iteration-start root and between children define the body order. Studio
  // keeps the same child nodes but represents the body as a linear bodyOrder.
  const childrenByRawParent = new Map<string, ParsedNode[]>()
  for (const entry of parsed) {
    if (entry.rawParentId === '') continue
    const children = childrenByRawParent.get(entry.rawParentId) ?? []
    children.push(entry)
    childrenByRawParent.set(entry.rawParentId, children)
  }
  const containerBodyOrders = new Map<string, string[]>()
  for (const entry of parsed) {
    if (entry.kind !== 'iteration' && entry.kind !== 'loop') continue
    const containerLabel = entry.kind === 'loop' ? '循环' : '迭代'
    const startLabel = entry.kind === 'loop' ? 'loop-start' : 'iteration-start'
    const children = childrenByRawParent.get(entry.rawId) ?? []
    if (children.length === 0) {
      warnings.push(`${containerLabel}节点「${entry.data.title || entry.id}」没有子步骤；导入后需在 Studio 添加步骤`)
      continue
    }
    const childRole = new Set(children.map((child) => child.rawId))
    const outgoing = new Map<string, string[]>()
    const incoming = new Map<string, string[]>()
    for (const rawEdge of rawEdges) {
      if (!isRecord(rawEdge)) continue
      const source = asString(rawEdge.source) ?? ''
      const target = asString(rawEdge.target) ?? ''
      if (!childRole.has(source) || !childRole.has(target)) continue
      outgoing.set(source, [...(outgoing.get(source) ?? []), target])
      incoming.set(target, [...(incoming.get(target) ?? []), source])
    }
    const startId = asString(entry.data.start_node_id) ?? ''
    const startTargets = new Set<string>()
    for (const rawEdge of rawEdges) {
      if (!isRecord(rawEdge)) continue
      if ((asString(rawEdge.source) ?? '') !== startId) continue
      const target = asString(rawEdge.target) ?? ''
      if (childRole.has(target)) startTargets.add(target)
    }
    let first: string | undefined
    if (startTargets.size === 1) {
      first = [...startTargets][0]
    } else if (startTargets.size > 1) {
      warnings.push(`${containerLabel}节点「${entry.data.title || entry.id}」的 ${startLabel} 有多个后继；分支${containerLabel}体不保留，按节点顺序导入线性子步骤`)
    }
    if (!first) {
      first = children.find((child) => (incoming.get(child.rawId) ?? []).length === 0)?.rawId
        ?? children[0]?.rawId
    }
    const order: string[] = []
    const visited = new Set<string>()
    let current = first
    let branched = false
    while (current !== undefined && childRole.has(current) && !visited.has(current)) {
      visited.add(current)
      order.push(current)
      const next = [...new Set(outgoing.get(current) ?? [])]
      if (next.length > 1) {
        branched = true
        warnings.push(`${containerLabel}节点「${entry.data.title || entry.id}」的子步骤存在分支；仅按第一条出线顺序导入，请检查`)
        current = next[0]
      } else {
        current = next[0]
      }
    }
    const unreachable = children.filter((child) => !visited.has(child.rawId))
    if (unreachable.length > 0) {
      if (!branched) {
        warnings.push(`${containerLabel}节点「${entry.data.title || entry.id}」有 ${unreachable.length} 个子步骤不在主链路上；已按节点顺序追加为线性步骤`)
      }
      for (const child of unreachable) order.push(child.rawId)
    }
    containerBodyOrders.set(entry.rawId, order.map((rawId) => idMap.get(rawId) ?? rawId))
  }

  // Pass 2: convert each node's data (references need the full id/start map).
  const ifElseFirstCase = new Map<string, string>()
  const classifierHandleMaps = new Map<string, Map<string, string>>()
  const studioNodes: StudioNode[] = []
  for (const entry of parsed) {
    const title = asString(entry.data.title) ?? ''
    const nodeData: StudioNodeData = { kind: entry.kind, title }
    switch (entry.kind) {
      case 'start': {
        const variables = Array.isArray(entry.data.variables) ? entry.data.variables : []
        let input = ''
        let chosenText = false
        for (const variable of variables) {
          if (!isRecord(variable)) continue
          const type = asString(variable.type) ?? ''
          if (!TEXT_START_TYPES.has(type)) continue
          const defaultValue = variable.default
          input = typeof defaultValue === 'string' ? defaultValue
            : defaultValue === undefined || defaultValue === null ? ''
            : String(defaultValue)
          chosenText = true
          break
        }
        if (!chosenText && variables.length > 0) {
          const first = variables.find(isRecord)
          if (first) {
            const defaultValue = first.default
            input = typeof defaultValue === 'string' ? defaultValue
              : defaultValue === undefined || defaultValue === null ? ''
              : String(defaultValue)
          }
          warnings.push(`开始节点没有文本输入变量，已用第一个变量的默认值作为 input`)
        }
        if (variables.length > 1) {
          warnings.push(`开始节点有 ${variables.length} 个输入变量，仅保留第一个文本变量的默认值作为 input（其余及类型信息已丢弃）`)
        }
        if (variables.length === 0) {
          warnings.push('开始节点没有输入变量，input 为空字符串')
        }
        nodeData.input = input
        break
      }
      case 'llm': {
        const rawSelector = entry.data.model_selector
        let envModelName: string | undefined
        if (rawSelector !== undefined && rawSelector !== null) {
          if (
            Array.isArray(rawSelector)
            && rawSelector.length === 2
            && rawSelector[0] === 'env'
            && typeof rawSelector[1] === 'string'
            && ENV_NAME.test(rawSelector[1].trim())
          ) {
            envModelName = rawSelector[1].trim()
            nodeData.modelSelector = ['env', envModelName]
            if (!environmentVariables.some((variable) => variable.name === envModelName)) {
              warnings.push(`LLM 节点引用的环境变量模型「${envModelName}」不存在或不是 LLM，运行时会失败`)
            }
          } else {
            warnings.push(`LLM 节点 model_selector=${JSON.stringify(rawSelector)} 格式不支持，已忽略`)
          }
        }
        const promptMessages = convertDifyPromptMessages(entry.data.prompt_template, warnings)
          .map((message) => ({ ...message, text: convertImportText(message.text, ctx) }))
        if (promptMessages.length > 0) {
          nodeData.promptMessages = promptMessages
        } else {
          warnings.push('LLM 节点没有可导入的提示消息，回退为 {{input}}')
        }
        const promptConfig = isRecord(entry.data.prompt_config) ? entry.data.prompt_config : undefined
        const jinja2Variables = convertDifyJinja2Variables(promptConfig?.jinja2_variables, ctx, warnings)
        if (jinja2Variables.length > 0) nodeData.jinja2Variables = jinja2Variables
        const model = isRecord(entry.data.model) ? entry.data.model : undefined
        if (model) {
          const provider = asString(model.provider)
          const modelName = asString(model.name) ?? asString(model.model)
          if ((provider || modelName) && !envModelName) {
            warnings.push(`LLM 节点模型配置（${provider ?? '?'}/${modelName ?? '?'}）未导入：DSH 使用默认模型路由`)
          }
          const completionParams = isRecord(model.completion_params) ? model.completion_params : undefined
          if (completionParams) {
            const temperature = asFiniteNumber(completionParams.temperature)
            if (temperature !== undefined && temperature >= 0 && temperature <= 2) nodeData.temperature = temperature
            const maxTokens = asFiniteNumber(completionParams.max_tokens) ?? asFiniteNumber(completionParams.maxTokens)
            if (maxTokens !== undefined && maxTokens >= 1) nodeData.maxTokens = Math.min(1_000_000, Math.floor(maxTokens))
            const effort = asString(completionParams.reasoning_effort) ?? asString(completionParams.reasoningEffort)
            if (effort !== undefined) nodeData.reasoningEffort = effort.slice(0, 100)
            for (const unsupported of ['stop', 'top_p', 'frequency_penalty', 'presence_penalty', 'seed', 'top_k', 'min_p', 'repetition_penalty', 'logit_bias']) {
              if (completionParams[unsupported] !== undefined) {
                warnings.push(`LLM 参数 ${unsupported} 在 DSH 中不支持，已忽略`)
              }
            }
            const completionFormat = asString(completionParams.reasoning_format)
            if (completionFormat === 'separated') nodeData.separateReasoning = true
            else if (completionFormat !== undefined && completionFormat !== 'tagged') {
              warnings.push(`LLM 参数 reasoning_format="${completionFormat}" 不支持，已忽略`)
            }
          }
          const nodeFormat = asString(entry.data.reasoning_format)
          if (nodeFormat === 'separated') nodeData.separateReasoning = true
          else if (nodeFormat !== undefined && nodeFormat !== 'tagged') {
            warnings.push(`LLM 节点 reasoning_format="${nodeFormat}" 不支持，已忽略`)
          }
        }
        if (entry.data.structured_output_enabled === true) {
          const structured = isRecord(entry.data.structured_output) ? entry.data.structured_output : undefined
          const schema = structured && isRecord(structured.schema) ? structured.schema : undefined
          if (schema) {
            nodeData.structuredOutputEnabled = true
            nodeData.structuredOutputSchema = JSON.stringify(schema, null, 2)
          } else {
            warnings.push('LLM 节点已启用 structured_output 但缺少 schema，已忽略')
          }
        } else if (entry.data.structured_output !== undefined) {
          warnings.push('LLM 节点的 structured_output 存在但 structured_output_enabled 不为 true，已忽略')
        }
        if (isRecord(entry.data.context)) {
          const contextEnabled = entry.data.context.enabled === true
          const contextSelector = Array.isArray(entry.data.context.variable_selector)
            ? entry.data.context.variable_selector.filter((part): part is string => typeof part === 'string')
            : []
          let contextVariable = ''
          if (contextSelector.length > 0) {
            contextVariable = selectorToRef(contextSelector, ctx)
            if (contextVariable === '') {
              warnings.push(`LLM 节点的 context 变量选择器 ${JSON.stringify(contextSelector)} 无法映射，上下文将为空`)
            }
          }
          if (contextEnabled && contextVariable === '') {
            warnings.push('LLM 节点启用了 context 但缺少可用的 variable_selector，上下文将为空')
          } else if (contextEnabled) {
            const hasPlaceholder = promptMessages.some((message) =>
              message.editionType !== 'jinja2' && message.text.includes('{{#context#}}'))
            if (!hasPlaceholder) {
              warnings.push('LLM 节点启用了 context，但提示消息中没有 {{#context#}}；上下文不会注入提示词（引用来源仍会输出）')
            }
          }
          if (contextEnabled || contextVariable !== '') {
            nodeData.context = {
              enabled: contextEnabled,
              ...(contextVariable !== '' ? { variable: contextVariable } : {}),
            }
          }
        } else if (entry.data.context !== undefined && entry.data.context !== null) {
          warnings.push('LLM 节点的 context 不是对象，已忽略')
        }
        if (isRecord(entry.data.vision) && entry.data.vision.enabled === true) {
          const configs = isRecord(entry.data.vision.configs) ? entry.data.vision.configs : undefined
          const detailRaw = asString(configs?.detail)?.toLowerCase()
          const detail = detailRaw === 'low' ? 'low' : detailRaw === 'high' ? 'high' : undefined
          nodeData.vision = { enabled: true, ...(detail ? { detail } : {}) }
          warnings.push('Dify LLM 的 vision 已保留启用状态与 detail，但文件变量/选择器不迁移；请在本插件 LLM 节点填写本地图片路径')
        }
        if (entry.data.memory !== undefined) {
          warnings.push('LLM 节点的 memory（对话历史）不支持，已忽略')
        }
        break
      }
      case 'question-classifier': {
        const rawClasses = Array.isArray(entry.data.classes) ? entry.data.classes : []
        if (rawClasses.length > STUDIO_QUESTION_CLASSIFIER_MAX_CLASSES) {
          warnings.push(`问题分类器有 ${rawClasses.length} 个分类，超过上限 ${STUDIO_QUESTION_CLASSIFIER_MAX_CLASSES}，多余的已忽略`)
        }
        const classes: StudioQuestionClassifierClass[] = []
        const handleMap = new Map<string, string>()
        const usedClassIds = new Set<string>()
        for (const [index, rawClass] of rawClasses.slice(0, STUDIO_QUESTION_CLASSIFIER_MAX_CLASSES).entries()) {
          if (!isRecord(rawClass)) {
            warnings.push(`问题分类器第 ${index + 1} 个分类不是对象，已跳过`)
            continue
          }
          const rawId = (asString(rawClass.id) ?? '').trim()
          let id = rawId
          const validId = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/.test(id)
          if (!validId || usedClassIds.has(id)) {
            let suffix = index + 1
            while (usedClassIds.has(`class_${suffix}`)) suffix += 1
            id = `class_${suffix}`
            if (rawId !== '' && !handleMap.has(rawId)) handleMap.set(rawId, id)
            warnings.push(`问题分类器分类 id「${rawId || '(空)'}」${validId ? '重复' : '不合法'}，已重写为「${id}」`)
          }
          usedClassIds.add(id)
          const rawName = (asString(rawClass.name) ?? '').trim()
          const rawLabel = (asString(rawClass.label) ?? '').trim()
          const name = rawName !== '' ? rawName : (rawLabel !== '' ? rawLabel : `类别 ${index + 1}`)
          if (rawName === '') warnings.push(`问题分类器分类「${id}」缺少描述，已用「${name}」代替`)
          classes.push({ id, name, label: rawLabel !== '' ? rawLabel : `CLASS ${index + 1}` })
        }
        if (handleMap.size > 0) classifierHandleMaps.set(entry.id, handleMap)
        nodeData.classes = classes
        const querySelector = Array.isArray(entry.data.query_variable_selector)
          ? entry.data.query_variable_selector.filter((part): part is string => typeof part === 'string')
          : []
        const queryRef = querySelector.length > 0 ? selectorToRef(querySelector, ctx) : ''
        nodeData.query = queryRef !== '' ? queryRef : '{{input}}'
        if (querySelector.length === 0) warnings.push('问题分类器缺少输入变量选择器，已回退为 {{input}}')
        else if (queryRef === '') warnings.push('问题分类器的输入变量选择器无法映射，已回退为 {{input}}')
        const instruction = convertImportText(asString(entry.data.instruction) ?? '', ctx)
        if (instruction.trim() !== '') nodeData.instruction = instruction
        const rawModelSelector = entry.data.model_selector
        let envModelName: string | undefined
        if (rawModelSelector !== undefined && rawModelSelector !== null) {
          if (
            Array.isArray(rawModelSelector)
            && rawModelSelector.length === 2
            && rawModelSelector[0] === 'env'
            && typeof rawModelSelector[1] === 'string'
            && ENV_NAME.test(rawModelSelector[1].trim())
          ) {
            envModelName = rawModelSelector[1].trim()
            nodeData.modelSelector = ['env', envModelName]
            if (!environmentVariables.some((variable) => variable.name === envModelName)) {
              warnings.push(`问题分类器引用的环境变量模型「${envModelName}」不存在或不是 LLM，运行时会失败`)
            }
          } else {
            warnings.push(`问题分类器 model_selector=${JSON.stringify(rawModelSelector)} 格式不支持，已忽略`)
          }
        }
        const model = isRecord(entry.data.model) ? entry.data.model : undefined
        if (model) {
          const provider = asString(model.provider)
          const modelName = asString(model.name) ?? asString(model.model)
          if ((provider || modelName) && !envModelName) {
            warnings.push(`问题分类器模型配置（${provider ?? '?'}/${modelName ?? '?'}）未导入：DSH 使用默认模型路由`)
          }
          const completionParams = isRecord(model.completion_params) ? model.completion_params : undefined
          if (completionParams) {
            const temperature = asFiniteNumber(completionParams.temperature)
            if (temperature !== undefined && temperature >= 0 && temperature <= 2) nodeData.temperature = temperature
            const maxTokens = asFiniteNumber(completionParams.max_tokens) ?? asFiniteNumber(completionParams.maxTokens)
            if (maxTokens !== undefined && maxTokens >= 1) nodeData.maxTokens = Math.min(1_000_000, Math.floor(maxTokens))
            const effort = asString(completionParams.reasoning_effort) ?? asString(completionParams.reasoningEffort)
            if (effort !== undefined) nodeData.reasoningEffort = effort.slice(0, 100)
            for (const unsupported of ['stop', 'top_p', 'frequency_penalty', 'presence_penalty', 'seed', 'top_k', 'min_p', 'repetition_penalty', 'logit_bias']) {
              if (completionParams[unsupported] !== undefined) {
                warnings.push(`问题分类器参数 ${unsupported} 在 DSH 中不支持，已忽略`)
              }
            }
          }
        }
        if (isRecord(entry.data.vision) && entry.data.vision.enabled === true) {
          const configs = isRecord(entry.data.vision.configs) ? entry.data.vision.configs : undefined
          const detailRaw = asString(configs?.detail)?.toLowerCase()
          const detail = detailRaw === 'low' ? 'low' : detailRaw === 'high' ? 'high' : undefined
          nodeData.vision = { enabled: true, ...(detail ? { detail } : {}) }
          warnings.push('Dify 问题分类器的 vision 已保留启用状态与 detail，但文件变量/选择器不迁移；请在本插件节点填写本地图片路径')
        }
        if (entry.data.memory !== undefined) {
          warnings.push('问题分类器的 memory（对话历史）不支持，已忽略')
        }
        break
      }
      case 'parameter-extractor': {
        const rawParameters = Array.isArray(entry.data.parameters) ? entry.data.parameters : []
        if (rawParameters.length > STUDIO_PARAMETER_EXTRACTOR_MAX_PARAMETERS) {
          warnings.push(`参数提取器有 ${rawParameters.length} 个参数，超过上限 ${STUDIO_PARAMETER_EXTRACTOR_MAX_PARAMETERS}，多余的已忽略`)
        }
        const parameters: StudioParameterExtractorParameter[] = []
        const usedNames = new Set<string>()
        for (const [index, rawParameter] of rawParameters.slice(0, STUDIO_PARAMETER_EXTRACTOR_MAX_PARAMETERS).entries()) {
          if (!isRecord(rawParameter)) {
            warnings.push(`参数提取器第 ${index + 1} 个参数不是对象，已跳过`)
            continue
          }
          const name = (asString(rawParameter.name) ?? '').trim()
          if (name.length > 30 || !ENV_NAME.test(name) || name.startsWith('__')) {
            warnings.push(`参数提取器参数名「${name || '(空)'}」不合法或为保留名称，已跳过`)
            continue
          }
          if (usedNames.has(name)) {
            warnings.push(`参数提取器参数名「${name}」重复，已跳过`)
            continue
          }
          const typeRaw = (asString(rawParameter.type) ?? 'string').trim()
          let type: StudioParameterExtractorParameter['type'] | undefined
          if (typeRaw === 'bool') type = 'boolean'
          else if (typeRaw === 'select') type = 'string'
          else if ((STUDIO_PARAMETER_EXTRACTOR_TYPES as readonly string[]).includes(typeRaw)) {
            type = typeRaw as StudioParameterExtractorParameter['type']
          }
          if (!type) {
            warnings.push(`参数提取器参数「${name}」类型 ${typeRaw || '(空)'} 不支持，已跳过`)
            continue
          }
          const options: string[] = []
          if (type === 'string' && Array.isArray(rawParameter.options)) {
            for (const rawOption of rawParameter.options.slice(0, 50)) {
              const option = (asString(rawOption) ?? '').trim()
              if (option !== '' && !options.includes(option)) options.push(option)
            }
          }
          if (typeRaw === 'select' && options.length === 0) {
            warnings.push(`参数提取器参数「${name}」为 select 类型但缺少枚举选项，已按普通字符串导入`)
          }
          let description = (asString(rawParameter.description) ?? '').trim().slice(0, 4000)
          if (description === '') {
            description = `提取参数 ${name}`
            warnings.push(`参数提取器参数「${name}」缺少描述，已使用默认描述`)
          }
          usedNames.add(name)
          parameters.push({
            name,
            type,
            description,
            required: rawParameter.required === true,
            ...(options.length > 0 ? { options } : {}),
          })
        }
        nodeData.parameters = parameters
        const querySelector = Array.isArray(entry.data.query)
          ? entry.data.query.filter((part): part is string => typeof part === 'string')
          : Array.isArray(entry.data.query_variable_selector)
            ? entry.data.query_variable_selector.filter((part): part is string => typeof part === 'string')
            : []
        const queryRef = querySelector.length > 0 ? selectorToRef(querySelector, ctx) : ''
        nodeData.query = queryRef !== '' ? queryRef : '{{input}}'
        if (querySelector.length === 0) warnings.push('参数提取器缺少输入变量选择器，已回退为 {{input}}')
        else if (queryRef === '') warnings.push('参数提取器的输入变量选择器无法映射，已回退为 {{input}}')
        const instruction = convertImportText(asString(entry.data.instruction) ?? '', ctx)
        if (instruction.trim() !== '') nodeData.instruction = instruction
        const reasoningMode = (asString(entry.data.reasoning_mode) ?? 'prompt').trim().toLowerCase()
        if (reasoningMode === 'function_call') {
          warnings.push('参数提取器的 reasoning_mode=function_call 暂不支持，将按提示词模式执行')
        } else if (reasoningMode !== '' && reasoningMode !== 'prompt') {
          warnings.push(`参数提取器的 reasoning_mode="${reasoningMode}" 不支持，将按提示词模式执行`)
        }
        const rawModelSelector = entry.data.model_selector
        let envModelName: string | undefined
        if (rawModelSelector !== undefined && rawModelSelector !== null) {
          if (
            Array.isArray(rawModelSelector)
            && rawModelSelector.length === 2
            && rawModelSelector[0] === 'env'
            && typeof rawModelSelector[1] === 'string'
            && ENV_NAME.test(rawModelSelector[1].trim())
          ) {
            envModelName = rawModelSelector[1].trim()
            nodeData.modelSelector = ['env', envModelName]
            if (!environmentVariables.some((variable) => variable.name === envModelName)) {
              warnings.push(`参数提取器引用的环境变量模型「${envModelName}」不存在或不是 LLM，运行时会失败`)
            }
          } else {
            warnings.push(`参数提取器 model_selector=${JSON.stringify(rawModelSelector)} 格式不支持，已忽略`)
          }
        }
        const model = isRecord(entry.data.model) ? entry.data.model : undefined
        if (model) {
          const provider = asString(model.provider)
          const modelName = asString(model.name) ?? asString(model.model)
          if ((provider || modelName) && !envModelName) {
            warnings.push(`参数提取器模型配置（${provider ?? '?'}/${modelName ?? '?'}）未导入：DSH 使用默认模型路由`)
          }
          const completionParams = isRecord(model.completion_params) ? model.completion_params : undefined
          if (completionParams) {
            const temperature = asFiniteNumber(completionParams.temperature)
            if (temperature !== undefined && temperature >= 0 && temperature <= 2) nodeData.temperature = temperature
            const maxTokens = asFiniteNumber(completionParams.max_tokens) ?? asFiniteNumber(completionParams.maxTokens)
            if (maxTokens !== undefined && maxTokens >= 1) nodeData.maxTokens = Math.min(1_000_000, Math.floor(maxTokens))
            const effort = asString(completionParams.reasoning_effort) ?? asString(completionParams.reasoningEffort)
            if (effort !== undefined) nodeData.reasoningEffort = effort.slice(0, 100)
            for (const unsupported of ['stop', 'top_p', 'frequency_penalty', 'presence_penalty', 'seed', 'top_k', 'min_p', 'repetition_penalty', 'logit_bias']) {
              if (completionParams[unsupported] !== undefined) {
                warnings.push(`参数提取器参数 ${unsupported} 在 DSH 中不支持，已忽略`)
              }
            }
          }
        }
        if (isRecord(entry.data.vision) && entry.data.vision.enabled === true) {
          const configs = isRecord(entry.data.vision.configs) ? entry.data.vision.configs : undefined
          const detailRaw = asString(configs?.detail)?.toLowerCase()
          const detail = detailRaw === 'low' ? 'low' : detailRaw === 'high' ? 'high' : undefined
          nodeData.vision = { enabled: true, ...(detail ? { detail } : {}) }
          warnings.push('Dify 参数提取器的 vision 已保留启用状态与 detail，但文件变量/选择器不迁移；请在本插件节点填写本地图片路径')
        }
        if (entry.data.memory !== undefined) {
          warnings.push('参数提取器的 memory（对话历史）不支持，已忽略')
        }
        break
      }
      case 'variable-aggregator': {
        const convertRefs = (rawList: unknown, label: string): string[] => {
          if (!Array.isArray(rawList)) return []
          const refs: string[] = []
          for (const raw of rawList.slice(0, 50)) {
            if (!Array.isArray(raw)) {
              warnings.push(`${label}的变量选择器不是数组，已跳过`)
              continue
            }
            const selector = raw.filter((part): part is string => typeof part === 'string')
            if (selector.length === 0) {
              warnings.push(`${label}存在空的变量选择器，已跳过`)
              continue
            }
            const ref = selectorToRef(selector, ctx)
            if (ref === '') {
              warnings.push(`${label}的变量选择器 ${JSON.stringify(selector)} 无法映射，已跳过`)
              continue
            }
            refs.push(ref)
          }
          return refs
        }
        const rawAdvanced = isRecord(entry.data.advanced_settings) ? entry.data.advanced_settings : undefined
        const groupEnabled = rawAdvanced?.group_enabled === true
        const rawOutputType = (asString(entry.data.output_type) ?? 'any').trim()
        const outputType: StudioAggregatorValueType = (STUDIO_AGGREGATOR_VALUE_TYPES as readonly string[]).includes(rawOutputType)
          ? rawOutputType as StudioAggregatorValueType
          : 'any'
        if (rawOutputType !== outputType) {
          warnings.push(`变量聚合器输出类型 ${rawOutputType || '(空)'} 不支持，已改为 any`)
        }
        nodeData.outputType = outputType
        nodeData.variables = convertRefs(entry.data.variables, '变量聚合器')
        const groups: StudioAggregatorGroup[] = []
        const usedGroupIds = new Set<string>()
        const rawGroups = Array.isArray(rawAdvanced?.groups) ? rawAdvanced?.groups : []
        if (rawGroups.length > 20) warnings.push(`变量聚合器有 ${rawGroups.length} 个分组，超过上限 20，多余的已忽略`)
        for (const [index, rawGroup] of rawGroups.slice(0, 20).entries()) {
          if (!isRecord(rawGroup)) {
            warnings.push(`变量聚合器第 ${index + 1} 个分组不是对象，已跳过`)
            continue
          }
          const rawName = (asString(rawGroup.group_name) ?? '').trim()
          const groupName = rawName !== '' ? rawName : `Group${index + 1}`
          if (rawName === '') warnings.push(`变量聚合器第 ${index + 1} 个分组缺少 group_name，已用 ${groupName}`)
          let groupId = (asString(rawGroup.groupId) ?? asString(rawGroup.group_id) ?? '').trim()
          if (groupId === '' || usedGroupIds.has(groupId)) {
            let suffix = index + 1
            while (usedGroupIds.has(`group_${suffix}`)) suffix += 1
            groupId = `group_${suffix}`
          }
          usedGroupIds.add(groupId)
          const rawGroupType = (asString(rawGroup.output_type) ?? 'any').trim()
          const groupOutputType: StudioAggregatorValueType = (STUDIO_AGGREGATOR_VALUE_TYPES as readonly string[]).includes(rawGroupType)
            ? rawGroupType as StudioAggregatorValueType
            : 'any'
          if (rawGroupType !== groupOutputType) {
            warnings.push(`变量聚合器分组「${groupName}」输出类型 ${rawGroupType || '(空)'} 不支持，已改为 any`)
          }
          const groupVariables = convertRefs(rawGroup.variables, `变量聚合器分组「${groupName}」`)
          if (groupVariables.length === 0) {
            warnings.push(`变量聚合器分组「${groupName}」没有可用变量，已跳过`)
            continue
          }
          groups.push({ groupId, groupName, outputType: groupOutputType, variables: groupVariables })
        }
        if (rawAdvanced !== undefined || groupEnabled || groups.length > 0) {
          nodeData.advancedSettings = { groupEnabled, groups }
        }
        if (groupEnabled && groups.length === 0) {
          warnings.push('变量聚合器启用了聚合分组，但没有可用分组')
        }
        break
      }
      case 'document-extractor': {
        const rawSelector = Array.isArray(entry.data.variable_selector)
          ? entry.data.variable_selector.filter((part): part is string => typeof part === 'string')
          : []
        let source = ''
        if (rawSelector.length === 0) {
          warnings.push('文档提取器缺少 variable_selector，已置空（运行时会返回空文本）')
        } else if (rawSelector[0] === 'sys' && rawSelector[1] === 'files') {
          warnings.push('文档提取器的 sys.files 文件变量不可迁移；请在 Studio 中把输入改为本地文件路径或 JSON 路径数组')
        } else {
          source = selectorToRef(rawSelector, ctx)
          if (source === '') {
            warnings.push(`文档提取器的文件变量选择器 ${JSON.stringify(rawSelector)} 无法映射，已置空`)
          } else {
            warnings.push(`文档提取器的文件变量选择器 ${JSON.stringify(rawSelector)} 已映射为本地路径来源 ${source}；Studio 不迁移文件变量，请确认该引用输出本地路径或 JSON 路径数组`)
          }
        }
        nodeData.documentSource = source
        if (entry.data.is_array_file === true) {
          warnings.push('文档提取器的 is_array_file 仅用于 UI 提示，已忽略；Studio 按输入实际形态决定输出字符串或 JSON 数组')
        }
        break
      }
      case 'list-operator': {
        const rawSelector = Array.isArray(entry.data.variable)
          ? entry.data.variable.filter((part): part is string => typeof part === 'string')
          : []
        let source = rawSelector.length > 0 ? selectorToRef(rawSelector, ctx) : ''
        if (source === '') {
          warnings.push('列表操作符缺少可映射的输入变量选择器，已回退为 {{input}}')
          source = '{{input}}'
        }
        nodeData.listSource = source
        warnings.push('列表操作符在 Studio 中要求输入解析为 JSON 数组文本；Dify 数组变量需改为 JSON 文本来源')
        const typeAlias = (value: unknown): StudioListItemType | undefined => {
          const text = (asString(value) ?? '').trim().toLowerCase()
          if ((STUDIO_LIST_ITEM_TYPES as readonly string[]).includes(text)) return text as StudioListItemType
          const match = text.match(/^array\[(string|number|boolean|file)\]$/)
          return match ? match[1] as StudioListItemType : undefined
        }
        const itemType = typeAlias(entry.data.item_var_type) ?? typeAlias(entry.data.var_type)
        nodeData.listItemType = itemType ?? 'string'
        if (!itemType) {
          warnings.push('列表操作符的元素类型缓存未迁移或不受支持（array[object] 也不支持），已默认按 string 处理；请在 Studio 选择元素类型')
        }
        const filterRaw = isRecord(entry.data.filter_by) ? entry.data.filter_by : undefined
        const rawConditions = Array.isArray(filterRaw?.conditions) ? filterRaw.conditions : []
        if (rawConditions.length > 20) {
          warnings.push(`列表操作符有 ${rawConditions.length} 个过滤条件，超过上限 20，多余的已忽略`)
        }
        const conditions: StudioListFilterCondition[] = []
        for (const rawCondition of rawConditions.slice(0, 20)) {
          if (!isRecord(rawCondition)) {
            warnings.push('列表操作符过滤条件不是对象，已跳过')
            continue
          }
          const rawOperator = (asString(rawCondition.comparison_operator) ?? asString(rawCondition.operator) ?? 'contains').trim()
          const operator: StudioListOperator = (STUDIO_LIST_OPERATORS as readonly string[]).includes(rawOperator)
            ? rawOperator as StudioListOperator
            : 'contains'
          if (rawOperator !== operator) {
            warnings.push(`列表操作符的比较运算符「${rawOperator || '(空)'}」不支持，已按 contains 导入`)
          }
          const rawValue = rawCondition.value
          let value = ''
          if (typeof rawValue === 'string') {
            value = convertImportText(rawValue, ctx)
          } else if (typeof rawValue === 'number' || typeof rawValue === 'boolean') {
            value = String(rawValue)
          } else if (Array.isArray(rawValue)) {
            value = JSON.stringify(rawValue.slice(0, 100).map((item) => (
              typeof item === 'string' ? convertImportText(item, ctx) : String(item)
            )))
          }
          conditions.push({
            key: (asString(rawCondition.key) ?? '').trim(),
            operator,
            value,
          })
        }
        nodeData.listFilter = { enabled: filterRaw?.enabled === true, conditions }
        const extractRaw = isRecord(entry.data.extract_by) ? entry.data.extract_by : undefined
        let serial = '1'
        if (typeof extractRaw?.serial === 'string' && extractRaw.serial.trim() !== '') {
          serial = convertImportText(extractRaw.serial, ctx)
        } else if (typeof extractRaw?.serial === 'number') {
          serial = String(extractRaw.serial)
        }
        nodeData.listExtract = { enabled: extractRaw?.enabled === true, serial }
        const orderRaw = isRecord(entry.data.order_by) ? entry.data.order_by : undefined
        let orderKey = ''
        if (Array.isArray(orderRaw?.key)) {
          orderKey = orderRaw.key.filter((part): part is string => typeof part === 'string').slice(-1)[0] ?? ''
        } else {
          orderKey = (asString(orderRaw?.key) ?? '').trim()
        }
        const directionRaw = (asString(orderRaw?.value) ?? asString(orderRaw?.direction) ?? 'asc').trim().toLowerCase()
        nodeData.listOrder = {
          enabled: orderRaw?.enabled === true,
          key: orderKey.slice(0, 100),
          direction: directionRaw === 'desc' ? 'desc' : 'asc',
        }
        const limitRaw = isRecord(entry.data.limit) ? entry.data.limit : undefined
        let size = 10
        const rawSize = asFiniteNumber(limitRaw?.size)
        if (rawSize !== undefined) size = Math.floor(rawSize)
        else if (limitRaw?.enabled === true) {
          size = -1
          warnings.push('列表操作符 limit 已启用但缺少 size，按不限制（-1）导入')
        }
        nodeData.listLimit = {
          enabled: limitRaw?.enabled === true,
          size: Math.min(100_000, Math.max(-1, size)),
        }
        break
      }
      case 'trigger-schedule': {
        const modeRaw = asString(entry.data.mode) ?? 'visual'
        const frequencyRaw = asString(entry.data.frequency) ?? 'daily'
        nodeData.scheduleMode = modeRaw as StudioScheduleMode
        nodeData.scheduleFrequency = frequencyRaw as StudioScheduleFrequency
        nodeData.scheduleCronExpression = asString(entry.data.cron_expression) ?? ''
        nodeData.scheduleTimezone = asString(entry.data.timezone) ?? 'UTC'
        const rawVisual = isRecord(entry.data.visual_config) ? entry.data.visual_config : undefined
        const visual = defaultScheduleVisualConfig()
        if (rawVisual) {
          const time = asString(rawVisual.time)
          if (time !== undefined) visual.time = time
          if (Array.isArray(rawVisual.weekdays)) {
            visual.weekdays = rawVisual.weekdays
              .filter((item): item is string => typeof item === 'string')
              .map((item) => item as StudioScheduleWeekday)
          }
          const onMinute = asFiniteNumber(rawVisual.on_minute)
          if (onMinute !== undefined) visual.onMinute = onMinute
          if (Array.isArray(rawVisual.monthly_days)) {
            visual.monthlyDays = rawVisual.monthly_days.map((item): StudioScheduleMonthlyDay => {
              if (item === 'last') return 'last'
              return typeof item === 'number' ? item : Number(item)
            })
          }
        }
        nodeData.scheduleVisualConfig = visual
        nodeData.scheduleEnabled = true
        break
      }
      case 'trigger-integration': {
        nodeData.integrationEventName = (asString(entry.data.event_name) ?? '').trim()
        nodeData.integrationEventLabel = (asString(entry.data.event_label) ?? '').trim()
        nodeData.integrationProviderId = (asString(entry.data.provider_id) ?? '').trim()
        nodeData.integrationProviderType = (asString(entry.data.provider_type) ?? '').trim()
        nodeData.integrationProviderName = (asString(entry.data.provider_name) ?? '').trim()
        nodeData.integrationSubscriptionId = (asString(entry.data.subscription_id) ?? '').trim()
        nodeData.integrationPluginUniqueIdentifier = (asString(entry.data.plugin_unique_identifier) ?? '').trim()
        nodeData.integrationPluginId = (asString(entry.data.plugin_id) ?? '').trim()
        nodeData.integrationVersion = (asString(entry.data.version) ?? '').trim()
        nodeData.integrationEventNodeVersion = (asString(entry.data.event_node_version) ?? '').trim()

        const rawParameters = entry.data.event_parameters
        if (isRecord(rawParameters)) {
          const parameters: Record<string, unknown> = {}
          for (const [name, value] of Object.entries(rawParameters)) {
            if (
              isRecord(value)
              && typeof value.type === 'string'
              && Object.prototype.hasOwnProperty.call(value, 'value')
            ) {
              if (value.type !== 'constant') {
                ctx.warnings.push(`集成触发器事件参数「${name}」的类型「${value.type}」不支持，按常量值导入`)
              }
              parameters[name] = value.value
            } else {
              parameters[name] = value
            }
          }
          nodeData.integrationEventParameters = JSON.stringify(parameters)
        } else if (rawParameters !== undefined && rawParameters !== null) {
          ctx.warnings.push(`集成触发器「${entry.data.title || entry.id}」的 event_parameters 不是对象，已忽略`)
        }

        if (isRecord(entry.data.output_schema)) {
          nodeData.integrationOutputSchema = JSON.stringify(entry.data.output_schema)
        } else if (entry.data.output_schema !== undefined && entry.data.output_schema !== null) {
          ctx.warnings.push(`集成触发器「${entry.data.title || entry.id}」的 output_schema 不是对象，已忽略`)
        }
        if (isRecord(entry.data.event_configurations)) {
          nodeData.integrationEventConfigurations = JSON.stringify(entry.data.event_configurations)
        }
        warnings.push(`集成触发器「${entry.data.title || entry.id}」导入为 Studio 本地事件触发器：Dify 插件订阅/provider 回调不迁移，本地通过 /integration-event 注入事件；请核对事件参数与输出 Schema`)
        break
      }
      case 'trigger-webhook': {
        const method = (asString(entry.data.method) ?? 'POST').trim().toUpperCase()
        const contentType = (asString(entry.data.content_type) ?? 'application/json').trim().toLowerCase()
        nodeData.webhookMethod = method as StudioNodeData['webhookMethod']
        nodeData.webhookContentType = contentType as StudioNodeData['webhookContentType']
        nodeData.webhookHeaders = (Array.isArray(entry.data.headers)
          ? entry.data.headers
          : []) as StudioNodeData['webhookHeaders']
        nodeData.webhookParams = (Array.isArray(entry.data.params)
          ? entry.data.params
          : []) as StudioNodeData['webhookParams']
        nodeData.webhookBody = (Array.isArray(entry.data.body)
          ? entry.data.body
          : []) as StudioNodeData['webhookBody']
        nodeData.webhookAsyncMode = entry.data.async_mode !== false
        const statusCode = entry.data.status_code
        nodeData.webhookStatusCode = typeof statusCode === 'number'
          ? statusCode
          : typeof statusCode === 'string' && statusCode.trim() !== ''
            ? Number(statusCode)
            : 200
        nodeData.webhookResponseBody = asString(entry.data.response_body) ?? ''
        if (entry.data.async_mode === false) {
          warnings.push(`Webhook 触发器「${entry.data.title || entry.id}」在 Dify 中 async_mode=false；本地将等待运行结束后再返回，Dify 侧仍可能按异步执行`)
        }
        warnings.push(`Webhook 触发器「${entry.data.title || entry.id}」导入为 Studio 本地 Webhook 入口：Dify 的 webhook_url/webhook_debug_url 不迁移，本地地址由应用与节点生成，调用受 DSH 本地认证边界保护；请核对请求参数与响应设置`)
        break
      }
      case 'human-input': {
        nodeData.formContent = convertImportText(asString(entry.data.form_content) ?? '', ctx)
        nodeData.humanInputs = convertDifyHumanInputFields(entry.data.inputs, ctx)
        nodeData.humanActions = convertDifyHumanInputActions(entry.data.user_actions, ctx)
        const timeout = convertDifyHumanTimeout(
          entry.data.timeout,
          entry.data.timeout_unit,
          ctx,
          `人工介入节点「${entry.data.title || entry.id}」`,
        )
        nodeData.humanTimeout = timeout.timeout
        nodeData.humanTimeoutUnit = timeout.unit
        if (nodeData.humanActions.length === 0) {
          warnings.push(`人工介入节点「${entry.data.title || entry.id}」没有动作按钮；导入后需在 Studio 添加动作并连接出线`)
        }
        if (Array.isArray(entry.data.delivery_methods) && entry.data.delivery_methods.length > 0) {
          warnings.push(`人工介入节点「${entry.data.title || entry.id}」的 delivery_methods（WebApp/Email/Slack 等投递）不迁移；Studio 仅提供本地表单停靠`)
        }
        if (
          entry.data.version === '2'
          || entry.data.version === 2
          || entry.data.recipients_spec !== undefined
          || entry.data.message_template !== undefined
        ) {
          warnings.push(`人工介入节点「${entry.data.title || entry.id}」的 v2 收件人/消息模板/调试通道不迁移；表单字段、动作与超时仍按 v1 表单导入`)
        }
        break
      }
      case 'loop': {
        const rawCount = asFiniteNumber(entry.data.loop_count)
        let loopCount = 10
        if (rawCount === undefined) {
          if (entry.data.loop_count !== undefined) {
            warnings.push(`循环节点「${entry.data.title || entry.id}」的 loop_count 不是数字，已按 10 导入`)
          }
        } else {
          if (!Number.isInteger(rawCount) || rawCount < 1 || rawCount > STUDIO_LOOP_MAX_COUNT) {
            warnings.push(`循环节点「${entry.data.title || entry.id}」的 loop_count=${String(rawCount)} 超出 1–${STUDIO_LOOP_MAX_COUNT} 或不是整数，已限制`)
          }
          loopCount = Math.min(STUDIO_LOOP_MAX_COUNT, Math.max(1, Math.floor(rawCount)))
        }
        nodeData.loopCount = loopCount
        nodeData.loopVariables = convertDifyLoopVariables(entry.data.loop_variables, ctx)
        nodeData.breakConditions = convertDifyLoopBreakConditions(entry.data.break_conditions, ctx)
        nodeData.breakLogic = entry.data.logical_operator === 'or' ? 'or' : 'and'
        if (entry.data.error_handle_mode !== undefined && entry.data.error_handle_mode !== null) {
          warnings.push(`循环节点「${entry.data.title || entry.id}」的 error_handle_mode 不受支持，已忽略`)
        }
        nodeData.bodyOrder = containerBodyOrders.get(entry.rawId) ?? []
        if (nodeData.bodyOrder.length === 0) {
          warnings.push(`循环节点「${entry.data.title || entry.id}」没有子步骤；导入后需在 Studio 添加步骤`)
        }
        warnings.push(`循环节点「${entry.data.title || entry.id}」仅迁移线性子步骤；条件分支、嵌套循环/迭代等结构不会完整保留`)
        break
      }
      case 'iteration': {
        const rawSelector = Array.isArray(entry.data.iterator_selector)
          ? entry.data.iterator_selector.filter((part): part is string => typeof part === 'string')
          : []
        if (rawSelector.length > 0) {
          const mapped = selectorToRef(rawSelector, ctx)
          nodeData.iteratorSource = mapped !== '' ? mapped : '{{input}}'
        } else {
          nodeData.iteratorSource = '{{input}}'
          warnings.push(`迭代节点「${entry.data.title || entry.id}」缺少 iterator_selector，已按 {{input}} 导入`)
        }
        const outputSelector = Array.isArray(entry.data.output_selector)
          ? entry.data.output_selector.filter((part): part is string => typeof part === 'string')
          : []
        if (outputSelector.length > 0) {
          nodeData.outputNodeId = idMap.get(outputSelector[0]) ?? outputSelector[0]
          nodeData.outputField = outputSelector.slice(1).join('.') || 'text'
        } else {
          warnings.push(`迭代节点「${entry.data.title || entry.id}」缺少 output_selector，导入后需选择输出步骤`)
        }
        nodeData.bodyOrder = containerBodyOrders.get(entry.rawId) ?? []
        if (nodeData.bodyOrder.length === 0) {
          warnings.push(`迭代节点「${entry.data.title || entry.id}」没有子步骤；导入后需在 Studio 添加步骤`)
        }
        nodeData.isParallel = entry.data.is_parallel === true
        let parallelNums = 10
        const parallelRaw = asFiniteNumber(entry.data.parallel_nums)
        if (parallelRaw !== undefined) {
          if (parallelRaw < 1 || parallelRaw > STUDIO_ITERATION_MAX_PARALLEL) {
            warnings.push(`迭代节点「${entry.data.title || entry.id}」parallel_nums=${String(parallelRaw)} 超出 1–${STUDIO_ITERATION_MAX_PARALLEL}，已限制`)
          }
          parallelNums = Math.min(
            STUDIO_ITERATION_MAX_PARALLEL,
            Math.max(1, Math.floor(parallelRaw)),
          )
        }
        nodeData.parallelNums = parallelNums
        const modeRaw = asString(entry.data.error_handle_mode) ?? 'terminated'
        let mode: StudioIterationErrorMode = 'terminated'
        if ((STUDIO_ITERATION_ERROR_MODES as readonly string[]).includes(modeRaw)) {
          mode = modeRaw as StudioIterationErrorMode
        } else {
          warnings.push(`迭代节点「${entry.data.title || entry.id}」的 error_handle_mode="${modeRaw}" 不支持，已按 terminated 导入`)
        }
        nodeData.errorHandleMode = mode
        nodeData.flattenOutput = entry.data.flatten_output !== false
        const iteratorInputType = asString(entry.data.iterator_input_type)
        if (iteratorInputType !== undefined && iteratorInputType.trim() !== '') {
          nodeData.iteratorInputType = iteratorInputType.trim()
        }
        const iteratorOutputType = asString(entry.data.output_type)
        if (iteratorOutputType !== undefined && iteratorOutputType.trim() !== '') {
          nodeData.iteratorOutputType = iteratorOutputType.trim()
        }
        warnings.push(`迭代节点「${entry.data.title || entry.id}」仅迁移线性顺序子步骤；Dify 迭代体中的分支、嵌套与循环结构不会完整保留`)
        break
      }
      case 'agent': {
        const { system, user } = convertLlmPromptTemplate(entry.data.prompt_template, warnings)
        if (system.length > 0) nodeData.systemPrompt = convertImportText(system.join('\n\n'), ctx)
        nodeData.prompt = user.length > 0 ? convertImportText(user.join('\n\n'), ctx) : '{{input}}'
        warnings.push('Dify Agent 节点的策略/工具/模型配置未导入：使用 DSH Agent 默认 preset 与工具；需要时请设置 Agent 节点的 presetId / 工作目录')
        break
      }
      case 'code': {
        const languageRaw = asString(entry.data.code_language) ?? 'python3'
        if (languageRaw !== 'python3' && languageRaw !== 'javascript') {
          warnings.push(`代码节点语言 "${languageRaw}" 不支持，按 python 处理`)
        }
        nodeData.language = languageRaw === 'javascript' ? 'javascript' : 'python'
        nodeData.code = asString(entry.data.code) ?? ''
        const variables = Array.isArray(entry.data.variables) ? entry.data.variables : []
        if (variables.length > 0) {
          warnings.push(`代码节点的 ${variables.length} 个 Dify 输入变量已丢弃：DSH 代码契约为 main(inputs)，inputs 固定为 {input, vars, nodes}`)
        }
        break
      }
      case 'http': {
        const methodRaw = (asString(entry.data.method) ?? 'GET').toUpperCase()
        if ((HTTP_METHODS as readonly string[]).includes(methodRaw)) {
          nodeData.method = methodRaw as HttpMethod
        } else {
          warnings.push(`HTTP 方法 "${methodRaw}" 不支持，按 GET 处理`)
          nodeData.method = 'GET'
        }
        nodeData.url = convertImportText(asString(entry.data.url) ?? '', ctx)
        const headers = parseHeaderPairs(entry.data.headers, warnings)
          .map((header) => ({ name: header.name, value: convertImportText(header.value, ctx) }))
        convertAuthorization(entry.data.authorization, headers, ctx, warnings)
        nodeData.headers = headers
        const params = parseParamPairs(entry.data.params, warnings)
        if (params.length > 0) {
          nodeData.url = appendQueryParams(nodeData.url, params, warnings)
        }
        nodeData.body = convertImportText(convertHttpBody(entry.data.body, warnings), ctx)
        const timeoutMs = convertHttpTimeout(entry.data.timeout, warnings)
        if (timeoutMs !== undefined) nodeData.timeoutMs = timeoutMs
        warnings.push('HTTP 节点提示：DSH 不跟随重定向且禁止访问私网/内网地址，与 Dify 行为可能不同')
        break
      }
      case 'if-else': {
        const cases = Array.isArray(entry.data.cases) ? entry.data.cases : []
        let logic: 'and' | 'or' = 'and'
        let conditions: IfElseCondition[] = []
        if (cases.length > 0) {
          const firstCase = cases[0]
          if (isRecord(firstCase)) {
            logic = firstCase.logical_operator === 'or' ? 'or' : 'and'
            conditions = (Array.isArray(firstCase.conditions) ? firstCase.conditions : [])
              .map((condition) => convertDifyCondition(condition, ctx))
              .filter((condition): condition is IfElseCondition => condition !== undefined)
            const caseId = asString(firstCase.case_id)
            if (caseId) ifElseFirstCase.set(entry.id, caseId)
          }
          if (cases.length > 1) {
            warnings.push(`条件分支有 ${cases.length} 个 case，仅第一个 case 映射为 true 分支，其余 case 的出线按 false 处理（可能产生多条 false 出线）`)
          }
        } else {
          // Legacy shape: data.conditions + data.logical_operator.
          logic = entry.data.logical_operator === 'or' ? 'or' : 'and'
          conditions = (Array.isArray(entry.data.conditions) ? entry.data.conditions : [])
            .map((condition) => convertDifyCondition(condition, ctx))
            .filter((condition): condition is IfElseCondition => condition !== undefined)
        }
        nodeData.logic = logic
        nodeData.conditions = conditions
        if (conditions.length === 0) {
          warnings.push('条件分支没有有效条件；运行时会要求至少一个条件')
        }
        break
      }
      case 'template-transform': {
        nodeData.template = convertImportText(asString(entry.data.template) ?? '', ctx)
        const variables = Array.isArray(entry.data.variables) ? entry.data.variables : []
        if (variables.length > 0) {
          warnings.push(`模板节点的 ${variables.length} 个变量声明已丢弃（模板中的 {{#...#}} 引用已保留）`)
        }
        break
      }
      case 'variable-assigner': {
        const items = entry.data.items
        if (Array.isArray(items)) {
          const loopParent = entry.rawParentId !== '' && loopRawIds.has(entry.rawParentId)
            ? entry.rawParentId
            : undefined
          nodeData.assignments = convertAssignerItems(items, ctx, loopParent)
        } else if (isRecord(entry.data.advanced_settings)) {
          warnings.push('variable-assigner 使用新的 advanced_settings 格式，仅支持旧的 items 格式，赋值列表为空')
        }
        break
      }
      case 'end': {
        const rawOutputs = Array.isArray(entry.data.outputs) ? entry.data.outputs : []
        const outputVariables: StudioOutputVariable[] = []
        const outputNames = new Set<string>()
        for (const rawOutput of rawOutputs.slice(0, 32)) {
          if (!isRecord(rawOutput)) continue
          const name = (asString(rawOutput.variable) ?? asString(rawOutput.name) ?? '').trim()
          if (!ENV_NAME.test(name)) {
            warnings.push(`输出节点变量名「${name || '(空)'}」不合法，已跳过`)
            continue
          }
          if (outputNames.has(name)) {
            warnings.push(`输出节点变量名「${name}」重复，已跳过`)
            continue
          }
          const selector = Array.isArray(rawOutput.value_selector)
            ? rawOutput.value_selector.filter((part): part is string => typeof part === 'string')
            : []
          if (selector.length === 0) {
            warnings.push(`输出节点变量「${name}」缺少 value_selector，已跳过`)
            continue
          }
          const value = selectorToRef(selector, ctx)
          if (value === '') {
            warnings.push(`输出节点变量「${name}」的 value_selector 无法映射，已跳过`)
            continue
          }
          const typeRaw = (asString(rawOutput.value_type) ?? 'string').trim()
          const type: StudioOutputValueType = (STUDIO_OUTPUT_VALUE_TYPES as readonly string[]).includes(typeRaw)
            ? typeRaw as StudioOutputValueType
            : 'string'
          outputNames.add(name)
          outputVariables.push({ name, value, type })
        }
        if (outputVariables.length > 0) {
          nodeData.outputs = outputVariables
        }
        break
      }
      case 'answer': {
        nodeData.answer = convertImportText(asString(entry.data.answer) ?? '', ctx) || '{{input}}'
        const variables = Array.isArray(entry.data.variables) ? entry.data.variables : []
        if (variables.length > 0) {
          warnings.push(`回答节点的 ${variables.length} 个变量声明已丢弃（模板中的 {{#...#}} 引用已保留）`)
        }
        break
      }
      case 'knowledge-retrieval': {
        // Dify dataset_ids cannot be mapped onto local knowledge bases: the
        // imported node starts unbound and must be re-bound in the Studio UI.
        nodeData.knowledgeBaseId = ''
        nodeData.query = '{{input}}'
        const multiConfig = isRecord(entry.data.multiple_retrieval_config) ? entry.data.multiple_retrieval_config : undefined
        const singleConfig = isRecord(entry.data.single_retrieval_config) ? entry.data.single_retrieval_config : undefined
        const config = multiConfig ?? singleConfig
        const topKRaw = config ? asFiniteNumber(config.top_k) : undefined
        nodeData.topK = topKRaw !== undefined ? Math.min(10, Math.max(1, Math.floor(topKRaw))) : 3
        const thresholdRaw = config ? asFiniteNumber(config.score_threshold) : undefined
        nodeData.scoreThreshold = thresholdRaw !== undefined && thresholdRaw >= 0 ? Math.min(thresholdRaw, 1_000_000) : 0
        const datasetIds = Array.isArray(entry.data.dataset_ids) ? entry.data.dataset_ids : []
        if (datasetIds.length > 0) {
          warnings.push('Dify 知识库数据集需要重新绑定到本地知识库')
        }
        const selector = Array.isArray(entry.data.query_variable_selector)
          ? entry.data.query_variable_selector.filter((part): part is string => typeof part === 'string')
          : []
        if (selector.length > 0 && !(selector.length === 2 && selector[0] === 'sys' && selector[1] === 'query')) {
          warnings.push('查询变量选择器已简化为 {{input}}')
        }
        const hasReranking = [multiConfig, singleConfig].some((candidate) =>
          candidate !== undefined
          && (candidate.reranking_enable === true
            || (candidate.reranking_mode !== undefined && candidate.reranking_mode !== null)
            || (candidate.weights !== undefined && candidate.weights !== null)))
        if (hasReranking) {
          warnings.push('知识检索节点的 reranking/权重配置不支持，已忽略')
        }
        break
      }
    }
    const retryRaw = entry.data.retry_config
    const errorStrategyRaw = entry.data.error_strategy
    const defaultsRaw = entry.data.default_value
    if (isErrorHandlingKind(entry.kind)) {
      const retryConfig = normalizeRetryConfig(retryRaw)
      if (retryConfig) nodeData.retryConfig = retryConfig
      const strategy = normalizeErrorStrategy(errorStrategyRaw)
      if (errorStrategyRaw !== undefined && errorStrategyRaw !== 'none' && strategy === undefined) {
        warnings.push(`节点「${title || entry.id}」的 error_strategy="${String(errorStrategyRaw)}" 不支持，已忽略`)
      }
      if (strategy === 'default-value') {
        nodeData.errorStrategy = 'default-value'
        const defaults = importDifyDefaultValues(entry.kind, defaultsRaw, warnings)
        if (defaults.length > 0) nodeData.defaultValues = defaults
        else if (defaultsRaw !== undefined) warnings.push(`节点「${title || entry.id}」的 default_value 为空或全部无效，已忽略`)
      } else if (strategy === 'fail-branch') {
        nodeData.errorStrategy = 'fail-branch'
        if (defaultsRaw !== undefined) {
          warnings.push(`节点「${title || entry.id}」的 error_strategy 为 fail-branch，default_value 已忽略`)
        }
      } else if (defaultsRaw !== undefined) {
        warnings.push(`节点「${title || entry.id}」存在 default_value 但未设置 default-value 策略，已忽略`)
      }
    } else if (retryRaw !== undefined || errorStrategyRaw !== undefined || defaultsRaw !== undefined) {
      warnings.push(`节点「${title || entry.id}」类型 ${entry.kind} 不支持错误处理配置，已忽略 retry_config/error_strategy/default_value`)
    }
    const rawParentStudioId = entry.rawParentId !== ''
      ? (idMap.get(entry.rawParentId) ?? entry.rawParentId)
      : ''
    studioNodes.push({
      id: entry.id,
      type: entry.kind,
      position: entry.position,
      data: nodeData,
      ...(rawParentStudioId !== '' ? { containerId: rawParentStudioId } : {}),
    })
  }

  // Edges: drop edges touching skipped/unknown nodes, map handles.
  const keptIds = new Set(studioNodes.map((node) => node.id))
  const kindById = new Map(studioNodes.map((node) => [node.id, node.type]))
  const nodeById = new Map(studioNodes.map((node) => [node.id, node]))
  const rawParentByRawId = new Map(parsed.map((entry) => [entry.rawId, entry.rawParentId]))
  const studioEdges: StudioEdge[] = []
  const usedEdgeIds = new Set<string>()
  let edgeIndex = 0
  for (const rawEdge of rawEdges) {
    edgeIndex += 1
    if (!isRecord(rawEdge)) continue
    const rawSource = asString(rawEdge.source) ?? ''
    const rawTarget = asString(rawEdge.target) ?? ''
    if (containerStartRawIds.has(rawSource) || containerStartRawIds.has(rawTarget)) {
      // Synthetic iteration/loop-start edges are represented by bodyOrder in Studio.
      continue
    }
    const sourceParent = rawParentByRawId.get(rawSource)
    const targetParent = rawParentByRawId.get(rawTarget)
    const sourceIsBodyChild = sourceParent !== undefined && sourceParent !== ''
    const targetIsBodyChild = targetParent !== undefined && targetParent !== ''
    if (sourceIsBodyChild && targetIsBodyChild) {
      // Body edges (including branches) are converted into the linear bodyOrder.
      continue
    }
    if (sourceIsBodyChild || targetIsBodyChild) {
      warnings.push(`迭代体子步骤与外部节点之间的连线 ${rawSource} → ${rawTarget} 不受支持，已删除`)
      continue
    }
    const source = idMap.get(rawSource) ?? rawSource
    const target = idMap.get(rawTarget) ?? rawTarget
    if (!keptIds.has(source) || !keptIds.has(target)) {
      warnings.push(`连线 ${rawSource} → ${rawTarget} 的端点被跳过或不存在，已删除`)
      continue
    }
    if (source === target) {
      warnings.push(`连线 ${source} → ${target} 是自环，已删除`)
      continue
    }
    let sourceHandle = 'out'
    const rawHandle = asString(rawEdge.sourceHandle) ?? ''
    if (rawHandle === 'fail-branch') {
      if (nodeById.get(source)?.data.errorStrategy === 'fail-branch') {
        sourceHandle = 'fail-branch'
      } else {
        warnings.push(`连线 ${source} → ${target} 使用异常出口，但源节点未启用异常分支，已删除`)
        continue
      }
    } else if (kindById.get(source) === 'if-else') {
      const handle = rawHandle
      const firstCaseId = ifElseFirstCase.get(source)
      if (handle === 'true') sourceHandle = 'true'
      else if (handle === 'false') sourceHandle = 'false'
      else if (firstCaseId !== undefined && handle === firstCaseId) sourceHandle = 'true'
      else {
        sourceHandle = 'false'
        if (handle !== '' && handle !== 'false') {
          warnings.push(`条件分支出线句柄 "${handle}" 不是第一个 case，已按 false 分支处理`)
        }
      }
    } else if (kindById.get(source) === 'question-classifier') {
      const classes = nodeById.get(source)?.data.classes ?? []
      const mapped = classifierHandleMaps.get(source)?.get(rawHandle) ?? rawHandle
      if (mapped !== '' && classes.some((item) => item.id === mapped)) {
        sourceHandle = mapped
      } else {
        const byName = classes.find((item) => item.name === rawHandle)
        if (byName) {
          sourceHandle = byName.id
          warnings.push(`问题分类器出线句柄 "${rawHandle}" 是分类描述而非 id，已按分类「${byName.label}」映射`)
        } else if (rawHandle === '' && classes.length === 1) {
          sourceHandle = classes[0].id
          warnings.push(`问题分类器的连线缺少出线句柄，已按唯一分类「${classes[0].label}」映射`)
        } else {
          warnings.push(`问题分类器的出线句柄 "${rawHandle}" 不属于任何分类，已删除该连线`)
          continue
        }
      }
    } else if (isRootNodeKind(kindById.get(source) ?? '')) {
      // Dify commonly uses "source" for start/trigger edges; Studio stores "out".
      if (rawHandle === '' || rawHandle === 'out' || rawHandle === 'source') {
        sourceHandle = 'out'
      } else {
        warnings.push(`根部节点「${nodeById.get(source)?.data.title || source}」的出线句柄 "${rawHandle}" 不支持，已按 out 处理`)
      }
    } else if (kindById.get(source) === 'human-input') {
      const actions = nodeById.get(source)?.data.humanActions ?? []
      if (rawHandle !== '' && actions.some((item) => item.id === rawHandle)) {
        sourceHandle = rawHandle
      } else {
        const byTitle = actions.find((item) => item.title === rawHandle)
        if (byTitle) {
          sourceHandle = byTitle.id
          warnings.push(`人工介入出线句柄 "${rawHandle}" 是动作标题而非 id，已按动作「${byTitle.title}」映射`)
        } else if (rawHandle === '' && actions.length === 1) {
          sourceHandle = actions[0].id
          warnings.push(`人工介入的连线缺少出线句柄，已按唯一动作「${actions[0].title}」映射`)
        } else {
          warnings.push(`人工介入的出线句柄 "${rawHandle}" 不属于任何动作，已删除该连线`)
          continue
        }
      }
    } else if (rawHandle !== '' && rawHandle !== 'out') {
      warnings.push(`节点「${nodeById.get(source)?.data.title || source}」的出线句柄 "${rawHandle}" 不支持，已按 out 处理`)
    }
    let edgeId = asString(rawEdge.id) ?? ''
    if (edgeId === '' || usedEdgeIds.has(edgeId)) {
      edgeId = `edge-${source}-${sourceHandle}-${target}-${edgeIndex}`
      let suffix = 2
      while (usedEdgeIds.has(edgeId)) {
        edgeId = `edge-${source}-${sourceHandle}-${target}-${edgeIndex}-${suffix}`
        suffix += 1
      }
    }
    usedEdgeIds.add(edgeId)
    studioEdges.push({ id: edgeId, source, target, sourceHandle, targetHandle: 'in' })
  }

  // Structural warnings for the deterministic-path engine.
  const incoming = new Map<string, number>()
  const outgoing = new Map<string, number>()
  const trueOut = new Map<string, number>()
  const falseOut = new Map<string, number>()
  const failBranchOut = new Map<string, number>()
  for (const edge of studioEdges) {
    incoming.set(edge.target, (incoming.get(edge.target) ?? 0) + 1)
    outgoing.set(edge.source, (outgoing.get(edge.source) ?? 0) + 1)
    if (kindById.get(edge.source) === 'if-else') {
      if (edge.sourceHandle === 'true') trueOut.set(edge.source, (trueOut.get(edge.source) ?? 0) + 1)
      if (edge.sourceHandle === 'false') falseOut.set(edge.source, (falseOut.get(edge.source) ?? 0) + 1)
    }
    if (edge.sourceHandle === 'fail-branch') failBranchOut.set(edge.source, (failBranchOut.get(edge.source) ?? 0) + 1)
  }
  for (const node of studioNodes) {
    if (isRootNodeKind(node.type)) continue
    if ((incoming.get(node.id) ?? 0) === 0) {
      warnings.push(`节点「${node.data.title || node.id}」没有入线（可能因跳过节点导致），运行时会失败`)
    }
    if (node.type === 'end' || node.type === 'answer') continue
    if ((outgoing.get(node.id) ?? 0) === 0) {
      warnings.push(`节点「${node.data.title || node.id}」没有出线（可能因跳过节点导致），运行时会失败`)
    }
    if (node.type === 'if-else') {
      if ((trueOut.get(node.id) ?? 0) !== 1 || (falseOut.get(node.id) ?? 0) !== 1) {
        warnings.push(`条件分支「${node.data.title || node.id}」需要恰好一条 true 和一条 false 出线`)
      }
    }
    if (node.type === 'question-classifier') {
      const linked = new Set(
        studioEdges
          .filter((edge) => edge.source === node.id)
          .map((edge) => edge.sourceHandle ?? ''),
      )
      for (const item of node.data.classes ?? []) {
        if (!linked.has(item.id)) {
          warnings.push(`问题分类器「${node.data.title || node.id}」的分类「${item.label}」没有出线，命中该分类时会运行失败`)
        }
      }
    }
    if (node.data.errorStrategy === 'fail-branch' && (failBranchOut.get(node.id) ?? 0) !== 1) {
      warnings.push(`节点「${node.data.title || node.id}」启用了异常分支，需要恰好一条 fail-branch 出线`)
    }
  }

  const appName = asString(isRecord(dsl.app) ? dsl.app.name : undefined) ?? fallbackName ?? '新工作流'
  const candidate = {
    version: '0.2.0',
    kind: 'app',
    app: { mode: 'workflow', name: appName },
    workflow: {
      graph: { nodes: studioNodes, edges: studioEdges },
      ...(environmentVariables.length > 0 ? { environmentVariables } : {}),
    },
  }

  let workflow: StudioWorkflow
  try {
    workflow = normalizeWorkflow(candidate, appName)
  } catch (error) {
    const message = error instanceof StudioValidationError ? error.message : error instanceof Error ? error.message : String(error)
    throw new DifyDslError(`Dify DSL 导入失败：${message}`, 'DIFY_DSL_INVALID')
  }

  const starts = workflow.workflow.graph.nodes.filter((node) => isRootNodeKind(node.type))
  const terminals = workflow.workflow.graph.nodes.filter((node) => node.type === 'end' || node.type === 'answer')
  if (starts.length === 0) {
    throw new DifyDslError('导入后没有根节点：Dify DSL 缺少 start、trigger-schedule、trigger-plugin 或 trigger-webhook 节点，或它们被跳过', 'DIFY_DSL_NO_START')
  }
  if (terminals.length === 0) {
    throw new DifyDslError('导入后没有「结束」或「回答」节点：Dify DSL 缺少 end/answer 节点或它们被跳过', 'DIFY_DSL_NO_END')
  }
  if (starts.length > 1) warnings.push(`导入后有 ${starts.length} 个根节点；手动运行默认从第一个根节点开始`)
  if (terminals.length > 1) warnings.push(`导入后有 ${terminals.length} 个终端节点（结束/回答）；运行时要求至少一个`)

  return {
    workflow,
    warnings,
    ...(skippedNodes.length > 0 ? { skippedNodes } : {}),
  }
}

// ---------------------------------------------------------------------------
// Export
// ---------------------------------------------------------------------------

interface DifyNodeDraft {
  id: string
  type: 'custom' | 'custom-iteration-start' | 'custom-loop-start' | 'custom-simple'
  position: { x: number; y: number }
  data: Record<string, unknown>
  parentId?: string
}

/**
 * Export a StudioWorkflow as a Dify DSL subset (version 0.7.0 envelope).
 *
 * Unsupported Dify features (memory, vision, params, authorization, ...) are
 * not emitted; lossy choices are reported in `warnings`.
 *
 * @throws DifyDslError when the workflow cannot be normalized.
 */
export function exportDifyDsl(workflow: StudioWorkflow): DifyExportResult {
  const warnings: string[] = []
  let normalized: StudioWorkflow
  try {
    normalized = normalizeWorkflow(workflow, workflow?.app?.name ?? '新工作流')
  } catch (error) {
    const message = error instanceof StudioValidationError ? error.message : error instanceof Error ? error.message : String(error)
    throw new DifyDslError(`导出失败：${message}`, 'DIFY_DSL_INVALID')
  }

  const nodes: DifyNodeDraft[] = []
  const usedDifyIds = new Set(normalized.workflow.graph.nodes.map((node) => node.id))
  const iterationStartIds = new Map<string, string>()
  for (const node of normalized.workflow.graph.nodes) {
    if (node.type !== 'iteration') continue
    let candidate = `iter_start_${node.id}`
    let suffix = 2
    while (usedDifyIds.has(candidate)) {
      candidate = `iter_start_${node.id}_${suffix}`
      suffix += 1
    }
    usedDifyIds.add(candidate)
    iterationStartIds.set(node.id, candidate)
  }
  const loopStartIds = new Map<string, string>()
  for (const node of normalized.workflow.graph.nodes) {
    if (node.type !== 'loop') continue
    let candidate = `loop_start_${node.id}`
    let suffix = 2
    while (usedDifyIds.has(candidate)) {
      candidate = `loop_start_${node.id}_${suffix}`
      suffix += 1
    }
    usedDifyIds.add(candidate)
    loopStartIds.set(node.id, candidate)
  }
  const exportNodeById = new Map(normalized.workflow.graph.nodes.map((node) => [node.id, node]))
  for (const node of normalized.workflow.graph.nodes) {
    const beforeCount = nodes.length
    const data = node.data
    const errorData: Record<string, unknown> = {}
    if (isErrorHandlingKind(node.type)) {
      const retryConfig = exportDifyRetryConfig(data)
      if (retryConfig) errorData.retry_config = retryConfig
      if (data.errorStrategy) {
        errorData.error_strategy = data.errorStrategy
        if (data.errorStrategy === 'default-value') {
          const defaults = exportDifyDefaultValues(
            node.type,
            data.defaultValues ?? [],
            warnings,
            `节点「${data.title || node.id}」`,
          )
          if (defaults.length === 0) {
            warnings.push(`节点「${data.title || node.id}」启用了 default-value 但没有可导出的默认值`)
          }
          errorData.default_value = defaults
        } else if (data.errorStrategy === 'fail-branch') {
          const hasFailEdge = normalized.workflow.graph.edges.some((edge) => edge.source === node.id && edge.sourceHandle === 'fail-branch')
          if (!hasFailEdge) warnings.push(`节点「${data.title || node.id}」启用了异常分支但没有连接 fail-branch 出线`)
        }
      }
    }
    const base = {
      type: KIND_TO_DIFY_TYPE[node.type],
      title: data.title,
      desc: '',
      ...errorData,
    }
    switch (node.type) {
      case 'start': {
        nodes.push({
          id: node.id,
          type: 'custom',
          position: { x: node.position.x, y: node.position.y },
          data: {
            ...base,
            variables: [
              {
                variable: 'input',
                label: 'input',
                type: 'text-input',
                required: false,
                default: data.input ?? '',
              },
            ],
          },
        })
        break
      }
      case 'end': {
        const outputItems: Array<Record<string, unknown>> = []
        for (const output of data.outputs ?? []) {
          const selector = refToSelector(output.value)
          if (!selector) {
            warnings.push(`输出节点「${data.title || node.id}」的变量「${output.name}」不是单一引用，无法导出为 value_selector，已忽略`)
            continue
          }
          outputItems.push({
            variable: output.name,
            value_selector: selector,
            value_type: output.type,
          })
        }
        nodes.push({
          id: node.id,
          type: 'custom',
          position: { x: node.position.x, y: node.position.y },
          data: { ...base, outputs: outputItems },
        })
        break
      }
      case 'answer': {
        const answerTemplate = typeof data.answer === 'string' && data.answer.trim() !== ''
          ? data.answer
          : '{{input}}'
        nodes.push({
          id: node.id,
          type: 'custom',
          position: { x: node.position.x, y: node.position.y },
          data: { ...base, answer: convertExportText(answerTemplate), variables: [] },
        })
        break
      }
      case 'llm': {
        const allMessages = effectiveLlmPromptMessages(data)
        const promptItems = allMessages.map((message) => (
          message.editionType === 'jinja2'
            ? {
                role: message.role,
                text: convertExportText(message.text),
                edition_type: 'jinja2',
                jinja2_text: message.jinja2Text ?? '',
              }
            : {
                role: message.role,
                text: convertExportText(message.text),
              }
        ))
        const jinja2VariableItems: Array<{ variable: string; value_selector: string[] }> = []
        for (const variable of data.jinja2Variables ?? []) {
          const selector = refToSelector(variable.value)
          if (!selector) {
            warnings.push(`LLM 节点「${data.title || node.id}」的 Jinja2 输入变量「${variable.name}」不是单一工作流引用（如 {{input}} 或 {{#nodes.<id>.<field>#}}），无法导出，已忽略`)
            continue
          }
          jinja2VariableItems.push({ variable: variable.name, value_selector: selector })
        }
        const promptConfigData: Record<string, unknown> = {}
        if (jinja2VariableItems.length > 0 || allMessages.some((message) => message.editionType === 'jinja2')) {
          promptConfigData.prompt_config = { jinja2_variables: jinja2VariableItems }
        }
        let contextSelector: string[] | null = null
        if (data.context?.variable) {
          contextSelector = refToSelector(data.context.variable)
          if (!contextSelector) {
            warnings.push(`LLM 节点「${data.title || node.id}」的 context 变量不是单一引用，无法导出上下文选择器`)
          } else if (contextSelector.length >= 2 && contextSelector[1] === 'text') {
            const target = normalized.workflow.graph.nodes.find((item) => item.id === contextSelector?.[0])
            if (target?.data.kind === 'knowledge-retrieval') {
              contextSelector = [contextSelector[0], 'result']
            }
          }
        } else if (data.context?.enabled === true) {
          warnings.push(`LLM 节点「${data.title || node.id}」启用了 context 但未选择变量，导出为空选择器`)
        }
        const contextData: Record<string, unknown> = {
          enabled: data.context?.enabled === true,
          variable_selector: contextSelector ?? [],
        }
        const visionData: Record<string, unknown> = { enabled: false }
        if (data.vision?.enabled === true) {
          visionData.enabled = true
          visionData.configs = {
            variable_selector: ['sys', 'files'],
            detail: data.vision.detail === 'low' ? 'low' : 'high',
          }
          warnings.push(`LLM 节点「${data.title || node.id}」的视觉输入使用 DSH 本地图片路径，导出后需在 Dify 侧重新选择文件变量`)
        }
        const completionParams: Record<string, unknown> = {}
        if (typeof data.temperature === 'number') completionParams.temperature = data.temperature
        if (typeof data.maxTokens === 'number') completionParams.max_tokens = data.maxTokens
        if (typeof data.reasoningEffort === 'string' && data.reasoningEffort !== '') {
          completionParams.reasoning_effort = data.reasoningEffort
        }
        const structuredData: Record<string, unknown> = {}
        if (data.structuredOutputEnabled === true) {
          if (typeof data.structuredOutputSchema === 'string' && data.structuredOutputSchema.trim() !== '') {
            try {
              const schema = JSON.parse(data.structuredOutputSchema) as unknown
              if (isRecord(schema)) {
                structuredData.structured_output_enabled = true
                structuredData.structured_output = { schema }
              } else {
                warnings.push(`LLM 节点「${data.title || node.id}」的 structured_output Schema 不是 JSON 对象，已忽略`)
              }
            } catch {
              warnings.push(`LLM 节点「${data.title || node.id}」的 structured_output Schema 不是合法 JSON，已忽略`)
            }
          } else {
            warnings.push(`LLM 节点「${data.title || node.id}」已启用结构化输出但缺少 Schema，已忽略`)
          }
        }
        const modelSelectorData: Record<string, unknown> = {}
        if (data.modelSelector && data.modelSelector[0] === 'env') {
          const envName = data.modelSelector[1]
          modelSelectorData.model_selector = ['env', envName]
          if (!(normalized.workflow.environmentVariables ?? []).some((variable) => variable.name === envName)) {
            warnings.push(`LLM 节点「${data.title || node.id}」引用的环境变量模型「${envName}」不存在，导出后 Dify 运行时将失败`)
          }
        }
        nodes.push({
          id: node.id,
          type: 'custom',
          position: { x: node.position.x, y: node.position.y },
          data: {
            ...base,
            prompt_template: promptItems,
            model: {
              provider: data.provider ?? 'dsh-default',
              name: data.model ?? 'dsh-default',
              mode: 'chat',
              completion_params: completionParams,
            },
            context: contextData,
            vision: visionData,
            ...structuredData,
            ...modelSelectorData,
            ...promptConfigData,
          },
        })
        if (data.modelSelector && data.modelSelector[0] === 'env') {
          warnings.push(`LLM 节点「${data.title || node.id}」使用环境变量模型「${data.modelSelector[1]}」：导出 environment_variables 与 model_selector，Dify 以环境变量中的 provider/model 为准`)
        } else {
          warnings.push(`LLM 节点「${data.title || node.id}」的模型为占位（dsh-default/dsh-default）：DSH 使用默认模型路由，导出的 provider/model 不代表真实模型`)
        }
        break
      }
      case 'code': {
        nodes.push({
          id: node.id,
          type: 'custom',
          position: { x: node.position.x, y: node.position.y },
          data: {
            ...base,
            code_language: data.language === 'javascript' ? 'javascript' : 'python3',
            code: data.code ?? '',
            variables: [],
            outputs: {},
          },
        })
        break
      }
      case 'http': {
        const headers = (Array.isArray(data.headers) ? data.headers : []).map((header) => ({
          key: header.name,
          value: convertExportText(header.value ?? ''),
        }))
        const bodyText = typeof data.body === 'string' ? data.body : ''
        let body: Record<string, unknown>
        if (bodyText.trim() === '') {
          body = { type: 'none', data: '' }
        } else {
          const trimmed = bodyText.trim()
          const type = trimmed.startsWith('{') || trimmed.startsWith('[') ? 'json' : 'raw-text'
          body = { type, data: convertExportText(bodyText) }
        }
        const timeoutMs = typeof data.timeoutMs === 'number' ? data.timeoutMs : undefined
        nodes.push({
          id: node.id,
          type: 'custom',
          position: { x: node.position.x, y: node.position.y },
          data: {
            ...base,
            method: (data.method ?? 'GET').toLowerCase(),
            url: convertExportText(data.url ?? ''),
            headers,
            params: '',
            body,
            authorization: { type: 'no-auth' },
            timeout: timeoutMs !== undefined ? { connect: timeoutMs, read: timeoutMs } : {},
          },
        })
        break
      }
      case 'if-else': {
        const conditions = (Array.isArray(data.conditions) ? data.conditions : []).map((condition, index) => {
          const selector = refToSelector(condition.left ?? '')
          const item: Record<string, unknown> = {
            id: `cond-${index + 1}`,
            varType: 'string',
            comparison_operator: STUDIO_OPERATOR_TO_DIFY[condition.operator] ?? '=',
          }
          if (selector) item.variable_selector = selector
          else warnings.push(`条件分支「${data.title || node.id}」第 ${index + 1} 个条件的 left 不是变量引用，导出后缺少 variable_selector`)
          const rightText = convertExportText(condition.right ?? '')
          if (hasReference(condition.right ?? '')) {
            warnings.push(`条件分支「${data.title || node.id}」第 ${index + 1} 个条件的 right 含变量引用；Dify 右值只能是常量，已按字面文本导出`)
          }
          item.value = rightText
          return item
        })
        nodes.push({
          id: node.id,
          type: 'custom',
          position: { x: node.position.x, y: node.position.y },
          data: {
            ...base,
            cases: [
              {
                case_id: 'true',
                logical_operator: data.logic === 'or' ? 'or' : 'and',
                conditions,
              },
            ],
          },
        })
        break
      }
      case 'template-transform': {
        const template = typeof data.template === 'string' && data.template.trim() !== ''
          ? convertExportText(data.template)
          : '{{#sys.query#}}'
        nodes.push({
          id: node.id,
          type: 'custom',
          position: { x: node.position.x, y: node.position.y },
          data: { ...base, template, variables: [] },
        })
        break
      }
      case 'variable-assigner': {
        const parentLoop = node.containerId ? exportNodeById.get(String(node.containerId)) : undefined
        const loopLabels = new Set(
          parentLoop?.type === 'loop'
            ? (parentLoop.data.loopVariables ?? []).map((variable) => variable.label)
            : [],
        )
        const targetOf = (name: string): string[] => (
          parentLoop?.type === 'loop' && loopLabels.has(name)
            ? [parentLoop.id, name]
            : ['sys', name]
        )
        const items = (Array.isArray(data.assignments) ? data.assignments : []).map((assignment) => {
          const value = assignment.value ?? ''
          // refToSelector only matches when the whole value is exactly one reference.
          const selector = refToSelector(value)
          if (selector) {
            return {
              variable_selector: targetOf(assignment.name),
              input_type: 'variable',
              value: selector.join('.'),
              value_selector: selector,
              value_type: 'string',
            }
          }
          if (hasReference(value)) {
            warnings.push(`变量赋值「${assignment.name}」的值混有常量与引用；Dify 只能导出单一来源，已按常量文本导出`)
          }
          return {
            variable_selector: targetOf(assignment.name),
            input_type: 'constant',
            value,
            value_type: 'string',
          }
        })
        nodes.push({
          id: node.id,
          type: 'custom',
          position: { x: node.position.x, y: node.position.y },
          data: { ...base, items },
        })
        warnings.push(`变量赋值节点「${data.title || node.id}」导出为变量赋值（Dify 旧版 items 格式）：工作流变量使用 sys.*，循环变量使用循环节点选择器`)
        break
      }
      case 'tool': {
        nodes.push({
          id: node.id,
          type: 'custom',
          position: { x: node.position.x, y: node.position.y },
          data: {
            ...base,
            provider_id: 'dsh-agent',
            provider_type: 'builtin',
            provider_name: 'DSH Agent',
            tool_name: 'agent',
            tool_label: 'DSH Agent (placeholder)',
            tool_parameters: {},
            tool_configurations: {},
            tool_node_version: '2',
            tool_description: 'DSH Agent bridge placeholder; reconfigure a real Dify tool before running.',
            plugin_unique_identifier: null,
            credential_id: null,
          },
        })
        warnings.push(`工具节点「${data.title || node.id}」导出为占位 Dify tool 节点：DSH Agent 的任务 Prompt、preset、工作目录、工具提示与模型覆盖不会回写；Dify 侧需重新选择真实工具并配置参数/凭据，否则无法运行；Dify tool 节点导入仍会被跳过`)
        break
      }
      case 'trigger-integration': {
        const parseObjectText = (text: string | undefined): Record<string, unknown> => {
          if (!text || text.trim() === '') return {}
          try {
            const parsed = JSON.parse(text) as unknown
            return isRecord(parsed) ? parsed : {}
          } catch {
            return {}
          }
        }
        const parameters = parseObjectText(data.integrationEventParameters)
        const eventConfigurations = parseObjectText(data.integrationEventConfigurations)
        const outputSchema = parseObjectText(data.integrationOutputSchema)
        nodes.push({
          id: node.id,
          type: 'custom',
          position: { x: node.position.x, y: node.position.y },
          data: {
            ...base,
            provider_id: data.integrationProviderId ?? '',
            provider_type: data.integrationProviderType ?? '',
            provider_name: data.integrationProviderName ?? '',
            event_name: data.integrationEventName ?? '',
            event_label: data.integrationEventLabel ?? '',
            subscription_id: data.integrationSubscriptionId ?? '',
            plugin_unique_identifier: data.integrationPluginUniqueIdentifier ?? '',
            plugin_id: data.integrationPluginId ?? '',
            version: data.integrationVersion ?? '',
            event_node_version: data.integrationEventNodeVersion ?? '',
            event_parameters: Object.fromEntries(
              Object.entries(parameters).map(([name, value]) => [name, { type: 'constant', value }]),
            ),
            event_configurations: eventConfigurations,
            output_schema: outputSchema,
          },
        })
        warnings.push(`集成触发器「${data.title || node.id}」导出为 Dify trigger-plugin 元数据：Dify 插件订阅/provider 回调与投递不迁移，需在 Dify 侧重新选择插件订阅；Studio 的本地 /integration-event 不会迁移，event_parameters 在 Studio 中作为静态字段默认值`)
        break
      }
      case 'trigger-webhook': {
        nodes.push({
          id: node.id,
          type: 'custom',
          position: { x: node.position.x, y: node.position.y },
          data: {
            ...base,
            method: data.webhookMethod ?? 'POST',
            content_type: data.webhookContentType ?? 'application/json',
            headers: (data.webhookHeaders ?? []).map((header) => ({
              name: header.name,
              required: header.required,
            })),
            params: (data.webhookParams ?? []).map((param) => ({
              name: param.name,
              type: param.type,
              required: param.required,
            })),
            body: (data.webhookBody ?? []).map((param) => ({
              name: param.name,
              type: param.type,
              required: param.required,
            })),
            async_mode: data.webhookAsyncMode !== false,
            status_code: data.webhookStatusCode ?? 200,
            response_body: data.webhookResponseBody ?? '',
          },
        })
        warnings.push(`Webhook 触发器「${data.title || node.id}」导出为 Dify trigger-webhook：本地认证入口与 Dify webhook_url/webhook_debug_url 不迁移，需在 Dify 侧重新生成/发布；async_mode、状态码与响应体按 Studio 配置导出`)
        break
      }
      case 'trigger-schedule': {
        const visual = data.scheduleVisualConfig ?? defaultScheduleVisualConfig()
        nodes.push({
          id: node.id,
          type: 'custom',
          position: { x: node.position.x, y: node.position.y },
          data: {
            ...base,
            mode: data.scheduleMode ?? 'visual',
            frequency: data.scheduleFrequency ?? 'daily',
            cron_expression: data.scheduleCronExpression ?? '',
            visual_config: {
              time: visual.time,
              weekdays: [...visual.weekdays],
              on_minute: visual.onMinute,
              monthly_days: [...visual.monthlyDays],
            },
            timezone: data.scheduleTimezone ?? 'UTC',
          },
        })
        warnings.push(`定时触发器「${data.title || node.id}」导出为 Dify trigger-schedule；Studio 的启用开关不导出，Dify 侧由发布后的触发器状态管理`)
        break
      }
      case 'loop': {
        const loopVariables = (data.loopVariables ?? []).map((variable, index) => {
          let value: unknown = variable.value
          if (variable.valueType === 'constant') {
            if (variable.varType === 'number') {
              const parsed = Number(variable.value)
              value = Number.isFinite(parsed) ? parsed : variable.value
            } else if (variable.varType === 'boolean') {
              value = variable.value === 'true'
            } else if (variable.varType === 'object' || variable.varType.startsWith('array[')) {
              try {
                value = JSON.parse(variable.value)
              } catch {
                warnings.push(`循环节点「${data.title || node.id}」的循环变量「${variable.label}」常量不是合法 JSON，已按文本导出`)
                value = variable.value
              }
            }
          } else {
            const selector = refToSelector(variable.value)
            if (selector) value = selector
            else {
              warnings.push(`循环节点「${data.title || node.id}」的循环变量「${variable.label}」不是单一引用，Dify 侧需重新绑定初值`)
              value = []
            }
          }
          return {
            id: `loop-var-${node.id}-${index + 1}`,
            label: variable.label,
            var_type: variable.varType,
            value_type: variable.valueType,
            value,
          }
        })
        const breakConditions = (data.breakConditions ?? []).map((condition, index) => {
          const selector = refToSelector(condition.left ?? '')
          if (!selector) {
            warnings.push(`循环节点「${data.title || node.id}」第 ${index + 1} 个终止条件的左值不是单一引用，导出后缺少 variable_selector`)
          }
          if (hasReference(condition.right ?? '')) {
            warnings.push(`循环节点「${data.title || node.id}」第 ${index + 1} 个终止条件的右值含变量引用；Dify 右值按常量文本导出`)
          }
          return {
            id: `loop-break-${node.id}-${index + 1}`,
            varType: 'string',
            ...(selector ? { variable_selector: selector } : {}),
            comparison_operator: STUDIO_OPERATOR_TO_DIFY[condition.operator] ?? '=',
            value: convertExportText(condition.right ?? ''),
          }
        })
        nodes.push({
          id: node.id,
          type: 'custom',
          position: { x: node.position.x, y: node.position.y },
          data: {
            ...base,
            start_node_id: loopStartIds.get(node.id) ?? '',
            loop_count: data.loopCount ?? 10,
            logical_operator: data.breakLogic === 'or' ? 'or' : 'and',
            loop_variables: loopVariables,
            break_conditions: breakConditions,
          },
        })
        warnings.push(`循环节点「${data.title || node.id}」导出为 Dify loop：仅支持线性子步骤；子步骤写入 parentId 并生成 loop-start 顺序连线，Dify 侧需核对循环变量类型与条件`)
        break
      }
      case 'loop-end': {
        nodes.push({
          id: node.id,
          type: 'custom-simple',
          position: { x: node.position.x, y: node.position.y },
          data: { ...base },
        })
        break
      }
      case 'human-input': {
        let hasFileField = false
        const humanInputs = (data.humanInputs ?? []).map((field) => {
          const common = {
            output_variable_name: field.name,
            type: field.type,
          }
          if (field.type === 'paragraph') {
            if (field.defaultSource === 'variable') {
              const selector = refToSelector(field.defaultValue ?? '')
              if (selector) {
                return {
                  ...common,
                  default: { type: 'variable', selector, value: '' },
                }
              }
              warnings.push(`人工介入字段「${field.name}」的变量默认值不是单一引用，已按常量文本导出，Dify 侧需核对`)
            }
            return {
              ...common,
              default: { type: 'constant', selector: [], value: field.defaultValue ?? '' },
            }
          }
          if (field.type === 'select') {
            return {
              ...common,
              option_source: { type: 'constant', selector: [], value: [...(field.options ?? [])] },
            }
          }
          hasFileField = true
          return {
            ...common,
            allowed_file_types: ['image'],
            allowed_file_extensions: [],
            allowed_file_upload_methods: ['local_file', 'remote_url'],
            ...(field.type === 'file-list' ? { number_limits: 5 } : {}),
          }
        })
        const userActions = (data.humanActions ?? []).map((action) => ({
          id: action.id,
          title: action.title,
          button_style: action.buttonStyle ?? 'default',
        }))
        if (userActions.length === 0) {
          warnings.push(`人工介入节点「${data.title || node.id}」没有动作按钮，导出的 Dify 表单无法提交`)
        }
        if (hasFileField) {
          warnings.push(`人工介入节点「${data.title || node.id}」的文件字段在 Studio 中是本地路径文本；导出按 Dify 文件上传占位（图片），需在 Dify 侧重新配置文件类型/上传方式`)
        }
        nodes.push({
          id: node.id,
          type: 'custom',
          position: { x: node.position.x, y: node.position.y },
          data: {
            ...base,
            form_content: convertExportText(data.formContent ?? ''),
            inputs: humanInputs,
            user_actions: userActions,
            timeout: data.humanTimeout ?? STUDIO_HUMAN_INPUT_DEFAULT_TIMEOUT,
            timeout_unit: data.humanTimeoutUnit === 'day' ? 'day' : 'hour',
          },
        })
        warnings.push(`人工介入节点「${data.title || node.id}」导出为 Dify human-input v1：表单字段、动作分支与超时已映射；投递渠道、v2 收件人/消息模板以及文件上传不迁移，Dify 侧需重新配置触发/投递`)
        break
      }
      case 'iteration': {
        const selector = refToSelector(data.iteratorSource ?? '{{input}}') ?? []
        if (selector.length === 0) {
          warnings.push(`迭代节点「${data.title || node.id}」的输入不是单一引用，Dify 的 iterator_selector 为空，需在 Dify 侧重新绑定数组变量`)
        } else if (selector[0] === 'sys') {
          warnings.push(`迭代节点「${data.title || node.id}」的输入引用映射为 sys 变量（Studio 以 JSON 数组文本传递）；Dify 侧需绑定真实数组变量`)
        }
        const outputRef = typeof data.outputNodeId === 'string' && data.outputNodeId !== ''
          ? `{{#nodes.${data.outputNodeId}.${data.outputField || 'text'}#}}`
          : ''
        const outputSelector = outputRef !== '' ? (refToSelector(outputRef) ?? []) : []
        if (outputSelector.length === 0) {
          warnings.push(`迭代节点「${data.title || node.id}」未配置输出节点，Dify 的 output_selector 为空`)
        }
        if ((data.bodyOrder?.length ?? 0) === 0) {
          warnings.push(`迭代节点「${data.title || node.id}」没有子步骤，导出的迭代体为空`)
        }
        if (!data.iteratorInputType || !data.iteratorOutputType) {
          warnings.push(`迭代节点「${data.title || node.id}」缺少输入/输出数组类型元数据，已按 array[string] 占位导出，Dify 侧需核对`)
        }
        nodes.push({
          id: node.id,
          type: 'custom',
          position: { x: node.position.x, y: node.position.y },
          data: {
            ...base,
            start_node_id: iterationStartIds.get(node.id) ?? '',
            iterator_selector: selector,
            iterator_input_type: data.iteratorInputType ?? 'array[string]',
            output_selector: outputSelector,
            output_type: data.iteratorOutputType ?? 'array[string]',
            is_parallel: data.isParallel === true,
            parallel_nums: data.parallelNums ?? 10,
            error_handle_mode: data.errorHandleMode ?? 'terminated',
            flatten_output: data.flattenOutput !== false,
          },
        })
        warnings.push(`迭代节点「${data.title || node.id}」导出为 Dify iteration：仅支持线性子步骤；子步骤写入 parentId 并生成 iteration-start 顺序连线，Dify 侧需核对变量类型与迭代结构`)
        break
      }
      case 'agent': {
        const promptItems: Array<Record<string, unknown>> = []
        if (typeof data.systemPrompt === 'string' && data.systemPrompt.trim() !== '') {
          promptItems.push({ role: 'system', text: convertExportText(data.systemPrompt) })
        }
        promptItems.push({
          role: 'user',
          text: convertExportText(typeof data.prompt === 'string' && data.prompt.trim() !== '' ? data.prompt : '{{#sys.query#}}'),
        })
        nodes.push({
          id: node.id,
          type: 'custom',
          position: { x: node.position.x, y: node.position.y },
          data: {
            ...base,
            prompt_template: promptItems,
            agent_strategy_provider_name: '',
            agent_strategy_name: '',
            agent_parameters: {},
            tools: [],
          },
        })
        warnings.push(`Agent 节点「${data.title || node.id}」导出为占位 Dify agent 节点：Dify 侧需重新配置 Agent 策略与工具；Dify agent 节点导入时仍会被跳过`)
        break
      }
      case 'question-classifier': {
        const classes = (data.classes ?? []).map((item) => ({
          id: item.id,
          name: convertExportText(item.name),
          label: item.label,
        }))
        let querySelector = refToSelector(data.query ?? '')
        if (!querySelector) {
          querySelector = ['sys', 'query']
          warnings.push(`问题分类器「${data.title || node.id}」的输入变量不是单一引用，导出为 sys.query`)
        }
        const completionParams: Record<string, unknown> = {}
        if (typeof data.temperature === 'number') completionParams.temperature = data.temperature
        if (typeof data.maxTokens === 'number') completionParams.max_tokens = data.maxTokens
        if (typeof data.reasoningEffort === 'string' && data.reasoningEffort !== '') {
          completionParams.reasoning_effort = data.reasoningEffort
        }
        const visionData: Record<string, unknown> = { enabled: false }
        if (data.vision?.enabled === true) {
          visionData.enabled = true
          visionData.configs = {
            variable_selector: ['sys', 'files'],
            detail: data.vision.detail === 'low' ? 'low' : 'high',
          }
          warnings.push(`问题分类器「${data.title || node.id}」的视觉输入使用 DSH 本地图片路径，导出后需在 Dify 侧重新选择文件变量`)
        }
        const modelSelectorData: Record<string, unknown> = {}
        if (data.modelSelector && data.modelSelector[0] === 'env') {
          const envName = data.modelSelector[1]
          modelSelectorData.model_selector = ['env', envName]
          if (!(normalized.workflow.environmentVariables ?? []).some((variable) => variable.name === envName)) {
            warnings.push(`问题分类器「${data.title || node.id}」引用的环境变量模型「${envName}」不存在，导出后 Dify 运行时将失败`)
          }
        }
        nodes.push({
          id: node.id,
          type: 'custom',
          position: { x: node.position.x, y: node.position.y },
          data: {
            ...base,
            query_variable_selector: querySelector,
            model: {
              provider: data.provider ?? 'dsh-default',
              name: data.model ?? 'dsh-default',
              mode: 'chat',
              completion_params: completionParams,
            },
            classes,
            instruction: convertExportText(data.instruction ?? ''),
            vision: visionData,
            ...modelSelectorData,
          },
        })
        if (data.modelSelector && data.modelSelector[0] === 'env') {
          warnings.push(`问题分类器「${data.title || node.id}」使用环境变量模型「${data.modelSelector[1]}」：导出 environment_variables 与 model_selector，Dify 以环境变量中的 provider/model 为准`)
        } else {
          warnings.push(`问题分类器「${data.title || node.id}」的模型为占位（dsh-default/dsh-default）：DSH 使用默认模型路由，导出的 provider/model 不代表真实模型`)
        }
        break
      }
      case 'parameter-extractor': {
        const parameters = (data.parameters ?? []).map((item) => {
          const useSelect = item.type === 'string' && item.options && item.options.length > 0
          return {
            name: item.name,
            type: useSelect ? 'select' : item.type,
            ...(useSelect ? { options: item.options } : {}),
            description: item.description,
            required: item.required,
          }
        })
        let querySelector = refToSelector(data.query ?? '')
        if (!querySelector) {
          querySelector = ['sys', 'query']
          warnings.push(`参数提取器「${data.title || node.id}」的输入变量不是单一引用，导出为 sys.query`)
        }
        const completionParams: Record<string, unknown> = {}
        if (typeof data.temperature === 'number') completionParams.temperature = data.temperature
        if (typeof data.maxTokens === 'number') completionParams.max_tokens = data.maxTokens
        if (typeof data.reasoningEffort === 'string' && data.reasoningEffort !== '') {
          completionParams.reasoning_effort = data.reasoningEffort
        }
        const visionData: Record<string, unknown> = { enabled: false }
        if (data.vision?.enabled === true) {
          visionData.enabled = true
          visionData.configs = {
            variable_selector: ['sys', 'files'],
            detail: data.vision.detail === 'low' ? 'low' : 'high',
          }
          warnings.push(`参数提取器「${data.title || node.id}」的视觉输入使用 DSH 本地图片路径，导出后需在 Dify 侧重新选择文件变量`)
        }
        const modelSelectorData: Record<string, unknown> = {}
        if (data.modelSelector && data.modelSelector[0] === 'env') {
          const envName = data.modelSelector[1]
          modelSelectorData.model_selector = ['env', envName]
          if (!(normalized.workflow.environmentVariables ?? []).some((variable) => variable.name === envName)) {
            warnings.push(`参数提取器「${data.title || node.id}」引用的环境变量模型「${envName}」不存在，导出后 Dify 运行时将失败`)
          }
        }
        nodes.push({
          id: node.id,
          type: 'custom',
          position: { x: node.position.x, y: node.position.y },
          data: {
            ...base,
            query: querySelector,
            model: {
              provider: data.provider ?? 'dsh-default',
              name: data.model ?? 'dsh-default',
              mode: 'chat',
              completion_params: completionParams,
            },
            parameters,
            instruction: convertExportText(data.instruction ?? ''),
            reasoning_mode: 'prompt',
            vision: visionData,
            ...modelSelectorData,
          },
        })
        if (data.modelSelector && data.modelSelector[0] === 'env') {
          warnings.push(`参数提取器「${data.title || node.id}」使用环境变量模型「${data.modelSelector[1]}」：导出 environment_variables 与 model_selector，Dify 以环境变量中的 provider/model 为准`)
        } else {
          warnings.push(`参数提取器「${data.title || node.id}」的模型为占位（dsh-default/dsh-default）：DSH 使用默认模型路由，导出的 provider/model 不代表真实模型`)
        }
        break
      }
      case 'variable-aggregator': {
        const toSelectors = (refs: readonly string[], label: string): string[][] => {
          const selectors: string[][] = []
          for (const ref of refs) {
            const selector = refToSelector(ref)
            if (!selector) {
              warnings.push(`${label}的变量「${ref}」不是单一引用，无法导出，已忽略`)
              continue
            }
            selectors.push(selector)
          }
          return selectors
        }
        const label = `变量聚合器「${data.title || node.id}」`
        const advanced = data.advancedSettings
        const advancedData: Record<string, unknown> | undefined = advanced === undefined
          ? undefined
          : {
              group_enabled: advanced.groupEnabled === true,
              groups: advanced.groups.map((group) => ({
                output_type: group.outputType,
                variables: toSelectors(group.variables, `${label}分组「${group.groupName}」`),
                group_name: group.groupName,
                groupId: group.groupId,
              })),
            }
        nodes.push({
          id: node.id,
          type: 'custom',
          position: { x: node.position.x, y: node.position.y },
          data: {
            ...base,
            output_type: data.outputType ?? 'any',
            variables: toSelectors(data.variables ?? [], label),
            ...(advancedData !== undefined ? { advanced_settings: advancedData } : {}),
          },
        })
        break
      }
      case 'document-extractor': {
        const source = data.documentSource ?? ''
        const selector = refToSelector(source)
        if (!selector) {
          warnings.push(`文档提取器「${data.title || node.id}」的输入不是单一引用（当前为本地路径来源），Dify 侧需重新选择文件变量`)
        } else {
          warnings.push(`文档提取器「${data.title || node.id}」已导出 variable_selector ${JSON.stringify(selector)}；Dify 需要 File/Array[File] 变量，若该引用不是文件类型请在 Dify 侧重新选择`)
        }
        warnings.push('文档提取器只迁移本地路径来源：Dify 的文件变量模型与 DOC/DOCX/XLSX/PPTX/PDF 等格式支持不能完全互通')
        nodes.push({
          id: node.id,
          type: 'custom',
          position: { x: node.position.x, y: node.position.y },
          data: {
            ...base,
            variable_selector: selector ?? [],
            is_array_file: false,
          },
        })
        break
      }
      case 'list-operator': {
        const label = `列表操作符「${data.title || node.id}」`
        const selector = refToSelector(data.listSource ?? '{{input}}')
        if (!selector) {
          warnings.push(`${label}的输入来源不是单一引用（当前为 JSON 数组文本），导出为空 variable_selector，Dify 侧需重新选择数组变量`)
        }
        const itemType = data.listItemType ?? 'string'
        const conditions = (data.listFilter?.conditions ?? []).map((condition) => {
          let value: unknown
          if (itemType === 'boolean') {
            const lowered = condition.value.trim().toLowerCase()
            if (lowered === 'true') value = true
            else if (lowered === 'false') value = false
            else {
              value = convertExportText(condition.value)
              warnings.push(`${label}的布尔过滤值「${condition.value}」不是 true/false，已按字符串导出`)
            }
          } else if (
            itemType === 'file'
            && (condition.key === 'type' || condition.key === 'transfer_method')
            && (condition.operator === 'in' || condition.operator === 'not in')
          ) {
            const trimmed = condition.value.trim()
            let list: string[] | undefined
            if (trimmed.startsWith('[')) {
              try {
                const parsed: unknown = JSON.parse(trimmed)
                if (Array.isArray(parsed) && parsed.every((entry) => typeof entry === 'string')) {
                  list = parsed as string[]
                }
              } catch {
                // Fall through to comma-separated parsing below.
              }
            }
            if (!list) {
              list = trimmed === '' ? [] : trimmed.split(',').map((entry) => entry.trim()).filter((entry) => entry !== '')
            }
            value = list.map((entry) => convertExportText(entry))
          } else {
            value = convertExportText(condition.value)
          }
          return {
            key: condition.key,
            comparison_operator: condition.operator,
            value,
          }
        })
        if (conditions.length > 1) {
          warnings.push(`${label}有 ${conditions.length} 个过滤条件：Dify 运行时会全部应用，但编辑器可能只显示第一条`)
        }
        nodes.push({
          id: node.id,
          type: 'custom',
          position: { x: node.position.x, y: node.position.y },
          data: {
            ...base,
            variable: selector ?? [],
            var_type: `array[${itemType}]`,
            item_var_type: itemType,
            filter_by: {
              enabled: data.listFilter?.enabled === true,
              conditions,
            },
            extract_by: {
              enabled: data.listExtract?.enabled === true,
              serial: convertExportText(data.listExtract?.serial ?? '1'),
            },
            order_by: {
              enabled: data.listOrder?.enabled === true,
              key: data.listOrder?.key ?? '',
              value: data.listOrder?.direction === 'desc' ? 'desc' : 'asc',
            },
            limit: {
              enabled: data.listLimit?.enabled === true,
              size: data.listLimit?.size ?? 10,
            },
          },
        })
        warnings.push(`${label}的数组在 Studio 中以 JSON 文本传递；导出后请在 Dify 侧重新选择数组变量并核对元素类型`)
        break
      }
      case 'knowledge-retrieval': {
        const topK = typeof data.topK === 'number' ? data.topK : 3
        const scoreThreshold = typeof data.scoreThreshold === 'number' ? data.scoreThreshold : 0
        nodes.push({
          id: node.id,
          type: 'custom',
          position: { x: node.position.x, y: node.position.y },
          data: {
            ...base,
            dataset_ids: [],
            query_variable_selector: ['sys', 'query'],
            retrieval_mode: 'multiple',
            multiple_retrieval_config: {
              top_k: topK,
              score_threshold: scoreThreshold,
              reranking_enable: false,
              reranking_mode: null,
              weights: null,
            },
          },
        })
          warnings.push(`知识检索节点「${data.title || node.id}」导出为占位 Dify knowledge-retrieval：dataset_ids 需在 Dify 侧重绑，自定义查询模板未保留（仅 TopK/阈值）`)
          break
        }
      }
      if (node.containerId) {
        const parent = exportNodeById.get(String(node.containerId))
        for (let index = beforeCount; index < nodes.length; index += 1) {
          const draft = nodes[index]
          draft.parentId = node.containerId
          draft.data = parent?.type === 'loop'
            ? {
                ...draft.data,
                loop_id: node.containerId,
                isInLoop: true,
                isInIteration: false,
              }
            : {
                ...draft.data,
                iteration_id: node.containerId,
                isInIteration: true,
                isInLoop: false,
              }
        }
      }
    }

  // Synthetic iteration/loop-start nodes and the linear body edge chains.
  // Studio stores bodyOrder explicitly; Dify stores the same order as child edges.
  const generatedContainerEdges: Array<{
    id: string
    source: string
    target: string
    sourceHandle: string
    targetHandle: string
  }> = []
  const iterationChildById = new Map(normalized.workflow.graph.nodes.map((node) => [node.id, node]))
  for (const node of normalized.workflow.graph.nodes) {
    if (node.type !== 'iteration') continue
    const startId = iterationStartIds.get(node.id)
    if (!startId) continue
    nodes.push({
      id: startId,
      type: 'custom-iteration-start',
      position: { x: node.position.x + 24, y: node.position.y + 24 },
      parentId: node.id,
      data: {
        type: 'iteration-start',
        title: '迭代开始',
        iteration_id: node.id,
        isInIteration: true,
      },
    })
    const body = node.data.bodyOrder ?? []
    for (let index = 0; index < body.length; index += 1) {
      const childId = body[index]
      if (!iterationChildById.has(childId)) continue
      const source = index === 0 ? startId : body[index - 1]
      generatedContainerEdges.push({
        id: `iter-edge-${node.id}-${index}-${source}-${childId}`,
        source,
        target: childId,
        sourceHandle: 'source',
        targetHandle: 'target',
      })
    }
  }
  for (const node of normalized.workflow.graph.nodes) {
    if (node.type !== 'loop') continue
    const startId = loopStartIds.get(node.id)
    if (!startId) continue
    nodes.push({
      id: startId,
      type: 'custom-loop-start',
      position: { x: node.position.x + 24, y: node.position.y + 24 },
      parentId: node.id,
      data: {
        type: 'loop-start',
        title: '循环开始',
        loop_id: node.id,
        isInLoop: true,
        isInIteration: false,
      },
    })
    const body = node.data.bodyOrder ?? []
    for (let index = 0; index < body.length; index += 1) {
      const childId = body[index]
      if (!iterationChildById.has(childId)) continue
      const source = index === 0 ? startId : body[index - 1]
      generatedContainerEdges.push({
        id: `loop-edge-${node.id}-${index}-${source}-${childId}`,
        source,
        target: childId,
        sourceHandle: 'source',
        targetHandle: 'target',
      })
    }
  }

  const edges = [
    ...normalized.workflow.graph.edges.map((edge) => ({
      id: edge.id,
      source: edge.source,
      target: edge.target,
      sourceHandle: edge.sourceHandle ?? 'out',
      targetHandle: edge.targetHandle ?? 'in',
    })),
    ...generatedContainerEdges,
  ]

  const exportedEnvironmentVariables = exportDifyEnvironmentVariables(normalized.workflow.environmentVariables ?? [])
  const dsl: Record<string, unknown> = {
    version: DIFY_DSL_VERSION,
    kind: 'app',
    app: {
      name: normalized.app.name,
      mode: 'workflow',
    },
    workflow: {
      environment_variables: exportedEnvironmentVariables,
      graph: { nodes, edges },
    },
  }
  warnings.push('导出为 Dify DSL 0.7.0 子集：answer、question-classifier、parameter-extractor、variable-aggregator、document-extractor 与 list-operator 已映射；knowledge-retrieval 导出为占位节点（dataset_ids 需在 Dify 侧重绑）；Dify tool 节点导入仍跳过；Studio 工具节点导出为占位 Dify tool 节点、Studio Agent 导出为占位 Dify agent 节点（均需在 Dify 侧重新配置工具与凭据）；迭代与循环仅导出线性子步骤（体分支/嵌套不完整保留）；定时触发器导出计划配置但启用状态不导出；多 case 条件分支只导出第一个 case；环境变量仅导出 LLM 类型')
  return { dsl, warnings }
}
