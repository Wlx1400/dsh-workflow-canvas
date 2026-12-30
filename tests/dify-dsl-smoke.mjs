// Smoke test for the Dify DSL subset adapter (src/shared/dify-dsl.ts).
// Bundles the TypeScript module with esbuild (repo devDependency), then drives
// import/export/roundtrip with handwritten Dify DSL fixtures.
// Run: node tests/dify-dsl-smoke.mjs   (from the repo root)
import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { build } from 'esbuild'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const tmpDir = await mkdtemp(join(tmpdir(), 'dify-dsl-smoke-'))
const bundlePath = join(tmpDir, 'dify-dsl.test.mjs')

await build({
  entryPoints: [join(ROOT, 'src', 'shared', 'dify-dsl.ts')],
  bundle: true,
  format: 'esm',
  platform: 'node',
  target: ['node20'],
  outfile: bundlePath,
  logLevel: 'silent',
})

const { importDifyDsl, exportDifyDsl, DifyDslError, DIFY_DSL_VERSION } =
  await import(pathToFileURL(bundlePath).href)

function byId(workflow, id) {
  const node = workflow.workflow.graph.nodes.find((n) => n.id === id)
  assert.ok(node, `missing node ${id}`)
  return node
}

function warningIncluded(warnings, pattern) {
  return warnings.some((w) => pattern.test(w))
}

// ---------------------------------------------------------------------------
// 1. Full fixture: every supported node + one unsupported `tool` node.
// ---------------------------------------------------------------------------
const difyDsl = {
  version: '0.6.0',
  kind: 'app',
  app: { name: 'Demo', mode: 'workflow' },
  workflow: {
    graph: {
      nodes: [
        {
          id: 'start_node', type: 'custom', position: { x: 0, y: 0 },
          data: {
            type: 'start', title: '开始',
            variables: [
              { variable: 'query', label: 'query', type: 'text-input', required: true, default: 'hello dify' },
              { variable: 'extra', label: 'extra', type: 'text-input', required: false, default: 'ignored' },
            ],
          },
        },
        {
          id: 'llm_1', type: 'custom', position: { x: 200, y: 0 },
          data: {
            type: 'llm', title: 'LLM',
            prompt_template: [
              { role: 'system', text: 'You are concise. User: {{#sys.query#}}' },
              { role: 'user', text: 'Answer: {{#sys.query#}} and {{#start_node.query#}}' },
            ],
            model: { provider: 'openai', name: 'gpt-4o', mode: 'chat', completion_params: { temperature: 0.3 } },
            context: { enabled: false, variable_selector: [] },
            vision: { enabled: false },
          },
        },
        {
          id: 'code_1', type: 'custom', position: { x: 400, y: 0 },
          data: {
            type: 'code', title: '代码', code_language: 'python3',
            code: 'def main(inputs):\n    return {"text": inputs["input"].upper()}',
            variables: [{ variable: 'x', value_selector: ['llm_1', 'text'] }],
            outputs: { text: { type: 'string', children: null } },
          },
        },
        {
          id: 'http_1', type: 'custom', position: { x: 600, y: 0 },
          data: {
            type: 'http-request', title: 'HTTP', method: 'post',
            url: 'https://example.com/api',
            headers: 'X-Token: abc\nAccept: text/plain',
            params: 'q:hello',
            body: { type: 'json', data: '{"q": "{{#sys.query#}}"}' },
            authorization: { type: 'api-key', config: { type: 'bearer', api_key: 'secret123' } },
            timeout: { connect: 10, read: 30, write: 30, max_connect_timeout: 10, max_read_timeout: 60, max_write_timeout: 60 },
          },
        },
        {
          id: 'cond_1', type: 'custom', position: { x: 800, y: 0 },
          data: {
            type: 'if-else', title: '条件',
            cases: [
              {
                case_id: 'case-1', logical_operator: 'and',
                conditions: [
                  { id: 'c1', varType: 'string', variable_selector: ['sys', 'query'], comparison_operator: 'contains', value: 'ok' },
                ],
              },
            ],
          },
        },
        {
          id: 'tpl_1', type: 'custom', position: { x: 1000, y: 0 },
          data: { type: 'template-transform', title: '模板', template: 'Result: {{#code_1.text#}} | {{#sys.query#}}', variables: [] },
        },
        {
          id: 'assign_1', type: 'custom', position: { x: 1200, y: 0 },
          data: {
            type: 'variable-assigner', title: '赋值',
            items: [
              { variable_selector: ['sys', 'label'], input_type: 'constant', value: 'fixed', value_type: 'string' },
              { variable_selector: ['sys', 'echo'], input_type: 'variable', value_selector: ['code_1', 'text'], value_type: 'string' },
              { variable_selector: ['conversation', 'x'], input_type: 'constant', value: 'skip-me', value_type: 'string' },
            ],
          },
        },
        { id: 'tool_1', type: 'custom', position: { x: 1400, y: 0 }, data: { type: 'tool', title: '工具' } },
        {
          id: 'end_1', type: 'custom', position: { x: 1600, y: 0 },
          data: {
            type: 'end', title: '结束',
            outputs: [{ variable: 'answer', value_selector: ['llm_1', 'text'], value_type: 'string' }],
          },
        },
      ],
      edges: [
        { id: 'e1', source: 'start_node', target: 'llm_1', sourceHandle: 'source', targetHandle: 'target' },
        { id: 'e2', source: 'llm_1', target: 'code_1' },
        { id: 'e3', source: 'code_1', target: 'http_1' },
        { id: 'e4', source: 'http_1', target: 'cond_1' },
        { id: 'e5', source: 'cond_1', target: 'tpl_1', sourceHandle: 'true' },
        { id: 'e6', source: 'cond_1', target: 'assign_1', sourceHandle: 'false' },
        { id: 'e7', source: 'tpl_1', target: 'end_1' },
        { id: 'e8', source: 'assign_1', target: 'end_1' },
        { id: 'e9', source: 'llm_1', target: 'tool_1' },
        { id: 'e10', source: 'tool_1', target: 'end_1' },
      ],
    },
  },
}

// --- import ---
const imported = importDifyDsl(difyDsl)
const wf = imported.workflow
assert.equal(wf.version, '0.2.0')
assert.equal(wf.kind, 'app')
assert.equal(wf.app.mode, 'workflow')
assert.equal(wf.app.name, 'Demo')
assert.equal(wf.workflow.graph.nodes.length, 8)
assert.equal(wf.workflow.graph.edges.length, 8)

// unsupported tool node skipped + edges removed + recorded
assert.deepEqual(imported.skippedNodes, [{ id: 'tool_1', type: 'tool', reason: '不支持的 Dify 节点类型' }])
assert.ok(warningIncluded(imported.warnings, /tool/), 'warning mentions tool skip')
assert.ok(!wf.workflow.graph.edges.some((e) => e.source === 'tool_1' || e.target === 'tool_1'))

// start: first text variable default kept, multi-variable warning
assert.equal(byId(wf, 'start_node').data.input, 'hello dify')
assert.ok(warningIncluded(imported.warnings, /2 个输入变量/))
assert.deepEqual(byId(wf, 'end_1').data.outputs, [
  { name: 'answer', value: '{{#llm_1.text#}}', type: 'string' },
])

// llm: prompt_template -> ordered promptMessages, sys.query + start var -> {{input}},
// temperature kept, provider/model NOT written, model warning
const llm = byId(wf, 'llm_1').data
assert.deepEqual(llm.promptMessages, [
  { role: 'system', text: 'You are concise. User: {{input}}' },
  { role: 'user', text: 'Answer: {{input}} and {{input}}' },
])
assert.equal(llm.systemPrompt, undefined)
assert.equal(llm.prompt, undefined)
assert.equal(llm.temperature, 0.3)
assert.equal(llm.provider, undefined)
assert.equal(llm.model, undefined)
assert.ok(warningIncluded(imported.warnings, /模型配置.*未导入/))

// code: python3 -> python, variables dropped with warning
assert.equal(byId(wf, 'code_1').data.language, 'python')
assert.equal(byId(wf, 'code_1').data.code, 'def main(inputs):\n    return {"text": inputs["input"].upper()}')
assert.ok(warningIncluded(imported.warnings, /输入变量已丢弃/))

// http-request -> http
const http = byId(wf, 'http_1').data
assert.equal(http.method, 'POST')
assert.equal(http.url, 'https://example.com/api?q=hello')
assert.deepEqual(http.headers, [
  { name: 'X-Token', value: 'abc' },
  { name: 'Accept', value: 'text/plain' },
  { name: 'Authorization', value: 'Bearer secret123' },
])
assert.equal(http.body, '{"q": "{{input}}"}')
// max(connect 10, read 30, write 30, max_* 10/60/60) = 60 -> treated as seconds -> 60000ms
assert.equal(http.timeoutMs, 60_000)
assert.ok(warningIncluded(imported.warnings, /不跟随重定向/))

// if-else single case
const cond = byId(wf, 'cond_1').data
assert.equal(cond.logic, 'and')
assert.deepEqual(cond.conditions, [{ left: '{{input}}', operator: 'contains', right: 'ok' }])

// template-transform
assert.equal(byId(wf, 'tpl_1').data.template, 'Result: {{#code_1.text#}} | {{input}}')

// variable-assigner: sys.* kept, conversation.* skipped with warning
assert.deepEqual(byId(wf, 'assign_1').data.assignments, [
  { name: 'label', value: 'fixed' },
  { name: 'echo', value: '{{#code_1.text#}}' },
])
assert.ok(warningIncluded(imported.warnings, /conversation/))

// edges: handles normalized, ids kept
const edges = wf.workflow.graph.edges
assert.equal(edges.find((e) => e.id === 'e1').sourceHandle, 'out')
assert.equal(edges.find((e) => e.id === 'e1').targetHandle, 'in')
assert.equal(edges.find((e) => e.id === 'e5').sourceHandle, 'true')
assert.equal(edges.find((e) => e.id === 'e6').sourceHandle, 'false')

// --- export ---
const exported = exportDifyDsl(wf)
const dsl = exported.dsl
assert.equal(dsl.version, '0.7.0')
assert.equal(DIFY_DSL_VERSION, '0.7.0')
assert.equal(dsl.kind, 'app')
assert.deepEqual(dsl.app, { name: 'Demo', mode: 'workflow' })
const difyNodes = dsl.workflow.graph.nodes
assert.equal(difyNodes.length, 8)
for (const n of difyNodes) {
  assert.equal(n.type, 'custom', `node ${n.id} must be type custom`)
  assert.ok(n.data && typeof n.data.type === 'string', `node ${n.id} needs data.type`)
}
assert.equal(difyNodes.find((n) => n.id === 'http_1').data.type, 'http-request')
assert.equal(difyNodes.find((n) => n.id === 'start_node').data.type, 'start')

// start export: single text variable with the studio input as default
const exportedStart = difyNodes.find((n) => n.id === 'start_node').data
assert.equal(exportedStart.variables.length, 1)
assert.equal(exportedStart.variables[0].variable, 'input')
assert.equal(exportedStart.variables[0].default, 'hello dify')

// output node export: named outputs become value selectors
const exportedEnd = difyNodes.find((n) => n.id === 'end_1').data
assert.deepEqual(exportedEnd.outputs, [
  { variable: 'answer', value_selector: ['llm_1', 'text'], value_type: 'string' },
])

// llm export: prompt_template roles + placeholder model + temperature
const exportedLlm = difyNodes.find((n) => n.id === 'llm_1').data
assert.deepEqual(exportedLlm.prompt_template, [
  { role: 'system', text: 'You are concise. User: {{#sys.query#}}' },
  { role: 'user', text: 'Answer: {{#sys.query#}} and {{#sys.query#}}' },
])
assert.equal(exportedLlm.model.provider, 'dsh-default')
assert.equal(exportedLlm.model.name, 'dsh-default')
assert.equal(exportedLlm.model.mode, 'chat')
assert.equal(exportedLlm.model.completion_params.temperature, 0.3)
assert.ok(warningIncluded(exported.warnings, /占位/))

// http export: lowercase method, header array, json body, timeout in ms
const exportedHttp = difyNodes.find((n) => n.id === 'http_1').data
assert.equal(exportedHttp.method, 'post')
assert.equal(exportedHttp.url, 'https://example.com/api?q=hello')
assert.deepEqual(exportedHttp.headers, [
  { key: 'X-Token', value: 'abc' },
  { key: 'Accept', value: 'text/plain' },
  { key: 'Authorization', value: 'Bearer secret123' },
])
assert.deepEqual(exportedHttp.body, { type: 'json', data: '{"q": "{{#sys.query#}}"}' })
assert.deepEqual(exportedHttp.timeout, { connect: 60_000, read: 60_000 })

// if-else export: single case with mapped operators
const exportedCond = difyNodes.find((n) => n.id === 'cond_1').data
assert.equal(exportedCond.cases.length, 1)
assert.equal(exportedCond.cases[0].logical_operator, 'and')
assert.deepEqual(exportedCond.cases[0].conditions[0], {
  id: 'cond-1',
  varType: 'string',
  variable_selector: ['sys', 'query'],
  comparison_operator: 'contains',
  value: 'ok',
})

// variable-assigner export: legacy items with sys targets
const exportedAssign = difyNodes.find((n) => n.id === 'assign_1').data
assert.deepEqual(exportedAssign.items, [
  { variable_selector: ['sys', 'label'], input_type: 'constant', value: 'fixed', value_type: 'string' },
  {
    variable_selector: ['sys', 'echo'], input_type: 'variable',
    value: 'code_1.text', value_selector: ['code_1', 'text'], value_type: 'string',
  },
])

// code export: python3
assert.equal(difyNodes.find((n) => n.id === 'code_1').data.code_language, 'python3')

// --- roundtrip: export -> import keeps key fields ---
const roundtripped = importDifyDsl(dsl)
const wf2 = roundtripped.workflow
assert.equal(wf2.workflow.graph.nodes.length, 8)
assert.equal(byId(wf2, 'start_node').data.input, 'hello dify')
assert.deepEqual(byId(wf2, 'llm_1').data.promptMessages, [
  { role: 'system', text: 'You are concise. User: {{input}}' },
  { role: 'user', text: 'Answer: {{input}} and {{input}}' },
])
assert.equal(byId(wf2, 'llm_1').data.temperature, 0.3)
assert.equal(byId(wf2, 'code_1').data.language, 'python')
assert.equal(byId(wf2, 'http_1').data.method, 'POST')
assert.equal(byId(wf2, 'http_1').data.url, 'https://example.com/api?q=hello')
assert.ok(byId(wf2, 'http_1').data.headers.some((h) => h.name === 'Authorization' && h.value === 'Bearer secret123'))
assert.equal(byId(wf2, 'http_1').data.body, '{"q": "{{input}}"}')
assert.equal(byId(wf2, 'http_1').data.timeoutMs, 60_000)
assert.deepEqual(byId(wf2, 'cond_1').data.conditions, [{ left: '{{input}}', operator: 'contains', right: 'ok' }])
assert.equal(byId(wf2, 'tpl_1').data.template, 'Result: {{#code_1.text#}} | {{input}}')
assert.deepEqual(byId(wf2, 'assign_1').data.assignments, [
  { name: 'label', value: 'fixed' },
  { name: 'echo', value: '{{#code_1.text#}}' },
])
// second export of the roundtripped workflow is structurally stable
const exported2 = exportDifyDsl(wf2)
assert.equal(JSON.stringify(exported2.dsl.workflow.graph.nodes), JSON.stringify(difyNodes))

// --- LLM prompt roles, parameters and unsupported Dify fields ---
const llmExtra = importDifyDsl({
  kind: 'app',
  app: { name: 'llm extra' },
  workflow: {
    graph: {
      nodes: [
        { id: 's', type: 'custom', data: { type: 'start', variables: [] } },
        {
          id: 'l', type: 'custom',
          data: {
            type: 'llm', title: 'LLM',
            prompt_template: [
              { role: 'system', text: 'sys' },
              { role: 'user', text: 'hi' },
              { role: 'assistant', text: 'hello' },
              { role: 'user', text: '{{#sys.query#}}' },
              { role: 'user', edition_type: 'jinja2', jinja2_text: '{% for x in y %}{{ x }}{% endfor %}' },
              { role: 'tool', text: 'ignored' },
            ],
            prompt_config: {
              jinja2_variables: [
                { variable: 'y', value_selector: ['sys', 'query'] },
                { variable: 'missing', value_selector: [] },
              ],
            },
            context: { enabled: true, variable_selector: ['sys', 'query'] },
            model: {
              provider: 'openai',
              name: 'gpt-4o',
              mode: 'chat',
              completion_params: {
                temperature: 0.7,
                max_tokens: 256,
                stop: ['END', ''],
                top_p: 0.9,
                frequency_penalty: 0.5,
                presence_penalty: 0.1,
                reasoning_effort: 'high',
                reasoning_format: 'separated',
              },
            },
            structured_output_enabled: true,
            structured_output: {
              schema: {
                type: 'object',
                properties: { answer: { type: 'string' } },
                required: ['answer'],
                additionalProperties: false,
              },
            },
            vision: {
              enabled: true,
              configs: { variable_selector: ['sys', 'files'], detail: 'low' },
            },
          },
        },
        { id: 'e', type: 'custom', data: { type: 'end' } },
      ],
      edges: [
        { id: 'e1', source: 's', target: 'l' },
        { id: 'e2', source: 'l', target: 'e' },
      ],
    },
  },
})
const extra = byId(llmExtra.workflow, 'l').data
assert.deepEqual(extra.promptMessages, [
  { role: 'system', text: 'sys' },
  { role: 'user', text: 'hi' },
  { role: 'assistant', text: 'hello' },
  { role: 'user', text: '{{input}}' },
  { role: 'user', text: '', editionType: 'jinja2', jinja2Text: '{% for x in y %}{{ x }}{% endfor %}' },
])
assert.deepEqual(extra.jinja2Variables, [{ name: 'y', value: '{{input}}' }])
assert.deepEqual(extra.context, { enabled: true, variable: '{{input}}' })
assert.deepEqual(extra.vision, { enabled: true, detail: 'low' })
assert.equal(extra.temperature, 0.7)
assert.equal(extra.maxTokens, 256)
assert.equal(extra.reasoningEffort, 'high')
assert.equal(extra.separateReasoning, true)
assert.equal(extra.structuredOutputEnabled, true)
assert.deepEqual(JSON.parse(extra.structuredOutputSchema), {
  type: 'object',
  properties: { answer: { type: 'string' } },
  required: ['answer'],
  additionalProperties: false,
})
assert.ok(warningIncluded(llmExtra.warnings, /Jinja2 输入变量「missing」缺少 value_selector/))
assert.ok(warningIncluded(llmExtra.warnings, /启用了 context.*没有 \{\{#context#\}\}/))
assert.ok(warningIncluded(llmExtra.warnings, /vision 已保留启用状态与 detail/))
assert.ok(warningIncluded(llmExtra.warnings, /role="tool"/))
assert.ok(warningIncluded(llmExtra.warnings, /top_p/))
assert.ok(warningIncluded(llmExtra.warnings, /stop/))
assert.ok(warningIncluded(llmExtra.warnings, /frequency_penalty/))
assert.ok(warningIncluded(llmExtra.warnings, /presence_penalty/))
assert.ok(warningIncluded(llmExtra.warnings, /模型配置/))

const llmExtraExport = exportDifyDsl(llmExtra.workflow)
const llmExtraNode = llmExtraExport.dsl.workflow.graph.nodes.find((n) => n.id === 'l')
assert.deepEqual(llmExtraNode.data.prompt_template.map((m) => m.role), ['system', 'user', 'assistant', 'user', 'user'])
assert.deepEqual(llmExtraNode.data.prompt_template[4], {
  role: 'user',
  text: '',
  edition_type: 'jinja2',
  jinja2_text: '{% for x in y %}{{ x }}{% endfor %}',
})
assert.deepEqual(llmExtraNode.data.prompt_config, {
  jinja2_variables: [{ variable: 'y', value_selector: ['sys', 'query'] }],
})
assert.deepEqual(llmExtraNode.data.context, { enabled: true, variable_selector: ['sys', 'query'] })
assert.deepEqual(llmExtraNode.data.vision, {
  enabled: true,
  configs: { variable_selector: ['sys', 'files'], detail: 'low' },
})
assert.equal(llmExtraNode.data.model.completion_params.max_tokens, 256)
assert.equal(llmExtraNode.data.model.completion_params.reasoning_effort, 'high')
assert.equal(llmExtraNode.data.model.completion_params.stop, undefined)
assert.equal(llmExtraNode.data.structured_output_enabled, true)
assert.deepEqual(llmExtraNode.data.structured_output.schema, {
  type: 'object',
  properties: { answer: { type: 'string' } },
  required: ['answer'],
  additionalProperties: false,
})

// --- Knowledge context: Dify `context.variable_selector` -> Studio context ---
const contextKnowledge = importDifyDsl({
  kind: 'app',
  app: { name: 'context knowledge' },
  workflow: {
    graph: {
      nodes: [
        { id: 's', type: 'custom', data: { type: 'start', variables: [] } },
        {
          id: 'k', type: 'custom',
          data: {
            type: 'knowledge-retrieval', title: '资料',
            dataset_ids: ['dataset-1'],
            query_variable_selector: ['sys', 'query'],
          },
        },
        {
          id: 'l', type: 'custom',
          data: {
            type: 'llm', title: 'LLM',
            prompt_template: [{ role: 'user', text: '使用资料回答：\n{{#context#}}' }],
            context: { enabled: true, variable_selector: ['k', 'result'] },
            model: { provider: 'openai', name: 'gpt-4o', mode: 'chat' },
          },
        },
        { id: 'e', type: 'custom', data: { type: 'end' } },
      ],
      edges: [
        { id: 'e1', source: 's', target: 'k' },
        { id: 'e2', source: 'k', target: 'l' },
        { id: 'e3', source: 'l', target: 'e' },
      ],
    },
  },
})
const contextKnowledgeLlm = byId(contextKnowledge.workflow, 'l').data
assert.deepEqual(contextKnowledgeLlm.context, { enabled: true, variable: '{{#k.result#}}' })
assert.equal(contextKnowledgeLlm.promptMessages[0].text, '使用资料回答：\n{{#context#}}')
assert.ok(!warningIncluded(contextKnowledge.warnings, /启用了 context/), 'placeholder satisfies the context warning')
const contextKnowledgeExport = exportDifyDsl(contextKnowledge.workflow)
const exportedContextLlm = contextKnowledgeExport.dsl.workflow.graph.nodes.find((n) => n.id === 'l').data
assert.deepEqual(exportedContextLlm.context, { enabled: true, variable_selector: ['k', 'result'] })
assert.equal(exportedContextLlm.prompt_template[0].text, '使用资料回答：\n{{#context#}}')

// ---------------------------------------------------------------------------
// 2. Multi-case if-else: only the first case is kept, warning + edge dropped.
// ---------------------------------------------------------------------------
const multiCase = {
  version: '0.3.0',
  kind: 'app',
  app: { name: 'multi', mode: 'workflow' },
  workflow: {
    graph: {
      nodes: [
        { id: 's', type: 'custom', position: { x: 0, y: 0 }, data: { type: 'start', title: '开始', variables: [] } },
        {
          id: 'c', type: 'custom', position: { x: 100, y: 0 },
          data: {
            type: 'if-else', title: '条件',
            cases: [
              { case_id: 'case-a', logical_operator: 'and', conditions: [{ id: '1', varType: 'string', variable_selector: ['sys', 'query'], comparison_operator: 'empty', value: '' }] },
              { case_id: 'case-b', logical_operator: 'or', conditions: [{ id: '2', varType: 'string', variable_selector: ['sys', 'query'], comparison_operator: 'not empty', value: '' }] },
            ],
          },
        },
        { id: 't', type: 'custom', position: { x: 200, y: 0 }, data: { type: 'template-transform', title: '真', template: 'TRUE' } },
        { id: 'f', type: 'custom', position: { x: 200, y: 100 }, data: { type: 'template-transform', title: '假', template: 'FALSE' } },
        { id: 'e', type: 'custom', position: { x: 300, y: 0 }, data: { type: 'end', title: '结束' } },
      ],
      edges: [
        { id: 'me1', source: 's', target: 'c' },
        { id: 'me2', source: 'c', target: 't', sourceHandle: 'case-a' },
        { id: 'me3', source: 'c', target: 'f', sourceHandle: 'case-b' },
        { id: 'me4', source: 't', target: 'e' },
        { id: 'me5', source: 'f', target: 'e' },
      ],
    },
  },
}
const multiImported = importDifyDsl(multiCase)
assert.ok(warningIncluded(multiImported.warnings, /2 个 case/), 'multi-case warning')
assert.equal(byId(multiImported.workflow, 'c').data.conditions.length, 1)
assert.equal(byId(multiImported.workflow, 'c').data.conditions[0].operator, 'isEmpty')
// case-a handle -> true; case-b handle -> false (not lossless, warned)
const multiEdges = multiImported.workflow.workflow.graph.edges
assert.equal(multiEdges.find((e) => e.id === 'me2').sourceHandle, 'true')
assert.equal(multiEdges.find((e) => e.id === 'me3').sourceHandle, 'false')
assert.ok(warningIncluded(multiImported.warnings, /case-b/), 'non-first case handle warning')

// ---------------------------------------------------------------------------
// 3. Legacy shapes: conditions+logical_operator, headers array, string body,
//    numeric timeout, dotted node id sanitization.
// ---------------------------------------------------------------------------
const legacy = {
  kind: 'app',
  app: { name: 'legacy' },
  workflow: {
    graph: {
      nodes: [
        { id: 's', type: 'custom', position: { x: 0, y: 0 }, data: { type: 'start', title: '开始' } },
        {
          id: 'llm.x', type: 'custom', position: { x: 100, y: 0 },
          data: {
            type: 'llm', title: 'LLM',
            prompt_template: { role: 'user', text: 'echo {{#llm.x.text#}}' },
          },
        },
        {
          id: 'h', type: 'custom', position: { x: 200, y: 0 },
          data: {
            type: 'http-request', title: 'HTTP', method: 'get', url: 'https://example.com/',
            headers: [{ key: 'X-A', value: '1' }],
            body: 'plain body',
            timeout: 45,
          },
        },
        {
          id: 'c', type: 'custom', position: { x: 300, y: 0 },
          data: {
            type: 'if-else', title: '条件', logical_operator: 'or',
            conditions: [
              { id: '1', varType: 'string', variable_selector: ['llm.x', 'text'], comparison_operator: 'start with', value: 'ab' },
              { id: '2', varType: 'string', variable_selector: ['sys', 'user_id'], comparison_operator: 'weird-op', value: 'x' },
            ],
          },
        },
        { id: 'e', type: 'custom', position: { x: 400, y: 0 }, data: { type: 'end', title: '结束' } },
      ],
      edges: [
        { id: 'le1', source: 's', target: 'llm.x' },
        { id: 'le2', source: 'llm.x', target: 'h' },
        { id: 'le3', source: 'h', target: 'c' },
        { id: 'le4', source: 'c', target: 'e', sourceHandle: 'true' },
        { id: 'le5', source: 'c', target: 'e', sourceHandle: 'false' },
      ],
    },
  },
}
const legacyImported = importDifyDsl(legacy)
const lw = legacyImported.workflow
// dotted id sanitized; references rewritten
assert.ok(byId(lw, 'llm_x'), 'sanitized id llm_x exists')
assert.deepEqual(byId(lw, 'llm_x').data.promptMessages, [{ role: 'user', text: 'echo {{#llm_x.text#}}' }])
assert.ok(legacyImported.warnings.some((w) => /重写/.test(w)), 'id rewrite warning')
// http: array headers, string body, numeric timeout (45s -> 45000ms)
assert.deepEqual(byId(lw, 'h').data.headers, [{ name: 'X-A', value: '1' }])
assert.equal(byId(lw, 'h').data.body, 'plain body')
assert.equal(byId(lw, 'h').data.timeoutMs, 45_000)
// legacy if-else: or logic, start with -> startsWith, unknown operator -> equals + warning
const lc = byId(lw, 'c').data
assert.equal(lc.logic, 'or')
assert.equal(lc.conditions[0].operator, 'startsWith')
assert.equal(lc.conditions[0].left, '{{#llm_x.text#}}')
assert.equal(lc.conditions[1].operator, 'equals')
assert.equal(lc.conditions[1].left, '{{#vars.user_id#}}')
assert.ok(warningIncluded(legacyImported.warnings, /weird-op/))
// legacy prompt_template as a single object works
assert.deepEqual(byId(lw, 'llm_x').data.promptMessages, [{ role: 'user', text: 'echo {{#llm_x.text#}}' }])

// ---------------------------------------------------------------------------
// 4. Error paths.
// ---------------------------------------------------------------------------
assert.throws(() => importDifyDsl(null), (e) => e instanceof DifyDslError && e.code === 'DIFY_DSL_INVALID')
assert.throws(() => importDifyDsl({}), (e) => e instanceof DifyDslError && e.code === 'DIFY_DSL_NO_GRAPH')
assert.throws(
  () => importDifyDsl({ kind: 'app', app: {}, workflow: { graph: { nodes: [{ id: 't', type: 'custom', data: { type: 'tool' } }], edges: [] } } }),
  (e) => e instanceof DifyDslError && e.code === 'DIFY_DSL_NO_SUPPORTED_NODES',
)
// start node skipped/missing -> DIFY_DSL_NO_START
assert.throws(
  () => importDifyDsl({
    kind: 'app', app: { name: 'x' },
    workflow: {
      graph: {
        nodes: [
          { id: 't', type: 'custom', data: { type: 'tool' } },
          { id: 'e', type: 'custom', data: { type: 'end' } },
        ],
        edges: [{ id: 'x1', source: 't', target: 'e' }],
      },
    },
  }),
  (e) => e instanceof DifyDslError && e.code === 'DIFY_DSL_NO_START',
)
// end node missing -> DIFY_DSL_NO_END
assert.throws(
  () => importDifyDsl({
    kind: 'app', app: { name: 'x' },
    workflow: {
      graph: {
        nodes: [
          { id: 's', type: 'custom', data: { type: 'start', variables: [] } },
          { id: 't', type: 'custom', data: { type: 'tool' } },
        ],
        edges: [{ id: 'x1', source: 's', target: 't' }],
      },
    },
  }),
  (e) => e instanceof DifyDslError && e.code === 'DIFY_DSL_NO_END',
)
// export of an invalid workflow throws DifyDslError
assert.throws(() => exportDifyDsl({ version: '9.9.9', kind: 'app', app: { mode: 'workflow', name: 'x' }, workflow: { graph: { nodes: [], edges: [] } } }),
  (e) => e instanceof DifyDslError)

// ---------------------------------------------------------------------------
// Error handling: retry_config (+ exponential_backoff), error_strategy,
// default_value and fail-branch edges.
// ---------------------------------------------------------------------------
const errorHandlingDifyDsl = {
  kind: 'app',
  app: { name: 'error handling' },
  workflow: {
    graph: {
      nodes: [
        {
          id: 's', type: 'custom', position: { x: 0, y: 0 },
          data: {
            type: 'start', title: '开始',
            variables: [{ variable: 'input', label: 'input', type: 'text-input', required: false, default: 'go' }],
          },
        },
        {
          id: 'l', type: 'custom', position: { x: 0, y: 0 },
          data: {
            type: 'llm', title: 'LLM',
            prompt_template: [{ role: 'user', text: 'hello' }],
            model: { provider: 'openai', name: 'gpt-4o', mode: 'chat', completion_params: { temperature: 0.5 } },
            context: { enabled: false, variable_selector: [] }, vision: { enabled: false },
            error_strategy: 'default-value',
            default_value: [{ key: 'text', type: 'string', value: 'fallback' }],
            retry_config: {
              retry_enabled: true,
              max_retries: 4,
              retry_interval: 200,
              exponential_backoff: { enabled: true, multiplier: 2, max_interval: 1000 },
            },
          },
        },
        { id: 'e', type: 'custom', position: { x: 0, y: 0 }, data: { type: 'end', title: '结束', outputs: [] } },
      ],
      edges: [
        { id: 's-l', source: 's', target: 'l', sourceHandle: 'source', targetHandle: 'target' },
        { id: 'l-e', source: 'l', target: 'e', sourceHandle: 'source', targetHandle: 'target' },
      ],
    },
  },
}
const importedErrorHandling = importDifyDsl(errorHandlingDifyDsl)
const importedErrorLlm = byId(importedErrorHandling.workflow, 'l').data
assert.equal(importedErrorLlm.errorStrategy, 'default-value')
assert.deepEqual(importedErrorLlm.defaultValues, [{ key: 'text', type: 'string', value: 'fallback' }])
assert.deepEqual(importedErrorLlm.retryConfig, {
  enabled: true,
  maxRetries: 4,
  retryIntervalMs: 200,
  exponentialBackoff: { enabled: true, multiplier: 2, maxIntervalMs: 1000 },
})
const errorHandlingExport = exportDifyDsl(importedErrorHandling.workflow).dsl
const exportedErrorLlm = errorHandlingExport.workflow.graph.nodes.find((n) => n.id === 'l')
assert.equal(exportedErrorLlm.data.error_strategy, 'default-value')
assert.deepEqual(exportedErrorLlm.data.default_value, [{ key: 'text', type: 'string', value: 'fallback' }])
assert.deepEqual(exportedErrorLlm.data.retry_config, {
  retry_enabled: true,
  max_retries: 4,
  retry_interval: 200,
  exponential_backoff: { enabled: true, multiplier: 2, max_interval: 1000 },
})

// Fail branch: legacy retry_config.enabled is accepted; the fail-branch edge and
// the error strategy survive import/export, and default_value is dropped.
const failBranchDifyDsl = JSON.parse(JSON.stringify(errorHandlingDifyDsl))
const failBranchLlmData = failBranchDifyDsl.workflow.graph.nodes.find((n) => n.id === 'l').data
failBranchLlmData.error_strategy = 'fail-branch'
delete failBranchLlmData.default_value
failBranchLlmData.retry_config = { enabled: true, max_retries: 1, retry_interval: 100 }
failBranchDifyDsl.workflow.graph.nodes.push({
  id: 'a', type: 'custom', position: { x: 0, y: 0 },
  data: { type: 'answer', title: '异常回答', answer: 'fallback' },
})
failBranchDifyDsl.workflow.graph.edges.push({
  id: 'l-a', source: 'l', target: 'a', sourceHandle: 'fail-branch', targetHandle: 'target',
})
const importedFailBranch = importDifyDsl(failBranchDifyDsl)
const importedFailBranchLlm = byId(importedFailBranch.workflow, 'l').data
assert.equal(importedFailBranchLlm.errorStrategy, 'fail-branch')
assert.equal(importedFailBranchLlm.defaultValues, undefined)
assert.deepEqual(importedFailBranchLlm.retryConfig, { enabled: true, maxRetries: 1, retryIntervalMs: 100 })
assert.ok(importedFailBranch.workflow.workflow.graph.edges.some((e) => e.source === 'l' && e.sourceHandle === 'fail-branch'))
const failBranchExport = exportDifyDsl(importedFailBranch.workflow).dsl
const exportedFailBranchLlm = failBranchExport.workflow.graph.nodes.find((n) => n.id === 'l')
assert.equal(exportedFailBranchLlm.data.error_strategy, 'fail-branch')
assert.equal(exportedFailBranchLlm.data.default_value, undefined)
assert.equal(exportedFailBranchLlm.data.retry_config.retry_enabled, true)
assert.ok(failBranchExport.workflow.graph.edges.some((e) => e.source === 'l' && e.sourceHandle === 'fail-branch'))

// HTTP default-value keys/types map between Dify body/status_code and Studio text/status.
const httpErrorHandlingDifyDsl = {
  kind: 'app',
  app: { name: 'http error handling' },
  workflow: {
    graph: {
      nodes: [
        {
          id: 's', type: 'custom', position: { x: 0, y: 0 },
          data: {
            type: 'start', title: '开始',
            variables: [{ variable: 'input', type: 'text-input', default: 'go' }],
          },
        },
        {
          id: 'h', type: 'custom', position: { x: 0, y: 0 },
          data: {
            type: 'http-request', title: 'HTTP', method: 'get', url: 'https://example.com',
            headers: '', params: '', body: { type: 'none', data: '' },
            authorization: { type: 'no-auth' }, timeout: {},
            error_strategy: 'default-value',
            default_value: [
              { key: 'body', type: 'string', value: 'http fallback' },
              { key: 'status_code', type: 'number', value: 503 },
              { key: 'headers', type: 'object', value: { 'x-fallback': '1' } },
            ],
          },
        },
        { id: 'e', type: 'custom', position: { x: 0, y: 0 }, data: { type: 'end', title: '结束', outputs: [] } },
      ],
      edges: [
        { id: 's-h', source: 's', target: 'h', sourceHandle: 'source', targetHandle: 'target' },
        { id: 'h-e', source: 'h', target: 'e', sourceHandle: 'source', targetHandle: 'target' },
      ],
    },
  },
}
const importedHttpError = importDifyDsl(httpErrorHandlingDifyDsl)
const importedHttpData = byId(importedHttpError.workflow, 'h').data
assert.deepEqual(importedHttpData.defaultValues, [
  { key: 'text', type: 'string', value: 'http fallback' },
  { key: 'status', type: 'number', value: '503' },
  { key: 'headers', type: 'object', value: '{"x-fallback":"1"}' },
])
const httpErrorExport = exportDifyDsl(importedHttpError.workflow).dsl
const exportedHttpData = httpErrorExport.workflow.graph.nodes.find((n) => n.id === 'h').data
assert.equal(exportedHttpData.error_strategy, 'default-value')
assert.deepEqual(exportedHttpData.default_value, [
  { key: 'body', type: 'string', value: 'http fallback' },
  { key: 'status_code', type: 'number', value: 503 },
  { key: 'headers', type: 'object', value: { 'x-fallback': '1' } },
])

// ---------------------------------------------------------------------------
// LLM environment variables (LLM type) and node model_selector.
// ---------------------------------------------------------------------------
const envModelDifyDsl = {
  kind: 'app',
  app: { name: 'env model' },
  workflow: {
    environment_variables: [
      {
        id: 'env-shared',
        name: 'SHARED_MODEL',
        description: 'Shared model',
        value_type: 'llm',
        value: {
          provider: 'p1',
          name: 'm1',
          mode: 'chat',
          completion_params: { temperature: 0.4, max_tokens: 256, reasoning_effort: 'high', top_p: 0.8 },
        },
      },
      { id: 'env-secret', name: 'API_KEY', description: '', value_type: 'secret', value: 'x' },
    ],
    graph: {
      nodes: [
        {
          id: 's', type: 'custom', position: { x: 0, y: 0 },
          data: {
            type: 'start', title: '开始',
            variables: [{ variable: 'input', type: 'text-input', default: 'go' }],
          },
        },
        {
          id: 'l', type: 'custom', position: { x: 0, y: 0 },
          data: {
            type: 'llm', title: 'LLM',
            prompt_template: [{ role: 'user', text: 'hello' }],
            model: { provider: 'openai', name: 'gpt-4o', mode: 'chat', completion_params: { temperature: 0.9 } },
            model_selector: ['env', 'SHARED_MODEL'],
            context: { enabled: false, variable_selector: [] }, vision: { enabled: false },
          },
        },
        { id: 'e', type: 'custom', position: { x: 0, y: 0 }, data: { type: 'end', title: '结束', outputs: [] } },
      ],
      edges: [
        { id: 's-l', source: 's', target: 'l', sourceHandle: 'source', targetHandle: 'target' },
        { id: 'l-e', source: 'l', target: 'e', sourceHandle: 'source', targetHandle: 'target' },
      ],
    },
  },
}
const importedEnvModel = importDifyDsl(envModelDifyDsl)
assert.ok(warningIncluded(importedEnvModel.warnings, /环境变量「API_KEY」类型为 secret/))
assert.ok(warningIncluded(importedEnvModel.warnings, /top_p/))
const importedEnvVars = importedEnvModel.workflow.workflow.environmentVariables
assert.equal(importedEnvVars.length, 1)
assert.deepEqual(importedEnvVars[0], {
  id: 'env-shared',
  name: 'SHARED_MODEL',
  valueType: 'llm',
  description: 'Shared model',
  value: {
    provider: 'p1',
    model: 'm1',
    mode: 'chat',
    completionParams: { temperature: 0.4, maxTokens: 256, reasoningEffort: 'high' },
  },
})
const importedEnvLlm = byId(importedEnvModel.workflow, 'l').data
assert.deepEqual(importedEnvLlm.modelSelector, ['env', 'SHARED_MODEL'])
const exportedEnvModel = exportDifyDsl(importedEnvModel.workflow).dsl
assert.deepEqual(exportedEnvModel.workflow.environment_variables, [
  {
    id: 'env-shared',
    name: 'SHARED_MODEL',
    description: 'Shared model',
    value_type: 'llm',
    value: {
      provider: 'p1',
      name: 'm1',
      mode: 'chat',
      completion_params: { temperature: 0.4, max_tokens: 256, reasoning_effort: 'high' },
    },
  },
])
const exportedEnvLlm = exportedEnvModel.workflow.graph.nodes.find((n) => n.id === 'l')
assert.deepEqual(exportedEnvLlm.data.model_selector, ['env', 'SHARED_MODEL'])

// ---------------------------------------------------------------------------
// Question classifier: classes map to branch handles, with model params.
// ---------------------------------------------------------------------------
const classifierDifyDsl = {
  version: '0.6.0',
  kind: 'app',
  app: { name: 'classifier' },
  workflow: {
    graph: {
      nodes: [
        {
          id: 's', type: 'custom', position: { x: 0, y: 0 },
          data: {
            type: 'start', title: '开始',
            variables: [{ variable: 'query', type: 'text-input', default: '账单什么时候到期？' }],
          },
        },
        {
          id: 'q', type: 'custom', position: { x: 200, y: 0 },
          data: {
            type: 'question-classifier', title: '意图分类',
            query_variable_selector: ['sys', 'query'],
            model: {
              provider: 'openai', name: 'gpt-4o', mode: 'chat',
              completion_params: { temperature: 0.1, max_tokens: 222, reasoning_effort: 'high', top_p: 0.5 },
            },
            classes: [
              { id: 'billing', name: '计费与账单', label: '账务' },
              { id: 'support', name: '技术支持' },
            ],
            instruction: '根据 {{#sys.query#}} 判断，优先 {{#s.query#}}',
            vision: { enabled: false },
          },
        },
        { id: 'e1', type: 'custom', position: { x: 400, y: 0 }, data: { type: 'end', title: '账单输出', outputs: [] } },
        { id: 'e2', type: 'custom', position: { x: 400, y: 120 }, data: { type: 'end', title: '支持输出', outputs: [] } },
      ],
      edges: [
        { id: 's-q', source: 's', target: 'q', sourceHandle: 'source' },
        { id: 'q-e1', source: 'q', target: 'e1', sourceHandle: 'billing' },
        { id: 'q-e2', source: 'q', target: 'e2', sourceHandle: 'support' },
      ],
    },
  },
}
const importedClassifier = importDifyDsl(classifierDifyDsl)
assert.ok(warningIncluded(importedClassifier.warnings, /问题分类器模型配置/))
assert.ok(warningIncluded(importedClassifier.warnings, /top_p/))
const classifierNode = byId(importedClassifier.workflow, 'q').data
assert.deepEqual(classifierNode.classes, [
  { id: 'billing', name: '计费与账单', label: '账务' },
  { id: 'support', name: '技术支持', label: 'CLASS 2' },
])
assert.equal(classifierNode.query, '{{input}}')
assert.equal(classifierNode.instruction, '根据 {{input}} 判断，优先 {{input}}')
assert.equal(classifierNode.provider, undefined)
assert.equal(classifierNode.temperature, 0.1)
assert.equal(classifierNode.maxTokens, 222)
assert.equal(classifierNode.reasoningEffort, 'high')
const classifierEdges = importedClassifier.workflow.workflow.graph.edges
assert.deepEqual(classifierEdges.map((edge) => edge.sourceHandle), ['out', 'billing', 'support'])

const exportedClassifier = exportDifyDsl(importedClassifier.workflow)
const exportedClassifierData = exportedClassifier.dsl.workflow.graph.nodes.find((n) => n.id === 'q').data
assert.equal(exportedClassifierData.type, 'question-classifier')
assert.deepEqual(exportedClassifierData.query_variable_selector, ['sys', 'query'])
assert.deepEqual(exportedClassifierData.classes, [
  { id: 'billing', name: '计费与账单', label: '账务' },
  { id: 'support', name: '技术支持', label: 'CLASS 2' },
])
assert.equal(exportedClassifierData.instruction, '根据 {{#sys.query#}} 判断，优先 {{#sys.query#}}')
assert.equal(exportedClassifierData.model.provider, 'dsh-default')
assert.deepEqual(exportedClassifierData.model.completion_params, {
  temperature: 0.1,
  max_tokens: 222,
  reasoning_effort: 'high',
})
assert.deepEqual(exportedClassifierData.vision, { enabled: false })
assert.deepEqual(exportedClassifier.dsl.workflow.graph.edges.map((edge) => edge.sourceHandle), ['out', 'billing', 'support'])
assert.ok(warningIncluded(exportedClassifier.warnings, /问题分类器「意图分类」的模型为占位/))
const reimportedClassifier = importDifyDsl(exportedClassifier.dsl)
assert.deepEqual(byId(reimportedClassifier.workflow, 'q').data.classes, classifierNode.classes)
assert.deepEqual(
  reimportedClassifier.workflow.workflow.graph.edges.map((edge) => edge.sourceHandle),
  ['out', 'billing', 'support'],
)

// Invalid class ids are rewritten and the matching edge handles are remapped.
const remapDsl = {
  version: '0.6.0',
  kind: 'app',
  app: { name: 'classifier-remap' },
  workflow: {
    graph: {
      nodes: [
        { id: 's', type: 'custom', position: { x: 0, y: 0 }, data: { type: 'start', title: '开始', variables: [{ variable: 'q', type: 'text-input', default: 'x' }] } },
        {
          id: 'q', type: 'custom', position: { x: 200, y: 0 },
          data: {
            type: 'question-classifier', title: '分类',
            query_variable_selector: ['sys', 'query'],
            model: { provider: 'openai', name: 'gpt-4o', mode: 'chat' },
            classes: [
              { id: 'bad id', name: '第一类', label: 'A' },
              { id: 'keep', name: '', label: '' },
            ],
          },
        },
        { id: 'e1', type: 'custom', position: { x: 400, y: 0 }, data: { type: 'end', title: '输出 1', outputs: [] } },
        { id: 'e2', type: 'custom', position: { x: 400, y: 80 }, data: { type: 'end', title: '输出 2', outputs: [] } },
      ],
      edges: [
        { id: 's-q', source: 's', target: 'q' },
        { id: 'q-e1', source: 'q', target: 'e1', sourceHandle: 'bad id' },
        { id: 'q-e2', source: 'q', target: 'e2', sourceHandle: 'keep' },
      ],
    },
  },
}
const remappedClassifier = importDifyDsl(remapDsl)
assert.deepEqual(byId(remappedClassifier.workflow, 'q').data.classes, [
  { id: 'class_1', name: '第一类', label: 'A' },
  { id: 'keep', name: '类别 2', label: 'CLASS 2' },
])
assert.deepEqual(
  remappedClassifier.workflow.workflow.graph.edges.map((edge) => edge.sourceHandle),
  ['out', 'class_1', 'keep'],
)
assert.ok(warningIncluded(remappedClassifier.warnings, /分类 id「bad id」不合法/))
assert.ok(warningIncluded(remappedClassifier.warnings, /缺少描述/))

// ---------------------------------------------------------------------------
// Parameter extractor: query selector, typed parameters, enum options and
// reasoning_mode downgrade.
// ---------------------------------------------------------------------------
const extractorDifyDsl = {
  version: '0.6.0',
  kind: 'app',
  app: { name: 'extractor' },
  workflow: {
    graph: {
      nodes: [
        {
          id: 's', type: 'custom', position: { x: 0, y: 0 },
          data: {
            type: 'start', title: '开始',
            variables: [{ variable: 'query', type: 'text-input', default: '张三 28 岁' }],
          },
        },
        {
          id: 'p', type: 'custom', position: { x: 200, y: 0 },
          data: {
            type: 'parameter-extractor', title: '参数提取',
            query: ['sys', 'query'],
            model: {
              provider: 'openai', name: 'gpt-4o', mode: 'chat',
              completion_params: { temperature: 0.2, max_tokens: 333, reasoning_effort: 'low', top_p: 0.7 },
            },
            parameters: [
              { name: 'name', type: 'string', description: '姓名', required: true },
              { name: 'age', type: 'number', description: '年龄', required: false },
              { name: 'level', type: 'select', description: '等级', required: false, options: ['gold', 'silver'] },
              { name: 'vip', type: 'bool', description: '是否会员', required: false },
              { name: 'tags', type: 'array[string]', description: '标签', required: false },
            ],
            instruction: '提取 {{#sys.query#}} 的姓名',
            reasoning_mode: 'function_call',
            vision: { enabled: false },
          },
        },
        { id: 'e', type: 'custom', position: { x: 400, y: 0 }, data: { type: 'end', title: '输出', outputs: [] } },
      ],
      edges: [
        { id: 's-p', source: 's', target: 'p' },
        { id: 'p-e', source: 'p', target: 'e' },
      ],
    },
  },
}
const importedExtractor = importDifyDsl(extractorDifyDsl)
assert.ok(warningIncluded(importedExtractor.warnings, /参数提取器模型配置/))
assert.ok(warningIncluded(importedExtractor.warnings, /top_p/))
assert.ok(warningIncluded(importedExtractor.warnings, /reasoning_mode=function_call/))
const extractorNode = byId(importedExtractor.workflow, 'p').data
assert.equal(extractorNode.query, '{{input}}')
assert.equal(extractorNode.instruction, '提取 {{input}} 的姓名')
assert.deepEqual(extractorNode.parameters, [
  { name: 'name', type: 'string', description: '姓名', required: true },
  { name: 'age', type: 'number', description: '年龄', required: false },
  { name: 'level', type: 'string', description: '等级', required: false, options: ['gold', 'silver'] },
  { name: 'vip', type: 'boolean', description: '是否会员', required: false },
  { name: 'tags', type: 'array[string]', description: '标签', required: false },
])
assert.equal(extractorNode.provider, undefined)
assert.equal(extractorNode.temperature, 0.2)
assert.equal(extractorNode.maxTokens, 333)
assert.equal(extractorNode.reasoningEffort, 'low')
assert.equal(extractorNode.vision, undefined)

const exportedExtractor = exportDifyDsl(importedExtractor.workflow)
const exportedExtractorData = exportedExtractor.dsl.workflow.graph.nodes.find((n) => n.id === 'p').data
assert.equal(exportedExtractorData.type, 'parameter-extractor')
assert.deepEqual(exportedExtractorData.query, ['sys', 'query'])
assert.equal(exportedExtractorData.instruction, '提取 {{#sys.query#}} 的姓名')
assert.equal(exportedExtractorData.reasoning_mode, 'prompt')
assert.deepEqual(exportedExtractorData.parameters, [
  { name: 'name', type: 'string', description: '姓名', required: true },
  { name: 'age', type: 'number', description: '年龄', required: false },
  { name: 'level', type: 'select', options: ['gold', 'silver'], description: '等级', required: false },
  { name: 'vip', type: 'boolean', description: '是否会员', required: false },
  { name: 'tags', type: 'array[string]', description: '标签', required: false },
])
assert.equal(exportedExtractorData.model.provider, 'dsh-default')
assert.deepEqual(exportedExtractorData.model.completion_params, {
  temperature: 0.2,
  max_tokens: 333,
  reasoning_effort: 'low',
})
assert.deepEqual(exportedExtractorData.vision, { enabled: false })
assert.ok(warningIncluded(exportedExtractor.warnings, /参数提取器「参数提取」的模型为占位/))
const reimportedExtractor = importDifyDsl(exportedExtractor.dsl)
assert.deepEqual(byId(reimportedExtractor.workflow, 'p').data.parameters, extractorNode.parameters)

// ---------------------------------------------------------------------------
// Variable aggregator: selector candidates, grouped outputs and groupId.
// ---------------------------------------------------------------------------
const aggregatorDifyDsl = {
  version: '0.6.0',
  kind: 'app',
  app: { name: 'aggregator' },
  workflow: {
    graph: {
      nodes: [
        { id: 's', type: 'custom', position: { x: 0, y: 0 }, data: { type: 'start', title: '开始', variables: [{ variable: 'query', type: 'text-input', default: 'hello' }] } },
        { id: 'tpl_a', type: 'custom', position: { x: 200, y: 0 }, data: { type: 'template-transform', title: 'A', template: 'A:{{#sys.query#}}', variables: [] } },
        { id: 'tpl_b', type: 'custom', position: { x: 400, y: 0 }, data: { type: 'template-transform', title: 'B', template: 'B:{{#tpl_a.text#}}', variables: [] } },
        {
          id: 'agg', type: 'custom', position: { x: 600, y: 0 },
          data: {
            type: 'variable-aggregator', title: '变量聚合', output_type: 'string',
            variables: [['tpl_a', 'text'], ['sys', 'query']],
            advanced_settings: {
              group_enabled: true,
              groups: [
                { groupId: 'g1', group_name: 'Group1', output_type: 'string', variables: [['tpl_a', 'text']] },
                { groupId: 'g2', group_name: 'Group2', output_type: 'number', variables: [['tpl_b', 'text'], ['missing', 'output']] },
              ],
            },
          },
        },
        { id: 'e', type: 'custom', position: { x: 800, y: 0 }, data: { type: 'end', title: '输出', outputs: [] } },
      ],
      edges: [
        { id: 's-a', source: 's', target: 'tpl_a' },
        { id: 'a-b', source: 'tpl_a', target: 'tpl_b' },
        { id: 'b-agg', source: 'tpl_b', target: 'agg' },
        { id: 'agg-e', source: 'agg', target: 'e' },
      ],
    },
  },
}
const importedAggregator = importDifyDsl(aggregatorDifyDsl)
const aggregatorNode = byId(importedAggregator.workflow, 'agg').data
assert.equal(aggregatorNode.outputType, 'string')
assert.deepEqual(aggregatorNode.variables, ['{{#tpl_a.text#}}', '{{input}}'])
assert.deepEqual(aggregatorNode.advancedSettings, {
  groupEnabled: true,
  groups: [
    { groupId: 'g1', groupName: 'Group1', outputType: 'string', variables: ['{{#tpl_a.text#}}'] },
    { groupId: 'g2', groupName: 'Group2', outputType: 'number', variables: ['{{#tpl_b.text#}}', '{{#missing.output#}}'] },
  ],
})

const exportedAggregator = exportDifyDsl(importedAggregator.workflow)
const exportedAggregatorData = exportedAggregator.dsl.workflow.graph.nodes.find((n) => n.id === 'agg').data
assert.equal(exportedAggregatorData.type, 'variable-aggregator')
assert.equal(exportedAggregatorData.output_type, 'string')
assert.deepEqual(exportedAggregatorData.variables, [['tpl_a', 'text'], ['sys', 'query']])
assert.deepEqual(exportedAggregatorData.advanced_settings, {
  group_enabled: true,
  groups: [
    { output_type: 'string', variables: [['tpl_a', 'text']], group_name: 'Group1', groupId: 'g1' },
    { output_type: 'number', variables: [['tpl_b', 'text'], ['missing', 'output']], group_name: 'Group2', groupId: 'g2' },
  ],
})
const reimportedAggregator = importDifyDsl(exportedAggregator.dsl)
assert.deepEqual(
  byId(reimportedAggregator.workflow, 'agg').data.advancedSettings,
  aggregatorNode.advancedSettings,
)
assert.deepEqual(byId(reimportedAggregator.workflow, 'agg').data.variables, aggregatorNode.variables)

// ---------------------------------------------------------------------------
// Document extractor: a Dify File selector becomes a local-path template.
// ---------------------------------------------------------------------------
const documentDifyDsl = {
  version: '0.6.0',
  kind: 'app',
  app: { name: 'document' },
  workflow: {
    graph: {
      nodes: [
        { id: 's', type: 'custom', position: { x: 0, y: 0 }, data: { type: 'start', title: '开始', variables: [{ variable: 'query', type: 'text-input', default: '/tmp/example.txt' }] } },
        { id: 'tpl_p', type: 'custom', position: { x: 200, y: 0 }, data: { type: 'template-transform', title: '路径', template: '{{#sys.query#}}', variables: [] } },
        {
          id: 'd', type: 'custom', position: { x: 400, y: 0 },
          data: {
            type: 'document-extractor', title: '文档提取',
            variable_selector: ['tpl_p', 'text'],
            is_array_file: true,
          },
        },
        { id: 'e', type: 'custom', position: { x: 600, y: 0 }, data: { type: 'end', title: '输出', outputs: [] } },
      ],
      edges: [
        { id: 's-t', source: 's', target: 'tpl_p' },
        { id: 't-d', source: 'tpl_p', target: 'd' },
        { id: 'd-e', source: 'd', target: 'e' },
      ],
    },
  },
}
const importedDocument = importDifyDsl(documentDifyDsl)
assert.equal(byId(importedDocument.workflow, 'd').data.documentSource, '{{#tpl_p.text#}}')
assert.ok(warningIncluded(importedDocument.warnings, /已映射为本地路径来源/))
assert.ok(warningIncluded(importedDocument.warnings, /is_array_file/))
const exportedDocument = exportDifyDsl(importedDocument.workflow)
const exportedDocumentData = exportedDocument.dsl.workflow.graph.nodes.find((n) => n.id === 'd').data
assert.equal(exportedDocumentData.type, 'document-extractor')
assert.deepEqual(exportedDocumentData.variable_selector, ['tpl_p', 'text'])
assert.equal(exportedDocumentData.is_array_file, false)
assert.ok(warningIncluded(exportedDocument.warnings, /Dify 需要 File\/Array\[File\] 变量/))
const reimportedDocument = importDifyDsl(exportedDocument.dsl)
assert.equal(byId(reimportedDocument.workflow, 'd').data.documentSource, '{{#tpl_p.text#}}')

const sysFilesDoc = importDifyDsl({
  version: '0.6.0',
  kind: 'app',
  app: { name: 'document-files' },
  workflow: {
    graph: {
      nodes: [
        { id: 's', type: 'custom', position: { x: 0, y: 0 }, data: { type: 'start', title: '开始', variables: [{ variable: 'query', type: 'text-input', default: 'go' }] } },
        { id: 'd', type: 'custom', position: { x: 200, y: 0 }, data: { type: 'document-extractor', title: '文档提取', variable_selector: ['sys', 'files'] } },
        { id: 'e', type: 'custom', position: { x: 400, y: 0 }, data: { type: 'end', title: '输出', outputs: [] } },
      ],
      edges: [
        { id: 's-d', source: 's', target: 'd' },
        { id: 'd-e', source: 'd', target: 'e' },
      ],
    },
  },
})
assert.equal(byId(sysFilesDoc.workflow, 'd').data.documentSource, '')
assert.ok(warningIncluded(sysFilesDoc.warnings, /sys\.files/))

// ---------------------------------------------------------------------------
// List operator: selectors, multi-condition filters, operation configs and
// number/boolean/file value conversions.
// ---------------------------------------------------------------------------
const listDifyDsl = {
  version: '0.6.0',
  kind: 'app',
  app: { name: 'list' },
  workflow: {
    graph: {
      nodes: [
        { id: 's', type: 'custom', position: { x: 0, y: 0 }, data: { type: 'start', title: '开始', variables: [{ variable: 'query', type: 'text-input', default: '["b","a"]' }] } },
        {
          id: 'op', type: 'custom', position: { x: 200, y: 0 },
          data: {
            type: 'list-operator', title: '列表操作',
            variable: ['sys', 'query'],
            var_type: 'array[string]', item_var_type: 'string',
            filter_by: {
              enabled: true,
              conditions: [
                { key: '', comparison_operator: 'contains', value: 'a' },
                { key: '', comparison_operator: 'not contains', value: 'z' },
              ],
            },
            extract_by: { enabled: true, serial: '1' },
            order_by: { enabled: true, key: '', value: 'desc' },
            limit: { enabled: true, size: 5 },
          },
        },
        { id: 'e', type: 'custom', position: { x: 400, y: 0 }, data: { type: 'end', title: '输出', outputs: [] } },
      ],
      edges: [
        { id: 's-op', source: 's', target: 'op' },
        { id: 'op-e', source: 'op', target: 'e' },
      ],
    },
  },
}
const importedList = importDifyDsl(listDifyDsl)
assert.ok(warningIncluded(importedList.warnings, /JSON 数组文本/))
const listNode = byId(importedList.workflow, 'op').data
assert.equal(listNode.listSource, '{{input}}')
assert.equal(listNode.listItemType, 'string')
assert.deepEqual(listNode.listFilter, {
  enabled: true,
  conditions: [
    { key: '', operator: 'contains', value: 'a' },
    { key: '', operator: 'not contains', value: 'z' },
  ],
})
assert.deepEqual(listNode.listExtract, { enabled: true, serial: '1' })
assert.deepEqual(listNode.listOrder, { enabled: true, key: '', direction: 'desc' })
assert.deepEqual(listNode.listLimit, { enabled: true, size: 5 })

const exportedList = exportDifyDsl(importedList.workflow)
const exportedListNode = exportedList.dsl.workflow.graph.nodes.find((n) => n.id === 'op').data
assert.equal(exportedListNode.type, 'list-operator')
assert.deepEqual(exportedListNode.variable, ['sys', 'query'])
assert.equal(exportedListNode.var_type, 'array[string]')
assert.equal(exportedListNode.item_var_type, 'string')
assert.deepEqual(exportedListNode.filter_by, {
  enabled: true,
  conditions: [
    { key: '', comparison_operator: 'contains', value: 'a' },
    { key: '', comparison_operator: 'not contains', value: 'z' },
  ],
})
assert.deepEqual(exportedListNode.extract_by, { enabled: true, serial: '1' })
assert.deepEqual(exportedListNode.order_by, { enabled: true, key: '', value: 'desc' })
assert.deepEqual(exportedListNode.limit, { enabled: true, size: 5 })
assert.ok(warningIncluded(exportedList.warnings, /JSON 文本传递/))
const reimportedList = importDifyDsl(exportedList.dsl)
assert.deepEqual(byId(reimportedList.workflow, 'op').data.listFilter, listNode.listFilter)
assert.deepEqual(byId(reimportedList.workflow, 'op').data.listOrder, listNode.listOrder)

const typedListDsl = {
  version: '0.6.0',
  kind: 'app',
  app: { name: 'list-types' },
  workflow: {
    graph: {
      nodes: [
        { id: 's', type: 'custom', position: { x: 0, y: 0 }, data: { type: 'start', title: '开始', variables: [{ variable: 'query', type: 'text-input', default: '[]' }] } },
        {
          id: 'num', type: 'custom', position: { x: 200, y: 0 },
          data: {
            type: 'list-operator', title: '数字列表',
            variable: ['sys', 'query'], var_type: 'array[number]',
            filter_by: { enabled: true, conditions: [{ key: '', comparison_operator: '>', value: 5 }] },
            extract_by: { enabled: false, serial: '1' },
            order_by: { enabled: false, key: '', value: 'asc' },
            limit: { enabled: false, size: 10 },
          },
        },
        {
          id: 'bool', type: 'custom', position: { x: 400, y: 0 },
          data: {
            type: 'list-operator', title: '布尔列表',
            variable: ['sys', 'query'], var_type: 'array[boolean]', item_var_type: 'boolean',
            filter_by: { enabled: true, conditions: [{ key: '', comparison_operator: 'is', value: false }] },
            extract_by: { enabled: false, serial: '1' },
            order_by: { enabled: false, key: '', value: 'asc' },
            limit: { enabled: false, size: 10 },
          },
        },
        {
          id: 'file', type: 'custom', position: { x: 600, y: 0 },
          data: {
            type: 'list-operator', title: '文件列表',
            variable: ['sys', 'query'], var_type: 'array[file]', item_var_type: 'file',
            filter_by: { enabled: true, conditions: [{ key: 'type', comparison_operator: 'in', value: ['image'] }] },
            extract_by: { enabled: false, serial: '1' },
            order_by: { enabled: true, key: 'name', value: 'asc' },
            limit: { enabled: false, size: 10 },
          },
        },
        { id: 'e', type: 'custom', position: { x: 800, y: 0 }, data: { type: 'end', title: '输出', outputs: [] } },
      ],
      edges: [
        { id: 's-num', source: 's', target: 'num' },
        { id: 'num-bool', source: 'num', target: 'bool' },
        { id: 'bool-file', source: 'bool', target: 'file' },
        { id: 'file-e', source: 'file', target: 'e' },
      ],
    },
  },
}
const importedTypedList = importDifyDsl(typedListDsl)
assert.equal(byId(importedTypedList.workflow, 'num').data.listItemType, 'number')
assert.deepEqual(byId(importedTypedList.workflow, 'num').data.listFilter.conditions[0], {
  key: '', operator: '>', value: '5',
})
assert.equal(byId(importedTypedList.workflow, 'bool').data.listItemType, 'boolean')
assert.deepEqual(byId(importedTypedList.workflow, 'bool').data.listFilter.conditions[0], {
  key: '', operator: 'is', value: 'false',
})
assert.equal(byId(importedTypedList.workflow, 'file').data.listItemType, 'file')
assert.deepEqual(byId(importedTypedList.workflow, 'file').data.listFilter.conditions[0], {
  key: 'type', operator: 'in', value: '["image"]',
})
const exportedTypedList = exportDifyDsl(importedTypedList.workflow)
const typedNum = exportedTypedList.dsl.workflow.graph.nodes.find((n) => n.id === 'num').data
const typedBool = exportedTypedList.dsl.workflow.graph.nodes.find((n) => n.id === 'bool').data
const typedFile = exportedTypedList.dsl.workflow.graph.nodes.find((n) => n.id === 'file').data
assert.deepEqual(typedNum.filter_by.conditions[0], { key: '', comparison_operator: '>', value: '5' })
assert.equal(typedNum.var_type, 'array[number]')
assert.equal(typedNum.item_var_type, 'number')
assert.equal(typedBool.filter_by.conditions[0].value, false)
assert.equal(typedBool.var_type, 'array[boolean]')
assert.deepEqual(typedFile.filter_by.conditions[0], {
  key: 'type', comparison_operator: 'in', value: ['image'],
})
assert.equal(typedFile.order_by.key, 'name')
assert.equal(typedFile.var_type, 'array[file]')
assert.equal(typedFile.item_var_type, 'file')

// ---------------------------------------------------------------------------
// Tool node: DSH Agent bridge exports as a non-runnable Dify tool placeholder;
// Dify tool import remains skipped (covered by the full fixture above).
// ---------------------------------------------------------------------------
const toolStudio = {
  version: '0.2.0',
  kind: 'app',
  app: { mode: 'workflow', name: 'tool export' },
  workflow: {
    graph: {
      nodes: [
        {
          id: 'start_1', type: 'start', position: { x: 0, y: 0 },
          data: { kind: 'start', title: '开始', input: '列出文件' },
        },
        {
          id: 'tool_1', type: 'tool', position: { x: 200, y: 0 },
          data: {
            kind: 'tool',
            title: '执行工具',
            prompt: '用工具检查：{{input}}',
            systemPrompt: '只输出结论',
            presetId: 'standard',
            allowedTools: ['pwsh', 'read'],
            timeoutMs: 30000,
            errorStrategy: 'default-value',
            defaultValues: [{ key: 'text', type: 'string', value: 'fallback' }],
          },
        },
        {
          id: 'end_1', type: 'end', position: { x: 400, y: 0 },
          data: { kind: 'end', title: '输出' },
        },
      ],
      edges: [
        { id: 'e1', source: 'start_1', target: 'tool_1', sourceHandle: 'out', targetHandle: 'in' },
        { id: 'e2', source: 'tool_1', target: 'end_1', sourceHandle: 'out', targetHandle: 'in' },
      ],
    },
  },
}
const exportedTool = exportDifyDsl(toolStudio)
const exportedToolNode = exportedTool.dsl.workflow.graph.nodes.find((n) => n.id === 'tool_1')
assert.ok(exportedToolNode, 'tool placeholder exported')
assert.equal(exportedToolNode.data.type, 'tool')
assert.equal(exportedToolNode.data.provider_id, 'dsh-agent')
assert.equal(exportedToolNode.data.provider_type, 'builtin')
assert.equal(exportedToolNode.data.provider_name, 'DSH Agent')
assert.equal(exportedToolNode.data.tool_name, 'agent')
assert.equal(exportedToolNode.data.tool_label, 'DSH Agent (placeholder)')
assert.deepEqual(exportedToolNode.data.tool_parameters, {})
assert.deepEqual(exportedToolNode.data.tool_configurations, {})
assert.equal(exportedToolNode.data.tool_node_version, '2')
assert.equal(exportedToolNode.data.error_strategy, 'default-value')
assert.deepEqual(exportedToolNode.data.default_value, [
  { key: 'text', type: 'string', value: 'fallback' },
])
assert.ok(warningIncluded(exportedTool.warnings, /工具节点「执行工具」导出为占位 Dify tool 节点/))
assert.ok(warningIncluded(exportedTool.warnings, /不会回写/))
assert.ok(warningIncluded(exportedTool.warnings, /导入仍会被跳过/))

// ---------------------------------------------------------------------------
// Iteration node: container children, synthetic iteration-start, linear body
// order, output selector, parallel/error/flatten flags and roundtrip.
// ---------------------------------------------------------------------------
const iterationDifyDsl = {
  version: '0.6.0',
  kind: 'app',
  app: { name: 'iteration' },
  workflow: {
    graph: {
      nodes: [
        {
          id: 's1', type: 'custom', position: { x: 0, y: 0 },
          data: {
            type: 'start', title: '开始',
            variables: [{ variable: 'items', label: 'items', type: 'text-input', default: '["a","b"]' }],
          },
        },
        {
          id: 'it1', type: 'custom', position: { x: 200, y: 0 },
          data: {
            type: 'iteration', title: '批量',
            start_node_id: 'istart',
            iterator_selector: ['s1', 'items'],
            iterator_input_type: 'array[string]',
            output_selector: ['t1', 'text'],
            output_type: 'array[string]',
            is_parallel: true,
            parallel_nums: 2,
            error_handle_mode: 'continue-on-error',
            flatten_output: false,
          },
        },
        {
          id: 'istart', type: 'custom', position: { x: 220, y: 60 }, parentId: 'it1',
          data: { type: 'iteration-start', title: '迭代开始', iteration_id: 'it1' },
        },
        {
          id: 't1', type: 'custom', position: { x: 260, y: 60 }, parentId: 'it1',
          data: { type: 'template-transform', title: '模板', template: 'X={{#it1.item#}}', iteration_id: 'it1' },
        },
        {
          id: 't2', type: 'custom', position: { x: 400, y: 60 }, parentId: 'it1',
          data: { type: 'template-transform', title: '第二', template: '{{input}}!' },
        },
        {
          id: 'e1', type: 'custom', position: { x: 600, y: 0 },
          data: { type: 'end', title: '结束' },
        },
      ],
      edges: [
        { id: 'e1', source: 's1', target: 'it1' },
        { id: 'e2', source: 'it1', target: 'e1' },
        { id: 'e3', source: 'istart', target: 't1', sourceHandle: 'source', targetHandle: 'target' },
        { id: 'e4', source: 't1', target: 't2', sourceHandle: 'source', targetHandle: 'target' },
      ],
    },
  },
}
const importedIteration = importDifyDsl(iterationDifyDsl)
const iterationWorkflow = importedIteration.workflow
assert.equal(importedIteration.skippedNodes, undefined, 'iteration-start is a synthetic node, not a skipped node')
assert.ok(warningIncluded(importedIteration.warnings, /仅迁移线性顺序子步骤/))
const importedIterationNode = byId(iterationWorkflow, 'it1')
assert.equal(importedIterationNode.type, 'iteration')
assert.equal(importedIterationNode.data.iteratorSource, '{{input}}')
assert.equal(importedIterationNode.data.outputNodeId, 't1')
assert.equal(importedIterationNode.data.outputField, 'text')
assert.equal(importedIterationNode.data.isParallel, true)
assert.equal(importedIterationNode.data.parallelNums, 2)
assert.equal(importedIterationNode.data.errorHandleMode, 'continue-on-error')
assert.equal(importedIterationNode.data.flattenOutput, false)
assert.equal(importedIterationNode.data.iteratorInputType, 'array[string]')
assert.equal(importedIterationNode.data.iteratorOutputType, 'array[string]')
assert.deepEqual(importedIterationNode.data.bodyOrder, ['t1', 't2'])
assert.equal(byId(iterationWorkflow, 't1').containerId, 'it1')
assert.equal(byId(iterationWorkflow, 't2').containerId, 'it1')
assert.equal(byId(iterationWorkflow, 's1').data.input, '["a","b"]')
assert.ok(!iterationWorkflow.workflow.graph.edges.some((edge) => edge.source === 'istart' || edge.target === 'istart'))
assert.ok(!iterationWorkflow.workflow.graph.edges.some((edge) => edge.source === 't1' && edge.target === 't2'))
assert.ok(iterationWorkflow.workflow.graph.edges.some((edge) => edge.source === 's1' && edge.target === 'it1'))
assert.ok(iterationWorkflow.workflow.graph.edges.some((edge) => edge.source === 'it1' && edge.target === 'e1'))

const exportedIteration = exportDifyDsl(iterationWorkflow)
const exportedIterationNodes = exportedIteration.dsl.workflow.graph.nodes
const exportedIterationNode = exportedIterationNodes.find((node) => node.id === 'it1')
const exportedIterationStart = exportedIterationNodes.find((node) => node.id === 'iter_start_it1')
const exportedT1 = exportedIterationNodes.find((node) => node.id === 't1')
const exportedT2 = exportedIterationNodes.find((node) => node.id === 't2')
assert.equal(exportedIterationNode.data.type, 'iteration')
assert.equal(exportedIterationNode.data.start_node_id, 'iter_start_it1')
assert.deepEqual(exportedIterationNode.data.iterator_selector, ['sys', 'query'])
assert.deepEqual(exportedIterationNode.data.output_selector, ['t1', 'text'])
assert.equal(exportedIterationNode.data.is_parallel, true)
assert.equal(exportedIterationNode.data.parallel_nums, 2)
assert.equal(exportedIterationNode.data.error_handle_mode, 'continue-on-error')
assert.equal(exportedIterationNode.data.flatten_output, false)
assert.equal(exportedIterationNode.data.iterator_input_type, 'array[string]')
assert.equal(exportedIterationNode.data.output_type, 'array[string]')
assert.ok(exportedIterationStart, 'synthetic iteration-start node exported')
assert.equal(exportedIterationStart.type, 'custom-iteration-start')
assert.equal(exportedIterationStart.parentId, 'it1')
assert.equal(exportedIterationStart.data.type, 'iteration-start')
assert.equal(exportedIterationStart.data.iteration_id, 'it1')
assert.equal(exportedT1.parentId, 'it1')
assert.equal(exportedT1.data.iteration_id, 'it1')
assert.equal(exportedT1.data.isInIteration, true)
assert.equal(exportedT2.parentId, 'it1')
assert.equal(exportedIterationNodes.filter((node) => node.parentId === 'it1').length, 3)
const exportedIterationEdges = exportedIteration.dsl.workflow.graph.edges
const startEdge = exportedIterationEdges.find((edge) => edge.source === 'iter_start_it1')
const bodyEdge = exportedIterationEdges.find((edge) => edge.source === 't1')
assert.equal(startEdge.target, 't1')
assert.equal(startEdge.sourceHandle, 'source')
assert.equal(startEdge.targetHandle, 'target')
assert.equal(bodyEdge.target, 't2')
assert.equal(bodyEdge.sourceHandle, 'source')
assert.ok(warningIncluded(exportedIteration.warnings, /导出为 Dify iteration/))
assert.ok(warningIncluded(exportedIteration.warnings, /迭代节点「批量」的输入引用映射为 sys 变量/))

const roundTrippedIteration = importDifyDsl(exportedIteration.dsl)
const roundTrippedNode = byId(roundTrippedIteration.workflow, 'it1')
assert.equal(roundTrippedNode.type, 'iteration')
assert.equal(roundTrippedNode.data.iteratorSource, '{{input}}')
assert.equal(roundTrippedNode.data.outputNodeId, 't1')
assert.equal(roundTrippedNode.data.outputField, 'text')
assert.deepEqual(roundTrippedNode.data.bodyOrder, ['t1', 't2'])
assert.equal(roundTrippedNode.data.isParallel, true)
assert.equal(roundTrippedNode.data.parallelNums, 2)
assert.equal(roundTrippedNode.data.errorHandleMode, 'continue-on-error')
assert.equal(roundTrippedNode.data.flattenOutput, false)
assert.equal(byId(roundTrippedIteration.workflow, 't1').containerId, 'it1')

{
// ---------------------------------------------------------------------------
// Loop node: loop variables, break conditions, loop-start/loop-end children,
// loop-variable target of variable-assigner, export and roundtrip.
// ---------------------------------------------------------------------------
const loopDifyDsl = {
  version: '0.6.0',
  kind: 'app',
  app: { name: 'loop' },
  workflow: {
    graph: {
      nodes: [
        {
          id: 's1', type: 'custom', position: { x: 0, y: 0 },
          data: {
            type: 'start', title: '开始',
            variables: [{ variable: 'seed', label: 'seed', type: 'text-input', required: false, default: 'seedval' }],
          },
        },
        {
          id: 'lp1', type: 'custom', position: { x: 200, y: 0 },
          data: {
            type: 'loop', title: '循环', start_node_id: 'lpstart',
            loop_count: 3, logical_operator: 'or',
            loop_variables: [
              { id: 'v1', label: 'n', var_type: 'number', value_type: 'constant', value: 0 },
              { id: 'v2', label: 'seed', var_type: 'string', value_type: 'variable', value: ['s1', 'seed'] },
              { id: 'v3', label: 'items', var_type: 'array[string]', value_type: 'constant', value: ['x', 'y'] },
            ],
            break_conditions: [
              { id: 'c1', varType: 'number', variable_selector: ['lp1', 'n'], comparison_operator: '≥', value: '2' },
              {
                id: 'c2', varType: 'string', variable_selector: ['mark_1', 'text'],
                comparison_operator: 'contains', value: 'round=2',
                sub_variable_condition: { logical_operator: 'and', conditions: [] },
              },
            ],
            error_handle_mode: 'terminated',
          },
        },
        {
          id: 'lpstart', type: 'custom-loop-start', position: { x: 220, y: 60 }, parentId: 'lp1',
          data: { type: 'loop-start', title: '', loop_id: 'lp1', isInLoop: true },
        },
        {
          id: 'assign_1', type: 'custom', position: { x: 260, y: 60 }, parentId: 'lp1',
          data: {
            type: 'variable-assigner', title: '更新计数', isInLoop: true, loop_id: 'lp1',
            items: [{ variable_selector: ['lp1', 'n'], input_type: 'constant', value: 7, value_type: 'number' }],
          },
        },
        {
          id: 'mark_1', type: 'custom', position: { x: 400, y: 60 }, parentId: 'lp1',
          data: { type: 'template-transform', title: '标记', template: 'round={{#lp1.n#}}', isInLoop: true, loop_id: 'lp1' },
        },
        {
          id: 'break_1', type: 'custom-simple', position: { x: 540, y: 60 }, parentId: 'lp1',
          data: { type: 'loop-end', title: '退出循环', loop_id: 'lp1', isInLoop: true },
        },
        {
          id: 'e1', type: 'custom', position: { x: 700, y: 0 },
          data: { type: 'end', title: '结束' },
        },
      ],
      edges: [
        { id: 'e1', source: 's1', target: 'lp1' },
        { id: 'e2', source: 'lp1', target: 'e1' },
        { id: 'e3', source: 'lpstart', target: 'assign_1', sourceHandle: 'source', targetHandle: 'target' },
        { id: 'e4', source: 'assign_1', target: 'mark_1', sourceHandle: 'source', targetHandle: 'target' },
        { id: 'e5', source: 'mark_1', target: 'break_1', sourceHandle: 'source', targetHandle: 'target' },
      ],
    },
  },
}
const importedLoop = importDifyDsl(loopDifyDsl)
const loopWorkflow = importedLoop.workflow
assert.equal(importedLoop.skippedNodes, undefined, 'loop-start is synthetic and loop-end is imported')
const importedLoopNode = byId(loopWorkflow, 'lp1')
assert.equal(importedLoopNode.type, 'loop')
assert.equal(importedLoopNode.data.loopCount, 3)
assert.equal(importedLoopNode.data.breakLogic, 'or')
assert.deepEqual(importedLoopNode.data.loopVariables, [
  { label: 'n', varType: 'number', valueType: 'constant', value: '0' },
  { label: 'seed', varType: 'string', valueType: 'variable', value: '{{input}}' },
  { label: 'items', varType: 'array[string]', valueType: 'constant', value: '["x","y"]' },
])
assert.deepEqual(importedLoopNode.data.breakConditions, [
  { left: '{{#lp1.n#}}', operator: 'gte', right: '2' },
  { left: '{{#mark_1.text#}}', operator: 'contains', right: 'round=2' },
])
assert.deepEqual(importedLoopNode.data.bodyOrder, ['assign_1', 'mark_1', 'break_1'])
assert.equal(byId(loopWorkflow, 'assign_1').containerId, 'lp1')
assert.equal(byId(loopWorkflow, 'mark_1').containerId, 'lp1')
assert.equal(byId(loopWorkflow, 'break_1').type, 'loop-end')
assert.equal(byId(loopWorkflow, 'break_1').containerId, 'lp1')
assert.deepEqual(byId(loopWorkflow, 'assign_1').data.assignments, [{ name: 'n', value: '7' }])
assert.equal(byId(loopWorkflow, 'mark_1').data.template, 'round={{#lp1.n#}}')
assert.equal(byId(loopWorkflow, 's1').data.input, 'seedval')
assert.ok(!loopWorkflow.workflow.graph.edges.some((edge) => edge.source === 'lpstart' || edge.target === 'lpstart'))
assert.ok(!loopWorkflow.workflow.graph.edges.some((edge) => edge.source === 'mark_1' && edge.target === 'break_1'))
assert.ok(warningIncluded(importedLoop.warnings, /循环节点「循环」仅迁移线性子步骤/))
assert.ok(warningIncluded(importedLoop.warnings, /error_handle_mode 不受支持/))
assert.ok(warningIncluded(importedLoop.warnings, /sub_variable_condition 暂不支持/))

const exportedLoop = exportDifyDsl(loopWorkflow)
const exportedLoopNodes = exportedLoop.dsl.workflow.graph.nodes
const exportedLoopNode = exportedLoopNodes.find((node) => node.id === 'lp1')
const exportedLoopStart = exportedLoopNodes.find((node) => node.id === 'loop_start_lp1')
const exportedAssign = exportedLoopNodes.find((node) => node.id === 'assign_1')
const exportedMark = exportedLoopNodes.find((node) => node.id === 'mark_1')
const exportedBreak = exportedLoopNodes.find((node) => node.id === 'break_1')
assert.equal(exportedLoopNode.data.type, 'loop')
assert.equal(exportedLoopNode.data.start_node_id, 'loop_start_lp1')
assert.equal(exportedLoopNode.data.loop_count, 3)
assert.equal(exportedLoopNode.data.logical_operator, 'or')
assert.deepEqual(exportedLoopNode.data.loop_variables, [
  { id: 'loop-var-lp1-1', label: 'n', var_type: 'number', value_type: 'constant', value: 0 },
  { id: 'loop-var-lp1-2', label: 'seed', var_type: 'string', value_type: 'variable', value: ['sys', 'query'] },
  { id: 'loop-var-lp1-3', label: 'items', var_type: 'array[string]', value_type: 'constant', value: ['x', 'y'] },
])
assert.deepEqual(exportedLoopNode.data.break_conditions, [
  { id: 'loop-break-lp1-1', varType: 'string', variable_selector: ['lp1', 'n'], comparison_operator: '≥', value: '2' },
  { id: 'loop-break-lp1-2', varType: 'string', variable_selector: ['mark_1', 'text'], comparison_operator: 'contains', value: 'round=2' },
])
assert.ok(exportedLoopStart, 'synthetic loop-start node exported')
assert.equal(exportedLoopStart.type, 'custom-loop-start')
assert.equal(exportedLoopStart.parentId, 'lp1')
assert.equal(exportedLoopStart.data.type, 'loop-start')
assert.equal(exportedLoopStart.data.loop_id, 'lp1')
assert.equal(exportedLoopStart.data.isInLoop, true)
assert.equal(exportedAssign.parentId, 'lp1')
assert.equal(exportedAssign.data.loop_id, 'lp1')
assert.equal(exportedAssign.data.isInLoop, true)
assert.equal(exportedAssign.data.isInIteration, false)
assert.deepEqual(exportedAssign.data.items[0].variable_selector, ['lp1', 'n'])
assert.equal(exportedMark.parentId, 'lp1')
assert.equal(exportedBreak.type, 'custom-simple')
assert.equal(exportedBreak.parentId, 'lp1')
assert.equal(exportedBreak.data.type, 'loop-end')
assert.equal(exportedBreak.data.loop_id, 'lp1')
assert.equal(exportedBreak.data.isInLoop, true)
const exportedLoopEdges = exportedLoop.dsl.workflow.graph.edges
assert.ok(exportedLoopEdges.some((edge) => edge.source === 'loop_start_lp1' && edge.target === 'assign_1' && edge.sourceHandle === 'source'))
assert.ok(exportedLoopEdges.some((edge) => edge.source === 'assign_1' && edge.target === 'mark_1'))
assert.ok(exportedLoopEdges.some((edge) => edge.source === 'mark_1' && edge.target === 'break_1'))
assert.ok(warningIncluded(exportedLoop.warnings, /导出为 Dify loop/))
assert.ok(warningIncluded(exportedLoop.warnings, /工作流变量使用 sys\.\*，循环变量使用循环节点选择器/))

const roundTrippedLoop = importDifyDsl(exportedLoop.dsl)
const roundTrippedLoopNode = byId(roundTrippedLoop.workflow, 'lp1')
assert.equal(roundTrippedLoopNode.type, 'loop')
assert.equal(roundTrippedLoopNode.data.loopCount, 3)
assert.equal(roundTrippedLoopNode.data.breakLogic, 'or')
assert.deepEqual(roundTrippedLoopNode.data.bodyOrder, ['assign_1', 'mark_1', 'break_1'])
assert.equal(roundTrippedLoopNode.data.loopVariables[0].label, 'n')
assert.equal(roundTrippedLoopNode.data.loopVariables[0].value, '0')
assert.equal(roundTrippedLoopNode.data.loopVariables[1].value, '{{input}}')
assert.deepEqual(roundTrippedLoopNode.data.breakConditions, [
  { left: '{{#lp1.n#}}', operator: 'gte', right: '2' },
  { left: '{{#mark_1.text#}}', operator: 'contains', right: 'round=2' },
])
assert.equal(byId(roundTrippedLoop.workflow, 'break_1').type, 'loop-end')
assert.deepEqual(byId(roundTrippedLoop.workflow, 'assign_1').data.assignments, [{ name: 'n', value: '7' }])
}

// ---------------------------------------------------------------------------
// Human Input: paragraph/select/file fields, actions as branch handles,
// variable defaults, delivery/v2 warnings, export and roundtrip.
// ---------------------------------------------------------------------------
{
  const humanDifyDsl = {
    version: '0.7.0',
    kind: 'app',
    app: { name: 'human' },
    workflow: {
      graph: {
        nodes: [
          {
            id: 's1',
            type: 'custom',
            position: { x: 0, y: 0 },
            data: {
              type: 'start',
              title: '开始',
              variables: [{ variable: 'seed', label: 'seed', type: 'text-input', required: false, default: 'seedval' }],
            },
          },
          {
            id: 'h1',
            type: 'custom',
            position: { x: 200, y: 0 },
            data: {
              type: 'human-input',
              title: '人工审核',
              form_content: '请填写：\n{{#sys.query#}}\n{{#$output.comment#}}\n{{#$output.decision#}}',
              inputs: [
                {
                  output_variable_name: 'comment',
                  type: 'paragraph',
                  default: { type: 'variable', selector: ['s1', 'seed'], value: '' },
                },
                {
                  output_variable_name: 'decision',
                  type: 'select',
                  option_source: { type: 'constant', selector: [], value: ['批准', '拒绝'] },
                },
                {
                  output_variable_name: 'attachment',
                  type: 'file',
                  allowed_file_types: ['image'],
                  allowed_file_extensions: [],
                  allowed_file_upload_methods: ['local_file', 'remote_url'],
                },
              ],
              user_actions: [
                { id: 'approve', title: '批准', button_style: 'primary' },
                { id: 'reject', title: '拒绝', button_style: 'default' },
                { id: '__timeout', title: '超时（保留）' },
              ],
              timeout: 36,
              timeout_unit: 'hour',
              delivery_methods: [{ id: 'webapp', type: 'webapp', enabled: true }],
            },
          },
          { id: 'e1', type: 'custom', position: { x: 500, y: 0 }, data: { type: 'end', title: '批准输出' } },
          { id: 'e2', type: 'custom', position: { x: 500, y: 140 }, data: { type: 'end', title: '拒绝输出' } },
        ],
        edges: [
          { id: 'e-s-h', source: 's1', target: 'h1', sourceHandle: 'source', targetHandle: 'target' },
          { id: 'e-h-e1', source: 'h1', target: 'e1', sourceHandle: 'approve', targetHandle: 'target' },
          { id: 'e-h-e2', source: 'h1', target: 'e2', sourceHandle: 'reject', targetHandle: 'target' },
        ],
      },
    },
  }

  const importedHuman = importDifyDsl(humanDifyDsl)
  assert.ok(!(importedHuman.skippedNodes ?? []).some((item) => item.id === 'h1'), 'human-input must not be skipped')
  const importedHumanNode = byId(importedHuman.workflow, 'h1')
  assert.equal(importedHumanNode.type, 'human-input')
  assert.equal(importedHumanNode.data.title, '人工审核')
  assert.equal(importedHumanNode.data.formContent, '请填写：\n{{input}}\n{{#$output.comment#}}\n{{#$output.decision#}}')
  assert.deepEqual(importedHumanNode.data.humanInputs, [
    { name: 'comment', type: 'paragraph', defaultSource: 'variable', defaultValue: '{{input}}' },
    { name: 'decision', type: 'select', options: ['批准', '拒绝'] },
    { name: 'attachment', type: 'file' },
  ])
  assert.deepEqual(importedHumanNode.data.humanActions, [
    { id: 'approve', title: '批准', buttonStyle: 'primary' },
    { id: 'reject', title: '拒绝', buttonStyle: 'default' },
  ])
  assert.equal(importedHumanNode.data.humanTimeout, 36)
  assert.equal(importedHumanNode.data.humanTimeoutUnit, 'hour')
  assert.ok(warningIncluded(importedHuman.warnings, /delivery_methods/))
  assert.ok(warningIncluded(importedHuman.warnings, /__timeout/))
  assert.ok(warningIncluded(importedHuman.warnings, /文件\/文件列表字段/))
  const importedHumanEdges = importedHuman.workflow.workflow.graph.edges
  assert.deepEqual(
    importedHumanEdges.filter((edge) => edge.source === 'h1').map((edge) => edge.sourceHandle).sort(),
    ['approve', 'reject'],
  )

  const exportedHuman = exportDifyDsl(importedHuman.workflow)
  const exportedHumanNodes = exportedHuman.dsl.workflow.graph.nodes
  const exportedHumanNode = exportedHumanNodes.find((node) => node.id === 'h1')
  assert.equal(exportedHumanNode.type, 'custom')
  assert.equal(exportedHumanNode.data.type, 'human-input')
  assert.equal(exportedHumanNode.data.form_content, '请填写：\n{{#sys.query#}}\n{{#$output.comment#}}\n{{#$output.decision#}}')
  assert.equal(exportedHumanNode.data.timeout, 36)
  assert.equal(exportedHumanNode.data.timeout_unit, 'hour')
  assert.deepEqual(exportedHumanNode.data.inputs[0], {
    output_variable_name: 'comment',
    type: 'paragraph',
    default: { type: 'variable', selector: ['sys', 'query'], value: '' },
  })
  assert.deepEqual(exportedHumanNode.data.inputs[1], {
    output_variable_name: 'decision',
    type: 'select',
    option_source: { type: 'constant', selector: [], value: ['批准', '拒绝'] },
  })
  assert.equal(exportedHumanNode.data.inputs[2].type, 'file')
  assert.equal(exportedHumanNode.data.inputs[2].allowed_file_types[0], 'image')
  assert.deepEqual(exportedHumanNode.data.user_actions, [
    { id: 'approve', title: '批准', button_style: 'primary' },
    { id: 'reject', title: '拒绝', button_style: 'default' },
  ])
  assert.ok(warningIncluded(exportedHuman.warnings, /导出为 Dify human-input v1/))
  assert.ok(warningIncluded(exportedHuman.warnings, /文件字段在 Studio 中是本地路径文本/))
  const exportedHumanEdges = exportedHuman.dsl.workflow.graph.edges
  assert.ok(exportedHumanEdges.some((edge) => edge.source === 'h1' && edge.target === 'e1' && edge.sourceHandle === 'approve'))
  assert.ok(exportedHumanEdges.some((edge) => edge.source === 'h1' && edge.target === 'e2' && edge.sourceHandle === 'reject'))

  const roundTrippedHuman = importDifyDsl(exportedHuman.dsl)
  const roundTrippedHumanNode = byId(roundTrippedHuman.workflow, 'h1')
  assert.equal(roundTrippedHumanNode.type, 'human-input')
  assert.deepEqual(roundTrippedHumanNode.data.humanInputs, importedHumanNode.data.humanInputs)
  assert.deepEqual(roundTrippedHumanNode.data.humanActions, importedHumanNode.data.humanActions)
  assert.equal(roundTrippedHumanNode.data.formContent, importedHumanNode.data.formContent)
  assert.equal(roundTrippedHumanNode.data.humanTimeout, 36)
  assert.deepEqual(
    roundTrippedHuman.workflow.workflow.graph.edges.filter((edge) => edge.source === 'h1').map((edge) => edge.sourceHandle).sort(),
    ['approve', 'reject'],
  )

  const v2Dsl = JSON.parse(JSON.stringify(humanDifyDsl))
  const v2Human = v2Dsl.workflow.graph.nodes.find((node) => node.id === 'h1')
  v2Human.data.type = 'human-input-v2'
  v2Human.data.version = '2'
  v2Human.data.recipients_spec = [{ type: 'initiator' }]
  v2Human.data.message_template = { subject: 'Action required', body: 'Review: {{#url#}}' }
  v2Human.data.debug_mode = { enabled: false, channels: [] }
  const importedV2 = importDifyDsl(v2Dsl)
  const importedV2Node = byId(importedV2.workflow, 'h1')
  assert.equal(importedV2Node.type, 'human-input')
  assert.equal(importedV2Node.data.humanInputs.length, 3)
  assert.ok(warningIncluded(importedV2.warnings, /v2 收件人\/消息模板\/调试通道不迁移/))
  const exportedV2 = exportDifyDsl(importedV2.workflow)
  const exportedV2Node = exportedV2.dsl.workflow.graph.nodes.find((node) => node.id === 'h1')
  assert.equal(exportedV2Node.data.type, 'human-input')
  assert.equal(exportedV2Node.data.version, undefined)
  assert.equal(exportedV2Node.data.recipients_spec, undefined)

  const titleHandleDsl = JSON.parse(JSON.stringify(humanDifyDsl))
  const titleHandleEdge = titleHandleDsl.workflow.graph.edges.find((edge) => edge.source === 'h1' && edge.target === 'e1')
  titleHandleEdge.sourceHandle = '批准'
  const importedByTitle = importDifyDsl(titleHandleDsl)
  const mappedTitleEdge = importedByTitle.workflow.workflow.graph.edges.find((edge) => edge.source === 'h1' && edge.target === 'e1')
  assert.equal(mappedTitleEdge.sourceHandle, 'approve')
  assert.ok(warningIncluded(importedByTitle.warnings, /是动作标题而非 id/))
}

// ---------------------------------------------------------------------------
// Schedule Trigger root: visual/cron fields, root-edge mapping, export and
// roundtrip. The node replaces Start and is not skipped.
// ---------------------------------------------------------------------------
{
  const scheduleDsl = {
    version: '0.7.0',
    kind: 'app',
    app: { name: 'schedule' },
    workflow: {
      graph: {
        nodes: [
          {
            id: 'trig_1',
            type: 'custom',
            position: { x: 0, y: 0 },
            data: {
              type: 'trigger-schedule',
              title: '每周定时',
              mode: 'visual',
              frequency: 'weekly',
              visual_config: { time: '2:30 PM', weekdays: ['fri', 'mon'], on_minute: 0, monthly_days: [1] },
              timezone: 'Asia/Shanghai',
            },
          },
          { id: 'end_1', type: 'custom', position: { x: 300, y: 0 }, data: { type: 'end', title: '结束' } },
        ],
        edges: [
          { id: 'e-trig-end', source: 'trig_1', target: 'end_1', sourceHandle: 'source', targetHandle: 'target' },
        ],
      },
    },
  }
  const importedSchedule = importDifyDsl(scheduleDsl)
  assert.ok(!(importedSchedule.skippedNodes ?? []).some((item) => item.id === 'trig_1'), 'trigger-schedule must not be skipped')
  const importedScheduleNode = byId(importedSchedule.workflow, 'trig_1')
  assert.equal(importedScheduleNode.type, 'trigger-schedule')
  assert.equal(importedScheduleNode.data.scheduleMode, 'visual')
  assert.equal(importedScheduleNode.data.scheduleFrequency, 'weekly')
  assert.equal(importedScheduleNode.data.scheduleVisualConfig.time, '2:30 PM')
  assert.deepEqual(importedScheduleNode.data.scheduleVisualConfig.weekdays, ['fri', 'mon'])
  assert.equal(importedScheduleNode.data.scheduleTimezone, 'Asia/Shanghai')
  assert.equal(importedScheduleNode.data.scheduleEnabled, true)
  assert.equal(importedSchedule.workflow.workflow.graph.nodes.some((node) => node.type === 'start'), false)
  assert.equal(importedSchedule.workflow.workflow.graph.edges.find((edge) => edge.source === 'trig_1').sourceHandle, 'out')
  assert.equal(warningIncluded(importedSchedule.warnings, /出线句柄 "source"/), false)

  const exportedSchedule = exportDifyDsl(importedSchedule.workflow)
  const exportedScheduleNode = exportedSchedule.dsl.workflow.graph.nodes.find((node) => node.id === 'trig_1')
  assert.equal(exportedScheduleNode.type, 'custom')
  assert.equal(exportedScheduleNode.data.type, 'trigger-schedule')
  assert.equal(exportedScheduleNode.data.mode, 'visual')
  assert.equal(exportedScheduleNode.data.frequency, 'weekly')
  assert.deepEqual(exportedScheduleNode.data.visual_config.weekdays, ['fri', 'mon'])
  assert.equal(exportedScheduleNode.data.visual_config.time, '2:30 PM')
  assert.equal(exportedScheduleNode.data.timezone, 'Asia/Shanghai')
  assert.equal(exportedScheduleNode.data.scheduleEnabled, undefined)
  assert.ok(warningIncluded(exportedSchedule.warnings, /导出为 Dify trigger-schedule/))
  assert.ok(warningIncluded(exportedSchedule.warnings, /启用开关不导出/))

  const roundTrippedSchedule = importDifyDsl(exportedSchedule.dsl)
  const roundTrippedScheduleNode = byId(roundTrippedSchedule.workflow, 'trig_1')
  assert.equal(roundTrippedScheduleNode.type, 'trigger-schedule')
  assert.equal(roundTrippedScheduleNode.data.scheduleVisualConfig.time, '2:30 PM')
  assert.deepEqual(roundTrippedScheduleNode.data.scheduleVisualConfig.weekdays, ['fri', 'mon'])
  assert.equal(roundTrippedScheduleNode.data.scheduleTimezone, 'Asia/Shanghai')

  const cronDsl = JSON.parse(JSON.stringify(scheduleDsl))
  const cronTrigger = cronDsl.workflow.graph.nodes.find((node) => node.id === 'trig_1')
  cronTrigger.data.mode = 'cron'
  cronTrigger.data.frequency = 'daily'
  cronTrigger.data.cron_expression = '0 9 * * 1-5'
  cronTrigger.data.timezone = 'UTC'
  const importedCron = importDifyDsl(cronDsl)
  const importedCronNode = byId(importedCron.workflow, 'trig_1')
  assert.equal(importedCronNode.data.scheduleMode, 'cron')
  assert.equal(importedCronNode.data.scheduleCronExpression, '0 9 * * 1-5')
  const exportedCron = exportDifyDsl(importedCron.workflow)
  const exportedCronNode = exportedCron.dsl.workflow.graph.nodes.find((node) => node.id === 'trig_1')
  assert.equal(exportedCronNode.data.mode, 'cron')
  assert.equal(exportedCronNode.data.cron_expression, '0 9 * * 1-5')
}

// ---------------------------------------------------------------------------
// Integration Trigger root: Dify trigger-plugin provider/event metadata,
// event parameters, output schema, root-edge mapping and roundtrip.
// ---------------------------------------------------------------------------
{
  const integrationDsl = {
    version: '0.7.0',
    kind: 'app',
    app: { name: 'integration' },
    workflow: {
      graph: {
        nodes: [
          {
            id: 'plugin_1',
            type: 'custom',
            position: { x: 0, y: 0 },
            data: {
              type: 'trigger-plugin',
              title: '订单创建',
              provider_id: 'orders',
              provider_type: 'builtin',
              provider_name: '订单中心',
              event_name: 'order.created',
              event_label: '订单创建',
              subscription_id: 'sub-orders-1',
              plugin_unique_identifier: 'orders/plugin:1.0.0',
              plugin_id: 'orders/plugin',
              version: '1.0.0',
              event_node_version: '1',
              event_parameters: {
                region: { type: 'constant', value: 'cn' },
                source_system: { type: 'variable', value: 'dify' },
              },
              event_configurations: { filter: 'paid' },
              output_schema: {
                type: 'object',
                properties: {
                  message: { type: 'string' },
                  amount: { type: 'number' },
                  region: { type: 'string' },
                  source_system: { type: 'string' },
                },
                required: ['message'],
              },
            },
          },
          { id: 'end_1', type: 'custom', position: { x: 320, y: 0 }, data: { type: 'end', title: '结束' } },
        ],
        edges: [
          { id: 'e-plugin-end', source: 'plugin_1', target: 'end_1', sourceHandle: 'source', targetHandle: 'target' },
        ],
      },
    },
  }
  const importedIntegration = importDifyDsl(integrationDsl)
  assert.ok(!(importedIntegration.skippedNodes ?? []).some((item) => item.id === 'plugin_1'), 'trigger-plugin must not be skipped')
  const importedIntegrationNode = byId(importedIntegration.workflow, 'plugin_1')
  assert.equal(importedIntegrationNode.type, 'trigger-integration')
  assert.equal(importedIntegrationNode.data.integrationProviderId, 'orders')
  assert.equal(importedIntegrationNode.data.integrationProviderType, 'builtin')
  assert.equal(importedIntegrationNode.data.integrationProviderName, '订单中心')
  assert.equal(importedIntegrationNode.data.integrationEventName, 'order.created')
  assert.equal(importedIntegrationNode.data.integrationEventLabel, '订单创建')
  assert.equal(importedIntegrationNode.data.integrationSubscriptionId, 'sub-orders-1')
  assert.equal(importedIntegrationNode.data.integrationPluginUniqueIdentifier, 'orders/plugin:1.0.0')
  assert.equal(importedIntegrationNode.data.integrationPluginId, 'orders/plugin')
  assert.equal(importedIntegrationNode.data.integrationVersion, '1.0.0')
  assert.equal(importedIntegrationNode.data.integrationEventNodeVersion, '1')
  assert.deepEqual(JSON.parse(importedIntegrationNode.data.integrationEventParameters), {
    region: 'cn',
    source_system: 'dify',
  })
  assert.deepEqual(JSON.parse(importedIntegrationNode.data.integrationEventConfigurations), { filter: 'paid' })
  assert.deepEqual(JSON.parse(importedIntegrationNode.data.integrationOutputSchema).required, ['message'])
  assert.ok(warningIncluded(importedIntegration.warnings, /Dify 插件订阅\/provider 回调不迁移/))
  assert.ok(warningIncluded(importedIntegration.warnings, /本地通过 \/integration-event 注入事件/))
  assert.ok(warningIncluded(importedIntegration.warnings, /类型「variable」不支持，按常量值导入/))
  assert.equal(importedIntegration.workflow.workflow.graph.nodes.some((node) => node.type === 'start'), false)
  assert.equal(importedIntegration.workflow.workflow.graph.edges.find((edge) => edge.source === 'plugin_1').sourceHandle, 'out')
  assert.equal(warningIncluded(importedIntegration.warnings, /出线句柄 "source"/), false)

  const exportedIntegration = exportDifyDsl(importedIntegration.workflow)
  const exportedIntegrationNode = exportedIntegration.dsl.workflow.graph.nodes.find((node) => node.id === 'plugin_1')
  assert.equal(exportedIntegrationNode.type, 'custom')
  assert.equal(exportedIntegrationNode.data.type, 'trigger-plugin')
  assert.equal(exportedIntegrationNode.data.event_name, 'order.created')
  assert.equal(exportedIntegrationNode.data.event_label, '订单创建')
  assert.equal(exportedIntegrationNode.data.subscription_id, 'sub-orders-1')
  assert.equal(exportedIntegrationNode.data.plugin_unique_identifier, 'orders/plugin:1.0.0')
  assert.deepEqual(exportedIntegrationNode.data.event_parameters, {
    region: { type: 'constant', value: 'cn' },
    source_system: { type: 'constant', value: 'dify' },
  })
  assert.deepEqual(exportedIntegrationNode.data.event_configurations, { filter: 'paid' })
  assert.equal(exportedIntegrationNode.data.output_schema.properties.amount.type, 'number')
  assert.ok(warningIncluded(exportedIntegration.warnings, /导出为 Dify trigger-plugin 元数据/))
  assert.ok(warningIncluded(exportedIntegration.warnings, /本地 \/integration-event 不会迁移/))

  const roundTrippedIntegration = importDifyDsl(exportedIntegration.dsl)
  const roundTrippedIntegrationNode = byId(roundTrippedIntegration.workflow, 'plugin_1')
  assert.equal(roundTrippedIntegrationNode.type, 'trigger-integration')
  assert.equal(roundTrippedIntegrationNode.data.integrationEventName, 'order.created')
  assert.equal(roundTrippedIntegrationNode.data.integrationSubscriptionId, 'sub-orders-1')
  assert.deepEqual(JSON.parse(roundTrippedIntegrationNode.data.integrationEventParameters), {
    region: 'cn',
    source_system: 'dify',
  })
  assert.deepEqual(JSON.parse(roundTrippedIntegrationNode.data.integrationOutputSchema).required, ['message'])
  assert.equal(roundTrippedIntegration.workflow.workflow.graph.edges.find((edge) => edge.source === 'plugin_1').sourceHandle, 'out')
}

// ---------------------------------------------------------------------------
// Webhook Trigger root: Dify trigger-webhook method/content-type/parameter and
// response fields, imported async_mode, root-edge mapping and roundtrip.
// ---------------------------------------------------------------------------
{
  const webhookDsl = {
    version: '0.7.0',
    kind: 'app',
    app: { name: 'webhook' },
    workflow: {
      graph: {
        nodes: [
          {
            id: 'webhook_1',
            type: 'custom',
            position: { x: 0, y: 0 },
            data: {
              type: 'trigger-webhook',
              title: '订单 Webhook',
              webhook_url: 'https://dify.example.com/trigger/webhook/abc',
              webhook_debug_url: 'https://dify.example.com/trigger/webhook-debug/abc',
              method: 'post',
              content_type: 'application/json',
              headers: [{ name: 'X-Token', required: true }],
              params: [
                { name: 'page', type: 'number', required: true },
                { name: 'trace', type: 'string', required: false },
              ],
              body: [
                { name: 'message', type: 'string', required: true },
                { name: 'amount', type: 'number', required: false },
                { name: 'meta', type: 'object', required: false },
              ],
              async_mode: true,
              status_code: 202,
              response_body: '{"ok":true,"queued":true}',
            },
          },
          { id: 'end_1', type: 'custom', position: { x: 320, y: 0 }, data: { type: 'end', title: '结束' } },
        ],
        edges: [
          { id: 'e-webhook-end', source: 'webhook_1', target: 'end_1', sourceHandle: 'source', targetHandle: 'target' },
        ],
      },
    },
  }
  const importedWebhook = importDifyDsl(webhookDsl)
  assert.ok(!(importedWebhook.skippedNodes ?? []).some((item) => item.id === 'webhook_1'), 'trigger-webhook must not be skipped')
  const importedWebhookNode = byId(importedWebhook.workflow, 'webhook_1')
  assert.equal(importedWebhookNode.type, 'trigger-webhook')
  assert.equal(importedWebhookNode.data.webhookMethod, 'POST')
  assert.equal(importedWebhookNode.data.webhookContentType, 'application/json')
  assert.deepEqual(importedWebhookNode.data.webhookHeaders, [{ name: 'X-Token', required: true }])
  assert.deepEqual(importedWebhookNode.data.webhookParams, [
    { name: 'page', type: 'number', required: true },
    { name: 'trace', type: 'string', required: false },
  ])
  assert.deepEqual(importedWebhookNode.data.webhookBody, [
    { name: 'message', type: 'string', required: true },
    { name: 'amount', type: 'number', required: false },
    { name: 'meta', type: 'object', required: false },
  ])
  assert.equal(importedWebhookNode.data.webhookAsyncMode, true)
  assert.equal(importedWebhookNode.data.webhookStatusCode, 202)
  assert.equal(importedWebhookNode.data.webhookResponseBody, '{"ok":true,"queued":true}')
  assert.ok(warningIncluded(importedWebhook.warnings, /Webhook 触发器「订单 Webhook」导入为 Studio 本地 Webhook 入口/))
  assert.ok(warningIncluded(importedWebhook.warnings, /webhook_url\/webhook_debug_url 不迁移/))
  assert.ok(warningIncluded(importedWebhook.warnings, /DSH 本地认证边界/))
  assert.equal(importedWebhook.workflow.workflow.graph.nodes.some((node) => node.type === 'start'), false)
  assert.equal(importedWebhook.workflow.workflow.graph.edges.find((edge) => edge.source === 'webhook_1').sourceHandle, 'out')
  assert.equal(warningIncluded(importedWebhook.warnings, /出线句柄 "source"/), false)

  const exportedWebhook = exportDifyDsl(importedWebhook.workflow)
  const exportedWebhookNode = exportedWebhook.dsl.workflow.graph.nodes.find((node) => node.id === 'webhook_1')
  assert.equal(exportedWebhookNode.type, 'custom')
  assert.equal(exportedWebhookNode.data.type, 'trigger-webhook')
  assert.equal(exportedWebhookNode.data.method, 'POST')
  assert.equal(exportedWebhookNode.data.content_type, 'application/json')
  assert.deepEqual(exportedWebhookNode.data.headers, [{ name: 'X-Token', required: true }])
  assert.deepEqual(exportedWebhookNode.data.params, [
    { name: 'page', type: 'number', required: true },
    { name: 'trace', type: 'string', required: false },
  ])
  assert.deepEqual(exportedWebhookNode.data.body, [
    { name: 'message', type: 'string', required: true },
    { name: 'amount', type: 'number', required: false },
    { name: 'meta', type: 'object', required: false },
  ])
  assert.equal(exportedWebhookNode.data.async_mode, true)
  assert.equal(exportedWebhookNode.data.status_code, 202)
  assert.equal(exportedWebhookNode.data.response_body, '{"ok":true,"queued":true}')
  assert.equal(exportedWebhookNode.data.webhook_url, undefined)
  assert.ok(warningIncluded(exportedWebhook.warnings, /导出为 Dify trigger-webhook/))
  assert.ok(warningIncluded(exportedWebhook.warnings, /本地认证入口与 Dify webhook_url\/webhook_debug_url 不迁移/))

  const roundTrippedWebhook = importDifyDsl(exportedWebhook.dsl)
  const roundTrippedWebhookNode = byId(roundTrippedWebhook.workflow, 'webhook_1')
  assert.equal(roundTrippedWebhookNode.type, 'trigger-webhook')
  assert.deepEqual(roundTrippedWebhookNode.data.webhookHeaders, [{ name: 'X-Token', required: true }])
  assert.deepEqual(roundTrippedWebhookNode.data.webhookParams, importedWebhookNode.data.webhookParams)
  assert.deepEqual(roundTrippedWebhookNode.data.webhookBody, importedWebhookNode.data.webhookBody)
  assert.equal(roundTrippedWebhookNode.data.webhookStatusCode, 202)
  assert.equal(roundTrippedWebhookNode.data.webhookResponseBody, '{"ok":true,"queued":true}')

  // Dify only runs webhooks asynchronously; async_mode=false is preserved with
  // a warning so the local synchronous debugging mode is not silent.
  const syncDsl = JSON.parse(JSON.stringify(webhookDsl))
  syncDsl.workflow.graph.nodes[0].data.async_mode = false
  syncDsl.workflow.graph.nodes[0].data.content_type = 'multipart/form-data'
  syncDsl.workflow.graph.nodes[0].data.method = 'PUT'
  syncDsl.workflow.graph.nodes[0].data.body = [{ name: 'upload', type: 'file', required: true }]
  const importedSync = importDifyDsl(syncDsl)
  const importedSyncNode = byId(importedSync.workflow, 'webhook_1')
  assert.equal(importedSyncNode.data.webhookAsyncMode, false)
  assert.equal(importedSyncNode.data.webhookMethod, 'PUT')
  assert.deepEqual(importedSyncNode.data.webhookBody, [{ name: 'upload', type: 'file', required: true }])
  assert.ok(warningIncluded(importedSync.warnings, /async_mode=false/))
  const exportedSync = exportDifyDsl(importedSync.workflow)
  const exportedSyncNode = exportedSync.dsl.workflow.graph.nodes.find((node) => node.id === 'webhook_1')
  assert.equal(exportedSyncNode.data.async_mode, false)
  assert.equal(exportedSyncNode.data.method, 'PUT')
  assert.deepEqual(exportedSyncNode.data.body, [{ name: 'upload', type: 'file', required: true }])
}

await rm(tmpDir, { recursive: true, force: true })
console.log('[dify-dsl-smoke] OK: import (all supported node types + iteration/loop bodies + human-input + trigger-schedule + trigger-plugin + trigger-webhook + tool skip), export structure, tool placeholder, iteration body, loop variables/break, human-input fields/actions, trigger-schedule root/roundtrip, trigger-plugin metadata/roundtrip, trigger-webhook config/roundtrip, multi-case/legacy/error paths verified')
