// Structured output smoke test: prompt fallback injection, tolerant JSON
// parsing, JSON Schema validation, output fields, errors and DSL-independent
// normalization, driven through the built plugin with a fake DSH ctx.
import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Readable } from 'node:stream'
import { fileURLToPath, pathToFileURL } from 'node:url'

const pluginPath = fileURLToPath(new URL('../lib/index.js', import.meta.url))
const { apply } = await import(pathToFileURL(pluginPath).href)

const dataDir = await mkdtemp(join(tmpdir(), 'workflow-canvas-structured-'))
const disposers = []
let route = null
let streamChunks = []
let lastOptions = null
let llmCalls = 0

const fakeLlm = {
  listProviders() {
    return [{ id: 'p1', name: 'Provider One' }]
  },
  async listModels() {
    return [{ id: 'm1', name: 'Model One' }]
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

function wf(name, nodes, edges) {
  return { version: '0.2.0', kind: 'app', app: { mode: 'workflow', name }, workflow: { graph: { nodes, edges } } }
}
function node(id, type, title, extra = {}) {
  return { id, type, position: { x: 0, y: 0 }, data: { kind: type, title, ...extra } }
}
function edge(source, target) {
  return { id: `e-${source}-${target}`, source, target, sourceHandle: 'out', targetHandle: 'in' }
}
function stopChunks(...texts) {
  return [
    ...texts.map((text) => ({ type: 'text-delta', index: 0, text })),
    { type: 'finish', reason: { kind: 'stop' } },
  ]
}

const schema = {
  type: 'object',
  properties: {
    sentiment: { type: 'string', enum: ['positive', 'negative', 'neutral'] },
    confidence: { type: 'number', minimum: 0, maximum: 1 },
    tags: { type: 'array', items: { type: 'string' } },
    meta: {
      type: 'object',
      properties: { source: { type: 'string' } },
      required: ['source'],
      additionalProperties: false,
    },
  },
  required: ['sentiment', 'confidence'],
  additionalProperties: false,
}
const schemaText = JSON.stringify(schema, null, 2)
const parsedOutput = {
  sentiment: 'positive',
  confidence: 0.92,
  tags: ['great'],
  meta: { source: 'review' },
}
const canonical = JSON.stringify(parsedOutput)

// 1. Prompt injection, prose+fenced JSON parsing, schema validation, fields, downstream variables.
streamChunks = [
  { type: 'text-delta', index: 0, text: 'Here is the JSON:\n```json\n' },
  { type: 'text-delta', index: 0, text: canonical + '\n' },
  { type: 'text-delta', index: 0, text: '```\n' },
  { type: 'finish', reason: { kind: 'stop' } },
]
const structuredWorkflow = wf('structured-output', [
  node('start_1', 'start', '开始', { input: 'I love it' }),
  node('llm_1', 'llm', 'LLM', {
    promptMessages: [
      { role: 'system', text: 'Be accurate.' },
      { role: 'user', text: 'Classify: {{input}}' },
    ],
    structuredOutputEnabled: true,
    structuredOutputSchema: schemaText,
  }),
  node('tpl_1', 'template-transform', '模板', {
    template: 'S={{#nodes.llm_1.structured_output.sentiment#}};C={{#nodes.llm_1.structured_output.confidence#}};M={{#nodes.llm_1.structured_output.meta#}}',
  }),
  node('end_1', 'end', '结束'),
], [edge('start_1', 'llm_1'), edge('llm_1', 'tpl_1'), edge('tpl_1', 'end_1')])

let res = await call('run', { workflow: structuredWorkflow })
assert.equal(res.status, 200, JSON.stringify(res.payload))
const run = res.payload.value
const llmStep = run.steps.find((step) => step.nodeType === 'llm')
assert.ok(llmStep, 'LLM step exists')
assert.equal(llmStep.output, canonical, 'LLM text is the canonical validated JSON')
assert.equal(llmStep.fields.structured_output, canonical)
assert.equal(llmStep.fields['structured_output.sentiment'], 'positive')
assert.equal(llmStep.fields['structured_output.confidence'], '0.92')
assert.equal(llmStep.fields['structured_output.tags'], '["great"]')
assert.equal(llmStep.fields['structured_output.meta'], '{"source":"review"}')
assert.equal(llmStep.fields.reasoning_content, '')
assert.equal(run.output, 'S=positive;C=0.92;M={"source":"review"}', 'top-level and nested JSON output variables resolve downstream')

// Prompt injection is prepended as a system message; the user's messages keep their order.
assert.equal(lastOptions.system, undefined)
assert.equal(lastOptions.messages.length, 3)
assert.deepEqual(lastOptions.messages.map((message) => message.role), ['system', 'system', 'user'])
assert.match(lastOptions.messages[0].content[0].text, /JSON Schema:/)
assert.match(lastOptions.messages[0].content[0].text, /"sentiment"/)
assert.equal(lastOptions.messages[1].content[0].text, 'Be accurate.')
assert.equal(lastOptions.messages[2].content[0].text, 'Classify: I love it')

// 2. Valid JSON with wrong values/extra fields fails with a stable mismatch code and path.
streamChunks = stopChunks('{"sentiment":"angry","confidence":2,"extra":true}')
res = await call('run', { workflow: structuredWorkflow })
assert.equal(res.status, 502, JSON.stringify(res.payload))
assert.equal(res.payload.error.code, 'LLM_STRUCTURED_OUTPUT_MISMATCH')
assert.match(res.payload.error.message, /节点「LLM」失败/)
assert.match(res.payload.error.message, /\$\.sentiment/)
assert.match(res.payload.error.message, /\$\.confidence/)
assert.match(res.payload.error.message, /\$\.extra/)

// 2b. Missing required field is reported too.
streamChunks = stopChunks('{"sentiment":"positive"}')
res = await call('run', { workflow: structuredWorkflow })
assert.equal(res.status, 502, JSON.stringify(res.payload))
assert.equal(res.payload.error.code, 'LLM_STRUCTURED_OUTPUT_MISMATCH')
assert.match(res.payload.error.message, /\$\.confidence/)
assert.match(res.payload.error.message, /缺少必填字段/)

// 3. Non-JSON model answer fails with the invalid-output code.
streamChunks = stopChunks('not json at all')
res = await call('run', { workflow: structuredWorkflow })
assert.equal(res.status, 502, JSON.stringify(res.payload))
assert.equal(res.payload.error.code, 'LLM_STRUCTURED_OUTPUT_INVALID')
assert.match(res.payload.error.message, /结构化输出不是合法 JSON/)

// 4. Invalid configured schemas fail before any model call.
const callsBeforeSchemaError = llmCalls
for (const badSchema of ['{not json', '[]', '{"type":"nope"}', '{"type":"object","properties":{"x":{"type":"nope"}}}']) {
  streamChunks = stopChunks('{"x":"ok"}')
  res = await call('run', { workflow: wf('bad-schema', [
    node('start_1', 'start', '开始', { input: 'x' }),
    node('llm_1', 'llm', 'LLM', { promptMessages: [{ role: 'user', text: 'x' }], structuredOutputEnabled: true, structuredOutputSchema: badSchema }),
    node('end_1', 'end', '结束'),
  ], [edge('start_1', 'llm_1'), edge('llm_1', 'end_1')]) })
  assert.equal(res.status, 400, JSON.stringify(res.payload))
  assert.equal(res.payload.error.code, 'LLM_STRUCTURED_OUTPUT_SCHEMA_INVALID', badSchema)
}
assert.equal(llmCalls, callsBeforeSchemaError, 'invalid schemas never reach the model')

// 5. Legacy systemPrompt/prompt path injects the instruction into options.system.
const simpleSchema = JSON.stringify({
  type: 'object',
  properties: { answer: { type: 'string' } },
  required: ['answer'],
  additionalProperties: false,
})
streamChunks = stopChunks('{"answer":"ok"}')
res = await call('run', { workflow: wf('legacy-structured', [
  node('start_1', 'start', '开始', { input: 'hi' }),
  node('llm_1', 'llm', 'LLM', {
    systemPrompt: 'be brief',
    prompt: 'Return JSON for {{input}}',
    structuredOutputEnabled: true,
    structuredOutputSchema: simpleSchema,
  }),
  node('end_1', 'end', '结束'),
], [edge('start_1', 'llm_1'), edge('llm_1', 'end_1')]) })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.steps[1].output, '{"answer":"ok"}')
assert.equal(res.payload.value.steps[1].fields['structured_output.answer'], 'ok')
assert.match(lastOptions.system, /JSON Schema:/)
assert.match(lastOptions.system, /be brief$/)
assert.equal(lastOptions.messages[0].content[0].text, 'Return JSON for hi')

// 5b. Composition (anyOf) and length/number bounds are enforced.
const comboWorkflow = wf('structured-anyof', [
  node('start_1', 'start', '开始', { input: 'x' }),
  node('llm_1', 'llm', 'LLM', {
    promptMessages: [{ role: 'user', text: 'x' }],
    structuredOutputEnabled: true,
    structuredOutputSchema: JSON.stringify({
      type: 'object',
      properties: {
        value: {
          anyOf: [
            { type: 'string', minLength: 3 },
            { type: 'number', minimum: 10 },
          ],
        },
      },
      required: ['value'],
      additionalProperties: false,
    }),
  }),
  node('end_1', 'end', '结束'),
], [edge('start_1', 'llm_1'), edge('llm_1', 'end_1')])
streamChunks = stopChunks('{"value":"abcd"}')
res = await call('run', { workflow: comboWorkflow })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.steps[1].fields['structured_output.value'], 'abcd')
streamChunks = stopChunks('{"value":4}')
res = await call('run', { workflow: comboWorkflow })
assert.equal(res.status, 502, JSON.stringify(res.payload))
assert.equal(res.payload.error.code, 'LLM_STRUCTURED_OUTPUT_MISMATCH')
assert.match(res.payload.error.message, /anyOf/)
streamChunks = stopChunks('{"value":"ab"}')
res = await call('run', { workflow: comboWorkflow })
assert.equal(res.status, 502, JSON.stringify(res.payload))
assert.equal(res.payload.error.code, 'LLM_STRUCTURED_OUTPUT_MISMATCH')

// 6. Save/load keeps the structured-output settings.
res = await call('save', { workflow: structuredWorkflow })
assert.equal(res.status, 200, JSON.stringify(res.payload))
res = await call('bootstrap')
assert.equal(res.status, 200, JSON.stringify(res.payload))
const savedLlm = res.payload.value.workflow.workflow.graph.nodes.find((item) => item.type === 'llm').data
assert.equal(savedLlm.structuredOutputEnabled, true)
assert.equal(savedLlm.structuredOutputSchema, schemaText)

// 7. AI schema generation (Dify's third structured-output tab).
const aiGeneratedSchema = {
  type: 'object',
  properties: {
    sentiment: { type: 'string', enum: ['positive', 'negative', 'neutral'], description: 'Overall sentiment' },
    confidence: { type: 'number', minimum: 0, maximum: 1 },
  },
  required: ['sentiment', 'confidence'],
  additionalProperties: false,
}
streamChunks = [
  { type: 'text-delta', index: 0, text: '```json\n' },
  { type: 'text-delta', index: 0, text: JSON.stringify(aiGeneratedSchema) },
  { type: 'text-delta', index: 0, text: '\n```' },
  { type: 'finish', reason: { kind: 'stop' } },
]
const callsBeforeAi = llmCalls
res = await call('generate-schema', {
  description: '提取评论情感、置信度和摘要',
  provider: 'p2',
  model: 'm2',
  temperature: 0.4,
  maxTokens: 123,
})
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.schema, JSON.stringify(aiGeneratedSchema, null, 2))
assert.equal(res.payload.value.provider, 'p2')
assert.equal(res.payload.value.model, 'm2')
assert.equal(llmCalls, callsBeforeAi + 1)
assert.equal(lastOptions.provider, 'p2')
assert.equal(lastOptions.model, 'm2')
assert.equal(lastOptions.temperature, 0.4)
assert.equal(lastOptions.maxTokens, 123)
assert.equal(lastOptions.system, undefined)
assert.equal(lastOptions.messages.length, 2)
assert.deepEqual(lastOptions.messages.map((message) => message.role), ['system', 'user'])
assert.match(lastOptions.messages[0].content[0].text, /JSON Schema/)
assert.match(lastOptions.messages[1].content[0].text, /提取评论情感、置信度和摘要/)

// 7b. Generated schema is normalized for the editor (closed object, required list
// filtered to known properties) and never returns a schema with $ref.
streamChunks = stopChunks(JSON.stringify({
  type: 'object',
  properties: { result: { type: 'string' }, score: { type: 'number' } },
  required: ['result', 'ghost'],
}))
res = await call('generate-schema', { description: '结果和分数' })
assert.equal(res.status, 200, JSON.stringify(res.payload))
const normalizedAiSchema = JSON.parse(res.payload.value.schema)
assert.deepEqual(normalizedAiSchema.required, ['result'])
assert.equal(normalizedAiSchema.additionalProperties, false)

streamChunks = stopChunks(JSON.stringify({
  type: 'object',
  properties: { item: { $ref: '#/definitions/item' } },
  required: ['item'],
  additionalProperties: false,
}))
res = await call('generate-schema', { description: '带引用的输出' })
assert.equal(res.status, 502, JSON.stringify(res.payload))
assert.equal(res.payload.error.code, 'LLM_SCHEMA_GENERATION_FAILED')
assert.match(res.payload.error.message, /\$ref/)

// 7c. Invalid output and blank descriptions produce stable errors; blank input
// never reaches the model.
streamChunks = stopChunks('not a JSON schema')
res = await call('generate-schema', { description: '坏输出' })
assert.equal(res.status, 502, JSON.stringify(res.payload))
assert.equal(res.payload.error.code, 'LLM_SCHEMA_GENERATION_FAILED')

const callsBeforeBlank = llmCalls
res = await call('generate-schema', { description: '   ' })
assert.equal(res.status, 400, JSON.stringify(res.payload))
assert.equal(res.payload.error.code, 'LLM_SCHEMA_GENERATION_INVALID_REQUEST')
assert.equal(llmCalls, callsBeforeBlank)

for (const dispose of disposers) dispose()
assert.equal(route, null)
await rm(dataDir, { recursive: true, force: true })
console.log('[llm-structured-output-smoke] OK: prompt injection, tolerant parsing, schema validation, fields/variables, errors and persistence verified')
