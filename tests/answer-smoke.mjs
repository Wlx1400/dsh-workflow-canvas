// Answer node smoke test: terminal Answer nodes (Chatflow style) through the
// built plugin's local API with a fake DSH context. Covers graph validation
// (>=1 terminal, no outgoing/missing incoming for Answer), execution of answer
// templates, if-else answer branches, preview stopAt, Dify DSL import/export
// roundtrips for answer nodes, and legacy End workflows.
// Run: node tests/answer-smoke.mjs   (from the repo root, after scripts/build.mjs)
import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Readable } from 'node:stream'
import { fileURLToPath, pathToFileURL } from 'node:url'

const pluginPath = fileURLToPath(new URL('../lib/index.js', import.meta.url))
const { apply } = await import(pathToFileURL(pluginPath).href)

const dataDir = await mkdtemp(join(tmpdir(), 'workflow-canvas-answer-'))
const disposers = []
let route = null

const fakeCtx = {
  get(name) {
    if (name === 'webServer') return { register: (r) => { route = r; return () => { route = null } } }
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
  const body = Buffer.from(JSON.stringify({ args }))
  const req = Readable.from([body])
  req.method = 'POST'
  req.url = `/workflow-canvas/${endpoint}`
  req.headers = { 'content-type': 'application/json', ...(opts.headers ?? { 'sec-fetch-site': 'same-origin' }) }
  const res = {
    status: 0,
    chunks: [],
    payload: undefined,
    ended: false,
    writeHead(status) { this.status = status },
    write(text) { this.chunks.push(String(text)); return true },
    end(text) { this.ended = true; if (text !== undefined) this.payload = JSON.parse(text) },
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

// ---------------------------------------------------------------------------
// 1. start -> answer (no End at all) runs; template resolved; run-stream ok.
// ---------------------------------------------------------------------------
const answerWf = wf('answer-basic', [
  node('s', 'start', '开始', { input: '你好' }),
  node('a', 'answer', '回答', { answer: '回答：{{input}}' }),
], [edge('s', 'a')])

let res = await call('run', { workflow: answerWf })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.output, '回答：你好')
assert.deepEqual(res.payload.value.steps.map((step) => step.nodeType), ['start', 'answer'])
assert.equal(res.payload.value.steps.length, 2)
assert.equal(res.payload.value.stoppedAt, undefined, 'normal run has no stoppedAt')

// Node/variable references inside the answer template resolve like other nodes.
res = await call('run', {
  workflow: wf('answer-ref', [
    node('s', 'start', '开始', { input: 'q' }),
    node('v', 'variable-assigner', '赋值', { assignments: [{ name: 'label', value: '{{input}}' }] }),
    node('t', 'template-transform', '模板', { template: 'A:{{input}}' }),
    node('a', 'answer', '回答', { answer: '{{#nodes.t.text#}}|{{#vars.label#}}|{{input}}' }),
  ], [edge('s', 'v'), edge('v', 't'), edge('t', 'a')]),
})
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.output, 'A:q|q|A:q')

// Default template: missing/empty answer normalizes to '{{input}}' (export proves it).
res = await call('run', {
  workflow: wf('answer-default', [
    node('s', 'start', '开始', { input: 'hi' }),
    node('a', 'answer', '回答'),
  ], [edge('s', 'a')]),
})
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.output, 'hi')
res = await call('export-dsl', { workflow: wf('answer-default', [
  node('s', 'start', '开始', { input: 'hi' }),
  node('a', 'answer', '回答'),
], [edge('s', 'a')]) })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.dsl.workflow.graph.nodes.find((n) => n.id === 'a').data.answer, '{{#sys.query#}}',
  'empty answer defaults to {{input}} which exports as {{#sys.query#}}')

// Unresolved reference inside an answer template keeps VARIABLE_NOT_FOUND semantics.
res = await call('run', {
  workflow: wf('answer-bad-ref', [
    node('s', 'start', '开始', { input: 'x' }),
    node('a', 'answer', '回答', { answer: '{{#vars.missing#}}' }),
  ], [edge('s', 'a')]),
})
assert.equal(res.status, 400)
assert.equal(res.payload.error.code, 'VARIABLE_NOT_FOUND')

// /run-stream: normal run-start -> node-start/node-end x2 -> run-end (no tokens).
res = await call('run-stream', { workflow: answerWf })
assert.equal(res.status, 200)
const events = parseEvents(res)
assert.deepEqual(events.map((event) => event.type), [
  'run-start',
  'node-start', 'node-end',
  'node-start', 'node-end',
  'run-end',
])
const runEnd = events[events.length - 1]
assert.equal(runEnd.type, 'run-end')
assert.equal(runEnd.result.output, '回答：你好')
assert.deepEqual(runEnd.result.steps.map((step) => step.nodeId), ['s', 'a'])

// ---------------------------------------------------------------------------
// 2. if-else -> two answer branches; only the selected branch executes.
// ---------------------------------------------------------------------------
const branchWf = wf('answer-branch', [
  node('s', 'start', '开始', { input: '' }),
  node('c', 'if-else', '条件', { conditions: [{ left: '{{input}}', operator: 'contains', right: 'ok' }] }),
  node('ta', 'answer', '真回答', { answer: 'T:{{input}}' }),
  node('fa', 'answer', '假回答', { answer: 'F:{{input}}' }),
], [edge('s', 'c'), edge('c', 'ta', 'true'), edge('c', 'fa', 'false')])

res = await call('run', { workflow: branchWf, input: 'ok' })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.output, 'T:ok')
assert.deepEqual(res.payload.value.steps.map((step) => step.nodeId), ['s', 'c', 'ta'])
assert.equal(res.payload.value.steps[1].branch, 'true')

res = await call('run', { workflow: branchWf, input: 'no' })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.output, 'F:no')
assert.deepEqual(res.payload.value.steps.map((step) => step.nodeId), ['s', 'c', 'fa'])
assert.equal(res.payload.value.steps[1].branch, 'false')

// Mixed terminals (Answer + End) are legal too.
res = await call('run', {
  workflow: wf('mixed-terminal', [
    node('s', 'start', '开始', { input: '' }),
    node('c', 'if-else', '条件', { conditions: [{ left: '{{input}}', operator: 'equals', right: 'x' }] }),
    node('a', 'answer', '回答', { answer: 'ANS:{{input}}' }),
    node('e', 'end', '结束'),
  ], [edge('s', 'c'), edge('c', 'a', 'true'), edge('c', 'e', 'false')]),
  input: 'x',
})
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.output, 'ANS:x')
assert.deepEqual(res.payload.value.steps.map((step) => step.nodeType), ['start', 'if-else', 'answer'])

// ---------------------------------------------------------------------------
// 3. Validation: legacy End workflows unchanged; terminal rules for Answer.
// ---------------------------------------------------------------------------
// Legacy start -> template-transform -> end still runs.
res = await call('run', {
  workflow: wf('legacy-end', [
    node('s', 'start', '开始', { input: 'x' }),
    node('t', 'template-transform', '模板', { template: 'B:{{input}}' }),
    node('e', 'end', '结束'),
  ], [edge('s', 't'), edge('t', 'e')]),
})
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.output, 'B:x')
assert.equal(res.payload.value.steps[res.payload.value.steps.length - 1].nodeType, 'end')

// No terminal at all (no End, no Answer) -> INVALID_GRAPH.
res = await call('run', {
  workflow: wf('no-terminal', [
    node('s', 'start', '开始', { input: 'x' }),
    node('t', 'template-transform', '模板', { template: '{{input}}' }),
  ], [edge('s', 't')]),
})
assert.equal(res.status, 400)
assert.equal(res.payload.error.code, 'INVALID_GRAPH')
assert.match(res.payload.error.message, /输出.*回答|回答.*输出/)

// Answer with an outgoing edge -> INVALID_GRAPH.
res = await call('run', {
  workflow: wf('answer-out', [
    node('s', 'start', '开始', { input: 'x' }),
    node('a', 'answer', '回答', { answer: '{{input}}' }),
    node('e', 'end', '结束'),
  ], [edge('s', 'a'), edge('a', 'e')]),
})
assert.equal(res.status, 400)
assert.equal(res.payload.error.code, 'INVALID_GRAPH')
assert.match(res.payload.error.message, /「回答」节点不能有出线/)

// Answer without an incoming edge -> INVALID_GRAPH.
res = await call('run', {
  workflow: wf('answer-no-in', [
    node('s', 'start', '开始', { input: 'x' }),
    node('t', 'template-transform', '模板', { template: '{{input}}' }),
    node('e', 'end', '结束'),
    node('orphan', 'answer', '孤儿回答', { answer: '{{input}}' }),
  ], [edge('s', 't'), edge('t', 'e')]),
})
assert.equal(res.status, 400)
assert.equal(res.payload.error.code, 'INVALID_GRAPH')
assert.match(res.payload.error.message, /「回答」节点至少需要一条入线/)

// ---------------------------------------------------------------------------
// 4. Preview: stopAt an Answer node; unreachable target still errors.
// ---------------------------------------------------------------------------
res = await call('run', { workflow: answerWf, stopAtNodeId: 'a' })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.stoppedAt, 'a')
assert.equal(res.payload.value.output, '回答：你好')
assert.deepEqual(res.payload.value.steps.map((step) => step.nodeId), ['s', 'a'])

res = await call('run', { workflow: branchWf, input: 'ok', stopAtNodeId: 'fa' })
assert.equal(res.status, 400)
assert.equal(res.payload.error.code, 'PREVIEW_TARGET_NOT_REACHED')

// ---------------------------------------------------------------------------
// 5. Dify DSL: answer nodes import/export/roundtrip and can run.
// ---------------------------------------------------------------------------
const difyAnswerDsl = {
  version: '0.7.0',
  kind: 'app',
  app: { name: 'Answer DSL', mode: 'workflow' },
  workflow: {
    graph: {
      nodes: [
        { id: 's', type: 'custom', position: { x: 0, y: 0 }, data: { type: 'start', title: 'Start', variables: [{ variable: 'question', label: 'Question', type: 'text-input', default: 'hello' }] } },
        { id: 'ans', type: 'custom', position: { x: 240, y: 0 }, data: { type: 'answer', title: 'Answer', answer: 'Reply: {{#sys.query#}}', variables: [] } },
      ],
      edges: [
        { id: 'e1', source: 's', target: 'ans', sourceHandle: 'source', targetHandle: 'target' },
      ],
    },
  },
}
res = await call('import-dsl', { dsl: difyAnswerDsl })
assert.equal(res.status, 200, JSON.stringify(res.payload))
const importedWf = res.payload.value.workflow
assert.deepEqual(importedWf.workflow.graph.nodes.map((n) => n.type), ['start', 'answer'])
assert.equal(importedWf.workflow.graph.nodes.find((n) => n.type === 'answer').data.answer, 'Reply: {{input}}')
assert.ok(!res.payload.value.warnings.some((w) => /answer.*(不支持|跳过)/.test(w)), 'answer must not be reported unsupported')

// The imported workflow runs and outputs the resolved answer template.
res = await call('run', { workflow: importedWf, input: 'hi' })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.output, 'Reply: hi')

// Export maps the answer node back to a Dify answer node with converted refs.
res = await call('export-dsl', { workflow: importedWf })
assert.equal(res.status, 200, JSON.stringify(res.payload))
const exportedAnswer = res.payload.value.dsl.workflow.graph.nodes.find((n) => n.id === 'ans')
assert.ok(exportedAnswer, 'answer node exported')
assert.equal(exportedAnswer.type, 'custom')
assert.equal(exportedAnswer.data.type, 'answer')
assert.equal(exportedAnswer.data.answer, 'Reply: {{#sys.query#}}')
assert.deepEqual(exportedAnswer.data.variables, [])
assert.ok(!res.payload.value.warnings.some((w) => /不支持 answer/.test(w)), 'export warning must not list answer as unsupported')
const firstExportNodes = res.payload.value.dsl.workflow.graph.nodes

// Roundtrip: import the exported DSL again; a second export is structurally stable.
res = await call('import-dsl', { dsl: res.payload.value.dsl })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.workflow.workflow.graph.nodes.find((n) => n.type === 'answer').data.answer, 'Reply: {{input}}')
res = await call('export-dsl', { workflow: res.payload.value.workflow })
assert.equal(res.status, 200, JSON.stringify(res.payload))
const exportedAgain = res.payload.value.dsl.workflow.graph.nodes
assert.equal(JSON.stringify(exportedAgain), JSON.stringify(firstExportNodes), 'second export is structurally stable')
assert.equal(exportedAgain.find((n) => n.id === 'ans').data.answer, 'Reply: {{#sys.query#}}')

// Dify answer node without an answer field defaults to {{input}} (-> {{#sys.query#}} on export).
res = await call('import-dsl', {
  dsl: {
    version: '0.7.0', kind: 'app', app: { name: 'ans-default', mode: 'workflow' },
    workflow: {
      graph: {
        nodes: [
          { id: 's', type: 'custom', position: { x: 0, y: 0 }, data: { type: 'start', title: 'Start', variables: [] } },
          { id: 'ans', type: 'custom', position: { x: 240, y: 0 }, data: { type: 'answer', title: 'Answer' } },
        ],
        edges: [{ id: 'e1', source: 's', target: 'ans' }],
      },
    },
  },
})
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.workflow.workflow.graph.nodes.find((n) => n.type === 'answer').data.answer, '{{input}}')

// ---------------------------------------------------------------------------
// 6. Regression: existing node kinds still run end-to-end.
// ---------------------------------------------------------------------------
res = await call('run', {
  workflow: wf('regression', [
    node('s', 'start', '开始', { input: '' }),
    node('a', 'variable-assigner', '赋值', { assignments: [{ name: 'label', value: '{{input}}' }] }),
    node('t1', 'template-transform', 'T1', { template: 'A:{{input}}' }),
    node('t2', 'template-transform', 'T2', { template: 'B:{{#nodes.t1.text#}}|{{#vars.label#}}' }),
    node('e', 'end', '结束'),
  ], [edge('s', 'a'), edge('a', 't1'), edge('t1', 't2'), edge('t2', 'e')]),
  input: 'world',
})
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.output, 'B:A:world|world')
assert.equal(res.payload.value.variables.label, 'world')

// Cleanup.
for (const dispose of disposers) dispose()
assert.equal(route, null)
await rm(dataDir, { recursive: true, force: true })
console.log('[answer-smoke] OK: answer terminal runs, if-else answer branches, validation rules, preview stopAt, Dify DSL roundtrip and legacy regressions verified')
