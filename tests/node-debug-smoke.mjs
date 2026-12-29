// Node-debug ("run to this node") smoke test: preview runs via args.stopAtNodeId
// on /run and /run-stream. Verifies early stop semantics (steps/stoppedAt/output),
// event order without downstream nodes, PREVIEW_TARGET_NOT_FOUND /
// PREVIEW_TARGET_NOT_REACHED error paths, invalid stopAtNodeId rejection, and
// that preview runs never write run history while normal runs still do.
import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Readable } from 'node:stream'
import { fileURLToPath, pathToFileURL } from 'node:url'

const pluginPath = fileURLToPath(new URL('../lib/index.js', import.meta.url))
const { apply } = await import(pathToFileURL(pluginPath).href)

const dataDir = await mkdtemp(join(tmpdir(), 'workflow-canvas-node-debug-'))
const disposers = []
let route = null

const fakeLlm = {
  listProviders() {
    return [{ id: 'test-provider', name: 'Test Provider' }]
  },
  async listModels() {
    return [{ id: 'test-model', name: 'Test Model' }]
  },
  async *stream(options) {
    for (const delta of ['Hello ', 'from ', 'fake model']) {
      yield { type: 'text-delta', index: 0, text: delta }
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

// 开始 -> LLM -> 结束
const basicWf = wf('basic', [
  node('start_1', 'start', '开始', { input: 'hello' }),
  node('llm_1', 'llm', 'LLM', { prompt: '{{input}}' }),
  node('end_1', 'end', '结束'),
], [edge('start_1', 'llm_1'), edge('llm_1', 'end_1')])

// 开始 -> if-else -> (true: T / false: F) -> 结束；input 'yes' 走 true 分支。
const branchWf = wf('branch', [
  node('s', 'start', '开始', { input: 'yes' }),
  node('c', 'if-else', '条件', { logic: 'and', conditions: [{ left: '{{input}}', operator: 'equals', right: 'yes' }] }),
  node('t', 'template-transform', '真分支', { template: 'TRUE {{input}}' }),
  node('f', 'template-transform', '假分支', { template: 'FALSE {{input}}' }),
  node('e', 'end', '结束'),
], [
  edge('s', 'c'),
  edge('c', 't', 'true'),
  edge('c', 'f', 'false'),
  edge('t', 'e'),
  edge('f', 'e'),
])

// 1. /run stops after the LLM node: only start+llm steps, stoppedAt set, end never runs.
let res = await call('run', { workflow: basicWf, stopAtNodeId: 'llm_1' })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.ok, true)
const previewRun = res.payload.value
assert.deepEqual(previewRun.steps.map((step) => step.nodeId), ['start_1', 'llm_1'], 'end node must not execute')
assert.equal(previewRun.stoppedAt, 'llm_1')
assert.equal(previewRun.output, 'Hello from fake model')
assert.equal(previewRun.usage.totalTokens, 7)

// 2. /run-stream preview: event order without downstream nodes; run-end result matches /run.
res = await call('run-stream', { workflow: basicWf, stopAtNodeId: 'llm_1' })
assert.equal(res.status, 200)
assert.equal(res.headers['Content-Type'], 'application/x-ndjson; charset=utf-8')
assert.ok(res.ended)
const events = parseEvents(res)
assert.deepEqual(events.map((event) => event.type), [
  'run-start',
  'node-start', 'node-end',
  'node-start', 'node-token', 'node-token', 'node-token', 'node-end',
  'run-end',
], 'no end-node events after the stop')
const nodeStarts = events.filter((event) => event.type === 'node-start')
assert.deepEqual(nodeStarts.map((event) => event.nodeId), ['start_1', 'llm_1'])
assert.deepEqual(nodeStarts.map((event) => event.index), [1, 2])
const runEnd = events[events.length - 1]
assert.equal(runEnd.type, 'run-end')
assert.equal(runEnd.result.stoppedAt, 'llm_1')
assert.equal(runEnd.result.output, previewRun.output)
assert.deepEqual(
  runEnd.result.steps.map((step) => ({ nodeId: step.nodeId, output: step.output })),
  previewRun.steps.map((step) => ({ nodeId: step.nodeId, output: step.output })),
  'event result matches the /run result',
)

// 3. stopAt = start: only the start node runs.
res = await call('run', { workflow: basicWf, input: 'ping', stopAtNodeId: 'start_1' })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.steps.length, 1)
assert.equal(res.payload.value.steps[0].nodeId, 'start_1')
assert.equal(res.payload.value.stoppedAt, 'start_1')
assert.equal(res.payload.value.output, 'ping')

// 4. stopAt = end: all nodes run, stoppedAt is the end id (early stop, not a normal finish).
res = await call('run', { workflow: basicWf, stopAtNodeId: 'end_1' })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.deepEqual(res.payload.value.steps.map((step) => step.nodeId), ['start_1', 'llm_1', 'end_1'])
assert.equal(res.payload.value.stoppedAt, 'end_1')

// 5. Unknown target id: /run -> 400 JSON; /run-stream -> run-start then in-band run-error.
res = await call('run', { workflow: basicWf, stopAtNodeId: 'nope' })
assert.equal(res.status, 400)
assert.equal(res.payload.ok, false)
assert.equal(res.payload.error.code, 'PREVIEW_TARGET_NOT_FOUND')
assert.match(res.payload.error.message, /目标节点不存在/)
assert.equal(res.headers['Content-Type'], 'application/json; charset=utf-8')

res = await call('run-stream', { workflow: basicWf, stopAtNodeId: 'nope' })
assert.equal(res.status, 200, 'the stream had already started when runWorkflow threw')
const notFoundEvents = parseEvents(res)
assert.deepEqual(notFoundEvents.map((event) => event.type), ['run-start', 'run-error'])
assert.equal(notFoundEvents[1].error.code, 'PREVIEW_TARGET_NOT_FOUND')
assert.ok(res.ended)

// 6. if-else: target on the unselected branch -> PREVIEW_TARGET_NOT_REACHED;
//    target on the selected branch stops normally.
res = await call('run', { workflow: branchWf, stopAtNodeId: 'f' })
assert.equal(res.status, 400)
assert.equal(res.payload.error.code, 'PREVIEW_TARGET_NOT_REACHED')
assert.match(res.payload.error.message, /未选中的分支/)

res = await call('run-stream', { workflow: branchWf, stopAtNodeId: 'f' })
assert.equal(res.status, 200)
const notReachedEvents = parseEvents(res)
// Real path s -> c -> t -> e runs fully (target 'f' is on the false branch);
// the End node's node-end is followed by run-error instead of run-end.
assert.deepEqual(notReachedEvents.map((event) => event.type), [
  'run-start',
  'node-start', 'node-end',
  'node-start', 'node-end',
  'node-start', 'node-end',
  'node-start', 'node-end',
  'run-error',
])
assert.equal(notReachedEvents[notReachedEvents.length - 1].error.code, 'PREVIEW_TARGET_NOT_REACHED')
assert.equal(notReachedEvents.filter((event) => event.type === 'run-end').length, 0, 'no run-end on not-reached')

res = await call('run', { workflow: branchWf, stopAtNodeId: 't' })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.deepEqual(res.payload.value.steps.map((step) => step.nodeId), ['s', 'c', 't'])
assert.equal(res.payload.value.steps[1].branch, 'true')
assert.equal(res.payload.value.stoppedAt, 't')
assert.equal(res.payload.value.output, 'TRUE yes')

// 7. Invalid stopAtNodeId values are rejected before execution / stream headers.
for (const bad of ['', 123, {}]) {
  res = await call('run', { workflow: basicWf, stopAtNodeId: bad })
  assert.equal(res.status, 400, `stopAtNodeId=${JSON.stringify(bad)}`)
  assert.equal(res.payload.error.code, 'INVALID_REQUEST')
  res = await call('run-stream', { workflow: basicWf, stopAtNodeId: bad })
  assert.equal(res.status, 400, `stream stopAtNodeId=${JSON.stringify(bad)}`)
  assert.equal(res.payload.error.code, 'INVALID_REQUEST')
  assert.equal(res.headers['Content-Type'], 'application/json; charset=utf-8', 'no NDJSON headers for invalid preview target')
  assert.equal(res.chunks.length, 0)
}

// 8. Preview runs never write run history; normal runs still do.
res = await call('run-history')
assert.equal(res.payload.value.total, 0, 'history starts empty')
await call('run', { workflow: basicWf, stopAtNodeId: 'llm_1' })
await call('run-stream', { workflow: basicWf, stopAtNodeId: 'llm_1' })
await call('run', { workflow: basicWf, stopAtNodeId: 'nope' })
await call('run-stream', { workflow: branchWf, stopAtNodeId: 'f' })
res = await call('run-history')
assert.equal(res.payload.value.total, 0, 'preview runs (success and error) must not be recorded')

res = await call('run', { workflow: basicWf, input: 'normal question' })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.stoppedAt, undefined, 'normal run has no stoppedAt')
res = await call('run-history')
assert.equal(res.payload.value.total, 1, 'exactly the normal run is recorded')
const record = res.payload.value.runs[0]
assert.equal(record.status, 'success')
assert.equal(record.source, 'run')
assert.equal(record.input, 'normal question')
assert.equal(record.result.steps.length, 3)
assert.equal(record.result.stoppedAt, undefined)

// 9. Old 4/5-argument runWorkflow callers stay compatible: a plain /run with
//    no stopAtNodeId behaves exactly as before (covered end-to-end above, plus
//    the existing host/stream/history smoke tests exercise the old signature).
res = await call('run', { workflow: basicWf })
assert.equal(res.status, 200)
assert.equal(res.payload.value.steps.length, 3)
assert.equal(res.payload.value.stoppedAt, undefined)

// Cleanup.
for (const dispose of disposers) dispose()
assert.equal(route, null)
await rm(dataDir, { recursive: true, force: true })
console.log('[node-debug-smoke] OK: preview stop semantics, event order, error codes, history skipping and old-signature compatibility verified')