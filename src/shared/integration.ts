/**
 * Integration Trigger event-schema helpers shared by workflow validation,
 * the Host event endpoint, Dify mapping, the Client test-event action and the
 * variable reference helper. Pure functions only.
 */

const FIELD_NAME = /^[A-Za-z_][A-Za-z0-9_]*$/

export class IntegrationSchemaError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'IntegrationSchemaError'
  }
}

export interface ParsedIntegrationOutputSchema {
  schema: Record<string, unknown>
  properties: Record<string, Record<string, unknown>>
  required: string[]
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

/**
 * Parse and validate the top-level shape of an integration event output
 * schema. Empty text means "no declared fields" (the Host accepts any object
 * payload and exposes its keys).
 */
export function parseIntegrationOutputSchema(raw: unknown): ParsedIntegrationOutputSchema {
  let parsed: unknown
  if (raw === undefined || raw === null || (typeof raw === 'string' && raw.trim() === '')) {
    return { schema: {}, properties: {}, required: [] }
  }
  if (typeof raw === 'string') {
    try {
      parsed = JSON.parse(raw)
    } catch (error) {
      throw new IntegrationSchemaError(`输出 Schema 不是合法 JSON：${error instanceof Error ? error.message : String(error)}`)
    }
  } else {
    parsed = raw
  }
  if (!isRecord(parsed)) throw new IntegrationSchemaError('输出 Schema 必须是 JSON 对象')
  if (parsed.type !== undefined && parsed.type !== 'object') {
    throw new IntegrationSchemaError('输出 Schema 的顶层 type 必须为 object')
  }
  const rawProperties = parsed.properties
  if (rawProperties !== undefined && !isRecord(rawProperties)) {
    throw new IntegrationSchemaError('输出 Schema 的 properties 必须是对象')
  }
  const properties: Record<string, Record<string, unknown>> = {}
  if (isRecord(rawProperties)) {
    const entries = Object.entries(rawProperties)
    if (entries.length > 100) throw new IntegrationSchemaError('输出 Schema 字段过多（上限 100）')
    for (const [name, value] of entries) {
      if (name.length > 80 || !FIELD_NAME.test(name)) {
        throw new IntegrationSchemaError(`输出 Schema 字段名不合法：${name || '（空）'}`)
      }
      if (!isRecord(value)) throw new IntegrationSchemaError(`输出 Schema 字段「${name}」必须是 JSON Schema 对象`)
      properties[name] = value
    }
  }
  let required: string[] = []
  if (parsed.required !== undefined) {
    if (!Array.isArray(parsed.required) || parsed.required.some((item) => typeof item !== 'string')) {
      throw new IntegrationSchemaError('输出 Schema 的 required 必须是字符串数组')
    }
    required = [...new Set(parsed.required as string[])]
    for (const name of required) {
      if (!Object.prototype.hasOwnProperty.call(properties, name)) {
        throw new IntegrationSchemaError(`输出 Schema 的 required 字段「${name}」不在 properties 中`)
      }
    }
  }
  return { schema: parsed, properties, required }
}

export function integrationOutputFieldNames(raw: unknown): string[] {
  try {
    return Object.keys(parseIntegrationOutputSchema(raw).properties)
  } catch {
    return []
  }
}

function matchesSchemaType(value: unknown, type: unknown): boolean {
  const types = Array.isArray(type) ? type : type === undefined ? [] : [type]
  if (types.length === 0) return true
  return types.some((item) => {
    if (item === 'null') return value === null
    if (item === 'string' || item === 'file') return typeof value === 'string'
    if (item === 'number') return typeof value === 'number' && Number.isFinite(value)
    if (item === 'integer') return typeof value === 'number' && Number.isInteger(value)
    if (item === 'boolean') return typeof value === 'boolean'
    if (item === 'object') return isRecord(value)
    if (item === 'array') return Array.isArray(value)
    return true
  })
}

function serializeValue(value: unknown): string {
  if (typeof value === 'string') return value
  if (value === undefined) return ''
  return JSON.stringify(value)
}

export function parseIntegrationEventParameters(raw: unknown): Record<string, unknown> {
  if (raw === undefined || raw === null || (typeof raw === 'string' && raw.trim() === '')) return {}
  let parsed: unknown
  if (typeof raw === 'string') {
    try {
      parsed = JSON.parse(raw)
    } catch (error) {
      throw new IntegrationSchemaError(`事件参数不是合法 JSON：${error instanceof Error ? error.message : String(error)}`)
    }
  } else {
    parsed = raw
  }
  if (!isRecord(parsed)) throw new IntegrationSchemaError('事件参数必须是 JSON 对象')
  const out: Record<string, unknown> = {}
  for (const [name, value] of Object.entries(parsed)) {
    if (name.length > 80 || !FIELD_NAME.test(name)) {
      throw new IntegrationSchemaError(`事件参数名不合法：${name || '（空）'}`)
    }
    out[name] = value
  }
  return out
}

/**
 * Merge configured event parameters (static values) with the incoming payload,
 * then validate/collect output fields. Payload values win over static values.
 * With no declared schema, every merged key becomes an output field.
 */
export function buildIntegrationEventFields(
  schemaText: unknown,
  parametersText: unknown,
  rawPayload: unknown,
): Record<string, string> {
  let payload: unknown = rawPayload
  if (typeof payload === 'string') {
    try {
      payload = payload.trim() === '' ? {} : JSON.parse(payload)
    } catch (error) {
      throw new IntegrationSchemaError(`事件负载不是合法 JSON：${error instanceof Error ? error.message : String(error)}`)
    }
  }
  if (!isRecord(payload)) throw new IntegrationSchemaError('事件负载必须是 JSON 对象')
  const parameters = parseIntegrationEventParameters(parametersText)
  const merged: Record<string, unknown> = { ...parameters, ...payload }
  const parsedSchema = parseIntegrationOutputSchema(schemaText)
  const fields: Record<string, string> = {}
  const propertyNames = Object.keys(parsedSchema.properties)
  if (propertyNames.length === 0) {
    for (const [name, value] of Object.entries(merged)) fields[name] = serializeValue(value)
    return fields
  }
  for (const name of propertyNames) {
    const propertySchema = parsedSchema.properties[name]
    const hasValue = Object.prototype.hasOwnProperty.call(merged, name)
    if (!hasValue) {
      if (parsedSchema.required.includes(name)) {
        throw new IntegrationSchemaError(`缺少必填事件字段：${name}`)
      }
      fields[name] = ''
      continue
    }
    const value = merged[name]
    if (!matchesSchemaType(value, propertySchema.type)) {
      throw new IntegrationSchemaError(`事件字段「${name}」类型不符合 Schema（期望 ${String(propertySchema.type)}）`)
    }
    fields[name] = serializeValue(value)
  }
  return fields
}

/**
 * Output fields exposed by a manual "Run" from an integration trigger root.
 * Manual runs do not receive an event payload, so declared fields are exposed
 * with their configured static parameter value or an empty string. Required
 * fields are intentionally not enforced here: the Inspector's "Test event"
 * action performs full event validation.
 */
export function buildIntegrationManualFields(
  schemaText: unknown,
  parametersText: unknown,
): Record<string, string> {
  const parameters = parseIntegrationEventParameters(parametersText)
  const parsedSchema = parseIntegrationOutputSchema(schemaText)
  const fields: Record<string, string> = {}
  const propertyNames = Object.keys(parsedSchema.properties)
  if (propertyNames.length === 0) {
    for (const [name, value] of Object.entries(parameters)) fields[name] = serializeValue(value)
    return fields
  }
  for (const name of propertyNames) {
    fields[name] = Object.prototype.hasOwnProperty.call(parameters, name)
      ? serializeValue(parameters[name])
      : ''
  }
  return fields
}

function sampleForProperty(schema: Record<string, unknown>): unknown {
  if (schema.default !== undefined) return schema.default
  if (Array.isArray(schema.enum) && schema.enum.length > 0) return schema.enum[0]
  const type = Array.isArray(schema.type) ? schema.type.find((item) => item !== 'null') ?? schema.type[0] : schema.type
  if (type === 'number' || type === 'integer') return 1
  if (type === 'boolean') return true
  if (type === 'object') {
    if (isRecord(schema.properties)) {
      const out: Record<string, unknown> = {}
      for (const [name, value] of Object.entries(schema.properties)) {
        if (isRecord(value)) out[name] = sampleForProperty(value)
      }
      return out
    }
    return {}
  }
  if (type === 'array') return []
  if (type === 'null') return null
  return '示例值'
}

/**
 * Build a schema-shaped sample event for the Inspector's local test action.
 * Declared static event parameters are used as sample values when present, so
 * the example reflects the configuration that will actually run.
 */
export function integrationSamplePayload(raw: unknown, parametersRaw?: unknown): Record<string, unknown> {
  let parsed: ParsedIntegrationOutputSchema
  let parameters: Record<string, unknown> = {}
  try {
    parsed = parseIntegrationOutputSchema(raw)
  } catch {
    return { message: '示例事件' }
  }
  try {
    parameters = parseIntegrationEventParameters(parametersRaw)
  } catch {
    parameters = {}
  }
  const names = Object.keys(parsed.properties)
  if (names.length === 0) return { message: '示例事件' }
  const payload: Record<string, unknown> = {}
  for (const name of names) {
    payload[name] = Object.prototype.hasOwnProperty.call(parameters, name)
      ? parameters[name]
      : sampleForProperty(parsed.properties[name])
  }
  return payload
}
