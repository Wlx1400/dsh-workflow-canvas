// LLM Jinja2 prompt smoke test (Dify edition_type=jinja2):
// mapped inputs, loops/filters, JSON containers, mixed messages, strict
// undefined/syntax errors, and save/load persistence, driven through the
// built plugin.
import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Readable } from 'node:stream'
import { fileURLToPath, pathToFileURL } from 'node:url'

const pluginPath = fileURLToPath(new URL('../lib/index.js', import.meta.url))
const { apply } = await import(pathToFileURL(pluginPath).href)

const dataDir = await mkdtemp(join(tmpdir(), 'workflow-canvas-jinja2-'))
const disposers = []
let route = null
let lastOptions = null
let llmCalls = 0

const fakeLlm = {
  listProviders() {
    return [{ id: 'p1', name: 'Provider p1' }]
  },
  async listModels() {
    return [{ id: 'm1', name: 'Model m1' }]
  },
  async *stream(options) {
    lastOptions = options
    llmCalls += 1
    yield { type: 'text-delta', index: 0, text: 'JINJA-OK' }
    yield { type: 'finish', reason: { kind: 'stop' } }
  },
}

const fakeCtx = {
  get(name) {
    if (name === 'webServer') return { register: (r) => { route = r; return () => { route = null } } }
    if (name === 'llm') return fakeLlm
    if (name === 'agentDefaultModel') return { currentSelection: () => ({ provider: 'p1', model: 'm1' }) }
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
    chunks: [],
    payload: undefined,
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
function edge(source, target) {
  return { id: `e-${source}-${target}`, source, target, sourceHandle: 'out', targetHandle: 'in' }
}
function llm(extra = {}) {
  return node('llm_1', 'llm', 'LLM', extra)
}
function workflow(input, promptMessages, jinja2Variables, name = 'jinja2-test') {
  return wf(name, [
    node('start_1', 'start', 'Start', { input }),
    llm({ promptMessages, ...(jinja2Variables ? { jinja2Variables } : {}) }),
    node('end_1', 'end', 'End'),
  ], [edge('start_1', 'llm_1'), edge('llm_1', 'end_1')])
}
function capturedMessages() {
  return lastOptions.messages.map((message) => ({
    role: message.role,
    text: message.content?.[0]?.text,
  }))
}

// 1. Loop / condition / filters with a JSON array input, alongside normal
//    Studio-template messages in the same prompt.
llmCalls = 0
lastOptions = null
const loopTemplate = "{% for item in items %}{{ loop.index }}={{ item }}{% if not loop.last %};{% endif %}{% endfor %} ({{ items | length }}) [{{ items | join('|') }}]"
const loopWorkflow = workflow(
  '["Alpha", "Beta", "Gamma"]',
  [
    { role: 'system', text: 'You are terse.' },
    { role: 'user', text: 'Before: {{input}}' },
    { role: 'user', editionType: 'jinja2', jinja2Text: loopTemplate },
    { role: 'assistant', text: 'OK' },
  ],
  [{ name: 'items', value: '{{input}}' }],
  'jinja2-loop',
)
let res = await call('run', { workflow: loopWorkflow })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.output, 'JINJA-OK')
assert.equal(llmCalls, 1)
assert.deepEqual(capturedMessages(), [
  { role: 'system', text: 'You are terse.' },
  { role: 'user', text: 'Before: ["Alpha", "Beta", "Gamma"]' },
  { role: 'user', text: '1=Alpha;2=Beta;3=Gamma (3) [Alpha|Beta|Gamma]' },
  { role: 'assistant', text: 'OK' },
])

// 2. JSON object input is parsed; conditionals, tojson, items and fromjson work.
llmCalls = 0
lastOptions = null
const objectTemplate = "{% if data.active %}ACTIVE{% else %}OFF{% endif %} {{ data.name }} :: {{ data | tojson }} :: {% for pair in data | items %}{{ pair[0] }}={{ pair[1] }};{% endfor %} :: {{ '{\"k\":1}' | fromjson | tojson }}"
const objectWorkflow = workflow(
  '{"name":"Ada","active":true}',
  [{ role: 'user', editionType: 'jinja2', jinja2Text: objectTemplate }],
  [{ name: 'data', value: '{{input}}' }],
  'jinja2-object',
)
res = await call('run', { workflow: objectWorkflow })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.deepEqual(capturedMessages(), [
  {
    role: 'user',
    text: 'ACTIVE Ada :: {"name":"Ada","active":true} :: name=Ada;active=true; :: {"k":1}',
  },
])

// 3. A non-JSON string stays a string.
llmCalls = 0
lastOptions = null
const stringWorkflow = workflow(
  'World',
  [{ role: 'user', editionType: 'jinja2', jinja2Text: 'Hello {{ who }}!' }],
  [{ name: 'who', value: '{{input}}' }],
  'jinja2-string',
)
res = await call('run', { workflow: stringWorkflow })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.deepEqual(capturedMessages(), [{ role: 'user', text: 'Hello World!' }])

// 4. Strict undefined: mapped variables only, missing variables fail before LLM.
const errorCases = [
  {
    name: 'missing-variable',
    template: 'Hello {{ missing }}!',
    variables: [{ name: 'who', value: '{{input}}' }],
  },
  {
    name: 'implicit-input',
    template: 'Hello {{ input }}!',
    variables: [{ name: 'who', value: '{{input}}' }],
  },
  {
    name: 'syntax-error',
    template: '{% for item in items %}oops',
    variables: [{ name: 'items', value: '{{input}}' }],
  },
]
for (const errorCase of errorCases) {
  llmCalls = 0
  lastOptions = null
  const errorWorkflow = workflow(
    '["a"]',
    [{ role: 'user', editionType: 'jinja2', jinja2Text: errorCase.template }],
    errorCase.variables,
    `jinja2-${errorCase.name}`,
  )
  res = await call('run', { workflow: errorWorkflow })
  assert.equal(res.status, 400, `${errorCase.name}: ${JSON.stringify(res.payload)}`)
  assert.equal(res.payload.error.code, 'LLM_JINJA2_RENDER_ERROR', errorCase.name)
  assert.match(res.payload.error.message, /Jinja2/, errorCase.name)
  assert.equal(llmCalls, 0, `${errorCase.name} must not reach the LLM service`)
}

// 5. Save/load preserves message edition_type/jinja2_text and the mappings.
res = await call('save', { workflow: loopWorkflow })
assert.equal(res.status, 200, JSON.stringify(res.payload))
res = await call('bootstrap')
assert.equal(res.status, 200, JSON.stringify(res.payload))
const savedLlm = res.payload.value.workflow.workflow.graph.nodes.find((item) => item.type === 'llm').data
assert.deepEqual(savedLlm.promptMessages, [
  { role: 'system', text: 'You are terse.' },
  { role: 'user', text: 'Before: {{input}}' },
  { role: 'user', text: '', editionType: 'jinja2', jinja2Text: loopTemplate },
  { role: 'assistant', text: 'OK' },
])
assert.deepEqual(savedLlm.jinja2Variables, [{ name: 'items', value: '{{input}}' }])

// 6. Invalid mapping names are rejected and do not overwrite the saved workflow.
const invalidWorkflow = workflow(
  '["a"]',
  [{ role: 'user', editionType: 'jinja2', jinja2Text: '{{ items | length }}' }],
  [{ name: 'bad name', value: '{{input}}' }],
  'jinja2-invalid',
)
res = await call('save', { workflow: invalidWorkflow })
assert.equal(res.status, 400, JSON.stringify(res.payload))
assert.equal(res.payload.error.code, 'INVALID_WORKFLOW')
assert.match(res.payload.error.message, /Jinja2 变量名不合法/)
res = await call('bootstrap')
assert.equal(res.status, 200, JSON.stringify(res.payload))
const stillSavedLlm = res.payload.value.workflow.workflow.graph.nodes.find((item) => item.type === 'llm').data
assert.deepEqual(stillSavedLlm.jinja2Variables, [{ name: 'items', value: '{{input}}' }])
assert.equal(stillSavedLlm.promptMessages.length, 4)

for (const dispose of disposers) dispose()
assert.equal(route, null)
await rm(dataDir, { recursive: true, force: true })
console.log('[jinja2-smoke] OK: loops/filters, JSON containers, mixed messages, strict errors and persistence verified')
