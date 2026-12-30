// Question classifier smoke test: LLM-backed classification, dynamic branch
// handles, resolved prompts, fallback behavior, validation and persistence.
import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Readable } from 'node:stream'
import { fileURLToPath, pathToFileURL } from 'node:url'

const pluginPath = fileURLToPath(new URL('../lib/index.js', import.meta.url))
const { apply } = await import(pathToFileURL(pluginPath).href)

const dataDir = await mkdtemp(join(tmpdir(), 'workflow-canvas-classifier-'))
const disposers = []
let route = null
let streamChunks = []
let lastOptions = null
let llmCalls = 0

const fakeLlm = {
  listProviders() {
    return [{ id: 'p1', name: 'Provider One' }, { id: 'p2', name: 'Provider Two' }]
  },
  async listModels(provider) {
    return provider === 'p2'
      ? [{ id: 'm2', name: 'Model Two' }]
      : [{ id: 'm1', name: 'Model One' }]
  },
  async *stream(options) {
    lastOptions = options
    llmCalls += 1
    for (const chunk of streamChunks) yield chunk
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
    payload: undefined,
    chunks: [],
    writeHead(status) { this.status = status },
    write(text) { this.chunks.push(String(text)); return true },
    end(text) {
      if (text !== undefined) this.payload = JSON.parse(text)
    },
  }
  await route.handler(req, res)
  return res
}

function wf(name, nodes, edges, environmentVariables = []) {
  return {
    version: '0.2.0',
    kind: 'app',
    app: { mode: 'workflow', name },
    workflow: {
      graph: { nodes, edges },
      ...(environmentVariables.length > 0 ? { environmentVariables } : {}),
    },
  }
}
function node(id, type, title, extra = {}) {
  return { id, type, position: { x: 0, y: 0 }, data: { kind: type, title, ...extra } }
}
function edge(source, target, sourceHandle = 'out') {
  return { id: `e-${source}-${sourceHandle}-${target}`, source, target, sourceHandle, targetHandle: 'in' }
}
function stopChunks(text, usage = { inputTokens: 17, outputTokens: 5, totalTokens: 22 }) {
  return [
    { type: 'text-delta', index: 0, text },
    { type: 'usage', usage },
    { type: 'finish', reason: { kind: 'stop' } },
  ]
}
function classifierWf(name, extra = {}, input = '1+1等于几？') {
  return wf(name, [
    node('start_1', 'start', '开始', { input }),
    node('q', 'question-classifier', '问题分类', {
      query: '{{input}}',
      instruction: '根据用户意图选择分类',
      classes: [
        { id: 'math', name: '数学计算', label: '数学' },
        { id: 'greeting', name: '日常问候', label: '问候' },
      ],
      ...extra,
    }),
    node('t_math', 'template-transform', '数学分支', { template: '数学：{{input}}' }),
    node('t_greet', 'template-transform', '问候分支', { template: '问候：{{input}}' }),
    node('end_math', 'end', '数学输出'),
    node('end_greet', 'end', '问候输出'),
  ], [
    edge('start_1', 'q'),
    edge('q', 't_math', 'math'),
    edge('q', 't_greet', 'greeting'),
    edge('t_math', 'end_math'),
    edge('t_greet', 'end_greet'),
  ])
}
function userPayload(options) {
  const user = options.messages.find((message) => message.role === 'user')
  assert.ok(user, 'classifier sends a user message')
  const text = user.content[0].text
  const start = text.indexOf('{')
  assert.ok(start >= 0, 'user message contains a JSON payload')
  return JSON.parse(text.slice(start))
}

// 1. A normal classification selects the matching class id branch, exposes the
//    Dify-compatible fields, and forwards model parameters.
streamChunks = stopChunks('```json\n{"keywords":["1+1"],"category_id":"math","category_name":"数学计算"}\n```')
let res = await call('run', {
  workflow: classifierWf('classifier-math', {
    provider: 'p2',
    model: 'm2',
    temperature: 0.2,
    maxTokens: 256,
    reasoningEffort: 'low',
  }),
})
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.output, '数学：数学计算')
assert.deepEqual(res.payload.value.steps.map((step) => step.title), ['开始', '问题分类', '数学分支', '数学输出'])
const qcStep = res.payload.value.steps[1]
assert.equal(qcStep.nodeType, 'question-classifier')
assert.equal(qcStep.output, '数学计算')
assert.equal(qcStep.fields.class_name, '数学计算')
assert.equal(qcStep.fields.class_label, '数学')
assert.equal(qcStep.fields.class_id, 'math')
assert.equal(qcStep.route, '数学')
assert.equal(qcStep.provider, 'p2')
assert.equal(qcStep.model, 'm2')
assert.deepEqual(JSON.parse(qcStep.fields.usage), { inputTokens: 17, outputTokens: 5, totalTokens: 22 })
assert.deepEqual(res.payload.value.usage, { inputTokens: 17, outputTokens: 5, totalTokens: 22 })
assert.equal(llmCalls, 1)
assert.equal(lastOptions.provider, 'p2')
assert.equal(lastOptions.model, 'm2')
assert.equal(lastOptions.temperature, 0.2)
assert.equal(lastOptions.maxTokens, 256)
assert.equal(lastOptions.reasoningEffort, 'low')
assert.deepEqual(lastOptions.messages.map((message) => message.role), ['system', 'user'])
assert.match(lastOptions.messages[0].content[0].text, /text classification engine/i)
const payload = userPayload(lastOptions)
assert.deepEqual(payload.input_text, ['1+1等于几？'])
assert.deepEqual(payload.categories, [
  { category_id: 'math', category_name: '数学计算' },
  { category_id: 'greeting', category_name: '日常问候' },
])
assert.deepEqual(payload.classification_instructions, ['根据用户意图选择分类'])
assert.equal(res.payload.value.steps.some((step) => step.title === '问候分支'), false)

// 2. Think tags and markdown fences are tolerated; a missing/invalid JSON
//    result falls back to the first class like Dify's resolver.
streamChunks = stopChunks('<think>greeting looks right</think>\n```json\n{"category_id":"greeting","category_name":"日常问候"}\n```')
res = await call('run', { workflow: classifierWf('classifier-greeting') })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.output, '问候：日常问候')
assert.equal(res.payload.value.steps[1].fields.class_id, 'greeting')
assert.equal(res.payload.value.steps[1].route, '问候')

streamChunks = stopChunks('not json at all')
res = await call('run', { workflow: classifierWf('classifier-fallback') })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.steps[1].fields.class_id, 'math')
assert.equal(res.payload.value.steps[1].fields.class_name, '数学计算')
assert.equal(res.payload.value.output, '数学：数学计算')

streamChunks = stopChunks('{"category_id":"unknown","category_name":"日常问候"}')
res = await call('run', { workflow: classifierWf('classifier-name-fallback') })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.steps[1].fields.class_id, 'greeting')

// 3. Query, instruction and class names resolve templates; shared model
//    variables supply model/completion params.
const envVariable = {
  id: 'env-qc',
  name: 'QC_MODEL',
  valueType: 'llm',
  value: {
    provider: 'p3',
    model: 'm3',
    mode: 'chat',
    completionParams: { temperature: 0.8, maxTokens: 88, reasoningEffort: 'high' },
  },
}
const resolvedWf = wf('classifier-resolved', [
  node('start_1', 'start', '开始', { input: 'hello' }),
  node('assign_1', 'variable-assigner', '变量', { assignments: [{ name: 'topic', value: 'T' }] }),
  node('q', 'question-classifier', '分类', {
    query: '{{#nodes.start_1.input#}} / {{#vars.topic#}}',
    instruction: '输入是 {{input}}',
    classes: [
      { id: 'a', name: '关于 {{input}} 的问题', label: 'A' },
      { id: 'b', name: '其他', label: 'B' },
    ],
    modelSelector: ['env', 'QC_MODEL'],
    provider: 'p1',
    model: 'm1',
    temperature: 0.1,
  }),
  node('t_a', 'template-transform', 'A 分支', { template: 'A: {{input}}' }),
  node('t_b', 'template-transform', 'B 分支', { template: 'B: {{input}}' }),
  node('end_a', 'end', 'A 输出'),
  node('end_b', 'end', 'B 输出'),
], [
  edge('start_1', 'assign_1'),
  edge('assign_1', 'q'),
  edge('q', 't_a', 'a'),
  edge('q', 't_b', 'b'),
  edge('t_a', 'end_a'),
  edge('t_b', 'end_b'),
], [envVariable])
streamChunks = stopChunks('{"category_id":"a","category_name":"关于 {{input}} 的问题"}')
res = await call('run', { workflow: resolvedWf })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.steps[2].fields.class_id, 'a')
assert.equal(res.payload.value.steps[2].fields.class_name, '关于 hello 的问题')
assert.equal(res.payload.value.output, 'A: 关于 hello 的问题')
assert.equal(lastOptions.provider, 'p3')
assert.equal(lastOptions.model, 'm3')
assert.equal(lastOptions.temperature, 0.8)
assert.equal(lastOptions.maxTokens, 88)
assert.equal(lastOptions.reasoningEffort, 'high')
const resolvedPayload = userPayload(lastOptions)
assert.deepEqual(resolvedPayload.input_text, ['hello / T'])
assert.deepEqual(resolvedPayload.categories[0], { category_id: 'a', category_name: '关于 hello 的问题' })
assert.deepEqual(resolvedPayload.classification_instructions, ['输入是 hello'])

// 4. Preview stops at the classifier before branch routing.
streamChunks = stopChunks('{"category_id":"greeting"}')
res = await call('run', { workflow: classifierWf('classifier-preview'), stopAtNodeId: 'q' })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.stoppedAt, 'q')
assert.equal(res.payload.value.steps.length, 2)
assert.equal(res.payload.value.steps[1].route, '问候')
assert.equal(res.payload.value.output, '日常问候')

// 5. Validation: empty/duplicate/bad class ids and empty descriptions are rejected.
const invalidWorkflows = [
  ['empty classes', [{ query: '{{input}}', classes: [] }], /至少需要一个分类/],
  ['duplicate ids', [{ classes: [{ id: 'a', name: 'A', label: 'A' }, { id: 'a', name: 'B', label: 'B' }] }], /分类 id 重复/],
  ['bad id', [{ classes: [{ id: 'bad id', name: 'A', label: 'A' }] }], /分类 id 不合法/],
  ['empty name', [{ classes: [{ id: 'a', name: '  ', label: 'A' }] }], /缺少描述/],
]
for (const [label, [extra], pattern] of invalidWorkflows) {
  res = await call('save', {
    workflow: wf(`classifier-invalid-${label}`, [
      node('s', 'start', '开始', { input: 'x' }),
      node('q', 'question-classifier', '分类', { query: '{{input}}', ...extra }),
      node('t', 'template-transform', '模板', { template: '{{input}}' }),
      node('e', 'end', '输出'),
    ], [edge('s', 'q'), edge('q', 't', 'a'), edge('t', 'e')]),
  })
  assert.equal(res.status, 400, `${label}: ${JSON.stringify(res.payload)}`)
  assert.equal(res.payload.error.code, 'INVALID_WORKFLOW', label)
  assert.match(res.payload.error.message, pattern, label)
}

// 6. An unselected branch without an outgoing edge fails with a clear error when
//    that class is chosen; the selected branch itself runs normally.
const partialWf = wf('classifier-partial', [
  node('s', 'start', '开始', { input: 'hello' }),
  node('q', 'question-classifier', '分类', {
    query: '{{input}}',
    classes: [{ id: 'math', name: '数学', label: '数学' }, { id: 'greeting', name: '问候', label: '问候' }],
  }),
  node('t', 'template-transform', '数学分支', { template: '数学：{{input}}' }),
  node('e', 'end', '数学输出'),
], [edge('s', 'q'), edge('q', 't', 'math'), edge('t', 'e')])
streamChunks = stopChunks('{"category_id":"math"}')
res = await call('run', { workflow: partialWf })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.output, '数学：数学')
streamChunks = stopChunks('{"category_id":"greeting"}')
res = await call('run', { workflow: partialWf })
assert.equal(res.status, 400, JSON.stringify(res.payload))
assert.equal(res.payload.error.code, 'INVALID_GRAPH')
assert.match(res.payload.error.message, /问候/)
const noBranchRes = await call('run', { workflow: wf('classifier-no-branch', [
  node('s', 'start', '开始', { input: 'x' }),
  node('q', 'question-classifier', '分类', {
    query: '{{input}}',
    classes: [{ id: 'a', name: 'A', label: 'A' }],
  }),
  node('e', 'end', '输出'),
], [edge('s', 'q')]) })
assert.equal(noBranchRes.status, 400)
assert.match(noBranchRes.payload.error.message, /至少需要一条分类出线/)

// 7. Save/load preserves classes, query, instruction, model params and vision.
const persistWf = classifierWf('classifier-persist', {
  provider: 'p2',
  model: 'm2',
  temperature: 0.4,
  maxTokens: 512,
  reasoningEffort: 'high',
  vision: { enabled: true, imagePaths: ['C:\\images\\a.png'], detail: 'low' },
})
res = await call('save', { workflow: persistWf })
assert.equal(res.status, 200, JSON.stringify(res.payload))
res = await call('bootstrap')
assert.equal(res.status, 200, JSON.stringify(res.payload))
const savedData = res.payload.value.workflow.workflow.graph.nodes.find((item) => item.type === 'question-classifier').data
assert.deepEqual(savedData.classes, persistWf.workflow.graph.nodes[1].data.classes)
assert.equal(savedData.query, '{{input}}')
assert.equal(savedData.instruction, '根据用户意图选择分类')
assert.equal(savedData.provider, 'p2')
assert.equal(savedData.model, 'm2')
assert.equal(savedData.temperature, 0.4)
assert.equal(savedData.maxTokens, 512)
assert.equal(savedData.reasoningEffort, 'high')
assert.deepEqual(savedData.vision, { enabled: true, imagePaths: ['C:\\images\\a.png'], detail: 'low' })

for (const dispose of disposers) dispose()
assert.equal(route, null)
await rm(dataDir, { recursive: true, force: true })
console.log('[question-classifier-smoke] OK: classification, dynamic branches, resolved prompts, fallback, validation, preview and persistence verified')
