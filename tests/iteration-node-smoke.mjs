// Iteration node smoke test: container children, linear body validation,
// sequential/parallel execution, item/index scoping, output selection,
// flattening, error modes, retries/fallback and normalization/persistence.
// Driven through the built plugin against a fake
// DSH Agent harness (no live DSH required).
import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Readable } from 'node:stream'
import { fileURLToPath, pathToFileURL } from 'node:url'

const pluginPath = fileURLToPath(new URL('../lib/index.js', import.meta.url))
const { apply } = await import(pathToFileURL(pluginPath).href)

const dataDir = await mkdtemp(join(tmpdir(), 'workflow-canvas-iteration-'))
let route = null
const disposers = []

// ---------------------------------------------------------------------------
// Fake DSH Agent service. Each followup resolves a turn whose result depends on
// the task text: successful `ok:<task>` by default, or a FAKE_ITEM_FAILED turn
// error when the task contains the configured marker. `delayMs` lets the
// parallel test observe the active concurrency window.
// ---------------------------------------------------------------------------
const agentState = {
  calls: [],
  active: 0,
  maxActive: 0,
  failMarker: '',
  delayMs: 0,
  sessions: 0,
}
function resetAgent(options = {}) {
  agentState.calls = []
  agentState.active = 0
  agentState.maxActive = 0
  agentState.failMarker = options.failMarker ?? ''
  agentState.delayMs = options.delayMs ?? 0
  agentState.sessions = 0
}

const agents = {
  async create(options) {
    agentState.sessions += 1
    const id = `iter-session-${agentState.sessions}`
    const events = []
    let seq = 0
    let counted = false
    let idleResolver
    const idlePromise = new Promise((resolve) => { idleResolver = resolve })
    const append = (type, data) => {
      events.push({ type, seq: seq++, time: Date.now(), data })
      if (type === 'turn/end') idleResolver()
    }
    const decrement = () => {
      if (!counted) return
      counted = false
      agentState.active = Math.max(0, agentState.active - 1)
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
        agentState.active += 1
        counted = true
        agentState.maxActive = Math.max(agentState.maxActive, agentState.active)
        const complete = () => {
          append('step/start', { turn: 1, step: 1 })
          if (agentState.failMarker !== '' && task.includes(agentState.failMarker)) {
            decrement()
            append('turn/end', {
              turn: 1,
              reason: { kind: 'error', error: { message: 'fake iteration item failure', code: 'FAKE_ITEM_FAILED' } },
            })
            return
          }
          const text = `ok:${task}`
          append('assistant/message', {
            turn: 1,
            step: 1,
            message: { role: 'assistant', content: [{ type: 'text', text }] },
            usage: { inputTokens: 1, outputTokens: 2, totalTokens: 3 },
          })
          decrement()
          append('turn/end', { turn: 1, reason: { kind: 'completed' } })
        }
        if (agentState.delayMs > 0) setTimeout(complete, agentState.delayMs)
        else queueMicrotask(complete)
      },
      cancel() {
        decrement()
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
function templateChild(id, title, template) {
  return node(id, 'template-transform', title, { template })
}
function agentChild(id, title, prompt, extra = {}) {
  return node(id, 'agent', title, { prompt, ...extra })
}
function iterationWorkflow(name, input, body, iteration = {}) {
  const iterationData = {
    iteratorSource: '{{input}}',
    bodyOrder: body.map((item) => item.id),
    outputNodeId: body[body.length - 1]?.id ?? '',
    outputField: 'text',
    isParallel: false,
    parallelNums: 10,
    errorHandleMode: 'terminated',
    flattenOutput: true,
    ...iteration,
  }
  const nodes = [
    node('start_1', 'start', '开始', { input }),
    node('iter_1', 'iteration', '迭代', iterationData),
    ...body.map((item) => ({ ...item, containerId: 'iter_1' })),
    node('end_1', 'end', '结束'),
  ]
  return wf(name, nodes, [edge('start_1', 'iter_1'), edge('iter_1', 'end_1')])
}
function iterationStep(res) {
  return res.payload.value.steps.find((item) => item.nodeType === 'iteration')
}
function childSteps(res) {
  return res.payload.value.steps.filter((item) => item.iterationId === 'iter_1')
}
function parseResult(res) {
  assert.equal(res.status, 200, JSON.stringify(res.payload))
  return res.payload.value
}

// 1. Normalization and persistence of iteration configuration + body children.
{
  const configured = iterationWorkflow('iter-save-configured', '["a"]', [
    templateChild('tpl_1', '第一步', 'A={{#nodes.iter_1.item#}}'),
    templateChild('tpl_2', '第二步', 'B={{input}}'),
  ], {
    isParallel: true,
    parallelNums: 3,
    errorHandleMode: 'continue-on-error',
    flattenOutput: false,
    outputNodeId: 'tpl_2',
    outputField: 'text',
    iteratorInputType: 'array[string]',
    iteratorOutputType: 'array[string]',
  })
  let res = await call('save', { workflow: configured })
  assert.equal(res.status, 200, JSON.stringify(res.payload))
  res = await call('bootstrap')
  assert.equal(res.status, 200, JSON.stringify(res.payload))
  const savedNodes = res.payload.value.workflow.workflow.graph.nodes
  let iter = savedNodes.find((item) => item.type === 'iteration').data
  assert.equal(iter.iteratorSource, '{{input}}')
  assert.deepEqual(iter.bodyOrder, ['tpl_1', 'tpl_2'])
  assert.equal(iter.outputNodeId, 'tpl_2')
  assert.equal(iter.outputField, 'text')
  assert.equal(iter.isParallel, true)
  assert.equal(iter.parallelNums, 3)
  assert.equal(iter.errorHandleMode, 'continue-on-error')
  assert.equal(iter.flattenOutput, false)
  assert.equal(iter.iteratorInputType, 'array[string]')
  assert.equal(iter.iteratorOutputType, 'array[string]')
  assert.equal(savedNodes.find((item) => item.id === 'tpl_1').containerId, 'iter_1')
  assert.equal(savedNodes.find((item) => item.id === 'tpl_2').containerId, 'iter_1')

  // Missing body order/output/node selector fields: order defaults to the graph
  // order of children, output defaults to the last child, and all runtime
  // defaults are filled.
  const defaultsWf = wf('iter-save-defaults', [
    node('start_1', 'start', '开始', { input: '[]' }),
    node('iter_1', 'iteration', '迭代', {}),
    node('tpl_1', 'template-transform', '第一步', { template: 'one' }, 'iter_1'),
    node('tpl_2', 'template-transform', '第二步', { template: 'two' }, 'iter_1'),
    node('end_1', 'end', '结束'),
  ], [edge('start_1', 'iter_1'), edge('iter_1', 'end_1')])
  res = await call('save', { workflow: defaultsWf })
  assert.equal(res.status, 200, JSON.stringify(res.payload))
  res = await call('bootstrap')
  iter = res.payload.value.workflow.workflow.graph.nodes.find((item) => item.type === 'iteration').data
  assert.equal(iter.iteratorSource, '{{input}}')
  assert.deepEqual(iter.bodyOrder, ['tpl_1', 'tpl_2'])
  assert.equal(iter.outputNodeId, 'tpl_2')
  assert.equal(iter.outputField, 'text')
  assert.equal(iter.isParallel, false)
  assert.equal(iter.parallelNums, 10)
  assert.equal(iter.errorHandleMode, 'terminated')
  assert.equal(iter.flattenOutput, true)

  // Out-of-range concurrency is rejected at save time.
  res = await call('save', {
    workflow: iterationWorkflow('iter-bad-parallel', '[]', [], { bodyOrder: [], outputNodeId: '', parallelNums: 0 }),
  })
  assert.equal(res.status, 400, JSON.stringify(res.payload))
  assert.equal(res.payload.error.code, 'INVALID_WORKFLOW')

  // Branching / nested / terminal / fail-branch children are not accepted.
  const badChildCases = [
    [
      'branch',
      iterationWorkflow('iter-bad-branch', '[]', [
        templateChild('tpl_1', '步骤', 'x'),
        node('if_1', 'if-else', '条件', {
          logic: 'and',
          conditions: [{ left: '{{input}}', operator: 'contains', right: 'x' }],
        }),
      ], { outputNodeId: 'tpl_1' }),
    ],
    [
      'nested',
      iterationWorkflow('iter-bad-nested', '[]', [
        node('iter_2', 'iteration', '内部迭代', { bodyOrder: [], outputNodeId: '' }),
      ], { outputNodeId: 'iter_2' }),
    ],
    [
      'fail-branch',
      wf('iter-bad-fail-branch', [
        node('start_1', 'start', '开始', { input: '[]' }),
        node('iter_1', 'iteration', '迭代', {
          bodyOrder: ['tpl_1'], outputNodeId: 'tpl_1', outputField: 'text',
        }),
        node('tpl_1', 'agent', '模型', {
          prompt: 'x',
          errorStrategy: 'fail-branch',
        }, 'iter_1'),
        node('end_1', 'end', '结束'),
      ], [edge('start_1', 'iter_1'), edge('iter_1', 'end_1')]),
    ],
    [
      'missing-container',
      wf('iter-bad-missing-container', [
        node('start_1', 'start', '开始', { input: '[]' }),
        node('iter_1', 'iteration', '迭代', { bodyOrder: ['tpl_1'], outputNodeId: 'tpl_1' }),
        node('tpl_1', 'template-transform', '步骤', { template: 'x' }, 'missing_iter'),
        node('end_1', 'end', '结束'),
      ], [edge('start_1', 'iter_1'), edge('iter_1', 'end_1')]),
    ],
  ]
  for (const [label, badWf] of badChildCases) {
    res = await call('save', { workflow: badWf })
    assert.equal(res.status, 400, `${label}: ${JSON.stringify(res.payload)}`)
    assert.equal(res.payload.error.code, 'INVALID_WORKFLOW', label)
  }
}

// 2. Sequential execution: item/index scoping, input propagation, output
//    selection, child-step metadata and parent step fields.
{
  resetAgent()
  const workflow = iterationWorkflow('iter-basic', JSON.stringify(['苹果', '香蕉', '葡萄']), [
    templateChild('tpl_1', '第一步', 'item={{#nodes.iter_1.item#}} index={{#nodes.iter_1.index#}}'),
    templateChild('tpl_2', '第二步', 'prev={{input}}'),
  ])
  const res = await call('run', { workflow })
  const run = parseResult(res)
  const expected = [
    'prev=item=苹果 index=0',
    'prev=item=香蕉 index=1',
    'prev=item=葡萄 index=2',
  ]
  assert.equal(run.output, JSON.stringify(expected))
  assert.deepEqual(run.steps.map((item) => item.nodeId), [
    'start_1', 'iter_1',
    'tpl_1', 'tpl_2', 'tpl_1', 'tpl_2', 'tpl_1', 'tpl_2',
    'end_1',
  ])
  const parent = iterationStep(res)
  assert.equal(parent.output, JSON.stringify(expected))
  assert.equal(parent.fields.output, JSON.stringify(expected))
  assert.equal(parent.fields.iteration_length, '3')
  assert.equal(parent.fields.failed, '0')
  assert.equal(parent.fields.succeeded, '3')
  const children = childSteps(res)
  assert.equal(children.length, 6)
  for (const step of children) {
    assert.equal(step.iterationId, 'iter_1')
    assert.equal(step.iterationLength, 3)
    assert.equal(typeof step.iterationIndex, 'number')
  }
  const first = children[0]
  assert.equal(first.nodeId, 'tpl_1')
  assert.equal(first.input, '苹果')
  assert.equal(first.output, 'item=苹果 index=0')
  assert.equal(first.iterationIndex, 0)
  const second = children[1]
  assert.equal(second.input, 'item=苹果 index=0')
  assert.equal(second.output, 'prev=item=苹果 index=0')
  assert.deepEqual(children.map((item) => item.iterationIndex), [0, 0, 1, 1, 2, 2])
  assert.equal(agentState.calls.length, 0)

  // Output can be selected from a non-last body node.
  const middleWf = iterationWorkflow('iter-middle-output', JSON.stringify(['a', 'b']), [
    templateChild('tpl_1', '第一步', 'first={{#nodes.iter_1.item#}}'),
    templateChild('tpl_2', '第二步', 'second={{input}}'),
  ], { outputNodeId: 'tpl_1' })
  const middle = parseResult(await call('run', { workflow: middleWf }))
  assert.equal(middle.output, JSON.stringify(['first=a', 'first=b']))
}

// 3. Empty input short-circuits to [] without executing child nodes; blank
//    input is treated as empty. Bad input shapes and oversized input are 400.
{
  resetAgent()
  let res = await call('run', {
    workflow: iterationWorkflow('iter-empty', '[]', [templateChild('tpl_1', '步骤', 'x')]),
  })
  let run = parseResult(res)
  assert.equal(run.output, '[]')
  assert.deepEqual(run.steps.map((item) => item.nodeId), ['start_1', 'iter_1', 'end_1'])
  assert.equal(childSteps(res).length, 0)
  let parent = iterationStep(res)
  assert.equal(parent.fields.iteration_length, '0')
  assert.equal(parent.fields.succeeded, '0')

  res = await call('run', {
    workflow: iterationWorkflow('iter-blank', '', [templateChild('tpl_1', '步骤', 'x')]),
  })
  run = parseResult(res)
  assert.equal(run.output, '[]')

  res = await call('run', {
    workflow: iterationWorkflow('iter-object', '{"a":1}', [templateChild('tpl_1', '步骤', 'x')]),
  })
  assert.equal(res.status, 400, JSON.stringify(res.payload))
  assert.equal(res.payload.error.code, 'ITERATION_INPUT_NOT_ARRAY')

  res = await call('run', {
    workflow: iterationWorkflow('iter-text', 'hello', [templateChild('tpl_1', '步骤', 'x')]),
  })
  assert.equal(res.status, 400, JSON.stringify(res.payload))
  assert.equal(res.payload.error.code, 'ITERATION_INPUT_NOT_ARRAY')

  const many = Array.from({ length: 1001 }, (_, index) => index)
  res = await call('run', {
    workflow: iterationWorkflow('iter-too-many', JSON.stringify(many), [templateChild('tpl_1', '步骤', 'x')]),
  })
  assert.equal(res.status, 400, JSON.stringify(res.payload))
  assert.equal(res.payload.error.code, 'ITERATION_TOO_MANY_ITEMS')

  res = await call('run', {
    workflow: iterationWorkflow('iter-no-body', '["a"]', [], {
      bodyOrder: [],
      outputNodeId: '',
    }),
  })
  assert.equal(res.status, 400, JSON.stringify(res.payload))
  assert.equal(res.payload.error.code, 'ITERATION_BODY_EMPTY')

  res = await call('run', {
    workflow: iterationWorkflow('iter-no-output', '["a"]', [templateChild('tpl_1', '步骤', 'x')], {
      outputNodeId: 'ghost',
    }),
  })
  assert.equal(res.status, 400, JSON.stringify(res.payload))
  assert.equal(res.payload.error.code, 'ITERATION_OUTPUT_NOT_FOUND')
}

// 4. Flattening: arrays from every item are merged when flatten is enabled;
//    disabled keeps per-item JSON strings. Missing output fields become null.
{
  const arrayTemplate = '["{{#nodes.iter_1.item#}}","{{#nodes.iter_1.item#}}-2"]'
  let run = parseResult(await call('run', {
    workflow: iterationWorkflow('iter-flatten', JSON.stringify(['a', 'b']), [
      templateChild('tpl_1', '数组', arrayTemplate),
    ]),
  }))
  assert.equal(run.output, JSON.stringify(['a', 'a-2', 'b', 'b-2']))
  run = parseResult(await call('run', {
    workflow: iterationWorkflow('iter-no-flatten', JSON.stringify(['a', 'b']), [
      templateChild('tpl_1', '数组', arrayTemplate),
    ], { flattenOutput: false }),
  }))
  assert.equal(run.output, JSON.stringify(['["a","a-2"]', '["b","b-2"]']))

  run = parseResult(await call('run', {
    workflow: iterationWorkflow('iter-missing-field', JSON.stringify(['a', 'b']), [
      templateChild('tpl_1', '步骤', 'x'),
    ], { outputField: 'missing' }),
  }))
  assert.equal(run.output, JSON.stringify([null, null]))
}

// 5. Variables written inside a sequential iteration are merged back and are
//    visible to later body steps and downstream top-level nodes.
{
  const workflow = wf('iter-variables', [
    node('start_1', 'start', '开始', { input: JSON.stringify(['苹果', '香蕉', '葡萄']) }),
    node('iter_1', 'iteration', '迭代', {
      iteratorSource: '{{input}}',
      bodyOrder: ['assign_1', 'tpl_1'],
      outputNodeId: 'tpl_1',
      outputField: 'text',
      flattenOutput: true,
    }),
    node('assign_1', 'variable-assigner', '记录', {
      assignments: [{ name: 'last', value: '{{#nodes.iter_1.item#}}' }],
    }, 'iter_1'),
    node('tpl_1', 'template-transform', '回显', { template: 'v={{#vars.last#}}' }, 'iter_1'),
    node('end_1', 'end', '结束'),
  ], [edge('start_1', 'iter_1'), edge('iter_1', 'end_1')])
  const run = parseResult(await call('run', { workflow }))
  assert.equal(run.output, JSON.stringify(['v=苹果', 'v=香蕉', 'v=葡萄']))
  assert.equal(run.variables.last, '葡萄')
}

// 6. Agent-backed body: usage aggregation, non-text output field selection and
//    per-child error strategy fallback.
{
  resetAgent({ failMarker: '' })
  let res = await call('run', {
    workflow: iterationWorkflow('iter-agent-output-field', JSON.stringify(['a', 'b']), [
      agentChild('agent_1', '模型', 'ITEM={{#nodes.iter_1.item#}}'),
    ], { outputField: 'provider' }),
  })
  let run = parseResult(res)
  assert.equal(run.output, JSON.stringify(['p1', 'p1']))
  assert.deepEqual(run.usage, { inputTokens: 2, outputTokens: 4, totalTokens: 6 })
  assert.equal(iterationStep(res).fields.inputTokens, '2')
  assert.equal(iterationStep(res).fields.outputTokens, '4')
  assert.equal(iterationStep(res).fields.totalTokens, '6')
  let children = childSteps(res)
  assert.equal(children.length, 2)
  assert.equal(children[0].provider, 'p1')
  assert.equal(children[0].model, 'm1')
  assert.equal(children[0].fields.provider, 'p1')

  resetAgent({ failMarker: 'ITEM=bad' })
  res = await call('run', {
    workflow: iterationWorkflow('iter-child-fallback', JSON.stringify(['bad']), [
      agentChild('agent_1', '模型', 'ITEM={{#nodes.iter_1.item#}}', {
        errorStrategy: 'default-value',
        defaultValues: [{ key: 'text', type: 'string', value: 'FALLBACK' }],
      }),
    ], { errorHandleMode: 'terminated' }),
  })
  run = parseResult(res)
  assert.equal(run.output, JSON.stringify(['FALLBACK']))
  children = childSteps(res)
  assert.equal(children.length, 1)
  assert.equal(children[0].fallback, 'default-value')
  assert.equal(children[0].fields.error_type, 'FAKE_ITEM_FAILED')
  assert.equal(iterationStep(res).fields.failed, '0')
  assert.equal(iterationStep(res).fields.succeeded, '1')
}

// 7. Sequential failure modes using an Agent child failing on ITEM=bad.
{
  const items = ['a', 'bad', 'c']
  const badWorkflow = iterationWorkflow('iter-errors', JSON.stringify(items), [
    agentChild('agent_1', '模型', 'ITEM={{#nodes.iter_1.item#}}'),
  ])

  resetAgent({ failMarker: 'ITEM=bad' })
  let res = await call('run', { workflow: badWorkflow })
  assert.equal(res.status, 502, JSON.stringify(res.payload))
  assert.equal(res.payload.error.code, 'FAKE_ITEM_FAILED')
  assert.match(res.payload.error.message, /迭代第 2 项子节点「模型」失败/)
  assert.equal(agentState.calls.length, 2, 'terminated stops before the third item')
  assert.equal(agentState.active, 0)

  resetAgent({ failMarker: 'ITEM=bad' })
  res = await call('run', {
    workflow: iterationWorkflow('iter-continue', JSON.stringify(items), [
      agentChild('agent_1', '模型', 'ITEM={{#nodes.iter_1.item#}}'),
    ], { errorHandleMode: 'continue-on-error' }),
  })
  let run = parseResult(res)
  assert.equal(run.output, JSON.stringify(['ok:ITEM=a', null, 'ok:ITEM=c']))
  assert.equal(iterationStep(res).fields.failed, '1')
  assert.equal(iterationStep(res).fields.succeeded, '2')
  assert.equal(childSteps(res).length, 2)
  assert.equal(agentState.calls.length, 3)

  resetAgent({ failMarker: 'ITEM=bad' })
  res = await call('run', {
    workflow: iterationWorkflow('iter-remove', JSON.stringify(items), [
      agentChild('agent_1', '模型', 'ITEM={{#nodes.iter_1.item#}}'),
    ], { errorHandleMode: 'remove-abnormal-output' }),
  })
  run = parseResult(res)
  assert.equal(run.output, JSON.stringify(['ok:ITEM=a', 'ok:ITEM=c']))
  assert.equal(iterationStep(res).fields.failed, '1')
  assert.equal(iterationStep(res).fields.succeeded, '2')
  assert.equal(childSteps(res).length, 2)
  assert.equal(agentState.calls.length, 3)
}

// 8. Parallel execution: bounded concurrency, stable output/step order and
//    usage aggregation. A failure with continue-on-error still preserves the
//    successful indices.
{
  resetAgent({ failMarker: '', delayMs: 35 })
  let res = await call('run', {
    workflow: iterationWorkflow('iter-parallel', JSON.stringify(['a', 'b', 'c', 'd']), [
      agentChild('agent_1', '模型', 'ITEM={{#nodes.iter_1.item#}}'),
    ], { isParallel: true, parallelNums: 2 }),
  })
  let run = parseResult(res)
  assert.equal(run.output, JSON.stringify(['ok:ITEM=a', 'ok:ITEM=b', 'ok:ITEM=c', 'ok:ITEM=d']))
  assert.equal(agentState.calls.length, 4)
  assert.ok(agentState.maxActive <= 2, `parallel window exceeded: ${agentState.maxActive}`)
  assert.equal(agentState.maxActive, 2, 'the test should observe two concurrent items')
  assert.equal(agentState.active, 0)
  assert.deepEqual(childSteps(res).map((item) => item.iterationIndex), [0, 1, 2, 3])
  assert.deepEqual(run.usage, { inputTokens: 4, outputTokens: 8, totalTokens: 12 })
  assert.equal(iterationStep(res).fields.inputTokens, '4')
  assert.equal(iterationStep(res).fields.outputTokens, '8')
  assert.equal(iterationStep(res).fields.totalTokens, '12')

  resetAgent({ failMarker: 'ITEM=bad', delayMs: 25 })
  res = await call('run', {
    workflow: iterationWorkflow('iter-parallel-continue', JSON.stringify(['a', 'bad', 'c']), [
      agentChild('agent_1', '模型', 'ITEM={{#nodes.iter_1.item#}}'),
    ], { isParallel: true, parallelNums: 2, errorHandleMode: 'continue-on-error' }),
  })
  run = parseResult(res)
  assert.equal(run.output, JSON.stringify(['ok:ITEM=a', null, 'ok:ITEM=c']))
  assert.equal(agentState.calls.length, 3)
  assert.ok(agentState.maxActive <= 2)
  assert.equal(iterationStep(res).fields.failed, '1')
  assert.equal(childSteps(res).length, 2)
}

// 9. Preview target inside the body is rejected explicitly; running to the
//    iteration node itself still returns the child steps.
{
  resetAgent({ failMarker: '' })
  const workflow = iterationWorkflow('iter-preview', JSON.stringify(['a', 'b']), [
    templateChild('tpl_1', '步骤', 'x={{#nodes.iter_1.item#}}'),
  ])
  let res = await call('run', { workflow, stopAtNodeId: 'tpl_1' })
  assert.equal(res.status, 400, JSON.stringify(res.payload))
  assert.equal(res.payload.error.code, 'PREVIEW_TARGET_NOT_REACHED')

  res = await call('run', { workflow, stopAtNodeId: 'iter_1' })
  const run = parseResult(res)
  assert.equal(run.stoppedAt, 'iter_1')
  assert.equal(childSteps(res).length, 2)
}

// 10. Explicit top-level edges touching body children are invalid; a nested
//     iteration cannot be saved as a body child.
{
  const bodyEdgeWf = wf('iter-body-edge', [
    node('start_1', 'start', '开始', { input: '["a"]' }),
    node('iter_1', 'iteration', '迭代', {
      bodyOrder: ['tpl_1', 'tpl_2'], outputNodeId: 'tpl_2', outputField: 'text',
    }),
    node('tpl_1', 'template-transform', '一', { template: 'one={{input}}' }, 'iter_1'),
    node('tpl_2', 'template-transform', '二', { template: 'two={{input}}' }, 'iter_1'),
    node('end_1', 'end', '结束'),
  ], [
    edge('start_1', 'iter_1'),
    edge('iter_1', 'end_1'),
    edge('tpl_1', 'tpl_2'),
  ])
  let res = await call('run', { workflow: bodyEdgeWf })
  assert.equal(res.status, 400, JSON.stringify(res.payload))
  assert.equal(res.payload.error.code, 'INVALID_GRAPH')

  const nestedWf = wf('iter-nested-save', [
    node('start_1', 'start', '开始', { input: '["a"]' }),
    node('iter_1', 'iteration', '外层', { bodyOrder: ['iter_2'], outputNodeId: 'iter_2' }),
    node('iter_2', 'iteration', '内层', { bodyOrder: [], outputNodeId: '', iteratorSource: '{{input}}' }, 'iter_1'),
    node('end_1', 'end', '结束'),
  ], [edge('start_1', 'iter_1'), edge('iter_1', 'end_1')])
  res = await call('save', { workflow: nestedWf })
  assert.equal(res.status, 400, JSON.stringify(res.payload))
  assert.equal(res.payload.error.code, 'INVALID_WORKFLOW')
}

for (const dispose of disposers) dispose()
assert.equal(route, null)
await rm(dataDir, { recursive: true, force: true })
console.log('[iteration-node-smoke] OK: containers, body validation, serial/parallel execution, scoping, output/flatten, error modes, fallback, preview and persistence verified')
