/**
 * Webhook Trigger configuration helpers shared by workflow validation, the
 * Host request handler, Dify DSL mapping, the Client Inspector and tests.
 * Pure functions only (no Buffer / Node APIs), so this file can be bundled for
 * the browser.
 */

const FIELD_NAME = /^[A-Za-z_][A-Za-z0-9_]*$/
const RESERVED_FIELD_NAMES = new Set(['_webhook_raw', 'trigger_type', 'trigger_source', 'triggered_at'])

export class WebhookSchemaError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'WebhookSchemaError'
  }
}

export const STUDIO_WEBHOOK_METHODS = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD'] as const
export type StudioWebhookMethod = (typeof STUDIO_WEBHOOK_METHODS)[number]

export const STUDIO_WEBHOOK_CONTENT_TYPES = [
  'application/json',
  'application/x-www-form-urlencoded',
  'multipart/form-data',
  'text/plain',
  'application/octet-stream',
] as const
export type StudioWebhookContentType = (typeof STUDIO_WEBHOOK_CONTENT_TYPES)[number]

export const STUDIO_WEBHOOK_QUERY_TYPES = ['string', 'number', 'boolean'] as const
export type StudioWebhookQueryType = (typeof STUDIO_WEBHOOK_QUERY_TYPES)[number]

export const STUDIO_WEBHOOK_BODY_TYPES = [
  'string',
  'number',
  'boolean',
  'object',
  'array[string]',
  'array[number]',
  'array[boolean]',
  'array[object]',
  'file',
] as const
export type StudioWebhookBodyType = (typeof STUDIO_WEBHOOK_BODY_TYPES)[number]

export const STUDIO_WEBHOOK_MAX_HEADERS = 30
export const STUDIO_WEBHOOK_MAX_PARAMS = 50
export const STUDIO_WEBHOOK_MAX_BODY_PARAMS = 50
export const STUDIO_WEBHOOK_STATUS_MIN = 200
export const STUDIO_WEBHOOK_STATUS_MAX = 399
export const STUDIO_WEBHOOK_DEFAULT_STATUS = 200
export const STUDIO_WEBHOOK_DEFAULT_RESPONSE_BODY = ''

export interface StudioWebhookHeader {
  name: string
  required: boolean
}

export interface StudioWebhookQueryParam {
  name: string
  type: StudioWebhookQueryType
  required: boolean
}

export interface StudioWebhookBodyParam {
  name: string
  type: StudioWebhookBodyType
  required: boolean
}

export interface StudioWebhookFieldConfig {
  webhookHeaders?: StudioWebhookHeader[]
  webhookParams?: StudioWebhookQueryParam[]
  webhookBody?: StudioWebhookBodyParam[]
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function requireArray(raw: unknown, label: string): unknown[] {
  if (raw === undefined || raw === null) return []
  if (!Array.isArray(raw)) throw new WebhookSchemaError(`${label}必须是数组`)
  return raw
}

function requireBoolean(raw: unknown, label: string): boolean {
  if (raw === undefined) return false
  if (typeof raw !== 'boolean') throw new WebhookSchemaError(`${label}必须是布尔值`)
  return raw
}

/** Dify replaces "-" with "_" for header output variables. */
export function webhookHeaderFieldName(name: string): string {
  return name.replace(/-/g, '_')
}

function validateFieldName(name: string, label: string): string {
  const trimmed = name.trim()
  if (trimmed === '') throw new WebhookSchemaError(`${label}不能为空`)
  if (!FIELD_NAME.test(trimmed)) {
    throw new WebhookSchemaError(`${label}「${trimmed}」不合法（需为字母/下划线开头，仅含字母、数字、下划线）`)
  }
  if (RESERVED_FIELD_NAMES.has(trimmed)) {
    throw new WebhookSchemaError(`${label}「${trimmed}」是保留字段名，请更换`)
  }
  return trimmed
}

function validateHeaderName(raw: string): string {
  const trimmed = raw.trim()
  if (trimmed === '') throw new WebhookSchemaError('Webhook 请求头名称不能为空')
  const sanitized = webhookHeaderFieldName(trimmed)
  if (!FIELD_NAME.test(sanitized)) {
    throw new WebhookSchemaError(`Webhook 请求头名称「${trimmed}」不合法（仅支持字母、数字、连字符/下划线）`)
  }
  if (RESERVED_FIELD_NAMES.has(sanitized)) {
    throw new WebhookSchemaError(`Webhook 请求头输出字段「${sanitized}」是保留字段名，请更换`)
  }
  // Keep the real HTTP header name (e.g. X-Token) for requests and Dify
  // roundtrip; output fields use webhookHeaderFieldName(name).
  return trimmed
}

export function normalizeWebhookMethod(raw: unknown): StudioWebhookMethod {
  const value = typeof raw === 'string' ? raw.trim().toUpperCase() : ''
  if ((STUDIO_WEBHOOK_METHODS as readonly string[]).includes(value)) return value as StudioWebhookMethod
  throw new WebhookSchemaError(`Webhook 请求方法不合法：${value || '（空）'}`)
}

export function normalizeWebhookContentType(raw: unknown): StudioWebhookContentType {
  const value = typeof raw === 'string' ? raw.trim().toLowerCase() : ''
  if ((STUDIO_WEBHOOK_CONTENT_TYPES as readonly string[]).includes(value)) return value as StudioWebhookContentType
  throw new WebhookSchemaError(`Webhook Content-Type 不合法：${value || '（空）'}`)
}

export function normalizeWebhookAsyncMode(raw: unknown): boolean {
  if (raw === undefined || raw === null) return true
  if (typeof raw !== 'boolean') throw new WebhookSchemaError('Webhook 异步响应设置必须是布尔值')
  return raw
}

export function normalizeWebhookStatusCode(raw: unknown): number {
  if (raw === undefined || raw === null) return STUDIO_WEBHOOK_DEFAULT_STATUS
  const value = typeof raw === 'string' && raw.trim() !== '' ? Number(raw) : raw
  if (
    typeof value !== 'number'
    || !Number.isInteger(value)
    || value < STUDIO_WEBHOOK_STATUS_MIN
    || value > STUDIO_WEBHOOK_STATUS_MAX
  ) {
    throw new WebhookSchemaError(
      `Webhook 响应状态码必须为 ${STUDIO_WEBHOOK_STATUS_MIN}–${STUDIO_WEBHOOK_STATUS_MAX} 的整数`,
    )
  }
  return value
}

export function normalizeWebhookHeaders(raw: unknown): StudioWebhookHeader[] {
  const items = requireArray(raw, 'Webhook 请求头配置')
  if (items.length > STUDIO_WEBHOOK_MAX_HEADERS) {
    throw new WebhookSchemaError(`Webhook 请求头过多（上限 ${STUDIO_WEBHOOK_MAX_HEADERS}）`)
  }
  const out: StudioWebhookHeader[] = []
  const names = new Set<string>()
  for (const item of items) {
    if (!isRecord(item)) throw new WebhookSchemaError('Webhook 请求头项必须是对象')
    const name = validateHeaderName(typeof item.name === 'string' ? item.name : '')
    const fieldName = webhookHeaderFieldName(name)
    if (names.has(fieldName)) throw new WebhookSchemaError(`Webhook 请求头重复：${fieldName}`)
    names.add(fieldName)
    out.push({ name, required: requireBoolean(item.required, `Webhook 请求头「${name}」的 required`) })
  }
  return out
}

export function normalizeWebhookQueryParams(raw: unknown): StudioWebhookQueryParam[] {
  const items = requireArray(raw, 'Webhook 查询参数配置')
  if (items.length > STUDIO_WEBHOOK_MAX_PARAMS) {
    throw new WebhookSchemaError(`Webhook 查询参数过多（上限 ${STUDIO_WEBHOOK_MAX_PARAMS}）`)
  }
  const out: StudioWebhookQueryParam[] = []
  const names = new Set<string>()
  for (const item of items) {
    if (!isRecord(item)) throw new WebhookSchemaError('Webhook 查询参数项必须是对象')
    const name = validateFieldName(typeof item.name === 'string' ? item.name : '', 'Webhook 查询参数名称')
    if (names.has(name)) throw new WebhookSchemaError(`Webhook 查询参数重复：${name}`)
    names.add(name)
    const rawType = typeof item.type === 'string' ? item.type.trim().toLowerCase() : 'string'
    if (!(STUDIO_WEBHOOK_QUERY_TYPES as readonly string[]).includes(rawType)) {
      throw new WebhookSchemaError(`Webhook 查询参数「${name}」类型不合法：${rawType || '（空）'}`)
    }
    out.push({
      name,
      type: rawType as StudioWebhookQueryType,
      required: requireBoolean(item.required, `Webhook 查询参数「${name}」的 required`),
    })
  }
  return out
}

export function normalizeWebhookBodyParams(raw: unknown): StudioWebhookBodyParam[] {
  const items = requireArray(raw, 'Webhook 请求体参数配置')
  if (items.length > STUDIO_WEBHOOK_MAX_BODY_PARAMS) {
    throw new WebhookSchemaError(`Webhook 请求体参数过多（上限 ${STUDIO_WEBHOOK_MAX_BODY_PARAMS}）`)
  }
  const out: StudioWebhookBodyParam[] = []
  const names = new Set<string>()
  for (const item of items) {
    if (!isRecord(item)) throw new WebhookSchemaError('Webhook 请求体参数项必须是对象')
    const name = validateFieldName(typeof item.name === 'string' ? item.name : '', 'Webhook 请求体参数名称')
    if (names.has(name)) throw new WebhookSchemaError(`Webhook 请求体参数重复：${name}`)
    names.add(name)
    let rawType = typeof item.type === 'string' ? item.type.trim().toLowerCase() : 'string'
    if (rawType === 'array') rawType = 'array[string]'
    if (!(STUDIO_WEBHOOK_BODY_TYPES as readonly string[]).includes(rawType)) {
      throw new WebhookSchemaError(`Webhook 请求体参数「${name}」类型不合法：${rawType || '（空）'}`)
    }
    out.push({
      name,
      type: rawType as StudioWebhookBodyType,
      required: requireBoolean(item.required, `Webhook 请求体参数「${name}」的 required`),
    })
  }
  return out
}

/** Body parameter types offered by Dify for each request content type. */
export function webhookBodyTypesForContentType(contentType: string): readonly StudioWebhookBodyType[] {
  if (contentType === 'application/json') {
    return ['string', 'number', 'boolean', 'object', 'array[string]', 'array[number]', 'array[boolean]', 'array[object]']
  }
  if (contentType === 'application/x-www-form-urlencoded') return ['string', 'number', 'boolean']
  if (contentType === 'text/plain') return ['string']
  if (contentType === 'application/octet-stream') return ['file']
  return ['string', 'number', 'boolean', 'file']
}

export function webhookOutputFieldNames(config: StudioWebhookFieldConfig): string[] {
  const names: string[] = []
  const add = (name: string): void => {
    if (!names.includes(name)) names.push(name)
  }
  for (const header of config.webhookHeaders ?? []) add(webhookHeaderFieldName(header.name))
  for (const param of config.webhookParams ?? []) add(param.name)
  for (const param of config.webhookBody ?? []) add(param.name)
  for (const name of ['_webhook_raw', 'trigger_type', 'trigger_source', 'triggered_at']) add(name)
  return names
}

/** Sample value for the Inspector's local request preview. */
export function webhookSampleValue(type: StudioWebhookBodyType | StudioWebhookQueryType): unknown {
  switch (type) {
    case 'string':
      return '示例值'
    case 'number':
      return 1
    case 'boolean':
      return true
    case 'object':
      return { key: 'value' }
    case 'array[string]':
      return ['示例值']
    case 'array[number]':
      return [1]
    case 'array[boolean]':
      return [true]
    case 'array[object]':
      return [{ key: 'value' }]
    case 'file':
      return {
        filename: 'sample.txt',
        contentType: 'text/plain',
        size: 16,
        base64: '56S65L6L5paH5pys',
      }
    default:
      return '示例值'
  }
}

export interface StudioWebhookSampleRequest {
  method: StudioWebhookMethod
  headers: Record<string, string>
  query: Record<string, string | number | boolean>
  body: string | Record<string, unknown>
}

/**
 * Build a request matching the configured method, header/query/body parameter
 * definitions for the Inspector's "simulate request" action. File parameter
 * samples are metadata objects with a base64 "sample.txt" body so the browser
 * can turn them into real multipart file parts / octet-stream bytes.
 */
export function webhookSampleRequest(config: StudioWebhookFieldConfig & {
  webhookMethod?: StudioWebhookMethod
  webhookContentType?: StudioWebhookContentType
}): StudioWebhookSampleRequest {
  const method = config.webhookMethod ?? 'POST'
  const contentType = config.webhookContentType ?? 'application/json'
  const headers: Record<string, string> = {}
  for (const header of config.webhookHeaders ?? []) {
    const lower = header.name.toLowerCase()
    headers[header.name] = lower === 'content-type' ? contentType
      : lower === 'content-length' ? '0'
        : 'sample-value'
  }
  const query: Record<string, string | number | boolean> = {}
  for (const param of config.webhookParams ?? []) query[param.name] = webhookSampleValue(param.type) as string | number | boolean
  const bodyParams = config.webhookBody ?? []
  let body: string | Record<string, unknown>
  if (contentType === 'text/plain') {
    body = '示例文本'
  } else if (contentType === 'application/octet-stream') {
    const fileParam = bodyParams.find((param) => param.type === 'file')
    body = fileParam
      ? webhookSampleValue('file') as Record<string, unknown>
      : '示例字节'
  } else {
    const object: Record<string, unknown> = {}
    for (const param of bodyParams) object[param.name] = webhookSampleValue(param.type)
    if (Object.keys(object).length === 0) object.message = '示例事件'
    body = object
  }
  return { method, headers, query, body }
}

/** Empty fields exposed to downstream nodes when an incoming webhook payload is absent (manual Run). */
export function buildWebhookManualFields(config: StudioWebhookFieldConfig & {
  webhookMethod?: StudioWebhookMethod
}): Record<string, string> {
  const fields: Record<string, string> = {}
  for (const header of config.webhookHeaders ?? []) fields[webhookHeaderFieldName(header.name)] = ''
  for (const param of config.webhookParams ?? []) fields[param.name] = ''
  for (const param of config.webhookBody ?? []) fields[param.name] = ''
  fields._webhook_raw = JSON.stringify({
    method: config.webhookMethod ?? 'POST',
    headers: {},
    query_params: {},
    body: {},
    files: {},
  })
  return fields
}
