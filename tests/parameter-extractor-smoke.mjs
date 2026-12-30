// Parameter extractor smoke test: structured extraction, prompt schema,
// success/fallback semantics, shared model variables, validation and persistence.
import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Readable } from 'node:stream'
import { fileURLToPath, pathToFileURL } from 'node:url'

const pluginPath = fileURLToPath(new URL('../lib/index.js', import.meta.url))
const { apply } = await import(pathToFileURL(pluginPath).href)

const dataDir = await mkdtemp(join(tmpdir(), 'workflow-canvas-extractor-'))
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
function stopChunks(text, usage = { inputTokens: 21, outputTokens: 9, totalTokens: 30 }) {
  return [
    { type: 'text-delta', index: 0, text },
    { type: 'usage', usage },
    { type: 'finish', reason: { kind: 'stop' } },
  ]
}
const fullParams = [
  { name: 'name', type: 'string', description: '用户姓名', required: true },
  { name: 'age', type: 'number', description: '用户年龄', required: true },
  { name: 'city', type: 'string', description: '所在城市', required: false },
  { name: 'hobbies', type: 'array[string]', description: '兴趣爱好列表', required: false },
  { name: 'vip', type: 'boolean', description: '是否为会员', required: false },
  { name: 'scores', type: 'array[number]', description: '分数列表', required: false },
  { name: 'meta', type: 'array[object]', description: '其他信息对象', required: false },
  { name: 'flags', type: 'array[boolean]', description: '标记列表', required: false },
]
function extractorWf(name, parameters = fullParams, extra = {}, input = '张三，28岁，来自北京，喜欢篮球和音乐。') {
  return wf(name, [
    node('start_1', 'start', '开始', { input }),
    node('pe', 'parameter-extractor', '参数提取', {
      query: '{{input}}',
      instruction: '按输入提取',
      parameters,
      ...extra,
    }),
    node('tpl', 'template-transform', '模板', {
      template: '姓名={{#nodes.pe.name#}} 年龄={{#nodes.pe.age#}} 成功={{#nodes.pe.__is_success#}}',
    }),
    node('end_1', 'end', '输出'),
  ], [edge('start_1', 'pe'), edge('pe', 'tpl'), edge('tpl', 'end_1')])
}
function simpleExtractorWf(name, parameters, extra = {}, input = '待提取文本') {
  return wf(name, [
    node('start_1', 'start', '开始', { input }),
    node('pe', 'parameter-extractor', '参数提取', {
      query: '{{input}}',
      instruction: '',
      parameters,
      ...extra,
    }),
    node('end_1', 'end', '输出'),
  ], [edge('start_1', 'pe'), edge('pe', 'end_1')])
}
function userPayload(options) {
  const user = options.messages.find((message) => message.role === 'user')
  assert.ok(user, 'extractor sends a user message')
  const text = user.content[0].text
  const start = text.indexOf('{')
  assert.ok(start >= 0, 'user message contains a JSON payload')
  return JSON.parse(text.slice(start))
}

// 1. Typed extraction populates every field, exposes the success flags and
//    passes the typed JSON map as the downstream input.
streamChunks = stopChunks('```json\n' + JSON.stringify({
  name: '张三',
  age: 28,
  city: '北京',
  hobbies: ['篮球', '音乐'],
  vip: true,
  scores: [98, 87.5],
  meta: [{ note: 'ok' }],
  flags: [true, false],
}) + '\n```')
let res = await call('run', {
  workflow: extractorWf('extractor-full', fullParams, {
    provider: 'p2',
    model: 'm2',
    temperature: 0.2,
    maxTokens: 300,
    reasoningEffort: 'low',
  }),
})
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.output, '姓名=张三 年龄=28 成功=1')
assert.deepEqual(res.payload.value.steps.map((step) => step.title), ['开始', '参数提取', '模板', '输出'])
const peStep = res.payload.value.steps[1]
assert.equal(peStep.nodeType, 'parameter-extractor')
assert.equal(peStep.fields.name, '张三')
assert.equal(peStep.fields.age, '28')
assert.equal(peStep.fields.city, '北京')
assert.equal(peStep.fields.hobbies, '["篮球","音乐"]')
assert.equal(peStep.fields.vip, 'true')
assert.equal(peStep.fields.scores, '[98,87.5]')
assert.equal(peStep.fields.meta, '[{"note":"ok"}]')
assert.equal(peStep.fields.flags, '[true,false]')
assert.equal(peStep.fields.__is_success, '1')
assert.equal(peStep.fields.__reason, '')
assert.deepEqual(JSON.parse(peStep.fields.__usage), { inputTokens: 21, outputTokens: 9, totalTokens: 30 })
assert.deepEqual(JSON.parse(peStep.output), {
  name: '张三',
  age: 28,
  city: '北京',
  hobbies: ['篮球', '音乐'],
  vip: true,
  scores: [98, 87.5],
  meta: [{ note: 'ok' }],
  flags: [true, false],
})
assert.equal(peStep.provider, 'p2')
assert.equal(peStep.model, 'm2')
assert.deepEqual(res.payload.value.usage, { inputTokens: 21, outputTokens: 9, totalTokens: 30 })
assert.equal(llmCalls, 1)
assert.equal(lastOptions.provider, 'p2')
assert.equal(lastOptions.model, 'm2')
assert.equal(lastOptions.temperature, 0.2)
assert.equal(lastOptions.maxTokens, 300)
assert.equal(lastOptions.reasoningEffort, 'low')
assert.deepEqual(lastOptions.messages.map((message) => message.role), ['system', 'user'])
assert.match(lastOptions.messages[0].content[0].text, /parameter extraction engine/i)
const payload = userPayload(lastOptions)
assert.equal(payload.input_text, '张三，28岁，来自北京，喜欢篮球和音乐。')
assert.equal(payload.instructions, '按输入提取')
assert.deepEqual(payload.schema.required, ['name', 'age'])
assert.deepEqual(payload.schema.properties.hobbies, {
  type: 'array',
  description: '兴趣爱好列表',
  items: { type: 'string' },
})
assert.equal(payload.schema.properties.age.type, 'number')

// 2. Validation failures keep the run successful but set __is_success=0 and
//    coerce/fallback each value like the reference implementation.
streamChunks = stopChunks('```json\n{"name":42,"age":"30","active":"yes","level":"bronze"}\n```')
const fourParams = [
  { name: 'name', type: 'string', description: '姓名', required: true },
  { name: 'age', type: 'number', description: '年龄', required: true },
  { name: 'active', type: 'boolean', description: '是否活跃', required: true },
  { name: 'level', type: 'string', description: '等级', required: false, options: ['gold', 'silver'] },
]
res = await call('run', { workflow: simpleExtractorWf('extractor-invalid-values', fourParams) })
assert.equal(res.status, 200, JSON.stringify(res.payload))
let step = res.payload.value.steps[1]
assert.equal(step.fields.__is_success, '0')
assert.match(step.fields.__reason, /参数「name」的值类型不符合 string/)
assert.equal(step.fields.name, '')
assert.equal(step.fields.age, '30')
assert.equal(step.fields.active, 'false')
assert.equal(step.fields.level, 'bronze')
assert.deepEqual(JSON.parse(step.output), { name: '', age: 30, active: false, level: 'bronze' })

streamChunks = stopChunks('{"name":"张三"}')
const optionalParams = [
  { name: 'name', type: 'string', description: '姓名', required: true },
  { name: 'nickname', type: 'string', description: '昵称', required: false },
]
res = await call('run', { workflow: simpleExtractorWf('extractor-count', optionalParams) })
assert.equal(res.status, 200, JSON.stringify(res.payload))
step = res.payload.value.steps[1]
assert.equal(step.fields.__is_success, '0')
assert.match(step.fields.__reason, /参数数量不匹配/)
assert.equal(step.fields.name, '张三')
assert.equal(step.fields.nickname, '')

streamChunks = stopChunks('{"name":"张三","other":1}')
res = await call('run', {
  workflow: simpleExtractorWf('extractor-missing-required', [
    { name: 'name', type: 'string', description: '姓名', required: true },
    { name: 'age', type: 'number', description: '年龄', required: true },
  ]),
})
assert.equal(res.status, 200, JSON.stringify(res.payload))
step = res.payload.value.steps[1]
assert.equal(step.fields.__is_success, '0')
assert.match(step.fields.__reason, /缺少必填参数「age」/)
assert.equal(step.fields.age, '0')

streamChunks = stopChunks('I cannot extract that.')
res = await call('run', {
  workflow: simpleExtractorWf('extractor-no-json', [
    { name: 'name', type: 'string', description: '姓名', required: true },
    { name: 'age', type: 'number', description: '年龄', required: true },
  ]),
})
assert.equal(res.status, 200, JSON.stringify(res.payload))
step = res.payload.value.steps[1]
assert.equal(step.fields.__is_success, '0')
assert.match(step.fields.__reason, /无法从模型响应中解析 JSON/)
assert.deepEqual(JSON.parse(step.output), { name: '', age: 0 })

streamChunks = stopChunks('{"level":"gold"}')
res = await call('run', {
  workflow: simpleExtractorWf('extractor-enum-ok', [
    { name: 'level', type: 'string', description: '等级', required: true, options: ['gold', 'silver'] },
  ]),
})
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.steps[1].fields.__is_success, '1')
assert.equal(res.payload.value.steps[1].fields.level, 'gold')

// 3. Query and instruction resolve variables; shared model variables override
//    the model and completion parameters.
const envVariable = {
  id: 'env-pe',
  name: 'PE_MODEL',
  valueType: 'llm',
  value: {
    provider: 'p3',
    model: 'm3',
    mode: 'chat',
    completionParams: { temperature: 0.7, maxTokens: 77, reasoningEffort: 'high' },
  },
}
const resolvedWf = wf('extractor-resolved', [
  node('start_1', 'start', '开始', { input: 'hello' }),
  node('assign_1', 'variable-assigner', '变量', { assignments: [{ name: 'subject', value: 'Alice' }] }),
  node('pe', 'parameter-extractor', '参数提取', {
    query: '{{#nodes.start_1.input#}} / {{#vars.subject#}}',
    instruction: '抽取 {{input}} 的姓名',
    parameters: [{ name: 'name', type: 'string', description: '姓名', required: true }],
    modelSelector: ['env', 'PE_MODEL'],
    provider: 'p1',
    model: 'm1',
    temperature: 0.1,
  }),
  node('end_1', 'end', '输出'),
], [edge('start_1', 'assign_1'), edge('assign_1', 'pe'), edge('pe', 'end_1')], [envVariable])
streamChunks = stopChunks('{"name":"Alice"}')
res = await call('run', { workflow: resolvedWf })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.steps[2].fields.__is_success, '1')
assert.equal(res.payload.value.steps[2].fields.name, 'Alice')
assert.equal(lastOptions.provider, 'p3')
assert.equal(lastOptions.model, 'm3')
assert.equal(lastOptions.temperature, 0.7)
assert.equal(lastOptions.maxTokens, 77)
assert.equal(lastOptions.reasoningEffort, 'high')
const resolvedPayload = userPayload(lastOptions)
assert.equal(resolvedPayload.input_text, 'hello / Alice')
assert.equal(resolvedPayload.instructions, '抽取 hello 的姓名')

// 4. Preview stops at the extractor; invalid or empty query is rejected.
streamChunks = stopChunks('{"name":"张三"}')
res = await call('run', {
  workflow: simpleExtractorWf('extractor-preview', [{ name: 'name', type: 'string', description: '姓名', required: true }]),
  stopAtNodeId: 'pe',
})
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.stoppedAt, 'pe')
assert.equal(res.payload.value.steps.length, 2)
assert.equal(res.payload.value.steps[1].fields.name, '张三')
res = await call('run', {
  workflow: simpleExtractorWf('extractor-empty-query', [{ name: 'name', type: 'string', description: '姓名', required: true }], {}, '   '),
})
assert.equal(res.status, 400, JSON.stringify(res.payload))
assert.equal(res.payload.error.code, 'PARAMETER_EXTRACTOR_QUERY_EMPTY')

// 5. Save validation covers empty parameters, bad/reserved/duplicate names,
//    unsupported types, empty descriptions and the parameter cap.
const invalidCases = [
  ['empty', [], /至少需要一个提取参数/],
  ['bad-name', [{ name: 'bad name', type: 'string', description: 'x', required: false }], /参数名不合法/],
  ['long-name', [{ name: 'a'.repeat(31), type: 'string', description: 'x', required: false }], /参数名不合法/],
  ['reserved', [{ name: '__is_success', type: 'string', description: 'x', required: false }], /保留名称/],
  ['duplicate', [
    { name: 'a', type: 'string', description: 'x', required: false },
    { name: 'a', type: 'number', description: 'y', required: false },
  ], /参数名重复/],
  ['bad-type', [{ name: 'a', type: 'object', description: 'x', required: false }], /类型不支持/],
  ['empty-desc', [{ name: 'a', type: 'string', description: ' ', required: false }], /缺少描述/],
  ['too-many', Array.from({ length: 31 }, (_, index) => ({ name: `p${index}`, type: 'string', description: 'x', required: false })), /参数过多/],
]
for (const [label, parameters, pattern] of invalidCases) {
  res = await call('save', { workflow: simpleExtractorWf(`extractor-invalid-${label}`, parameters) })
  assert.equal(res.status, 400, `${label}: ${JSON.stringify(res.payload)}`)
  assert.equal(res.payload.error.code, 'INVALID_WORKFLOW', label)
  assert.match(res.payload.error.message, pattern, label)
}

// 6. Save/load preserves parameters (including enum options), instruction,
//    model params and vision; legacy bool/select types are canonicalized.
const persistParams = [
  { name: 'name', type: 'string', description: '姓名', required: true },
  { name: 'level', type: 'select', description: '等级', required: false, options: ['gold', 'silver'] },
  { name: 'vip', type: 'bool', description: '是否会员', required: false },
]
const persistWf = simpleExtractorWf('extractor-persist', persistParams, {
  provider: 'p2',
  model: 'm2',
  temperature: 0.4,
  maxTokens: 512,
  reasoningEffort: 'high',
  instruction: '提取 {{input}}',
  vision: { enabled: true, imagePaths: ['C:\\images\\b.png'], detail: 'low' },
})
res = await call('save', { workflow: persistWf })
assert.equal(res.status, 200, JSON.stringify(res.payload))
res = await call('bootstrap')
assert.equal(res.status, 200, JSON.stringify(res.payload))
const saved = res.payload.value.workflow.workflow.graph.nodes.find((item) => item.type === 'parameter-extractor').data
assert.equal(saved.query, '{{input}}')
assert.equal(saved.instruction, '提取 {{input}}')
assert.deepEqual(saved.parameters, [
  { name: 'name', type: 'string', description: '姓名', required: true },
  { name: 'level', type: 'string', description: '等级', required: false, options: ['gold', 'silver'] },
  { name: 'vip', type: 'boolean', description: '是否会员', required: false },
])
assert.equal(saved.provider, 'p2')
assert.equal(saved.model, 'm2')
assert.equal(saved.temperature, 0.4)
assert.equal(saved.maxTokens, 512)
assert.equal(saved.reasoningEffort, 'high')
assert.deepEqual(saved.vision, { enabled: true, imagePaths: ['C:\\images\\b.png'], detail: 'low' })

for (const dispose of disposers) dispose()
assert.equal(route, null)
await rm(dataDir, { recursive: true, force: true })
console.log('[parameter-extractor-smoke] OK: typed extraction, schema prompt, success flags, fallbacks, shared model variables, preview, validation and persistence verified')
