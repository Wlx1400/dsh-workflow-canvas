/**
 * Dify-compatible workflow vocabulary for dsh-dify-studio.
 *
 * P0 scope: Start -> LLM -> End. The field names follow Dify's workflow DSL
 * where practical (`app.mode`, `workflow.graph.nodes/edges`, node `data`) so
 * later phases can add Dify node types and DSL import/export without changing
 * the editor's storage model.
 */

export type StudioNodeKind = 'start' | 'llm' | 'end'

export interface StudioNodeData {
  kind: StudioNodeKind
  title: string
  /** Start node: default user input when the run request omits one. */
  input?: string
  /** LLM node: optional system prompt. */
  systemPrompt?: string
  /** LLM node: user prompt template. `{{input}}` receives the upstream text. */
  prompt?: string
  /** LLM node: optional explicit route override; otherwise the DSH default model is used. */
  provider?: string
  model?: string
  reasoningEffort?: string
  temperature?: number
}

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
  sourceHandle?: string | null
  targetHandle?: string | null
}

export interface StudioGraph {
  nodes: StudioNode[]
  edges: StudioEdge[]
}

export interface StudioWorkflow {
  version: '0.1.0'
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
  provider?: string
  model?: string
}

export interface StudioRunResult {
  output: string
  steps: StudioRunStep[]
  usage?: {
    inputTokens?: number
    outputTokens?: number
    totalTokens?: number
  }
}

export const STUDIO_NODE_KINDS: readonly StudioNodeKind[] = ['start', 'llm', 'end']
export const STUDIO_WORKFLOW_VERSION = '0.1.0'

/** A small, editable P0 workflow used on first load. */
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

/**
 * Validate and copy an untrusted workflow object into a bounded StudioWorkflow.
 * Unknown node types are rejected rather than silently dropped: this keeps the
 * editor's save/load contract honest until later phases register more nodes.
 */
export function normalizeWorkflow(raw: unknown, appNameFallback = '新工作流'): StudioWorkflow {
  if (!isRecord(raw)) throw new StudioValidationError('工作流必须是一个 JSON 对象')
  if (raw.kind !== undefined && raw.kind !== 'app') throw new StudioValidationError('工作流 kind 必须为 app')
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
    if (kind !== 'start' && kind !== 'llm' && kind !== 'end') {
      throw new StudioValidationError(`P0 不支持节点类型：${String(kind)}`)
    }
    const data = isRecord(rawNode.data) ? rawNode.data : {}
    const title = boundedString(data.title, 200) || (kind === 'start' ? '开始' : kind === 'end' ? '结束' : 'LLM')
    const nodeData: StudioNodeData = { kind, title }
    if (kind === 'start') {
      const input = boundedString(data.input, 20_000)
      if (input !== undefined) nodeData.input = input
    }
    if (kind === 'llm') {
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
      const temperature = finiteNumber(data.temperature)
      if (temperature !== undefined && temperature >= 0 && temperature <= 2) nodeData.temperature = temperature
    }
    nodes.push({ id, type: kind, position: safePosition(rawNode.position), data: nodeData })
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

/** Return the single linear execution order (start ... end) or throw. */
export function linearOrder(workflow: StudioWorkflow): StudioNode[] {
  const { nodes, edges } = workflow.workflow.graph
  const byId = new Map(nodes.map((node) => [node.id, node]))
  const starts = nodes.filter((node) => node.type === 'start')
  const ends = nodes.filter((node) => node.type === 'end')
  if (starts.length !== 1) throw new StudioValidationError('P0 要求恰好一个「开始」节点')
  if (ends.length !== 1) throw new StudioValidationError('P0 要求恰好一个「结束」节点')
  const incoming = new Map<string, StudioEdge[]>()
  const outgoing = new Map<string, StudioEdge[]>()
  for (const edge of edges) {
    incoming.set(edge.target, [...(incoming.get(edge.target) ?? []), edge])
    outgoing.set(edge.source, [...(outgoing.get(edge.source) ?? []), edge])
  }
  for (const node of nodes) {
    const inCount = incoming.get(node.id)?.length ?? 0
    const outCount = outgoing.get(node.id)?.length ?? 0
    if (node.type === 'start' && inCount !== 0) throw new StudioValidationError('「开始」节点不能有入线')
    if (node.type === 'end' && outCount !== 0) throw new StudioValidationError('「结束」节点不能有出线')
    if (node.type !== 'start' && inCount !== 1) {
      throw new StudioValidationError(`P0 仅支持单链路：节点 ${node.data.title} 需要恰好一条入线`)
    }
    if (node.type !== 'end' && outCount !== 1) {
      throw new StudioValidationError(`P0 仅支持单链路：节点 ${node.data.title} 需要恰好一条出线`)
    }
  }
  const order: StudioNode[] = []
  const seen = new Set<string>()
  let current: StudioNode | undefined = starts[0]
  while (current) {
    if (seen.has(current.id)) throw new StudioValidationError('工作流存在环')
    seen.add(current.id)
    order.push(current)
    if (current.type === 'end') break
    const nextEdge = outgoing.get(current.id)?.[0]
    if (!nextEdge) throw new StudioValidationError('工作流没有连到「结束」节点')
    const nextNode = byId.get(nextEdge.target)
    if (!nextNode) throw new StudioValidationError('连线指向不存在的节点')
    current = nextNode
  }
  if (order[order.length - 1]?.type !== 'end') throw new StudioValidationError('工作流没有到达「结束」节点')
  if (seen.size !== nodes.length) throw new StudioValidationError('工作流包含未连接到主链路的节点')
  return order
}

/** `{{input}}` and `{{ input }}` are both accepted. */
export function renderPrompt(template: string, input: string): string {
  return template.replace(/\{\{\s*input\s*\}\}/g, () => input)
}
