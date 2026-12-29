// Tool smoke test (P2 publish): the `workflow_canvas_run` DSH tool registered by apply().
// Covers: registration shape + disposal, active/by-id/by-name runs, read-only
// resolution (active unchanged), input override + Start default, empty-output
// rendering, invalid-arg and pre-cancel rejects, run-history recording (source
// 'run', success/error/cancel), degraded tools services (missing/unsupported/
// throwing register), and a light regression of the existing local API.
// Run: node tests/tool-smoke.mjs   (from the repo root, after scripts/build.mjs)
import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Readable } from 'node:stream'
import { fileURLToPath, pathToFileURL } from 'node:url'

const pluginPath = fileURLToPath(new URL('../lib/index.js', import.meta.url))
const { apply } = await import(pathToFileURL(pluginPath).href)

const dataDir = await mkdtemp(join(tmpdir(), 'workflow-canvas-tool-'))
const disposers = []
const registeredTools = []
let toolUnregisters = 0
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

const fakeTools = {
  register(tool) {
    registeredTools.push(tool)
    return () => { toolUnregisters += 1 }
  },
}

/** Fake DSH context whose tools service is whatever the scenario provides. */
function makeCtx(toolsProvider, warns) {
  const state = { route: null }
  return {
    state,
    ctx: {
      get(name) {
        if (name === 'webServer') return { register: (r) => { state.route = r; return () => { state.route = null } } }
        if (name === 'llm') return fakeLlm
        if (name === 'agentDefaultModel') return { currentSelection: () => ({ provider: 'test-provider', model: 'test-model', reasoningEffort: 'low' }) }
        if (name === 'tools') return toolsProvider
        return undefined
      },
      effect(fn) {
        const disposer = fn()
        if (typeof disposer === 'function') disposers.push(disposer)
        return () => {}
      },
      logger: { warn(message) { warns.push(message) } },
    },
  }
}

const warnMessages = []
const main = makeCtx(fakeTools, warnMessages)
apply(main.ctx, { dataDir, requestTimeoutMs: 5000 })

function callFor(state, endpoint, args = {}, headers = { 'sec-fetch-site': 'same-origin' }) {
  const body = Buffer.from(JSON.stringify({ args }))
  const req = Readable.from([body])
  req.method = 'POST'
  req.url = `/workflow-canvas/${endpoint}`
  req.headers = { 'content-type': 'application/json', ...headers }
  const res = {
    status: 0,
    chunks: [],
    payload: undefined,
    ended: false,
    writeHead(status) { this.status = status },
    write(text) { this.chunks.push(String(text)); return true },
    end(text) { this.ended = true; if (text !== undefined) this.payload = JSON.parse(text) },
  }
  return state.route.handler(req, res).then(() => res)
}

const call = (endpoint, args = {}, headers) => callFor(main.state, endpoint, args, headers)

function wf(name, nodes, edges) {
  return { version: '0.2.0', kind: 'app', app: { mode: 'workflow', name }, workflow: { graph: { nodes, edges } } }
}
function node(id, type, title, extra = {}, x = 0, y = 0) {
  return { id, type, position: { x, y }, data: { kind: type, title, ...extra } }
}
function edge(source, target, sourceHandle = 'out') {
  return { id: `e-${source}-${sourceHandle}-${target}`, source, target, sourceHandle, targetHandle: 'in' }
}
function echoWf(name, defaultInput) {
  return wf(name, [
    node('s', 'start', '开始', { input: defaultInput }),
    node('t', 'template-transform', 'T', { template: 'echo {{input}}' }),
    node('e', 'end', '结束'),
  ], [edge('s', 't'), edge('t', 'e')])
}
function llmWf(name, defaultInput) {
  return wf(name, [
    node('s', 'start', '开始', { input: defaultInput }),
    node('l', 'llm', 'LLM', { prompt: '{{input}}' }),
    node('e', 'end', '结束'),
  ], [edge('s', 'l'), edge('l', 'e')])
}

// ---------------------------------------------------------------------------
// 1. Registration shape captured from the fake tools service.
// ---------------------------------------------------------------------------
assert.ok(main.state.route, 'local API route registered')
assert.equal(registeredTools.length, 1, 'exactly one tool registered')
const tool = registeredTools[0]
assert.equal(tool.name, 'workflow_canvas_run')
assert.equal(typeof tool.description, 'string')
assert.ok(tool.description.length > 0)
assert.equal(tool.parameters.type, 'object')
assert.equal(tool.parameters.additionalProperties, false)
assert.equal(tool.parameters.properties.workflow.type, 'string')
assert.equal(tool.parameters.properties.input.type, 'string')
assert.equal(tool.output.schema.type, 'object')
for (const key of ['workflowId', 'workflowName', 'output', 'steps', 'ms']) {
  assert.ok(tool.output.schema.required.includes(key), `required includes ${key}`)
}
assert.equal(tool.output.schema.properties.usage.type, 'object')
assert.equal(typeof tool.output.render, 'function')
assert.equal(typeof tool.execute, 'function')
assert.equal(typeof tool.timeoutMs, 'number')
assert.ok(tool.timeoutMs >= 600_000, 'timeoutMs at least 600000')

// ---------------------------------------------------------------------------
// 2. App setup: Alpha (default app), Beta, EmptyOut, Gamma (LLM).
// ---------------------------------------------------------------------------
let res = await call('save', { workflow: echoWf('Alpha', 'DEFAULT-INPUT') })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.id, 'default')
res = await call('create', { name: 'Beta' })
assert.equal(res.status, 200, JSON.stringify(res.payload))
const betaId = res.payload.value.id
res = await call('save', { workflow: echoWf('Beta', 'BETA-DEFAULT'), id: betaId })
assert.equal(res.status, 200)
res = await call('save', { workflow: wf('EmptyOut', [
  node('s', 'start', '开始', { input: 'x' }),
  node('t', 'template-transform', 'T', { template: '{{input}}' }),
  node('e', 'end', '结束'),
], [edge('s', 't'), edge('t', 'e')]), id: 'empty-out' })
assert.equal(res.status, 200)
res = await call('create', { name: 'Gamma' })
assert.equal(res.status, 200)
const gammaId = res.payload.value.id
res = await call('save', { workflow: llmWf('Gamma', 'GAMMA-IN'), id: gammaId })
assert.equal(res.status, 200)
res = await call('bootstrap', { id: 'default' })
assert.equal(res.payload.value.appId, 'default', 'active app is Alpha/default before tool runs')

// ---------------------------------------------------------------------------
// 3. Omitted workflow -> active app; result fields + render text.
// ---------------------------------------------------------------------------
let result = await tool.execute({}, {})
assert.equal(result.workflowId, 'default')
assert.equal(result.workflowName, 'Alpha')
assert.equal(result.output, 'echo DEFAULT-INPUT', 'Start default input used')
assert.equal(result.steps, 3)
assert.ok(Number.isInteger(result.ms) && result.ms >= 0)
assert.equal(result.usage, undefined, 'template run has no usage')

const blocks = tool.output.render({}, result)
assert.equal(blocks.length, 1)
assert.equal(blocks[0].type, 'text')
assert.ok(blocks[0].text.includes('echo DEFAULT-INPUT'), 'render text contains final output')
assert.ok(blocks[0].text.includes('Alpha'), 'render text contains workflow name')
assert.ok(blocks[0].text.includes('default'), 'render text contains workflow id')
assert.ok(blocks[0].text.includes('步数：3'), 'render text contains step count')

// ---------------------------------------------------------------------------
// 4. By id and by exact name; active app must stay unchanged (read-only).
// ---------------------------------------------------------------------------
result = await tool.execute({ workflow: betaId }, {})
assert.equal(result.workflowId, betaId)
assert.equal(result.workflowName, 'Beta')
assert.equal(result.output, 'echo BETA-DEFAULT')
res = await call('bootstrap')
assert.equal(res.payload.value.appId, 'default', 'by-id run did not change the active app')

result = await tool.execute({ workflow: 'Beta' }, {})
assert.equal(result.workflowId, betaId, 'exact name resolves to the right app')
result = await tool.execute({ workflow: 'Alpha' }, {})
assert.equal(result.workflowId, 'default', 'name of the default app resolves')
res = await call('bootstrap')
assert.equal(res.payload.value.appId, 'default', 'by-name runs did not change the active app')

// ---------------------------------------------------------------------------
// 5. Input override vs Start default; empty output rendering.
// ---------------------------------------------------------------------------
result = await tool.execute({ workflow: betaId, input: 'custom' }, {})
assert.equal(result.output, 'echo custom', 'input overrides the Start default')
result = await tool.execute({ workflow: betaId }, {})
assert.equal(result.output, 'echo BETA-DEFAULT', 'omitted input uses the Start default')

result = await tool.execute({ workflow: 'empty-out', input: '' }, {})
assert.equal(result.output, '', 'empty output stays empty')
const emptyBlocks = tool.output.render({}, result)
assert.ok(emptyBlocks[0].text.includes('(empty output)'), 'empty output renders the marker')

// ---------------------------------------------------------------------------
// 6. Unknown workflow and invalid args reject with clear errors (no history).
// ---------------------------------------------------------------------------
await assert.rejects(
  () => tool.execute({ workflow: 'no-such-app' }, {}),
  (error) => error.code === 'APP_NOT_FOUND' && error.message.includes('工作流不存在：no-such-app'),
)
await assert.rejects(() => tool.execute({ workflow: 42 }, {}), (error) => error.code === 'INVALID_REQUEST' && /workflow/.test(error.message))
await assert.rejects(() => tool.execute({ workflow: '' }, {}), (error) => error.code === 'INVALID_REQUEST')
await assert.rejects(() => tool.execute({ input: 7 }, {}), (error) => error.code === 'INVALID_REQUEST' && /input/.test(error.message))
await assert.rejects(() => tool.execute('not-an-object', {}), (error) => error.code === 'INVALID_REQUEST')
await assert.rejects(() => tool.execute(null, {}), (error) => error.code === 'INVALID_REQUEST')

// ---------------------------------------------------------------------------
// 7. Cancel: an already-aborted signal rejects with RUN_CANCELLED.
// ---------------------------------------------------------------------------
const aborted = new AbortController()
aborted.abort()
await assert.rejects(
  () => tool.execute({}, { signal: aborted.signal }),
  (error) => error.code === 'RUN_CANCELLED' || /取消/.test(error.message),
)

// ---------------------------------------------------------------------------
// 8. Run history: successful tool call records one entry (source 'run').
// ---------------------------------------------------------------------------
res = await call('run-history', { id: 'default', clear: true })
assert.equal(res.payload.value.total, 0)
await tool.execute({ input: 'history-input' }, {})
res = await call('run-history', { id: 'default', limit: 5 })
assert.equal(res.payload.value.total, 1, 'one history entry after the tool run')
const record = res.payload.value.runs[0]
assert.equal(record.source, 'run', 'tool calls are recorded as source run')
assert.equal(record.status, 'success')
assert.equal(record.appId, 'default')
assert.equal(record.appName, 'Alpha')
assert.equal(record.input, 'history-input')
assert.equal(record.result.output, 'echo history-input')
assert.equal(record.error, undefined)

// ---------------------------------------------------------------------------
// 9. LLM app: usage in the result; a failed run records error (best effort).
// ---------------------------------------------------------------------------
result = await tool.execute({ workflow: gammaId }, {})
assert.equal(result.output, 'Hello from fake model')
assert.deepEqual(result.usage, { inputTokens: 3, outputTokens: 4, totalTokens: 7 })
const usageBlocks = tool.output.render({}, result)
assert.ok(usageBlocks[0].text.includes('Tokens'), 'render text includes token info when usage exists')

llmShouldFail = true
await assert.rejects(() => tool.execute({ workflow: gammaId }, {}), (error) => error.code === 'FAKE_ERROR')
llmShouldFail = false
res = await call('run-history', { id: gammaId, limit: 5 })
assert.equal(res.payload.value.total, 2, 'success + failure recorded')
const failed = res.payload.value.runs[0]
assert.equal(failed.status, 'error')
assert.equal(failed.source, 'run')
assert.equal(failed.error.code, 'FAKE_ERROR')
assert.match(failed.error.message, /节点「LLM」失败/)
assert.equal(failed.result, undefined)
assert.equal(res.payload.value.runs[1].status, 'success')

// A cancelled tool run is recorded as an error entry (best effort).
const abortedAgain = new AbortController()
abortedAgain.abort()
await assert.rejects(
  () => tool.execute({}, { signal: abortedAgain.signal }),
  (error) => error.code === 'RUN_CANCELLED' || /取消/.test(error.message),
)
res = await call('run-history', { id: 'default', limit: 5 })
assert.equal(res.payload.value.total, 2, 'cancel recorded one error entry')
const cancelledRecord = res.payload.value.runs[0]
assert.equal(cancelledRecord.status, 'error')
assert.equal(cancelledRecord.error.code, 'RUN_CANCELLED')

// ---------------------------------------------------------------------------
// 10. Degraded tools services: missing / unsupported / throwing register.
// ---------------------------------------------------------------------------
const dirNoTools = await mkdtemp(join(tmpdir(), 'workflow-canvas-tool-none-'))
const warnsNoTools = []
const noTools = makeCtx(undefined, warnsNoTools)
apply(noTools.ctx, { dataDir: dirNoTools, requestTimeoutMs: 5000 })
assert.ok(noTools.state.route, 'local API still registers without the tools service')
assert.equal(registeredTools.length, 1, 'no tool registered when the service is missing')
assert.ok(warnsNoTools.some((message) => message.includes('tools')), 'missing tools service warns')
await rm(dirNoTools, { recursive: true, force: true })

const dirUnsupported = await mkdtemp(join(tmpdir(), 'workflow-canvas-tool-unsupported-'))
const warnsUnsupported = []
const unsupported = makeCtx({ /* no register method */ }, warnsUnsupported)
apply(unsupported.ctx, { dataDir: dirUnsupported, requestTimeoutMs: 5000 })
assert.ok(unsupported.state.route, 'apply survives a tools object without register')
assert.equal(registeredTools.length, 1, 'no tool registered when register is unsupported')
await rm(dirUnsupported, { recursive: true, force: true })

const dirThrowing = await mkdtemp(join(tmpdir(), 'workflow-canvas-tool-throwing-'))
const warnsThrowing = []
const throwing = makeCtx({ register() { throw new Error('tool name already registered') } }, warnsThrowing)
apply(throwing.ctx, { dataDir: dirThrowing, requestTimeoutMs: 5000 })
assert.ok(throwing.state.route, 'apply survives a throwing tools.register')
assert.equal(registeredTools.length, 1, 'no tool registered when register throws')
assert.ok(warnsThrowing.some((message) => message.includes('workflow_canvas_run') && message.includes('注册失败')), 'register failure warns with the tool name')
await rm(dirThrowing, { recursive: true, force: true })

// ---------------------------------------------------------------------------
// 11. Light regression: /run, /run-stream, /monitor still work alongside the tool.
// ---------------------------------------------------------------------------
res = await call('run', { workflow: echoWf('inline', 'x'), input: 'inline-run' })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.output, 'echo inline-run')

const streamRes = await callFor(main.state, 'run-stream', { workflow: echoWf('inline2', 'x') })
const events = streamRes.chunks.join('').split('\n').filter((line) => line !== '').map((line) => JSON.parse(line))
assert.equal(events[events.length - 1].type, 'run-end')

res = await call('monitor')
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.totals.apps >= 4, true, 'monitor aggregates the smoke apps')

// ---------------------------------------------------------------------------
// 12. Disposal: the tool disposer unregisters; the route disposer clears routes.
// ---------------------------------------------------------------------------
for (const dispose of disposers) dispose()
assert.equal(main.state.route, null)
assert.equal(toolUnregisters, 1, 'the tool registration was disposed exactly once')
await rm(dataDir, { recursive: true, force: true })

console.log('[tool-smoke] OK: registration/disposal, active+by-id+by-name runs, read-only resolution, input override, errors, cancel, history (run source), usage, degraded tools services and local-API regression verified')
