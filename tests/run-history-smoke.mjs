// Run-history smoke test: per-app run persistence + /workflow-canvas/run-history API.
// Verifies recording on /run and /run-stream (success and failure), newest-first
// ordering, limit clamping, the 20-record cap, clear, multi-app isolation,
// delete cleanup, input truncation, and corrupt-file tolerance.
import assert from 'node:assert/strict'
import { mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Readable } from 'node:stream'
import { fileURLToPath, pathToFileURL } from 'node:url'

const pluginPath = fileURLToPath(new URL('../lib/index.js', import.meta.url))
const { apply } = await import(pathToFileURL(pluginPath).href)

const dataDir = await mkdtemp(join(tmpdir(), 'workflow-canvas-history-'))
let route = null
const disposers = []
let llmShouldFail = false

const fakeLlm = {
  listProviders() {
    return [{ id: 'test-provider', name: 'Test Provider' }]
  },
  async listModels() {
    return [{ id: 'test-model', name: 'Test Model' }]
  },
  async *stream(options) {
    yield { type: 'block-start', index: 0, blockType: 'text' }
    yield { type: 'text-delta', index: 0, text: 'Hello ' }
    yield { type: 'text-delta', index: 0, text: 'from fake model' }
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
    if (name === 'agentDefaultModel') return { currentSelection: () => ({ provider: 'test-provider', model: 'test-model', reasoningEffort: 'low' }) }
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

async function call(endpoint, args = {}, headers = { 'sec-fetch-site': 'same-origin' }) {
  const body = Buffer.from(JSON.stringify({ args }))
  const req = Readable.from([body])
  req.method = 'POST'
  req.url = `/workflow-canvas/${endpoint}`
  req.headers = { 'content-type': 'application/json', ...headers }
  const res = {
    status: 0,
    payload: undefined,
    writeHead(status) { this.status = status },
    end(text) { this.payload = JSON.parse(text) },
  }
  await route.handler(req, res)
  return res
}

async function callStream(endpoint, args = {}) {
  const body = Buffer.from(JSON.stringify({ args }))
  const req = Readable.from([body])
  req.method = 'POST'
  req.url = `/workflow-canvas/${endpoint}`
  req.headers = { 'content-type': 'application/json', 'sec-fetch-site': 'same-origin' }
  const res = {
    status: 0,
    chunks: [],
    ended: false,
    writeHead(status) { this.status = status },
    write(text) { this.chunks.push(String(text)); return true },
    end() { this.ended = true },
  }
  await route.handler(req, res)
  return res
}

function parseEvents(res) {
  return res.chunks.join('').split('\n').filter((line) => line !== '').map((line) => JSON.parse(line))
}

// 1. Initially empty history for the active (virtual default) app.
let res = await call('run-history')
assert.equal(res.status, 200)
assert.equal(res.payload.ok, true)
assert.equal(res.payload.value.appId, 'default')
assert.deepEqual(res.payload.value.runs, [])
assert.equal(res.payload.value.total, 0)
assert.equal(res.payload.value.limit, 20)

// 2. Two successful /run calls are recorded newest-first with full fields.
res = await call('run', { input: 'first question' })
assert.equal(res.status, 200, JSON.stringify(res.payload))
res = await call('run', { input: 'second question' })
assert.equal(res.status, 200, JSON.stringify(res.payload))
res = await call('run-history')
let value = res.payload.value
assert.equal(value.total, 2)
assert.equal(value.runs.length, 2)
assert.equal(value.runs[0].input, 'second question', 'newest first')
assert.equal(value.runs[1].input, 'first question')
for (const record of value.runs) {
  assert.match(record.id, /^run-/)
  assert.equal(record.appId, 'default')
  assert.equal(record.appName, '新工作流')
  assert.equal(record.status, 'success')
  assert.equal(record.source, 'run')
  assert.ok(Number.isFinite(Date.parse(record.startedAt)), 'startedAt is an ISO timestamp')
  assert.ok(Number.isFinite(Date.parse(record.finishedAt)), 'finishedAt is an ISO timestamp')
  assert.ok(record.ms >= 0)
  assert.equal(record.result.output, 'Hello from fake model')
  assert.equal(record.result.steps.length, 3)
  assert.equal(record.error, undefined)
}
// limit:1 returns one record but the true total.
res = await call('run-history', { limit: 1 })
assert.equal(res.payload.value.runs.length, 1)
assert.equal(res.payload.value.total, 2)
assert.equal(res.payload.value.limit, 1)
// The history file exists on disk in the documented shape.
const rawFile = JSON.parse(await readFile(join(dataDir, 'runs', 'default.json'), 'utf8'))
assert.equal(rawFile.version, 1)
assert.ok(Array.isArray(rawFile.runs))

// 3. A successful /run-stream records source:'stream' with the full result.
const streamRes = await callStream('run-stream', { input: 'stream question' })
assert.equal(streamRes.status, 200)
const streamEvents = parseEvents(streamRes)
assert.equal(streamEvents[streamEvents.length - 1].type, 'run-end')
res = await call('run-history')
value = res.payload.value
assert.equal(value.total, 3)
assert.equal(value.runs[0].source, 'stream')
assert.equal(value.runs[0].input, 'stream question')
assert.equal(value.runs[0].status, 'success')
assert.equal(value.runs[0].result.output, 'Hello from fake model')
assert.equal(value.runs[0].result.steps.length, 3)
assert.equal(value.runs[1].source, 'run', 'earlier /run records keep source run')

// 4. A failed /run records status:'error' without changing the JSON error response.
llmShouldFail = true
res = await call('run', { input: 'will fail' })
assert.equal(res.status, 502)
assert.equal(res.payload.ok, false)
assert.equal(res.payload.error.code, 'FAKE_ERROR')
llmShouldFail = false
res = await call('run-history')
value = res.payload.value
assert.equal(value.total, 4)
assert.equal(value.runs[0].status, 'error')
assert.equal(value.runs[0].source, 'run')
assert.equal(value.runs[0].input, 'will fail')
assert.equal(value.runs[0].error.code, 'FAKE_ERROR')
assert.match(value.runs[0].error.message, /节点「LLM」失败/)
assert.equal(value.runs[0].result, undefined)

// 4b. A failed /run-stream records the error and still emits run-error in-band.
llmShouldFail = true
const failStreamRes = await callStream('run-stream', { input: 'stream fail' })
llmShouldFail = false
const failEvents = parseEvents(failStreamRes)
assert.equal(failEvents[failEvents.length - 1].type, 'run-error')
assert.equal(failEvents[failEvents.length - 1].error.code, 'FAKE_ERROR')
res = await call('run-history')
value = res.payload.value
assert.equal(value.total, 5)
assert.equal(value.runs[0].status, 'error')
assert.equal(value.runs[0].source, 'stream')
assert.equal(value.runs[0].error.code, 'FAKE_ERROR')

// 4c. Pre-flight failures (invalid workflow) are NOT recorded.
res = await call('run', { workflow: { version: '0.2.0', kind: 'app', app: { mode: 'workflow', name: 'x' }, workflow: { graph: { nodes: [], edges: [] } } } })
assert.equal(res.status, 400)
assert.equal(res.payload.error.code, 'INVALID_WORKFLOW')
res = await call('run-history')
assert.equal(res.payload.value.total, 5)

// 5. clear:true empties the history; later runs record again.
res = await call('run-history', { clear: true })
assert.equal(res.status, 200)
assert.equal(res.payload.value.appId, 'default')
assert.deepEqual(res.payload.value.runs, [])
assert.equal(res.payload.value.total, 0)
assert.equal(res.payload.value.limit, 20)
res = await call('run-history')
assert.deepEqual(res.payload.value.runs, [])
assert.equal(res.payload.value.total, 0)
res = await call('run', { input: 'after clear' })
assert.equal(res.status, 200)
res = await call('run-history')
assert.equal(res.payload.value.total, 1)
assert.equal(res.payload.value.runs[0].input, 'after clear')

// 6. Multi-app isolation + delete cleanup.
res = await call('create', { name: 'App A' })
assert.equal(res.status, 200)
const idA = res.payload.value.id
res = await call('create', { name: 'App B' })
assert.equal(res.status, 200)
const idB = res.payload.value.id
res = await call('run', { id: idA, input: 'run in A' })
assert.equal(res.status, 200)
res = await call('run', { id: idB, input: 'run in B' })
assert.equal(res.status, 200)
res = await call('run-history', { id: idA })
assert.equal(res.payload.value.appId, idA)
assert.equal(res.payload.value.total, 1)
assert.equal(res.payload.value.runs[0].input, 'run in A')
assert.equal(res.payload.value.runs[0].appName, 'App A')
res = await call('run-history', { id: idB })
assert.equal(res.payload.value.appId, idB)
assert.equal(res.payload.value.total, 1)
assert.equal(res.payload.value.runs[0].input, 'run in B')
res = await call('delete', { id: idB })
assert.equal(res.status, 200)
res = await call('run-history', { id: idB })
assert.deepEqual(res.payload.value.runs, [])
assert.equal(res.payload.value.total, 0)
await assert.rejects(() => readFile(join(dataDir, 'runs', `${idB}.json`), 'utf8'), { code: 'ENOENT' }, 'deleted app history file must be gone')

// 7. Only the newest 20 records are kept per app.
const fastWf = {
  version: '0.2.0',
  kind: 'app',
  app: { mode: 'workflow', name: 'fast' },
  workflow: {
    graph: {
      nodes: [
        { id: 's', type: 'start', position: { x: 0, y: 0 }, data: { kind: 'start', title: '开始' } },
        { id: 't', type: 'template-transform', position: { x: 100, y: 0 }, data: { kind: 'template-transform', title: 'T', template: 'echo {{input}}' } },
        { id: 'e', type: 'end', position: { x: 200, y: 0 }, data: { kind: 'end', title: '结束' } },
      ],
      edges: [
        { id: 'e1', source: 's', target: 't', sourceHandle: 'out', targetHandle: 'in' },
        { id: 'e2', source: 't', target: 'e', sourceHandle: 'out', targetHandle: 'in' },
      ],
    },
  },
}
res = await call('run-history', { id: idA, clear: true })
assert.equal(res.payload.value.total, 0)
for (let i = 0; i < 21; i++) {
  res = await call('run', { id: idA, workflow: fastWf, input: `n${i}` })
  assert.equal(res.status, 200, JSON.stringify(res.payload))
}
res = await call('run-history', { id: idA, limit: 50 })
assert.equal(res.payload.value.total, 20, 'cap is 20 records')
assert.equal(res.payload.value.runs.length, 20)
assert.equal(res.payload.value.runs[0].input, 'n20', 'newest kept')
assert.equal(res.payload.value.runs[19].input, 'n1', 'oldest kept is n1 (n0 dropped)')
// limit clamping: 0 -> 1, non-number -> 20, 100 -> 50.
res = await call('run-history', { id: idA, limit: 0 })
assert.equal(res.payload.value.limit, 1)
res = await call('run-history', { id: idA, limit: 'x' })
assert.equal(res.payload.value.limit, 20)
res = await call('run-history', { id: idA, limit: 100 })
assert.equal(res.payload.value.limit, 50)

// 8. Invalid explicit id -> 400.
res = await call('run-history', { id: 'bad id!' })
assert.equal(res.status, 400)
assert.equal(res.payload.error.code, 'INVALID_APP_ID')

// 9. Oversized input is truncated with the documented suffix.
res = await call('run', { id: idA, workflow: fastWf, input: 'x'.repeat(5000) })
assert.equal(res.status, 200)
res = await call('run-history', { id: idA, limit: 1 })
const truncated = res.payload.value.runs[0]
assert.ok(truncated.input.endsWith('\n…（已截断）'), 'truncation suffix present')
assert.ok(truncated.input.length <= 4000 + '\n…（已截断）'.length)

// 10. A corrupt history file yields an empty list (no crash) and is quarantined.
await writeFile(join(dataDir, 'runs', `${idA}.json`), '{ definitely not json', 'utf8')
res = await call('run-history', { id: idA })
assert.equal(res.status, 200)
assert.deepEqual(res.payload.value.runs, [])
assert.equal(res.payload.value.total, 0)
const runsFiles = await readdir(join(dataDir, 'runs'))
assert.ok(runsFiles.some((file) => file.startsWith(`${idA}.invalid-`)), 'corrupt file quarantined')
res = await call('run', { id: idA, workflow: fastWf, input: 'post-corrupt' })
assert.equal(res.status, 200)
res = await call('run-history', { id: idA })
assert.equal(res.payload.value.total, 1)
assert.equal(res.payload.value.runs[0].input, 'post-corrupt')

// Cleanup.
for (const dispose of disposers) dispose()
assert.equal(route, null)
await rm(dataDir, { recursive: true, force: true })
console.log('[run-history-smoke] OK: recording (run/stream, success/error), ordering, limits, cap, clear, isolation, delete cleanup, truncation and corrupt-file tolerance verified')