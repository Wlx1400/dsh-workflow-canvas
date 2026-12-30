// Output node smoke test: named output variables, typed values, result.outputs,
// active-branch collection, legacy End pass-through, duplicate/type errors and
// persistence through the built plugin.
import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Readable } from 'node:stream'
import { fileURLToPath, pathToFileURL } from 'node:url'

const pluginPath = fileURLToPath(new URL('../lib/index.js', import.meta.url))
const { apply } = await import(pathToFileURL(pluginPath).href)

const dataDir = await mkdtemp(join(tmpdir(), 'workflow-canvas-output-'))
const disposers = []
let route = null

const fakeCtx = {
  get(name) {
    if (name === 'webServer') return { register: (r) => { route = r; return () => { route = null } } }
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
    end(text) { if (text !== undefined) this.payload = JSON.parse(text) },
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
function edge(source, target, sourceHandle = 'out') {
  return { id: `e-${source}-${sourceHandle}-${target}`, source, target, sourceHandle, targetHandle: 'in' }
}

// 1. Named output variables are collected into result.outputs with their types;
//    the legacy `output` string is derived from them.
const typedWf = wf('output-typed', [
  node('start_1', 'start', '开始', { input: 'hello output' }),
  node('output_1', 'end', '输出', {
    outputs: [
      { name: 'text', value: '{{input}}', type: 'string' },
      { name: 'count', value: '3', type: 'number' },
      { name: 'whole', value: '4', type: 'integer' },
      { name: 'ok', value: 'true', type: 'boolean' },
      { name: 'obj', value: '{"a":1}', type: 'object' },
      { name: 'nums', value: '[1,2]', type: 'array[number]' },
      { name: 'tags', value: '["a","b"]', type: 'array[string]' },
    ],
  }),
], [edge('start_1', 'output_1')])
let res = await call('run', { workflow: typedWf })
assert.equal(res.status, 200, JSON.stringify(res.payload))
const typedOutputs = {
  text: 'hello output',
  count: 3,
  whole: 4,
  ok: true,
  obj: { a: 1 },
  nums: [1, 2],
  tags: ['a', 'b'],
}
assert.deepEqual(res.payload.value.outputs, typedOutputs)
assert.deepEqual(JSON.parse(res.payload.value.output), typedOutputs)
const outputStep = res.payload.value.steps.find((step) => step.nodeType === 'end')
assert.equal(outputStep.fields.text, 'hello output')
assert.equal(outputStep.fields.count, '3')
assert.equal(outputStep.fields.ok, 'true')
assert.equal(outputStep.fields.obj, '{"a":1}')

// 2. A single output keeps result.output as the raw scalar/string while outputs
//    still carries the named map.
const singleWf = wf('output-single', [
  node('s', 'start', '开始', { input: 'single' }),
  node('o', 'end', '输出', { outputs: [{ name: 'answer', value: '{{input}}', type: 'string' }] }),
], [edge('s', 'o')])
res = await call('run', { workflow: singleWf })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.output, 'single')
assert.deepEqual(res.payload.value.outputs, { answer: 'single' })

// 3. Only the active if-else branch contributes outputs.
const branchWf = wf('output-branches', [
  node('s', 'start', '开始', { input: 'yes' }),
  node('c', 'if-else', '条件', {
    logic: 'and',
    conditions: [{ left: '{{input}}', operator: 'equals', right: 'yes' }],
  }),
  node('t', 'end', '真输出', { outputs: [{ name: 'trueAnswer', value: 'TRUE-OUT', type: 'string' }] }),
  node('f', 'end', '假输出', { outputs: [{ name: 'falseAnswer', value: 'FALSE-OUT', type: 'string' }] }),
], [edge('s', 'c'), edge('c', 't', 'true'), edge('c', 'f', 'false')])
res = await call('run', { workflow: branchWf })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.deepEqual(res.payload.value.outputs, { trueAnswer: 'TRUE-OUT' })
assert.equal(res.payload.value.steps.some((step) => step.title === '假输出'), false)

// 4. Legacy End nodes without outputs continue to pass through the upstream text.
const legacyWf = wf('output-legacy', [
  node('s', 'start', '开始', { input: 'legacy' }),
  node('e', 'end', '结束'),
], [edge('s', 'e')])
res = await call('run', { workflow: legacyWf })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.output, 'legacy')
assert.equal(res.payload.value.outputs, undefined)

// 5. Output type mismatch fails before the run can complete.
const badTypeWf = wf('output-bad-type', [
  node('s', 'start', '开始', { input: 'not-a-number' }),
  node('o', 'end', '输出', { outputs: [{ name: 'count', value: '{{input}}', type: 'number' }] }),
], [edge('s', 'o')])
res = await call('run', { workflow: badTypeWf })
assert.equal(res.status, 400, JSON.stringify(res.payload))
assert.equal(res.payload.error.code, 'OUTPUT_TYPE_MISMATCH')
assert.match(res.payload.error.message, /count/)

// 6. Duplicate output names are rejected across the whole workflow.
const duplicateWf = wf('output-duplicate', [
  node('s', 'start', '开始', { input: 'x' }),
  node('o1', 'end', '输出 1', { outputs: [{ name: 'answer', value: '{{input}}', type: 'string' }] }),
  node('o2', 'end', '输出 2', { outputs: [{ name: 'answer', value: '{{input}}', type: 'string' }] }),
], [edge('s', 'o1'), edge('s', 'o2')])
res = await call('save', { workflow: duplicateWf })
assert.equal(res.status, 400, JSON.stringify(res.payload))
assert.equal(res.payload.error.code, 'INVALID_WORKFLOW')
assert.match(res.payload.error.message, /输出变量名重复/)

// 7. Save/load preserves output definitions and types.
res = await call('save', { workflow: typedWf })
assert.equal(res.status, 200, JSON.stringify(res.payload))
res = await call('bootstrap')
assert.equal(res.status, 200, JSON.stringify(res.payload))
const savedOutput = res.payload.value.workflow.workflow.graph.nodes.find((item) => item.type === 'end').data.outputs
assert.deepEqual(savedOutput, typedWf.workflow.graph.nodes[1].data.outputs)

for (const dispose of disposers) dispose()
assert.equal(route, null)
await rm(dataDir, { recursive: true, force: true })
console.log('[output-node-smoke] OK: typed outputs, branch merging, legacy pass-through, validation and persistence verified')
