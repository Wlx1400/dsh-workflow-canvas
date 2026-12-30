// Stream smoke test: NDJSON run-stream endpoint with a fake DSH context.
// Verifies the event contract (run-start -> node-start/node-token/node-end -> run-end),
// in-band run-error after the stream starts, JSON pre-flight errors, and that the
// non-streaming /run endpoint stays compatible.
import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Readable } from 'node:stream'
import { fileURLToPath, pathToFileURL } from 'node:url'

const pluginPath = fileURLToPath(new URL('../lib/index.js', import.meta.url))
const { apply } = await import(pathToFileURL(pluginPath).href)

const dataDir = await mkdtemp(join(tmpdir(), 'workflow-canvas-stream-'))
const disposers = []
let route = null
let llmShouldFail = false
const DELTAS = ['Hello ', 'from ', 'fake model']

const fakeLlm = {
  listProviders() {
    return [{ id: 'test-provider', name: 'Test Provider' }]
  },
  async listModels() {
    return [{ id: 'test-model', name: 'Test Model' }]
  },
  async *stream(options) {
    for (const delta of DELTAS) {
      yield { type: 'text-delta', index: 0, text: delta }
    }
    yield { type: 'usage', usage: { inputTokens: 3, outputTokens: 4, totalTokens: 7 } }
    if (llmShouldFail) {
      yield { type: 'finish', reason: { kind: 'error', failure: { message: 'fake failure', code: 'FAKE_ERROR' } } }
      return
    }
    yield { type: 'finish', reason: { kind: 'stop' } }
  },
}

const fakeCtx = {
  get(name) {
    if (name === 'webServer') return { register: (r) => { route = r; return () => { route = null } } }
    if (name === 'llm') return fakeLlm
    if (name === 'agentDefaultModel') return { currentSelection: () => ({ provider: 'test-provider', model: 'test-model' }) }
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

async function call(endpoint, args = {}, opts = {}) {
  const body = Buffer.from(opts.rawBody !== undefined ? opts.rawBody : JSON.stringify({ args }))
  const req = Readable.from([body])
  req.method = 'POST'
  req.url = `/workflow-canvas/${endpoint}`
  req.headers = { 'content-type': 'application/json', ...(opts.headers ?? { 'sec-fetch-site': 'same-origin' }) }
  // The fake mirrors Node semantics: write must be invoked as a method (this-bound)
  // by the host, so relying on `this` here also guards against unbound capture.
  const res = {
    status: 0,
    headers: undefined,
    chunks: [],
    payload: undefined,
    ended: false,
    writeHead(status, hdrs) { this.status = status; this.headers = hdrs },
    write(text) { this.chunks.push(String(text)); return true },
    end(text) {
      this.ended = true
      if (text !== undefined) this.payload = JSON.parse(text)
    },
  }
  if (opts.withWrite === false) delete res.write
  await route.handler(req, res)
  return res
}

function parseEvents(res) {
  return res.chunks.join('').split('\n').filter((line) => line !== '').map((line) => JSON.parse(line))
}

function wf(name, nodes, edges) {
  return { version: '0.2.0', kind: 'app', app: { mode: 'workflow', name }, workflow: { graph: { nodes, edges } } }
}
function node(id, type, title, extra = {}, x = 0, y = 0) {
  return { id, type, position: { x, y }, data: { kind: type, title, ...extra } }
}
function edge(source, target, sourceHandle = 'out') {
  return { id: `e-${source}-${sourceHandle}-${target}`, source, target, sourceHandle, targetHandle: 'in' }
}

// 1. Happy path: full event order for Start -> LLM -> End.
let res = await call('run-stream')
assert.equal(res.status, 200)
assert.equal(res.headers['Content-Type'], 'application/x-ndjson; charset=utf-8')
assert.equal(res.headers['Cache-Control'], 'no-store')
assert.ok(res.ended)
let events = parseEvents(res)
assert.deepEqual(events.map((event) => event.type), [
  'run-start',
  'node-start', 'node-end',
  'node-start', 'node-token', 'node-token', 'node-token', 'node-end',
  'node-start', 'node-end',
  'run-end',
])
assert.ok(events.every((event) => typeof event.at === 'number' && event.at > 0), 'every event carries a timestamp')
const starts = events.filter((event) => event.type === 'node-start')
assert.deepEqual(starts.map((event) => event.index), [1, 2, 3], 'index is 1-based execution order')
assert.deepEqual(starts.map((event) => event.nodeType), ['start', 'llm', 'end'])
assert.deepEqual(starts.map((event) => event.nodeId), ['start_1', 'llm_1', 'end_1'])
assert.equal(starts[1].title, 'LLM')
const tokens = events.filter((event) => event.type === 'node-token')
assert.ok(tokens.length > 0, 'expected node-token events')
assert.ok(tokens.every((event) => event.nodeId === 'llm_1'), 'tokens only come from the LLM node')
assert.equal(tokens.map((event) => event.delta).join(''), 'Hello from fake model', 'token deltas concatenate to the final text')
const ends = events.filter((event) => event.type === 'node-end')
assert.equal(ends.length, 3)
assert.equal(ends[1].step.output, 'Hello from fake model')
assert.equal(ends[1].step.provider, 'test-provider')
const runEnd = events[events.length - 1]
assert.equal(runEnd.type, 'run-end')
assert.equal(runEnd.result.output, 'Hello from fake model')
assert.equal(runEnd.result.usage.totalTokens, 7)
assert.deepEqual(runEnd.result.steps, ends.map((event) => event.step), 'node-end steps match result.steps')

// 2. LLM failure after the stream started -> in-band run-error, no run-end.
llmShouldFail = true
res = await call('run-stream')
llmShouldFail = false
assert.equal(res.status, 200, 'headers were already committed')
assert.equal(res.headers['Content-Type'], 'application/x-ndjson; charset=utf-8')
events = parseEvents(res)
assert.equal(events[0].type, 'run-start')
assert.ok(events.some((event) => event.type === 'node-start' && event.nodeType === 'llm'))
const failure = events[events.length - 1]
assert.equal(failure.type, 'run-error')
assert.equal(failure.error.code, 'FAKE_ERROR')
assert.match(failure.error.message, /节点「LLM」失败/)
assert.equal(events.filter((event) => event.type === 'run-end').length, 0)
assert.ok(res.ended)

// 2b. Invalid graph (no end node) -> run-start then run-error INVALID_GRAPH.
const missingEnd = wf('missing-end', [
  node('s', 'start', '开始', { input: 'x' }),
  node('l', 'llm', 'LLM', { prompt: '{{input}}' }),
], [edge('s', 'l')])
res = await call('run-stream', { workflow: missingEnd })
assert.equal(res.status, 200)
events = parseEvents(res)
assert.deepEqual(events.map((event) => event.type), ['run-start', 'run-error'])
assert.equal(events[1].error.code, 'INVALID_GRAPH')
assert.match(events[1].error.message, /输出/)

// 3. Pre-flight failures still answer with the JSON envelope (no stream headers).
res = await call('run-stream', undefined, { rawBody: '{{{' })
assert.equal(res.status, 400)
assert.equal(res.payload.ok, false)
assert.equal(res.payload.error.code, 'INVALID_JSON')
assert.equal(res.headers['Content-Type'], 'application/json; charset=utf-8')

res = await call('run-stream', { workflow: { version: '0.2.0', kind: 'app', app: { mode: 'workflow', name: 'x' }, workflow: { graph: { nodes: [], edges: [] } } } })
assert.equal(res.status, 400)
assert.equal(res.payload.error.code, 'INVALID_WORKFLOW')

res = await call('run-stream', undefined, { headers: { 'sec-fetch-site': 'cross-site' } })
assert.equal(res.status, 403)
assert.equal(res.payload.error.code, 'CROSS_SITE_REJECTED')

// 3b. Response without write() -> STREAM_UNAVAILABLE JSON error.
res = await call('run-stream', undefined, { withWrite: false })
assert.equal(res.status, 500)
assert.equal(res.payload.ok, false)
assert.equal(res.payload.error.code, 'STREAM_UNAVAILABLE')

// 4. The non-streaming /run endpoint keeps its JSON contract (no events).
res = await call('run')
assert.equal(res.status, 200)
assert.equal(res.headers['Content-Type'], 'application/json; charset=utf-8')
assert.equal(res.payload.ok, true)
assert.equal(res.payload.value.output, 'Hello from fake model')
assert.equal(res.payload.value.steps.length, 3)
assert.equal(res.payload.value.usage.totalTokens, 7)
assert.equal(res.chunks.length, 0, '/run must not write NDJSON chunks')

// 5. Cleanup.
for (const dispose of disposers) dispose()
assert.equal(route, null)
await rm(dataDir, { recursive: true, force: true })
console.log('[stream-smoke] OK: NDJSON event order, tokens, in-band run-error, JSON pre-flight errors and /run compatibility verified')
