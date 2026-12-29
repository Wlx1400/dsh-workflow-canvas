import { StudioError } from './errors'

/**
 * Structured output support for the LLM node.
 *
 * DSH's LLM service has no native response_format equivalent, so this module
 * implements Dify's prompt-fallback behaviour: the JSON Schema is injected as
 * an instruction and the answer is parsed and validated locally. The validator
 * covers the subset used by Dify's visual editor plus common JSON Schema
 * keywords (type, properties, required, additionalProperties, items, enum,
 * composition, length/number bounds).
 */

type JsonObject = Record<string, unknown>

const JSON_TYPE_NAMES = new Set(['object', 'array', 'string', 'number', 'integer', 'boolean', 'null'])
const MAX_SCHEMA_DEPTH = 48

function isRecord(value: unknown): value is JsonObject {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function isSchemaType(value: unknown): value is string {
  return typeof value === 'string' && JSON_TYPE_NAMES.has(value)
}

function childPath(path: string, key: string): string {
  return /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(key) ? `${path}.${key}` : `${path}[${JSON.stringify(key)}]`
}

function indexPath(path: string, index: number): string {
  return `${path}[${index}]`
}

function jsonEqual(a: unknown, b: unknown): boolean {
  if (Object.is(a, b)) return true
  if (Array.isArray(a) && Array.isArray(b)) {
    return a.length === b.length && a.every((item, index) => jsonEqual(item, b[index]))
  }
  if (isRecord(a) && isRecord(b)) {
    const aKeys = Object.keys(a)
    const bKeys = Object.keys(b)
    return aKeys.length === bKeys.length && aKeys.every((key) => Object.prototype.hasOwnProperty.call(b, key) && jsonEqual(a[key], b[key]))
  }
  return false
}

/** Validate the schema definition itself for the JSON Schema subset we support. */
function validateSchemaDefinition(schema: unknown, path: string, depth: number): string[] {
  if (depth > MAX_SCHEMA_DEPTH) return [`${path}: Schema 嵌套过深`]
  if (typeof schema === 'boolean') return []
  if (!isRecord(schema)) return [`${path}: Schema 必须是对象或布尔值`]
  const errors: string[] = []

  if (schema.type !== undefined) {
    if (typeof schema.type === 'string') {
      if (!isSchemaType(schema.type)) errors.push(`${path}.type: 不支持的类型 ${JSON.stringify(schema.type)}`)
    } else if (Array.isArray(schema.type)) {
      if (schema.type.length === 0 || !schema.type.every(isSchemaType)) {
        errors.push(`${path}.type: 必须是 JSON 类型名或类型名数组`)
      }
    } else {
      errors.push(`${path}.type: 必须是字符串或字符串数组`)
    }
  }

  if (schema.properties !== undefined) {
    if (!isRecord(schema.properties)) {
      errors.push(`${path}.properties: 必须是对象`)
    } else {
      for (const [key, subSchema] of Object.entries(schema.properties)) {
        errors.push(...validateSchemaDefinition(subSchema, childPath(`${path}.properties`, key), depth + 1))
      }
    }
  }

  if (schema.required !== undefined) {
    if (!Array.isArray(schema.required) || !schema.required.every((item) => typeof item === 'string')) {
      errors.push(`${path}.required: 必须是字符串数组`)
    }
  }

  if (schema.items !== undefined) {
    if (Array.isArray(schema.items)) {
      for (const [index, subSchema] of schema.items.entries()) {
        errors.push(...validateSchemaDefinition(subSchema, indexPath(`${path}.items`, index), depth + 1))
      }
    } else {
      errors.push(...validateSchemaDefinition(schema.items, `${path}.items`, depth + 1))
    }
  }

  if (schema.additionalProperties !== undefined) {
    errors.push(...validateSchemaDefinition(schema.additionalProperties, `${path}.additionalProperties`, depth + 1))
  }

  for (const keyword of ['allOf', 'anyOf', 'oneOf']) {
    const value = schema[keyword]
    if (value === undefined) continue
    if (!Array.isArray(value) || value.length === 0) {
      errors.push(`${path}.${keyword}: 必须是非空 Schema 数组`)
    } else {
      for (const [index, subSchema] of value.entries()) {
        errors.push(...validateSchemaDefinition(subSchema, indexPath(`${path}.${keyword}`, index), depth + 1))
      }
    }
  }

  if (schema.not !== undefined) {
    errors.push(...validateSchemaDefinition(schema.not, `${path}.not`, depth + 1))
  }

  if (schema.enum !== undefined && !Array.isArray(schema.enum)) errors.push(`${path}.enum: 必须是数组`)
  if (schema.pattern !== undefined) {
    if (typeof schema.pattern !== 'string') {
      errors.push(`${path}.pattern: 必须是字符串`)
    } else {
      try {
        new RegExp(schema.pattern)
      } catch {
        errors.push(`${path}.pattern: 不是合法的正则表达式`)
      }
    }
  }
  if (schema.required !== undefined && isRecord(schema.properties)) {
    // required entries referencing unknown properties are allowed by JSON Schema, so no error.
  }
  return errors
}

/** Parse and sanity-check a configured JSON Schema string. */
export function parseStructuredOutputSchema(raw: unknown): JsonObject {
  if (typeof raw !== 'string' || raw.trim() === '') {
    throw new StudioError('结构化输出已启用，但未配置 JSON Schema', 'LLM_STRUCTURED_OUTPUT_SCHEMA_INVALID', 400)
  }
  if (raw.length > 200_000) {
    throw new StudioError('结构化输出 Schema 超过 200,000 字符上限', 'LLM_STRUCTURED_OUTPUT_SCHEMA_INVALID', 400)
  }
  let parsed: unknown
  try {
    parsed = JSON.parse(raw)
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    throw new StudioError(`结构化输出 Schema 不是合法 JSON：${message}`, 'LLM_STRUCTURED_OUTPUT_SCHEMA_INVALID', 400)
  }
  if (!isRecord(parsed)) {
    throw new StudioError('结构化输出 Schema 必须是一个 JSON 对象', 'LLM_STRUCTURED_OUTPUT_SCHEMA_INVALID', 400)
  }
  const errors = validateSchemaDefinition(parsed, '$', 0)
  if (errors.length > 0) {
    const detail = errors.slice(0, 3).join('；') + (errors.length > 3 ? `；另有 ${errors.length - 3} 处` : '')
    throw new StudioError(`结构化输出 Schema 定义无效：${detail}`, 'LLM_STRUCTURED_OUTPUT_SCHEMA_INVALID', 400)
  }
  return parsed
}

/** Instruction prepended to the prompt when DSH has no native response_format. */
export function structuredOutputInstruction(schema: JsonObject): string {
  return [
    'You must respond with a single JSON value that strictly conforms to the JSON Schema below.',
    'Return only the JSON value: no markdown code fences, no explanations, no extra text.',
    'JSON Schema:',
    JSON.stringify(schema, null, 2),
  ].join('\n')
}

function actualTypeOf(value: unknown): string {
  if (value === null) return 'null'
  if (Array.isArray(value)) return 'array'
  if (typeof value === 'number') return Number.isInteger(value) ? 'integer' : 'number'
  if (typeof value === 'object') return 'object'
  return typeof value
}

function matchesType(value: unknown, type: string): boolean {
  switch (type) {
    case 'null': return value === null
    case 'boolean': return typeof value === 'boolean'
    case 'number': return typeof value === 'number'
    case 'integer': return typeof value === 'number' && Number.isInteger(value)
    case 'string': return typeof value === 'string'
    case 'array': return Array.isArray(value)
    case 'object': return isRecord(value)
    default: return false
  }
}

function addError(errors: string[], message: string): void {
  if (errors.length < 100) errors.push(message)
}

function validateValue(value: unknown, schema: unknown, path: string, depth: number, errors: string[]): void {
  if (depth > MAX_SCHEMA_DEPTH) {
    addError(errors, `${path}: 嵌套层级过深`)
    return
  }
  if (typeof schema === 'boolean') {
    if (!schema) addError(errors, `${path}: 不允许任何值`)
    return
  }
  if (!isRecord(schema)) return

  const declaredTypes: string[] = typeof schema.type === 'string'
    ? [schema.type]
    : Array.isArray(schema.type)
      ? schema.type.filter(isSchemaType)
      : []
  if (declaredTypes.length > 0 && !declaredTypes.some((type) => matchesType(value, type))) {
    addError(errors, `${path}: 应为 ${declaredTypes.join(' | ')}，实际为 ${actualTypeOf(value)}`)
    return
  }

  if (Array.isArray(schema.enum) && !schema.enum.some((item) => jsonEqual(item, value))) {
    const options = schema.enum.slice(0, 10).map((item) => JSON.stringify(item)).join('、')
    addError(errors, `${path}: 值必须是 ${options}${schema.enum.length > 10 ? ' 等' : ''} 之一`)
  }
  if (Object.prototype.hasOwnProperty.call(schema, 'const') && !jsonEqual(schema.const, value)) {
    addError(errors, `${path}: 值必须等于 ${JSON.stringify(schema.const)}`)
  }

  if (Array.isArray(schema.allOf)) {
    for (const subSchema of schema.allOf) validateValue(value, subSchema, path, depth + 1, errors)
  }
  if (Array.isArray(schema.anyOf)) {
    const valid = schema.anyOf.some((subSchema) => {
      const subErrors: string[] = []
      validateValue(value, subSchema, path, depth + 1, subErrors)
      return subErrors.length === 0
    })
    if (!valid) addError(errors, `${path}: 必须满足 anyOf 中至少一个 Schema`)
  }
  if (Array.isArray(schema.oneOf)) {
    let count = 0
    for (const subSchema of schema.oneOf) {
      const subErrors: string[] = []
      validateValue(value, subSchema, path, depth + 1, subErrors)
      if (subErrors.length === 0) count += 1
    }
    if (count !== 1) addError(errors, `${path}: 必须恰好满足 oneOf 中的一个 Schema（当前 ${count} 个）`)
  }
  if (schema.not !== undefined) {
    const subErrors: string[] = []
    validateValue(value, schema.not, path, depth + 1, subErrors)
    if (subErrors.length === 0) addError(errors, `${path}: 不允许匹配 not Schema`)
  }

  if (isRecord(value)) {
    if (Array.isArray(schema.required)) {
      for (const key of schema.required) {
        if (typeof key === 'string' && !Object.prototype.hasOwnProperty.call(value, key)) {
          addError(errors, `${childPath(path, key)}: 缺少必填字段`)
        }
      }
    }
    const properties = isRecord(schema.properties) ? schema.properties : undefined
    if (properties) {
      for (const [key, subSchema] of Object.entries(properties)) {
        if (Object.prototype.hasOwnProperty.call(value, key)) {
          validateValue(value[key], subSchema, childPath(path, key), depth + 1, errors)
        }
      }
    }
    if (schema.additionalProperties === false) {
      for (const key of Object.keys(value)) {
        if (!properties || !Object.prototype.hasOwnProperty.call(properties, key)) {
          addError(errors, `${childPath(path, key)}: 不允许的附加字段`)
        }
      }
    } else if (isRecord(schema.additionalProperties)) {
      for (const key of Object.keys(value)) {
        if (!properties || !Object.prototype.hasOwnProperty.call(properties, key)) {
          validateValue(value[key], schema.additionalProperties, childPath(path, key), depth + 1, errors)
        }
      }
    }
    const size = Object.keys(value).length
    if (typeof schema.minProperties === 'number' && size < schema.minProperties) {
      addError(errors, `${path}: 字段数不能少于 ${schema.minProperties}`)
    }
    if (typeof schema.maxProperties === 'number' && size > schema.maxProperties) {
      addError(errors, `${path}: 字段数不能多于 ${schema.maxProperties}`)
    }
  } else if (Array.isArray(value)) {
    const items = schema.items
    if (Array.isArray(items)) {
      const tupleLength = Math.min(value.length, items.length)
      for (let index = 0; index < tupleLength; index++) {
        validateValue(value[index], items[index], indexPath(path, index), depth + 1, errors)
      }
      if (schema.additionalItems === false && value.length > items.length) {
        addError(errors, `${path}: 元组后不允许额外元素`)
      }
    } else if (items !== undefined) {
      for (const [index, item] of value.entries()) {
        validateValue(item, items, indexPath(path, index), depth + 1, errors)
      }
    }
    if (typeof schema.minItems === 'number' && value.length < schema.minItems) {
      addError(errors, `${path}: 元素数不能少于 ${schema.minItems}`)
    }
    if (typeof schema.maxItems === 'number' && value.length > schema.maxItems) {
      addError(errors, `${path}: 元素数不能多于 ${schema.maxItems}`)
    }
    if (schema.uniqueItems === true) {
      const seen = new Set<string>()
      for (const item of value) {
        const key = JSON.stringify(item)
        if (seen.has(key)) {
          addError(errors, `${path}: 数组元素必须唯一`)
          break
        }
        seen.add(key)
      }
    }
  } else if (typeof value === 'string') {
    if (typeof schema.minLength === 'number' && value.length < schema.minLength) {
      addError(errors, `${path}: 字符串长度不能少于 ${schema.minLength}`)
    }
    if (typeof schema.maxLength === 'number' && value.length > schema.maxLength) {
      addError(errors, `${path}: 字符串长度不能多于 ${schema.maxLength}`)
    }
    if (typeof schema.pattern === 'string') {
      try {
        if (!new RegExp(schema.pattern).test(value)) addError(errors, `${path}: 字符串不匹配模式 ${JSON.stringify(schema.pattern)}`)
      } catch {
        // Invalid patterns are rejected when the schema is parsed.
      }
    }
  } else if (typeof value === 'number') {
    if (typeof schema.minimum === 'number' && value < schema.minimum) addError(errors, `${path}: 必须 >= ${schema.minimum}`)
    if (typeof schema.maximum === 'number' && value > schema.maximum) addError(errors, `${path}: 必须 <= ${schema.maximum}`)
    if (typeof schema.exclusiveMinimum === 'number' && value <= schema.exclusiveMinimum) {
      addError(errors, `${path}: 必须 > ${schema.exclusiveMinimum}`)
    }
    if (typeof schema.exclusiveMaximum === 'number' && value >= schema.exclusiveMaximum) {
      addError(errors, `${path}: 必须 < ${schema.exclusiveMaximum}`)
    }
    if (typeof schema.multipleOf === 'number' && schema.multipleOf > 0) {
      const quotient = value / schema.multipleOf
      if (Math.abs(quotient - Math.round(quotient)) > 1e-9) addError(errors, `${path}: 必须是 ${schema.multipleOf} 的倍数`)
    }
  }
}

function balancedJsonSlice(text: string, start: number): string | undefined {
  const opening = text[start]
  const closing = opening === '{' ? '}' : opening === '[' ? ']' : undefined
  if (!closing) return undefined
  const stack: string[] = [closing]
  let inString = false
  let escaped = false
  for (let index = start + 1; index < text.length; index++) {
    const char = text[index]
    if (inString) {
      if (escaped) escaped = false
      else if (char === '\\') escaped = true
      else if (char === '"') inString = false
      continue
    }
    if (char === '"') {
      inString = true
      continue
    }
    if (char === '{') stack.push('}')
    else if (char === '[') stack.push(']')
    else if (char === '}' || char === ']') {
      if (stack.pop() !== char) return undefined
      if (stack.length === 0) return text.slice(start, index + 1)
    }
  }
  return undefined
}

function parseCandidates(rawText: string): { candidates: string[]; firstParseError?: string } {
  const candidates: string[] = []
  const seen = new Set<string>()
  const add = (value: string): void => {
    const trimmed = value.trim()
    if (trimmed !== '' && !seen.has(trimmed)) {
      seen.add(trimmed)
      candidates.push(trimmed)
    }
  }
  add(rawText)
  for (const match of rawText.matchAll(/```(?:json)?[ \t]*\r?\n?([\s\S]*?)```/gi)) {
    add(match[1] ?? '')
  }
  let firstParseError: string | undefined
  for (const candidate of [...candidates]) {
    try {
      JSON.parse(candidate)
    } catch (error) {
      if (firstParseError === undefined) firstParseError = error instanceof Error ? error.message : String(error)
    }
  }
  if (candidates.every((candidate) => {
    try { JSON.parse(candidate); return false } catch { return true }
  })) {
    // No full/fenced candidate parsed: look for one embedded JSON value in prose.
    for (let start = 0; start < rawText.length; start++) {
      const char = rawText[start]
      if (char !== '{' && char !== '[') continue
      const slice = balancedJsonSlice(rawText, start)
      if (slice === undefined) continue
      try {
        JSON.parse(slice)
        add(slice)
        break
      } catch {
        // Keep looking for the first balanced slice that parses.
      }
    }
  }
  return { candidates, ...(firstParseError !== undefined ? { firstParseError } : {}) }
}

function structuredFields(value: unknown, canonical: string): Record<string, string> {
  const fields: Record<string, string> = { structured_output: canonical }
  if (isRecord(value)) {
    for (const [key, item] of Object.entries(value)) {
      if (key === '') continue
      fields[`structured_output.${key}`] = typeof item === 'string' ? item : JSON.stringify(item) ?? 'null'
    }
  }
  return fields
}

/**
 * Parse and validate the model's answer. Accepts plain JSON, fenced JSON, or
 * a JSON value embedded in surrounding prose; the first candidate that both
 * parses and validates wins.
 */
export function parseStructuredOutput(
  rawText: string,
  schema: JsonObject,
): { value: unknown; canonical: string; fields: Record<string, string> } {
  const { candidates, firstParseError } = parseCandidates(rawText)
  let mismatchErrors: string[] | undefined

  for (const candidate of candidates) {
    let value: unknown
    try {
      value = JSON.parse(candidate)
    } catch {
      continue
    }
    const errors: string[] = []
    validateValue(value, schema, '$', 0, errors)
    if (errors.length === 0) {
      const canonical = JSON.stringify(value)
      return { value, canonical, fields: structuredFields(value, canonical) }
    }
    if (mismatchErrors === undefined) mismatchErrors = errors
  }

  if (mismatchErrors !== undefined) {
    const detail = mismatchErrors.slice(0, 5).join('；') + (mismatchErrors.length > 5 ? `；另有 ${mismatchErrors.length - 5} 处` : '')
    throw new StudioError(`结构化输出不符合 JSON Schema：${detail}`, 'LLM_STRUCTURED_OUTPUT_MISMATCH', 502)
  }
  throw new StudioError(
    `结构化输出不是合法 JSON：${firstParseError ?? '无法解析模型输出'}`,
    'LLM_STRUCTURED_OUTPUT_INVALID',
    502,
  )
}
