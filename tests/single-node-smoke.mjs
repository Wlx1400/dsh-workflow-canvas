// Single-node run ("run only this node") smoke test: args.onlyNodeId on
// /run-stream (and /run rejection). Verifies the one-node event contract
// (run-start -> node-start(index 1) -> node-token* -> node-end -> run-end),
// input override vs Start default, non-LLM nodes, NODE_NOT_FOUND /
// INVALID_REQUEST / mutual-exclusion error paths, that single-node runs never
// write run history while normal runs still do, mid-stream disconnect
// cancellation, node failures, and /run + preview regression.
//
// Note: the pre-cancelled-signal path (runSingleNode throws RUN_CANCELLED
// without events) is identical to the engine's first check and is not directly
// reachable through the HTTP bundle (the handler always creates a fresh
// AbortController); the mid-stream close test below exercises the real
// cancel path end-to-end.
import assert from 'node:assert/strict'
import { EventEmitter } from 'node:events'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Readable } from 'node:stream'
import { fileURLToPath, pathToFileURL } from 'node:url'

const pluginPath = fileURLToPath(new URL('../lib/index.js', import.meta.url))
const { apply } = await import(pathToFileURL(pluginPath).href)

const dataDir = await mkdtemp(join(tmpdir(), 'workflow-canvas-single-node-'))
const disposers = []
let route = null
let llmShouldFail = false
let llmDelayMs = 0
let lastPrompt = ''
const DELTAS = ['Hello ', 'from ', 'fake model']

const fakeLlm = {
  listProviders() {
    return [{ id: 'test-provider', name: 'Test Provider' }]
  },
  async listModels() {
    return [{ id: 'test-model', name: 'Test Model' }]
  },
  async *stream(options) {
    lastPrompt = options.messages?.[0]?.content?.[0]?.text ?? ''
    const signal = options.signal
    if (signal?.aborted) {
      yield { type: 'finish', reason: { kind: 'aborted' } }
      return
    }
    if (llmDelayMs > 0) await new Promise((resolve) => setTimeout(resolve, llmDelayMs))
    for (const delta of DELTAS) {
      if (signal?.aborted) {
        yield { type: 'finish', reason: { kind: 'aborted' } }
        return
      }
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

function makeRes() {
  // EventEmitter-backed fake so the handler's close->abort wiring is exercised.
  const res = new EventEmitter()
  res.status = 0
  res.headers = undefined
  res.chunks = []
  res.payload = undefined
  res.ended = false
  res.writableEnded = false
  res.writeHead = function (status, hdrs) { this.status = status; this.headers = hdrs }
  res.write = function (text) { this.chunks.push(String(text)); return true }
  res.end = function (text) {
    this.ended = true
    this.writableEnded = true
    if (text !== undefined) this.payload = JSON.parse(text)
  }
  return res
}

async function call(endpoint, args = {}, opts = {}) {
  const body = Buffer.from(JSON.stringify({ args }))
  const req = Readable.from([body])
  req.method = 'POST'
  req.url = `/workflow-canvas/${endpoint}`
  req.headers = { 'content-type': 'application/json', 'sec-fetch-site': 'same-origin' }
  const res = makeRes()
  if (opts.closeAfterMs !== undefined) setTimeout(() => res.emit('close'), opts.closeAfterMs)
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

// 开始 -> 回答 -> 结束（回答节点自带模板）
const answerWf = wf('answer', [
  node('s', 'start', '开始', { input: 'x' }),
  node('ans', 'answer', '回答', { answer: '答复：{{input}}' }),
  node('e', 'end', '结束'),
], [edge('s', 'ans'), edge('ans', 'e')])

// 开始 -> 模板 -> 结束（无上游依赖的可单跑节点）
const templateWf = wf('template', [
  node('s', 'start', '开始', { input: 'x' }),
  node('tpl', 'template-transform', '模板', { template: 'T {{input}}' }),
  node('e', 'end', '结束'),
], [edge('s', 'tpl'), edge('tpl', 'e')])

// 1. Single LLM node: exact event order, one step, no start/end node events.
let res = await call('run-stream', { workflow: basicWf, onlyNodeId: 'llm_1' })
assert.equal(res.status, 200)
assert.equal(res.headers['Content-Type'], 'application/x-ndjson; charset=utf-8')
assert.ok(res.ended)
let events = parseEvents(res)
assert.deepEqual(events.map((event) => event.type), [
  'run-start',
  'node-start', 'node-token', 'node-token', 'node-token', 'node-end',
  'run-end',
], 'only the target node emits events')
const starts = events.filter((event) => event.type === 'node-start')
assert.equal(starts.length, 1, 'start/end nodes must not execute')
assert.equal(starts[0].nodeId, 'llm_1')
assert.equal(starts[0].nodeType, 'llm')
assert.equal(starts[0].title, 'LLM')
assert.equal(starts[0].index, 1, 'single-node runs always report index 1')
const tokens = events.filter((event) => event.type === 'node-token')
assert.ok(tokens.every((event) => event.nodeId === 'llm_1'))
assert.equal(tokens.map((event) => event.delta).join(''), 'Hello from fake model')
const nodeEnd = events.find((event) => event.type === 'node-end')
assert.equal(nodeEnd.nodeId, 'llm_1')
assert.equal(nodeEnd.step.output, 'Hello from fake model')
assert.equal(nodeEnd.step.input, 'hello', 'input falls back to the Start default')
assert.equal(nodeEnd.step.provider, 'test-provider')
assert.equal(nodeEnd.step.model, 'test-model')
assert.equal(typeof nodeEnd.step.ms, 'number')
const runEnd = events[events.length - 1]
assert.equal(runEnd.type, 'run-end')
assert.equal(runEnd.result.output, 'Hello from fake model')
assert.equal(runEnd.result.steps.length, 1)
assert.deepEqual(runEnd.result.steps[0], nodeEnd.step, 'run-end result matches node-end step')
assert.deepEqual(runEnd.result.variables, {}, 'variables stay empty')
assert.equal(runEnd.result.usage.inputTokens, 3)
assert.equal(runEnd.result.usage.outputTokens, 4)
assert.equal(runEnd.result.usage.totalTokens, 7)
assert.equal(runEnd.result.stoppedAt, undefined, 'single-node runs are not preview runs')

// 2. Input override: an explicit input replaces the Start default in {{input}}.
res = await call('run-stream', { workflow: basicWf, onlyNodeId: 'llm_1', input: '覆盖输入' })
assert.equal(lastPrompt, '覆盖输入', 'the LLM prompt receives the override input')
events = parseEvents(res)
assert.equal(events.find((event) => event.type === 'node-end').step.input, '覆盖输入')
assert.equal(events[events.length - 1].result.output, 'Hello from fake model')
// Omitted input -> Start node default.
res = await call('run-stream', { workflow: basicWf, onlyNodeId: 'llm_1' })
assert.equal(lastPrompt, 'hello')

// 3. Non-LLM nodes: answer template, start passthrough, template transform.
res = await call('run-stream', { workflow: answerWf, onlyNodeId: 'ans', input: '世界' })
assert.equal(parseEvents(res).find((event) => event.type === 'run-end').result.output, '答复：世界')

res = await call('run-stream', { workflow: basicWf, onlyNodeId: 'start_1', input: 'ping' })
events = parseEvents(res)
assert.equal(events.find((event) => event.type === 'run-end').result.output, 'ping')
assert.deepEqual(events.find((event) => event.type === 'node-end').step.fields, { input: 'ping' })

res = await call('run-stream', { workflow: templateWf, onlyNodeId: 'tpl', input: 'abc' })
assert.equal(parseEvents(res).find((event) => event.type === 'run-end').result.output, 'T abc')

// 4. Error paths.
// Unknown node id: the stream already started -> in-band run-error NODE_NOT_FOUND.
res = await call('run-stream', { workflow: basicWf, onlyNodeId: 'nope' })
assert.equal(res.status, 200)
events = parseEvents(res)
assert.deepEqual(events.map((event) => event.type), ['run-start', 'run-error'])
assert.equal(events[1].error.code, 'NODE_NOT_FOUND')
assert.match(events[1].error.message, /节点不存在：nope/)
assert.ok(res.ended)

// Invalid onlyNodeId values: rejected before stream headers with JSON 400.
for (const bad of ['', 123, {}]) {
  res = await call('run-stream', { workflow: basicWf, onlyNodeId: bad })
  assert.equal(res.status, 400, `onlyNodeId=${JSON.stringify(bad)}`)
  assert.equal(res.payload.error.code, 'INVALID_REQUEST')
  assert.equal(res.headers['Content-Type'], 'application/json; charset=utf-8', 'no NDJSON headers for invalid onlyNodeId')
  assert.equal(res.chunks.length, 0)
}

// onlyNodeId + stopAtNodeId are mutually exclusive.
res = await call('run-stream', { workflow: basicWf, onlyNodeId: 'llm_1', stopAtNodeId: 'llm_1' })
assert.equal(res.status, 400)
assert.equal(res.payload.error.code, 'INVALID_REQUEST')
assert.equal(res.headers['Content-Type'], 'application/json; charset=utf-8')
assert.equal(res.chunks.length, 0)

// /run rejects onlyNodeId (single-node runs are a /run-stream feature).
res = await call('run', { workflow: basicWf, onlyNodeId: 'llm_1' })
assert.equal(res.status, 400)
assert.equal(res.payload.ok, false)
assert.equal(res.payload.error.code, 'INVALID_REQUEST')
assert.match(res.payload.error.message, /onlyNodeId/)

// 5. Cancellation: a client disconnect mid-run aborts the node (slow fake LLM).
llmDelayMs = 60
res = await call('run-stream', { workflow: basicWf, onlyNodeId: 'llm_1' }, { closeAfterMs: 10 })
llmDelayMs = 0
assert.equal(res.status, 200, 'headers were already committed')
events = parseEvents(res)
assert.equal(events[0].type, 'run-start')
assert.ok(events.some((event) => event.type === 'node-start'), 'the node had started before the cancel')
assert.equal(events.filter((event) => event.type === 'run-end').length, 0, 'no run-end when cancelled')
const cancelError = events[events.length - 1]
assert.equal(cancelError.type, 'run-error')
assert.equal(cancelError.error.code, 'RUN_CANCELLED')
assert.ok(res.ended)

// 6. Node failure: in-band run-error with the engine's wrap format.
llmShouldFail = true
res = await call('run-stream', { workflow: basicWf, onlyNodeId: 'llm_1' })
llmShouldFail = false
assert.equal(res.status, 200)
events = parseEvents(res)
assert.equal(events[0].type, 'run-start')
const failure = events[events.length - 1]
assert.equal(failure.type, 'run-error')
assert.equal(failure.error.code, 'FAKE_ERROR')
assert.match(failure.error.message, /节点「LLM」失败/)
assert.equal(events.filter((event) => event.type === 'run-end').length, 0)

// 7. History: single-node runs (success, cancel, failure, unknown target) are
//    never recorded; normal runs still are.
res = await call('run-history')
assert.equal(res.payload.value.total, 0, 'no single-node run may be recorded')
res = await call('run-stream', { workflow: basicWf, input: 'normal question' })
assert.equal(res.status, 200)
res = await call('run-history')
assert.equal(res.payload.value.total, 1, 'exactly the normal stream run is recorded')
const record = res.payload.value.runs[0]
assert.equal(record.status, 'success')
assert.equal(record.source, 'stream')
assert.equal(record.input, 'normal question')

// 8. Regression: plain /run and preview runs (stopAtNodeId) are unchanged.
res = await call('run', { workflow: basicWf })
assert.equal(res.status, 200)
assert.equal(res.payload.value.steps.length, 3)
assert.equal(res.payload.value.stoppedAt, undefined)
assert.equal(res.payload.value.output, 'Hello from fake model')

res = await call('run-stream', { workflow: basicWf, stopAtNodeId: 'llm_1' })
assert.equal(res.status, 200)
events = parseEvents(res)
assert.deepEqual(events.map((event) => event.type), [
  'run-start',
  'node-start', 'node-end',
  'node-start', 'node-token', 'node-token', 'node-token', 'node-end',
  'run-end',
])
assert.equal(events[events.length - 1].result.stoppedAt, 'llm_1')

res = await call('run-history')
assert.equal(res.payload.value.total, 2, 'normal run + stream recorded; preview not')

// Cleanup.
for (const dispose of disposers) dispose()
assert.equal(route, null)
await rm(dataDir, { recursive: true, force: true })
console.log('[single-node-smoke] OK: one-node events, input override, node kinds, error codes, cancel, history skipping and regression verified')