// Knowledge-base smoke test (P2): storage + chunking + BM25 lexical retrieval.
// Covers list/create/get/delete of bases, document add/delete with chunking
// invariants, retrieval quality (Chinese/English/mixed, no-hit, topK clamping,
// score threshold, deterministic tie-break), validation errors (400/404),
// persistence across store re-creation, corrupt index/file tolerance, and the
// full HTTP flow — while verifying workflow/runs storage is never touched.
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Readable } from 'node:stream'
import { fileURLToPath, pathToFileURL } from 'node:url'

const pluginPath = fileURLToPath(new URL('../lib/index.js', import.meta.url))
const { apply } = await import(pathToFileURL(pluginPath).href)

const dataDir = await mkdtemp(join(tmpdir(), 'workflow-canvas-knowledge-'))
let route = null
const disposers = []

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
    payload: undefined,
    writeHead(status) { this.status = status },
    end(text) { this.payload = JSON.parse(text) },
  }
  await route.handler(req, res)
  return res
}

const knowledgeDir = join(dataDir, 'knowledge')

// ---------------------------------------------------------------------------
// 1. Empty list, create two bases, ordering, get detail, duplicate names.
// ---------------------------------------------------------------------------
let res = await call('knowledge-list')
assert.equal(res.status, 200)
assert.deepEqual(res.payload.value.bases, [], 'initially empty')

res = await call('knowledge-create', { name: '产品手册', description: '产品相关资料' })
assert.equal(res.status, 200, JSON.stringify(res.payload))
const kb1 = res.payload.value.base
assert.match(kb1.id, /^kb-[a-z0-9]+-[a-z0-9]+$/)
assert.equal(kb1.name, '产品手册')
assert.equal(kb1.description, '产品相关资料')
assert.ok(Number.isFinite(Date.parse(kb1.createdAt)))
assert.equal(kb1.documentCount, 0)
assert.equal(kb1.chunkCount, 0)
assert.equal(res.payload.value.bases.length, 1)

res = await call('knowledge-create', { name: '产品手册' })
assert.equal(res.status, 200, 'duplicate names are allowed')
const kb2 = res.payload.value.base
assert.notEqual(kb2.id, kb1.id, 'duplicate name gets a distinct id')
assert.equal(kb2.description, '')
assert.equal(res.payload.value.bases.length, 2)

res = await call('knowledge-list')
assert.equal(res.payload.value.bases.length, 2)
for (const base of res.payload.value.bases) {
  assert.equal(base.documentCount, 0)
  assert.equal(base.chunkCount, 0)
}

// On-disk shapes.
const indexRaw = JSON.parse(await readFile(join(knowledgeDir, 'index.json'), 'utf8'))
assert.equal(indexRaw.version, 1)
assert.equal(indexRaw.bases.length, 2)
const kb1Raw = JSON.parse(await readFile(join(knowledgeDir, `${kb1.id}.json`), 'utf8'))
assert.equal(kb1Raw.version, 1)
assert.equal(kb1Raw.id, kb1.id)
assert.deepEqual(kb1Raw.documents, [])

res = await call('knowledge-get', { id: kb1.id })
assert.equal(res.status, 200)
assert.equal(res.payload.value.base.id, kb1.id)
assert.equal(res.payload.value.base.name, '产品手册')
assert.deepEqual(res.payload.value.base.documents, [])

// ---------------------------------------------------------------------------
// 2. Add Chinese / English / mixed documents; chunking + count invariants.
// ---------------------------------------------------------------------------
const zhText = Array.from({ length: 12 }, (_, i) =>
  `第${i + 1}段：向量检索先把文档切分成块，再对每个块建立倒排索引，最后按 BM25 打分排序输出结果。`,
).join('\n\n')

const enText = Array.from({ length: 12 }, (_, i) =>
  `Paragraph ${i}: lexical retrieval ranks chunks with BM25 scoring over term frequencies and inverse document frequencies.`,
).join('\n\n')

const mixText = [
  '部署指南：先安装依赖，然后运行构建脚本启动服务。',
  'Use the knowledge-query API to 检索 chunks, then pass the hits to the workflow.',
  '检索接口支持 topK 与 scoreThreshold 参数，默认 topK 为 3。',
].join('\n\n')

res = await call('knowledge-add-doc', { kbId: kb1.id, title: '中文文档', text: zhText })
assert.equal(res.status, 200, JSON.stringify(res.payload))
const zhDoc = res.payload.value.base.documents[0]
assert.equal(zhDoc.title, '中文文档')
assert.equal(zhDoc.chars, zhText.length)
assert.ok(zhDoc.chunks >= 2, 'multi-paragraph Chinese text yields several chunks')

res = await call('knowledge-add-doc', { kbId: kb1.id, text: enText })
assert.equal(res.status, 200)
const enDoc = res.payload.value.base.documents[1]
assert.ok(enDoc.title.startsWith('Paragraph 0:'), 'empty title falls back to first line (60 chars)')
assert.ok(enDoc.title.length <= 60)

res = await call('knowledge-add-doc', { kbId: kb1.id, title: '混合文档', text: mixText })
assert.equal(res.status, 200)
const mixDoc = res.payload.value.base.documents[2]
assert.equal(mixDoc.title, '混合文档')

const baseAfterDocs = res.payload.value.base
assert.equal(baseAfterDocs.documentCount, 3)
const expectedChunks = zhDoc.chunks + enDoc.chunks + mixDoc.chunks
assert.equal(baseAfterDocs.chunkCount, expectedChunks)
assert.ok(Date.parse(baseAfterDocs.updatedAt) >= Date.parse(kb1.createdAt))

// get/list counts agree with the add response.
res = await call('knowledge-get', { id: kb1.id })
assert.equal(res.payload.value.base.documentCount, 3)
assert.equal(res.payload.value.base.chunkCount, expectedChunks)
res = await call('knowledge-list')
const listed = res.payload.value.bases.find((base) => base.id === kb1.id)
assert.equal(listed.documentCount, 3)
assert.equal(listed.chunkCount, expectedChunks)
// Deterministic ordering: updatedAt desc, then name asc, then id asc.
const listedBases = res.payload.value.bases
assert.equal(listedBases.length, 2)
for (let i = 1; i < listedBases.length; i++) {
  const prev = listedBases[i - 1]
  const cur = listedBases[i]
  const ordered = prev.updatedAt > cur.updatedAt
    || (prev.updatedAt === cur.updatedAt && (prev.name < cur.name
      || (prev.name === cur.name && prev.id <= cur.id)))
  assert.ok(ordered, `list order violation at ${i}: ${prev.id} before ${cur.id}`)
}

// Chunk invariants straight from the stored file.
const kb1File = JSON.parse(await readFile(join(knowledgeDir, `${kb1.id}.json`), 'utf8'))
for (const doc of kb1File.documents) {
  assert.equal(doc.chars, doc.text.length)
  assert.equal(doc.text, doc.text.trim())
  assert.equal(doc.chunks.length, doc.chunks.reduce((max, c) => Math.max(max, c.index + 1), 0))
  doc.chunks.forEach((chunk, i) => {
    assert.equal(chunk.index, i, 'chunkIndex contiguous from 0')
    assert.ok(chunk.text.length <= 460, `chunk too long: ${chunk.text.length}`)
    assert.ok(chunk.text.length > 0 && chunk.text === chunk.text.trim())
  })
}

// ---------------------------------------------------------------------------
// 3. Retrieval quality: Chinese, English, mixed, no-hit, topK, threshold.
// ---------------------------------------------------------------------------
res = await call('knowledge-query', { kbId: kb1.id, query: '向量检索' })
assert.equal(res.status, 200, JSON.stringify(res.payload))
let value = res.payload.value.result
assert.equal(value.kbId, kb1.id)
assert.equal(value.kbName, '产品手册')
assert.equal(value.query, '向量检索')
assert.equal(value.topK, 3)
assert.equal(value.totalChunks, expectedChunks)
assert.ok(Number.isFinite(value.tookMs) && value.tookMs >= 0)
assert.ok(value.hits.length >= 1, 'Chinese query hits')
for (const hit of value.hits) {
  assert.ok(hit.score > 0)
  assert.ok(hit.text.length > 0 && hit.text.length <= 1201)
  assert.ok(hit.chunkIndex >= 0)
}
assert.ok(value.hits.some((hit) => hit.documentId === zhDoc.id && hit.text.includes('向量')))

res = await call('knowledge-query', { kbId: kb1.id, query: 'lexical retrieval' })
value = res.payload.value.result
assert.ok(value.hits.length >= 1, 'English query hits')
assert.ok(value.hits[0].text.includes('lexical'))

res = await call('knowledge-query', { kbId: kb1.id, query: '不存在的词语甲乙丙' })
value = res.payload.value.result
assert.deepEqual(value.hits, [], 'no match yields empty hits, not an error')

res = await call('knowledge-query', { kbId: kb1.id, query: '向量 retrieval' })
value = res.payload.value.result
assert.ok(value.hits.length >= 2, 'mixed query hits both Chinese and English chunks')

// topK: explicit 1, default 3, clamping to 1..10.
res = await call('knowledge-query', { kbId: kb1.id, query: '向量检索', topK: 1 })
value = res.payload.value.result
assert.equal(value.topK, 1)
assert.ok(value.hits.length <= 1)
res = await call('knowledge-query', { kbId: kb1.id, query: '向量检索' })
assert.equal(res.payload.value.result.topK, 3, 'default topK is 3')
res = await call('knowledge-query', { kbId: kb1.id, query: '向量检索', topK: 99 })
assert.equal(res.payload.value.result.topK, 10, 'topK clamps to 10')
res = await call('knowledge-query', { kbId: kb1.id, query: '向量检索', topK: 0 })
assert.equal(res.payload.value.result.topK, 1, 'topK clamps to 1')

// scoreThreshold filters; an absurd threshold yields no hits.
res = await call('knowledge-query', { kbId: kb1.id, query: '向量检索', scoreThreshold: 1e9 })
assert.deepEqual(res.payload.value.result.hits, [])
res = await call('knowledge-query', { kbId: kb1.id, query: '向量检索', scoreThreshold: -1 })
assert.equal(res.status, 400)
assert.equal(res.payload.error.code, 'INVALID_REQUEST')

// Deterministic tie-break: identical repeated queries return identical hits.
const q1 = await call('knowledge-query', { kbId: kb1.id, query: '知识库' })
const q2 = await call('knowledge-query', { kbId: kb1.id, query: '知识库' })
assert.deepEqual(q1.payload.value.result.hits, q2.payload.value.result.hits)

// ---------------------------------------------------------------------------
// 4. Deletes and validation errors.
// ---------------------------------------------------------------------------
// Delete a document -> counts drop and retrieval no longer hits its content.
res = await call('knowledge-delete-doc', { kbId: kb1.id, docId: mixDoc.id })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.base.documentCount, 2)
assert.equal(res.payload.value.base.chunkCount, expectedChunks - mixDoc.chunks)
res = await call('knowledge-query', { kbId: kb1.id, query: '部署指南' })
assert.equal(res.status, 200)
assert.ok(!res.payload.value.result.hits.some((hit) => hit.documentId === mixDoc.id))

// Nonexistent doc -> 404.
res = await call('knowledge-delete-doc', { kbId: kb1.id, docId: 'doc-nope-nope' })
assert.equal(res.status, 404)
assert.equal(res.payload.error.code, 'KNOWLEDGE_DOC_NOT_FOUND')

// Validation errors.
res = await call('knowledge-create', { name: '' })
assert.equal(res.status, 400)
assert.equal(res.payload.error.code, 'INVALID_REQUEST')
res = await call('knowledge-create', { name: '   ' })
assert.equal(res.status, 400)
res = await call('knowledge-add-doc', { kbId: kb1.id, text: '' })
assert.equal(res.status, 400)
assert.equal(res.payload.error.code, 'INVALID_REQUEST')
res = await call('knowledge-add-doc', { kbId: kb1.id, text: '   \n  ' })
assert.equal(res.status, 400)
res = await call('knowledge-add-doc', { kbId: kb1.id, text: 'x'.repeat(300_001) })
assert.equal(res.status, 400)
assert.equal(res.payload.error.code, 'KNOWLEDGE_TEXT_TOO_LARGE')
assert.match(res.payload.error.message, /300000/)
res = await call('knowledge-get', { id: 'bad id!' })
assert.equal(res.status, 400)
assert.equal(res.payload.error.code, 'INVALID_REQUEST')
res = await call('knowledge-get', { id: '../escape' })
assert.equal(res.status, 400)
res = await call('knowledge-query', { kbId: kb1.id, query: '   ' })
assert.equal(res.status, 400)
assert.equal(res.payload.error.code, 'INVALID_REQUEST')
res = await call('knowledge-query', { kbId: 'kb-missing-0000', query: 'x' })
assert.equal(res.status, 404)
assert.equal(res.payload.error.code, 'KB_NOT_FOUND')

// ---------------------------------------------------------------------------
// 5. Persistence across store re-creation (re-apply the plugin) and corrupt
//    index/file tolerance.
// ---------------------------------------------------------------------------
for (const dispose of disposers) dispose()
route = null
apply(fakeCtx, { dataDir })
assert.ok(route, 'route re-registered on second apply')

res = await call('knowledge-list')
assert.equal(res.status, 200)
assert.equal(res.payload.value.bases.length, 2, 'bases survive re-creation')
res = await call('knowledge-get', { id: kb1.id })
assert.equal(res.payload.value.base.documentCount, 2)
res = await call('knowledge-query', { kbId: kb1.id, query: '向量检索' })
assert.ok(res.payload.value.result.hits.length >= 1, 'retrieval works after re-creation')

// Corrupt index.json -> list returns [] (200) and quarantines the file.
await writeFile(join(knowledgeDir, 'index.json'), '{ definitely not json', 'utf8')
res = await call('knowledge-list')
assert.equal(res.status, 200)
assert.deepEqual(res.payload.value.bases, [])
const knowledgeFiles = await readdir(knowledgeDir)
assert.ok(knowledgeFiles.some((file) => file.startsWith('index.invalid-')), 'corrupt index quarantined')

// Corrupt KB file -> get reports KB_CORRUPT (404), file quarantined, entry dropped.
await writeFile(join(knowledgeDir, `${kb2.id}.json`), 'not json at all', 'utf8')
res = await call('knowledge-get', { id: kb2.id })
assert.equal(res.status, 404)
assert.equal(res.payload.error.code, 'KB_CORRUPT')
const filesAfterCorrupt = await readdir(knowledgeDir)
assert.ok(filesAfterCorrupt.some((file) => file.startsWith(`${kb2.id}.invalid-`)), 'corrupt KB file quarantined')

// Missing index.json -> empty list (best effort, no crash).
await rm(join(knowledgeDir, 'index.json'), { force: true })
res = await call('knowledge-list')
assert.equal(res.status, 200)
assert.deepEqual(res.payload.value.bases, [])

// ---------------------------------------------------------------------------
// 6. Full HTTP flow on a fresh base; workflow/runs storage untouched.
// ---------------------------------------------------------------------------
const indexFile = join(dataDir, 'index.json')
const runsDir = join(dataDir, 'runs')
const indexBefore = existsSync(indexFile) ? await readFile(indexFile) : null
const runsBefore = existsSync(runsDir) ? (await readdir(runsDir)).sort().join(',') : null

res = await call('knowledge-create', { name: '流程验证库', description: 'HTTP 全流程' })
assert.equal(res.status, 200)
const flowKb = res.payload.value.base
res = await call('knowledge-add-doc', { kbId: flowKb.id, title: '说明', text: '检索流程说明：创建、添加文档、查询、删除。' })
assert.equal(res.status, 200)
const flowDoc = res.payload.value.base.documents[0]
res = await call('knowledge-query', { kbId: flowKb.id, query: '检索流程' })
assert.equal(res.status, 200)
assert.ok(res.payload.value.result.hits.length >= 1)
assert.equal(res.payload.value.result.kbId, flowKb.id)
res = await call('knowledge-delete-doc', { kbId: flowKb.id, docId: flowDoc.id })
assert.equal(res.status, 200)
assert.equal(res.payload.value.base.documentCount, 0)
res = await call('knowledge-delete', { id: flowKb.id })
assert.equal(res.status, 200)
assert.ok(!res.payload.value.bases.some((base) => base.id === flowKb.id))
assert.ok(!existsSync(join(knowledgeDir, `${flowKb.id}.json`)), 'KB file removed')
res = await call('knowledge-get', { id: flowKb.id })
assert.equal(res.status, 404)
assert.equal(res.payload.error.code, 'KB_NOT_FOUND')

// The knowledge flow never touches workflow/runs storage.
const indexAfter = existsSync(indexFile) ? await readFile(indexFile) : null
assert.deepEqual(indexAfter, indexBefore, 'workflows index.json untouched')
const runsAfter = existsSync(runsDir) ? (await readdir(runsDir)).sort().join(',') : null
assert.equal(runsAfter, runsBefore, 'runs directory untouched')

// 7. Regression: the final window must not re-chunk its overlap tail.
// A document exactly at CHUNK_TARGET used to produce dozens of shrinking tail
// chunks because the overlap moved `start` back into the last chunk.
res = await call('knowledge-create', { name: '分块回归库' })
assert.equal(res.status, 200)
const regressionKb = res.payload.value.base
res = await call('knowledge-add-doc', { kbId: regressionKb.id, title: '正好 450 字', text: '测'.repeat(450) })
assert.equal(res.status, 200)
assert.equal(res.payload.value.base.documents[0].chunks, 1, 'exact target-length doc yields exactly one chunk')
res = await call('knowledge-add-doc', { kbId: regressionKb.id, title: '900 字', text: '测'.repeat(900) })
assert.equal(res.status, 200)
const regressionLong = res.payload.value.base.documents.find((doc) => doc.title === '900 字')
assert.ok(regressionLong && regressionLong.chunks <= 3, 'long doc final window stays bounded')
res = await call('knowledge-delete', { id: regressionKb.id })
assert.equal(res.status, 200)

// 8. CJK character-level fallback for single-character / zero-bigram queries.
res = await call('knowledge-create', { name: '单字回退库' })
assert.equal(res.status, 200)
const fallbackKb = res.payload.value.base
res = await call('knowledge-add-doc', {
  kbId: fallbackKb.id,
  title: '回退测试',
  text: '向量检索与知识库检索测试。单字查询应当能够回退匹配到包含该字符的文档块。',
})
assert.equal(res.status, 200)
res = await call('knowledge-query', { kbId: fallbackKb.id, query: '向' })
assert.equal(res.status, 200)
assert.ok(res.payload.value.result.hits.length >= 1, 'single CJK character query falls back to character matching')
assert.equal(res.payload.value.result.hits[0].title, '回退测试')
assert.ok(res.payload.value.result.hits[0].score >= 1)
res = await call('knowledge-query', { kbId: fallbackKb.id, query: '火星' })
assert.equal(res.status, 200)
assert.equal(res.payload.value.result.hits.length, 0, 'no CJK character overlap returns no hits')
res = await call('knowledge-delete', { id: fallbackKb.id })
assert.equal(res.status, 200)

// Cleanup.
for (const dispose of disposers) dispose()
assert.equal(route, null)
await rm(dataDir, { recursive: true, force: true })
console.log('[knowledge-smoke] OK: storage, chunking, BM25 retrieval (zh/en/mixed, topK, threshold, tie-break), validation, persistence, corrupt-file tolerance and full HTTP flow verified; workflow/runs storage untouched')
