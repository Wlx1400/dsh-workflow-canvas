/**
 * Dify-compatible workflow vocabulary for dsh-workflow-canvas.
 *
 * v0.2 adds graph-branching nodes (if-else), templates and variable assignment
 * on top of P0's Start -> LLM -> End. The field names follow Dify's workflow
 * DSL where practical (`app.mode`, `workflow.graph.nodes/edges`, node `data`)
 * so later phases can add more nodes and a DSL adapter without changing the
 * editor's storage model. P0's version 0.1.0 files load unchanged.
 */

export type StudioNodeKind =
  | 'start'
  | 'end'
  | 'answer'
  | 'llm'
  | 'template-transform'
  | 'if-else'
  | 'variable-assigner'
  | 'code'
  | 'http'
  | 'agent'
  | 'knowledge-retrieval'

export const STUDIO_NODE_KINDS: readonly StudioNodeKind[] = [
  'start',
  'end',
  'answer',
  'llm',
  'template-transform',
  'if-else',
  'variable-assigner',
  'code',
  'http',
  'agent',
  'knowledge-retrieval',
]

export type ComparisonOperator =
  | 'equals'
  | 'notEquals'
  | 'contains'
  | 'notContains'
  | 'startsWith'
  | 'endsWith'
  | 'isEmpty'
  | 'isNotEmpty'
  | 'gt'
  | 'lt'
  | 'gte'
  | 'lte'

export const COMPARISON_OPERATORS: readonly ComparisonOperator[] = [
  'equals',
  'notEquals',
  'contains',
  'notContains',
  'startsWith',
  'endsWith',
  'isEmpty',
  'isNotEmpty',
  'gt',
  'lt',
  'gte',
  'lte',
]

export interface IfElseCondition {
  left: string
  operator: ComparisonOperator
  right: string
}

export interface VariableAssignment {
  name: string
  value: string
}

/** Roles supported by the LLM node's chat prompt messages (Dify-style). */
export type LlmPromptRole = 'system' | 'user' | 'assistant'

export const LLM_PROMPT_ROLES: readonly LlmPromptRole[] = ['system', 'user', 'assistant']

/** One ordered chat message in the LLM node's prompt. */
export interface LlmPromptMessage {
  role: LlmPromptRole
  text: string
}

export interface StudioNodeData {
  kind: StudioNodeKind
  title: string
  /** Start node: default user input when the run request omits one. */
  input?: string
  /** Answer node: reply template; `{{input}}` / `{{#nodes.<id>.text#}}` / `{{#vars.<name>#}}`. Defaults to `'{{input}}'`. */
  answer?: string
  /** LLM node: optional system prompt template. */
  systemPrompt?: string
  /** LLM node: prompt template; `{{input}}` / `{{#nodes.<id>.text#}}` / `{{#vars.<name>#}}`. */
  prompt?: string
  /** LLM node: ordered chat messages (system/user/assistant). When present this wins over the legacy systemPrompt/prompt pair. */
  promptMessages?: LlmPromptMessage[]
  /** LLM node: optional explicit route override; otherwise the DSH default model is used. */
  provider?: string
  model?: string
  reasoningEffort?: string
  temperature?: number
  /** LLM node: optional output token cap (DSH GenerateOptions.maxTokens). */
  maxTokens?: number
  /** LLM node: split `<think>…</think>` tags out of the answer into reasoning_content. Native DSH reasoning is always kept separate. */
  separateReasoning?: boolean
  /** LLM node: enforce a JSON Schema on the model answer (prompt fallback + validation). */
  structuredOutputEnabled?: boolean
  /** LLM node: JSON Schema text used when structured output is enabled. */
  structuredOutputSchema?: string
  /** template-transform node: output template. */
  template?: string
  /** if-else node: combine conditions with and/or. */
  logic?: 'and' | 'or'
  /** if-else node: ordered conditions. */
  conditions?: IfElseCondition[]
  /** variable-assigner node: ordered workflow variable writes. */
  assignments?: VariableAssignment[]
  /** code node: python or javascript snippet defining main(inputs). */
  language?: 'python' | 'javascript'
  code?: string
  /** http node: method, URL, headers, body and timeout (ms). */
  method?: HttpMethod
  url?: string
  headers?: VariableAssignment[]
  body?: string
  timeoutMs?: number
  /** agent node: DSH agent preset id (empty = deployment default). */
  presetId?: string
  /** agent node: optional working directory. */
  cwd?: string
  /** agent node: optional soft step cap. */
  maxSteps?: number
  /** knowledge-retrieval node: local knowledge base id (required at run time). */
  knowledgeBaseId?: string
  /** knowledge-retrieval node: query template; `{{input}}` / node/variable refs. Defaults to `'{{input}}'`. */
  query?: string
  /** knowledge-retrieval node: max hits (1..10); defaults to 3. */
  topK?: number
  /** knowledge-retrieval node: minimum BM25 score (>= 0); defaults to 0. */
  scoreThreshold?: number
}

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | 'HEAD'

export const HTTP_METHODS: readonly HttpMethod[] = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD']

export interface StudioNode {
  id: string
  type: StudioNodeKind
  position: { x: number; y: number }
  data: StudioNodeData
}

export interface StudioEdge {
  id: string
  source: string
  target: string
  /** `out` for ordinary nodes; `true` / `false` for if-else branches. */
  sourceHandle?: string | null
  targetHandle?: string | null
}

export interface StudioGraph {
  nodes: StudioNode[]
  edges: StudioEdge[]
}

export interface StudioWorkflow {
  version: '0.2.0'
  kind: 'app'
  app: {
    mode: 'workflow'
    name: string
  }
  workflow: {
    graph: StudioGraph
  }
}

export interface StudioRunStep {
  nodeId: string
  nodeType: StudioNodeKind
  title: string
  input: string
  output: string
  ms: number
  /** if-else only: which branch was taken. */
  branch?: 'true' | 'false'
  /** Extra output fields produced by the node (e.g. HTTP status, code result keys). */
  fields?: Record<string, string>
  provider?: string
  model?: string
}

export interface StudioRunResult {
  output: string
  steps: StudioRunStep[]
  variables?: Record<string, string>
  usage?: {
    inputTokens?: number
    outputTokens?: number
    totalTokens?: number
  }
  /** Only present for preview/debug runs ("run to this node"): the node id where the run stopped early. */
  stoppedAt?: string
}

export const STUDIO_WORKFLOW_VERSION = '0.2.0'

/**
 * Effective LLM prompt messages for editing, execution and DSL export.
 * New workflows store `promptMessages`; legacy workflows keep a single
 * optional system prompt plus one user prompt and are folded into the same
 * ordered message list here.
 */
export function effectiveLlmPromptMessages(
  data: Pick<StudioNodeData, 'promptMessages' | 'systemPrompt' | 'prompt'>,
): LlmPromptMessage[] {
  if (Array.isArray(data.promptMessages) && data.promptMessages.length > 0) {
    return data.promptMessages.map((message) => ({ role: message.role, text: message.text }))
  }
  const messages: LlmPromptMessage[] = []
  if (typeof data.systemPrompt === 'string' && data.systemPrompt.trim() !== '') {
    messages.push({ role: 'system', text: data.systemPrompt })
  }
  const prompt = typeof data.prompt === 'string' && data.prompt.trim() !== '' ? data.prompt : '{{input}}'
  messages.push({ role: 'user', text: prompt })
  return messages
}

/**
 * Best-effort top-level property names from a JSON Schema text. Used for the
 * LLM variable helper; invalid schemas simply yield no names.
 */
export function structuredOutputPropertyNames(schemaText: unknown): string[] {
  if (typeof schemaText !== 'string' || schemaText.trim() === '') return []
  try {
    const parsed: unknown = JSON.parse(schemaText)
    if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) return []
    const properties = (parsed as Record<string, unknown>).properties
    if (properties === null || typeof properties !== 'object' || Array.isArray(properties)) return []
    return Object.keys(properties as Record<string, unknown>).slice(0, 50)
  } catch {
    return []
  }
}

const NODE_TITLE_FALLBACK: Record<StudioNodeKind, string> = {
  start: '开始',
  end: '结束',
  answer: '回答',
  llm: 'LLM',
  'template-transform': '模板',
  'if-else': '条件分支',
  'variable-assigner': '变量赋值',
  code: '代码',
  http: 'HTTP',
  agent: 'Agent',
  'knowledge-retrieval': '知识检索',
}

/** A small, editable workflow used on first load (unchanged from P0). */
export function defaultWorkflow(): StudioWorkflow {
  return {
    version: STUDIO_WORKFLOW_VERSION,
    kind: 'app',
    app: { mode: 'workflow', name: '新工作流' },
    workflow: {
      graph: {
        nodes: [
          {
            id: 'start_1',
            type: 'start',
            position: { x: 70, y: 190 },
            data: {
              kind: 'start',
              title: '开始',
              input: '用一句话说明 Dify 与 DSH 的关系。',
            },
          },
          {
            id: 'llm_1',
            type: 'llm',
            position: { x: 390, y: 170 },
            data: {
              kind: 'llm',
              title: 'LLM',
              systemPrompt: '你是一名严谨、简洁的技术助手。',
              prompt: '请回答：{{input}}',
            },
          },
          {
            id: 'end_1',
            type: 'end',
            position: { x: 720, y: 190 },
            data: { kind: 'end', title: '结束' },
          },
        ],
        edges: [
          { id: 'edge-start-llm', source: 'start_1', target: 'llm_1', sourceHandle: 'out', targetHandle: 'in' },
          { id: 'edge-llm-end', source: 'llm_1', target: 'end_1', sourceHandle: 'out', targetHandle: 'in' },
        ],
      },
    },
  }
}

export class StudioValidationError extends Error {
  readonly code: string
  constructor(message: string, code = 'INVALID_WORKFLOW') {
    super(message)
    this.name = 'StudioValidationError'
    this.code = code
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function boundedString(value: unknown, max: number): string | undefined {
  if (typeof value !== 'string') return undefined
  return value.length > max ? value.slice(0, max) : value
}

function finiteNumber(value: unknown): number | undefined {
  return typeof value === 'number' && Number.isFinite(value) ? value : undefined
}

function safePosition(value: unknown): { x: number; y: number } {
  if (!isRecord(value)) return { x: 0, y: 0 }
  return { x: finiteNumber(value.x) ?? 0, y: finiteNumber(value.y) ?? 0 }
}

const VARIABLE_NAME = /^[A-Za-z_][A-Za-z0-9_]*$/

function normalizeConditions(value: unknown): IfElseCondition[] {
  if (!Array.isArray(value)) return []
  const out: IfElseCondition[] = []
  for (const raw of value.slice(0, 20)) {
    if (!isRecord(raw)) continue
    const operatorRaw = raw.operator
    const operator = typeof operatorRaw === 'string' && (COMPARISON_OPERATORS as readonly string[]).includes(operatorRaw)
      ? (operatorRaw as ComparisonOperator)
      : 'equals'
    out.push({
      left: boundedString(raw.left, 4000) ?? '',
      operator,
      right: boundedString(raw.right, 4000) ?? '',
    })
  }
  return out
}

function normalizeAssignments(value: unknown): VariableAssignment[] {
  if (!Array.isArray(value)) return []
  const out: VariableAssignment[] = []
  const names = new Set<string>()
  for (const raw of value.slice(0, 20)) {
    if (!isRecord(raw)) continue
    const name = (boundedString(raw.name, 80) ?? '').trim()
    if (!VARIABLE_NAME.test(name)) {
      throw new StudioValidationError(`变量名不合法：${name || '（空）'}（需以字母/下划线开头，仅含字母、数字、下划线）`)
    }
    if (names.has(name)) throw new StudioValidationError(`变量名重复：${name}`)
    names.add(name)
    out.push({ name, value: boundedString(raw.value, 20_000) ?? '' })
  }
  return out
}

const HEADER_NAME = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/

function normalizeHeaders(value: unknown): VariableAssignment[] {
  if (!Array.isArray(value)) return []
  const out: VariableAssignment[] = []
  for (const raw of value.slice(0, 30)) {
    if (!isRecord(raw)) continue
    const name = (boundedString(raw.name, 120) ?? '').trim()
    if (name === '') continue
    if (!HEADER_NAME.test(name)) {
      throw new StudioValidationError(`HTTP Header 名不合法：${name}`)
    }
    out.push({ name, value: boundedString(raw.value, 4000) ?? '' })
  }
  return out
}

/**
 * Validate and copy an untrusted workflow object into a bounded StudioWorkflow.
 * `version` 0.1.0 (P0) and 0.2.0 are accepted; output is always 0.2.0.
 * Unknown node types are rejected rather than silently dropped.
 */
export function normalizeWorkflow(raw: unknown, appNameFallback = '新工作流'): StudioWorkflow {
  if (!isRecord(raw)) throw new StudioValidationError('工作流必须是一个 JSON 对象')
  if (raw.kind !== undefined && raw.kind !== 'app') throw new StudioValidationError('工作流 kind 必须为 app')
  if (raw.version !== undefined && raw.version !== '0.1.0' && raw.version !== '0.2.0') {
    throw new StudioValidationError(`不支持的工作流版本：${String(raw.version)}`)
  }
  const workflow = isRecord(raw.workflow) ? raw.workflow : undefined
  const graph = workflow && isRecord(workflow.graph) ? workflow.graph : isRecord(raw.graph) ? raw.graph : undefined
  if (!graph) throw new StudioValidationError('工作流缺少 workflow.graph')
  const rawNodes = graph.nodes
  const rawEdges = graph.edges
  if (!Array.isArray(rawNodes) || !Array.isArray(rawEdges)) {
    throw new StudioValidationError('workflow.graph.nodes 和 edges 必须是数组')
  }
  if (rawNodes.length === 0) throw new StudioValidationError('工作流至少需要一个节点')
  if (rawNodes.length > 200) throw new StudioValidationError('工作流节点过多（上限 200）')
  if (rawEdges.length > 400) throw new StudioValidationError('工作流连线过多（上限 400）')

  const nodes: StudioNode[] = []
  const ids = new Set<string>()
  for (const rawNode of rawNodes) {
    if (!isRecord(rawNode)) throw new StudioValidationError('节点必须是对象')
    const id = boundedString(rawNode.id, 160)
    if (!id) throw new StudioValidationError('节点缺少 id')
    if (ids.has(id)) throw new StudioValidationError(`节点 id 重复：${id}`)
    ids.add(id)
    const kind = rawNode.type
    if (typeof kind !== 'string' || !(STUDIO_NODE_KINDS as readonly string[]).includes(kind)) {
      throw new StudioValidationError(`不支持的节点类型：${String(kind)}`)
    }
    const nodeKind = kind as StudioNodeKind
    const data = isRecord(rawNode.data) ? rawNode.data : {}
    const title = boundedString(data.title, 200) || NODE_TITLE_FALLBACK[nodeKind]
    const nodeData: StudioNodeData = { kind: nodeKind, title }
    if (nodeKind === 'start') {
      const input = boundedString(data.input, 20_000)
      if (input !== undefined) nodeData.input = input
    }
    if (nodeKind === 'answer') {
      const answer = boundedString(data.answer, 32_000)
      nodeData.answer = answer !== undefined && answer.trim() !== '' ? answer : '{{input}}'
    }
    if (nodeKind === 'llm' || nodeKind === 'agent') {
      const systemPrompt = boundedString(data.systemPrompt, 20_000)
      const prompt = boundedString(data.prompt, 32_000)
      if (systemPrompt !== undefined) nodeData.systemPrompt = systemPrompt
      if (prompt !== undefined) nodeData.prompt = prompt
      const provider = boundedString(data.provider, 200)
      const model = boundedString(data.model, 200)
      const reasoningEffort = boundedString(data.reasoningEffort, 100)
      if (provider !== undefined) nodeData.provider = provider
      if (model !== undefined) nodeData.model = model
      if (reasoningEffort !== undefined) nodeData.reasoningEffort = reasoningEffort
      if (nodeKind === 'llm') {
        const rawMessages = data.promptMessages
        if (Array.isArray(rawMessages)) {
          const messages: LlmPromptMessage[] = []
          for (const rawMessage of rawMessages.slice(0, 64)) {
            if (!isRecord(rawMessage)) continue
            const role = rawMessage.role === 'system' || rawMessage.role === 'user' || rawMessage.role === 'assistant'
              ? rawMessage.role
              : undefined
            if (!role) continue
            messages.push({ role, text: boundedString(rawMessage.text, 32_000) ?? '' })
          }
          if (messages.length > 0) nodeData.promptMessages = messages
        }
        const temperature = finiteNumber(data.temperature)
        if (temperature !== undefined && temperature >= 0 && temperature <= 2) nodeData.temperature = temperature
        const maxTokens = finiteNumber(data.maxTokens)
        if (maxTokens !== undefined && maxTokens >= 1 && maxTokens <= 1_000_000) nodeData.maxTokens = Math.floor(maxTokens)
        if (data.separateReasoning === true) nodeData.separateReasoning = true
        if (data.structuredOutputEnabled === true) nodeData.structuredOutputEnabled = true
        const structuredOutputSchema = boundedString(data.structuredOutputSchema, 100_000)
        if (structuredOutputSchema !== undefined) nodeData.structuredOutputSchema = structuredOutputSchema
      }
    }
    if (nodeKind === 'template-transform') {
      const template = boundedString(data.template, 32_000)
      if (template !== undefined) nodeData.template = template
    }
    if (nodeKind === 'if-else') {
      nodeData.logic = data.logic === 'or' ? 'or' : 'and'
      nodeData.conditions = normalizeConditions(data.conditions)
    }
    if (nodeKind === 'variable-assigner') {
      nodeData.assignments = normalizeAssignments(data.assignments)
    }
    if (nodeKind === 'code') {
      nodeData.language = data.language === 'javascript' ? 'javascript' : 'python'
      nodeData.code = boundedString(data.code, 32_000) ?? ''
    }
    if (nodeKind === 'http') {
      const methodRaw = typeof data.method === 'string' ? data.method.toUpperCase() : 'GET'
      nodeData.method = (HTTP_METHODS as readonly string[]).includes(methodRaw) ? (methodRaw as HttpMethod) : 'GET'
      nodeData.url = boundedString(data.url, 4000) ?? ''
      nodeData.headers = normalizeHeaders(data.headers)
      nodeData.body = boundedString(data.body, 100_000) ?? ''
      const timeout = finiteNumber(data.timeoutMs)
      if (timeout !== undefined && timeout >= 1000 && timeout <= 120_000) nodeData.timeoutMs = Math.floor(timeout)
    }
    if (nodeKind === 'agent') {
      const presetId = boundedString(data.presetId, 100)
      if (presetId !== undefined) nodeData.presetId = presetId
      const cwd = boundedString(data.cwd, 1000)
      if (cwd !== undefined) nodeData.cwd = cwd
      const timeout = finiteNumber(data.timeoutMs)
      if (timeout !== undefined && timeout >= 1000 && timeout <= 600_000) nodeData.timeoutMs = Math.floor(timeout)
      const maxSteps = finiteNumber(data.maxSteps)
      if (maxSteps !== undefined && maxSteps >= 1 && maxSteps <= 1000) nodeData.maxSteps = Math.floor(maxSteps)
    }
    if (nodeKind === 'knowledge-retrieval') {
      // Empty string is kept (the executor reports KNOWLEDGE_BASE_REQUIRED);
      // a missing value stays absent.
      const knowledgeBaseId = boundedString(data.knowledgeBaseId, 100)
      if (knowledgeBaseId !== undefined) nodeData.knowledgeBaseId = knowledgeBaseId
      const query = boundedString(data.query, 32_000)
      nodeData.query = query !== undefined && query.trim() !== '' ? query : '{{input}}'
      const topK = finiteNumber(data.topK)
      if (topK !== undefined) nodeData.topK = Math.min(10, Math.max(1, Math.floor(topK)))
      const scoreThreshold = finiteNumber(data.scoreThreshold)
      if (scoreThreshold !== undefined && scoreThreshold >= 0) {
        nodeData.scoreThreshold = Math.min(scoreThreshold, 1_000_000)
      }
    }
    nodes.push({ id, type: nodeKind, position: safePosition(rawNode.position), data: nodeData })
  }

  const edges: StudioEdge[] = []
  const edgeIds = new Set<string>()
  for (const rawEdge of rawEdges) {
    if (!isRecord(rawEdge)) throw new StudioValidationError('连线必须是对象')
    const id = boundedString(rawEdge.id, 160)
    const source = boundedString(rawEdge.source, 160)
    const target = boundedString(rawEdge.target, 160)
    if (!id || !source || !target) throw new StudioValidationError('连线缺少 id/source/target')
    if (edgeIds.has(id)) throw new StudioValidationError(`连线 id 重复：${id}`)
    edgeIds.add(id)
    if (!ids.has(source) || !ids.has(target)) throw new StudioValidationError(`连线引用了不存在的节点：${source} → ${target}`)
    if (source === target) throw new StudioValidationError('不允许自环连线')
    edges.push({
      id,
      source,
      target,
      sourceHandle: typeof rawEdge.sourceHandle === 'string' ? rawEdge.sourceHandle : null,
      targetHandle: typeof rawEdge.targetHandle === 'string' ? rawEdge.targetHandle : null,
    })
  }

  const app = isRecord(raw.app) ? raw.app : undefined
  const name = boundedString(app?.name, 120) || appNameFallback
  return {
    version: STUDIO_WORKFLOW_VERSION,
    kind: 'app',
    app: { mode: 'workflow', name },
    workflow: { graph: { nodes, edges } },
  }
}
