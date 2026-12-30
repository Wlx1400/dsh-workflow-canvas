// List operator smoke test: string/number/boolean/file filters, operation order,
// extract/order/limit semantics, templates, errors, normalization and persistence.
import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Readable } from 'node:stream'
import { fileURLToPath, pathToFileURL } from 'node:url'

const pluginPath = fileURLToPath(new URL('../lib/index.js', import.meta.url))
const { apply } = await import(pathToFileURL(pluginPath).href)

const dataDir = await mkdtemp(join(tmpdir(), 'workflow-canvas-list-'))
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
function edge(source, target) {
  return { id: `e-${source}-${target}`, source, target, sourceHandle: 'out', targetHandle: 'in' }
}
function listWf(name, input, extra = {}) {
  return wf(name, [
    node('start_1', 'start', '开始', { input }),
    node('list_1', 'list-operator', '列表操作', {
      listSource: '{{input}}',
      listItemType: 'string',
      ...extra,
    }),
    node('end_1', 'end', '输出'),
  ], [edge('start_1', 'list_1'), edge('list_1', 'end_1')])
}
async function runList(name, input, extra = {}) {
  return call('run', { workflow: listWf(name, input, extra) })
}
function condition(operator, value, key = '') {
  return { key, operator, value }
}
function filter(enabled, conditions) {
  return { enabled, conditions }
}
function parsed(res) {
  assert.equal(res.status, 200, JSON.stringify(res.payload))
  return JSON.parse(res.payload.value.output)
}
function listStep(res) {
  return res.payload.value.steps.find((item) => item.nodeType === 'list-operator')
}

// 1. String filtering and the full operator set (including Dify's substring
//    semantics for `in`/`not in`).
let res = await runList('list-str-contains', JSON.stringify(['apple', 'banana', 'apricot']), {
  listFilter: filter(true, [condition('contains', 'ap')]),
})
assert.deepEqual(parsed(res), ['apple', 'apricot'])
assert.equal(res.payload.value.output, '["apple","apricot"]')
assert.equal(listStep(res).fields.result, '["apple","apricot"]')
assert.equal(listStep(res).fields.first_record, 'apple')
assert.equal(listStep(res).fields.last_record, 'apricot')
assert.equal(listStep(res).fields.count, '2')

const stringCases = [
  ['not contains', 'ap', ['banana']],
  ['start with', 'ap', ['apple', 'apricot']],
  ['end with', 'le', ['apple']],
  ['is', 'apple', ['apple']],
  ['is not', 'apple', ['banana', 'apricot']],
]
for (const [operator, value, expected] of stringCases) {
  res = await runList(`list-str-${operator.replace(/\s+/g, '-')}`, JSON.stringify(['apple', 'banana', 'apricot']), {
    listFilter: filter(true, [condition(operator, value)]),
  })
  assert.deepEqual(parsed(res), expected, operator)
}
res = await runList('list-str-empty', JSON.stringify(['apple', '', 'banana']), {
  listFilter: filter(true, [condition('empty', '')]),
})
assert.deepEqual(parsed(res), [''])
res = await runList('list-str-not-empty', JSON.stringify(['apple', '', 'banana']), {
  listFilter: filter(true, [condition('not empty', '')]),
})
assert.deepEqual(parsed(res), ['apple', 'banana'])
const inInput = ['a', 'ap', 'app', 'banana']
res = await runList('list-str-in', JSON.stringify(inInput), {
  listFilter: filter(true, [condition('in', 'ap')]),
})
assert.deepEqual(parsed(res), ['a', 'ap'])
res = await runList('list-str-not-in', JSON.stringify(inInput), {
  listFilter: filter(true, [condition('not in', 'ap')]),
})
assert.deepEqual(parsed(res), ['app', 'banana'])

// 2. Number filters use float semantics and accept template values.
for (const [operator, value, expected] of [
  ['>', '3', [4, 5]],
  ['=', '1', [1, 1]],
  ['≠', '1', [3, 4, 5]],
  ['<', '3', [1, 1]],
  ['≤', '3', [3, 1, 1]],
  ['≥', '4', [4, 5]],
]) {
  res = await runList(`list-num-${operator}`, '[3,1,4,1,5]', {
    listItemType: 'number',
    listFilter: filter(true, [condition(operator, value)]),
  })
  assert.deepEqual(parsed(res), expected, operator)
}
// 3. Boolean filtering accepts true/false only.
res = await runList('list-bool-is', '[true,false,true]', {
  listItemType: 'boolean',
  listFilter: filter(true, [condition('is', 'true')]),
})
assert.deepEqual(parsed(res), [true, true])
res = await runList('list-bool-not', '[true,false,true]', {
  listItemType: 'boolean',
  listFilter: filter(true, [condition('is not', 'false')]),
})
assert.deepEqual(parsed(res), [true, true])
assert.equal(listStep(res).fields.first_record, 'true')

// 4. Multiple conditions are applied sequentially (AND); enabled with no
//    condition yields an empty array.
res = await runList('list-multi-cond', JSON.stringify(['apple', 'apricot', 'banana', 'avocado']), {
  listFilter: filter(true, [condition('start with', 'a'), condition('not contains', 'p')]),
})
assert.deepEqual(parsed(res), ['avocado'])
res = await runList('list-no-cond', JSON.stringify(['a', 'b']), {
  listFilter: filter(true, []),
})
assert.deepEqual(parsed(res), [])
assert.equal(listStep(res).fields.count, '0')

// 5. Operation order is filter -> extract -> order -> limit.
res = await runList('list-order-ops', '[5,3,9,1,7]', {
  listItemType: 'number',
  listFilter: filter(true, [condition('>', '2')]),
  listExtract: { enabled: true, serial: '2' },
  listOrder: { enabled: true, key: '', direction: 'desc' },
  listLimit: { enabled: true, size: 2 },
})
assert.deepEqual(parsed(res), [3])

// 6. Sorting is stable and type-aware; strings compare by Unicode code point.
res = await runList('list-sort-str-asc', JSON.stringify(['b', 'A', 'a']), {
  listOrder: { enabled: true, key: '', direction: 'asc' },
})
assert.deepEqual(parsed(res), ['A', 'a', 'b'])
res = await runList('list-sort-str-desc', JSON.stringify(['b', 'A', 'a']), {
  listOrder: { enabled: true, key: '', direction: 'desc' },
})
assert.deepEqual(parsed(res), ['b', 'a', 'A'])
res = await runList('list-sort-num', '[3,1,2]', {
  listItemType: 'number',
  listOrder: { enabled: true, key: '', direction: 'asc' },
})
assert.deepEqual(parsed(res), [1, 2, 3])
res = await runList('list-sort-bool', '[true,false,true]', {
  listItemType: 'boolean',
  listOrder: { enabled: true, key: '', direction: 'asc' },
})
assert.deepEqual(parsed(res), [false, true, true])

// 7. Extract is 1-based, supports a template index, and reports focused errors.
for (const [serial, expected] of [['1', ['a']], ['3', ['c']]]) {
  res = await runList(`list-extract-${serial}`, JSON.stringify(['a', 'b', 'c']), {
    listExtract: { enabled: true, serial },
  })
  assert.deepEqual(parsed(res), expected, serial)
}
for (const [label, serial] of [['zero', '0'], ['negative', '-1'], ['text', 'abc'], ['too-far', '4']]) {
  res = await runList(`list-extract-${label}`, JSON.stringify(['a', 'b', 'c']), {
    listExtract: { enabled: true, serial },
  })
  assert.equal(res.status, 400, `${label}: ${JSON.stringify(res.payload)}`)
  assert.equal(res.payload.error.code, 'LIST_INVALID_INDEX', label)
}
res = await runList('list-extract-empty', '[]', {
  listExtract: { enabled: true, serial: '4' },
})
assert.deepEqual(parsed(res), [])
assert.equal(listStep(res).fields.first_record, '')
assert.equal(listStep(res).fields.last_record, '')
assert.equal(listStep(res).fields.count, '0')
res = await runList('list-filter-empty-extract', '[1,2]', {
  listItemType: 'number',
  listFilter: filter(true, [condition('>', '5')]),
  listExtract: { enabled: true, serial: '1' },
})
assert.equal(res.status, 400, JSON.stringify(res.payload))
assert.equal(res.payload.error.code, 'LIST_INVALID_INDEX')

// 8. Limit boundaries: 0 empties, a negative value or disabled switch means no limit.
res = await runList('list-limit-zero', '[1,2,3]', { listItemType: 'number', listLimit: { enabled: true, size: 0 } })
assert.deepEqual(parsed(res), [])
res = await runList('list-limit-two', '[1,2,3]', { listItemType: 'number', listLimit: { enabled: true, size: 2 } })
assert.deepEqual(parsed(res), [1, 2])
res = await runList('list-limit-large', '[1,2,3]', { listItemType: 'number', listLimit: { enabled: true, size: 10 } })
assert.deepEqual(parsed(res), [1, 2, 3])
res = await runList('list-limit-disabled', '[1,2,3]', { listItemType: 'number', listLimit: { enabled: false, size: 0 } })
assert.deepEqual(parsed(res), [1, 2, 3])
res = await runList('list-limit-negative', '[1,2,3]', { listItemType: 'number', listLimit: { enabled: true, size: -1 } })
assert.deepEqual(parsed(res), [1, 2, 3])

// 9. Filters, extract and order can reference workflow variables.
const templateWf = wf('list-template-vars', [
  node('start_1', 'start', '开始', { input: '[1,2,3,4]' }),
  node('assign_1', 'variable-assigner', '变量', {
    assignments: [{ name: 'threshold', value: '2' }, { name: 'idx', value: '2' }],
  }),
  node('list_1', 'list-operator', '列表操作', {
    listSource: '{{input}}',
    listItemType: 'number',
    listFilter: filter(true, [condition('>', '{{#vars.threshold#}}')]),
    listExtract: { enabled: true, serial: '{{#vars.idx#}}' },
  }),
  node('end_1', 'end', '输出'),
], [edge('start_1', 'assign_1'), edge('assign_1', 'list_1'), edge('list_1', 'end_1')])
res = await call('run', { workflow: templateWf })
assert.deepEqual(parsed(res), [4])

// 10. File arrays use the simplified file-object shape (with Dify-style aliases).
const files = [
  { name: 'a.pdf', type: 'document', size: 100, extension: '.pdf', mime_type: 'application/pdf', url: 'https://x/a', related_id: 'r1', transfer_method: 'local_file' },
  { name: 'b.png', type: 'image', size: 5, extension: '.png', mime_type: 'image/png', url: 'https://x/b', transfer_method: 'remote_url' },
  { name: 'c.pdf', type: 'document', size: 50, extension: '.pdf', mime_type: 'application/pdf', url: 'https://x/c', transfer_method: 'local_file' },
  { filename: 'd.pdf', type: 'document', size: 70, extension: '.pdf', mimeType: 'application/pdf', remote_url: 'https://x/d', relatedId: 'r4', transferMethod: 'remote_url' },
]
const filesInput = JSON.stringify(files)
res = await runList('list-file-name', filesInput, {
  listItemType: 'file',
  listFilter: filter(true, [condition('end with', '.pdf', 'name')]),
})
assert.equal(parsed(res).length, 3)
res = await runList('list-file-size', filesInput, {
  listItemType: 'file',
  listFilter: filter(true, [condition('>', '50', 'size')]),
})
assert.deepEqual(parsed(res).map((item) => item.name ?? item.filename), ['a.pdf', 'd.pdf'])
res = await runList('list-file-type-in', filesInput, {
  listItemType: 'file',
  listFilter: filter(true, [condition('in', '["image"]', 'type')]),
})
assert.deepEqual(parsed(res).map((item) => item.name), ['b.png'])
res = await runList('list-file-type-csv', filesInput, {
  listItemType: 'file',
  listFilter: filter(true, [condition('in', 'image,document', 'type')]),
})
assert.equal(parsed(res).length, 4)
res = await runList('list-file-transfer', filesInput, {
  listItemType: 'file',
  listFilter: filter(true, [condition('not in', '["remote_url"]', 'transfer_method')]),
})
assert.deepEqual(parsed(res).map((item) => item.name), ['a.pdf', 'c.pdf'])
res = await runList('list-file-mime', filesInput, {
  listItemType: 'file',
  listFilter: filter(true, [condition('contains', 'pdf', 'mime_type')]),
})
assert.equal(parsed(res).length, 3)
res = await runList('list-file-sort-size', filesInput, {
  listItemType: 'file',
  listOrder: { enabled: true, key: 'size', direction: 'desc' },
})
assert.deepEqual(parsed(res).map((item) => item.name ?? item.filename), ['a.pdf', 'd.pdf', 'c.pdf', 'b.png'])
const fileStep = listStep(res)
assert.equal(JSON.parse(fileStep.fields.first_record).name, 'a.pdf')
res = await runList('list-file-sort-name', filesInput, {
  listItemType: 'file',
  listOrder: { enabled: true, key: 'name', direction: 'asc' },
})
assert.deepEqual(parsed(res).map((item) => item.name ?? item.filename), ['a.pdf', 'b.png', 'c.pdf', 'd.pdf'])
for (const [label, extra, code] of [
  ['file-key', { listFilter: filter(true, [condition('contains', 'x', 'unknown')]) }, 'LIST_INVALID_KEY'],
  ['file-condition', { listFilter: filter(true, [condition('contains', 'image', 'type')]) }, 'LIST_INVALID_CONDITION'],
  ['file-order-key', { listOrder: { enabled: true, key: 'unknown', direction: 'asc' } }, 'LIST_INVALID_KEY'],
]) {
  res = await runList(`list-${label}`, filesInput, { listItemType: 'file', ...extra })
  assert.equal(res.status, 400, `${label}: ${JSON.stringify(res.payload)}`)
  assert.equal(res.payload.error.code, code, label)
}

// 11. Source/type/operator/input errors surface as focused 400 codes.
for (const [label, input, extra, code] of [
  ['empty', '', {}, 'LIST_SOURCE_EMPTY'],
  ['bad-json', 'not json', {}, 'LIST_SOURCE_INVALID_JSON'],
  ['object', '{"a":1}', {}, 'LIST_SOURCE_NOT_ARRAY'],
  ['mismatch', '["a",1]', { listItemType: 'number' }, 'LIST_SOURCE_TYPE_MISMATCH'],
  ['string-gt', '["a"]', { listFilter: filter(true, [condition('>', '1')]) }, 'LIST_INVALID_CONDITION'],
  ['number-bad-value', '[1]', { listItemType: 'number', listFilter: filter(true, [condition('=', 'abc')]) }, 'LIST_INVALID_FILTER_VALUE'],
  ['boolean-bad-value', '[true]', { listItemType: 'boolean', listFilter: filter(true, [condition('is', 'maybe')]) }, 'LIST_INVALID_FILTER_VALUE'],
  ['file-bad-value', filesInput, { listItemType: 'file', listFilter: filter(true, [condition('in', '[not-json', 'type')]) }, 'LIST_INVALID_FILTER_VALUE'],
]) {
  res = await runList(`list-error-${label}`, input, extra)
  assert.equal(res.status, 400, `${label}: ${JSON.stringify(res.payload)}`)
  assert.equal(res.payload.error.code, code, label)
}
res = await call('run', { workflow: wf('list-missing-ref', [
  node('start_1', 'start', '开始', { input: '["a"]' }),
  node('list_1', 'list-operator', '列表操作', { listSource: '{{#nodes.nope.text#}}' }),
  node('end_1', 'end', '输出'),
], [edge('start_1', 'list_1'), edge('list_1', 'end_1')]) })
assert.equal(res.status, 400, JSON.stringify(res.payload))
assert.equal(res.payload.error.code, 'VARIABLE_NOT_FOUND')

// 12. Normalization defaults and save/load round-trips.
res = await call('save', {
  workflow: wf('list-defaults', [
    node('start_1', 'start', '开始', { input: '["a"]' }),
    node('list_1', 'list-operator', '列表操作'),
    node('end_1', 'end', '输出'),
  ], [edge('start_1', 'list_1'), edge('list_1', 'end_1')]),
})
assert.equal(res.status, 200, JSON.stringify(res.payload))
res = await call('bootstrap')
let saved = res.payload.value.workflow.workflow.graph.nodes.find((item) => item.type === 'list-operator').data
assert.equal(saved.listSource, '{{input}}')
assert.equal(saved.listItemType, 'string')
assert.deepEqual(saved.listFilter, { enabled: false, conditions: [] })
assert.deepEqual(saved.listExtract, { enabled: false, serial: '1' })
assert.deepEqual(saved.listOrder, { enabled: false, key: '', direction: 'asc' })
assert.deepEqual(saved.listLimit, { enabled: false, size: 10 })

const configuredWf = listWf('list-configured', '[5,3,9,1,7]', {
  listSource: '{{input}}',
  listItemType: 'number',
  listFilter: filter(true, [condition('>', '2')]),
  listExtract: { enabled: true, serial: '2' },
  listOrder: { enabled: true, key: '', direction: 'desc' },
  listLimit: { enabled: true, size: 2 },
})
res = await call('save', { workflow: configuredWf })
assert.equal(res.status, 200, JSON.stringify(res.payload))
res = await call('bootstrap')
saved = res.payload.value.workflow.workflow.graph.nodes.find((item) => item.type === 'list-operator').data
assert.equal(saved.listItemType, 'number')
assert.deepEqual(saved.listFilter, { enabled: true, conditions: [{ key: '', operator: '>', value: '2' }] })
assert.deepEqual(saved.listExtract, { enabled: true, serial: '2' })
assert.deepEqual(saved.listOrder, { enabled: true, key: '', direction: 'desc' })
assert.deepEqual(saved.listLimit, { enabled: true, size: 2 })

// Unknown operators are rejected at save time; unsupported item types fall
// back to string and source-empty falls back to {{input}}.
res = await call('save', {
  workflow: listWf('list-bad-op', '["a"]', { listFilter: filter(true, [condition('like', 'a')]) }),
})
assert.equal(res.status, 400, JSON.stringify(res.payload))
assert.equal(res.payload.error.code, 'INVALID_WORKFLOW')
res = await call('save', {
  workflow: listWf('list-fallback', '["a"]', { listItemType: 'object', listSource: '' }),
})
assert.equal(res.status, 200, JSON.stringify(res.payload))
res = await call('bootstrap')
saved = res.payload.value.workflow.workflow.graph.nodes.find((item) => item.type === 'list-operator').data
assert.equal(saved.listItemType, 'string')
assert.equal(saved.listSource, '{{input}}')

for (const dispose of disposers) dispose()
assert.equal(route, null)
await rm(dataDir, { recursive: true, force: true })
console.log('[list-operator-smoke] OK: typed filters, operation order, extract/order/limit, templates, file arrays, errors, defaults and persistence verified')
