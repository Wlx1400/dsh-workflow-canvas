// Webhook Trigger smoke test: HTTP route + method/content-type/header/query/
// body validation, custom responses, async and sync local modes, run history,
// manual runs, pause/resume and the supported request content types.
import assert from 'node:assert/strict'
import { mkdtemp, readFile, readdir, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Readable } from 'node:stream'
import { fileURLToPath, pathToFileURL } from 'node:url'

const pluginPath = fileURLToPath(new URL('../lib/index.js', import.meta.url))
const {
  apply,
  buildWebhookManualFields,
  normalizeWebhookHeaders,
  normalizeWebhookMethod,
  normalizeWebhookQueryParams,
  normalizeWebhookStatusCode,
  webhookOutputFieldNames,
  webhookSampleRequest,
} = await import(pathToFileURL(pluginPath).href)

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

// ---------------------------------------------------------------------------
// Pure configuration/sample helpers.
// ---------------------------------------------------------------------------
{
  assert.equal(normalizeWebhookMethod('post'), 'POST')
  assert.equal(normalizeWebhookMethod('head'), 'HEAD')
  assert.throws(() => normalizeWebhookMethod('OPTIONS'), /请求方法不合法/)
  assert.equal(normalizeWebhookStatusCode(200), 200)
  assert.equal(normalizeWebhookStatusCode('399'), 399)
  assert.throws(() => normalizeWebhookStatusCode(199), /200–399/)
  assert.throws(() => normalizeWebhookStatusCode(400), /200–399/)
  assert.deepEqual(normalizeWebhookHeaders([
    { name: 'X-Token', required: true },
    { name: 'X_Other' },
  ]), [
    { name: 'X-Token', required: true },
    { name: 'X_Other', required: false },
  ])
  assert.throws(() => normalizeWebhookHeaders([{ name: 'X-Token' }, { name: 'X_Token' }]), /重复/)
  assert.throws(() => normalizeWebhookHeaders([{ name: 'trigger_source' }]), /保留字段名/)
  assert.deepEqual(normalizeWebhookQueryParams([
    { name: 'page', type: 'number', required: true },
    { name: 'flag', type: 'boolean' },
  ]), [
    { name: 'page', type: 'number', required: true },
    { name: 'flag', type: 'boolean', required: false },
  ])
  assert.throws(() => normalizeWebhookQueryParams([{ name: 'page', type: 'object' }]), /类型不合法/)

  const config = {
    webhookMethod: 'POST',
    webhookContentType: 'application/json',
    webhookHeaders: [{ name: 'X_Token', required: true }],
    webhookParams: [{ name: 'page', type: 'number', required: true }],
    webhookBody: [
      { name: 'message', type: 'string', required: true },
      { name: 'amount', type: 'number', required: false },
      { name: 'meta', type: 'object', required: false },
    ],
  }
  assert.deepEqual(webhookOutputFieldNames(config), [
    'X_Token', 'page', 'message', 'amount', 'meta', '_webhook_raw', 'trigger_type', 'trigger_source', 'triggered_at',
  ])
  assert.deepEqual(webhookSampleRequest(config), {
    method: 'POST',
    headers: { X_Token: 'sample-value' },
    query: { page: 1 },
    body: { message: '示例值', amount: 1, meta: { key: 'value' } },
  })
  assert.deepEqual(webhookSampleRequest({
    webhookMethod: 'POST',
    webhookContentType: 'multipart/form-data',
    webhookBody: [{ name: 'upload', type: 'file', required: true }],
  }).body, {
    upload: {
        filename: 'sample.txt',
        contentType: 'text/plain',
        size: 16,
      base64: Buffer.from('示例文本', 'utf8').toString('base64'),
    },
  })
  const manual = buildWebhookManualFields(config)
  assert.equal(manual.X_Token, '')
  assert.equal(manual.page, '')
  assert.equal(manual.message, '')
  assert.equal(manual._webhook_raw, '{"method":"POST","headers":{},"query_params":{},"body":{},"files":{}}')
}

// ---------------------------------------------------------------------------
// HTTP setup.
// ---------------------------------------------------------------------------
const dataDir = await mkdtemp(join(tmpdir(), 'workflow-canvas-webhook-'))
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

/** Send a raw webhook HTTP request through the registered plugin route. */
async function whCall(path, options = {}) {
  const method = (options.method ?? 'POST').toUpperCase()
  const body = options.body === undefined ? '' : Buffer.isBuffer(options.body)
    ? options.body
    : Buffer.from(String(options.body))
  const req = Readable.from(body.length > 0 ? [body] : [])
  req.method = method
  req.url = path
  req.headers = {
    host: '127.0.0.1:54823',
    origin: 'http://127.0.0.1:54823',
    'sec-fetch-site': 'same-origin',
    ...(options.headers ?? {}),
  }
  const res = {
    status: 0,
    headers: {},
    text: '',
    writeHead(status, headers) { this.status = status; this.headers = headers },
    write(text) { this.text += String(text); return true },
    end(text) { if (text !== undefined) this.text += String(text) },
  }
  await route.handler(req, res)
  let json
  try { json = JSON.parse(res.text) } catch { json = undefined }
  return { status: res.status, headers: res.headers, text: res.text, json }
}

function node(id, type, title, extra = {}) {
  return { id, type, position: { x: 0, y: 0 }, data: { kind: type, title, ...extra } }
}
function edge(source, target, sourceHandle = 'out') {
  return { id: `e-${source}-${sourceHandle}-${target}`, source, target, sourceHandle, targetHandle: 'in' }
}
function wf(name, nodes, edges, environmentVariables = []) {
  return {
    version: '0.2.0',
    kind: 'app',
    app: { mode: 'workflow', name },
    workflow: { graph: { nodes, edges }, environmentVariables },
  }
}
function hookData(extra = {}) {
  return {
    webhookMethod: 'POST',
    webhookContentType: 'application/json',
    webhookHeaders: [],
    webhookParams: [],
    webhookBody: [],
    webhookAsyncMode: true,
    webhookStatusCode: 200,
    webhookResponseBody: '',
    ...extra,
  }
}
function webhookWorkflow(name, extra = {}, template = 'source={{#nodes.hook_1.trigger_source#}}', options = {}) {
  const trigger = node('hook_1', 'trigger-webhook', 'Webhook 事件', hookData(extra))
  const human = node('human_1', 'human-input', '确认', {
    formContent: '确认 {{#$output.note#}}',
    humanInputs: [{ name: 'note', type: 'paragraph', defaultSource: 'constant', defaultValue: '' }],
    humanActions: [{ id: 'submit', title: '提交' }],
  })
  const end = node('end_1', 'end', '输出', {
    outputs: options.includeHuman
      ? [
          { name: 'note', value: '{{#nodes.human_1.note#}}', type: 'string' },
          { name: 'trigger_source', value: '{{#nodes.hook_1.trigger_source#}}', type: 'string' },
        ]
      : [
          { name: 'summary', value: '{{input}}', type: 'string' },
          { name: 'trigger_source', value: '{{#nodes.hook_1.trigger_source#}}', type: 'string' },
        ],
  })
  if (options.includeHuman) {
    return wf(name, [trigger, human, end], [
      edge('hook_1', 'human_1'),
      edge('human_1', 'end_1', 'submit'),
    ])
  }
  const templateNode = node('tpl_1', 'template-transform', '整理', { template })
  return wf(name, [trigger, templateNode, end], [edge('hook_1', 'tpl_1'), edge('tpl_1', 'end_1')])
}

async function setupWebhook(name, extra = {}, template, options = {}) {
  const created = await call('create', { name })
  assertStatus(created, 200)
  const id = created.payload.value.id
  const workflow = webhookWorkflow(name, extra, template, options)
  const saved = await call('save', { workflow, id })
  assertStatus(saved, 200)
  return { id, workflow }
}
async function historyOf(id) {
  const res = await call('run-history', { id, limit: 20 })
  assertStatus(res, 200)
  return res.payload.value.runs
}
async function waitForRun(id, predicate, timeoutMs = 5000) {
  const deadline = Date.now() + timeoutMs
  let last = []
  while (Date.now() < deadline) {
    last = await historyOf(id)
    if (predicate(last)) return last
    await sleep(40)
  }
  throw new Error(`webhook run timed out; history=${JSON.stringify(last.map((run) => ({ source: run.source, status: run.status, error: run.error })))}`)
}
async function waitForPause(id, timeoutMs = 5000) {
  const deadline = Date.now() + timeoutMs
  while (Date.now() < deadline) {
    const res = await call('human-pending', { id })
    assertStatus(res, 200)
    if (res.payload.value.pauses.length > 0) return res.payload.value.pauses[0]
    await sleep(40)
  }
  throw new Error('webhook run did not pause at Human Input')
}

// ---------------------------------------------------------------------------
// JSON POST: headers, query, body types, raw payload, custom response,
// integration-source history, manual root run and validation failures.
// ---------------------------------------------------------------------------
{
  const template = 'token={{#nodes.hook_1.X_Token#}};page={{#nodes.hook_1.page#}};message={{#nodes.hook_1.message#}};amount={{#nodes.hook_1.amount#}};meta={{#nodes.hook_1.meta#}};raw={{#nodes.hook_1._webhook_raw#}}'
  const { id, workflow } = await setupWebhook('webhook-json', {
    webhookHeaders: [{ name: 'X-Token', required: true }],
    webhookParams: [{ name: 'page', type: 'number', required: true }],
    webhookBody: [
      { name: 'message', type: 'string', required: true },
      { name: 'amount', type: 'number', required: false },
      { name: 'meta', type: 'object', required: false },
    ],
    webhookStatusCode: 202,
    webhookResponseBody: '{"ok":true,"received":true}',
  }, template)

  // Manual Run exposes configured fields with empty values (no validation).
  const manual = await call('run', { workflow, id })
  assertStatus(manual, 200)
  assert.equal(manual.payload.value.outputs.trigger_source, 'manual')
  assert.match(manual.payload.value.outputs.summary, /token=;page=;message=;amount=;meta=/)
  assert.equal(manual.payload.value.steps[0].fields.X_Token, '')
  assert.equal(manual.payload.value.steps[0].fields.page, '')
  assert.equal(manual.payload.value.steps[0].fields.message, '')
  assert.equal(manual.payload.value.steps[0].fields.trigger_type, 'webhook')
  let runs = await historyOf(id)
  assert.equal(runs.length, 1)
  assert.equal(runs[0].source, 'run')

  const valid = await whCall(`/workflow-canvas/webhook/${encodeURIComponent(id)}/hook_1?page=2&extra=x`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-token': 'secret' },
    body: JSON.stringify({ message: 'hello', amount: 3, meta: { k: 1 }, extra: 'ignored' }),
  })
  assert.equal(valid.status, 202, valid.text)
  assert.deepEqual(valid.json, { ok: true, received: true })
  runs = await waitForRun(id, (list) => list.some((run) => run.source === 'webhook' && run.status === 'success'))
  const first = runs[0].result.steps[0]
  assert.equal(first.fields.X_Token, 'secret')
  assert.equal(first.fields.page, '2')
  assert.equal(first.fields.message, 'hello')
  assert.equal(first.fields.amount, '3')
  assert.equal(first.fields.meta, '{"k":1}')
  assert.equal(first.fields.trigger_type, 'webhook')
  assert.equal(first.fields.trigger_source, 'webhook')
  const raw = JSON.parse(first.fields._webhook_raw)
  assert.equal(raw.method, 'POST')
  assert.equal(raw.query_params.page, 2)
  assert.equal(raw.query_params.extra, 'x')
  assert.equal(raw.body.message, 'hello')
  assert.equal(raw.body.amount, 3)
  assert.equal(raw.body.extra, 'ignored')
  assert.match(runs[0].result.outputs.summary, /token=secret;page=2;message=hello;amount=3;meta=\{"k":1\}/)
  assert.match(runs[0].result.outputs.summary, /"method":"POST"/)

  const beforeInvalid = (await historyOf(id)).length
  const invalidCases = [
    { path: `/workflow-canvas/webhook/${id}/hook_1?page=2`, options: { method: 'GET', headers: { 'content-type': 'application/json', 'x-token': 'secret' } }, status: 400, error: /method mismatch/ },
    { path: `/workflow-canvas/webhook/${id}/hook_1?page=2`, options: { method: 'POST', headers: { 'content-type': 'text/plain', 'x-token': 'secret' }, body: 'x' }, status: 400, error: /Content-type mismatch/ },
    { path: `/workflow-canvas/webhook/${id}/hook_1?page=2`, options: { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{"message":"x"}' }, status: 400, error: /Required header missing/ },
    { path: `/workflow-canvas/webhook/${id}/hook_1`, options: { method: 'POST', headers: { 'content-type': 'application/json', 'x-token': 'secret' }, body: '{"message":"x"}' }, status: 400, error: /Required parameter missing: page/ },
    { path: `/workflow-canvas/webhook/${id}/hook_1?page=2`, options: { method: 'POST', headers: { 'content-type': 'application/json', 'x-token': 'secret' }, body: '{}' }, status: 400, error: /Required body parameter missing: message/ },
    { path: `/workflow-canvas/webhook/${id}/hook_1?page=2`, options: { method: 'POST', headers: { 'content-type': 'application/json', 'x-token': 'secret' }, body: '{"message":"x","amount":"3"}' }, status: 400, error: /Parameter 'amount' validation failed/ },
    { path: `/workflow-canvas/webhook/${id}/hook_1?page=abc`, options: { method: 'POST', headers: { 'content-type': 'application/json', 'x-token': 'secret' }, body: '{"message":"x"}' }, status: 400, error: /Cannot convert 'abc' to number/ },
    { path: `/workflow-canvas/webhook/${id}/hook_1?page=2`, options: { method: 'POST', headers: { 'content-type': 'application/json', 'x-token': 'secret' }, body: '["not","object"]' }, status: 400, error: /Invalid JSON body/ },
    { path: `/workflow-canvas/webhook/${id}/hook_1?page=2`, options: { method: 'POST', headers: { 'content-type': 'application/json', 'x-token': 'secret' }, body: '{bad' }, status: 400, error: /Invalid JSON body/ },
    { path: `/workflow-canvas/webhook/${id}/missing_node`, options: { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}' }, status: 404, error: /Webhook 目标不存在/ },
    { path: `/workflow-canvas/webhook/missing-app/hook_1`, options: { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}' }, status: 404, error: /不存在/ },
    { path: '/workflow-canvas/webhook/only-one-segment', options: { method: 'POST' }, status: 404, error: /Webhook 路径无效/ },
  ]
  for (const item of invalidCases) {
    const res = await whCall(item.path, item.options)
    assert.equal(res.status, item.status, `${JSON.stringify(item)} -> ${res.text}`)
    assert.equal(res.json.error, item.status === 404 ? 'Not Found' : 'Bad Request')
    assert.match(res.json.message, item.error)
  }
  const crossSite = await whCall(`/workflow-canvas/webhook/${id}/hook_1?page=2`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-token': 'secret', 'sec-fetch-site': 'cross-site' },
    body: '{"message":"x"}',
  })
  assert.equal(crossSite.status, 403)
  assert.equal(crossSite.json.code, 'CROSS_SITE_REJECTED')
  await sleep(150)
  assert.equal((await historyOf(id)).length, beforeInvalid, 'invalid webhook requests must not create history')
}

// ---------------------------------------------------------------------------
// Other methods / content types: GET (sync), form, text/plain, multipart,
// octet-stream, HEAD (no response body), and default response shape.
// ---------------------------------------------------------------------------
{
  const getApp = await setupWebhook('webhook-get', {
    webhookMethod: 'GET',
    webhookParams: [
      { name: 'q', type: 'string', required: true },
      { name: 'limit', type: 'number', required: false },
    ],
    webhookAsyncMode: false,
    webhookResponseBody: 'accepted',
  }, 'q={{#nodes.hook_1.q#}};limit={{#nodes.hook_1.limit#}};source={{#nodes.hook_1.trigger_source#}}')
  const getRes = await whCall(`/workflow-canvas/webhook/${getApp.id}/hook_1?q=hello&limit=5`, { method: 'GET' })
  assert.equal(getRes.status, 200, getRes.text)
  assert.deepEqual(getRes.json, { message: 'accepted' })
  // async mode off: the run is already recorded when the HTTP response arrives.
  let runs = await historyOf(getApp.id)
  assert.equal(runs.length, 1)
  assert.equal(runs[0].source, 'webhook')
  assert.equal(runs[0].result.outputs.summary, 'q=hello;limit=5;source=webhook')

  const formApp = await setupWebhook('webhook-form', {
    webhookContentType: 'application/x-www-form-urlencoded',
    webhookBody: [
      { name: 'message', type: 'string', required: true },
      { name: 'count', type: 'number', required: true },
      { name: 'flag', type: 'boolean', required: true },
    ],
  }, 'message={{#nodes.hook_1.message#}};count={{#nodes.hook_1.count#}};flag={{#nodes.hook_1.flag#}}')
  const formRes = await whCall(`/workflow-canvas/webhook/${formApp.id}/hook_1`, {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: 'message=hello+form&count=7&flag=yes',
  })
  assert.equal(formRes.status, 200, formRes.text)
  assert.deepEqual(formRes.json, { status: 'success', message: 'Webhook processed successfully' })
  runs = await waitForRun(formApp.id, (list) => list.length === 1)
  assert.equal(runs[0].result.steps[0].fields.count, '7')
  assert.equal(runs[0].result.steps[0].fields.flag, 'true')
  assert.equal(runs[0].result.outputs.summary, 'message=hello form;count=7;flag=true')

  const textApp = await setupWebhook('webhook-text', {
    webhookContentType: 'text/plain',
    webhookBody: [{ name: 'raw_text', type: 'string', required: true }],
  }, 'raw={{#nodes.hook_1.raw_text#}};source={{#nodes.hook_1.trigger_source#}}')
  const textRes = await whCall(`/workflow-canvas/webhook/${textApp.id}/hook_1`, {
    method: 'POST',
    headers: { 'content-type': 'text/plain; charset=utf-8' },
    body: 'plain hello',
  })
  assert.equal(textRes.status, 200, textRes.text)
  runs = await waitForRun(textApp.id, (list) => list.length === 1)
  assert.equal(runs[0].result.steps[0].fields.raw_text, 'plain hello')
  assert.equal(runs[0].result.outputs.summary, 'raw=plain hello;source=webhook')

  const multipartApp = await setupWebhook('webhook-multipart', {
    webhookContentType: 'multipart/form-data',
    webhookBody: [
      { name: 'message', type: 'string', required: true },
      { name: 'upload', type: 'file', required: true },
    ],
    webhookResponseBody: '{"multipart":true}',
  }, 'message={{#nodes.hook_1.message#}}')
  const boundary = '----dshWebhookSmokeBoundary'
  const multipartBody = [
    `--${boundary}`,
    'Content-Disposition: form-data; name="message"',
    '',
    'hello multi',
    `--${boundary}`,
    'Content-Disposition: form-data; name="upload"; filename="note.txt"',
    'Content-Type: text/plain',
    '',
    'file-content',
    `--${boundary}--`,
    '',
  ].join('\r\n')
  const multipartRes = await whCall(`/workflow-canvas/webhook/${multipartApp.id}/hook_1`, {
    method: 'POST',
    headers: { 'content-type': `multipart/form-data; boundary=${boundary}` },
    body: multipartBody,
  })
  assert.equal(multipartRes.status, 200, multipartRes.text)
  assert.deepEqual(multipartRes.json, { multipart: true })
  runs = await waitForRun(multipartApp.id, (list) => list.length === 1)
  const multipartFields = runs[0].result.steps[0].fields
  assert.equal(multipartFields.message, 'hello multi')
  const upload = JSON.parse(multipartFields.upload)
  assert.equal(upload.filename, 'note.txt')
  assert.equal(upload.contentType, 'text/plain')
  assert.equal(upload.size, 'file-content'.length)
  assert.equal(Buffer.from(upload.base64, 'base64').toString('utf8'), 'file-content')
  assert.equal(JSON.parse(multipartFields._webhook_raw).files.upload.filename, 'note.txt')

  const octetApp = await setupWebhook('webhook-octet', {
    webhookContentType: 'application/octet-stream',
    webhookBody: [{ name: 'upload', type: 'file', required: true }],
  }, 'upload={{#nodes.hook_1.upload#}}')
  const octetRes = await whCall(`/workflow-canvas/webhook/${octetApp.id}/hook_1`, {
    method: 'POST',
    headers: { 'content-type': 'application/octet-stream', 'x-filename': 'data.bin' },
    body: 'binary-data',
  })
  assert.equal(octetRes.status, 200, octetRes.text)
  runs = await waitForRun(octetApp.id, (list) => list.length === 1)
  const octetFile = JSON.parse(runs[0].result.steps[0].fields.upload)
  assert.equal(octetFile.filename, 'data.bin')
  assert.equal(octetFile.size, 'binary-data'.length)
  assert.equal(Buffer.from(octetFile.base64, 'base64').toString('utf8'), 'binary-data')

  const headApp = await setupWebhook('webhook-head', {
    webhookMethod: 'HEAD',
    webhookContentType: 'text/plain',
    webhookStatusCode: 204,
  }, 'source={{#nodes.hook_1.trigger_source#}}')
  const headRes = await whCall(`/workflow-canvas/webhook/${headApp.id}/hook_1`, {
    method: 'HEAD',
    headers: { 'content-type': 'text/plain' },
  })
  assert.equal(headRes.status, 204, headRes.text)
  assert.equal(headRes.text, '')
  runs = await waitForRun(headApp.id, (list) => list.length === 1)
  assert.equal(runs[0].result.outputs.summary, 'source=webhook')
}

// A workflow failure still returns the configured webhook response (Dify
// async semantics) and is recorded with source:'webhook' and an error.
{
  const { id } = await setupWebhook('webhook-error', {
    webhookBody: [{ name: 'message', type: 'string', required: true }],
    webhookStatusCode: 202,
    webhookResponseBody: '{"accepted":true}',
  }, 'missing={{#nodes.hook_1.not_declared#}}')
  const res = await whCall(`/workflow-canvas/webhook/${id}/hook_1`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: '{"message":"x"}',
  })
  assert.equal(res.status, 202, res.text)
  assert.deepEqual(res.json, { accepted: true })
  const runs = await waitForRun(id, (list) => list.some((run) => run.source === 'webhook' && run.status === 'error'))
  assert.equal(runs[0].source, 'webhook')
  assert.equal(runs[0].status, 'error')
  assert.match(runs[0].error.message, /not_declared|没有输出字段|VARIABLE/)
}

// Multiple Webhook roots in one workflow are selected by nodeId in the path,
// and their per-node method/parameter validation is independent.
{
  const created = await call('create', { name: 'webhook-multi' })
  assertStatus(created, 200)
  const id = created.payload.value.id
  const workflow = wf('webhook-multi', [
    node('hook_a', 'trigger-webhook', 'POST Hook', hookData({
      webhookBody: [{ name: 'a', type: 'string', required: true }],
      webhookAsyncMode: false,
    })),
    node('hook_b', 'trigger-webhook', 'GET Hook', hookData({
      webhookMethod: 'GET',
      webhookParams: [{ name: 'b', type: 'string', required: true }],
      webhookAsyncMode: false,
    })),
    node('end_1', 'end', '输出', {
      outputs: [{ name: 'summary', value: '{{input}}', type: 'string' }],
    }),
  ], [
    edge('hook_a', 'end_1'),
    edge('hook_b', 'end_1'),
  ])
  assertStatus(await call('save', { workflow, id }), 200)
  const getB = await whCall(`/workflow-canvas/webhook/${id}/hook_b?b=hello`, { method: 'GET' })
  assert.equal(getB.status, 200, getB.text)
  let runs = await historyOf(id)
  assert.equal(runs.length, 1)
  assert.equal(runs[0].source, 'webhook')
  assert.equal(runs[0].result.steps[0].fields.b, 'hello')
  assert.equal(runs[0].result.steps[0].fields.trigger_source, 'webhook')
  const postA = await whCall(`/workflow-canvas/webhook/${id}/hook_a`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: '{"a":"post-a"}',
  })
  assert.equal(postA.status, 200, postA.text)
  runs = await historyOf(id)
  assert.equal(runs.length, 2)
  assert.equal(runs[0].result.steps[0].fields.a, 'post-a')
  assert.equal(runs[0].result.steps[0].fields.trigger_source, 'webhook')
}

// ---------------------------------------------------------------------------
// Paused webhook run: response is still the configured immediate response;
// the pending pause is webhook-source and resumes into webhook history.
// ---------------------------------------------------------------------------
{
  const { id } = await setupWebhook('webhook-pause', {
    webhookBody: [{ name: 'message', type: 'string', required: true }],
    webhookStatusCode: 202,
    webhookResponseBody: '{"queued":true}',
  }, undefined, { includeHuman: true })
  const pausedResponse = await whCall(`/workflow-canvas/webhook/${id}/hook_1`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: '{"message":"pause-msg"}',
  })
  assert.equal(pausedResponse.status, 202, pausedResponse.text)
  assert.deepEqual(pausedResponse.json, { queued: true })
  const pause = await waitForPause(id)
  assert.equal(pause.nodeId, 'human_1')
  const pauseFiles = (await readdir(join(dataDir, 'pauses'))).filter((name) => name.endsWith('.json'))
  assert.equal(pauseFiles.length, 1)
  const pauseRecord = JSON.parse(await readFile(join(dataDir, 'pauses', pauseFiles[0]), 'utf8'))
  assert.equal(pauseRecord.source, 'webhook')
  assert.equal(pauseRecord.checkpoint.steps[0].nodeType, 'trigger-webhook')
  assert.equal(pauseRecord.checkpoint.steps[0].fields.message, 'pause-msg')
  assert.equal((await historyOf(id)).length, 0, 'paused webhook runs do not write history')

  const resumed = await call('human-resume', {
    pauseId: pause.pauseId,
    actionId: 'submit',
    values: { note: '确认' },
  })
  assertStatus(resumed, 200)
  assert.equal(resumed.payload.value.outputs.note, '确认')
  assert.equal(resumed.payload.value.outputs.trigger_source, 'webhook')
  const runs = await waitForRun(id, (list) => list.some((run) => run.source === 'webhook' && run.status === 'success'))
  assert.equal(runs[0].result.outputs.trigger_source, 'webhook')
  assert.equal((await call('human-pending', { id })).payload.value.pauses.length, 0)
}

// ---------------------------------------------------------------------------
// Save-time validation: Start coexistence and invalid method/content-type/
// status/header/query/body configurations.
// ---------------------------------------------------------------------------
{
  const created = await call('create', { name: 'webhook-invalid' })
  assertStatus(created, 200)
  const id = created.payload.value.id
  const withStart = webhookWorkflow('webhook-with-start', {}, 'source={{#nodes.hook_1.trigger_source#}}')
  withStart.workflow.graph.nodes.push(node('start_1', 'start', '开始', { input: 'x' }))
  withStart.workflow.graph.edges.push(edge('start_1', 'tpl_1'))
  const startRes = await call('save', { workflow: withStart, id })
  assert.equal(startRes.status, 400, JSON.stringify(startRes.payload))
  assert.equal(startRes.payload.error.code, 'INVALID_WORKFLOW')

  const invalidConfigs = [
    { webhookMethod: 'OPTIONS' },
    { webhookContentType: 'application/xml' },
    { webhookStatusCode: 199 },
    { webhookStatusCode: 400 },
    { webhookHeaders: [{ name: 'X-Token', required: true }, { name: 'X_Token', required: false }] },
    { webhookParams: [{ name: '1bad', type: 'string', required: false }] },
    { webhookParams: [{ name: 'page', type: 'object', required: false }] },
    { webhookBody: [{ name: 'x', type: 'array[file]', required: false }] },
    { webhookBody: [{ name: '_webhook_raw', type: 'string', required: false }] },
  ]
  for (const extra of invalidConfigs) {
    const res = await call('save', {
      workflow: webhookWorkflow('webhook-invalid-config', extra, 'source={{#nodes.hook_1.trigger_source#}}'),
      id,
    })
    assert.equal(res.status, 400, JSON.stringify({ extra, payload: res.payload }))
    assert.equal(res.payload.error.code, 'INVALID_WORKFLOW')
  }
}

for (const dispose of disposers) dispose()
assert.equal(route, null)
await rm(dataDir, { recursive: true, force: true })
console.log('[webhook-trigger-smoke] OK: config helpers, JSON/GET/form/text/multipart/octet/HEAD requests, custom/default responses, async+sync responses, history source webhook, manual root run, pause/resume and validation failures verified')
