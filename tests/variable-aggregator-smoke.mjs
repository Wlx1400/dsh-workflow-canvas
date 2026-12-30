// Variable aggregator smoke test: first available reference selection, branch
// convergence, empty/all-miss semantics, grouped outputs, validation and persistence.
import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Readable } from 'node:stream'
import { fileURLToPath, pathToFileURL } from 'node:url'

const pluginPath = fileURLToPath(new URL('../lib/index.js', import.meta.url))
const { apply } = await import(pathToFileURL(pluginPath).href)

const dataDir = await mkdtemp(join(tmpdir(), 'workflow-canvas-aggregator-'))
const disposers = []
let route = null

const fakeCtx = {
  get(name) {
    if (name === 'webServer') return { register: (r) => { route = r; return () => { route = null } } }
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
function node(id, type, title, extra = {}) {
  return { id, type, position: { x: 0, y: 0 }, data: { kind: type, title, ...extra } }
}
function edge(source, target, sourceHandle = 'out') {
  return { id: `e-${source}-${sourceHandle}-${target}`, source, target, sourceHandle, targetHandle: 'in' }
}
function agg(id = 'agg', extra = {}) {
  return node(id, 'variable-aggregator', '变量聚合', { outputType: 'string', ...extra })
}

// 1. The first resolvable reference wins; references to unexecuted or missing
//    nodes are skipped instead of raising VARIABLE_NOT_FOUND.
let res = await call('run', {
  workflow: wf('agg-first', [
    node('start_1', 'start', '开始', { input: 'A' }),
    node('tpl_1', 'template-transform', '模板', { template: 'X:{{input}}' }),
    agg('agg', { variables: ['{{#nodes.unused.text#}}', '{{#nodes.tpl_1.text#}}'] }),
    node('end_1', 'end', '输出'),
  ], [edge('start_1', 'tpl_1'), edge('tpl_1', 'agg'), edge('agg', 'end_1')]),
})
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.output, 'X:A')
const firstAgg = res.payload.value.steps.find((step) => step.nodeType === 'variable-aggregator')
assert.equal(firstAgg.output, 'X:A')
assert.equal(firstAgg.fields.output, 'X:A')

// 2. Branch convergence: both branches point at the aggregator; only the active
//    branch's template is executed and its reference is selected.
function branchWf(name, input) {
  return wf(name, [
    node('start_1', 'start', '开始', { input }),
    node('if_1', 'if-else', '条件', {
      logic: 'and',
      conditions: [{ left: '{{input}}', operator: 'equals', right: 'yes' }],
    }),
    node('tpl_true', 'template-transform', '真分支', { template: 'T:{{input}}' }),
    node('tpl_false', 'template-transform', '假分支', { template: 'F:{{input}}' }),
    agg('agg', {
      variables: ['{{#nodes.tpl_true.text#}}', '{{#nodes.tpl_false.text#}}'],
    }),
    node('end_1', 'end', '输出'),
  ], [
    edge('start_1', 'if_1'),
    edge('if_1', 'tpl_true', 'true'),
    edge('if_1', 'tpl_false', 'false'),
    edge('tpl_true', 'agg'),
    edge('tpl_false', 'agg'),
    edge('agg', 'end_1'),
  ])
}
res = await call('run', { workflow: branchWf('agg-branch-yes', 'yes') })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.output, 'T:yes')
assert.equal(res.payload.value.steps.some((step) => step.title === '假分支'), false)
res = await call('run', { workflow: branchWf('agg-branch-no', 'no') })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.output, 'F:no')
assert.equal(res.payload.value.steps.some((step) => step.title === '真分支'), false)

// 3. A reference to an executed node with an empty value is still a hit, like
//    the reference implementation's "variable exists" check.
res = await call('run', {
  workflow: wf('agg-empty-hit', [
    node('start_1', 'start', '开始', { input: 'B' }),
    node('tpl_empty', 'template-transform', '空模板', { template: '' }),
    agg('agg', { variables: ['{{#nodes.tpl_empty.text#}}', '{{input}}'] }),
    node('end_1', 'end', '输出'),
  ], [edge('start_1', 'tpl_empty'), edge('tpl_empty', 'agg'), edge('agg', 'end_1')]),
})
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.output, '')
assert.equal(res.payload.value.steps[2].fields.output, '')

// 4. When no candidate exists the node still succeeds with empty outputs, so a
//    missing aggregator output field fails only where it is actually referenced.
res = await call('run', {
  workflow: wf('agg-all-miss', [
    node('start_1', 'start', '开始', { input: 'A' }),
    agg('agg', { variables: ['{{#nodes.missing.text#}}'] }),
    node('end_1', 'end', '输出'),
  ], [edge('start_1', 'agg'), edge('agg', 'end_1')]),
})
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.output, '')
assert.equal(res.payload.value.steps[1].fields, undefined)

// 5. Workflow variables assigned by a variable-assigner are candidates too.
res = await call('run', {
  workflow: wf('agg-vars', [
    node('start_1', 'start', '开始', { input: 'go' }),
    node('assign_1', 'variable-assigner', '变量', { assignments: [{ name: 'x', value: 'var-value' }] }),
    agg('agg', { variables: ['{{#vars.missing#}}', '{{#vars.x#}}'] }),
    node('end_1', 'end', '输出'),
  ], [edge('start_1', 'assign_1'), edge('assign_1', 'agg'), edge('agg', 'end_1')]),
})
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.output, 'var-value')
assert.equal(res.payload.value.steps[2].fields.output, 'var-value')

// 6. Grouped mode selects per group and exposes `<group>.output` fields; the
//    primary output is the first group that matched.
const groupedWf = wf('agg-grouped', [
  node('start_1', 'start', '开始', { input: 'hello' }),
  node('tpl_a', 'template-transform', 'A', { template: 'A:{{input}}' }),
  node('tpl_b', 'template-transform', 'B', { template: 'B:{{input}}' }),
  agg('agg', {
    advancedSettings: {
      groupEnabled: true,
      groups: [
        { groupId: 'g1', groupName: 'Group1', outputType: 'string', variables: ['{{#nodes.tpl_a.text#}}'] },
        { groupId: 'g2', groupName: 'Group2', outputType: 'string', variables: ['{{#nodes.tpl_b.text#}}'] },
      ],
    },
  }),
  node('tpl_out', 'template-transform', '汇总', {
    template: 'G1={{#nodes.agg.Group1.output#}} G2={{#nodes.agg.Group2.output#}} 主={{input}}',
  }),
  node('end_1', 'end', '输出'),
], [
  edge('start_1', 'tpl_a'),
  edge('tpl_a', 'tpl_b'),
  edge('tpl_b', 'agg'),
  edge('agg', 'tpl_out'),
  edge('tpl_out', 'end_1'),
])
res = await call('run', { workflow: groupedWf })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.output, 'G1=A:hello G2=B:A:hello 主=A:hello')
const groupedAgg = res.payload.value.steps.find((step) => step.nodeType === 'variable-aggregator')
assert.equal(groupedAgg.output, 'A:hello')
assert.equal(groupedAgg.fields['Group1.output'], 'A:hello')
assert.equal(groupedAgg.fields['Group2.output'], 'B:A:hello')
assert.equal(groupedAgg.fields.output, undefined)

// 7. Grouped mode tolerates a missing group: the other group still produces its
//    output and the primary output falls through to the first matched group.
res = await call('run', {
  workflow: wf('agg-group-miss', [
    node('start_1', 'start', '开始', { input: 'hello' }),
    node('tpl_a', 'template-transform', 'A', { template: 'A:{{input}}' }),
    node('tpl_b', 'template-transform', 'B', { template: 'B:{{input}}' }),
    agg('agg', {
      advancedSettings: {
        groupEnabled: true,
        groups: [
          { groupId: 'g1', groupName: 'Group1', outputType: 'string', variables: ['{{#nodes.missing.text#}}'] },
          { groupId: 'g2', groupName: 'Group2', outputType: 'string', variables: ['{{#nodes.tpl_b.text#}}'] },
        ],
      },
    }),
    node('end_1', 'end', '输出'),
  ], [
    edge('start_1', 'tpl_a'),
    edge('tpl_a', 'tpl_b'),
    edge('tpl_b', 'agg'),
    edge('agg', 'end_1'),
  ]),
})
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.output, 'B:A:hello')
const groupMissAgg = res.payload.value.steps.find((step) => step.nodeType === 'variable-aggregator')
assert.equal(groupMissAgg.fields['Group1.output'], undefined)
assert.equal(groupMissAgg.fields['Group2.output'], 'B:A:hello')

// 8. All groups missing is still a successful node with empty outputs.
res = await call('run', {
  workflow: wf('agg-groups-all-miss', [
    node('start_1', 'start', '开始', { input: 'hello' }),
    agg('agg', {
      advancedSettings: {
        groupEnabled: true,
        groups: [
          { groupId: 'g1', groupName: 'Group1', outputType: 'string', variables: ['{{#nodes.missing_a.text#}}'] },
          { groupId: 'g2', groupName: 'Group2', outputType: 'string', variables: ['{{#nodes.missing_b.text#}}'] },
        ],
      },
    }),
    node('end_1', 'end', '输出'),
  ], [edge('start_1', 'agg'), edge('agg', 'end_1')]),
})
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.output, '')

// 9. save/load preserves the candidate list, groups and output type.
res = await call('save', { workflow: groupedWf })
assert.equal(res.status, 200, JSON.stringify(res.payload))
res = await call('bootstrap')
assert.equal(res.status, 200, JSON.stringify(res.payload))
const saved = res.payload.value.workflow.workflow.graph.nodes.find((item) => item.type === 'variable-aggregator').data
assert.equal(saved.outputType, 'string')
assert.deepEqual(saved.advancedSettings, {
  groupEnabled: true,
  groups: [
    { groupId: 'g1', groupName: 'Group1', outputType: 'string', variables: ['{{#nodes.tpl_a.text#}}'] },
    { groupId: 'g2', groupName: 'Group2', outputType: 'string', variables: ['{{#nodes.tpl_b.text#}}'] },
  ],
})

// 10. Validation rejects empty/composite candidates, too many candidates and
//     malformed groups; a disabled group block does not block an ungrouped save.
const invalidCases = [
  ['empty', { outputType: 'string', variables: [] }, /至少需要一个变量/],
  ['blank', { outputType: 'string', variables: ['  '] }, /存在空变量/],
  ['composite', { outputType: 'string', variables: ['prefix {{input}}'] }, /必须是单个引用/],
  ['too-many', { outputType: 'string', variables: Array.from({ length: 51 }, () => '{{input}}') }, /变量过多/],
  ['groups-empty', {
    outputType: 'string',
    variables: ['{{input}}'],
    advancedSettings: { groupEnabled: true, groups: [] },
  }, /至少需要一个分组/],
  ['group-name', {
    outputType: 'string',
    variables: ['{{input}}'],
    advancedSettings: {
      groupEnabled: true,
      groups: [{ groupId: 'g1', groupName: 'bad name', outputType: 'string', variables: ['{{input}}'] }],
    },
  }, /分组名不合法/],
  ['group-duplicate', {
    outputType: 'string',
    variables: ['{{input}}'],
    advancedSettings: {
      groupEnabled: true,
      groups: [
        { groupId: 'g1', groupName: 'Group1', outputType: 'string', variables: ['{{input}}'] },
        { groupId: 'g2', groupName: 'Group1', outputType: 'string', variables: ['{{input}}'] },
      ],
    },
  }, /分组名重复/],
  ['group-empty-vars', {
    outputType: 'string',
    variables: ['{{input}}'],
    advancedSettings: {
      groupEnabled: true,
      groups: [{ groupId: 'g1', groupName: 'Group1', outputType: 'string', variables: [] }],
    },
  }, /至少需要一个变量/],
]
for (const [label, extra, pattern] of invalidCases) {
  res = await call('save', {
    workflow: wf(`agg-invalid-${label}`, [
      node('s', 'start', '开始', { input: 'x' }),
      agg('agg', extra),
      node('e', 'end', '输出'),
    ], [edge('s', 'agg'), edge('agg', 'e')]),
  })
  assert.equal(res.status, 400, `${label}: ${JSON.stringify(res.payload)}`)
  assert.equal(res.payload.error.code, 'INVALID_WORKFLOW', label)
  assert.match(res.payload.error.message, pattern, label)
}
const disabledGroupWf = wf('agg-disabled-bad-group', [
  node('s', 'start', '开始', { input: 'x' }),
  agg('agg', {
    outputType: 'string',
    variables: ['{{input}}'],
    advancedSettings: {
      groupEnabled: false,
      groups: [{ groupId: 'g1', groupName: 'bad name', outputType: 'string', variables: ['{{input}}'] }],
    },
  }),
  node('e', 'end', '输出'),
], [edge('s', 'agg'), edge('agg', 'e')])
res = await call('save', { workflow: disabledGroupWf })
assert.equal(res.status, 200, JSON.stringify(res.payload))
res = await call('bootstrap')
assert.deepEqual(
  res.payload.value.workflow.workflow.graph.nodes.find((item) => item.type === 'variable-aggregator').data.advancedSettings,
  { groupEnabled: false, groups: [] },
)

for (const dispose of disposers) dispose()
assert.equal(route, null)
await rm(dataDir, { recursive: true, force: true })
console.log('[variable-aggregator-smoke] OK: first-hit selection, branch convergence, empty/all-miss semantics, grouped outputs, validation and persistence verified')
