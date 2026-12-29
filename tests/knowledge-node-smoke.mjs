// Knowledge-retrieval workflow node smoke test: start -> knowledge-retrieval
// -> answer through the built plugin's local API (fake DSH ctx, no LLM), plus
// query-template resolution, error codes (KNOWLEDGE_BASE_REQUIRED /
// KB_NOT_FOUND / empty query), normalization clamping (topK/scoreThreshold),
// streaming events (node-start/node-end without tokens, run-end), preview
// stopAt, Dify DSL import/export of knowledge-retrieval, and an old-node
// regression run. Run: node tests/knowledge-node-smoke.mjs (after build).
import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Readable } from 'node:stream'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { build } from 'esbuild'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const { apply } = await import(pathToFileURL(join(ROOT, 'lib', 'index.js')).href)

const dataDir = await mkdtemp(join(tmpdir(), 'workflow-canvas-kbnode-'))
const tmpDir = await mkdtemp(join(tmpdir(), 'workflow-canvas-kbnode-dsl-'))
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

apply(fakeCtx, { dataDir })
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
// 0. Knowledge base + one mixed zh/en document.
// ---------------------------------------------------------------------------
let res = await call('knowledge-create', { name: '节点测试库', description: 'knowledge-retrieval 节点' })
assert.equal(res.status, 200, JSON.stringify(res.payload))
const kb = res.payload.value.base

const docText = '知识检索节点使用 BM25 词法检索：先把文档切分成块，再按查询打分排序。'
  + ' Knowledge retrieval uses lexical BM25 scoring over document chunks and returns ranked hits.'
res = await call('knowledge-add-doc', { kbId: kb.id, title: '检索说明', text: docText })
assert.equal(res.status, 200, JSON.stringify(res.payload))
const doc = res.payload.value.base.documents[0]
assert.equal(doc.chunks >= 1, true)
const totalChunks = res.payload.value.base.chunkCount

// ---------------------------------------------------------------------------
// 1. start -> knowledge-retrieval -> answer: formatted hits, fields, answer
//    receives the retrieval text through {{input}}.
// ---------------------------------------------------------------------------
const basicWf = wf('kb-node-basic', [
  node('s', 'start', '开始', { input: '向量检索' }),
  node('k', 'knowledge-retrieval', '知识检索', { knowledgeBaseId: kb.id, query: '{{input}}', topK: 3 }),
  node('a', 'answer', '回答', {}),
], [edge('s', 'k'), edge('k', 'a')])

res = await call('run', { workflow: basicWf })
assert.equal(res.status, 200, JSON.stringify(res.payload))
const runValue = res.payload.value
assert.deepEqual(runValue.steps.map((step) => step.nodeType), ['start', 'knowledge-retrieval', 'answer'])
const kStep = runValue.steps.find((step) => step.nodeType === 'knowledge-retrieval')
assert.ok(kStep, 'knowledge step present')
assert.match(kStep.output, /^\[1\] 检索说明 \(chunk 1, score \d+\.\d{3}\)\n/, 'formatted first hit')
assert.ok(kStep.output.includes('BM25'), 'hit text included')
assert.ok(runValue.steps.every((step) => step.nodeType !== 'llm'))
assert.equal(runValue.output, kStep.output, 'answer default template forwards the retrieval text')
assert.match(runValue.output, /\[1\]/)
const fields = kStep.fields
assert.equal(fields.kbId, kb.id)
assert.equal(fields.kbName, '节点测试库')
assert.equal(fields.count, String(kStep.output.split('\n\n').length))
assert.ok(Number(fields.count) >= 1)
assert.equal(fields.totalChunks, String(totalChunks))
assert.equal(fields.topK, '3')
assert.ok(Number.isFinite(Number(fields.tookMs)) && Number(fields.tookMs) >= 0)
assert.match(fields.sources, /^检索说明#\d+(, .+)*$/)
assert.equal(fields.result, kStep.output, 'Dify-compatible result alias exposes the formatted context text')

// ---------------------------------------------------------------------------
// 2. Query templates: node reference; no-hit run still succeeds.
// ---------------------------------------------------------------------------
res = await call('run', {
  workflow: wf('kb-node-ref', [
    node('s', 'start', '开始', { input: 'lexical retrieval' }),
    node('k', 'knowledge-retrieval', '知识检索', { knowledgeBaseId: kb.id, query: '检索 {{#nodes.s.text#}}' }),
    node('a', 'answer', '回答', { answer: '{{input}}' }),
  ], [edge('s', 'k'), edge('k', 'a')]),
})
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.match(res.payload.value.output, /\[1\]/, 'template-resolved query hits')
assert.equal(res.payload.value.steps.find((s) => s.nodeType === 'knowledge-retrieval').fields.count !== '0', true)

// No hit: text '', count 0, sources '', run succeeds.
res = await call('run', {
  workflow: wf('kb-node-nohit', [
    node('s', 'start', '开始', { input: '不存在的词语甲乙丙' }),
    node('k', 'knowledge-retrieval', '知识检索', { knowledgeBaseId: kb.id }),
    node('a', 'answer', '回答', {}),
  ], [edge('s', 'k'), edge('k', 'a')]),
  input: '不存在的词语甲乙丙',
})
assert.equal(res.status, 200, JSON.stringify(res.payload))
const nohitStep = res.payload.value.steps.find((s) => s.nodeType === 'knowledge-retrieval')
assert.equal(nohitStep.output, '')
assert.equal(nohitStep.fields.count, '0')
assert.equal(nohitStep.fields.sources, '')
assert.equal(nohitStep.fields.totalChunks, String(totalChunks))
assert.equal(res.payload.value.output, '')

// ---------------------------------------------------------------------------
// 3. Errors: missing KB binding, unknown KB, empty query.
// ---------------------------------------------------------------------------
res = await call('run', {
  workflow: wf('kb-node-nokb', [
    node('s', 'start', '开始', { input: 'q' }),
    node('k', 'knowledge-retrieval', '知识检索', {}),
    node('a', 'answer', '回答', {}),
  ], [edge('s', 'k'), edge('k', 'a')]),
})
assert.equal(res.status, 400)
assert.equal(res.payload.error.code, 'KNOWLEDGE_BASE_REQUIRED')
assert.match(res.payload.error.message, /未选择知识库/)

res = await call('run', {
  workflow: wf('kb-node-missing', [
    node('s', 'start', '开始', { input: 'q' }),
    node('k', 'knowledge-retrieval', '知识检索', { knowledgeBaseId: 'kb-missing-0000' }),
    node('a', 'answer', '回答', {}),
  ], [edge('s', 'k'), edge('k', 'a')]),
})
assert.equal(res.status, 404)
assert.equal(res.payload.error.code, 'KB_NOT_FOUND')
assert.match(res.payload.error.message, /节点「知识检索」失败/)
assert.match(res.payload.error.message, /知识库不存在/)

res = await call('run', {
  workflow: wf('kb-node-emptyq', [
    node('s', 'start', '开始', { input: '占位' }),
    node('k', 'knowledge-retrieval', '知识检索', { knowledgeBaseId: kb.id, query: '{{input}}' }),
    node('a', 'answer', '回答', {}),
  ], [edge('s', 'k'), edge('k', 'a')]),
  input: '   ',
})
assert.equal(res.status, 400)
assert.equal(res.payload.error.code, 'INVALID_REQUEST')
assert.match(res.payload.error.message, /查询不能为空/)

// ---------------------------------------------------------------------------
// 4. Normalization clamps: topK 99 -> 10, topK 0 -> 1, invalid -> default 3,
//    scoreThreshold 1e9 filters everything out (run still succeeds).
// ---------------------------------------------------------------------------
async function runWith(extra) {
  return call('run', {
    workflow: wf('kb-node-clamp', [
      node('s', 'start', '开始', { input: '向量检索' }),
      node('k', 'knowledge-retrieval', '知识检索', { knowledgeBaseId: kb.id, ...extra }),
      node('a', 'answer', '回答', {}),
    ], [edge('s', 'k'), edge('k', 'a')]),
  })
}
res = await runWith({ topK: 99 })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.steps.find((s) => s.nodeType === 'knowledge-retrieval').fields.topK, '10')
res = await runWith({ topK: 0 })
assert.equal(res.payload.value.steps.find((s) => s.nodeType === 'knowledge-retrieval').fields.topK, '1')
res = await runWith({ topK: 'not-a-number' })
assert.equal(res.payload.value.steps.find((s) => s.nodeType === 'knowledge-retrieval').fields.topK, '3', 'invalid topK falls back to 3')
res = await runWith({ scoreThreshold: 1e9 })
assert.equal(res.status, 200)
assert.equal(res.payload.value.steps.find((s) => s.nodeType === 'knowledge-retrieval').fields.count, '0', 'absurd threshold yields no hits')

// ---------------------------------------------------------------------------
// 5. Streaming: node-start/node-end for the knowledge node (no tokens),
//    run-end carries the correct output. Preview stopAt also works.
// ---------------------------------------------------------------------------
res = await call('run-stream', { workflow: basicWf, input: '向量检索' })
assert.equal(res.status, 200)
const events = parseEvents(res)
assert.equal(events[0].type, 'run-start')
const kbStarts = events.filter((e) => e.type === 'node-start' && e.nodeType === 'knowledge-retrieval')
const kbEnds = events.filter((e) => e.type === 'node-end' && e.step?.nodeType === 'knowledge-retrieval')
assert.equal(kbStarts.length, 1)
assert.equal(kbEnds.length, 1)
assert.equal(kbEnds[0].step.fields.count !== '0', true)
assert.equal(events.filter((e) => e.type === 'node-token').length, 0, 'knowledge node emits no tokens')
const runEnd = events[events.length - 1]
assert.equal(runEnd.type, 'run-end')
assert.match(runEnd.result.output, /\[1\]/)
assert.equal(runEnd.result.steps.length, 3)

res = await call('run', { workflow: basicWf, input: '向量检索', stopAtNodeId: 'k' })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.stoppedAt, 'k')
assert.match(res.payload.value.output, /\[1\]/)
assert.equal(res.payload.value.steps.length, 2)

// ---------------------------------------------------------------------------
// 6. Dify DSL: export placeholder + import mapping + roundtrip.
// ---------------------------------------------------------------------------
const bundlePath = join(tmpDir, 'dify-dsl.test.mjs')
await build({
  entryPoints: [join(ROOT, 'src', 'shared', 'dify-dsl.ts')],
  bundle: true,
  format: 'esm',
  platform: 'node',
  target: ['node20'],
  outfile: bundlePath,
  logLevel: 'silent',
})
const { importDifyDsl, exportDifyDsl } = await import(pathToFileURL(bundlePath).href)

const studioKbWf = wf('kb-dsl', [
  node('s', 'start', '开始', { input: 'q' }),
  node('k', 'knowledge-retrieval', '知识检索', { knowledgeBaseId: kb.id, query: '检索 {{input}}', topK: 5, scoreThreshold: 0.25 }),
  node('a', 'answer', '回答', {}),
], [edge('s', 'k'), edge('k', 'a')])
const exported = exportDifyDsl(studioKbWf)
const exportedNode = exported.dsl.workflow.graph.nodes.find((n) => n.id === 'k')
assert.ok(exportedNode)
assert.equal(exportedNode.data.type, 'knowledge-retrieval')
assert.deepEqual(exportedNode.data.dataset_ids, [])
assert.deepEqual(exportedNode.data.query_variable_selector, ['sys', 'query'])
assert.equal(exportedNode.data.retrieval_mode, 'multiple')
assert.equal(exportedNode.data.multiple_retrieval_config.top_k, 5)
assert.equal(exportedNode.data.multiple_retrieval_config.score_threshold, 0.25)
assert.equal(exportedNode.data.multiple_retrieval_config.reranking_enable, false)
assert.equal(exportedNode.data.multiple_retrieval_config.reranking_mode, null)
assert.equal(exportedNode.data.multiple_retrieval_config.weights, null)
assert.ok(exported.warnings.some((w) => /占位 Dify knowledge-retrieval/.test(w)))
assert.ok(exported.warnings.some((w) => /dataset_ids 需在 Dify 侧重绑/.test(w)))
// The final warning no longer lists knowledge bases as unsupported.
assert.ok(!exported.warnings.some((w) => w.includes('知识库') && w.includes('不支持')))

const difyKbDsl = {
  version: '0.7.0',
  kind: 'app',
  app: { name: 'kb-import', mode: 'workflow' },
  workflow: {
    graph: {
      nodes: [
        {
          id: 's', type: 'custom', position: { x: 0, y: 0 },
          data: { type: 'start', title: '开始', variables: [{ variable: 'query', label: 'query', type: 'text-input', default: 'q' }] },
        },
        {
          id: 'kr', type: 'custom', position: { x: 100, y: 0 },
          data: {
            type: 'knowledge-retrieval', title: '知识检索',
            dataset_ids: ['ds-1', 'ds-2'],
            query_variable_selector: ['sys', 'query'],
            retrieval_mode: 'multiple',
            multiple_retrieval_config: { top_k: 7, score_threshold: 0.25, reranking_enable: false, reranking_mode: null, weights: null },
          },
        },
        { id: 'a', type: 'custom', position: { x: 200, y: 0 }, data: { type: 'answer', title: '回答', answer: '{{#sys.query#}}', variables: [] } },
      ],
      edges: [
        { id: 'e1', source: 's', target: 'kr' },
        { id: 'e2', source: 'kr', target: 'a' },
      ],
    },
  },
}
const imported = importDifyDsl(difyKbDsl)
const importedNode = imported.workflow.workflow.graph.nodes.find((n) => n.id === 'kr')
assert.ok(importedNode)
assert.equal(importedNode.type, 'knowledge-retrieval')
assert.equal(importedNode.data.knowledgeBaseId, '')
assert.equal(importedNode.data.query, '{{input}}')
assert.equal(importedNode.data.topK, 7)
assert.equal(importedNode.data.scoreThreshold, 0.25)
assert.ok(imported.warnings.some((w) => /重新绑定到本地知识库/.test(w)))
assert.ok(!imported.skippedNodes?.some((n) => n.type === 'knowledge-retrieval'), 'knowledge node is not skipped')
assert.ok(!imported.warnings.some((w) => w.includes('knowledge-retrieval') && w.includes('不支持')))

// Lossy variants: custom query selector simplified; reranking ignored;
// missing/invalid top_k and score_threshold fall back to defaults.
const lossyImported = importDifyDsl({
  version: '0.7.0', kind: 'app', app: { name: 'lossy', mode: 'workflow' },
  workflow: {
    graph: {
      nodes: [
        { id: 's', type: 'custom', position: { x: 0, y: 0 }, data: { type: 'start', title: '开始', variables: [] } },
        {
          id: 'kr', type: 'custom', position: { x: 100, y: 0 },
          data: {
            type: 'knowledge-retrieval', title: '知识检索',
            dataset_ids: [],
            query_variable_selector: ['llm_1', 'text'],
            retrieval_mode: 'single',
            single_retrieval_config: { top_k: 'bad', score_threshold: -1, reranking_enable: true, reranking_mode: 'cross-length', weights: { weighted_score: 0.7 } },
          },
        },
        { id: 'a', type: 'custom', position: { x: 200, y: 0 }, data: { type: 'answer', title: '回答', answer: '{{#sys.query#}}', variables: [] } },
      ],
      edges: [{ id: 'e1', source: 's', target: 'kr' }, { id: 'e2', source: 'kr', target: 'a' }],
    },
  },
})
const lossyNode = lossyImported.workflow.workflow.graph.nodes.find((n) => n.id === 'kr')
assert.equal(lossyNode.data.topK, 3, 'invalid top_k falls back to 3')
assert.equal(lossyNode.data.scoreThreshold, 0, 'negative threshold falls back to 0')
assert.ok(lossyImported.warnings.some((w) => /查询变量选择器已简化/.test(w)))
assert.ok(lossyImported.warnings.some((w) => /reranking/.test(w)))
assert.ok(!lossyImported.warnings.some((w) => /重新绑定到本地知识库/.test(w)), 'empty dataset_ids yields no rebind warning')

// Roundtrip: import -> export -> import keeps the knowledge node stable.
const roundExport = exportDifyDsl(imported.workflow)
const roundImport = importDifyDsl(roundExport.dsl)
const roundNode = roundImport.workflow.workflow.graph.nodes.find((n) => n.id === 'kr')
assert.equal(roundNode.data.knowledgeBaseId, '')
assert.equal(roundNode.data.query, '{{input}}')
assert.equal(roundNode.data.topK, 7)
assert.equal(roundNode.data.scoreThreshold, 0.25)
const roundExport2 = exportDifyDsl(roundImport.workflow)
assert.equal(JSON.stringify(roundExport2.dsl.workflow.graph.nodes), JSON.stringify(roundExport.dsl.workflow.graph.nodes), 'second export is structurally stable')

// ---------------------------------------------------------------------------
// 7. Regression: ordinary nodes still run (start -> answer, no LLM).
// ---------------------------------------------------------------------------
res = await call('run', {
  workflow: wf('kb-node-regression', [
    node('s', 'start', '开始', { input: '你好' }),
    node('t', 'template-transform', '模板', { template: '回声：{{input}}' }),
    node('a', 'answer', '回答', {}),
  ], [edge('s', 't'), edge('t', 'a')]),
})
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.output, '回声：你好')

// Cleanup.
for (const dispose of disposers) dispose()
assert.equal(route, null)
await rm(dataDir, { recursive: true, force: true })
await rm(tmpDir, { recursive: true, force: true })
console.log('[knowledge-node-smoke] OK: knowledge-retrieval node run/fields/answer pass-through, query templates, error codes (KNOWLEDGE_BASE_REQUIRED/KB_NOT_FOUND/empty query), normalization clamps, streaming + preview, Dify DSL import/export/roundtrip, old-node regression verified')
