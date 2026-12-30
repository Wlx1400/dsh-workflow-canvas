import { StudioError } from './errors'
import { resolveTemplate, type TemplateContext } from './template'
import {
  STUDIO_LIST_FILE_ENUM_KEYS,
  STUDIO_LIST_FILE_KEYS,
  type StudioListExtract,
  type StudioListFilter,
  type StudioListFilterCondition,
  type StudioListItemType,
  type StudioListLimit,
  type StudioListOperator,
  type StudioListOrder,
} from '../shared/workflow'

export interface ListOperatorOptions {
  source: string
  itemType: StudioListItemType
  filter: StudioListFilter
  extract: StudioListExtract
  order: StudioListOrder
  limit: StudioListLimit
  context: TemplateContext
}

export interface ListOperatorResult {
  text: string
  fields: Record<string, string>
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function compareCodePoints(left: string, right: string): number {
  const a = left[Symbol.iterator]()
  const b = right[Symbol.iterator]()
  for (;;) {
    const nextA = a.next()
    const nextB = b.next()
    if (nextA.done === true && nextB.done === true) return 0
    if (nextA.done === true) return -1
    if (nextB.done === true) return 1
    const codeA = nextA.value.codePointAt(0) as number
    const codeB = nextB.value.codePointAt(0) as number
    if (codeA !== codeB) return codeA - codeB
  }
}

function invalid(message: string, code: string): StudioError {
  return new StudioError(message, code, 400)
}

function fileField(item: unknown, key: string): string | number {
  const record = isPlainRecord(item) ? item : {}
  switch (key) {
    case 'name':
      return typeof record.name === 'string' ? record.name : (typeof record.filename === 'string' ? record.filename : '')
    case 'type':
      return typeof record.type === 'string' ? record.type : ''
    case 'extension':
      return typeof record.extension === 'string' ? record.extension : ''
    case 'mime_type':
      return typeof record.mime_type === 'string'
        ? record.mime_type
        : (typeof record.mimeType === 'string' ? record.mimeType : '')
    case 'url':
      return typeof record.url === 'string' ? record.url : (typeof record.remote_url === 'string' ? record.remote_url : '')
    case 'related_id':
      return typeof record.related_id === 'string'
        ? record.related_id
        : (typeof record.relatedId === 'string' ? record.relatedId : '')
    case 'transfer_method':
      return typeof record.transfer_method === 'string'
        ? record.transfer_method
        : (typeof record.transferMethod === 'string' ? record.transferMethod : '')
    case 'size':
      return typeof record.size === 'number' && Number.isFinite(record.size) ? record.size : -1
    default:
      return ''
  }
}

function stringPredicate(operator: StudioListOperator, value: string): ((item: string) => boolean) | undefined {
  switch (operator) {
    case 'contains':
      return (item) => item.includes(value)
    case 'not contains':
      return (item) => !item.includes(value)
    case 'start with':
      return (item) => item.startsWith(value)
    case 'end with':
      return (item) => item.endsWith(value)
    case 'is':
      return (item) => item === value
    case 'is not':
      return (item) => item !== value
    case 'empty':
      return (item) => item.length === 0
    case 'not empty':
      return (item) => item.length > 0
    case 'in':
      return (item) => value.includes(item)
    case 'not in':
      return (item) => !value.includes(item)
    default:
      return undefined
  }
}

function numberPredicate(operator: StudioListOperator, value: number): ((item: number) => boolean) | undefined {
  switch (operator) {
    case '=':
      return (item) => item === value
    case '≠':
      return (item) => item !== value
    case '<':
      return (item) => item < value
    case '>':
      return (item) => item > value
    case '≥':
      return (item) => item >= value
    case '≤':
      return (item) => item <= value
    default:
      return undefined
  }
}

function parseFileValueList(raw: string): string[] {
  const trimmed = raw.trim()
  if (trimmed === '') return []
  if (trimmed.startsWith('[')) {
    let parsed: unknown
    try {
      parsed = JSON.parse(trimmed)
    } catch {
      throw invalid(`文件过滤的列表值不是合法 JSON：${raw}`, 'LIST_INVALID_FILTER_VALUE')
    }
    if (!Array.isArray(parsed) || !parsed.every((item) => typeof item === 'string')) {
      throw invalid('文件过滤的列表值必须是字符串数组', 'LIST_INVALID_FILTER_VALUE')
    }
    return parsed
  }
  return trimmed.split(',').map((item) => item.trim()).filter((item) => item !== '')
}

function parseNumber(raw: string): number | undefined {
  if (raw.trim() === '') return undefined
  const value = Number(raw)
  return Number.isFinite(value) ? value : undefined
}

function makePredicate(
  itemType: StudioListItemType,
  condition: StudioListFilterCondition,
  rawValue: string,
): (item: unknown) => boolean {
  if (itemType === 'string') {
    const predicate = stringPredicate(condition.operator, rawValue)
    if (!predicate) throw invalid(`字符串数组不支持运算符「${condition.operator}」`, 'LIST_INVALID_CONDITION')
    return (item) => predicate(String(item))
  }
  if (itemType === 'number') {
    const value = parseNumber(rawValue)
    if (value === undefined) throw invalid(`数字过滤值不合法：${rawValue || '（空）'}`, 'LIST_INVALID_FILTER_VALUE')
    const predicate = numberPredicate(condition.operator, value)
    if (!predicate) throw invalid(`数字数组不支持运算符「${condition.operator}」`, 'LIST_INVALID_CONDITION')
    return (item) => predicate(Number(item))
  }
  if (itemType === 'boolean') {
    const lowered = rawValue.trim().toLowerCase()
    if (lowered !== 'true' && lowered !== 'false') {
      throw invalid(`布尔过滤值必须为 true/false：${rawValue || '（空）'}`, 'LIST_INVALID_FILTER_VALUE')
    }
    const expected = lowered === 'true'
    if (condition.operator === 'is') return (item) => item === expected
    if (condition.operator === 'is not') return (item) => item !== expected
    throw invalid(`布尔数组不支持运算符「${condition.operator}」`, 'LIST_INVALID_CONDITION')
  }
  const key = condition.key.trim()
  if (!(STUDIO_LIST_FILE_KEYS as readonly string[]).includes(key)) {
    throw invalid(`文件数组过滤的 Key 不合法：${key || '（空）'}`, 'LIST_INVALID_KEY')
  }
  if ((STUDIO_LIST_FILE_ENUM_KEYS as readonly string[]).includes(key)) {
    if (condition.operator !== 'in' && condition.operator !== 'not in') {
      throw invalid(`文件字段「${key}」只支持 in / not in`, 'LIST_INVALID_CONDITION')
    }
    const values = parseFileValueList(rawValue)
    return (item) => {
      const field = String(fileField(item, key))
      const matched = values.includes(field)
      return condition.operator === 'in' ? matched : !matched
    }
  }
  if (key === 'size') {
    const value = parseNumber(rawValue)
    if (value === undefined) throw invalid(`文件大小过滤值不合法：${rawValue || '（空）'}`, 'LIST_INVALID_FILTER_VALUE')
    const predicate = numberPredicate(condition.operator, value)
    if (!predicate) throw invalid(`文件大小不支持运算符「${condition.operator}」`, 'LIST_INVALID_CONDITION')
    return (item) => predicate(Number(fileField(item, 'size')))
  }
  const predicate = stringPredicate(condition.operator, rawValue)
  if (!predicate) throw invalid(`文件字段「${key}」不支持运算符「${condition.operator}」`, 'LIST_INVALID_CONDITION')
  return (item) => predicate(String(fileField(item, key)))
}

function applyFilter(
  items: unknown[],
  conditions: readonly StudioListFilterCondition[],
  itemType: StudioListItemType,
  context: TemplateContext,
): unknown[] {
  // The reference implementation starts with an empty result and walks every
  // condition; an enabled filter with no conditions therefore yields [].
  let current = items
  for (const condition of conditions) {
    const rawValue = resolveTemplate(condition.value ?? '', context)
    const predicate = makePredicate(itemType, condition, rawValue)
    current = current.filter((item) => predicate(item))
  }
  return conditions.length === 0 ? [] : current
}

function applyExtract(items: unknown[], extract: StudioListExtract, context: TemplateContext): unknown[] {
  const serial = resolveTemplate(extract.serial || '1', context).trim()
  if (!/^[+-]?\d+$/.test(serial)) {
    throw invalid(`取第 N 项的序号不合法：${serial || '（空）'}`, 'LIST_INVALID_INDEX')
  }
  const index = Number(serial)
  if (!Number.isSafeInteger(index) || index < 1) {
    throw invalid(`取第 N 项的序号必须大于等于 1：${serial}`, 'LIST_INVALID_INDEX')
  }
  if (index > items.length) {
    throw invalid(`取第 N 项的序号超出范围：最大 ${items.length}，当前 ${index}`, 'LIST_INVALID_INDEX')
  }
  return [items[index - 1]]
}

function applyOrder(items: unknown[], order: StudioListOrder, itemType: StudioListItemType): unknown[] {
  const descending = order.direction === 'desc'
  let comparator: (left: unknown, right: unknown) => number
  if (itemType === 'string') {
    comparator = (left, right) => compareCodePoints(String(left), String(right))
  } else if (itemType === 'number') {
    comparator = (left, right) => Number(left) - Number(right)
  } else if (itemType === 'boolean') {
    comparator = (left, right) => Number(left) - Number(right)
  } else {
    const key = order.key.trim()
    if (!(STUDIO_LIST_FILE_KEYS as readonly string[]).includes(key)) {
      throw invalid(`文件数组排序的 Key 不合法：${key || '（空）'}`, 'LIST_INVALID_KEY')
    }
    if (key === 'size') {
      comparator = (left, right) => Number(fileField(left, 'size')) - Number(fileField(right, 'size'))
    } else {
      comparator = (left, right) => compareCodePoints(String(fileField(left, key)), String(fileField(right, key)))
    }
  }
  const sorted = [...items].sort(comparator)
  return descending ? sorted.reverse() : sorted
}

function serializeItem(item: unknown, itemType: StudioListItemType): string {
  if (itemType === 'string') return String(item)
  if (itemType === 'number') return String(item)
  if (itemType === 'boolean') return item === true ? 'true' : 'false'
  return JSON.stringify(item) ?? ''
}

function buildResult(items: unknown[], itemType: StudioListItemType): ListOperatorResult {
  const result = JSON.stringify(items)
  return {
    text: result,
    fields: {
      result,
      first_record: items.length > 0 ? serializeItem(items[0], itemType) : '',
      last_record: items.length > 0 ? serializeItem(items[items.length - 1], itemType) : '',
      count: String(items.length),
    },
  }
}

export function executeListOperator(options: ListOperatorOptions): ListOperatorResult {
  const itemType = options.itemType
  if (!['string', 'number', 'boolean', 'file'].includes(itemType)) {
    throw invalid(`列表操作符不支持的元素类型：${String(itemType)}`, 'LIST_ITEM_TYPE_INVALID')
  }
  const source = options.source.trim()
  if (source === '') {
    throw invalid('列表操作符的输入为空：需要 JSON 数组文本', 'LIST_SOURCE_EMPTY')
  }
  let parsed: unknown
  try {
    parsed = JSON.parse(source)
  } catch {
    throw invalid('列表操作符的输入不是合法 JSON 数组', 'LIST_SOURCE_INVALID_JSON')
  }
  if (!Array.isArray(parsed)) {
    throw invalid('列表操作符的输入必须是 JSON 数组', 'LIST_SOURCE_NOT_ARRAY')
  }
  const matchesType = (item: unknown): boolean => {
    if (itemType === 'string') return typeof item === 'string'
    if (itemType === 'number') return typeof item === 'number' && Number.isFinite(item)
    if (itemType === 'boolean') return typeof item === 'boolean'
    return isPlainRecord(item)
  }
  if (!parsed.every(matchesType)) {
    throw invalid(`列表操作符的数组元素不符合 ${itemType} 类型`, 'LIST_SOURCE_TYPE_MISMATCH')
  }
  // Empty inputs short-circuit before any operation, like the reference node.
  if (parsed.length === 0) return buildResult([], itemType)

  let items: unknown[] = parsed
  if (options.filter.enabled) {
    items = applyFilter(items, options.filter.conditions, itemType, options.context)
  }
  if (options.extract.enabled) {
    items = applyExtract(items, options.extract, options.context)
  }
  if (options.order.enabled) {
    items = applyOrder(items, options.order, itemType)
  }
  if (options.limit.enabled && options.limit.size >= 0) {
    items = items.slice(0, options.limit.size)
  }
  return buildResult(items, itemType)
}
