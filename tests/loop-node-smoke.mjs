// Loop node smoke test: loop variables and canonical constants, per-round
// write-back, break conditions (and/or), explicit loop-end, loopCount bounds,
// agent usage aggregation, child failures, preview target restrictions and
// normalization/persistence.
import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Readable } from 'node:stream'
import { fileURLToPath, pathToFileURL } from 'node:url'

const pluginPath = fileURLToPath(new URL('../lib/index.js', import.meta.url))
const { apply } = await import(pathToFileURL(pluginPath).href)

const dataDir = await mkdtemp(join(tmpdir(), 'workflow-canvas-loop-'))
let route = null
const disposers = []

// ---------------------------------------------------------------------------
// Minimal fake DSH Agent service (for the usage aggregation test).
// ---------------------------------------------------------------------------
const agentState = { calls: [], sessions: 0, failMarker: '' }
function resetAgent(options = {}) {
  agentState.calls = []
  agentState.sessions = 0
  agentState.failMarker = options.failMarker ?? ''
}

const agents = {
  async create(options) {
    agentState.sessions += 1
    const id = `loop-session-${agentState.sessions}`
    const events = []
    let seq = 0
    let idleResolver
    const idlePromise = new Promise((resolve) => { idleResolver = resolve })
    const append = (type, data) => {
      events.push({ type, seq: seq++, time: Date.now(), data })
      if (type === 'turn/end') idleResolver()
    }
    const agentCtx = {
      get(name) {
        if (name === 'systemPrompt') return { section: () => () => {} }
        return undefined
      },
    }
    const agent = {
      id,
      session: {
        id,
        get seq() { return seq },
        readEvents: async (from = 0, to) => events.slice(from, to ?? events.length),
      },
      ctx: agentCtx,
      followup(message) {
        const task = message?.content?.[0]?.text ?? ''
        agentState.calls.push(task)
        append('user/message', message)
        append('turn/start', { turn: 1 })
        queueMicrotask(() => {
          append('step/start', { turn: 1, step: 1 })
          if (agentState.failMarker !== '' && task.includes(agentState.failMarker)) {
            append('turn/end', {
              turn: 1,
              reason: { kind: 'error', error: { message: 'fake loop failure', code: 'FAKE_LOOP_FAILED' } },
            })
            return
          }
          append('assistant/message', {
            turn: 1,
            step: 1,
            message: { role: 'assistant', content: [{ type: 'text', text: `ok:${task}` }] },
            usage: { inputTokens: 1, outputTokens: 2, totalTokens: 3 },
          })
          append('turn/end', { turn: 1, reason: { kind: 'completed' } })
        })
      },
      cancel() {
        append('turn/end', { turn: 1, reason: { kind: 'aborted', reason: { kind: 'hook' } } })
      },
      whenIdle: () => idlePromise,
    }
    await options.setup?.(agentCtx, agent)
    return { agent, dispose: async () => {} }
  },
}

const fakeCtx = {
  get(name) {
    if (name === 'webServer') return { register: (r) => { route = r; return () => { route = null } } }
    if (name === 'agents') return agents
    if (name === 'agentDefaultModel') {
      return { currentSelection: () => ({ provider: 'p1', model: 'm1', reasoningEffort: 'low' }) }
    }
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
  return { id: `e-${source}-${target}-${sourceHandle}`, source, target, sourceHandle, targetHandle: 'in' }
}
function loopWorkflow(name, body, loopData = {}, input = 'go') {
  const data = {
    loopCount: 10,
    loopVariables: [],
    breakConditions: [],
    breakLogic: 'and',
    bodyOrder: body.map((item) => item.id),
    ...loopData,
  }
  return wf(name, [
    node('start_1', 'start', '开始', { input }),
    node('loop_1', 'loop', '循环', data),
    ...body.map((item) => ({ ...item, containerId: 'loop_1' })),
    node('end_1', 'end', '结束'),
  ], [edge('start_1', 'loop_1'), edge('loop_1', 'end_1')])
}
function templateChild(id, title, template) {
  return node(id, 'template-transform', title, { template })
}
function assignerChild(id, title, assignments) {
  return node(id, 'variable-assigner', title, { assignments })
}
function loopEndChild(id, title) {
  return node(id, 'loop-end', title)
}
function agentChild(id, title, prompt) {
  return node(id, 'agent', title, { prompt })
}
function loopStep(res) {
  return res.payload.value.steps.find((item) => item.nodeType === 'loop')
}
function childSteps(res) {
  return res.payload.value.steps.filter((item) => item.loopId === 'loop_1')
}
function parseResult(res) {
  assert.equal(res.status, 200, JSON.stringify(res.payload))
  return res.payload.value
}

// 1. Normalization, defaults and persistence.
{
  const configured = loopWorkflow('loop-save', [
    templateChild('tpl_1', '第一步', 'one={{input}}'),
    templateChild('tpl_2', '第二步', 'two={{input}}'),
  ], {
    loopCount: 5,
    loopVariables: [
      { label: 'n', varType: 'number', valueType: 'constant', value: '0' },
      { label: 'msg', varType: 'string', valueType: 'constant', value: 'hi' },
      { label: 'seed', varType: 'string', valueType: 'variable', value: '{{input}}' },
      { label: 'flag', varType: 'boolean', valueType: 'constant', value: 'false' },
      { label: 'obj', varType: 'object', valueType: 'constant', value: '{"a":1}' },
      { label: 'arr', varType: 'array[number]', valueType: 'constant', value: '[1,2]' },
    ],
    breakConditions: [{ left: '{{#nodes.loop_1.n#}}', operator: 'gte', right: '2' }],
    breakLogic: 'or',
    bodyOrder: ['tpl_2', 'tpl_1'],
  }, 'seed')
  let res = await call('save', { workflow: configured })
  assert.equal(res.status, 200, JSON.stringify(res.payload))
  res = await call('bootstrap')
  let savedNodes = res.payload.value.workflow.workflow.graph.nodes
  let loop = savedNodes.find((item) => item.type === 'loop').data
  assert.equal(loop.loopCount, 5)
  assert.deepEqual(loop.loopVariables, [
    { label: 'n', varType: 'number', valueType: 'constant', value: '0' },
    { label: 'msg', varType: 'string', valueType: 'constant', value: 'hi' },
    { label: 'seed', varType: 'string', valueType: 'variable', value: '{{input}}' },
    { label: 'flag', varType: 'boolean', valueType: 'constant', value: 'false' },
    { label: 'obj', varType: 'object', valueType: 'constant', value: '{"a":1}' },
    { label: 'arr', varType: 'array[number]', valueType: 'constant', value: '[1,2]' },
  ])
  assert.deepEqual(loop.breakConditions, [{ left: '{{#nodes.loop_1.n#}}', operator: 'gte', right: '2' }])
  assert.equal(loop.breakLogic, 'or')
  assert.deepEqual(loop.bodyOrder, ['tpl_2', 'tpl_1'])
  assert.equal(savedNodes.find((item) => item.id === 'tpl_1').containerId, 'loop_1')
  assert.equal(savedNodes.find((item) => item.id === 'tpl_2').containerId, 'loop_1')

  // Missing configuration gets sane defaults and preserves child order.
  const defaultsWf = wf('loop-defaults', [
    node('start_1', 'start', '开始', { input: '[]' }),
    node('loop_1', 'loop', '循环', {}),
    node('tpl_1', 'template-transform', '一', { template: 'one' }, 'loop_1'),
    node('tpl_2', 'template-transform', '二', { template: 'two' }, 'loop_1'),
    node('end_1', 'end', '结束'),
  ], [edge('start_1', 'loop_1'), edge('loop_1', 'end_1')])
  res = await call('save', { workflow: defaultsWf })
  assert.equal(res.status, 200, JSON.stringify(res.payload))
  res = await call('bootstrap')
  savedNodes = res.payload.value.workflow.workflow.graph.nodes
  loop = savedNodes.find((item) => item.type === 'loop').data
  assert.equal(loop.loopCount, 10)
  assert.deepEqual(loop.loopVariables, [])
  assert.deepEqual(loop.breakConditions, [])
  assert.equal(loop.breakLogic, 'and')
  assert.deepEqual(loop.bodyOrder, ['tpl_1', 'tpl_2'])

  // Bad loop counts are rejected at save time.
  for (const bad of [0, 101, 1.5, '3']) {
    res = await call('save', { workflow: loopWorkflow(`loop-bad-count-${String(bad)}`, [templateChild('tpl_1', '步骤', 'x')], { loopCount: bad }) })
    assert.equal(res.status, 400, `${String(bad)}: ${JSON.stringify(res.payload)}`)
    assert.equal(res.payload.error.code, 'INVALID_WORKFLOW')
  }

  // Invalid loop variables are rejected.
  const invalidVariableCases = [
    ['duplicate-label', [
      { label: 'n', varType: 'number', valueType: 'constant', value: '0' },
      { label: 'n', varType: 'number', valueType: 'constant', value: '1' },
    ]],
    ['bad-label', [{ label: '1bad', varType: 'string', valueType: 'constant', value: 'x' }]],
    ['bad-type', [{ label: 'n', varType: 'array[file]', valueType: 'constant', value: '[]' }]],
    ['bad-number', [{ label: 'n', varType: 'number', valueType: 'constant', value: 'abc' }]],
    ['bad-variable-mode', [{ label: 'n', varType: 'string', valueType: 'variable', value: 'not a ref' }]],
    ['bad-array-type', [{ label: 'n', varType: 'array[number]', valueType: 'constant', value: '["x"]' }]],
  ]
  for (const [label, loopVariables] of invalidVariableCases) {
    res = await call('save', { workflow: loopWorkflow(`loop-bad-var-${label}`, [templateChild('tpl_1', '步骤', 'x')], { loopVariables }) })
    assert.equal(res.status, 400, `${label}: ${JSON.stringify(res.payload)}`)
    assert.equal(res.payload.error.code, 'INVALID_WORKFLOW')
  }

  // Invalid break conditions.
  for (const [label, breakConditions] of [
    ['missing-left', [{ left: '', operator: 'gte', right: '2' }]],
    ['bad-operator', [{ left: '{{#nodes.loop_1.n#}}', operator: 'in', right: '2' }]],
  ]) {
    res = await call('save', { workflow: loopWorkflow(`loop-bad-break-${label}`, [templateChild('tpl_1', '步骤', 'x')], { breakConditions }) })
    assert.equal(res.status, 400, `${label}: ${JSON.stringify(res.payload)}`)
    assert.equal(res.payload.error.code, 'INVALID_WORKFLOW')
  }

  // Body kinds: branches and nested loops are rejected.
  res = await call('save', {
    workflow: loopWorkflow('loop-bad-branch', [
      templateChild('tpl_1', '步骤', 'x'),
      node('if_1', 'if-else', '条件', { logic: 'and', conditions: [{ left: '{{input}}', operator: 'contains', right: 'x' }] }),
    ]),
  })
  assert.equal(res.status, 400, JSON.stringify(res.payload))
  assert.equal(res.payload.error.code, 'INVALID_WORKFLOW')
  res = await call('save', {
    workflow: loopWorkflow('loop-bad-nested', [
      node('loop_2', 'loop', '内部循环', { loopCount: 2, loopVariables: [], breakConditions: [], breakLogic: 'and' }),
    ]),
  })
  assert.equal(res.status, 400, JSON.stringify(res.payload))
  assert.equal(res.payload.error.code, 'INVALID_WORKFLOW')

  // loop-end must live directly inside a loop.
  res = await call('save', {
    workflow: wf('loop-end-top-level', [
      node('start_1', 'start', '开始', { input: 'x' }),
      node('break_1', 'loop-end', '跳出'),
      node('end_1', 'end', '结束'),
    ], [edge('start_1', 'break_1'), edge('break_1', 'end_1')]),
  })
  assert.equal(res.status, 400, JSON.stringify(res.payload))
  assert.equal(res.payload.error.code, 'INVALID_WORKFLOW')
  res = await call('save', {
    workflow: wf('loop-end-in-iteration', [
      node('start_1', 'start', '开始', { input: '["a"]' }),
      node('iter_1', 'iteration', '迭代', {
        iteratorSource: '{{input}}', bodyOrder: ['break_1'], outputNodeId: 'break_1', outputField: 'text',
      }),
      node('break_1', 'loop-end', '跳出', {}, 'iter_1'),
      node('end_1', 'end', '结束'),
    ], [edge('start_1', 'iter_1'), edge('iter_1', 'end_1')]),
  })
  assert.equal(res.status, 400, JSON.stringify(res.payload))
  assert.equal(res.payload.error.code, 'INVALID_WORKFLOW')
}

// 2. Fixed-count loop, loop-variable update through variable-assigner, same-round
//    visibility and no leakage of loop variables into workflow variables.
{
  resetAgent()
  const workflow = loopWorkflow('loop-fixed', [
    assignerChild('assign_1', '更新计数', [{ name: 'n', value: '{{#nodes.loop_1.loop_round#}}' }]),
    templateChild('tpl_1', '回显', 'n={{#nodes.loop_1.n#}}'),
  ], {
    loopCount: 3,
    loopVariables: [{ label: 'n', varType: 'number', valueType: 'constant', value: '0' }],
  })
  const res = await call('run', { workflow })
  const run = parseResult(res)
  assert.equal(run.output, JSON.stringify({ n: '3', loop_round: '3' }))
  assert.deepEqual(run.steps.map((item) => item.nodeId), [
    'start_1', 'loop_1',
    'assign_1', 'tpl_1', 'assign_1', 'tpl_1', 'assign_1', 'tpl_1',
    'end_1',
  ])
  const loop = loopStep(res)
  assert.equal(loop.fields.n, '3')
  assert.equal(loop.fields.loop_round, '3')
  assert.equal(loop.fields.loop_count, '3')
  assert.equal(loop.fields.completed_reason, 'loop_completed')
  assert.equal(loop.fields.output, JSON.stringify({ n: '3', loop_round: '3' }))
  assert.equal(loop.fields.inputTokens, undefined)
  assert.equal(run.usage, undefined)
  assert.equal(run.variables.n, undefined, 'loop variables stay scoped to the loop')
  const children = childSteps(res)
  assert.equal(children.length, 6)
  for (const child of children) {
    assert.equal(child.loopId, 'loop_1')
    assert.equal(child.loopLength, 3)
  }
  assert.deepEqual(children.map((item) => item.loopIndex), [0, 0, 1, 1, 2, 2])
  assert.deepEqual(children.filter((item) => item.nodeType === 'template-transform').map((item) => item.output), [
    'n=1', 'n=2', 'n=3',
  ])
}

// 3. Break conditions: AND and OR, evaluated after each round, including child
//    outputs. The break wins over reaching loopCount in the same round.
{
  let res = await call('run', {
    workflow: loopWorkflow('loop-break-and', [
      assignerChild('assign_1', '更新计数', [{ name: 'n', value: '{{#nodes.loop_1.loop_round#}}' }]),
    ], {
      loopCount: 5,
      loopVariables: [{ label: 'n', varType: 'number', valueType: 'constant', value: '0' }],
      breakConditions: [
        { left: '{{#nodes.loop_1.n#}}', operator: 'gte', right: '2' },
        { left: '{{#nodes.loop_1.n#}}', operator: 'gte', right: '1' },
      ],
      breakLogic: 'and',
    }),
  })
  let run = parseResult(res)
  assert.equal(run.output, JSON.stringify({ n: '2', loop_round: '2' }))
  assert.equal(loopStep(res).fields.completed_reason, 'loop_break')
  assert.equal(loopStep(res).fields.loop_round, '2')
  assert.equal(childSteps(res).length, 2)

  res = await call('run', {
    workflow: loopWorkflow('loop-break-or', [
      assignerChild('assign_1', '更新计数', [{ name: 'n', value: '{{#nodes.loop_1.loop_round#}}' }]),
      templateChild('tpl_1', '标记', 'round={{#nodes.loop_1.loop_round#}}'),
    ], {
      loopCount: 5,
      loopVariables: [{ label: 'n', varType: 'number', valueType: 'constant', value: '0' }],
      breakConditions: [
        { left: '{{#nodes.loop_1.n#}}', operator: 'gte', right: '3' },
        { left: '{{#nodes.tpl_1.text#}}', operator: 'equals', right: 'round=2' },
      ],
      breakLogic: 'or',
    }),
  })
  run = parseResult(res)
  assert.equal(run.output, JSON.stringify({ n: '2', loop_round: '2' }))
  assert.equal(loopStep(res).fields.completed_reason, 'loop_break')
  assert.equal(childSteps(res).length, 4)

  // A break condition true on the final allowed round still reports loop_break.
  res = await call('run', {
    workflow: loopWorkflow('loop-break-on-limit', [
      assignerChild('assign_1', '更新计数', [{ name: 'n', value: '{{#nodes.loop_1.loop_round#}}' }]),
    ], {
      loopCount: 2,
      loopVariables: [{ label: 'n', varType: 'number', valueType: 'constant', value: '0' }],
      breakConditions: [{ left: '{{#nodes.loop_1.n#}}', operator: 'gte', right: '2' }],
      breakLogic: 'and',
    }),
  })
  run = parseResult(res)
  assert.equal(run.output, JSON.stringify({ n: '2', loop_round: '2' }))
  assert.equal(loopStep(res).fields.completed_reason, 'loop_break')
}

// 4. Explicit loop-end: executes as a step, ends the loop immediately and skips
//    later body steps in the same round.
{
  const res = await call('run', {
    workflow: loopWorkflow('loop-end-break', [
      assignerChild('assign_1', '更新计数', [{ name: 'n', value: '{{#nodes.loop_1.loop_round#}}' }]),
      loopEndChild('break_step', '跳出循环'),
      templateChild('tpl_after', '不会执行', 'n={{#nodes.loop_1.n#}}'),
    ], {
      loopCount: 5,
      loopVariables: [{ label: 'n', varType: 'number', valueType: 'constant', value: '0' }],
    }),
  })
  const run = parseResult(res)
  assert.equal(run.output, JSON.stringify({ n: '1', loop_round: '1' }))
  assert.equal(loopStep(res).fields.completed_reason, 'loop_break')
  assert.deepEqual(run.steps.map((item) => item.nodeId), [
    'start_1', 'loop_1', 'assign_1', 'break_step', 'end_1',
  ])
  const breakStep = childSteps(res).find((item) => item.nodeType === 'loop-end')
  assert.ok(breakStep, 'loop-end step is recorded')
  assert.equal(breakStep.fields.loop_break, '1')
  assert.equal(breakStep.loopIndex, 0)
  assert.equal(childSteps(res).length, 2)
}

// 5. Initialization: constants of several types; variable mode referencing the
//    input, an earlier loop variable and an outer node; break condition on those
//    values after the first round.
{
  const workflow = loopWorkflow('loop-init', [
    templateChild('tpl_1', '回显初值', 'a={{#nodes.loop_1.a#}} b={{#nodes.loop_1.b#}} c={{#nodes.loop_1.c#}}'),
  ], {
    loopCount: 2,
    loopVariables: [
      { label: 'a', varType: 'number', valueType: 'constant', value: '5' },
      { label: 'b', varType: 'number', valueType: 'variable', value: '{{#nodes.loop_1.a#}}' },
      { label: 'c', varType: 'string', valueType: 'variable', value: '{{#nodes.start_1.input#}}' },
      { label: 'flag', varType: 'boolean', valueType: 'constant', value: 'false' },
      { label: 'obj', varType: 'object', valueType: 'constant', value: '{"x":1}' },
      { label: 'arr', varType: 'array[string]', valueType: 'constant', value: '["q"]' },
    ],
    breakConditions: [
      { left: '{{#nodes.loop_1.b#}}', operator: 'equals', right: '5' },
      { left: '{{#nodes.loop_1.c#}}', operator: 'equals', right: 'seed' },
    ],
    breakLogic: 'and',
  }, 'seed')
  const res = await call('run', { workflow })
  const run = parseResult(res)
  const expected = {
    a: '5', b: '5', c: 'seed', flag: 'false', obj: '{"x":1}', arr: '["q"]', loop_round: '1',
  }
  assert.equal(run.output, JSON.stringify(expected))
  assert.equal(loopStep(res).fields.completed_reason, 'loop_break')
  assert.equal(childSteps(res).length, 1)
  assert.equal(childSteps(res)[0].output, 'a=5 b=5 c=seed')
}

// 6. Agent child: usage aggregation, provider/model and loop step metadata.
{
  resetAgent()
  const res = await call('run', {
    workflow: loopWorkflow('loop-agent', [
      agentChild('agent_1', '模型', 'RUN={{#nodes.loop_1.loop_round#}}'),
    ], { loopCount: 2 }),
  })
  const run = parseResult(res)
  assert.equal(run.output, JSON.stringify({ loop_round: '2' }))
  assert.deepEqual(run.usage, { inputTokens: 2, outputTokens: 4, totalTokens: 6 })
  const loop = loopStep(res)
  assert.equal(loop.fields.inputTokens, '2')
  assert.equal(loop.fields.outputTokens, '4')
  assert.equal(loop.fields.totalTokens, '6')
  assert.equal(loop.fields.completed_reason, 'loop_completed')
  const children = childSteps(res)
  assert.equal(children.length, 2)
  assert.deepEqual(children.map((item) => item.output), ['ok:RUN=1', 'ok:RUN=2'])
  assert.equal(children[0].provider, 'p1')
  assert.equal(children[0].model, 'm1')
  assert.deepEqual(children.map((item) => item.loopIndex), [0, 1])
  assert.equal(agentState.calls.length, 2)
}

// 7. Child failures fail the loop (no error-continue mode); empty body and
//    preview targets inside the body are rejected.
{
  let res = await call('run', {
    workflow: loopWorkflow('loop-child-failure', [
      templateChild('tpl_1', '坏引用', '{{#nodes.missing.text#}}'),
    ], { loopCount: 3 }),
  })
  assert.equal(res.status, 400, JSON.stringify(res.payload))
  assert.equal(res.payload.error.code, 'VARIABLE_NOT_FOUND')
  assert.match(res.payload.error.message, /循环第 1 轮子节点「坏引用」失败/)

  res = await call('run', {
    workflow: loopWorkflow('loop-empty-body', [], { loopCount: 1 }),
  })
  assert.equal(res.status, 400, JSON.stringify(res.payload))
  assert.equal(res.payload.error.code, 'LOOP_BODY_EMPTY')

  const workflow = loopWorkflow('loop-preview', [
    templateChild('tpl_1', '步骤', 'x={{#nodes.loop_1.loop_round#}}'),
  ], { loopCount: 1 })
  res = await call('run', { workflow, stopAtNodeId: 'tpl_1' })
  assert.equal(res.status, 400, JSON.stringify(res.payload))
  assert.equal(res.payload.error.code, 'PREVIEW_TARGET_NOT_REACHED')
  res = await call('run', { workflow, stopAtNodeId: 'loop_1' })
  const run = parseResult(res)
  assert.equal(run.stoppedAt, 'loop_1')
  assert.equal(childSteps(res).length, 1)
}

for (const dispose of disposers) dispose()
assert.equal(route, null)
await rm(dataDir, { recursive: true, force: true })
console.log('[loop-node-smoke] OK: loop variables, fixed count, break conditions, loop-end, failure, preview and persistence verified')
