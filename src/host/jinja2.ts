import nunjucks from 'nunjucks'

import { StudioError } from './errors'
import { resolveTemplate, type TemplateContext } from './template'
import type { LlmJinja2Variable } from '../shared/workflow'

/**
 * Jinja2-style prompt rendering for the LLM node.
 *
 * Dify uses Python Jinja2. This plugin uses Nunjucks (the closest JavaScript
 * dialect) with autoescape off and strict undefined variables, mirroring
 * Graphon's default renderer. Only variables listed in jinja2Variables are
 * exposed, matching Dify's `prompt_config.jinja2_variables` mapping.
 */
const environment = new nunjucks.Environment(null, {
  autoescape: false,
  throwOnUndefined: true,
})

// Dify/Jinja2 environment helpers that Nunjucks does not provide by default.
environment.addFilter('tojson', (value: unknown) => JSON.stringify(value))
environment.addFilter('fromjson', (value: unknown) => {
  try {
    return JSON.parse(String(value))
  } catch {
    return value
  }
})
environment.addFilter('items', (value: unknown) => (
  value !== null && typeof value === 'object' && !Array.isArray(value)
    ? Object.entries(value as Record<string, unknown>)
    : []
))

function isJsonContainer(text: string): boolean {
  const trimmed = text.trim()
  return (trimmed.startsWith('[') && trimmed.endsWith(']'))
    || (trimmed.startsWith('{') && trimmed.endsWith('}'))
}

/**
 * Resolve the configured Jinja2 inputs. Studio variables are strings, while
 * Dify passes typed values; JSON objects/arrays are parsed so loops such as
 * `{% for item in items %}` work with Code/knowledge outputs serialized as JSON.
 */
export function buildJinja2Values(
  mappings: LlmJinja2Variable[] | undefined,
  context: TemplateContext,
): Record<string, unknown> {
  const values: Record<string, unknown> = {}
  for (const mapping of mappings ?? []) {
    const raw = resolveTemplate(mapping.value ?? '', context)
    if (isJsonContainer(raw)) {
      try {
        values[mapping.name] = JSON.parse(raw)
        continue
      } catch {
        // Not valid JSON: fall through and expose the original string.
      }
    }
    values[mapping.name] = raw
  }
  return values
}

export function renderJinja2Template(template: string, values: Record<string, unknown>): string {
  if (typeof template !== 'string' || template === '') return ''
  try {
    return environment.renderString(template, values)
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    throw new StudioError(`Jinja2 模板渲染失败：${message}`, 'LLM_JINJA2_RENDER_ERROR', 400)
  }
}
