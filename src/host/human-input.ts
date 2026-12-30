import { StudioError } from './errors'
import { resolveTemplate, type TemplateContext } from './template'
import type { NodeExecutionOutcome } from './nodes'
import type {
  StudioHumanInputAction,
  StudioHumanInputField,
  StudioHumanResumeCheckpoint,
  StudioNode,
} from '../shared/workflow'

export const HUMAN_OUTPUT_PLACEHOLDER = /\{\{\s*#\s*\$output\.([A-Za-z_][A-Za-z0-9_]{0,29})\s*#\s*\}\}/g

/** What the engine hands to the persistence layer when a node pauses. */
export interface HumanPauseRequest {
  nodeId: string
  nodeTitle: string
  formContent: string
  inputs: StudioHumanInputField[]
  actions: StudioHumanInputAction[]
  defaults: Record<string, string>
  checkpoint: StudioHumanResumeCheckpoint
}

function humanError(message: string, code = 'HUMAN_INPUT_INVALID'): StudioError {
  return new StudioError(message, code, 400)
}

function resolveContextTemplate(template: string, context: TemplateContext, label: string, code: string): string {
  try {
    return resolveTemplate(template, context)
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    throw humanError(`${label}解析失败：${message}`, code)
  }
}

/**
 * Resolve the form content once when the node pauses. Normal template
 * references (`{{input}}`, `{{#nodes...}}`, `{{#vars...}}`) are rendered;
 * `{{#$output.<name>#}}` slots are preserved for the submitted values.
 */
export function resolveHumanFormContent(node: StudioNode, context: TemplateContext): string {
  const raw = typeof node.data.formContent === 'string' ? node.data.formContent : ''
  // `{{#$output.<name>#}}` slots look like ordinary `{{#...#}}` references to
  // the shared template resolver. Stash them first so only normal workflow
  // references are resolved; the slots stay for submission-time filling.
  const slots: string[] = []
  const protectedRaw = raw.replace(HUMAN_OUTPUT_PLACEHOLDER, (match) => {
    slots.push(match)
    return `\u0000WFC_HUMAN_OUTPUT_${slots.length - 1}\u0000`
  })
  const resolved = resolveContextTemplate(protectedRaw, context, '人工介入表单内容', 'HUMAN_INPUT_FORM_INVALID')
  return resolved.replace(/\u0000WFC_HUMAN_OUTPUT_(\d+)\u0000/g, (match, index: string) => slots[Number(index)] ?? match)
}

/**
 * Resolve paragraph defaults while preserving all input keys. Select and file
 * fields start empty (select requires an explicit choice; files are local
 * paths entered on submission).
 */
export function resolveHumanDefaults(node: StudioNode, context: TemplateContext): Record<string, string> {
  const defaults: Record<string, string> = {}
  for (const field of node.data.humanInputs ?? []) {
    if (field.type !== 'paragraph') continue
    if (field.defaultSource === 'variable') {
      defaults[field.name] = resolveContextTemplate(
        field.defaultValue ?? '',
        context,
        `人工介入字段「${field.name}」的默认值`,
        'HUMAN_INPUT_DEFAULT_INVALID',
      )
    } else {
      defaults[field.name] = field.defaultValue ?? ''
    }
  }
  return defaults
}

/** Fail fast on a pause if required runtime form configuration is incomplete. */
export function assertHumanInputRunnable(node: StudioNode): StudioHumanInputAction[] {
  const actions = node.data.humanActions ?? []
  if (actions.length === 0) {
    throw humanError(`人工介入节点「${node.data.title}」至少需要一个动作按钮`, 'HUMAN_INPUT_ACTIONS_REQUIRED')
  }
  for (const field of node.data.humanInputs ?? []) {
    if (field.type === 'select' && (field.options ?? []).length === 0) {
      throw humanError(`人工介入字段「${field.name}」是单选字段，但没有配置选项`, 'HUMAN_INPUT_OPTIONS_REQUIRED')
    }
  }
  return actions
}

function normalizedHumanValues(
  fields: readonly StudioHumanInputField[],
  rawValues: Record<string, unknown>,
): Record<string, string> {
  const values: Record<string, string> = {}
  for (const field of fields) {
    const raw = rawValues[field.name]
    if (raw === undefined || raw === null) {
      throw humanError(`缺少人工介入字段「${field.name}」的提交值`)
    }
    if (typeof raw !== 'string') {
      throw humanError(`人工介入字段「${field.name}」的提交值必须是字符串`)
    }
    if (raw.length > 20_000) {
      throw humanError(`人工介入字段「${field.name}」的提交值过长（上限 20000 字符）`)
    }
    if (field.type === 'paragraph') {
      values[field.name] = raw
    } else if (field.type === 'select') {
      const options = field.options ?? []
      if (!options.includes(raw)) {
        throw humanError(`人工介入字段「${field.name}」的提交值不在可选项中`)
      }
      values[field.name] = raw
    } else if (field.type === 'file') {
      if (raw.trim() === '') throw humanError(`人工介入字段「${field.name}」需要填写本地文件路径`)
      values[field.name] = raw
    } else {
      let parsed: unknown
      try {
        parsed = JSON.parse(raw)
      } catch {
        throw humanError(`人工介入字段「${field.name}」需要 JSON 文件路径数组`)
      }
      if (
        !Array.isArray(parsed)
        || parsed.length > 100
        || parsed.some((item) => typeof item !== 'string' || item.trim() === '')
      ) {
        throw humanError(`人工介入字段「${field.name}」需要 JSON 文件路径数组（最多 100 项）`)
      }
      values[field.name] = JSON.stringify(parsed)
    }
  }
  return values
}

/**
 * Validate and normalize a submission, then build the node outcome. The
 * action id selects the outgoing edge; every submitted value becomes a field.
 */
export function submitHumanInput(
  node: StudioNode,
  actionId: string,
  rawValues: Record<string, unknown>,
  context: TemplateContext,
): NodeExecutionOutcome {
  const actions = assertHumanInputRunnable(node)
  const action = actions.find((item) => item.id === actionId)
  if (!action) {
    throw humanError(`人工介入动作不存在：${actionId || '（空）'}`)
  }
  const fields = node.data.humanInputs ?? []
  const values = normalizedHumanValues(fields, rawValues)
  const formContent = resolveHumanFormContent(node, context)
  const renderedContent = formContent.replace(
    HUMAN_OUTPUT_PLACEHOLDER,
    (match, rawName: string) => (
      Object.prototype.hasOwnProperty.call(values, rawName) ? values[rawName] : match
    ),
  )
  const outputFields: Record<string, string> = {
    ...values,
    __action_id: action.id,
    __action_value: action.title,
    __rendered_content: renderedContent,
  }
  return {
    text: renderedContent,
    fields: outputFields,
    branchHandle: action.id,
    route: action.title,
  }
}

/** Build the public prompt defaults. `steps` are filled by the pause layer. */
export function humanPromptBase(
  node: StudioNode,
  context: TemplateContext,
): {
  formContent: string
  inputs: StudioHumanInputField[]
  actions: StudioHumanInputAction[]
  defaults: Record<string, string>
} {
  const actions = assertHumanInputRunnable(node)
  return {
    formContent: resolveHumanFormContent(node, context),
    inputs: (node.data.humanInputs ?? []).map((field) => ({
      name: field.name,
      type: field.type,
      ...(field.defaultSource ? { defaultSource: field.defaultSource } : {}),
      ...(field.defaultValue !== undefined ? { defaultValue: field.defaultValue } : {}),
      ...(field.options ? { options: [...field.options] } : {}),
    })),
    actions: actions.map((action) => ({
      id: action.id,
      title: action.title,
      ...(action.buttonStyle ? { buttonStyle: action.buttonStyle } : {}),
    })),
    defaults: resolveHumanDefaults(node, context),
  }
}

export function humanExpiresAt(
  createdAt: string,
  timeout: number | undefined,
  unit: 'hour' | 'day' | undefined,
): string {
  const ms = (timeout ?? 24) * (unit === 'day' ? 24 * 60 * 60 * 1000 : 60 * 60 * 1000)
  return new Date(new Date(createdAt).getTime() + ms).toISOString()
}
