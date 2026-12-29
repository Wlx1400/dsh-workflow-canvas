// Duplicate-app smoke test: POST /workflow-canvas/duplicate.
// Verifies the copy result shape, name "<source> 副本", content equivalence
// (excluding app.name), index/activeId update, source file immutability,
// per-app independence, run-history isolation, error envelopes (missing /
// invalid / not-found id, corrupt source), and the virtual-default scenario.
// Regression: /create, /save, /delete, /bootstrap still work.
import assert from 'node:assert/strict'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Readable } from 'node:stream'
import { fileURLToPath, pathToFileURL } from 'node:url'

const pluginPath = fileURLToPath(new URL('../lib/index.js', import.meta.url))
const { apply } = await import(pathToFileURL(pluginPath).href)

const dataDir = await mkdtemp(join(tmpdir(), 'workflow-canvas-duplicate-'))
const virtualDir = await mkdtemp(join(tmpdir(), 'workflow-canvas-duplicate-virtual-'))
const disposers = []
let route = null
let routeVirtual = null

const fakeLlm = {
  listProviders() {
    return [{ id: 'test-provider', name: 'Test Provider' }]
  },
  async listModels() {
    return [{ id: 'test-model', name: 'Test Model' }]
  },
  async *stream() {
    yield { type: 'block-start', index: 0, blockType: 'text' }
    yield { type: 'text-delta', index: 0, text: 'ok' }
    yield { type: 'finish', reason: { kind: 'stop' } }
  },
}

function makeCtx(assignRoute) {
  return {
    get(name) {
      if (name === 'webServer') return { register: (r) => { assignRoute(r); return () => { assignRoute(null) } } }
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
}

apply(makeCtx((r) => { route = r }), { dataDir, requestTimeoutMs: 5000 })
apply(makeCtx((r) => { routeVirtual = r }), { dataDir: virtualDir, requestTimeoutMs: 5000 })
assert.ok(route, 'route registered (main)')
assert.ok(routeVirtual, 'route registered (virtual)')

async function call(target, endpoint, args = {}, headers = { 'sec-fetch-site': 'same-origin' }) {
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
  await target.handler(req, res)
  return res
}

const stripName = (workflow) => {
  const copy = JSON.parse(JSON.stringify(workflow))
  delete copy.app.name
  return copy
}

// A source workflow with a custom node (the schema has no description field;
// the custom node's title/template carry the descriptive content).
const sourceWorkflow = {
  version: '0.2.0',
  kind: 'app',
  app: { mode: 'workflow', name: '源工作流' },
  workflow: {
    graph: {
      nodes: [
        { id: 'start_1', type: 'start', position: { x: 70, y: 190 }, data: { kind: 'start', title: '开始', input: '原始输入' } },
        { id: 'note_1', type: 'template-transform', position: { x: 300, y: 190 }, data: { kind: 'template-transform', title: '说明节点', template: '描述：{{input}}' } },
        { id: 'end_1', type: 'end', position: { x: 600, y: 190 }, data: { kind: 'end', title: '结束' } },
      ],
      edges: [
        { id: 'e1', source: 'start_1', target: 'note_1', sourceHandle: 'out', targetHandle: 'in' },
        { id: 'e2', source: 'note_1', target: 'end_1', sourceHandle: 'out', targetHandle: 'in' },
      ],
    },
  },
}

// 1. Save the default app, then duplicate it.
let res = await call(route, 'save', { workflow: sourceWorkflow })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.id, 'default')
const sourcePath = join(dataDir, 'workflows', 'default.json')
const sourceTextBefore = await readFile(sourcePath, 'utf8')
res = await call(route, 'bootstrap', { id: 'default' })
assert.equal(res.status, 200)
const sourceNormalized = res.payload.value.workflow

res = await call(route, 'duplicate', { id: 'default' })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.ok, true)
const newId = res.payload.value.id
assert.notEqual(newId, 'default')
assert.match(newId, /^wf-/)
assert.equal(res.payload.value.workflow.app.name, '源工作流 副本')
assert.deepEqual(stripName(res.payload.value.workflow), stripName(sourceNormalized), 'content equals source excluding app.name')
assert.equal(res.payload.value.apps.length, 2)
assert.ok(res.payload.value.apps.some((app) => app.id === 'default'))
assert.ok(res.payload.value.apps.some((app) => app.id === newId))
assert.ok(Number.isFinite(Date.parse(res.payload.value.savedAt)))
// Source file untouched; copy file written.
assert.equal(await readFile(sourcePath, 'utf8'), sourceTextBefore, 'source workflow file unchanged')
const copyFile = JSON.parse(await readFile(join(dataDir, 'workflows', `${newId}.json`), 'utf8'))
assert.equal(copyFile.app.name, '源工作流 副本')
// Index: new app present, activeId = the copy.
const index = JSON.parse(await readFile(join(dataDir, 'index.json'), 'utf8'))
assert.equal(index.activeId, newId)
assert.equal(index.apps.length, 2)

// 2. /bootstrap without id returns the copy (activeId moved to it).
res = await call(route, 'bootstrap')
assert.equal(res.status, 200)
assert.equal(res.payload.value.appId, newId)
assert.equal(res.payload.value.workflow.app.name, '源工作流 副本')
assert.equal(res.payload.value.isDefault, false)

// 3. Independence: editing/renaming one app never affects the other.
const renamedCopy = JSON.parse(JSON.stringify(sourceWorkflow))
renamedCopy.app.name = '副本改名'
res = await call(route, 'save', { workflow: renamedCopy, id: newId })
assert.equal(res.status, 200)
res = await call(route, 'bootstrap', { id: 'default' })
assert.equal(res.payload.value.workflow.app.name, '源工作流', 'source keeps its name after copy edit')
const renamedSource = JSON.parse(JSON.stringify(sourceWorkflow))
renamedSource.app.name = '源改名'
res = await call(route, 'save', { workflow: renamedSource, id: 'default' })
assert.equal(res.status, 200)
res = await call(route, 'bootstrap', { id: newId })
assert.equal(res.payload.value.workflow.app.name, '副本改名', 'copy keeps its name after source edit')

// 4. Run-history isolation: history files are keyed per app id and never copied.
await mkdir(join(dataDir, 'runs'), { recursive: true })
await writeFile(join(dataDir, 'runs', 'default.json'), JSON.stringify({
  version: 1,
  runs: [{
    id: 'run-seed-1', appId: 'default', appName: '源改名', input: 'seed question',
    status: 'success', source: 'run',
    startedAt: new Date(1700000000000).toISOString(),
    finishedAt: new Date(1700000001000).toISOString(),
    ms: 1000, result: { output: 'seed answer', steps: [] },
  }],
}, null, 2), 'utf8')
await assert.rejects(
  () => readFile(join(dataDir, 'runs', `${newId}.json`), 'utf8'),
  { code: 'ENOENT' },
  'duplicate must not create/copy a runs file',
)
// A run on the copy writes only the copy's history file.
const fastWf = {
  version: '0.2.0',
  kind: 'app',
  app: { mode: 'workflow', name: 'fast' },
  workflow: {
    graph: {
      nodes: [
        { id: 's', type: 'start', position: { x: 0, y: 0 }, data: { kind: 'start', title: '开始' } },
        { id: 't', type: 'template-transform', position: { x: 100, y: 0 }, data: { kind: 'template-transform', title: 'T', template: 'echo {{input}}' } },
        { id: 'e', type: 'end', position: { x: 200, y: 0 }, data: { kind: 'end', title: '结束' } },
      ],
      edges: [
        { id: 'e1', source: 's', target: 't', sourceHandle: 'out', targetHandle: 'in' },
        { id: 'e2', source: 't', target: 'e', sourceHandle: 'out', targetHandle: 'in' },
      ],
    },
  },
}
res = await call(route, 'run', { id: newId, workflow: fastWf, input: 'copy run' })
assert.equal(res.status, 200, JSON.stringify(res.payload))
const copyRuns = JSON.parse(await readFile(join(dataDir, 'runs', `${newId}.json`), 'utf8'))
assert.equal(copyRuns.runs.length, 1)
assert.equal(copyRuns.runs[0].input, 'copy run')
const sourceRuns = JSON.parse(await readFile(join(dataDir, 'runs', 'default.json'), 'utf8'))
assert.equal(sourceRuns.runs.length, 1, 'source history untouched')
assert.equal(sourceRuns.runs[0].id, 'run-seed-1')

// 5. Error envelopes.
res = await call(route, 'duplicate', {})
assert.equal(res.status, 400)
assert.equal(res.payload.error.code, 'INVALID_REQUEST')
res = await call(route, 'duplicate', { id: 'bad id!' })
assert.equal(res.status, 400)
assert.equal(res.payload.error.code, 'INVALID_APP_ID')
res = await call(route, 'duplicate', { id: 'does-not-exist' })
assert.equal(res.status, 404)
assert.equal(res.payload.error.code, 'APP_NOT_FOUND')

// 6. Corrupt source: duplicate fails, adds no app, leaves the source file alone.
res = await call(route, 'create', { name: '坏源' })
assert.equal(res.status, 200)
const badId = res.payload.value.id
await writeFile(join(dataDir, 'workflows', `${badId}.json`), '{ definitely not json', 'utf8')
const appsBefore = JSON.parse(await readFile(join(dataDir, 'index.json'), 'utf8')).apps.length
res = await call(route, 'duplicate', { id: badId })
assert.equal(res.payload.ok, false)
assert.ok(res.status >= 400, 'corrupt source duplicate fails')
assert.equal(JSON.parse(await readFile(join(dataDir, 'index.json'), 'utf8')).apps.length, appsBefore, 'no app added for corrupt source')
assert.equal(await readFile(join(dataDir, 'workflows', `${badId}.json`), 'utf8'), '{ definitely not json', 'corrupt source file not rewritten/quarantined')

// 7. Virtual default (empty index): duplicating 'default' materializes a real
// app from the built-in default workflow; legacy file untouched; other ids 404.
res = await call(routeVirtual, 'duplicate', { id: 'anything' })
assert.equal(res.status, 404)
assert.equal(res.payload.error.code, 'APP_NOT_FOUND')
res = await call(routeVirtual, 'duplicate', { id: 'default' })
assert.equal(res.status, 200, JSON.stringify(res.payload))
const virtualId = res.payload.value.id
assert.notEqual(virtualId, 'default')
assert.equal(res.payload.value.workflow.app.name, '新工作流 副本')
assert.equal(res.payload.value.apps.length, 1)
const virtualIndex = JSON.parse(await readFile(join(virtualDir, 'index.json'), 'utf8'))
assert.equal(virtualIndex.activeId, virtualId)
assert.equal(virtualIndex.apps.length, 1)
assert.ok(await readFile(join(virtualDir, 'workflows', `${virtualId}.json`), 'utf8'))
await assert.rejects(() => readFile(join(virtualDir, 'workflow.json'), 'utf8'), { code: 'ENOENT' }, 'legacy file must not be created or modified')

// 8. Regression: /create, /save, /bootstrap, /delete still work.
res = await call(route, 'create', { name: '回归应用' })
assert.equal(res.status, 200)
const regId = res.payload.value.id
res = await call(route, 'save', { workflow: sourceWorkflow, id: regId })
assert.equal(res.status, 200)
res = await call(route, 'bootstrap', { id: regId })
assert.equal(res.status, 200)
assert.equal(res.payload.value.appId, regId)
res = await call(route, 'delete', { id: regId })
assert.equal(res.status, 200)
assert.ok(res.payload.value.apps.every((app) => app.id !== regId))

// Cleanup.
for (const dispose of disposers) dispose()
assert.equal(route, null)
assert.equal(routeVirtual, null)
await rm(dataDir, { recursive: true, force: true })
await rm(virtualDir, { recursive: true, force: true })
console.log('[duplicate-smoke] OK: copy shape/name/content, source immutability, independence, history isolation, error envelopes, corrupt source, virtual default and create/save/delete/bootstrap regression verified')