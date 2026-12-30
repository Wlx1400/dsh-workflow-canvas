// Tool node smoke test: the DSH Agent bridge, prompt hints, output fields,
// errors/fallbacks, host tool catalog and save/load normalization. Driven
// through the built plugin against a fake DSH context (no live DSH required).
import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Readable } from 'node:stream'
import { fileURLToPath, pathToFileURL } from 'node:url'

const pluginPath = fileURLToPath(new URL('../lib/index.js', import.meta.url))
const { apply } = await import(pathToFileURL(pluginPath).href)

const dataDir = await mkdtemp(join(tmpdir(), 'workflow-canvas-tool-'))
const cwdRoot = await mkdtemp(join(tmpdir(), 'workflow-canvas-tool-cwd-'))

const hostTools = [
  { name: 'pwsh', description: 'Run a shell command' },
  { name: 'read', description: 'Read a file' },
  { name: 'workflow_canvas_run', description: 'Run a saved workflow' },
]
const registeredTools = []

// ---------------------------------------------------------------------------
// Fake DSH Agent services. The create/setup/followup/whenIdle contract mirrors
// DSH 0.4.0-rc.1. Successful turns emit two steps and one tool/call event.
// ---------------------------------------------------------------------------
const agentState = {
  mode: 'success',
  createCalls: 0,
  createdOptions: null,
  followups: [],
  sections: [],
  cancelled: [],
  mountCalls: [],
  disposed: 0,
}
let sessionCounter = 0

function resetAgent(mode = 'success') {
  agentState.mode = mode
  agentState.createCalls = 0
  agentState.createdOptions = null
  agentState.followups = []
  agentState.sections = []
  agentState.cancelled = []
  agentState.mountCalls = []
  agentState.disposed = 0
  sessionCounter = 0
}

const agents = {
  async create(options) {
    agentState.createCalls += 1
    agentState.createdOptions = options
    if (agentState.mode === 'fail-create') throw new Error('no agent factory registered')
    sessionCounter += 1
    const id = `session-tool-${sessionCounter}`
    const events = []
    let seq = 0
    let idleResolver
    const idlePromise = new Promise((resolve) => { idleResolver = resolve })
    const append = (type, data) => {
      events.push({ type, seq: seq++, time: Date.now(), data })
      if (type === 'turn/end') idleResolver()
    }
    const agentCtx = {
      get(name) {
        if (name === 'systemPrompt') {
          return {
            section: (section) => {
              agentState.sections.push(section)
              return () => {}
            },
          }
        }
        return undefined
      },
    }
    const agent = {
      id,
      session: {
        id,
        get seq() { return seq },
        readEvents: async (from = 0, to) => events.slice(from, to ?? events.length),
      },
      ctx: agentCtx,
      followup(message) {
        agentState.followups.push(message)
        append('user/message', message)
        append('turn/start', { turn: 1 })
        if (agentState.mode === 'success') {
          queueMicrotask(() => {
            append('step/start', { turn: 1, step: 1 })
            append('assistant/message', {
              turn: 1,
              step: 1,
              message: { role: 'assistant', content: [{ type: 'text', text: '先检查目录。' }] },
              usage: { inputTokens: 20, outputTokens: 10, totalTokens: 30 },
            })
            append('tool/call', { turn: 1, step: 1, callId: 'call-1', name: 'pwsh', arguments: '{}' })
            append('step/start', { turn: 1, step: 2 })
            append('assistant/message', {
              turn: 1,
              step: 2,
              message: { role: 'assistant', content: [{ type: 'text', text: '工具结果：目录已检查。' }] },
              usage: { inputTokens: 10, outputTokens: 5, totalTokens: 15 },
            })
            append('turn/end', { turn: 1, reason: { kind: 'completed' } })
          })
        }
      },
      cancel(cause) {
        agentState.cancelled.push(cause)
        append('turn/end', { turn: 1, reason: { kind: 'aborted', reason: { kind: 'hook' } } })
      },
      whenIdle: () => idlePromise,
    }
    await options.setup?.(agentCtx, agent)
    return { agent, dispose: async () => { agentState.disposed += 1 } }
  },
}

const agentPresets = {
  resolve: async (id) => ({ id: id ?? 'standard' }),
  mount: async (_ctx, id) => {
    agentState.mountCalls.push(id)
    return { id }
  },
}

const toolsService = {
  register(tool) {
    registeredTools.push(tool)
    return () => {}
  },
  getAll: () => hostTools,
}

const fakeCtx = {
  get(name) {
    if (name === 'webServer') return { register: (r) => { route = r; return () => { route = null } } }
    if (name === 'tools') return toolsService
    if (name === 'agents') return agents
    if (name === 'agentPresets') return agentPresets
    if (name === 'agentDefaultModel') {
      return { currentSelection: () => ({ provider: 'default-p', model: 'default-m', reasoningEffort: 'high' }) }
    }
    return undefined
  },
  effect(fn) {
    const disposer = fn()
    if (typeof disposer === 'function') disposers.push(disposer)
    return () => {}
  },
  logger: { warn() {} },
}

const disposers = []
let route = null
apply(fakeCtx, { dataDir, requestTimeoutMs: 5000 })
assert.ok(route, 'route registered')
assert.equal(registeredTools.length, 1, 'workflow_canvas_run registered through ctx.tools')
assert.equal(registeredTools[0].name, 'workflow_canvas_run')

async function call(endpoint, args = {}) {
  const body = Buffer.from(JSON.stringify({ args }))
  const req = Readable.from([body])
  req.method = 'POST'
  req.url = `/workflow-canvas/${endpoint}`
  req.headers = { 'content-type': 'application/json', 'sec-fetch-site': 'same-origin' }
  const res = {
    status: 0,
    payload: undefined,
    chunks: [],
    writeHead(status) { this.status = status },
    write(text) { this.chunks.push(String(text)); return true },
    end(text) {
      if (text !== undefined) this.payload = JSON.parse(text)
    },
  }
  await route.handler(req, res)
  return res
}

function wf(name, nodes, edges) {
  return {
    version: '0.2.0',
    kind: 'app',
    app: { mode: 'workflow', name },
    workflow: { graph: { nodes, edges } },
  }
}
function node(id, type, title, extra = {}) {
  return { id, type, position: { x: 0, y: 0 }, data: { kind: type, title, ...extra } }
}
function edge(source, target, sourceHandle = 'out') {
  return { id: `e-${source}-${target}-${sourceHandle}`, source, target, sourceHandle, targetHandle: 'in' }
}
function toolWf(name, input, toolData = {}) {
  return wf(name, [
    node('start_1', 'start', '开始', { input }),
    node('tool_1', 'tool', '工具', toolData),
    node('end_1', 'end', '输出'),
  ], [edge('start_1', 'tool_1'), edge('tool_1', 'end_1')])
}
function toolStep(res) {
  return res.payload.value.steps.find((item) => item.nodeType === 'tool')
}

// 1. Bootstrap exposes the host tool catalog read-only (names + descriptions).
let res = await call('bootstrap')
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.deepEqual(res.payload.value.tools, hostTools)
assert.ok(res.payload.value.workflow.workflow.graph.nodes.some((item) => item.type === 'tool') === false)

// 2. Happy path: template resolution (input, workflow variable, node field),
//    system prompt, preset, cwd, model override, usage, fields and end outputs.
resetAgent('success')
const cwd = join(cwdRoot, 'workspace')
const successWorkflow = wf('tool-success', [
  node('start_1', 'start', '开始', { input: '整理当前目录' }),
  node('var_1', 'variable-assigner', '变量', {
    assignments: [{ name: 'topic', value: '工具桥接' }],
  }),
  node('tool_1', 'tool', '列出文件', {
    prompt: '请处理：{{input}}；主题={{#vars.topic#}}；起点={{#nodes.start_1.input#}}',
    systemPrompt: '只输出结论 {{#vars.topic#}}',
    presetId: 'tool-preset',
    cwd,
    timeoutMs: 10_000,
    maxSteps: 3,
    allowedTools: ['pwsh', ' read ', 'pwsh', ''],
    provider: 'ov-p',
    model: 'ov-m',
    reasoningEffort: 'low',
  }),
  node('end_1', 'end', '输出', {
    outputs: [
      { name: 'session', value: '{{#nodes.tool_1.sessionId#}}', type: 'string' },
      { name: 'tools', value: '{{#nodes.tool_1.toolCalls#}}', type: 'string' },
      { name: 'reason', value: '{{#nodes.tool_1.turnEndReason#}}', type: 'string' },
    ],
  }),
], [
  edge('start_1', 'var_1'),
  edge('var_1', 'tool_1'),
  edge('tool_1', 'end_1'),
])
res = await call('run', { workflow: successWorkflow })
assert.equal(res.status, 200, JSON.stringify(res.payload))
let run = res.payload.value
assert.equal(
  run.output,
  JSON.stringify({ session: 'session-tool-1', tools: '1', reason: 'completed' }),
)
let step = toolStep(res)
assert.equal(step.nodeType, 'tool')
assert.equal(step.title, '列出文件')
assert.equal(step.output, '工具结果：目录已检查。')
assert.equal(step.provider, 'ov-p')
assert.equal(step.model, 'ov-m')
assert.equal(step.fields.sessionId, 'session-tool-1')
assert.equal(step.fields.provider, 'ov-p')
assert.equal(step.fields.model, 'ov-m')
assert.equal(step.fields.steps, '2')
assert.equal(step.fields.toolCalls, '1')
assert.equal(step.fields.turnEndReason, 'completed')
assert.equal(step.fields.preset, 'tool-preset')
assert.equal(step.fields.inputTokens, '30')
assert.equal(step.fields.outputTokens, '15')
assert.equal(step.fields.totalTokens, '45')
assert.deepEqual(run.outputs, {
  session: 'session-tool-1',
  tools: '1',
  reason: 'completed',
})
assert.deepEqual(run.usage, { inputTokens: 30, outputTokens: 15, totalTokens: 45 })
assert.equal(agentState.createCalls, 1)
assert.equal(agentState.disposed, 1)
assert.equal(agentState.createdOptions.meta.agentPreset, 'tool-preset')
assert.equal(agentState.createdOptions.meta.cwd, cwd)
assert.equal(agentState.createdOptions.agentOptions.provider, 'ov-p')
assert.equal(agentState.createdOptions.agentOptions.model, 'ov-m')
assert.equal(agentState.createdOptions.agentOptions.reasoningEffort, 'low')
assert.deepEqual(agentState.mountCalls, ['tool-preset'])
assert.equal(agentState.sections.length, 1)
assert.equal(agentState.sections[0].name, 'workflow-canvas-agent-node')
assert.equal(agentState.sections[0].text, '只输出结论 工具桥接')
assert.equal(agentState.sections[0].interpolate, false)
assert.equal(agentState.followups.length, 1)
const taskText = agentState.followups[0].content[0].text
assert.ok(taskText.startsWith('请处理：整理当前目录；主题=工具桥接；起点=整理当前目录'))
assert.ok(taskText.includes('[DSH 工具提示]'))
assert.ok(taskText.includes('pwsh、read'))
assert.ok(taskText.includes('不构成强制限制'))
assert.ok(!taskText.includes('pwsh、 read'))
assert.match(agentState.followups[0].id, /^[0-9a-f-]{36}$/)

// 3. Blank/missing prompt falls back to {{input}}, with no tool hints appended.
resetAgent('success')
res = await call('run', {
  workflow: wf('tool-input-fallback', [
    node('start_1', 'start', '开始', { input: '回退任务' }),
    node('tool_1', 'tool', '工具', { prompt: '  ', allowedTools: [] }),
    node('end_1', 'end', '输出'),
  ], [edge('start_1', 'tool_1'), edge('tool_1', 'end_1')]),
})
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.output, '工具结果：目录已检查。')
assert.equal(agentState.followups[0].content[0].text, '回退任务')
assert.ok(!agentState.followups[0].content[0].text.includes('[DSH 工具提示]'))
assert.equal(agentState.disposed, 1)

// 4. An empty task fails before any Agent/session is created, even if tool
//    hints are configured (hints must never turn into a standalone task).
resetAgent('success')
res = await call('run', {
  workflow: toolWf('tool-empty-task', '', { prompt: '{{input}}', allowedTools: ['pwsh'] }),
})
assert.equal(res.status, 400, JSON.stringify(res.payload))
assert.equal(res.payload.error.code, 'AGENT_NODE_TASK_EMPTY')
assert.equal(agentState.createCalls, 0)
assert.equal(agentState.followups.length, 0)

// 5. Missing template references fail before the Agent is created.
resetAgent('success')
res = await call('run', {
  workflow: toolWf('tool-bad-ref', 'x', { prompt: '{{#nodes.nope.text#}}' }),
})
assert.equal(res.status, 400, JSON.stringify(res.payload))
assert.equal(res.payload.error.code, 'VARIABLE_NOT_FOUND')
assert.equal(agentState.createCalls, 0)

// 6. Error handling: transient Agent/creation failures retry, then take the
//    default-value fallback and expose error_type/error_message downstream.
resetAgent('fail-create')
res = await call('run', {
  workflow: toolWf('tool-default', 'go', {
    retryConfig: { enabled: true, maxRetries: 1, retryIntervalMs: 1 },
    errorStrategy: 'default-value',
    defaultValues: [{ key: 'text', type: 'string', value: 'FALLBACK' }],
  }),
})
assert.equal(res.status, 200, JSON.stringify(res.payload))
step = toolStep(res)
assert.equal(step.fallback, 'default-value')
assert.equal(step.retries, 1)
assert.equal(step.output, 'FALLBACK')
assert.equal(step.fields.error_type, 'AGENT_FACTORY_UNAVAILABLE')
assert.match(step.fields.error_message, /Agent 工厂/)
assert.equal(res.payload.value.output, 'FALLBACK')
assert.equal(agentState.createCalls, 2, 'initial attempt + one retry')

// 7. Fail-branch routes only on failure and carries the error fields.
resetAgent('fail-create')
res = await call('run', {
  workflow: wf('tool-fail-branch', [
    node('start_1', 'start', '开始', { input: 'go' }),
    node('tool_1', 'tool', '工具', { errorStrategy: 'fail-branch' }),
    node('tpl_fail', 'template-transform', '异常处理', {
      template: '失败={{#nodes.tool_1.error_type#}}',
    }),
    node('end_ok', 'end', '正常结束'),
    node('end_fail', 'end', '异常结束'),
  ], [
    edge('start_1', 'tool_1'),
    edge('tool_1', 'end_ok'),
    edge('tool_1', 'tpl_fail', 'fail-branch'),
    edge('tpl_fail', 'end_fail'),
  ]),
})
assert.equal(res.status, 200, JSON.stringify(res.payload))
run = res.payload.value
assert.deepEqual(run.steps.map((item) => item.nodeId), ['start_1', 'tool_1', 'tpl_fail', 'end_fail'])
step = toolStep(res)
assert.equal(step.fallback, 'fail-branch')
assert.equal(step.fields.error_type, 'AGENT_FACTORY_UNAVAILABLE')
assert.equal(run.output, '失败=AGENT_FACTORY_UNAVAILABLE')
assert.equal(agentState.createCalls, 1, 'no retry configured')

// 8. Normalization, defaults, error-handling preservation and persistence.
res = await call('save', {
  workflow: wf('tool-configured', [
    node('start_1', 'start', '开始', { input: 'x' }),
    node('tool_1', 'tool', '工具', {
      prompt: 'P {{input}}',
      systemPrompt: 'S',
      presetId: 'preset-x',
      cwd: 'F:\\work',
      timeoutMs: 45_000,
      maxSteps: 7,
      allowedTools: [' pwsh ', 'read', 'pwsh', '', 123, 'read'],
      provider: 'p',
      model: 'm',
      reasoningEffort: 'low',
      retryConfig: { enabled: true, maxRetries: 2, retryIntervalMs: 100 },
      errorStrategy: 'default-value',
      defaultValues: [{ key: 'text', type: 'string', value: 'D' }],
    }),
    node('end_1', 'end', '输出'),
  ], [edge('start_1', 'tool_1'), edge('tool_1', 'end_1')]),
})
assert.equal(res.status, 200, JSON.stringify(res.payload))
res = await call('bootstrap')
let saved = res.payload.value.workflow.workflow.graph.nodes.find((item) => item.type === 'tool').data
assert.equal(saved.kind, 'tool')
assert.equal(saved.prompt, 'P {{input}}')
assert.equal(saved.systemPrompt, 'S')
assert.equal(saved.presetId, 'preset-x')
assert.equal(saved.cwd, 'F:\\work')
assert.equal(saved.timeoutMs, 45_000)
assert.equal(saved.maxSteps, 7)
assert.deepEqual(saved.allowedTools, ['pwsh', 'read'])
assert.equal(saved.provider, 'p')
assert.equal(saved.model, 'm')
assert.equal(saved.reasoningEffort, 'low')
assert.equal(saved.retryConfig.enabled, true)
assert.equal(saved.retryConfig.maxRetries, 2)
assert.equal(saved.errorStrategy, 'default-value')
assert.deepEqual(saved.defaultValues, [{ key: 'text', type: 'string', value: 'D' }])

// Out-of-range values and non-array hints are dropped; missing prompt stays
// absent and falls back to {{input}} at run time.
res = await call('save', {
  workflow: toolWf('tool-invalid-fields', 'x', {
    timeoutMs: 500,
    maxSteps: 0,
    allowedTools: 'pwsh',
  }),
})
assert.equal(res.status, 200, JSON.stringify(res.payload))
res = await call('bootstrap')
saved = res.payload.value.workflow.workflow.graph.nodes.find((item) => item.type === 'tool').data
assert.equal(saved.kind, 'tool')
assert.equal(saved.timeoutMs, undefined)
assert.equal(saved.maxSteps, undefined)
assert.equal(saved.allowedTools, undefined)
assert.equal(saved.prompt, undefined)

// 9. Hints are capped/deduplicated by the shared normalizer as well.
const manyHints = Array.from({ length: 60 }, (_, index) => `t${index + 1}`)
res = await call('save', { workflow: toolWf('tool-many-hints', 'x', { allowedTools: manyHints }) })
assert.equal(res.status, 200, JSON.stringify(res.payload))
res = await call('bootstrap')
saved = res.payload.value.workflow.workflow.graph.nodes.find((item) => item.type === 'tool').data
assert.equal(saved.allowedTools.length, 50)
assert.equal(saved.allowedTools[0], 't1')
assert.equal(saved.allowedTools[49], 't50')

for (const dispose of disposers) dispose()
assert.equal(route, null)
await rm(dataDir, { recursive: true, force: true })
await rm(cwdRoot, { recursive: true, force: true })
console.log('[tool-node-smoke] OK: Agent bridge, prompt hints, outputs, errors/fallbacks, host catalog, normalization and persistence verified')
