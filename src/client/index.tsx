import React, { useCallback, useEffect, useMemo, useState } from 'react'
import {
  Background,
  Controls,
  Handle,
  MiniMap,
  Position,
  ReactFlow,
  ReactFlowProvider,
  addEdge,
  useEdgesState,
  useNodesState,
  useReactFlow,
  type Connection,
  type Edge,
  type Node,
  type NodeProps,
} from '@xyflow/react'
import flowCss from '@xyflow/react/dist/style.css'

import studioCss from './studio.css'
import {
  STUDIO_NODE_KINDS,
  defaultWorkflow,
  type StudioNodeData,
  type StudioNodeKind,
  type StudioRunResult,
  type StudioWorkflow,
} from '../shared/workflow'

const NS = 'difyStudio'
const PANEL_ID = 'dify-studio'
const MIME_NODE = 'application/dify-studio-node'

const zh = {
  panel: 'Dify Studio',
  brand: 'Dify Studio',
  brandSub: 'Workflow',
  'toolbar.save': '保存',
  'toolbar.run': '运行',
  'toolbar.runRunning': '运行中…',
  'toolbar.reload': '重新加载',
  'toolbar.untitled': '新工作流',
  'toolbar.dirty': '未保存',
  'toolbar.saved': '已保存',
  'toolbar.default': '默认模板',
  'toolbar.loading': '加载中…',
  'palette.title': '节点',
  'palette.start': '开始',
  'palette.llm': 'LLM',
  'palette.end': '结束',
  'palette.startDesc': '工作流入口与用户输入',
  'palette.llmDesc': '调用 DSH 模型',
  'palette.endDesc': '输出最终结果',
  'palette.hint': '拖拽节点到画布，拖拽圆点连线。选中节点后在右侧编辑。',
  'inspector.title': '节点属性',
  'inspector.empty': '选择画布上的节点以编辑属性。也可以用 Backspace / Delete 删除选中的节点或连线。',
  'inspector.titleField': '节点名称',
  'inspector.input': '用户输入',
  'inspector.systemPrompt': 'System Prompt（可选）',
  'inspector.prompt': 'Prompt 模板',
  'inspector.promptHint': '使用 {{input}} 引用上游输出的文本。',
  'inspector.model': '模型',
  'inspector.modelDefault': 'DSH 默认模型',
  'inspector.modelNone': '未检测到可用模型',
  'inspector.endHint': '「结束」节点会把上游输出作为最终结果。',
  'inspector.delete': '删除节点',
  'run.title': '运行结果',
  'run.hint': '点击「运行」执行工作流。',
  'run.empty': '（模型返回为空）',
  'run.clear': '清空',
  'run.step': '节点',
  'run.output': '最终输出',
  'run.defaultInput': '请输入要处理的内容',
  'run.confirmReload': '有未保存的修改，确定重新加载？',
  'status.loading': '正在加载工作流…',
  'status.saved': '已保存',
  'status.running': '正在运行…',
  'status.done': '运行完成',
  'status.dirty': '有未保存的修改',
}

const en: Record<keyof typeof zh, string> = {
  panel: 'Dify Studio',
  brand: 'Dify Studio',
  brandSub: 'Workflow',
  'toolbar.save': 'Save',
  'toolbar.run': 'Run',
  'toolbar.runRunning': 'Running…',
  'toolbar.reload': 'Reload',
  'toolbar.untitled': 'New workflow',
  'toolbar.dirty': 'Unsaved',
  'toolbar.saved': 'Saved',
  'toolbar.default': 'Default template',
  'toolbar.loading': 'Loading…',
  'palette.title': 'Nodes',
  'palette.start': 'Start',
  'palette.llm': 'LLM',
  'palette.end': 'End',
  'palette.startDesc': 'Workflow entry and user input',
  'palette.llmDesc': 'Call a DSH model',
  'palette.endDesc': 'Emit the final result',
  'palette.hint': 'Drag nodes onto the canvas and connect handles. Select a node to edit it on the right.',
  'inspector.title': 'Node properties',
  'inspector.empty': 'Select a node to edit its properties. Backspace / Delete removes the selected node or edge.',
  'inspector.titleField': 'Node name',
  'inspector.input': 'User input',
  'inspector.systemPrompt': 'System prompt (optional)',
  'inspector.prompt': 'Prompt template',
  'inspector.promptHint': 'Use {{input}} for the upstream text.',
  'inspector.model': 'Model',
  'inspector.modelDefault': 'DSH default model',
  'inspector.modelNone': 'No model available',
  'inspector.endHint': 'The End node emits the upstream output as the final result.',
  'inspector.delete': 'Delete node',
  'run.title': 'Run result',
  'run.hint': 'Click Run to execute the workflow.',
  'run.empty': '(empty model response)',
  'run.clear': 'Clear',
  'run.step': 'Node',
  'run.output': 'Final output',
  'run.defaultInput': 'Enter the text to process',
  'run.confirmReload': 'There are unsaved changes. Reload anyway?',
  'status.loading': 'Loading workflow…',
  'status.saved': 'Saved',
  'status.running': 'Running…',
  'status.done': 'Run finished',
  'status.dirty': 'Unsaved changes',
}

interface ModelSelection {
  provider: string
  model: string
  reasoningEffort?: string
}

interface ModelOption {
  provider: string
  model: string
  name?: string
}

interface BootstrapPayload {
  workflow: StudioWorkflow
  savedAt: string | null
  isDefault: boolean
  warning?: string
  model: ModelSelection | null
  models?: ModelOption[]
}

class StudioApiError extends Error {
  readonly code?: string
  constructor(message: string, code?: string) {
    super(message)
    this.name = 'StudioApiError'
    this.code = code
  }
}

function studioPath(endpoint: string): string {
  const fallback = `/dify-studio/${endpoint}`
  if (typeof document === 'undefined') return fallback
  try {
    const base = new URL(document.baseURI)
    if (base.protocol !== 'http:' && base.protocol !== 'https:') return fallback
    if (!base.pathname.endsWith('/')) base.pathname += '/'
    base.search = ''
    base.hash = ''
    return new URL(`dify-studio/${endpoint}`, base).pathname
  } catch {
    return fallback
  }
}

async function callStudio<T>(endpoint: string, args: Record<string, unknown> = {}, timeoutMs = 120_000): Promise<T> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    let response: Response
    try {
      response = await fetch(studioPath(endpoint), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ args }),
        signal: controller.signal,
        credentials: 'same-origin',
      })
    } catch (error) {
      if (controller.signal.aborted) throw new StudioApiError('请求超时', 'TIMEOUT')
      throw new StudioApiError(`无法连接插件后端：${error instanceof Error ? error.message : String(error)}`, 'CONNECTION')
    }
    let payload: unknown
    try {
      payload = await response.json()
    } catch {
      throw new StudioApiError(`HTTP ${response.status}`, 'PARSE')
    }
    const record = payload !== null && typeof payload === 'object' ? (payload as Record<string, unknown>) : {}
    if (!response.ok || record.ok === false) {
      const error = record.error !== null && typeof record.error === 'object' ? (record.error as Record<string, unknown>) : {}
      const message = typeof error.message === 'string' ? error.message : `HTTP ${response.status}`
      const code = typeof error.code === 'string' ? error.code : undefined
      throw new StudioApiError(message, code)
    }
    if (!('value' in record)) throw new StudioApiError('响应缺少 value', 'PARSE')
    return record.value as T
  } finally {
    clearTimeout(timer)
  }
}

function makeNode(kind: StudioNodeKind, position: { x: number; y: number }, labels: { start: string; llm: string; end: string; input: string }): Node {
  const id = `node_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`
  let data: StudioNodeData
  if (kind === 'start') data = { kind, title: labels.start, input: labels.input }
  else if (kind === 'llm') data = { kind, title: labels.llm, systemPrompt: '', prompt: '{{input}}' }
  else data = { kind, title: labels.end }
  return { id, type: kind, position, data } as unknown as Node
}

function nodePreview(data: StudioNodeData): string {
  if (data.kind === 'start') return data.input?.trim() || '—'
  if (data.kind === 'end') return '—'
  const model = data.provider && data.model ? `${data.provider} / ${data.model}` : ''
  const prompt = data.prompt?.trim() || '{{input}}'
  return model ? `${model}\n${prompt}` : prompt
}

function StudioNodeView({ data, selected }: NodeProps) {
  const d = data as unknown as StudioNodeData
  const accent = d.kind === 'start'
    ? 'var(--dsw-alias-state-success-primary, #3aa675)'
    : d.kind === 'llm'
      ? 'var(--dsw-alias-button-info-fill, #4d7cff)'
      : 'var(--dsw-alias-state-idle-primary, #8b93a7)'
  const tag = d.kind === 'start' ? 'START' : d.kind === 'llm' ? 'LLM' : 'END'
  const preview = nodePreview(d)
  return (
    <div
      className={`dify-node dify-node-${d.kind}${selected ? ' is-selected' : ''}`}
      style={{ ['--node-accent' as string]: accent } as React.CSSProperties}
    >
      {d.kind !== 'start' && <Handle type="target" position={Position.Left} id="in" className="dify-handle" />}
      <div className="dify-node-head">
        <span className="dify-node-badge">{tag}</span>
        <span className="dify-node-title">{d.title}</span>
      </div>
      <div className="dify-node-body">{preview}</div>
      {d.kind !== 'end' && <Handle type="source" position={Position.Right} id="out" className="dify-handle" />}
    </div>
  )
}

const nodeTypes = { start: StudioNodeView, llm: StudioNodeView, end: StudioNodeView }

function useLocaleTick(locale: { subscribe?: (listener: () => void) => () => void } | undefined): number {
  const [tick, setTick] = useState(0)
  useEffect(() => {
    if (!locale || typeof locale.subscribe !== 'function') return
    return locale.subscribe(() => setTick((value) => value + 1))
  }, [locale])
  return tick
}

interface StudioPageProps {
  locale: {
    bind(ns: string): (key: string) => unknown
    subscribe?: (listener: () => void) => () => void
  }
}

function StudioPage({ locale }: StudioPageProps) {
  const tick = useLocaleTick(locale)
  const t = useCallback((key: keyof typeof zh): string => {
    try {
      const value = locale.bind(NS)(key)
      if (typeof value === 'string') return value
    } catch {
      // fall through to the built-in dictionary
    }
    return key in zh ? zh[key] : key
  }, [locale, tick])

  const [name, setName] = useState('')
  const [nodes, setNodes, onNodesChange] = useNodesState<any>([])
  const [edges, setEdges, onEdgesChange] = useEdgesState<any>([])
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [hydrated, setHydrated] = useState(false)
  const [busy, setBusy] = useState<'load' | 'save' | 'run' | null>(null)
  const [dirty, setDirty] = useState(false)
  const [savedAt, setSavedAt] = useState<string | null>(null)
  const [model, setModel] = useState<ModelSelection | null>(null)
  const [warning, setWarning] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [runResult, setRunResult] = useState<StudioRunResult | null>(null)
  const [status, setStatus] = useState('')
  const { fitView, screenToFlowPosition } = useReactFlow()

  const applyWorkflow = useCallback((workflow: StudioWorkflow) => {
    setName(workflow.app?.name || '新工作流')
    const nextNodes = (workflow.workflow?.graph?.nodes ?? []).map((node) => ({
      id: node.id,
      type: node.type,
      position: node.position,
      data: { ...node.data },
    }))
    const nextEdges = (workflow.workflow?.graph?.edges ?? []).map((edge) => ({
      id: edge.id,
      source: edge.source,
      target: edge.target,
      sourceHandle: edge.sourceHandle ?? 'out',
      targetHandle: edge.targetHandle ?? 'in',
    }))
    setNodes(nextNodes)
    setEdges(nextEdges)
    setSelectedId(null)
    setRunResult(null)
    setError(null)
    window.setTimeout(() => {
      try { fitView({ padding: 0.25, duration: 200 }) } catch { /* node not mounted yet */ }
    }, 80)
  }, [fitView, setEdges, setNodes])

  useEffect(() => {
    let alive = true
    setBusy('load')
    setStatus(t('status.loading'))
    callStudio<BootstrapPayload>('bootstrap', {}, 60_000)
      .then((payload) => {
        if (!alive) return
        applyWorkflow(payload.workflow)
        setSavedAt(payload.savedAt)
        setModel(payload.model)
        setWarning(payload.warning ?? null)
        setDirty(false)
        setHydrated(true)
        setStatus('')
      })
      .catch((reason: unknown) => {
        if (!alive) return
        // Keep the editor usable even when the host route is unavailable.
        applyWorkflow(defaultWorkflow())
        setHydrated(true)
        setError(reason instanceof Error ? reason.message : String(reason))
        setStatus('')
      })
      .finally(() => {
        if (alive) setBusy(null)
      })
    return () => { alive = false }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const markDirty = useCallback(() => setDirty(true), [])

  const handleNodesChange = useCallback((changes: any[]) => {
    onNodesChange(changes)
    if (changes.some((change) => change?.type === 'position' || change?.type === 'add' || change?.type === 'remove' || change?.type === 'replace')) {
      markDirty()
    }
  }, [markDirty, onNodesChange])

  const handleEdgesChange = useCallback((changes: any[]) => {
    onEdgesChange(changes)
    if (changes.some((change) => change?.type === 'add' || change?.type === 'remove' || change?.type === 'replace')) {
      markDirty()
    }
  }, [markDirty, onEdgesChange])

  const onConnect = useCallback((connection: Connection) => {
    setEdges((eds) => addEdge({
      ...connection,
      id: `edge_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
      sourceHandle: connection.sourceHandle ?? 'out',
      targetHandle: connection.targetHandle ?? 'in',
    }, eds))
    markDirty()
  }, [markDirty, setEdges])

  const onDrop = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    const kind = event.dataTransfer.getData(MIME_NODE) as StudioNodeKind
    if (!STUDIO_NODE_KINDS.includes(kind)) return
    const position = screenToFlowPosition({ x: event.clientX, y: event.clientY })
    const node = makeNode(kind, { x: position.x - 100, y: position.y - 36 }, {
      start: t('palette.start'), llm: t('palette.llm'), end: t('palette.end'), input: t('run.defaultInput'),
    })
    setNodes((nds) => [...nds, node])
    setSelectedId(node.id)
    markDirty()
  }, [markDirty, screenToFlowPosition, setNodes, t])

  const onDragOver = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
  }, [])

  const selectedNode = useMemo(
    () => (selectedId === null ? null : nodes.find((node) => node.id === selectedId) ?? null),
    [nodes, selectedId],
  )
  const selectedData = selectedNode ? (selectedNode.data as unknown as StudioNodeData) : null

  const updateSelectedData = useCallback((patch: Partial<StudioNodeData>) => {
    if (selectedId === null) return
    setNodes((nds) => nds.map((node) => node.id === selectedId ? { ...node, data: { ...node.data, ...patch } } : node))
    markDirty()
  }, [markDirty, selectedId, setNodes])

  const deleteSelected = useCallback(() => {
    if (selectedId === null) return
    setNodes((nds) => nds.filter((node) => node.id !== selectedId))
    setEdges((eds) => eds.filter((edge) => edge.source !== selectedId && edge.target !== selectedId))
    setSelectedId(null)
    markDirty()
  }, [markDirty, selectedId, setEdges, setNodes])

  const toWorkflow = useCallback((): StudioWorkflow => ({
    version: '0.1.0',
    kind: 'app',
    app: { mode: 'workflow', name: name.trim() || '新工作流' },
    workflow: {
      graph: {
        nodes: nodes.map((node) => ({
          id: String(node.id),
          type: (node.data as unknown as StudioNodeData).kind,
          position: { x: node.position?.x ?? 0, y: node.position?.y ?? 0 },
          data: { ...(node.data as unknown as StudioNodeData) },
        })),
        edges: edges.map((edge) => ({
          id: String(edge.id),
          source: String(edge.source),
          target: String(edge.target),
          sourceHandle: typeof edge.sourceHandle === 'string' ? edge.sourceHandle : null,
          targetHandle: typeof edge.targetHandle === 'string' ? edge.targetHandle : null,
        })),
      },
    },
  }), [edges, name, nodes])

  const errorText = useCallback((reason: unknown): string => {
    if (reason instanceof StudioApiError) {
      return reason.code ? `${reason.message}（${reason.code}）` : reason.message
    }
    return reason instanceof Error ? reason.message : String(reason)
  }, [])

  const handleSave = useCallback(async () => {
    if (busy !== null) return
    setBusy('save')
    setError(null)
    try {
      const saved = await callStudio<{ savedAt: string }>('save', { workflow: toWorkflow() }, 60_000)
      setSavedAt(saved.savedAt)
      setDirty(false)
      setStatus(t('status.saved'))
    } catch (reason) {
      setError(errorText(reason))
    } finally {
      setBusy(null)
    }
  }, [busy, errorText, t, toWorkflow])

  const handleReload = useCallback(async () => {
    if (busy !== null) return
    if (dirty && !window.confirm(t('run.confirmReload'))) return
    setBusy('load')
    setError(null)
    setStatus(t('status.loading'))
    try {
      const payload = await callStudio<BootstrapPayload>('bootstrap', {}, 60_000)
      applyWorkflow(payload.workflow)
      setSavedAt(payload.savedAt)
      setModel(payload.model)
      setWarning(payload.warning ?? null)
      setDirty(false)
      setStatus('')
    } catch (reason) {
      setError(errorText(reason))
      setStatus('')
    } finally {
      setBusy(null)
    }
  }, [applyWorkflow, busy, dirty, errorText, t])

  const handleRun = useCallback(async () => {
    if (busy !== null) return
    setBusy('run')
    setError(null)
    setRunResult(null)
    setStatus(t('status.running'))
    try {
      const workflow = toWorkflow()
      const startNode = workflow.workflow.graph.nodes.find((node) => node.type === 'start')
      const result = await callStudio<StudioRunResult>('run', {
        workflow,
        input: startNode?.data.input ?? '',
      }, 600_000)
      setRunResult(result)
      setStatus(t('status.done'))
    } catch (reason) {
      setError(errorText(reason))
      setStatus('')
    } finally {
      setBusy(null)
    }
  }, [busy, errorText, t, toWorkflow])

  const savedLabel = savedAt
    ? `${t('toolbar.saved')} ${((): string => {
      try { return new Date(savedAt).toLocaleTimeString() } catch { return '' }
    })()}`
    : ''

  const palette = [
    { kind: 'start' as const, label: t('palette.start'), desc: t('palette.startDesc'), glyph: '▶' },
    { kind: 'llm' as const, label: t('palette.llm'), desc: t('palette.llmDesc'), glyph: 'AI' },
    { kind: 'end' as const, label: t('palette.end'), desc: t('palette.endDesc'), glyph: '■' },
  ]

  return (
    <div className="dify-studio">
      <header className="dify-toolbar">
        <div className="dify-brand">
          <span className="dify-brand-mark" aria-hidden="true">D</span>
          <span>{t('brand')}</span>
          <span className="dify-brand-sub">{t('brandSub')}</span>
        </div>
        <input
          className="dify-name"
          value={name}
          onChange={(event) => { setName(event.target.value); markDirty() }}
          placeholder={t('toolbar.untitled')}
          aria-label={t('toolbar.untitled')}
          spellCheck={false}
        />
        <span className="dify-toolbar-spacer" />
        <span className="dify-status" title={savedLabel || undefined}>
          {busy === 'load' ? t('toolbar.loading') : dirty ? t('toolbar.dirty') : savedLabel || t('toolbar.default')}
        </span>
        <button className="dify-btn" type="button" onClick={handleReload} disabled={busy !== null}>
          {t('toolbar.reload')}
        </button>
        <button className="dify-btn" type="button" onClick={handleSave} disabled={busy !== null || !hydrated}>
          {t('toolbar.save')}
        </button>
        <button className="dify-btn is-primary" type="button" onClick={handleRun} disabled={busy !== null || !hydrated}>
          {busy === 'run' ? t('toolbar.runRunning') : t('toolbar.run')}
        </button>
      </header>

      {warning && <div className="dify-banner is-warning" role="status">{warning}</div>}

      <div className="dify-main">
        <aside className="dify-palette" aria-label={t('palette.title')}>
          <div className="dify-section-title">{t('palette.title')}</div>
          {palette.map((item) => (
            <div
              key={item.kind}
              className={`dify-palette-item dify-palette-${item.kind}`}
              draggable
              onDragStart={(event) => {
                event.dataTransfer.setData(MIME_NODE, item.kind)
                event.dataTransfer.effectAllowed = 'move'
              }}
              title={item.desc}
            >
              <span className="dify-palette-glyph" aria-hidden="true">{item.glyph}</span>
              <span className="dify-palette-text">
                <strong>{item.label}</strong>
                <small>{item.desc}</small>
              </span>
            </div>
          ))}
          <p className="dify-palette-hint">{t('palette.hint')}</p>
        </aside>

        <div
          className="dify-canvas"
          onDragOver={onDragOver}
          onDrop={onDrop}
          data-testid="dify-studio-canvas"
        >
          <ReactFlow
            nodes={nodes}
            edges={edges}
            nodeTypes={nodeTypes}
            onNodesChange={handleNodesChange}
            onEdgesChange={handleEdgesChange}
            onConnect={onConnect}
            onNodeClick={(_, node) => setSelectedId(node.id)}
            onPaneClick={() => setSelectedId(null)}
            onNodesDelete={(deleted) => {
              if (selectedId && deleted.some((node) => node.id === selectedId)) setSelectedId(null)
            }}
            fitView
            fitViewOptions={{ padding: 0.25 }}
            minZoom={0.3}
            maxZoom={1.8}
            deleteKeyCode={['Backspace', 'Delete']}
            defaultEdgeOptions={{ type: 'default' }}
            colorMode="system"
          >
            <Background color="var(--dsw-alias-border-l2)" gap={18} size={1} />
            <Controls showInteractive={false} />
            <MiniMap pannable zoomable nodeColor="var(--dsw-alias-button-info-fill)" maskColor="rgba(0,0,0,0.08)" />
          </ReactFlow>
        </div>

        <aside className="dify-inspector" aria-label={t('inspector.title')}>
          <div className="dify-section-title">{t('inspector.title')}</div>
          {selectedNode && selectedData ? (
            <>
              <div className="dify-inspector-head">
                <span className={`dify-kind-pill dify-kind-${selectedData.kind}`}>{selectedData.kind.toUpperCase()}</span>
                <button className="dify-link-danger" type="button" onClick={deleteSelected}>{t('inspector.delete')}</button>
              </div>
              <label className="dify-field">
                <span>{t('inspector.titleField')}</span>
                <input
                  value={selectedData.title}
                  onChange={(event) => updateSelectedData({ title: event.target.value })}
                  maxLength={200}
                />
              </label>
              {selectedData.kind === 'start' && (
                <label className="dify-field">
                  <span>{t('inspector.input')}</span>
                  <textarea
                    value={selectedData.input ?? ''}
                    onChange={(event) => updateSelectedData({ input: event.target.value })}
                    rows={5}
                    placeholder={t('run.defaultInput')}
                  />
                </label>
              )}
              {selectedData.kind === 'llm' && (
                <>
                  <label className="dify-field">
                    <span>{t('inspector.systemPrompt')}</span>
                    <textarea
                      value={selectedData.systemPrompt ?? ''}
                      onChange={(event) => updateSelectedData({ systemPrompt: event.target.value })}
                      rows={4}
                      placeholder="You are a helpful assistant."
                    />
                  </label>
                  <label className="dify-field">
                    <span>{t('inspector.prompt')}</span>
                    <textarea
                      value={selectedData.prompt ?? ''}
                      onChange={(event) => updateSelectedData({ prompt: event.target.value })}
                      rows={7}
                      placeholder="{{input}}"
                    />
                    <small>{t('inspector.promptHint')}</small>
                  </label>
                  <div className="dify-model-note">
                    <span>{t('inspector.model')}</span>
                    <strong>
                      {selectedData.provider && selectedData.model
                        ? `${selectedData.provider} / ${selectedData.model}`
                        : model
                          ? `${model.provider} / ${model.model}${model.reasoningEffort ? ` · ${model.reasoningEffort}` : ''}`
                          : t('inspector.modelNone')}
                    </strong>
                    {!selectedData.provider && model && <small>{t('inspector.modelDefault')}</small>}
                  </div>
                </>
              )}
              {selectedData.kind === 'end' && <p className="dify-inspector-hint">{t('inspector.endHint')}</p>}
            </>
          ) : (
            <p className="dify-inspector-empty">{t('inspector.empty')}</p>
          )}
        </aside>
      </div>

      <footer className="dify-run">
        <div className="dify-run-head">
          <span>{t('run.title')}</span>
          <span className="dify-run-head-actions">
            {status && <span className="dify-run-status">{status}</span>}
            {runResult && (
              <button className="dify-btn is-ghost" type="button" onClick={() => { setRunResult(null); setStatus('') }}>
                {t('run.clear')}
              </button>
            )}
          </span>
        </div>
        <div className="dify-run-scroll">
          {error && <div className="dify-banner is-error" role="alert">{error}</div>}
          {runResult ? (
            <>
              <div className="dify-run-output-label">{t('run.output')}</div>
              <div className="dify-run-output">{runResult.output || t('run.empty')}</div>
              <div className="dify-steps">
                {runResult.steps.map((step, index) => (
                  <details key={`${step.nodeId}-${index}`} className="dify-step">
                    <summary>
                      <span className={`dify-step-dot dify-step-${step.nodeType}`} />
                      <span>{step.title}</span>
                      <span className="dify-step-meta">
                        {step.provider && step.model ? `${step.provider}/${step.model} · ` : ''}
                        {step.ms} ms
                      </span>
                    </summary>
                    <div className="dify-step-body">
                      <div><span>input</span><pre>{step.input || '—'}</pre></div>
                      <div><span>output</span><pre>{step.output || '—'}</pre></div>
                    </div>
                  </details>
                ))}
              </div>
              {runResult.usage && (
                <div className="dify-usage">
                  tokens: {runResult.usage.inputTokens ?? 0} in / {runResult.usage.outputTokens ?? 0} out
                </div>
              )}
            </>
          ) : (
            <div className="dify-run-empty">{error ? '' : status || t('run.hint')}</div>
          )}
        </div>
      </footer>
    </div>
  )
}

function StudioIcon() {
  return (
    <svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <rect x="2.2" y="7.2" width="5.6" height="5.6" rx="1.6" />
      <rect x="12.2" y="2.6" width="5.6" height="5.6" rx="1.6" />
      <rect x="12.2" y="11.8" width="5.6" height="5.6" rx="1.6" />
      <path d="M7.8 10h1.6c1.1 0 1.6-.5 1.6-1.6V5.4h1.2M9.4 10h1.6c1.1 0 1.6.5 1.6 1.6v2.9h-0.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export const inject = ['slots', 'locale']

/**
 * DSH Client half: registers a full-width main panel and a sidebar entry.
 * Styles are registered as an effect and removed on disposal; the module
 * factory itself stays free of side effects.
 */
export function apply(ctx: any): void {
  const locale = ctx.locale
  ctx.effect(() => locale.register(NS, { zh, en }), 'dify-studio: locale dictionaries')
  ctx.effect(() => {
    const style = document.createElement('style')
    style.dataset.plugin = 'dsh-dify-studio'
    style.textContent = `${flowCss}\n${studioCss}`
    document.head.appendChild(style)
    return () => { style.remove() }
  }, 'dify-studio: styles')

  const t = locale.bind(NS)
  const StudioPanel = () => (
    <ReactFlowProvider>
      <StudioPage locale={locale} />
    </ReactFlowProvider>
  )
  ctx.slots.inject('main', () => ctx.slots.register({
    name: 'main',
    key: PANEL_ID,
    locale: NS,
  }, StudioPanel))
  ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
    name: 'sidebar.panellist',
    id: PANEL_ID,
    order: 20,
    locale: NS,
    label: () => t('panel'),
  }, StudioIcon))
}

export { StudioPage, StudioIcon, StudioNodeView, nodeTypes, PANEL_ID }
