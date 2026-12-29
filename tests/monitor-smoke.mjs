// Monitor smoke test: aggregated /workflow-canvas/monitor stats (P2).
// Verifies the empty-store shape, limit clamping, totals/per-app aggregation
// (success/error/cancelled/tokens/ms), app & recent ordering, preview
// normalization/truncation, runs-only apps, corrupt-file tolerance, strict
// read-only behaviour, and delete cleanup.
import assert from 'node:assert/strict'
import { mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Readable } from 'node:stream'
import { fileURLToPath, pathToFileURL } from 'node:url'

const pluginPath = fileURLToPath(new URL('../lib/index.js', import.meta.url))
const { apply } = await import(pathToFileURL(pluginPath).href)

const dataDir = await mkdtemp(join(tmpdir(), 'workflow-canvas-monitor-'))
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

/** Snapshot every file under dir as sorted [relativePath, content] pairs. */
async function snapshotDir(dir) {
  const out = []
  async function walk(current, prefix) {
    let entries
    try { entries = await readdir(current, { withFileTypes: true }) } catch { return }
    for (const entry of entries) {
      const rel = prefix === '' ? entry.name : `${prefix}/${entry.name}`
      if (entry.isDirectory()) await walk(join(current, entry.name), rel)
      else out.push([rel, await readFile(join(current, entry.name), 'utf8')])
    }
  }
  await walk(dir, '')
  return out.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0))
}

const iso = (ms) => new Date(ms).toISOString()

// 1. Empty store: totals zero/null, virtual default app, empty recent, retention 20.
const beforeEmpty = await snapshotDir(dataDir)
let res = await call('monitor')
assert.equal(res.status, 200)
assert.equal(res.payload.ok, true)
let value = res.payload.value
assert.ok(Number.isFinite(Date.parse(value.generatedAt)), 'generatedAt is an ISO timestamp')
assert.equal(value.retention.perAppLimit, 20)
assert.deepEqual(value.totals, {
  apps: 1,
  appsWithRuns: 0,
  runs: 0,
  success: 0,
  error: 0,
  cancelled: 0,
  successRate: null,
  totalMs: 0,
  avgMs: null,
  inputTokens: 0,
  outputTokens: 0,
  totalTokens: 0,
})
assert.equal(value.apps.length, 1)
assert.equal(value.apps[0].appId, 'default')
assert.equal(typeof value.apps[0].appName, 'string')
assert.ok(value.apps[0].appName !== '')
assert.equal(value.apps[0].runs, 0)
assert.equal(value.apps[0].successRate, null)
assert.equal(value.apps[0].avgMs, null)
assert.equal(value.apps[0].lastRunAt, null)
assert.deepEqual(value.recent, [])
assert.deepEqual(await snapshotDir(dataDir), beforeEmpty, '/monitor must not touch data files on an empty store')
// limit clamping is accepted on an empty store too (invalid -> 20, 0 -> 1, 100 -> 50).
assert.equal((await call('monitor', { limit: 'x' })).payload.ok, true)
assert.equal((await call('monitor', { limit: 0 })).payload.ok, true)
assert.equal((await call('monitor', { limit: 100 })).payload.ok, true)

// 2. Build data: apps via /create, runs via /run (fake LLM), plus hand-written
//    history files for cancelled runs, runs-only apps and ordering/preview cases.
res = await call('create', { name: 'App A' })
assert.equal(res.status, 200)
const idA = res.payload.value.id
res = await call('create', { name: 'App B' })
assert.equal(res.status, 200)
const idB = res.payload.value.id
res = await call('create', { name: 'App C' })
assert.equal(res.status, 200)
const idC = res.payload.value.id

res = await call('run', { id: idA, input: 'a1' })
assert.equal(res.status, 200, JSON.stringify(res.payload))
res = await call('run', { id: idA, input: 'a2' })
assert.equal(res.status, 200, JSON.stringify(res.payload))
llmShouldFail = true
res = await call('run', { id: idA, input: 'a3' })
assert.equal(res.status, 502)
llmShouldFail = false
res = await call('run', { id: idB, input: 'b1' })
assert.equal(res.status, 200, JSON.stringify(res.payload))

// Inject a cancelled run (RUN_CANCELLED) into App A's history directly.
const cancelStarted = iso(Date.now() + 5)
const historyFile = join(dataDir, 'runs', `${idA}.json`)
const history = JSON.parse(await readFile(historyFile, 'utf8'))
history.runs.unshift({
  id: 'run-cancelled-1',
  appId: idA,
  appName: 'App A',
  input: 'cancelled input',
  status: 'error',
  source: 'stream',
  startedAt: cancelStarted,
  finishedAt: iso(Date.now() + 1500),
  ms: 1234,
  error: { message: '用户   取消 运行', code: 'RUN_CANCELLED' },
  // usage without outputTokens/totalTokens exercises the input+output fallback.
  result: { output: '', steps: [], usage: { inputTokens: 5 } },
})
await writeFile(historyFile, JSON.stringify(history, null, 2), 'utf8')

const T0 = Date.now()
// Runs-only app: has a history file but no index entry / workflow file.
await writeFile(join(dataDir, 'runs', 'orphanapp.json'), JSON.stringify({
  version: 1,
  runs: [{
    id: 'run-orphan-1', appId: 'orphanapp', appName: 'Zeta App', input: 'o1',
    status: 'success', source: 'run',
    startedAt: iso(T0 - 20 * 3600_000), finishedAt: iso(T0 - 20 * 3600_000 + 500), ms: 500,
    result: { output: 'orphan output', steps: [] },
  }],
}, null, 2), 'utf8')

// Ordering/preview/cancelled cases with controlled timestamps.
await writeFile(join(dataDir, 'runs', 'orderapp.json'), JSON.stringify({
  version: 1,
  runs: [
    {
      id: 'run-order-5', appId: 'orderapp', appName: 'Order App', input: 'q5',
      status: 'success', source: 'run',
      startedAt: iso(T0 - 3600_000), finishedAt: iso(T0 - 3600_000 + 500), ms: 500,
      result: { output: '  multi\n   space   text  ', steps: [] },
    },
    {
      id: 'run-order-4', appId: 'orderapp', appName: 'Order App', input: 'q4',
      status: 'success', source: 'run',
      startedAt: iso(T0 - 2 * 3600_000), finishedAt: iso(T0 - 2 * 3600_000 + 600), ms: 600,
      result: { output: 'x'.repeat(200), steps: [] },
    },
    {
      id: 'run-order-3', appId: 'orderapp', appName: 'Order App', input: 'q3',
      status: 'error', source: 'stream',
      startedAt: iso(T0 - 3 * 3600_000), finishedAt: iso(T0 - 3 * 3600_000 + 700), ms: 700,
      error: { message: '运行已取消', code: 'RUN_CANCELLED' },
    },
    {
      id: 'run-order-2', appId: 'orderapp', appName: 'Order App', input: 'q2',
      status: 'error', source: 'run',
      startedAt: iso(T0 - 4 * 3600_000), finishedAt: iso(T0 - 4 * 3600_000 + 800), ms: 800,
      error: { message: 'boom', code: 'NODE_FAIL' },
    },
    {
      id: 'run-order-1', appId: 'orderapp', appName: 'Order App', input: 'q1',
      status: 'success', source: 'run',
      startedAt: iso(T0 - 5 * 3600_000), finishedAt: iso(T0 - 5 * 3600_000 + 900), ms: 900,
      // usage without totalTokens exercises the input+output fallback.
      result: { output: 'first', steps: [], usage: { inputTokens: 10, outputTokens: 20 } },
    },
  ],
}, null, 2), 'utf8')

// 55 records so limit clamping (50) and the default (20) are observable.
const manyRuns = []
for (let i = 0; i < 55; i++) {
  const at = T0 - 10 * 3600_000 - i * 1000
  manyRuns.push({
    id: `run-m-${i}`, appId: 'manyapp', appName: 'Many App', input: `m${i}`,
    status: 'success', source: 'run',
    startedAt: iso(at), finishedAt: iso(at + 100), ms: 100,
  })
}
await writeFile(join(dataDir, 'runs', 'manyapp.json'), JSON.stringify({ version: 1, runs: manyRuns }, null, 2), 'utf8')

// A corrupt history file must be treated as empty without failing /monitor.
await writeFile(join(dataDir, 'runs', 'corruptapp.json'), '{ definitely not json', 'utf8')

// 3. Aggregation correctness.
res = await call('monitor')
assert.equal(res.status, 200)
value = res.payload.value
const apps = value.apps
const byId = Object.fromEntries(apps.map((a) => [a.appId, a]))
// Ordering: runs desc, then appName asc ('App B' < 'Zeta App'), then appId asc.
assert.deepEqual(apps.map((a) => a.appId), ['manyapp', 'orderapp', idA, idB, 'orphanapp', idC])

const t = value.totals
assert.equal(t.apps, 6)
assert.equal(t.appsWithRuns, 5)
assert.equal(t.runs, 66)
assert.equal(t.success, 62)
assert.equal(t.error, 4)
assert.equal(t.cancelled, 2)
assert.ok(Math.abs(t.successRate - 62 / 66) < 1e-12, 'totals.successRate = success/runs')
assert.equal(t.totalMs, apps.reduce((sum, a) => sum + a.totalMs, 0))
assert.ok(Math.abs(t.avgMs - t.totalMs / 66) < 1e-9)
// Tokens: A = 2 fake runs (3/4/7) + cancelled (input 5, total fallback 5);
// B = 3/4/7; orderapp = 10/20 with total fallback 30; others 0.
assert.equal(t.inputTokens, 24)
assert.equal(t.outputTokens, 32)
assert.equal(t.totalTokens, 56)

assert.equal(byId[idA].appName, 'App A')
assert.equal(byId[idA].runs, 4)
assert.equal(byId[idA].success, 2)
assert.equal(byId[idA].error, 2)
assert.equal(byId[idA].cancelled, 1)
assert.equal(byId[idA].successRate, 0.5)
assert.equal(byId[idA].inputTokens, 11)
assert.equal(byId[idA].outputTokens, 8)
assert.equal(byId[idA].totalTokens, 19)
assert.equal(byId[idA].lastRunAt, cancelStarted, 'lastRunAt is the newest startedAt')

const order = byId['orderapp']
assert.equal(order.runs, 5)
assert.equal(order.success, 3)
assert.equal(order.error, 2)
assert.equal(order.cancelled, 1)
assert.equal(order.successRate, 0.6)
assert.equal(order.totalMs, 3500)
assert.equal(order.avgMs, 700)
assert.equal(order.lastRunAt, iso(T0 - 3600_000))
assert.equal(order.inputTokens, 10)
assert.equal(order.outputTokens, 20)
assert.equal(order.totalTokens, 30)

assert.equal(byId[idB].runs, 1)
assert.equal(byId[idB].successRate, 1)
assert.equal(byId[idB].inputTokens, 3)
assert.equal(byId[idB].outputTokens, 4)
assert.equal(byId[idB].totalTokens, 7)
assert.ok(byId[idB].lastRunAt !== null)

assert.equal(byId['orphanapp'].runs, 1)
assert.equal(byId['orphanapp'].appName, 'Zeta App', 'runs-only app name comes from its newest record')

assert.equal(byId[idC].runs, 0)
assert.equal(byId[idC].appName, 'App C')
assert.equal(byId[idC].successRate, null)
assert.equal(byId[idC].avgMs, null)
assert.equal(byId[idC].lastRunAt, null)

assert.equal(byId['manyapp'].runs, 55)
assert.equal(byId['manyapp'].avgMs, 100)
assert.equal(byId['manyapp'].lastRunAt, iso(T0 - 10 * 3600_000))

// 4. recent: newest first, default limit 20, preview rules, cancelled/errorCode.
assert.equal(value.recent.length, 20)
for (let i = 1; i < value.recent.length; i++) {
  assert.ok(value.recent[i - 1].startedAt >= value.recent[i].startedAt, 'recent is newest-first')
}
assert.equal(value.recent[0].id, 'run-cancelled-1', 'the injected cancelled run is newest')
const cancelledEntry = value.recent[0]
assert.equal(cancelledEntry.appId, idA)
assert.equal(cancelledEntry.appName, 'App A')
assert.equal(cancelledEntry.status, 'error')
assert.equal(cancelledEntry.cancelled, true)
assert.equal(cancelledEntry.errorCode, 'RUN_CANCELLED')
assert.equal(cancelledEntry.preview, '用户 取消 运行', 'whitespace flattened and trimmed')
assert.equal(cancelledEntry.ms, 1234)

const order5 = value.recent.find((r) => r.id === 'run-order-5')
assert.equal(order5.preview, 'multi space text')
assert.equal(order5.cancelled, false)
assert.equal(order5.errorCode, undefined, 'errorCode only present for error records')
const order4 = value.recent.find((r) => r.id === 'run-order-4')
assert.equal(order4.preview.length, 141, 'preview truncated to 140 chars + …')
assert.ok(order4.preview.endsWith('…'))
const order3 = value.recent.find((r) => r.id === 'run-order-3')
assert.equal(order3.cancelled, true)
assert.equal(order3.errorCode, 'RUN_CANCELLED')
assert.equal(order3.preview, '运行已取消')
const order2 = value.recent.find((r) => r.id === 'run-order-2')
assert.equal(order2.cancelled, false)
assert.equal(order2.errorCode, 'NODE_FAIL')
assert.ok(value.recent.some((r) => r.appId === idA && r.status === 'success' && r.preview === 'Hello from fake model'))

// limit behaviour: 3 -> 3, 50 -> 50, 100 clamps to 50, 0 clamps to 1, 'x' -> 20.
assert.equal((await call('monitor', { limit: 3 })).payload.value.recent.length, 3)
assert.equal((await call('monitor', { limit: 50 })).payload.value.recent.length, 50)
assert.equal((await call('monitor', { limit: 100 })).payload.value.recent.length, 50, 'limit clamps to 50')
assert.equal((await call('monitor', { limit: 0 })).payload.value.recent.length, 1, 'limit clamps to 1')
assert.equal((await call('monitor', { limit: 'x' })).payload.value.recent.length, 20, 'invalid limit falls back to 20')

// 5. Read-only: /monitor leaves every data file byte-identical and does not
//    quarantine the corrupt history file.
const beforeMonitor = await snapshotDir(dataDir)
res = await call('monitor')
assert.equal(res.status, 200)
assert.equal(res.payload.ok, true)
assert.equal(res.payload.value.apps.some((a) => a.appId === 'corruptapp'), false, 'corrupt history contributes no runs')
assert.deepEqual(await snapshotDir(dataDir), beforeMonitor, '/monitor leaves every data file untouched')
const runsFiles = await readdir(join(dataDir, 'runs'))
assert.ok(runsFiles.includes('corruptapp.json'), 'corrupt file is not quarantined by /monitor')
assert.equal(await readFile(join(dataDir, 'runs', 'corruptapp.json'), 'utf8'), '{ definitely not json')

// 6. Delete cleanup: deleted apps disappear from the stats.
res = await call('delete', { id: idC })
assert.equal(res.status, 200)
res = await call('monitor')
assert.equal(res.payload.value.apps.some((a) => a.appId === idC), false)
assert.equal(res.payload.value.totals.apps, 5)
res = await call('delete', { id: idB })
assert.equal(res.status, 200)
res = await call('monitor')
assert.equal(res.payload.value.apps.some((a) => a.appId === idB), false)
assert.equal(res.payload.value.totals.runs, 65)
assert.equal(res.payload.value.recent.some((r) => r.appId === idB), false)

// Cleanup.
for (const dispose of disposers) dispose()
assert.equal(route, null)
await rm(dataDir, { recursive: true, force: true })
console.log('[monitor-smoke] OK: empty shape, limit clamping, totals/per-app aggregation (cancelled-in-error, token fallbacks), ordering, previews, runs-only apps, corrupt tolerance, read-only guarantee and delete cleanup verified')