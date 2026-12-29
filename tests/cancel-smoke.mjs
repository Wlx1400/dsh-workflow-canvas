// Cancel smoke test: client-disconnect cancellation on /run-stream.
// Verifies: pre-aborted signal -> immediate RUN_CANCELLED (no node events, no
// LLM call); mid-stream disconnect -> LLM stream stops early, no run-end,
// in-band run-error RUN_CANCELLED, history records status:'error' with
// code RUN_CANCELLED (source 'stream'); normal streams and /run stay intact;
// preview runs are never recorded even when cancelled; the signal reaches the
// LLM service as an AbortSignal that flips to aborted.
import assert from 'node:assert/strict'
import { EventEmitter } from 'node:events'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Readable } from 'node:stream'
import { fileURLToPath, pathToFileURL } from 'node:url'

const pluginPath = fileURLToPath(new URL('../lib/index.js', import.meta.url))
const { apply } = await import(pathToFileURL(pluginPath).href)

const dataDir = await mkdtemp(join(tmpdir(), 'workflow-canvas-cancel-'))
const disposers = []
let route = null

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

const TOTAL_DELTAS = 10
let llmCalls = 0
let lastStreamOptions = undefined
let slowDeltas = false

const fakeLlm = {
  listProviders() {
    return [{ id: 'test-provider', name: 'Test Provider' }]
  },
  async listModels() {
    return [{ id: 'test-model', name: 'Test Model' }]
  },
  async *stream(options) {
    llmCalls += 1
    lastStreamOptions = options
    for (let i = 0; i < TOTAL_DELTAS; i++) {
      if (options.signal?.aborted) {
        yield { type: 'finish', reason: { kind: 'aborted' } }
        return
      }
      yield { type: 'text-delta', index: 0, text: `d${i} ` }
      if (slowDeltas) await sleep(40)
    }
    yield { type: 'usage', usage: { inputTokens: 3, outputTokens: 4, totalTokens: 7 } }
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

apply(fakeCtx, { dataDir, requestTimeoutMs: 30_000 })
assert.ok(route, 'route registered')

// Fake response backed by EventEmitter so the handler can attach 'close'.
// `closeOnWriteHead` simulates a connection that is already gone before the
// run starts (synchronous close => the signal is aborted on engine entry).
// `end()` mirrors Node: 'close' also fires after a normal finish; the
// handler must ignore it via its responseFinished flag.
function makeRes({ closeOnWriteHead = false } = {}) {
  const res = new EventEmitter()
  res.status = 0
  res.headers = undefined
  res.chunks = []
  res.payload = undefined
  res.ended = false
  res.writeHead = (status, hdrs) => {
    res.status = status
    res.headers = hdrs
    if (closeOnWriteHead) res.emit('close')
  }
  res.write = (text) => { res.chunks.push(String(text)); return true }
  res.end = (text) => {
    res.ended = true
    if (text !== undefined) res.payload = JSON.parse(text)
    setImmediate(() => res.emit('close'))
  }
  return res
}

function makeReq(endpoint, args) {
  const body = Buffer.from(JSON.stringify({ args }))
  const req = Readable.from([body])
  req.method = 'POST'
  req.url = `/workflow-canvas/${endpoint}`
  req.headers = { 'content-type': 'application/json', 'sec-fetch-site': 'same-origin' }
  return req
}

async function call(endpoint, args = {}) {
  const res = makeRes()
  await route.handler(makeReq(endpoint, args), res)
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

const threeNodeWf = (name) => wf(name, [
  node('s', 'start', '开始', { input: 'go' }),
  node('l', 'llm', 'LLM', { prompt: '{{input}}' }),
  node('e', 'end', '结束'),
], [edge('s', 'l'), edge('l', 'e')])

async function historyOf(appId) {
  const res = await call('run-history', { id: appId, limit: 10 })
  assert.equal(res.status, 200, JSON.stringify(res.payload))
  assert.equal(res.payload.ok, true)
  return res.payload.value.runs
}

// 1. Mid-stream cancel: disconnect ~60ms into a slow LLM stream.
slowDeltas = true
const callsBeforeCancel = llmCalls
let cancelledRes = makeRes()
const cancelledDone = route.handler(makeReq('run-stream', { id: 'cancel-app', workflow: threeNodeWf('cancel') }), cancelledRes)
await sleep(60)
cancelledRes.emit('close')
const cancelledOutcome = await Promise.race([
  cancelledDone.then(() => 'done'),
  sleep(5_000).then(() => 'timeout'),
])
assert.equal(cancelledOutcome, 'done', 'handler must settle promptly after disconnect')
slowDeltas = false

let events = parseEvents(cancelledRes)
assert.equal(events[0].type, 'run-start')
const tokens = events.filter((event) => event.type === 'node-token')
assert.ok(tokens.length > 0 && tokens.length < TOTAL_DELTAS, `stream stopped early: ${tokens.length} of ${TOTAL_DELTAS} deltas`)
assert.equal(events.filter((event) => event.type === 'run-end').length, 0, 'no run-end on cancel')
const lastEvent = events[events.length - 1]
assert.equal(lastEvent.type, 'run-error')
assert.equal(lastEvent.error.code, 'RUN_CANCELLED')
assert.ok(cancelledRes.ended)
assert.equal(llmCalls, callsBeforeCancel + 1, 'exactly one LLM call started')
assert.ok(lastStreamOptions.signal instanceof AbortSignal, 'LLM received an AbortSignal')
assert.equal(lastStreamOptions.signal.aborted, true, 'the signal reached the LLM aborted')

let runs = await historyOf('cancel-app')
assert.equal(runs.length, 1)
assert.equal(runs[0].status, 'error')
assert.equal(runs[0].source, 'stream')
assert.equal(runs[0].error.code, 'RUN_CANCELLED')
assert.equal(runs[0].result, undefined)

// 2. Normal stream is unaffected (no disconnect; end() still emits 'close',
//    which the responseFinished guard must ignore).
const normalRes = makeRes()
await route.handler(makeReq('run-stream', { id: 'ok-app', workflow: threeNodeWf('ok') }), normalRes)
events = parseEvents(normalRes)
assert.equal(events[events.length - 1].type, 'run-end')
assert.equal(events.filter((event) => event.type === 'node-token').length, TOTAL_DELTAS)
assert.equal(events.filter((event) => event.type === 'run-error').length, 0)
runs = await historyOf('ok-app')
assert.equal(runs.length, 1)
assert.equal(runs[0].status, 'success')
assert.equal(runs[0].result.output, Array.from({ length: TOTAL_DELTAS }, (_, i) => `d${i} `).join(''))

// 3. /run keeps its JSON contract and never receives a signal.
const runRes = await call('run', { id: 'run-app', workflow: threeNodeWf('run') })
assert.equal(runRes.status, 200)
assert.equal(runRes.payload.ok, true)
assert.equal(runRes.payload.value.steps.length, 3)
runs = await historyOf('run-app')
assert.equal(runs.length, 1)
assert.equal(runs[0].status, 'success')

// 4. Preview + cancel: cancellation wins, and previews are never recorded.
slowDeltas = true
const previewRes = makeRes()
const previewDone = route.handler(
  makeReq('run-stream', { id: 'preview-app', workflow: threeNodeWf('preview'), stopAtNodeId: 'l' }),
  previewRes,
)
await sleep(60)
previewRes.emit('close')
const previewOutcome = await Promise.race([
  previewDone.then(() => 'done'),
  sleep(5_000).then(() => 'timeout'),
])
assert.equal(previewOutcome, 'done')
slowDeltas = false
events = parseEvents(previewRes)
assert.equal(events[events.length - 1].type, 'run-error')
assert.equal(events[events.length - 1].error.code, 'RUN_CANCELLED')
runs = await historyOf('preview-app')
assert.equal(runs.length, 0, 'a cancelled preview must not be recorded')

// 4b. Preview without cancel keeps its stoppedAt semantics.
const previewOkRes = makeRes()
await route.handler(
  makeReq('run-stream', { id: 'preview-ok-app', workflow: threeNodeWf('preview-ok'), stopAtNodeId: 'l' }),
  previewOkRes,
)
events = parseEvents(previewOkRes)
assert.equal(events[events.length - 1].type, 'run-end')
assert.equal(events[events.length - 1].result.stoppedAt, 'l')
runs = await historyOf('preview-ok-app')
assert.equal(runs.length, 0)

// 5. Pre-cancel: connection gone before execution -> RUN_CANCELLED on engine
//    entry with no node events and no LLM call.
const callsBeforePre = llmCalls
const preRes = makeRes({ closeOnWriteHead: true })
await route.handler(makeReq('run-stream', { id: 'pre-app', workflow: threeNodeWf('pre') }), preRes)
events = parseEvents(preRes)
assert.deepEqual(events.map((event) => event.type), ['run-error'], 'no run-start/node events after a pre-aborted signal')
assert.equal(events[0].error.code, 'RUN_CANCELLED')
assert.equal(llmCalls, callsBeforePre, 'the LLM node never ran')
runs = await historyOf('pre-app')
assert.equal(runs.length, 1)
assert.equal(runs[0].status, 'error')
assert.equal(runs[0].error.code, 'RUN_CANCELLED')

// 6. Cleanup.
for (const dispose of disposers) dispose()
assert.equal(route, null)
await rm(dataDir, { recursive: true, force: true })
console.log('[cancel-smoke] OK: pre-cancel, mid-stream disconnect, signal pass-through, history RUN_CANCELLED, preview isolation and normal-run compatibility verified')