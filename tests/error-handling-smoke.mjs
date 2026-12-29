// Error handling smoke test (Dify Block C): retry, exponential backoff,
// default-value fallback, fail-branch routing, error outputs, streaming retry
// events, single-node fallback and persistence, driven through the built plugin.
import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Readable } from 'node:stream'
import { fileURLToPath, pathToFileURL } from 'node:url'

const pluginPath = fileURLToPath(new URL('../lib/index.js', import.meta.url))
const { apply } = await import(pathToFileURL(pluginPath).href)

const dataDir = await mkdtemp(join(tmpdir(), 'workflow-canvas-error-handling-'))
const disposers = []
let route = null
let failuresRemaining = 0
let successTexts = ['final']
let llmCalls = 0
let llmCallTimes = []

const fakeLlm = {
  listProviders() {
    return [{ id: 'p1', name: 'Provider One' }]
  },
  async listModels() {
    return [{ id: 'm1', name: 'Model One' }]
  },
  async *stream() {
    llmCalls += 1
    llmCallTimes.push(Date.now())
    if (failuresRemaining > 0) {
      failuresRemaining -= 1
      yield { type: 'text-delta', index: 0, text: `partial-${llmCalls}-` }
      yield { type: 'finish', reason: { kind: 'error', failure: { message: 'transient upstream', code: 'FAKE_TRANSIENT' } } }
      return
    }
    for (const text of successTexts) {
      yield { type: 'text-delta', index: 0, text }
    }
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
    ended: false,
    writeHead(status) { this.status = status },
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
function node(id, type, title, extra = {}) {
  return { id, type, position: { x: 0, y: 0 }, data: { kind: type, title, ...extra } }
}
function edge(source, target, sourceHandle = 'out') {
  return { id: `e-${source}-${sourceHandle}-${target}`, source, target, sourceHandle, targetHandle: 'in' }
}
function llm(extra = {}) {
  return node('llm_1', 'llm', 'LLM', {
    promptMessages: [{ role: 'user', text: 'hello' }],
    ...extra,
  })
}

const errorMessage = 'LLM 调用失败：transient upstream'

// 1. Retry succeeds: one node-start, node-retry events, final success tokens and retries count.
let failuresBefore = failuresRemaining
failuresRemaining = 2
llmCalls = 0
llmCallTimes = []
const retryWorkflow = wf('retry-success', [
  node('start_1', 'start', '开始', { input: 'go' }),
  llm({ retryConfig: { enabled: true, maxRetries: 3, retryIntervalMs: 100 } }),
  node('end_1', 'end', '结束'),
], [edge('start_1', 'llm_1'), edge('llm_1', 'end_1')])
let res = await call('run-stream', { workflow: retryWorkflow })
assert.equal(res.status, 200, JSON.stringify(res.payload))
let events = parseEvents(res)
assert.deepEqual(
  events.filter((event) => event.type !== 'node-token').map((event) => event.type),
  ['run-start', 'node-start', 'node-end', 'node-start', 'node-retry', 'node-retry', 'node-end', 'node-start', 'node-end', 'run-end'],
  'a retry emits node-retry without a second node-start or node-end',
)
let retryEvents = events.filter((event) => event.type === 'node-retry')
assert.equal(retryEvents.length, 2)
assert.deepEqual(retryEvents.map((event) => event.attempt), [1, 2])
assert.deepEqual(retryEvents.map((event) => event.maxRetries), [3, 3])
assert.deepEqual(retryEvents.map((event) => event.delayMs), [100, 100])
assert.ok(retryEvents.every((event) => event.error.code === 'FAKE_TRANSIENT'))
assert.ok(retryEvents.every((event) => event.error.message === errorMessage))
assert.equal(llmCalls, 3)
let llmEnd = events.find((event) => event.type === 'node-end' && event.nodeId === 'llm_1')
assert.equal(llmEnd.step.output, 'final', 'only the successful attempt becomes the step output')
assert.equal(llmEnd.step.retries, 2)
assert.equal(llmEnd.step.fallback, undefined)
let runEnd = events[events.length - 1]
assert.equal(runEnd.type, 'run-end')
assert.equal(runEnd.result.output, 'final')

// 2. Max retries are bounded; without a strategy the original error is returned.
failuresRemaining = 10
llmCalls = 0
const boundedWorkflow = wf('bounded-retry', [
  node('start_1', 'start', '开始', { input: 'go' }),
  llm({ retryConfig: { enabled: true, maxRetries: 2, retryIntervalMs: 100 } }),
  node('end_1', 'end', '结束'),
], [edge('start_1', 'llm_1'), edge('llm_1', 'end_1')])
res = await call('run', { workflow: boundedWorkflow })
assert.equal(res.status, 502, JSON.stringify(res.payload))
assert.equal(res.payload.error.code, 'FAKE_TRANSIENT')
assert.match(res.payload.error.message, /节点「LLM」失败/)
assert.equal(llmCalls, 3, 'initial attempt plus maxRetries=2')
failuresRemaining = failuresBefore

// 3. retry_enabled=false performs exactly one attempt.
failuresRemaining = 1
llmCalls = 0
const retryDisabledWorkflow = wf('retry-disabled', [
  node('start_1', 'start', '开始', { input: 'go' }),
  llm({ retryConfig: { enabled: false, maxRetries: 5, retryIntervalMs: 100 } }),
  node('end_1', 'end', '结束'),
], [edge('start_1', 'llm_1'), edge('llm_1', 'end_1')])
res = await call('run', { workflow: retryDisabledWorkflow })
assert.equal(res.status, 502, JSON.stringify(res.payload))
assert.equal(llmCalls, 1)
failuresRemaining = 0

// 4. Default-value fallback runs after retries and exposes error fields downstream.
failuresRemaining = 3
llmCalls = 0
const fallbackWorkflow = wf('default-fallback', [
  node('start_1', 'start', '开始', { input: 'go' }),
  llm({
    retryConfig: { enabled: true, maxRetries: 1, retryIntervalMs: 100 },
    errorStrategy: 'default-value',
    defaultValues: [{ key: 'text', type: 'string', value: 'FALLBACK TEXT' }],
  }),
  node('tpl_1', 'template-transform', '模板', {
    template: '{{#nodes.llm_1.text#}}|{{#nodes.llm_1.error_type#}}|{{#nodes.llm_1.error_message#}}',
  }),
  node('end_1', 'end', '结束'),
], [edge('start_1', 'llm_1'), edge('llm_1', 'tpl_1'), edge('tpl_1', 'end_1')])
res = await call('run', { workflow: fallbackWorkflow })
assert.equal(res.status, 200, JSON.stringify(res.payload))
let run = res.payload.value
let llmStep = run.steps.find((step) => step.nodeId === 'llm_1')
assert.equal(llmStep.output, 'FALLBACK TEXT')
assert.equal(llmStep.retries, 1)
assert.equal(llmStep.fallback, 'default-value')
assert.equal(llmStep.fields.error_type, 'FAKE_TRANSIENT')
assert.equal(llmStep.fields.error_message, errorMessage)
assert.equal(run.output, `FALLBACK TEXT|FAKE_TRANSIENT|${errorMessage}`)
assert.equal(llmCalls, 2, 'initial attempt plus one retry')
failuresRemaining = 0

// 5. A default-value strategy with no explicit default_value seeds text="" on normalize.
failuresRemaining = 1
llmCalls = 0
const seededFallbackWorkflow = wf('seeded-fallback', [
  node('start_1', 'start', '开始', { input: 'go' }),
  llm({ errorStrategy: 'default-value' }),
  node('tpl_1', 'template-transform', '模板', {
    template: 'type={{#nodes.llm_1.error_type#}};text={{#nodes.llm_1.text#}}',
  }),
  node('end_1', 'end', '结束'),
], [edge('start_1', 'llm_1'), edge('llm_1', 'tpl_1'), edge('tpl_1', 'end_1')])
res = await call('run', { workflow: seededFallbackWorkflow })
assert.equal(res.status, 200, JSON.stringify(res.payload))
run = res.payload.value
llmStep = run.steps.find((step) => step.nodeId === 'llm_1')
assert.equal(llmStep.output, '')
assert.equal(llmStep.fallback, 'default-value')
assert.equal(run.output, 'type=FAKE_TRANSIENT;text=')
assert.equal(llmCalls, 1)
failuresRemaining = 0

// 6. Fail branch is taken only on failure; the normal output still works on success.
failuresRemaining = 10
llmCalls = 0
const failBranchWorkflow = wf('fail-branch', [
  node('start_1', 'start', '开始', { input: 'go' }),
  llm({
    retryConfig: { enabled: true, maxRetries: 1, retryIntervalMs: 100 },
    errorStrategy: 'fail-branch',
  }),
  node('tpl_fail', 'template-transform', '异常处理', {
    template: 'branch input={{input}} type={{#nodes.llm_1.error_type#}}',
  }),
  node('end_ok', 'end', '正常结束'),
  node('end_fail', 'end', '异常结束'),
], [
  edge('start_1', 'llm_1'),
  edge('llm_1', 'end_ok'),
  edge('llm_1', 'tpl_fail', 'fail-branch'),
  edge('tpl_fail', 'end_fail'),
])
res = await call('run', { workflow: failBranchWorkflow })
assert.equal(res.status, 200, JSON.stringify(res.payload))
run = res.payload.value
assert.deepEqual(run.steps.map((step) => step.nodeId), ['start_1', 'llm_1', 'tpl_fail', 'end_fail'])
llmStep = run.steps.find((step) => step.nodeId === 'llm_1')
assert.equal(llmStep.output, errorMessage)
assert.equal(llmStep.retries, 1)
assert.equal(llmStep.fallback, 'fail-branch')
assert.equal(llmStep.fields.error_type, 'FAKE_TRANSIENT')
assert.equal(llmStep.fields.error_message, errorMessage)
assert.equal(run.output, `branch input=${errorMessage} type=FAKE_TRANSIENT`)
assert.equal(llmCalls, 2, 'retry happens before the fail branch is chosen')
failuresRemaining = 0

// Normal success path with the same fail-branch graph takes the ordinary outlet.
llmCalls = 0
res = await call('run', { workflow: failBranchWorkflow })
assert.equal(res.status, 200, JSON.stringify(res.payload))
run = res.payload.value
assert.deepEqual(run.steps.map((step) => step.nodeId), ['start_1', 'llm_1', 'end_ok'])
assert.equal(run.output, 'final')
assert.equal(run.steps.find((step) => step.nodeId === 'llm_1').fallback, undefined)
assert.equal(run.steps.find((step) => step.nodeId === 'llm_1').retries, undefined)
assert.equal(llmCalls, 1)

// 7. A fail-branch strategy requires exactly one fail-branch outlet.
const missingFailEdgeWorkflow = wf('missing-fail-edge', [
  node('start_1', 'start', '开始', { input: 'go' }),
  llm({ errorStrategy: 'fail-branch' }),
  node('end_1', 'end', '结束'),
], [edge('start_1', 'llm_1'), edge('llm_1', 'end_1')])
res = await call('run', { workflow: missingFailEdgeWorkflow })
assert.equal(res.status, 400, JSON.stringify(res.payload))
assert.equal(res.payload.error.code, 'INVALID_GRAPH')
assert.match(res.payload.error.message, /fail-branch/)

// 8. Exponential backoff delays are [100, 200] for a x2 multiplier, and are actually waited.
failuresRemaining = 2
llmCalls = 0
llmCallTimes = []
const backoffWorkflow = wf('exponential-backoff', [
  node('start_1', 'start', '开始', { input: 'go' }),
  llm({
    retryConfig: {
      enabled: true,
      maxRetries: 2,
      retryIntervalMs: 100,
      exponentialBackoff: { enabled: true, multiplier: 2, maxIntervalMs: 500 },
    },
  }),
  node('end_1', 'end', '结束'),
], [edge('start_1', 'llm_1'), edge('llm_1', 'end_1')])
res = await call('run-stream', { workflow: backoffWorkflow })
assert.equal(res.status, 200, JSON.stringify(res.payload))
events = parseEvents(res)
retryEvents = events.filter((event) => event.type === 'node-retry')
assert.deepEqual(retryEvents.map((event) => event.delayMs), [100, 200])
assert.equal(llmCalls, 3)
const gaps = [llmCallTimes[1] - llmCallTimes[0], llmCallTimes[2] - llmCallTimes[1]]
assert.ok(gaps[0] >= 80, `first retry should wait about 100ms, got ${gaps[0]}ms`)
assert.ok(gaps[1] >= 170, `second retry should wait about 200ms, got ${gaps[1]}ms`)

// 9. Deterministic config errors are not retried, but the configured fallback still runs.
failuresRemaining = 0
llmCalls = 0
const deterministicErrorWorkflow = wf('config-error-fallback', [
  node('start_1', 'start', '开始', { input: 'go' }),
  llm({
    structuredOutputEnabled: true,
    structuredOutputSchema: '{not-json',
    retryConfig: { enabled: true, maxRetries: 2, retryIntervalMs: 100 },
    errorStrategy: 'default-value',
    defaultValues: [{ key: 'text', type: 'string', value: 'CONFIG FALLBACK' }],
  }),
  node('end_1', 'end', '结束'),
], [edge('start_1', 'llm_1'), edge('llm_1', 'end_1')])
res = await call('run', { workflow: deterministicErrorWorkflow })
assert.equal(res.status, 200, JSON.stringify(res.payload))
run = res.payload.value
llmStep = run.steps.find((step) => step.nodeId === 'llm_1')
assert.equal(llmStep.output, 'CONFIG FALLBACK')
assert.equal(llmStep.fallback, 'default-value')
assert.equal(llmStep.retries, undefined, 'a 400 configuration error is not retried')
assert.equal(llmStep.fields.error_type, 'LLM_STRUCTURED_OUTPUT_SCHEMA_INVALID')
assert.equal(llmCalls, 0)

// 9b. HTTP default values populate text/status/headers, preserving error fields downstream.
llmCalls = 0
const httpFallbackWorkflow = wf('http-fallback', [
  node('start_1', 'start', '开始', { input: 'go' }),
  node('http_1', 'http', 'HTTP', {
    method: 'GET',
    url: '',
    errorStrategy: 'default-value',
    defaultValues: [
      { key: 'text', type: 'string', value: 'HTTP FALLBACK' },
      { key: 'status', type: 'number', value: '503' },
      { key: 'headers', type: 'object', value: '{"x":"y"}' },
    ],
  }),
  node('tpl_1', 'template-transform', '模板', {
    template: '{{#nodes.http_1.text#}}|{{#nodes.http_1.status#}}|{{#nodes.http_1.error_type#}}|{{#nodes.http_1.headers#}}',
  }),
  node('end_1', 'end', '结束'),
], [edge('start_1', 'http_1'), edge('http_1', 'tpl_1'), edge('tpl_1', 'end_1')])
res = await call('run', { workflow: httpFallbackWorkflow })
assert.equal(res.status, 200, JSON.stringify(res.payload))
run = res.payload.value
let httpStep = run.steps.find((step) => step.nodeId === 'http_1')
assert.equal(httpStep.output, 'HTTP FALLBACK')
assert.equal(httpStep.fallback, 'default-value')
assert.equal(httpStep.retries, undefined)
assert.equal(httpStep.fields.status, '503')
assert.equal(httpStep.fields.headers, '{"x":"y"}')
assert.equal(httpStep.fields.error_type, 'HTTP_INVALID_URL')
assert.equal(run.output, 'HTTP FALLBACK|503|HTTP_INVALID_URL|{"x":"y"}')
assert.equal(llmCalls, 0)

// 9c. Code fallback supports arbitrary output keys; text stays empty when no text default is set.
llmCalls = 0
const codeFallbackWorkflow = wf('code-fallback', [
  node('start_1', 'start', '开始', { input: 'go' }),
  node('code_1', 'code', '代码', {
    language: 'python',
    code: '',
    errorStrategy: 'default-value',
    defaultValues: [{ key: 'result', type: 'string', value: 'CODE FALLBACK' }],
  }),
  node('tpl_1', 'template-transform', '模板', {
    template: '{{#nodes.code_1.result#}}|{{#nodes.code_1.error_type#}}|tx={{#nodes.code_1.text#}}',
  }),
  node('end_1', 'end', '结束'),
], [edge('start_1', 'code_1'), edge('code_1', 'tpl_1'), edge('tpl_1', 'end_1')])
res = await call('run', { workflow: codeFallbackWorkflow })
assert.equal(res.status, 200, JSON.stringify(res.payload))
run = res.payload.value
let codeStep = run.steps.find((step) => step.nodeId === 'code_1')
assert.equal(codeStep.output, '')
assert.equal(codeStep.fallback, 'default-value')
assert.equal(codeStep.fields.result, 'CODE FALLBACK')
assert.equal(codeStep.fields.error_type, 'CODE_SANDBOX_UNAVAILABLE')
assert.equal(run.output, 'CODE FALLBACK|CODE_SANDBOX_UNAVAILABLE|tx=')
assert.equal(llmCalls, 0)

// 10. Single-node run honors retries and default-value fallback.
failuresRemaining = 3
llmCalls = 0
res = await call('run-stream', { workflow: fallbackWorkflow, onlyNodeId: 'llm_1', input: 'go' })
assert.equal(res.status, 200, JSON.stringify(res.payload))
events = parseEvents(res)
runEnd = events.find((event) => event.type === 'run-end')
assert.ok(runEnd, 'single-node run completed')
assert.equal(runEnd.result.steps.length, 1)
assert.equal(runEnd.result.steps[0].fallback, 'default-value')
assert.equal(runEnd.result.steps[0].retries, 1)
assert.equal(runEnd.result.output, 'FALLBACK TEXT')
assert.equal(llmCalls, 2)
failuresRemaining = 0

// 11. Save/load preserves retry settings, fallback values, strategies and fail-branch edges.
res = await call('save', { workflow: fallbackWorkflow })
assert.equal(res.status, 200, JSON.stringify(res.payload))
res = await call('bootstrap')
assert.equal(res.status, 200, JSON.stringify(res.payload))
let savedLlm = res.payload.value.workflow.workflow.graph.nodes.find((item) => item.type === 'llm').data
assert.deepEqual(savedLlm.retryConfig, { enabled: true, maxRetries: 1, retryIntervalMs: 100 })
assert.equal(savedLlm.errorStrategy, 'default-value')
assert.deepEqual(savedLlm.defaultValues, [{ key: 'text', type: 'string', value: 'FALLBACK TEXT' }])

res = await call('save', { workflow: failBranchWorkflow })
assert.equal(res.status, 200, JSON.stringify(res.payload))
res = await call('bootstrap')
assert.equal(res.status, 200, JSON.stringify(res.payload))
let savedGraph = res.payload.value.workflow.workflow.graph
savedLlm = savedGraph.nodes.find((item) => item.type === 'llm').data
assert.equal(savedLlm.errorStrategy, 'fail-branch')
assert.deepEqual(savedLlm.retryConfig, { enabled: true, maxRetries: 1, retryIntervalMs: 100 })
assert.equal(savedLlm.defaultValues, undefined)
assert.ok(savedGraph.edges.some((item) => item.source === 'llm_1' && item.sourceHandle === 'fail-branch'), 'fail-branch edge persisted')

for (const dispose of disposers) dispose()
assert.equal(route, null)
await rm(dataDir, { recursive: true, force: true })
console.log('[error-handling-smoke] OK: retry, backoff, default-value, fail-branch, streaming events, single-node fallback and persistence verified')
