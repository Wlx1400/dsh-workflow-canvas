// LLM context and citation smoke test (Dify Block D):
// {{#context#}} injection from a knowledge-retrieval node, context from a plain
// upstream value, disabled context, legacy prompt fields, citation/source
// field emission, error handling, and save/load persistence.
import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Readable } from 'node:stream'
import { fileURLToPath, pathToFileURL } from 'node:url'

const pluginPath = fileURLToPath(new URL('../lib/index.js', import.meta.url))
const { apply } = await import(pathToFileURL(pluginPath).href)

const dataDir = await mkdtemp(join(tmpdir(), 'workflow-canvas-context-'))
const disposers = []
let route = null
let lastOptions = null
let llmCalls = 0

const fakeLlm = {
  listProviders() {
    return [{ id: 'p1', name: 'Provider p1' }]
  },
  async listModels() {
    return [{ id: 'm1', name: 'Model m1' }]
  },
  async *stream(options) {
    lastOptions = options
    llmCalls += 1
    yield { type: 'text-delta', index: 0, text: 'CTX-OK' }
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
function edge(source, target) {
  return { id: `e-${source}-${target}`, source, target, sourceHandle: 'out', targetHandle: 'in' }
}
function capturedMessages() {
  return lastOptions.messages.map((message) => ({
    role: message.role,
    text: message.content?.[0]?.text,
  }))
}

// Knowledge base used as the context source.
let res = await call('knowledge-create', { name: '上下文测试库', description: 'Block D context sources' })
assert.equal(res.status, 200, JSON.stringify(res.payload))
const kb = res.payload.value.base
const docText = '上下文变量把知识检索结果注入提示词，并保留来源归属。'
  + ' Context variables inject retrieved knowledge into the prompt while retaining source attribution.'
res = await call('knowledge-add-doc', { kbId: kb.id, title: '上下文说明', text: docText })
assert.equal(res.status, 200, JSON.stringify(res.payload))

// 1. Knowledge context: {{#context#}} is replaced with the retrieval result;
//    the LLM emits citations taken from the referenced node's sources.
llmCalls = 0
lastOptions = null
const knowledgeContextWf = wf('context-knowledge', [
  node('start_1', 'start', 'Start', { input: '上下文变量' }),
  node('knowledge_1', 'knowledge-retrieval', 'Knowledge', { knowledgeBaseId: kb.id, query: '{{input}}', topK: 1 }),
  node('llm_1', 'llm', 'LLM', {
    promptMessages: [
      { role: 'system', text: '仅根据上下文回答。' },
      { role: 'user', text: '资料：\n{{#context#}}\n\n请总结。' },
    ],
    context: { enabled: true, variable: '{{#nodes.knowledge_1.result#}}' },
  }),
  node('end_1', 'end', 'End'),
], [edge('start_1', 'knowledge_1'), edge('knowledge_1', 'llm_1'), edge('llm_1', 'end_1')])
res = await call('run', { workflow: knowledgeContextWf })
assert.equal(res.status, 200, JSON.stringify(res.payload))
const knowledgeSteps = res.payload.value.steps
const knowledgeStep = knowledgeSteps.find((step) => step.nodeType === 'knowledge-retrieval')
const llmStep = knowledgeSteps.find((step) => step.nodeType === 'llm')
assert.ok(knowledgeStep && llmStep, 'knowledge and llm steps present')
assert.equal(knowledgeStep.fields.result, knowledgeStep.output, 'knowledge result aliases formatted text')
assert.match(knowledgeStep.fields.sources, /^上下文说明#\d+$/)
assert.equal(llmStep.fields.citations, knowledgeStep.fields.sources)
assert.equal(llmCalls, 1)
assert.deepEqual(capturedMessages(), [
  { role: 'system', text: '仅根据上下文回答。' },
  { role: 'user', text: `资料：\n${knowledgeStep.output}\n\n请总结。` },
])
assert.equal(res.payload.value.output, 'CTX-OK')

// 2. Context from a plain upstream value is inserted verbatim and never
//    recursively parsed as a template (the literal token below would throw if
//    it were resolved). No knowledge source means an empty citations field.
llmCalls = 0
lastOptions = null
const literalInput = 'LITERAL {{#nodes.missing.text#}}'
const plainContextWf = wf('context-plain', [
  node('start_1', 'start', 'Start', { input: literalInput }),
  node('llm_1', 'llm', 'LLM', {
    promptMessages: [{ role: 'user', text: '[{{#context#}}]' }],
    context: { enabled: true, variable: '{{input}}' },
  }),
  node('end_1', 'end', 'End'),
], [edge('start_1', 'llm_1'), edge('llm_1', 'end_1')])
res = await call('run', { workflow: plainContextWf })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.deepEqual(capturedMessages(), [{ role: 'user', text: `[${literalInput}]` }])
assert.equal(res.payload.value.steps.find((step) => step.nodeType === 'llm').fields.citations, '')

// 3. Disabled context: the placeholder becomes empty and no citations field is
//    emitted, even when a variable is configured.
llmCalls = 0
lastOptions = null
const disabledContextWf = wf('context-disabled', [
  node('start_1', 'start', 'Start', { input: 'SECRET' }),
  node('llm_1', 'llm', 'LLM', {
    promptMessages: [{ role: 'user', text: 'A{{#context#}}B {{input}}' }],
    context: { enabled: false, variable: '{{input}}' },
  }),
  node('end_1', 'end', 'End'),
], [edge('start_1', 'llm_1'), edge('llm_1', 'end_1')])
res = await call('run', { workflow: disabledContextWf })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.deepEqual(capturedMessages(), [{ role: 'user', text: 'AB SECRET' }])
const disabledLlmStep = res.payload.value.steps.find((step) => step.nodeType === 'llm')
assert.equal(disabledLlmStep.fields.citations, undefined, 'disabled context does not emit citations')

// 4. Legacy systemPrompt/prompt fields also support {{#context#}}.
llmCalls = 0
lastOptions = null
const legacyContextWf = wf('context-legacy', [
  node('start_1', 'start', 'Start', { input: 'LEGACY-CONTEXT' }),
  node('llm_1', 'llm', 'LLM', {
    systemPrompt: '系统上下文：{{#context#}}',
    prompt: '问题：{{input}}',
    context: { enabled: true, variable: '{{input}}' },
  }),
  node('end_1', 'end', 'End'),
], [edge('start_1', 'llm_1'), edge('llm_1', 'end_1')])
res = await call('run', { workflow: legacyContextWf })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(lastOptions.system, '系统上下文：LEGACY-CONTEXT')
assert.deepEqual(capturedMessages(), [{ role: 'user', text: '问题：LEGACY-CONTEXT' }])

// 5. A missing context reference fails before any model call.
llmCalls = 0
lastOptions = null
const missingContextWf = wf('context-missing', [
  node('start_1', 'start', 'Start', { input: 'go' }),
  node('llm_1', 'llm', 'LLM', {
    promptMessages: [{ role: 'user', text: '{{#context#}}' }],
    context: { enabled: true, variable: '{{#nodes.missing.text#}}' },
  }),
  node('end_1', 'end', 'End'),
], [edge('start_1', 'llm_1'), edge('llm_1', 'end_1')])
res = await call('run', { workflow: missingContextWf })
assert.equal(res.status, 400, JSON.stringify(res.payload))
assert.equal(res.payload.error.code, 'VARIABLE_NOT_FOUND')
assert.equal(llmCalls, 0, 'missing context never reaches the LLM service')

// 6. Save/load keeps context enabled state and reference.
res = await call('save', { workflow: knowledgeContextWf })
assert.equal(res.status, 200, JSON.stringify(res.payload))
res = await call('bootstrap')
assert.equal(res.status, 200, JSON.stringify(res.payload))
const savedLlm = res.payload.value.workflow.workflow.graph.nodes.find((item) => item.type === 'llm').data
assert.deepEqual(savedLlm.context, { enabled: true, variable: '{{#nodes.knowledge_1.result#}}' })
assert.deepEqual(savedLlm.promptMessages[1].text, '资料：\n{{#context#}}\n\n请总结。')
const savedKnowledge = res.payload.value.workflow.workflow.graph.nodes.find((item) => item.type === 'knowledge-retrieval').data
assert.equal(savedKnowledge.knowledgeBaseId, kb.id)

for (const dispose of disposers) dispose()
assert.equal(route, null)
await rm(dataDir, { recursive: true, force: true })
console.log('[context-citations-smoke] OK: context injection, knowledge citations, disabled/legacy/missing paths and persistence verified')
