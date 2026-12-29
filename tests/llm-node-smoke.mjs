// LLM node smoke test: multi-role prompt messages, model parameters, reasoning
// separation and normalization against the built plugin with a fake DSH ctx.
import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Readable } from 'node:stream'
import { fileURLToPath, pathToFileURL } from 'node:url'

const pluginPath = fileURLToPath(new URL('../lib/index.js', import.meta.url))
const { apply } = await import(pathToFileURL(pluginPath).href)

const dataDir = await mkdtemp(join(tmpdir(), 'workflow-canvas-llm-'))
const disposers = []
let route = null
let streamChunks = []
let lastOptions = null
let llmCalls = 0

const fakeLlm = {
  listProviders() {
    return [{ id: 'p1', name: 'Provider One' }, { id: 'p2', name: 'Provider Two' }]
  },
  async listModels(provider) {
    return provider === 'p2'
      ? [{ id: 'm2', name: 'Model Two' }]
      : [{ id: 'm1', name: 'Model One' }]
  },
  async *stream(options) {
    lastOptions = options
    llmCalls += 1
    for (const chunk of streamChunks) yield chunk
  },
}

const fakeCtx = {
  get(name) {
    if (name === 'webServer') return { register: (r) => { route = r; return () => { route = null } } }
    if (name === 'llm') return fakeLlm
    if (name === 'agentDefaultModel') return { currentSelection: () => ({ provider: 'p1', model: 'm1', reasoningEffort: 'low' }) }
    return undefined
  },
  effect(fn) {
    const disposer = fn()
    if (typeof disposer === 'function') disposers.push(disposer)
    return () => {}
  },
  logger: { warn() {} },
}

apply(fakeCtx, { dataDir, requestTimeoutMs: 5000 })
assert.ok(route, 'route registered')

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

function parseEvents(res) {
  return res.chunks.join('').split('\n').filter(Boolean).map((line) => JSON.parse(line))
}

function wf(name, nodes, edges) {
  return { version: '0.2.0', kind: 'app', app: { mode: 'workflow', name }, workflow: { graph: { nodes, edges } } }
}
function node(id, type, title, extra = {}) {
  return { id, type, position: { x: 0, y: 0 }, data: { kind: type, title, ...extra } }
}
function edge(source, target) {
  return { id: `e-${source}-${target}`, source, target, sourceHandle: 'out', targetHandle: 'in' }
}
function stopChunks(...texts) {
  return [
    ...texts.map((text) => ({ type: 'text-delta', index: 0, text })),
    { type: 'finish', reason: { kind: 'stop' } },
  ]
}
function workflowWithLlm(name, extra, input = 'question') {
  return wf(name, [
    node('start_1', 'start', '开始', { input }),
    node('llm_1', 'llm', 'LLM', extra),
    node('end_1', 'end', '结束'),
  ], [edge('start_1', 'llm_1'), edge('llm_1', 'end_1')])
}

// 1. Ordered chat messages win over legacy fields; DSH-supported parameters pass through.
streamChunks = stopChunks('OK')
const rolesWorkflow = workflowWithLlm('llm-roles', {
  promptMessages: [
    { role: 'system', text: 'SYS {{input}}' },
    { role: 'user', text: 'U1 {{input}}' },
    { role: 'assistant', text: 'A1' },
    { role: 'user', text: 'U2' },
  ],
  systemPrompt: 'LEGACY SYSTEM',
  prompt: 'LEGACY PROMPT',
  provider: 'p2',
  model: 'm2',
  temperature: 0.6,
  maxTokens: 128,
  reasoningEffort: 'high',
})
let res = await call('run', { workflow: rolesWorkflow })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.output, 'OK')
assert.equal(res.payload.value.steps[1].fields.reasoning_content, '', 'reasoning_content is always exposed')
assert.equal(lastOptions.provider, 'p2')
assert.equal(lastOptions.model, 'm2')
assert.equal(lastOptions.system, undefined, 'explicit promptMessages are passed as durable role messages, not legacy system option')
const messages = lastOptions.messages
assert.equal(messages.length, 4)
assert.deepEqual(messages.map((message) => message.role), ['system', 'user', 'assistant', 'user'])
assert.deepEqual(messages.map((message) => message.content[0].text), ['SYS question', 'U1 question', 'A1', 'U2'])
assert.ok(messages.every((message) => typeof message.id === 'string' && message.id.length > 0))
assert.deepEqual(messages.map((message) => message.source.kind), ['system-prompt', 'user', 'model', 'user'])
assert.deepEqual(messages[2].source, { kind: 'model', provider: 'p2', model: 'm2' })
assert.equal(lastOptions.temperature, 0.6)
assert.equal(lastOptions.maxTokens, 128)
assert.equal(lastOptions.reasoningEffort, 'high')

// 2. Empty prompt messages fail with a stable node error and never call the model.
const callsBeforeEmpty = llmCalls
res = await call('run', { workflow: workflowWithLlm('llm-empty', { promptMessages: [{ role: 'user', text: '   ' }] }) })
assert.equal(res.status, 400, JSON.stringify(res.payload))
assert.equal(res.payload.error.code, 'LLM_PROMPT_EMPTY')
assert.match(res.payload.error.message, /节点「LLM」失败/)
assert.equal(llmCalls, callsBeforeEmpty)

// 3. Streaming reasoning separation: native reasoning + split <think> tags.
streamChunks = [
  { type: 'reasoning-delta', index: 1, text: 'native ' },
  { type: 'text-delta', index: 0, text: '<thi' },
  { type: 'text-delta', index: 0, text: 'nk>hidden ' },
  { type: 'text-delta', index: 0, text: 'thought</thi' },
  { type: 'text-delta', index: 0, text: 'nk>Answer' },
  { type: 'usage', usage: { inputTokens: 5, outputTokens: 6, totalTokens: 11 } },
  { type: 'finish', reason: { kind: 'stop' } },
]
res = await call('run-stream', { workflow: workflowWithLlm('llm-reasoning', {
  promptMessages: [{ role: 'user', text: 'reason' }],
  separateReasoning: true,
}) })
assert.equal(res.status, 200)
let events = parseEvents(res)
const tokenText = events.filter((event) => event.type === 'node-token').map((event) => event.delta).join('')
const reasoningDeltas = events.filter((event) => event.type === 'node-reasoning')
const reasoningText = reasoningDeltas.map((event) => event.delta).join('')
assert.equal(tokenText, 'Answer', 'think tags and reasoning are excluded from text')
assert.equal(reasoningText, 'native hidden thought', 'native reasoning and think content share the reasoning stream')
assert.ok(reasoningDeltas.length >= 2, 'reasoning is emitted incrementally')
const reasoningStep = events.find((event) => event.type === 'node-end' && event.nodeId === 'llm_1')?.step
assert.equal(reasoningStep.output, 'Answer')
assert.equal(reasoningStep.fields.reasoning_content, 'native hidden thought')
const runEnd = events.find((event) => event.type === 'run-end')
assert.equal(runEnd.result.output, 'Answer')
assert.equal(runEnd.result.steps[1].fields.reasoning_content, 'native hidden thought')

// 4. Toggle off: <think> tags stay in text; native DSH reasoning is still captured.
streamChunks = [
  { type: 'reasoning-delta', index: 1, text: 'native' },
  { type: 'text-delta', index: 0, text: '<think>hidden</think>Answer' },
  { type: 'finish', reason: { kind: 'stop' } },
]
res = await call('run', { workflow: workflowWithLlm('llm-tagged', {
  promptMessages: [{ role: 'user', text: 'reason' }],
}) })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.output, '<think>hidden</think>Answer')
assert.equal(res.payload.value.steps[1].fields.reasoning_content, 'native')

// 4b. reasoning_content is addressable downstream as a node output variable.
streamChunks = [
  { type: 'reasoning-delta', index: 1, text: 'why ' },
  { type: 'text-delta', index: 0, text: '<think>because</think>Yes' },
  { type: 'finish', reason: { kind: 'stop' } },
]
res = await call('run', { workflow: wf('llm-reasoning-downstream', [
  node('start_1', 'start', '开始', { input: 'x' }),
  node('llm_1', 'llm', 'LLM', { promptMessages: [{ role: 'user', text: 'reason' }], separateReasoning: true }),
  node('tpl_1', 'template-transform', '模板', { template: 'T={{input}}|R={{#nodes.llm_1.reasoning_content#}}' }),
  node('end_1', 'end', '结束'),
], [edge('start_1', 'llm_1'), edge('llm_1', 'tpl_1'), edge('tpl_1', 'end_1')]) })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.output, 'T=Yes|R=why because')

// 5. Workflow normalization bounds messages and parameters.
const normalizeWorkflow = wf('normalize', [
  node('start_1', 'start', '开始', { input: 'x' }),
  node('llm_1', 'llm', 'LLM', {
    promptMessages: [
      { role: 'system', text: 'sys' },
      { role: 'developer', text: 'drop me' },
      { role: 'user', text: 'user' },
    ],
    maxTokens: 12.9,
    separateReasoning: true,
  }),
  node('end_1', 'end', '结束'),
], [edge('start_1', 'llm_1'), edge('llm_1', 'end_1')])
res = await call('save', { workflow: normalizeWorkflow })
assert.equal(res.status, 200, JSON.stringify(res.payload))
res = await call('bootstrap')
assert.equal(res.status, 200, JSON.stringify(res.payload))
const savedLlm = res.payload.value.workflow.workflow.graph.nodes.find((item) => item.type === 'llm').data
assert.deepEqual(savedLlm.promptMessages, [
  { role: 'system', text: 'sys' },
  { role: 'user', text: 'user' },
])
assert.equal(savedLlm.maxTokens, 12)
assert.equal(savedLlm.separateReasoning, true)

for (const dispose of disposers) dispose()
assert.equal(route, null)
await rm(dataDir, { recursive: true, force: true })
console.log('[llm-node-smoke] OK: multi-role messages, parameters, reasoning separation, streaming events, errors and normalization verified')
