// Integration Trigger smoke test: output-schema helpers, normalization and
// trigger/Start rules, local /integration-event validation and source history,
// event parameter defaults, manual root runs and paused integration runs.
import assert from 'node:assert/strict'
import { mkdtemp, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Readable } from 'node:stream'
import { fileURLToPath, pathToFileURL } from 'node:url'

const pluginPath = fileURLToPath(new URL('../lib/index.js', import.meta.url))
const {
  apply,
  buildIntegrationEventFields,
  integrationSamplePayload,
  parseIntegrationOutputSchema,
} = await import(pathToFileURL(pluginPath).href)

// ---------------------------------------------------------------------------
// Pure output-schema / event-field helpers.
// ---------------------------------------------------------------------------
{
  const schema = {
    type: 'object',
    properties: {
      message: { type: 'string' },
      amount: { type: 'number' },
      region: { type: 'string' },
      raw: { type: 'object' },
      optional: { type: 'string' },
    },
    required: ['message'],
  }
  const schemaText = JSON.stringify(schema)
  assert.deepEqual(Object.keys(parseIntegrationOutputSchema(schemaText).properties), ['message', 'amount', 'region', 'raw', 'optional'])
  assert.deepEqual(parseIntegrationOutputSchema('').properties, {})
  assert.deepEqual(integrationSamplePayload(schemaText), {
    message: '示例值',
    amount: 1,
    region: '示例值',
    raw: {},
    optional: '示例值',
  })
  assert.deepEqual(integrationSamplePayload(schemaText, JSON.stringify({ region: 'cn', message: '静态消息' })), {
    message: '静态消息',
    amount: 1,
    region: 'cn',
    raw: {},
    optional: '示例值',
  })
  assert.deepEqual(buildIntegrationEventFields(
    schemaText,
    JSON.stringify({ region: 'cn' }),
    { message: 'hello', amount: 42, raw: { k: 1 } },
  ), {
    message: 'hello',
    amount: '42',
    region: 'cn',
    raw: '{"k":1}',
    optional: '',
  })
  assert.throws(() => buildIntegrationEventFields(schemaText, '{}', { amount: 1, raw: {} }), /缺少必填事件字段/)
  assert.throws(() => buildIntegrationEventFields(schemaText, '{}', { message: 1 }), /类型不符合 Schema/)
  assert.throws(() => buildIntegrationEventFields(schemaText, '{}', { message: 'x', amount: '42' }), /类型不符合 Schema/)
  assert.throws(() => buildIntegrationEventFields(schemaText, '[]', { message: 'x' }), /事件参数必须是 JSON 对象/)
  assert.throws(() => buildIntegrationEventFields(schemaText, '{"bad-name": 1}', { message: 'x' }), /事件参数名不合法/)
  assert.deepEqual(buildIntegrationEventFields('', '{"region":"cn"}', { message: 'hello' }), {
    region: 'cn',
    message: 'hello',
  })
  assert.throws(() => parseIntegrationOutputSchema('{"type":"string"}'), /顶层 type 必须为 object/)
  assert.throws(() => parseIntegrationOutputSchema('{"type":"object","properties":{"bad-name":{"type":"string"}}}'), /字段名不合法/)
  assert.throws(() => parseIntegrationOutputSchema('{"type":"object","properties":{},"required":["x"]}'), /不在 properties 中/)
  assert.throws(() => parseIntegrationOutputSchema('not-json'), /不是合法 JSON/)
}

// ---------------------------------------------------------------------------
// HTTP normalization, local event injection, validation and history.
// ---------------------------------------------------------------------------
const dataDir = await mkdtemp(join(tmpdir(), 'workflow-canvas-integration-'))
let route = null
const disposers = []
const fakeCtx = {
  get(name) {
    if (name === 'webServer') return { register: (r) => { route = r; return () => { route = null } } }
    if (name === 'agentDefaultModel') return { currentSelection: () => ({ provider: 'p', model: 'm' }) }
    if (name === 'tools') return { register: () => () => {} }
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
function assertStatus(res, status) {
  assert.equal(res.status, status, JSON.stringify(res.payload))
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
const eventSchema = JSON.stringify({
  type: 'object',
  properties: {
    message: { type: 'string' },
    amount: { type: 'number' },
    region: { type: 'string' },
    raw: { type: 'object' },
  },
  required: ['message'],
})
function integrationTrigger(extra = {}) {
  return node('integ_1', 'trigger-integration', '事件触发', {
    integrationEventName: 'order.created',
    integrationEventLabel: '订单创建',
    integrationProviderName: '本地订单',
    integrationProviderId: 'local-orders',
    integrationProviderType: 'builtin',
    integrationOutputSchema: eventSchema,
    integrationEventParameters: JSON.stringify({ region: 'cn' }),
    integrationEventConfigurations: '{}',
    ...extra,
  })
}
function integrationWorkflow(name, options = {}) {
  const {
    triggerExtra = {},
    includeStart = false,
    includeHuman = false,
  } = options
  const trigger = integrationTrigger(triggerExtra)
  const template = node('tpl_1', 'template-transform', '整理', {
    template: 'summary={{#nodes.integ_1.message#}};amount={{#nodes.integ_1.amount#}};region={{#nodes.integ_1.region#}};raw={{#nodes.integ_1.raw#}}',
  })
  const human = node('human_1', 'human-input', '确认', {
    formContent: '确认 {{#$output.note#}}',
    humanInputs: [{ name: 'note', type: 'paragraph', defaultSource: 'constant', defaultValue: '' }],
    humanActions: [{ id: 'submit', title: '提交' }],
  })
  const end = includeHuman
    ? node('end_1', 'end', '结束', {
        outputs: [
          { name: 'note', value: '{{#nodes.human_1.note#}}', type: 'string' },
          { name: 'trigger_source', value: '{{#nodes.integ_1.trigger_source#}}', type: 'string' },
        ],
      })
    : node('end_1', 'end', '结束', {
        outputs: [
          { name: 'summary', value: '{{input}}', type: 'string' },
          { name: 'trigger_source', value: '{{#nodes.integ_1.trigger_source#}}', type: 'string' },
        ],
      })
  const nodes = []
  if (includeStart) nodes.push(node('start_1', 'start', '开始', { input: 'x' }))
  nodes.push(trigger)
  nodes.push(includeHuman ? human : template)
  nodes.push(end)
  const edges = []
  if (includeStart) edges.push(edge('start_1', 'integ_1'))
  edges.push(edge('integ_1', includeHuman ? 'human_1' : 'tpl_1'))
  if (includeHuman) edges.push(edge('human_1', 'end_1', 'submit'))
  else edges.push(edge('tpl_1', 'end_1'))
  return wf(name, nodes, edges)
}
async function history(id) {
  const res = await call('run-history', { id, limit: 20 })
  assertStatus(res, 200)
  return res.payload.value.runs
}

// 1. Save, manual run, integration run and history source.
{
  const created = await call('create', { name: 'integration-http' })
  assertStatus(created, 200)
  const id = created.payload.value.id
  const workflow = integrationWorkflow('integration-http')
  assertStatus(await call('save', { workflow, id }), 200)
  const loaded = await call('bootstrap', { id })
  assertStatus(loaded, 200)
  const saved = loaded.payload.value.workflow.workflow.graph.nodes.find((item) => item.type === 'trigger-integration')
  assert.equal(saved.data.integrationEventName, 'order.created')
  assert.equal(saved.data.integrationProviderName, '本地订单')
  assert.equal(JSON.parse(saved.data.integrationOutputSchema).properties.amount.type, 'number')
  assert.equal(JSON.parse(saved.data.integrationEventParameters).region, 'cn')

  // Manual Run from the trigger root uses trigger_source=manual.
  const manual = await call('run', { workflow, id })
  assertStatus(manual, 200)
  assert.equal(manual.payload.value.outputs.trigger_source, 'manual')
  assert.equal(manual.payload.value.outputs.summary, 'summary=;amount=;region=cn;raw=')
  assert.equal(manual.payload.value.steps[0].nodeType, 'trigger-integration')
  assert.equal(manual.payload.value.steps[0].fields.trigger_source, 'manual')
  assert.equal(manual.payload.value.steps[0].fields.message, '')
  assert.equal(manual.payload.value.steps[0].fields.region, 'cn')

  // Local integration event: payload + configured static parameters.
  const fired = await call('integration-event', {
    id,
    nodeId: 'integ_1',
    eventName: 'order.created',
    payload: { message: 'hello', amount: 42, raw: { k: 1 } },
  })
  assertStatus(fired, 200)
  const firedValue = fired.payload.value
  assert.ok(firedValue.runId)
  assert.equal(firedValue.result.outputs.trigger_source, 'integration')
  assert.equal(firedValue.result.outputs.summary, 'summary=hello;amount=42;region=cn;raw={"k":1}')
  assert.equal(firedValue.result.steps[0].fields.trigger_type, 'integration')
  assert.equal(firedValue.result.steps[0].fields.trigger_source, 'integration')
  assert.equal(firedValue.result.steps[0].fields.message, 'hello')
  assert.equal(firedValue.result.steps[0].fields.region, 'cn')
  assert.equal(firedValue.result.steps[0].fields.raw, '{"k":1}')

  let runs = await history(id)
  assert.equal(runs.length, 2)
  assert.equal(runs[0].source, 'integration')
  assert.equal(runs[0].status, 'success')
  assert.equal(runs[1].source, 'run')

  // Invalid payloads/event names never create history.
  const invalidCases = [
    { args: { id, nodeId: 'integ_1', payload: { amount: 1, raw: {} } }, code: 'INTEGRATION_EVENT_INVALID' },
    { args: { id, nodeId: 'integ_1', payload: { message: 1 } }, code: 'INTEGRATION_EVENT_INVALID' },
    { args: { id, nodeId: 'integ_1', payload: { message: 'x', amount: '42' } }, code: 'INTEGRATION_EVENT_INVALID' },
    { args: { id, nodeId: 'integ_1', eventName: 'other.event', payload: { message: 'x' } }, code: 'INTEGRATION_EVENT_MISMATCH' },
    { args: { id, nodeId: 'missing_node', payload: { message: 'x' } }, code: 'INTEGRATION_TRIGGER_NOT_FOUND', status: 404 },
    { args: { id: 'missing-app', nodeId: 'integ_1', payload: { message: 'x' } }, code: 'APP_NOT_FOUND', status: 404 },
  ]
  for (const item of invalidCases) {
    const res = await call('integration-event', item.args)
    assert.equal(res.status, item.status ?? 400, JSON.stringify({ item, payload: res.payload }))
    assert.equal(res.payload.error.code, item.code)
  }
  assert.equal((await history(id)).length, 2, 'invalid events are not recorded')

  // 2. Start coexistence, schema errors and the integration-trigger cap.
  const withStart = await call('save', { workflow: integrationWorkflow('bad-start', { includeStart: true }), id })
  assert.equal(withStart.status, 400)
  assert.equal(withStart.payload.error.code, 'INVALID_WORKFLOW')
  const invalidTriggers = [
    { integrationOutputSchema: '{"type":"string"}' },
    { integrationOutputSchema: '{"type":"object","properties":{"bad-name":{"type":"string"}}}' },
    { integrationOutputSchema: '{"type":"object","properties":{},"required":["x"]}' },
    { integrationOutputSchema: 'not-json' },
    { integrationEventParameters: '[]' },
    { integrationEventParameters: '{"bad-name":1}' },
    { integrationEventParameters: 'not-json' },
  ]
  for (const extra of invalidTriggers) {
    const res = await call('save', { workflow: integrationWorkflow('bad-schema', { triggerExtra: extra }), id })
    assert.equal(res.status, 400, JSON.stringify({ extra, payload: res.payload }))
    assert.equal(res.payload.error.code, 'INVALID_WORKFLOW')
  }
  const sixTriggers = wf('six-triggers', [
    ...Array.from(
      { length: 6 },
      (_, index) => node(`integ_${index + 1}`, 'trigger-integration', `触发器 ${index + 1}`, {
        integrationEventName: `event.${index}`,
        integrationOutputSchema: '',
      }),
    ),
    node('end_1', 'end', '结束'),
  ], Array.from({ length: 6 }, (_, index) => edge(`integ_${index + 1}`, 'end_1')))
  const sixRes = await call('save', { workflow: sixTriggers, id })
  assert.equal(sixRes.status, 400)
  assert.equal(sixRes.payload.error.code, 'INVALID_WORKFLOW')

  // 3. Paused integration run: returned pause -> human resume -> integration history.
  const pauseWorkflow = integrationWorkflow('integration-pause', {
    includeHuman: true,
    triggerExtra: { integrationOutputSchema: '', integrationEventParameters: '{}' },
  })
  const pauseSaved = await call('save', { workflow: pauseWorkflow, id })
  assertStatus(pauseSaved, 200)
  const paused = await call('integration-event', { id, nodeId: 'integ_1', payload: { order: 7 } })
  assertStatus(paused, 200)
  assert.ok(paused.payload.value.result.paused, 'integration event pauses at Human Input')
  assert.equal(paused.payload.value.runId, undefined)
  const pendingRes = await call('human-pending', { id })
  assertStatus(pendingRes, 200)
  const pause = pendingRes.payload.value.pauses[0]
  assert.equal(pause.appId, id)
  assert.equal(pause.nodeId, 'human_1')
  const pauseFiles = []
  const pauseDir = join(dataDir, 'pauses')
  const { readdir } = await import('node:fs/promises')
  for (const file of await readdir(pauseDir)) pauseFiles.push(file)
  assert.equal(pauseFiles.length, 1)
  const pauseRecord = JSON.parse(await readFile(join(pauseDir, pauseFiles[0]), 'utf8'))
  assert.equal(pauseRecord.source, 'integration')
  assert.equal(pauseRecord.checkpoint.steps[0].nodeType, 'trigger-integration')
  assert.equal(pauseRecord.checkpoint.steps[0].fields.order, '7')

  const resumed = await call('human-resume', {
    pauseId: pause.pauseId,
    actionId: 'submit',
    values: { note: '确认' },
  })
  assertStatus(resumed, 200)
  assert.equal(resumed.payload.value.outputs.note, '确认')
  assert.equal(resumed.payload.value.outputs.trigger_source, 'integration')
  runs = await history(id)
  assert.equal(runs[0].source, 'integration')
  assert.equal(runs[0].status, 'success')
  assert.equal(runs[0].result.outputs.note, '确认')
  assert.equal((await call('human-pending', { id })).payload.value.pauses.length, 0)
}

for (const dispose of disposers) dispose()
assert.equal(route, null)
await rm(dataDir, { recursive: true, force: true })
console.log('[integration-trigger-smoke] OK: schema/event helpers, trigger validation, local event injection, source history, event parameters, manual runs, pause/resume and integration-trigger limits verified')
