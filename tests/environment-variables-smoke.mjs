// LLM model environment variables smoke test (Dify Block E):
// shared provider/model/params resolution, fallback to node params, missing
// variable handling, and save/load persistence, driven through the built plugin.
import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Readable } from 'node:stream'
import { fileURLToPath, pathToFileURL } from 'node:url'

const pluginPath = fileURLToPath(new URL('../lib/index.js', import.meta.url))
const { apply } = await import(pathToFileURL(pluginPath).href)

const dataDir = await mkdtemp(join(tmpdir(), 'workflow-canvas-env-vars-'))
const disposers = []
let route = null
let lastOptions = null
let llmCalls = 0

const fakeModels = {
  p1: 'm1',
  p2: 'm2',
  p8: 'm8',
  p9: 'm9',
}

const fakeLlm = {
  listProviders() {
    return Object.keys(fakeModels).map((id) => ({ id, name: `Provider ${id}` }))
  },
  async listModels(provider) {
    return [{ id: fakeModels[provider] ?? 'm1', name: `Model ${provider}` }]
  },
  async *stream(options) {
    lastOptions = options
    llmCalls += 1
    yield { type: 'text-delta', index: 0, text: 'ENV-OK' }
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

function wf(name, nodes, edges, environmentVariables = []) {
  return {
    version: '0.2.0',
    kind: 'app',
    app: { mode: 'workflow', name },
    workflow: {
      graph: { nodes, edges },
      ...(environmentVariables.length > 0 ? { environmentVariables } : {}),
    },
  }
}
function node(id, type, title, extra = {}) {
  return { id, type, position: { x: 0, y: 0 }, data: { kind: type, title, ...extra } }
}
function edge(source, target) {
  return { id: `e-${source}-${target}`, source, target, sourceHandle: 'out', targetHandle: 'in' }
}
function llm(extra = {}) {
  return node('llm_1', 'llm', 'LLM', {
    promptMessages: [{ role: 'user', text: 'hello' }],
    ...extra,
  })
}

// 1. Shared environment model: provider/model and completion params override node fields.
llmCalls = 0
lastOptions = null
const sharedVariable = {
  id: 'env-shared',
  name: 'SHARED_MODEL',
  description: 'Shared model for LLM nodes',
  valueType: 'llm',
  value: {
    provider: 'p9',
    model: 'm9',
    mode: 'chat',
    completionParams: { temperature: 0.3, maxTokens: 321, reasoningEffort: 'high' },
  },
}
const envWorkflow = wf('env-model', [
  node('start_1', 'start', '开始', { input: 'go' }),
  llm({
    provider: 'p1',
    model: 'm1',
    temperature: 0.9,
    maxTokens: 999,
    reasoningEffort: 'low',
    modelSelector: ['env', 'SHARED_MODEL'],
  }),
  node('end_1', 'end', '结束'),
], [edge('start_1', 'llm_1'), edge('llm_1', 'end_1')], [sharedVariable])
let res = await call('run', { workflow: envWorkflow })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.output, 'ENV-OK')
assert.equal(llmCalls, 1)
assert.equal(lastOptions.provider, 'p9', 'provider comes from the environment variable')
assert.equal(lastOptions.model, 'm9', 'model comes from the environment variable')
assert.equal(lastOptions.temperature, 0.3, 'env completionParams override node temperature')
assert.equal(lastOptions.maxTokens, 321, 'env completionParams override node maxTokens')
assert.equal(lastOptions.reasoningEffort, 'high', 'env completionParams override node reasoningEffort')

// 2. Without completionParams, the environment variable supplies only provider/model
// and the node-level parameters remain the fallback.
llmCalls = 0
lastOptions = null
const nodeParamsVariable = {
  id: 'env-node-params',
  name: 'SHARED_MODEL_NODE_PARAMS',
  valueType: 'llm',
  value: { provider: 'p8', model: 'm8', mode: 'chat' },
}
const nodeParamsWorkflow = wf('env-model-node-params', [
  node('start_1', 'start', '开始', { input: 'go' }),
  llm({
    provider: 'p1',
    model: 'm1',
    temperature: 0.9,
    maxTokens: 77,
    reasoningEffort: 'low',
    modelSelector: ['env', 'SHARED_MODEL_NODE_PARAMS'],
  }),
  node('end_1', 'end', '结束'),
], [edge('start_1', 'llm_1'), edge('llm_1', 'end_1')], [nodeParamsVariable])
res = await call('run', { workflow: nodeParamsWorkflow })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(llmCalls, 1)
assert.equal(lastOptions.provider, 'p8')
assert.equal(lastOptions.model, 'm8')
assert.equal(lastOptions.temperature, 0.9)
assert.equal(lastOptions.maxTokens, 77)
assert.equal(lastOptions.reasoningEffort, 'low')

// 3. A missing referenced environment variable is a clear 400 error before any model call.
const callsBeforeMissing = llmCalls
const missingEnvWorkflow = wf('env-model-missing', [
  node('start_1', 'start', '开始', { input: 'go' }),
  llm({ modelSelector: ['env', 'MISSING_MODEL'] }),
  node('end_1', 'end', '结束'),
], [edge('start_1', 'llm_1'), edge('llm_1', 'end_1')])
res = await call('run', { workflow: missingEnvWorkflow })
assert.equal(res.status, 400, JSON.stringify(res.payload))
assert.equal(res.payload.error.code, 'LLM_ENV_MODEL_NOT_FOUND')
assert.match(res.payload.error.message, /MISSING_MODEL/)
assert.equal(llmCalls, callsBeforeMissing, 'missing environment model never reaches the LLM service')

// 4. Unknown completion params are ignored safely.
const weirdEnvironment = {
  id: 'env-weird',
  name: 'ODD_MODEL',
  valueType: 'llm',
  value: {
    provider: 'p8',
    model: 'm8',
    mode: 'chat',
    completionParams: { temperature: 0.1, maxTokens: 42, reasoningEffort: 'max', top_p: 0.5 },
  },
}
const weirdWorkflow = wf('env-model-weird', [
  node('start_1', 'start', '开始', { input: 'go' }),
  llm({ modelSelector: ['env', 'ODD_MODEL'] }),
  node('end_1', 'end', '结束'),
], [edge('start_1', 'llm_1'), edge('llm_1', 'end_1')], [weirdEnvironment])
llmCalls = 0
res = await call('run', { workflow: weirdWorkflow })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(lastOptions.temperature, 0.1)
assert.equal(lastOptions.maxTokens, 42)
assert.equal(lastOptions.reasoningEffort, 'max')

// 5. Save/load keeps environment variables and node model selectors.
res = await call('save', { workflow: envWorkflow })
assert.equal(res.status, 200, JSON.stringify(res.payload))
res = await call('bootstrap')
assert.equal(res.status, 200, JSON.stringify(res.payload))
const savedWorkflow = res.payload.value.workflow
assert.equal(savedWorkflow.workflow.environmentVariables.length, 1)
const savedVar = savedWorkflow.workflow.environmentVariables[0]
assert.equal(savedVar.name, 'SHARED_MODEL')
assert.equal(savedVar.value.provider, 'p9')
assert.equal(savedVar.value.model, 'm9')
assert.deepEqual(savedVar.value.completionParams, { temperature: 0.3, maxTokens: 321, reasoningEffort: 'high' })
const savedLlm = savedWorkflow.workflow.graph.nodes.find((item) => item.type === 'llm').data
assert.deepEqual(savedLlm.modelSelector, ['env', 'SHARED_MODEL'])

for (const dispose of disposers) dispose()
assert.equal(route, null)
await rm(dataDir, { recursive: true, force: true })
console.log('[environment-variables-smoke] OK: shared model resolution, node-param fallback, missing-variable error and persistence verified')
