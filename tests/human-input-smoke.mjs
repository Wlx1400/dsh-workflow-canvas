// Human Input smoke test: normalization/persistence, pause and pending
// endpoints, action branching, field validation, expired pauses, resumability,
// streaming resume events, run-history recording, and app deletion cleanup.
import assert from 'node:assert/strict'
import { mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Readable } from 'node:stream'
import { fileURLToPath, pathToFileURL } from 'node:url'

const pluginPath = fileURLToPath(new URL('../lib/index.js', import.meta.url))
const { apply } = await import(pathToFileURL(pluginPath).href)

const dataDir = await mkdtemp(join(tmpdir(), 'workflow-canvas-human-input-'))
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

function parseEvents(res) {
  return res.chunks.join('').split('\n').filter((line) => line !== '').map((line) => JSON.parse(line))
}

function wf(name, nodes, edges) {
  return {
    version: '0.2.0',
    kind: 'app',
    app: { mode: 'workflow', name },
    workflow: { graph: { nodes, edges } },
  }
}
function node(id, type, title, extra = {}, containerId) {
  return {
    id,
    type,
    position: { x: 0, y: 0 },
    data: { kind: type, title, ...extra },
    ...(containerId ? { containerId } : {}),
  }
}
function edge(source, target, sourceHandle = 'out') {
  return { id: `e-${source}-${sourceHandle}-${target}`, source, target, sourceHandle, targetHandle: 'in' }
}
function humanFields() {
  return [
    { name: 'comment', type: 'paragraph', defaultSource: 'variable', defaultValue: '{{input}}' },
    { name: 'decision', type: 'select', options: ['批准', '拒绝'] },
    { name: 'attachment', type: 'file' },
    { name: 'attachments', type: 'file-list' },
  ]
}
function humanActions() {
  return [
    { id: 'approve', title: '批准', buttonStyle: 'primary' },
    { id: 'reject', title: '拒绝', buttonStyle: 'default' },
  ]
}
function humanWorkflow(name = 'human') {
  const human = node('human_1', 'human-input', '人工审核', {
    formContent: '请填写：\n{{#$output.comment#}}\n决定：{{#$output.decision#}}',
    humanInputs: humanFields(),
    humanActions: humanActions(),
    humanTimeout: 2,
    humanTimeoutUnit: 'hour',
  })
  const endOk = node('end_ok', 'end', '批准输出', {
    outputs: [
      { name: 'comment', value: '{{#nodes.human_1.comment#}}', type: 'string' },
      { name: 'decision', value: '{{#nodes.human_1.decision#}}', type: 'string' },
      { name: 'action_id', value: '{{#nodes.human_1.__action_id#}}', type: 'string' },
      { name: 'action_value', value: '{{#nodes.human_1.__action_value#}}', type: 'string' },
      { name: 'rendered', value: '{{#nodes.human_1.__rendered_content#}}', type: 'string' },
    ],
  })
  const endNo = node('end_no', 'end', '拒绝输出', {
    outputs: [
      { name: 'no_comment', value: '{{#nodes.human_1.comment#}}', type: 'string' },
      { name: 'no_action_id', value: '{{#nodes.human_1.__action_id#}}', type: 'string' },
      { name: 'no_action_value', value: '{{#nodes.human_1.__action_value#}}', type: 'string' },
    ],
  })
  return wf(name, [
    node('start_1', 'start', '开始', { input: 'seed' }),
    human,
    endOk,
    endNo,
  ], [
    edge('start_1', 'human_1'),
    edge('human_1', 'end_ok', 'approve'),
    edge('human_1', 'end_no', 'reject'),
  ])
}
function validSubmission(overrides = {}) {
  return {
    comment: '看起来不错',
    decision: '批准',
    attachment: 'C:/tmp/a.pdf',
    attachments: JSON.stringify(['C:/tmp/a.pdf']),
    ...overrides,
  }
}
function assertStatus(res, status) {
  assert.equal(res.status, status, JSON.stringify(res.payload))
}
function pauseOf(res) {
  assertStatus(res, 200)
  assert.ok(res.payload.value.paused, 'expected a paused result')
  return res.payload.value.paused
}
async function historyRuns(id = 'default') {
  const res = await call('run-history', { id, limit: 20 })
  assertStatus(res, 200)
  return res.payload.value.runs
}
async function pending(id = 'default') {
  const res = await call('human-pending', { id })
  assertStatus(res, 200)
  return res.payload.value.pauses
}

// 1. Save/bootstrap keeps fields, actions, timeout and form content.
{
  const saved = await call('save', { workflow: humanWorkflow('saved-human') })
  assertStatus(saved, 200)
  const loaded = await call('bootstrap', {})
  assertStatus(loaded, 200)
  const savedNode = loaded.payload.value.workflow.workflow.graph.nodes.find((item) => item.type === 'human-input')
  assert.ok(savedNode)
  assert.equal(savedNode.data.humanTimeout, 2)
  assert.equal(savedNode.data.humanTimeoutUnit, 'hour')
  assert.deepEqual(savedNode.data.humanActions, humanActions())
  assert.equal(savedNode.data.humanInputs.length, 4)
  assert.equal(savedNode.data.humanInputs[0].defaultSource, 'variable')
  assert.equal(savedNode.data.humanInputs[0].defaultValue, '{{input}}')
  assert.deepEqual(savedNode.data.humanInputs[1].options, ['批准', '拒绝'])
}

// 2. Invalid normalization: duplicate fields, reserved actions, bad timeouts,
// and human-input nested inside an iteration body.
{
  const invalid = [
    { humanInputs: [{ name: 'x', type: 'paragraph' }, { name: 'x', type: 'paragraph' }] },
    { humanInputs: [{ name: '1bad', type: 'paragraph' }] },
    { humanActions: [{ id: '__timeout', title: 'x' }] },
    { humanActions: [{ id: 'approve', title: '' }] },
    { humanTimeout: 0 },
    { humanTimeout: 721 },
    { humanTimeoutUnit: 'minute' },
  ]
  for (const extra of invalid) {
    const workflow = humanWorkflow()
    const human = workflow.workflow.graph.nodes.find((item) => item.type === 'human-input')
    Object.assign(human.data, extra)
    const res = await call('save', { workflow })
    assert.equal(res.status, 400, JSON.stringify({ extra, payload: res.payload }))
    assert.equal(res.payload.error.code, 'INVALID_WORKFLOW')
  }
  const nested = wf('nested-human', [
    node('start_1', 'start', '开始', { input: 'x' }),
    node('iter_1', 'iteration', '迭代', {
      iteratorSource: '{{input}}', bodyOrder: ['human_child'], outputNodeId: 'human_child', outputField: 'text',
    }),
    node('human_child', 'human-input', '子人工', {
      formContent: '{{#$output.x#}}', humanInputs: [{ name: 'x', type: 'paragraph' }],
      humanActions: [{ id: 'submit', title: '提交' }],
    }, 'iter_1'),
    node('end_1', 'end', '结束'),
  ], [edge('start_1', 'iter_1'), edge('iter_1', 'end_1')])
  const nestedRes = await call('save', { workflow: nested })
  assert.equal(nestedRes.status, 400)
  assert.equal(nestedRes.payload.error.code, 'INVALID_WORKFLOW')
}

// 3. JSON /run pauses, records no history, lists pending, validates submissions
// without consuming the pause, then resumes and records a completed run.
{
  const workflow = humanWorkflow('json-human')
  const pausedRes = await call('run', { workflow, id: 'default' })
  const pause = pauseOf(pausedRes)
  assert.equal(pause.nodeId, 'human_1')
  assert.equal(pause.nodeTitle, '人工审核')
  assert.equal(pause.appId, 'default')
  assert.deepEqual(pause.defaults, { comment: 'seed' })
  assert.equal(pause.formContent, '请填写：\n{{#$output.comment#}}\n决定：{{#$output.decision#}}')
  assert.equal(pause.actions.length, 2)
  assert.equal(pause.inputs.length, 4)
  assert.ok(Date.parse(pause.expiresAt) > Date.now(), 'expiry should be in the future')
  assert.deepEqual(await historyRuns(), [], 'a paused run is not in history yet')
  assert.equal((await pending()).length, 1)

  // Invalid action, missing field, bad select value and bad file-list leave the
  // pause intact so the form can be corrected.
  const invalidCases = [
    { actionId: 'nope', values: validSubmission() },
    { actionId: 'approve', values: { ...validSubmission(), comment: undefined } },
    { actionId: 'approve', values: validSubmission({ decision: '其他' }) },
    { actionId: 'approve', values: validSubmission({ attachments: 'not-json' }) },
    { actionId: 'approve', values: validSubmission({ attachment: '' }) },
  ]
  for (const item of invalidCases) {
    const res = await call('human-resume', { pauseId: pause.pauseId, ...item })
    assert.equal(res.status, 400, JSON.stringify({ item, payload: res.payload }))
    assert.equal(res.payload.error.code, 'HUMAN_INPUT_INVALID')
  }
  assert.equal((await pending()).length, 1, 'invalid submissions keep the pending pause')

  const resumed = await call('human-resume', {
    pauseId: pause.pauseId,
    actionId: 'approve',
    values: validSubmission(),
  })
  assertStatus(resumed, 200)
  const result = resumed.payload.value
  assert.equal(result.paused, undefined)
  assert.equal(result.outputs.action_id, 'approve')
  assert.equal(result.outputs.action_value, '批准')
  assert.equal(result.outputs.comment, '看起来不错')
  assert.equal(result.outputs.decision, '批准')
  assert.equal(result.outputs.rendered, '请填写：\n看起来不错\n决定：批准')
  assert.deepEqual(result.steps.map((step) => step.nodeType), ['start', 'human-input', 'end'])
  const humanStep = result.steps.find((step) => step.nodeType === 'human-input')
  assert.equal(humanStep.route, '批准')
  assert.equal(humanStep.fields.comment, '看起来不错')
  assert.equal(humanStep.fields.__action_id, 'approve')
  assert.equal(humanStep.fields.__action_value, '批准')
  assert.equal(humanStep.fields.attachment, 'C:/tmp/a.pdf')
  assert.equal(humanStep.fields.attachments, JSON.stringify(['C:/tmp/a.pdf']))
  assert.equal((await pending()).length, 0)
  const runs = await historyRuns()
  assert.equal(runs.length, 1)
  assert.equal(runs[0].status, 'success')
  assert.equal(runs[0].result.outputs.action_id, 'approve')
  const again = await call('human-resume', {
    pauseId: pause.pauseId,
    actionId: 'approve',
    values: validSubmission(),
  })
  assert.equal(again.status, 404)
  assert.equal(again.payload.error.code, 'HUMAN_PAUSE_NOT_FOUND')
}

// 4. The other action selects the reject branch and its display label.
{
  const workflow = humanWorkflow('reject-human')
  const pause = pauseOf(await call('run', { workflow, id: 'default' }))
  const resumed = await call('human-resume', {
    pauseId: pause.pauseId,
    actionId: 'reject',
    values: validSubmission({ comment: '资料不完整', decision: '拒绝' }),
  })
  assertStatus(resumed, 200)
  const result = resumed.payload.value
  assert.equal(result.outputs.no_action_id, 'reject')
  assert.equal(result.outputs.no_action_value, '拒绝')
  assert.equal(result.outputs.no_comment, '资料不完整')
  assert.equal(result.steps.find((step) => step.nodeType === 'human-input').route, '拒绝')
}

// 5. Streaming: pause emits run-paused (no run-end); resume-stream emits only
// the remaining nodes and ends with run-end.
{
  const workflow = humanWorkflow('stream-human')
  const pausedStream = await call('run-stream', { workflow, id: 'default' })
  assertStatus(pausedStream, 200)
  const pauseEvents = parseEvents(pausedStream)
  assert.deepEqual(pauseEvents.map((event) => event.type), [
    'run-start',
    'node-start', 'node-end',
    'node-start',
    'run-paused',
  ])
  const pause = pauseEvents.at(-1).pause
  assert.equal(pause.nodeId, 'human_1')
  assert.equal(pauseEvents.some((event) => event.type === 'run-end'), false)

  const resumedStream = await call('human-resume-stream', {
    pauseId: pause.pauseId,
    actionId: 'approve',
    values: validSubmission({ comment: '流式通过' }),
  })
  assertStatus(resumedStream, 200)
  const resumeEvents = parseEvents(resumedStream)
  assert.deepEqual(resumeEvents.map((event) => event.type), [
    'run-start',
    'node-start', 'node-end',
    'node-start', 'node-end',
    'run-end',
  ])
  assert.deepEqual(resumeEvents.filter((event) => event.type === 'node-start').map((event) => event.nodeId), ['human_1', 'end_ok'])
  const final = resumeEvents.at(-1).result
  assert.equal(final.outputs.action_id, 'approve')
  assert.deepEqual(final.steps.map((step) => step.nodeType), ['start', 'human-input', 'end'])
}

// 6. Two sequential Human Input nodes: the first resume pauses again at the
// second node and only the second resume finishes the run.
{
  const humanA = node('human_a', 'human-input', '第一关', {
    formContent: '{{#$output.first#}}',
    humanInputs: [{ name: 'first', type: 'paragraph' }],
    humanActions: [{ id: 'next', title: '继续' }],
  })
  const humanB = node('human_b', 'human-input', '第二关', {
    formContent: '第一关={{#nodes.human_a.first#}}\n{{#$output.second#}}',
    humanInputs: [{ name: 'second', type: 'paragraph', defaultSource: 'constant', defaultValue: '默认二' }],
    humanActions: [{ id: 'finish', title: '完成' }],
  })
  const workflow = wf('two-human', [
    node('start_1', 'start', '开始', { input: 'seed' }),
    humanA,
    humanB,
    node('end_1', 'end', '结束', {
      outputs: [{ name: 'final', value: '{{#nodes.human_b.__rendered_content#}}', type: 'string' }],
    }),
  ], [
    edge('start_1', 'human_a'),
    edge('human_a', 'human_b', 'next'),
    edge('human_b', 'end_1', 'finish'),
  ])
  const firstPause = pauseOf(await call('run', { workflow, id: 'default' }))
  const before = (await historyRuns()).length
  const second = await call('human-resume', {
    pauseId: firstPause.pauseId,
    actionId: 'next',
    values: { first: '一' },
  })
  const secondPause = pauseOf(second)
  assert.notEqual(secondPause.pauseId, firstPause.pauseId)
  assert.equal(secondPause.nodeId, 'human_b')
  assert.equal(secondPause.defaults.second, '默认二')
  assert.equal(secondPause.formContent, '第一关=一\n{{#$output.second#}}')
  assert.equal((await historyRuns()).length, before, 'still paused after the first resume')
  const done = await call('human-resume', {
    pauseId: secondPause.pauseId,
    actionId: 'finish',
    values: { second: '二' },
  })
  assertStatus(done, 200)
  assert.equal(done.payload.value.outputs.final, '第一关=一\n二')
  assert.deepEqual(done.payload.value.steps.map((step) => step.nodeType), ['start', 'human-input', 'human-input', 'end'])
  assert.equal((await historyRuns()).length, before + 1)
}

// 7. Expired pauses are consumed with 410 and disappear from pending.
{
  const workflow = humanWorkflow('expired-human')
  const pause = pauseOf(await call('run', { workflow, id: 'default' }))
  const file = join(dataDir, 'pauses', `${pause.pauseId}.json`)
  const record = JSON.parse(await readFile(file, 'utf8'))
  record.prompt.expiresAt = new Date(Date.now() - 1000).toISOString()
  await writeFile(file, JSON.stringify(record), 'utf8')
  const expired = await call('human-resume', {
    pauseId: pause.pauseId,
    actionId: 'approve',
    values: validSubmission(),
  })
  assert.equal(expired.status, 410)
  assert.equal(expired.payload.error.code, 'HUMAN_INPUT_EXPIRED')
  assert.equal((await pending()).some((item) => item.pauseId === pause.pauseId), false)
  const files = await readdir(join(dataDir, 'pauses'))
  assert.equal(files.includes(`${pause.pauseId}.json`), false)
}

// 8. Preview/single-node runs reject Human Input before creating a pause.
{
  const workflow = humanWorkflow('preview-human')
  const preview = await call('run', { workflow, id: 'default', stopAtNodeId: 'human_1' })
  assert.equal(preview.status, 400)
  assert.equal(preview.payload.error.code, 'HUMAN_INPUT_PREVIEW_UNSUPPORTED')
  assert.equal((await pending()).length, 0)

  const single = await call('run-stream', { workflow, id: 'default', onlyNodeId: 'human_1' })
  const singleEvents = parseEvents(single)
  assert.equal(singleEvents.at(-1).type, 'run-error')
  assert.equal(singleEvents.at(-1).error.code, 'HUMAN_INPUT_PREVIEW_UNSUPPORTED')
  assert.equal((await pending()).length, 0)
}

// 9. Deleting the owning app removes its pending pauses.
{
  const created = await call('create', { name: 'human-cleanup' })
  assertStatus(created, 200)
  const appId = created.payload.value.id
  const workflow = humanWorkflow('cleanup-human')
  assertStatus(await call('save', { workflow, id: appId }), 200)
  const pause = pauseOf(await call('run', { workflow, id: appId }))
  assert.equal((await pending(appId)).length, 1)
  const deleted = await call('delete', { id: appId })
  assertStatus(deleted, 200)
  assert.equal((await pending(appId)).length, 0)
  assert.equal((await pending('default')).some((item) => item.pauseId === pause.pauseId), false)
}

for (const dispose of disposers) dispose()
assert.equal(route, null)
await rm(dataDir, { recursive: true, force: true })
console.log('[human-input-smoke] OK: form fields/actions, pause/resume, validation, streams, expiry, preview rejection and cleanup verified')
