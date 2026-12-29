// Host smoke test: drive the built plugin's local API with a fake DSH context.
// Verifies persistence, the Start -> LLM -> End engine, model routing, and error handling.
import assert from 'node:assert/strict'
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Readable } from 'node:stream'
import { fileURLToPath, pathToFileURL } from 'node:url'

const pluginPath = fileURLToPath(new URL('../lib/index.js', import.meta.url))
const { apply, inject, isPrivateAddress, assertPublicUrl, createStore } = await import(pathToFileURL(pluginPath).href)

// The Host half must wait for both services and re-apply when they are
// recomposed; otherwise routes/tool registrations are silently lost.
assert.deepEqual([...inject].sort(), ['tools', 'webServer'], 'declares webServer and tools as inject dependencies')

const dataDir = await mkdtemp(join(tmpdir(), 'workflow-canvas-smoke-'))
let route = null
const disposers = []
let lastStreamOptions = null
let llmShouldFail = false

const fakeLlm = {
  listProviders() {
    return [{ id: 'test-provider', name: 'Test Provider' }]
  },
  async listModels() {
    return [{ id: 'test-model', name: 'Test Model' }]
  },
  async *stream(options) {
    lastStreamOptions = options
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

const fakeCtx = {
  get(name) {
    if (name === 'webServer') return { register: (r) => { route = r; return () => { route = null } } }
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

apply(fakeCtx, { dataDir, requestTimeoutMs: 5000 })
assert.ok(route, 'route registered')
assert.equal(route.kind, 'prefix')
assert.equal(route.path, '/workflow-canvas')

async function call(endpoint, args = {}, headers = { 'sec-fetch-site': 'same-origin' }) {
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
  await route.handler(req, res)
  return res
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

// 1. bootstrap returns default workflow + default model
let res = await call('bootstrap')
assert.equal(res.status, 200)
assert.equal(res.payload.ok, true)
assert.equal(res.payload.value.isDefault, true)
assert.equal(res.payload.value.workflow.workflow.graph.nodes.length, 3)
assert.deepEqual(res.payload.value.model, { provider: 'test-provider', model: 'test-model', reasoningEffort: 'low' })
assert.equal(res.payload.value.models.length, 1)

// 2. run default workflow using the node's start input
res = await call('run', {})
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.output, 'Hello from fake model')
assert.equal(res.payload.value.steps.length, 3)
assert.equal(res.payload.value.steps[0].nodeType, 'start')
assert.equal(res.payload.value.steps[1].nodeType, 'llm')
assert.equal(res.payload.value.steps[1].provider, 'test-provider')
assert.equal(res.payload.value.steps[1].model, 'test-model')
assert.equal(res.payload.value.usage.totalTokens, 7)
assert.equal(lastStreamOptions.provider, 'test-provider')
assert.equal(lastStreamOptions.model, 'test-model')
assert.equal(lastStreamOptions.reasoningEffort, 'low')
assert.deepEqual(lastStreamOptions.messages[0], { role: 'user', content: [{ type: 'text', text: '请回答：用一句话说明 Dify 与 DSH 的关系。' }] })
assert.equal(lastStreamOptions.system, '你是一名严谨、简洁的技术助手。')

// 3. explicit input, prompt edit, save, reload
const workflow = res.payload.value.workflow ?? (await call('bootstrap')).payload.value.workflow
const edited = JSON.parse(JSON.stringify(workflow))
edited.app.name = 'smoke'
const llmNode = edited.workflow.graph.nodes.find((node) => node.type === 'llm')
llmNode.data.prompt = 'Echo: {{ input }}'
llmNode.data.systemPrompt = 'be brief'
res = await call('save', { workflow: edited })
assert.equal(res.status, 200)
assert.ok(res.payload.value.savedAt)
const saved = JSON.parse(await readFile(join(dataDir, 'workflows', 'default.json'), 'utf8'))
assert.equal(saved.app.name, 'smoke')
res = await call('bootstrap')
assert.equal(res.payload.value.isDefault, false)
assert.equal(res.payload.value.workflow.app.name, 'smoke')
res = await call('run', { workflow: edited, input: 'abc' })
assert.equal(res.status, 200)
assert.equal(lastStreamOptions.messages[0].content[0].text, 'Echo: abc')
assert.equal(lastStreamOptions.system, 'be brief')

// 3a. per-node LLM overrides (provider/model/reasoningEffort/temperature) reach the DSH LLM request.
const overrideWorkflow = JSON.parse(JSON.stringify(edited))
const overrideLlm = overrideWorkflow.workflow.graph.nodes.find((node) => node.type === 'llm')
overrideLlm.data.provider = 'other-provider'
overrideLlm.data.model = 'other-model'
overrideLlm.data.reasoningEffort = 'max'
overrideLlm.data.temperature = 0.3
res = await call('run', { workflow: overrideWorkflow, input: 'ov' })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(lastStreamOptions.provider, 'other-provider')
assert.equal(lastStreamOptions.model, 'other-model')
assert.equal(lastStreamOptions.reasoningEffort, 'max')
assert.equal(lastStreamOptions.temperature, 0.3)

// 3b. multi-workflow: create, active switch, explicit load, delete and error codes.
res = await call('create', { name: 'Second' })
assert.equal(res.status, 200, JSON.stringify(res.payload))
const secondId = res.payload.value.id
assert.match(secondId, /^wf-/)
assert.equal(res.payload.value.apps.length, 2)
assert.equal(res.payload.value.workflow.app.name, 'Second')
res = await call('bootstrap')
assert.equal(res.payload.value.appId, secondId)
assert.equal(res.payload.value.workflow.app.name, 'Second')
res = await call('bootstrap', { id: 'default' })
assert.equal(res.status, 200)
assert.equal(res.payload.value.appId, 'default')
assert.equal(res.payload.value.workflow.app.name, 'smoke')
assert.equal(res.payload.value.apps.length, 2)
res = await call('delete', { id: secondId })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.activeId, 'default')
assert.equal(res.payload.value.apps.length, 1)
assert.equal(res.payload.value.workflow.app.name, 'smoke')
res = await call('bootstrap', { id: 'does-not-exist' })
assert.equal(res.status, 404)
assert.equal(res.payload.error.code, 'APP_NOT_FOUND')
res = await call('bootstrap', { id: 'bad id!' })
assert.equal(res.status, 400)
assert.equal(res.payload.error.code, 'INVALID_APP_ID')

// 3c. Dify DSL import/export endpoints (adapter integration through the public API).
const difyDsl = {
  version: '0.7.0',
  kind: 'app',
  app: { name: 'Imported from Dify', mode: 'workflow' },
  workflow: {
    graph: {
      nodes: [
        { id: 'dify_start', type: 'custom', position: { x: 0, y: 0 }, data: { type: 'start', title: 'Start', variables: [{ variable: 'question', label: 'Question', type: 'text-input', default: 'hello' }] } },
        { id: 'dify_tpl', type: 'custom', position: { x: 240, y: 0 }, data: { type: 'template-transform', title: 'Template', template: 'Echo {{#dify_start.question#}}' } },
        { id: 'dify_end', type: 'custom', position: { x: 480, y: 0 }, data: { type: 'end', title: 'End' } },
      ],
      edges: [
        { id: 'de1', source: 'dify_start', target: 'dify_tpl', sourceHandle: 'source', targetHandle: 'target' },
        { id: 'de2', source: 'dify_tpl', target: 'dify_end', sourceHandle: 'source', targetHandle: 'target' },
      ],
    },
  },
}
res = await call('import-dsl', { dsl: difyDsl })
assert.equal(res.status, 200, JSON.stringify(res.payload))
const importedWorkflow = res.payload.value.workflow
assert.equal(importedWorkflow.app.name, 'Imported from Dify')
assert.deepEqual(importedWorkflow.workflow.graph.nodes.map((node) => node.type), ['start', 'template-transform', 'end'])
assert.equal(importedWorkflow.workflow.graph.nodes[0].data.input, 'hello')
assert.equal(importedWorkflow.workflow.graph.nodes[1].data.template, 'Echo {{input}}')
res = await call('run', { workflow: importedWorkflow, input: 'hi' })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.output, 'Echo hi')
res = await call('export-dsl', { workflow: importedWorkflow })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.dsl.version, '0.7.0')
assert.equal(res.payload.value.dsl.kind, 'app')
assert.equal(res.payload.value.dsl.workflow.graph.nodes.length, 3)
assert.equal(res.payload.value.dsl.app.name, 'Imported from Dify')
res = await call('export-dsl', { workflow: importedWorkflow, saveToFile: true })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.ok(res.payload.value.path, 'export should return the saved path')
assert.match(res.payload.value.path, /exports/)
const exportedText = await readFile(res.payload.value.path, 'utf8')
assert.match(exportedText, /0\.7\.0/)
// Dify agent node -> Studio agent (simplified); Studio agent -> placeholder Dify agent on export.
const difyAgentDsl = {
  version: '0.7.0',
  kind: 'app',
  app: { name: 'Agent DSL', mode: 'workflow' },
  workflow: {
    graph: {
      nodes: [
        { id: 'agent_start', type: 'custom', position: { x: 0, y: 0 }, data: { type: 'start', title: 'Start', variables: [{ variable: 'question', label: 'Question', type: 'text-input', default: 'hi' }] } },
        { id: 'agent_node', type: 'custom', position: { x: 240, y: 0 }, data: { type: 'agent', title: 'Agent', prompt_template: [{ role: 'user', text: 'Do {{#agent_start.question#}}' }], agent_strategy_name: 'function_calling', tools: [] } },
        { id: 'agent_end', type: 'custom', position: { x: 480, y: 0 }, data: { type: 'end', title: 'End' } },
      ],
      edges: [
        { id: 'ae1', source: 'agent_start', target: 'agent_node', sourceHandle: 'source', targetHandle: 'target' },
        { id: 'ae2', source: 'agent_node', target: 'agent_end', sourceHandle: 'source', targetHandle: 'target' },
      ],
    },
  },
}
res = await call('import-dsl', { dsl: difyAgentDsl })
assert.equal(res.status, 200, JSON.stringify(res.payload))
const importedAgent = res.payload.value.workflow.workflow.graph.nodes.find((node) => node.type === 'agent')
assert.ok(importedAgent, 'agent node should be imported')
assert.equal(importedAgent.data.prompt, 'Do {{input}}')
assert.ok(res.payload.value.warnings.some((warning) => /Agent/.test(warning)))
res = await call('export-dsl', { workflow: res.payload.value.workflow })
assert.equal(res.status, 200, JSON.stringify(res.payload))
const exportedAgent = res.payload.value.dsl.workflow.graph.nodes.find((node) => node.data.type === 'agent')
assert.ok(exportedAgent, 'agent node should be exported as a Dify agent placeholder')
assert.ok(res.payload.value.warnings.some((warning) => /Agent/.test(warning)))
res = await call('import-dsl', { dsl: {} })
assert.equal(res.status, 400)
assert.match(res.payload.error.code, /^DIFY_DSL_/)

// 4. invalid workflow -> 400 INVALID_WORKFLOW
const broken = JSON.parse(JSON.stringify(edited))
broken.workflow.graph.nodes = broken.workflow.graph.nodes.filter((node) => node.type !== 'start')
res = await call('run', { workflow: broken })
assert.equal(res.status, 400)
assert.equal(res.payload.ok, false)
assert.equal(res.payload.error.code, 'INVALID_WORKFLOW')

// 5. missing end -> 400
const noEnd = JSON.parse(JSON.stringify(edited))
noEnd.workflow.graph.nodes = noEnd.workflow.graph.nodes.filter((node) => node.type !== 'end')
noEnd.workflow.graph.edges = noEnd.workflow.graph.edges.filter((edge) => edge.target !== 'end_1')
res = await call('run', { workflow: noEnd })
assert.equal(res.status, 400)
assert.equal(res.payload.error.code, 'INVALID_GRAPH')

// 6. method + cross-site + unknown endpoint errors
res = await call('bootstrap', {}, { 'sec-fetch-site': 'cross-site' })
assert.equal(res.status, 403)
res = await call('nope')
assert.equal(res.status, 404)
assert.equal(res.payload.error.code, 'UNKNOWN_ENDPOINT')

// 7. LLM failure surfaces a stable error
llmShouldFail = true
res = await call('run', { workflow: edited, input: 'fail' })
assert.equal(res.status, 502)
assert.equal(res.payload.ok, false)
assert.equal(res.payload.error.code, 'FAKE_ERROR')
llmShouldFail = false

// 8. P1 nodes: variable-assigner -> template-transform -> end, plus node/vars refs
const varsWorkflow = wf('vars', [
  node('s', 'start', '开始', { input: '' }),
  node('a', 'variable-assigner', '赋值', { assignments: [{ name: 'label', value: '{{input}}' }] }),
  node('t1', 'template-transform', 'T1', { template: 'A:{{input}}' }),
  node('t2', 'template-transform', 'T2', { template: 'B:{{#nodes.t1.text#}}|{{#vars.label#}}|{{#t1.text#}}', }),
  node('e', 'end', '结束'),
], [edge('s', 'a'), edge('a', 't1'), edge('t1', 't2'), edge('t2', 'e')])
res = await call('run', { workflow: varsWorkflow, input: 'world' })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.output, 'B:A:world|world|A:world')
assert.equal(res.payload.value.steps.length, 5)
assert.equal(res.payload.value.variables.label, 'world')

// LLM prompt can read variables and the start input field.
const llmVarWorkflow = wf('llmvar', [
  node('s', 'start', '开始', { input: '' }),
  node('a', 'variable-assigner', '赋值', { assignments: [{ name: 'label', value: '{{input}}' }] }),
  node('l', 'llm', 'LLM', { prompt: 'Echo {{#vars.label#}} | {{#nodes.s.input#}}' }),
  node('e', 'end', '结束'),
], [edge('s', 'a'), edge('a', 'l'), edge('l', 'e')])
res = await call('run', { workflow: llmVarWorkflow, input: 'hi' })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(lastStreamOptions.messages[0].content[0].text, 'Echo hi | hi')

// 9. if-else true/false branches: only the active branch executes.
function branchWorkflow(input, logic = 'and', conditions = null) {
  return wf(`branch-${input}-${logic}`, [
    node('s', 'start', '开始', { input: '' }),
    node('cond', 'if-else', '条件', {
      logic,
      conditions: conditions ?? [{ left: '{{input}}', operator: 'contains', right: 'ok' }],
    }),
    node('yes', 'template-transform', '真分支', { template: 'TRUE:{{input}}' }),
    node('no', 'template-transform', '假分支', { template: 'FALSE:{{input}}' }),
    node('e', 'end', '结束'),
  ], [
    edge('s', 'cond'),
    edge('cond', 'yes', 'true'),
    edge('cond', 'no', 'false'),
    edge('yes', 'e'),
    edge('no', 'e'),
  ])
}
res = await call('run', { workflow: branchWorkflow('ok'), input: 'ok' })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.output, 'TRUE:ok')
assert.deepEqual(res.payload.value.steps.map((step) => step.nodeId), ['s', 'cond', 'yes', 'e'])
assert.equal(res.payload.value.steps[1].branch, 'true')

res = await call('run', { workflow: branchWorkflow('nope'), input: 'nope' })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.output, 'FALSE:nope')
assert.deepEqual(res.payload.value.steps.map((step) => step.nodeId), ['s', 'cond', 'no', 'e'])
assert.equal(res.payload.value.steps[1].branch, 'false')

// AND logic needs both conditions; OR logic needs either.
res = await call('run', {
  workflow: branchWorkflow('a', 'and', [
    { left: '{{input}}', operator: 'contains', right: 'a' },
    { left: '{{input}}', operator: 'contains', right: 'b' },
  ]),
  input: 'a',
})
assert.equal(res.payload.value.output, 'FALSE:a')
res = await call('run', {
  workflow: branchWorkflow('ab', 'and', [
    { left: '{{input}}', operator: 'contains', right: 'a' },
    { left: '{{input}}', operator: 'contains', right: 'b' },
  ]),
  input: 'ab',
})
assert.equal(res.payload.value.output, 'TRUE:ab')
res = await call('run', {
  workflow: branchWorkflow('b', 'or', [
    { left: '{{input}}', operator: 'contains', right: 'a' },
    { left: '{{input}}', operator: 'contains', right: 'b' },
  ]),
  input: 'b',
})
assert.equal(res.payload.value.output, 'TRUE:b')

// 10. unresolved variable reference -> 400 VARIABLE_NOT_FOUND with path in the message.
res = await call('run', {
  workflow: wf('bad-ref', [
    node('s', 'start', '开始', { input: 'x' }),
    node('t', 'template-transform', '模板', { template: '{{#vars.missing#}}' }),
    node('e', 'end', '结束'),
  ], [edge('s', 't'), edge('t', 'e')]),
})
assert.equal(res.status, 400)
assert.equal(res.payload.error.code, 'VARIABLE_NOT_FOUND')
assert.match(res.payload.error.message, /vars\.missing/)

// 11. if-else without its false edge -> INVALID_GRAPH.
res = await call('run', {
  workflow: wf('missing-false', [
    node('s', 'start', '开始', { input: 'x' }),
    node('cond', 'if-else', '条件', { conditions: [{ left: '{{input}}', operator: 'equals', right: 'x' }] }),
    node('yes', 'template-transform', '真分支', { template: '{{input}}' }),
    node('e', 'end', '结束'),
  ], [edge('s', 'cond'), edge('cond', 'yes', 'true'), edge('yes', 'e')]),
})
assert.equal(res.status, 400)
assert.equal(res.payload.error.code, 'INVALID_GRAPH')
assert.match(res.payload.error.message, /false/)

// 12. cycle is rejected even though the graph also has a valid-looking branch.
res = await call('run', {
  workflow: wf('cycle', [
    node('s', 'start', '开始', { input: 'x' }),
    node('cond', 'if-else', '条件', { conditions: [{ left: '{{input}}', operator: 'equals', right: 'x' }] }),
    node('a', 'template-transform', '循环', { template: '{{input}}' }),
    node('e', 'end', '结束'),
  ], [edge('s', 'cond'), edge('cond', 'a', 'true'), edge('cond', 'e', 'false'), edge('a', 'cond')]),
})
assert.equal(res.status, 400)
assert.equal(res.payload.error.code, 'INVALID_GRAPH')
assert.match(res.payload.error.message, /环/)

// 13. v0.1.0 (P0) workflow is accepted and saved as v0.2.0.
const legacy = { ...varsWorkflow, version: '0.1.0' }
res = await call('save', { workflow: legacy })
assert.equal(res.status, 200, JSON.stringify(res.payload))
const savedLegacy = JSON.parse(await readFile(join(dataDir, 'workflows', 'default.json'), 'utf8'))
assert.equal(savedLegacy.version, '0.2.0')
res = await call('run', { workflow: legacy, input: 'legacy' })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.output, 'B:A:legacy|legacy|A:legacy')

// 14. a UTF-8 BOM written by Windows tools is tolerated on load.
await writeFile(join(dataDir, 'workflows', 'default.json'), '\uFEFF' + JSON.stringify(varsWorkflow), 'utf8')
res = await call('bootstrap')
assert.equal(res.status, 200)
assert.equal(res.payload.value.isDefault, false)
assert.equal(res.payload.value.workflow.app.name, 'vars')

// 14b. deleting the last app returns a virtual default app.
res = await call('delete', { id: 'default' })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.isDefault, true)
assert.equal(res.payload.value.activeId, 'default')
assert.equal(res.payload.value.apps.length, 1)

// 14c. legacy single workflow.json is migrated to workflows/default.json by a fresh store.
const legacyDir = await mkdtemp(join(tmpdir(), 'workflow-canvas-legacy-'))
await writeFile(join(legacyDir, 'workflow.json'), JSON.stringify(legacy), 'utf8')
const legacyStore = createStore(legacyDir)
const migrated = await legacyStore.loadApp()
assert.equal(migrated.isDefault, false)
assert.equal(migrated.appId, 'default')
assert.equal(migrated.workflow.app.name, 'vars')
const migratedIndex = JSON.parse(await readFile(join(legacyDir, 'index.json'), 'utf8'))
assert.equal(migratedIndex.activeId, 'default')
const migratedWorkflow = JSON.parse(await readFile(join(legacyDir, 'workflows', 'default.json'), 'utf8'))
assert.equal(migratedWorkflow.version, '0.2.0')
await rm(legacyDir, { recursive: true, force: true })

// 15. HTTP SSRF guard: private/reserved addresses and non-http schemes are blocked.
for (const address of ['127.0.0.1', '10.1.2.3', '172.16.0.1', '192.168.1.1', '169.254.1.1', '100.64.0.1', '::1', 'fc00::1', 'fe80::1', '2001:db8::1', '::ffff:127.0.0.1', '::ffff:7f00:1']) {
  assert.equal(isPrivateAddress(address), true, `expected private: ${address}`)
}
for (const address of ['8.8.8.8', '93.184.216.34', '2606:4700:4700::1111']) {
  assert.equal(isPrivateAddress(address), false, `expected public: ${address}`)
}
for (const blocked of ['http://127.0.0.1:58481/', 'http://10.0.0.1/', 'http://localhost/', 'http://[::1]/']) {
  await assert.rejects(() => assertPublicUrl(blocked), (error) => error.code === 'HTTP_BLOCKED_PRIVATE_NETWORK')
}
for (const invalid of ['file:///etc/passwd', 'ftp://example.com/', 'http://user:pass@example.com/', 'not a url']) {
  await assert.rejects(() => assertPublicUrl(invalid), (error) => error.code === 'HTTP_INVALID_URL')
}

// HTTP node through the engine: a private URL fails with the stable code and never fetches.
res = await call('run', {
  workflow: wf('http-blocked', [
    node('s', 'start', '开始', { input: 'x' }),
    node('h', 'http', 'HTTP', { method: 'GET', url: 'http://127.0.0.1:58481/workflow-canvas/bootstrap' }),
    node('e', 'end', '结束'),
  ], [edge('s', 'h'), edge('h', 'e')]),
})
assert.equal(res.status, 400)
assert.equal(res.payload.error.code, 'HTTP_BLOCKED_PRIVATE_NETWORK')

// 16. Code node fails closed when no sandbox is available (never runs unconfined).
res = await call('run', {
  workflow: wf('code-no-sandbox', [
    node('s', 'start', '开始', { input: 'hello' }),
    node('c', 'code', '代码', { language: 'python', code: 'def main(inputs):\n    return {"text": inputs["input"]}\n' }),
    node('e', 'end', '结束'),
  ], [edge('s', 'c'), edge('c', 'e')]),
})
assert.equal(res.status, 503)
assert.equal(res.payload.error.code, 'CODE_SANDBOX_UNAVAILABLE')

// 16b. Agent node fails closed when the DSH agent service is unavailable (fake ctx has none).
res = await call('run', {
  workflow: wf('agent-no-service', [
    node('s', 'start', '开始', { input: 'hi' }),
    node('a', 'agent', 'Agent', { prompt: 'do something' }),
    node('e', 'end', '结束'),
  ], [edge('s', 'a'), edge('a', 'e')]),
})
assert.equal(res.status, 503)
assert.equal(res.payload.error.code, 'AGENT_SERVICE_UNAVAILABLE')

// 17. cleanup disposer removes the route and data directory can be removed
for (const dispose of disposers) dispose()
assert.equal(route, null)
await rm(dataDir, { recursive: true, force: true })
console.log('[host-smoke] OK: nodes, HTTP SSRF guard, Code fail-closed, multi-workflow, Dify DSL import/export and legacy migration verified')
