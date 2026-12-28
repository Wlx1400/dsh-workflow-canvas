import { StudioError } from './errors'
import type { ComparisonOperator } from '../shared/workflow'

/** Runtime values visible to template references. */
export interface TemplateContext {
  /** Upstream text for the node currently executing (`{{input}}`). */
  input: string
  /** Workflow variables written by variable-assigner nodes (`{{#vars.name#}}`). */
  variables: Record<string, string>
  /** Output fields of nodes executed so far (`{{#nodes.<id>.<field>#}}`). */
  outputs: Record<string, Record<string, string>>
}

/**
 * Render a workflow template.
 *
 * Supported forms:
 *  - `{{input}}`                    upstream output text
 *  - `{{#nodes.<id>.<field>#}}`     node output field (field defaults to text)
 *  - `{{#<id>.<field>#}}`           shorthand for the above
 *  - `{{#vars.<name>#}}`            workflow variable
 *
 * Unknown `{{name}}` tokens without the `#...#` delimiters are left untouched
 * so ordinary prose (for example JSON snippets) keeps working. An unresolved
 * `{{#...#}}` reference is a hard error: a typo should not silently pass empty text.
 */
export function resolveTemplate(template: string, context: TemplateContext): string {
  if (typeof template !== 'string' || template === '') return ''
  return template.replace(/\{\{\s*([^{}]+?)\s*\}\}/g, (match, rawToken: string) => {
    const token = rawToken.trim()
    if (token === 'input') return context.input
    if (token.length >= 2 && token.startsWith('#') && token.endsWith('#')) {
      return resolveReference(token.slice(1, -1).trim(), context)
    }
    return match
  })
}

function resolveReference(reference: string, context: TemplateContext): string {
  const parts = reference.split('.').map((part) => part.trim()).filter((part) => part !== '')
  if (parts.length === 0) throw new StudioError('空的变量引用：{{##}}', 'VARIABLE_NOT_FOUND', 400)
  if (parts[0] === 'vars') {
    const name = parts.slice(1).join('.')
    if (name === '') throw new StudioError('变量引用缺少名称：{{#vars.#}}', 'VARIABLE_NOT_FOUND', 400)
    if (Object.prototype.hasOwnProperty.call(context.variables, name)) return context.variables[name]
    throw new StudioError(`变量未定义或尚未赋值：{{#vars.${name}#}}`, 'VARIABLE_NOT_FOUND', 400)
  }
  let nodeId: string
  let field: string
  if (parts[0] === 'nodes') {
    nodeId = parts[1] ?? ''
    field = parts.slice(2).join('.') || 'text'
  } else {
    nodeId = parts[0] ?? ''
    field = parts.slice(1).join('.') || 'text'
  }
  if (!nodeId) throw new StudioError(`节点引用缺少 id：{{#${reference}#}}`, 'VARIABLE_NOT_FOUND', 400)
  const output = context.outputs[nodeId]
  if (!output) {
    throw new StudioError(`引用的节点尚未执行或不存在：{{#${reference}#}}`, 'VARIABLE_NOT_FOUND', 400)
  }
  if (!Object.prototype.hasOwnProperty.call(output, field)) {
    throw new StudioError(`节点 ${nodeId} 没有输出字段 ${field}：{{#${reference}#}}`, 'VARIABLE_NOT_FOUND', 400)
  }
  return output[field]
}

/** Compare rendered condition operands according to Dify-style operators. */
export function compareValues(left: string, operator: ComparisonOperator, right: string): boolean {
  switch (operator) {
    case 'equals':
      return left === right
    case 'notEquals':
      return left !== right
    case 'contains':
      return left.includes(right)
    case 'notContains':
      return !left.includes(right)
    case 'startsWith':
      return left.startsWith(right)
    case 'endsWith':
      return left.endsWith(right)
    case 'isEmpty':
      return left.trim() === ''
    case 'isNotEmpty':
      return left.trim() !== ''
    case 'gt':
    case 'lt':
    case 'gte':
    case 'lte': {
      const a = Number(left)
      const b = Number(right)
      if (!Number.isFinite(a) || !Number.isFinite(b) || left.trim() === '' || right.trim() === '') return false
      if (operator === 'gt') return a > b
      if (operator === 'lt') return a < b
      if (operator === 'gte') return a >= b
      return a <= b
    }
    default:
      return false
  }
}

export function isKnownOperator(value: unknown): value is ComparisonOperator {
  return typeof value === 'string' && [
    'equals', 'notEquals', 'contains', 'notContains', 'startsWith', 'endsWith',
    'isEmpty', 'isNotEmpty', 'gt', 'lt', 'gte', 'lte',
  ].includes(value)
}
