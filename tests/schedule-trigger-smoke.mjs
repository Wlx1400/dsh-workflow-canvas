// Schedule Trigger smoke test: cron/visual compilation and next-run math,
// normalization and trigger/Start rules, manual trigger-root execution,
// schedule-status API, background plan synchronization and firing (fake clock),
// success/error/paused outcomes, disabled plans and schedule-sourced history.
import assert from 'node:assert/strict'
import { mkdtemp, readFile, readdir, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Readable } from 'node:stream'
import { fileURLToPath, pathToFileURL } from 'node:url'

const pluginPath = fileURLToPath(new URL('../lib/index.js', import.meta.url))
const {
  apply,
  createStore,
  createScheduleManager,
  defaultScheduleSpec,
  effectiveScheduleCron,
  nextCronOccurrences,
  nextScheduleOccurrence,
  validateScheduleSpec,
} = await import(pathToFileURL(pluginPath).href)

// ---------------------------------------------------------------------------
// Pure schedule compilation / next-run math.
// ---------------------------------------------------------------------------
{
  const defaults = defaultScheduleSpec()
  assert.equal(defaults.mode, 'visual')
  assert.equal(defaults.frequency, 'daily')
  assert.equal(defaults.timezone, 'UTC')
  assert.equal(effectiveScheduleCron(defaults), '0 0 * * *')

  const visual = (frequency, visualConfig, cronExpression = '') => ({
    ...defaults,
    mode: 'visual',
    frequency,
    cronExpression,
    visualConfig: { ...defaults.visualConfig, ...visualConfig },
  })
  assert.equal(effectiveScheduleCron(visual('hourly', { onMinute: 15 })), '15 * * * *')
  assert.equal(effectiveScheduleCron(visual('daily', { time: '2:30 PM' })), '30 14 * * *')
  assert.equal(effectiveScheduleCron(visual('weekly', { time: '12:00 AM', weekdays: ['fri', 'mon'] })), '0 0 * * 1,5')
  assert.equal(effectiveScheduleCron(visual('monthly', { time: '9:05 AM', monthlyDays: [15, 1, 'last'] })), '5 9 1,15,L * *')
  assert.equal(effectiveScheduleCron({
    ...defaults,
    mode: 'cron',
    cronExpression: '*/15 8-10 * * 1-5',
  }), '*/15 8-10 * * 1-5')
  assert.equal(effectiveScheduleCron({ ...defaults, mode: 'cron', cronExpression: '@daily' }), '0 0 * * *')

  assert.deepEqual(
    nextCronOccurrences('* * * * *', 'UTC', Date.parse('2026-01-01T00:00:00.000Z'), 3),
    ['2026-01-01T00:01:00.000Z', '2026-01-01T00:02:00.000Z', '2026-01-01T00:03:00.000Z'],
  )
  assert.equal(
    nextCronOccurrences('30 14 * * *', 'UTC', Date.parse('2026-01-01T13:00:00.000Z'), 1)[0],
    '2026-01-01T14:30:00.000Z',
  )
  assert.equal(
    nextCronOccurrences('30 14 * * *', 'UTC', Date.parse('2026-01-01T14:31:00.000Z'), 1)[0],
    '2026-01-02T14:30:00.000Z',
  )
  assert.equal(
    nextCronOccurrences('0 9 * * *', 'Asia/Shanghai', Date.parse('2026-01-01T00:00:00.000Z'), 1)[0],
    '2026-01-01T01:00:00.000Z',
  )
  assert.equal(
    nextCronOccurrences('0 0 * * *', 'America/New_York', Date.parse('2026-01-01T00:00:00.000Z'), 1)[0],
    '2026-01-01T05:00:00.000Z',
  )
  assert.equal(
    nextCronOccurrences('0 0 29 2 *', 'UTC', Date.parse('2026-01-01T00:00:00.000Z'), 1)[0],
    '2028-02-29T00:00:00.000Z',
  )
  assert.equal(
    nextScheduleOccurrence(visual('monthly', { time: '9:05 AM', monthlyDays: ['last'] }), Date.parse('2026-01-31T10:00:00.000Z')),
    '2026-02-28T09:05:00.000Z',
  )

  const invalidSpecs = [
    { ...defaults, mode: 'cron', cronExpression: '' },
    { ...defaults, mode: 'cron', cronExpression: '0 0 1 * * *' },
    { ...defaults, mode: 'cron', cronExpression: '0 0 31 2 *' },
    { ...defaults, timezone: 'Mars/Phobos' },
    visual('daily', { time: '13:00 PM' }),
    visual('weekly', { weekdays: [] }),
    visual('monthly', { monthlyDays: [] }),
    visual('monthly', { monthlyDays: [32] }),
  ]
  for (const spec of invalidSpecs) {
    assert.throws(() => validateScheduleSpec(spec), JSON.stringify(spec))
  }
}

// ---------------------------------------------------------------------------
// HTTP normalization, trigger-root manual run and schedule-status API.
// ---------------------------------------------------------------------------
const dataDirA = await mkdtemp(join(tmpdir(), 'workflow-canvas-schedule-http-'))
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
apply(fakeCtx, { dataDir: dataDirA })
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
function triggerWorkflow(name, schedule = {}, options = {}) {
  const {
    includeStart = false,
    includeSecondTrigger = false,
    includeHuman = false,
    brokenReference = false,
  } = options
  const trigger = node('trigger_1', 'trigger-schedule', '定时触发器', schedule)
  const second = includeSecondTrigger
    ? node('trigger_2', 'trigger-schedule', '第二个定时触发器', schedule)
    : null
  const template = node('tpl_1', 'template-transform', '整理', {
    template: brokenReference
      ? 'missing={{#nodes.missing.text#}}'
      : 'scheduled={{#nodes.trigger_1.scheduled_at#}};source={{#nodes.trigger_1.trigger_source#}};fired={{#nodes.trigger_1.triggered_at#}}',
  })
  const human = node('human_1', 'human-input', '确认', {
    formContent: '请确认 {{#$output.note#}}',
    humanInputs: [{ name: 'note', type: 'paragraph', defaultSource: 'constant', defaultValue: '' }],
    humanActions: [{ id: 'submit', title: '提交' }],
  })
  const end = node('end_1', 'end', '结束', {
    outputs: [
      { name: 'out_text', value: '{{input}}', type: 'string' },
      { name: 'trigger_source', value: '{{#nodes.trigger_1.trigger_source#}}', type: 'string' },
    ],
  })
  const nodes = []
  if (includeStart) nodes.push(node('start_1', 'start', '开始', { input: 'x' }))
  nodes.push(trigger)
  if (second) nodes.push(second)
  if (includeHuman) nodes.push(human)
  else nodes.push(template)
  nodes.push(end)
  const edges = []
  if (includeStart) edges.push(edge('start_1', 'trigger_1'))
  edges.push(edge('trigger_1', includeHuman ? 'human_1' : 'tpl_1'))
  if (second) edges.push(edge('trigger_2', 'end_1'))
  if (includeHuman) edges.push(edge('human_1', 'end_1', 'submit'))
  else edges.push(edge('tpl_1', 'end_1'))
  return wf(name, nodes, edges)
}

// 2.1 Save/defaults and schedule-status.
{
  const created = await call('create', { name: 'schedule-http' })
  assertStatus(created, 200)
  const id = created.payload.value.id
  const workflow = triggerWorkflow('schedule-http', {
    scheduleMode: 'visual',
    scheduleFrequency: 'daily',
    scheduleVisualConfig: { time: '2:30 PM', weekdays: ['mon'], onMinute: 0, monthlyDays: [1] },
    scheduleTimezone: 'Asia/Shanghai',
  })
  const saved = await call('save', { workflow, id })
  assertStatus(saved, 200)
  const loaded = await call('bootstrap', { id })
  assertStatus(loaded, 200)
  const savedNode = loaded.payload.value.workflow.workflow.graph.nodes.find((item) => item.type === 'trigger-schedule')
  assert.equal(savedNode.data.scheduleMode, 'visual')
  assert.equal(savedNode.data.scheduleFrequency, 'daily')
  assert.equal(savedNode.data.scheduleTimezone, 'Asia/Shanghai')
  assert.equal(savedNode.data.scheduleVisualConfig.time, '2:30 PM')
  assert.equal(savedNode.data.scheduleEnabled, true)

  const status = await call('schedule-status', { id })
  assertStatus(status, 200)
  const plans = status.payload.value.plans
  assert.equal(plans.length, 1)
  assert.equal(plans[0].appId, id)
  assert.equal(plans[0].nodeId, 'trigger_1')
  assert.equal(plans[0].cronExpression, '30 14 * * *')
  assert.equal(plans[0].timezone, 'Asia/Shanghai')
  assert.equal(plans[0].enabled, true)
  assert.ok(Date.parse(plans[0].nextRunAt) > Date.now())

  // Manual run from the trigger root (no Start node) uses trigger_source=manual.
  const manual = await call('run', { workflow, id })
  assertStatus(manual, 200)
  const result = manual.payload.value
  assert.equal(result.paused, undefined)
  assert.equal(result.outputs.trigger_source, 'manual')
  assert.equal(result.steps[0].nodeType, 'trigger-schedule')
  assert.equal(result.steps[0].fields.trigger_type, 'schedule')
  assert.equal(result.steps[0].fields.trigger_source, 'manual')
  assert.match(result.steps[0].fields.triggered_at, /^\d{4}-\d{2}-\d{2}T/)
  assert.equal(result.outputs.out_text.includes('source=manual'), true)

  // Trigger and Start cannot coexist.
  const withStart = triggerWorkflow('bad-start', {}, { includeStart: true })
  const startRes = await call('save', { workflow: withStart, id })
  assert.equal(startRes.status, 400)
  assert.equal(startRes.payload.error.code, 'INVALID_WORKFLOW')

  // Two schedule triggers are rejected.
  const twoTriggers = triggerWorkflow('two-triggers', {}, { includeSecondTrigger: true })
  const twoRes = await call('save', { workflow: twoTriggers, id })
  assert.equal(twoRes.status, 400)
  assert.equal(twoRes.payload.error.code, 'INVALID_WORKFLOW')

  // Invalid visual/cron/timezone combinations are rejected on save.
  const invalidCases = [
    { scheduleMode: 'cron', scheduleCronExpression: '' },
    { scheduleMode: 'cron', scheduleCronExpression: '0 0 1 * * *' },
    { scheduleMode: 'cron', scheduleCronExpression: '0 0 31 2 *' },
    { scheduleVisualConfig: { time: '13:00 PM' } },
    { scheduleVisualConfig: { time: '2:30 PM', weekdays: [] }, scheduleFrequency: 'weekly' },
    { scheduleVisualConfig: { time: '2:30 PM', monthlyDays: [] }, scheduleFrequency: 'monthly' },
    { scheduleTimezone: 'Mars/Phobos' },
  ]
  for (const extra of invalidCases) {
    const res = await call('save', { workflow: triggerWorkflow('invalid-schedule', extra), id })
    assert.equal(res.status, 400, JSON.stringify({ extra, payload: res.payload }))
    assert.equal(res.payload.error.code, 'INVALID_WORKFLOW')
  }

  // 2.2 A default trigger node is created with daily 12:00 AM UTC defaults.
  const defaultWorkflow = triggerWorkflow('default-schedule', {})
  const defaultSaved = await call('save', { workflow: defaultWorkflow, id })
  assertStatus(defaultSaved, 200)
  const defaultLoaded = await call('bootstrap', { id })
  const defaultNode = defaultLoaded.payload.value.workflow.workflow.graph.nodes.find((item) => item.type === 'trigger-schedule')
  assert.equal(defaultNode.data.scheduleVisualConfig.time, '12:00 AM')
  assert.equal(defaultNode.data.scheduleTimezone, 'UTC')
  assert.equal(defaultNode.data.scheduleEnabled, true)

  // 2.3 Deleting the app removes its plan.
  assertStatus(await call('delete', { id }), 200)
  assert.deepEqual((await call('schedule-status', { id })).payload.value.plans, [])
}

// ---------------------------------------------------------------------------
// Direct schedule manager with a fake clock (no real waiting): due plans fire,
// success/error/paused plans update independently, disabled plans never fire.
// ---------------------------------------------------------------------------
const dataDirB = await mkdtemp(join(tmpdir(), 'workflow-canvas-schedule-manager-'))
const clock = { now: Date.parse('2026-01-01T00:00:00.000Z') }
const storeB = createStore(dataDirB)
const managerCtx = { get() { return undefined }, logger: { warn() {} } }
const manager = createScheduleManager(managerCtx, { dataDir: dataDirB }, storeB, {
  now: () => clock.now,
  pollMs: 100_000,
})
assert.ok(manager, 'schedule manager created')

async function saveManaged(name, workflow) {
  const saved = await storeB.saveApp(workflow, name)
  await manager.syncApp(saved.id)
  return saved.id
}
async function waitFor(check, label, timeoutMs = 8000) {
  const deadline = Date.now() + timeoutMs
  for (;;) {
    const value = await check()
    if (value) return value
    if (Date.now() > deadline) throw new Error(`timeout waiting for ${label}`)
    await new Promise((resolve) => setTimeout(resolve, 20))
  }
}
function planOf(id, plans) {
  return plans.find((item) => item.appId === id)
}
async function runsOf(id) {
  try {
    const payload = JSON.parse(await readFile(join(dataDirB, 'runs', `${id}.json`), 'utf8'))
    return payload.runs ?? []
  } catch {
    return []
  }
}

const okId = await saveManaged('schedule-ok', triggerWorkflow('schedule-ok', {
  scheduleMode: 'cron',
  scheduleCronExpression: '* * * * *',
  scheduleTimezone: 'UTC',
  scheduleEnabled: true,
}))
const errorId = await saveManaged('schedule-error', triggerWorkflow('schedule-error', {
  scheduleMode: 'cron',
  scheduleCronExpression: '* * * * *',
  scheduleTimezone: 'UTC',
  scheduleEnabled: true,
}, { brokenReference: true }))
const pausedId = await saveManaged('schedule-paused', triggerWorkflow('schedule-paused', {
  scheduleMode: 'cron',
  scheduleCronExpression: '* * * * *',
  scheduleTimezone: 'UTC',
  scheduleEnabled: true,
}, { includeHuman: true }))
const disabledId = await saveManaged('schedule-disabled', triggerWorkflow('schedule-disabled', {
  scheduleMode: 'cron',
  scheduleCronExpression: '* * * * *',
  scheduleTimezone: 'UTC',
  scheduleEnabled: false,
}))

await manager.tick(clock.now)
let initialPlans = await manager.status()
assert.equal(planOf(okId, initialPlans).nextRunAt, '2026-01-01T00:01:00.000Z')
assert.equal(planOf(errorId, initialPlans).nextRunAt, '2026-01-01T00:01:00.000Z')
assert.equal(planOf(pausedId, initialPlans).nextRunAt, '2026-01-01T00:01:00.000Z')
assert.equal(planOf(disabledId, initialPlans).enabled, false)
assert.equal(planOf(disabledId, initialPlans).nextRunAt, null)

clock.now = Date.parse('2026-01-01T00:01:00.000Z')
await manager.tick(clock.now)

const okPlan = await waitFor(async () => {
  const plan = planOf(okId, await manager.status())
  return plan.lastStatus === 'success' ? plan : null
}, 'successful scheduled run')
assert.equal(okPlan.nextRunAt, '2026-01-01T00:02:00.000Z')
assert.ok(okPlan.lastRunAt)
const okRuns = await waitFor(async () => {
  const runs = await runsOf(okId)
  return runs.length === 1 ? runs : null
}, 'successful scheduled history')
assert.equal(okRuns[0].source, 'schedule')
assert.equal(okRuns[0].status, 'success')
assert.equal(okRuns[0].result.outputs.trigger_source, 'schedule')
assert.equal(okRuns[0].result.steps[0].fields.scheduled_at, '2026-01-01T00:01:00.000Z')
assert.match(okRuns[0].result.outputs.out_text, /scheduled=2026-01-01T00:01:00\.000Z;source=schedule/)

const errorPlan = await waitFor(async () => {
  const plan = planOf(errorId, await manager.status())
  return plan.lastStatus === 'error' ? plan : null
}, 'failed scheduled run')
assert.match(errorPlan.lastError, /节点「整理」失败/)
const errorRuns = await waitFor(async () => {
  const runs = await runsOf(errorId)
  return runs.length === 1 ? runs : null
}, 'failed scheduled history')
assert.equal(errorRuns[0].source, 'schedule')
assert.equal(errorRuns[0].status, 'error')

const pausedPlan = await waitFor(async () => {
  const plan = planOf(pausedId, await manager.status())
  return plan.lastStatus === 'paused' ? plan : null
}, 'paused scheduled run')
assert.equal(pausedPlan.enabled, true)
assert.equal(pausedPlan.nextRunAt, '2026-01-01T00:02:00.000Z')
assert.deepEqual(await runsOf(pausedId), [], 'paused run is not recorded before submission')
const pauseFiles = await readdir(join(dataDirB, 'pauses'))
assert.equal(pauseFiles.length, 1)
const pauseRecord = JSON.parse(await readFile(join(dataDirB, 'pauses', pauseFiles[0]), 'utf8'))
assert.equal(pauseRecord.source, 'schedule')
assert.equal(pauseRecord.prompt.appId, pausedId)
assert.equal(pauseRecord.prompt.nodeId, 'human_1')
assert.equal(pauseRecord.checkpoint.steps[0].nodeType, 'trigger-schedule')

// The disabled plan did not execute and has no history after a due tick.
assert.deepEqual(await runsOf(disabledId), [])
await manager.tick(clock.now)
assert.deepEqual(await runsOf(disabledId), [])
assert.equal(planOf(disabledId, await manager.status()).lastStatus, 'idle')

// Stop is idempotent and releases in-flight controllers.
manager.stop()
manager.stop()
for (const dispose of disposers) dispose()
assert.equal(route, null)
await rm(dataDirA, { recursive: true, force: true })
await rm(dataDirB, { recursive: true, force: true })
console.log('[schedule-trigger-smoke] OK: cron/visual math, normalization, status API, trigger-root manual run, timer firing, success/error/paused plans, disabled plans and schedule history verified')
