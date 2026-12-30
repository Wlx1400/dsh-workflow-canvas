# Dify DSL 子集适配器（`src/shared/dify-dsl.ts`）

> Dify workflow DSL（导出格式，版本 0.1.0–0.7.0）与本插件 `StudioWorkflow`（v0.2.0）之间的双向转换。
> 纯 shared 模块，不依赖 host/client；由 lead 后续接入 `/workflow-canvas/import` / `/workflow-canvas/export` API 与 UI 按钮。

## API

```ts
export const DIFY_DSL_VERSION = '0.7.0'
export class DifyDslError extends Error { code: string }

export interface DifyImportResult {
  workflow: StudioWorkflow            // 必定通过 normalizeWorkflow（合法 v0.2.0）
  warnings: string[]
  skippedNodes?: Array<{ id: string; type: string; reason: string }>
}
export function importDifyDsl(dsl: unknown, fallbackName?: string): DifyImportResult

export interface DifyExportResult {
  dsl: Record<string, unknown>        // version '0.7.0' 信封
  warnings: string[]
}
export function exportDifyDsl(workflow: StudioWorkflow): DifyExportResult
```

错误码（`DifyDslError.code`）：`DIFY_DSL_INVALID`（不是对象 / 归一化失败 / 导出非法工作流）、`DIFY_DSL_NO_GRAPH`（缺 `workflow.graph` 或 nodes/edges 不是数组）、`DIFY_DSL_NO_SUPPORTED_NODES`、`DIFY_DSL_NO_START`、`DIFY_DSL_NO_END`（跳过不支持节点后缺失）。

## 支持矩阵

| Dify 节点 | 本插件 | import 映射 | export 映射 | 有损项 |
|---|---|---|---|---|
| `start` | `start` | 第一个文本变量（`text-input`/`paragraph`/`text`）的 `default` → `data.input`；多变量/非文本类型丢弃并 warning | 输出单个变量 `{variable:'input', label:'input', type:'text-input', default:input}` | 多输入变量、变量类型、required、选项 |
| `trigger-schedule` | `trigger-schedule`（根节点，不在普通节点面板顺序中） | 读取 `mode`（visual/cron）、`frequency`、`cron_expression`、`visual_config`（`time`/`weekdays`/`on_minute`/`monthly_days`）、`timezone`；导入 `scheduleEnabled=true`；根节点接受 `source`/`out` 出线句柄；与 `start` 共存、多个定时触发器、无效计划在归一化时失败 | 写 `trigger-schedule` 的 `mode`/`frequency`/`cron_expression`/`visual_config`/`timezone`；**不导出** Studio 启用开关，导出 warning | Studio 启停、上次/下次运行、手动运行字段与调度日志不写入 Dify；Dify 发布后的触发器状态需重新设置 |
| `trigger-plugin` | `trigger-integration`（根节点，不在普通节点面板顺序中） | 读取 `provider_id`/`provider_type`/`provider_name`、`event_name`/`event_label`、`subscription_id`、`plugin_unique_identifier`、`plugin_id`、`version`、`event_node_version`；`event_parameters` 的 `{type,value}` 取 `value`（非 `constant` 类型按常量导入并 warning）；`output_schema`/`event_configurations` 保留为 JSON 文本；根节点接受 `source`/`out` 出线句柄；provider 订阅回调不迁移并 warning | 写 `trigger-plugin` 的 provider/事件/订阅/插件元数据，`event_parameters` 重新包装为 `{type:'constant',value}`，`output_schema`/`event_configurations` 写 JSON 对象；导出 warning 说明订阅/provider 回调与本地事件入口不迁移 | Dify 插件订阅/provider 回调、事件投递/签名、参数类型、触发器发布/启用状态；本地只通过 `/integration-event` 注入事件 |
| `trigger-webhook` | `trigger-webhook`（根节点，不在普通节点面板顺序中） | 读取 `method`（统一大写）、`content_type`、`headers`、`params`、`body`、`async_mode`、`status_code`、`response_body`；保留 Header 原始名称与参数类型/必填；根节点接受 `source`/`out` 出线句柄；`webhook_url`/`webhook_debug_url` 不迁移并 warning；`async_mode=false` 额外 warning；无效方法/Content-Type/状态码/参数在归一化时失败 | 写 `trigger-webhook` 的方法/Content-Type/Header/查询/请求体/`async_mode`/状态码/响应体；节点 `type` 为 `custom`；导出 warning 说明本地认证入口与 Dify Webhook URL 不迁移 | Dify 公网认证 webhook_url、独立 token/签名、变量声明、文件变量（本地为 base64 元数据）、Dify 内部 timeout、Dify 仅异步执行；本地认证入口与 `async_mode=false` 为 Studio 扩展 |
| `llm` | `llm` | `prompt_template`（数组或单对象）→ 有序 `promptMessages`（保留 system/user/assistant 顺序与多条；tool 等未知角色丢弃并 warning；Jinja2 条目保留 `edition_type`/`jinja2_text`，并导入 `prompt_config.jinja2_variables`）；`context:{enabled,variable_selector}` → `context:{enabled,variable}`；`vision:{enabled,configs:{variable_selector,detail}}` → `vision:{enabled,detail}`（选择器不迁移 warning）；`completion_params`：`temperature`（0–2）、`max_tokens`、`reasoning_effort`、`reasoning_format`（`separated`→`separateReasoning:true`）保留；`structured_output_enabled:true` + `structured_output.schema`（对象）→ `structuredOutputEnabled` + `structuredOutputSchema`（pretty JSON；启用但缺 schema / 有 schema 但未启用 warning 忽略）；`stop`/`top_p`/`frequency_penalty`/`presence_penalty` 等 warning 后忽略 | `prompt_template`（由有效消息列表生成，含 system/user/assistant）+ 占位 `model:{provider:'dsh-default', name:'dsh-default', mode:'chat', completion_params}`（temperature/max_tokens/reasoning_effort）+ `context:{enabled,variable_selector}` + `vision:{enabled,configs:{variable_selector:['sys','files'],detail}}`；启用且 Schema 为合法对象时输出 `structured_output_enabled:true` + `structured_output:{schema}`，缺/非法 Schema 时 warning 忽略 | **provider/model 不导入**（DSH 用默认模型路由）；memory；Dify 文件变量/vision 选择器不迁移；stop/top_p 等 DSH 不可用参数；`reasoning_format` 不回导；**AI 生成 Schema 与 Dify 模型「结构化输出不支持」标记不保留**；旧单 system/user 字段折叠后导出；知识检索 `text` 上下文导出为 `result` |
| `question-classifier` | `question-classifier` | `query_variable_selector` → 输入模板；`classes` 的 `id`/`name`/`label` → 分类（非法或重复 id 改写并同步重写对应出线句柄、空描述/空标签兜底，均 warning）；`instruction` 转换变量引用；`completion_params` 保留 `temperature`/`max_tokens`/`reasoning_effort`；`model_selector` → `modelSelector`；`vision` 只保留启用状态与 detail；`memory` 忽略并 warning；出线句柄按分类 id 匹配（也兼容描述或唯一分类的空句柄） | `query_variable_selector`、`classes`（保留 id/顺序）、`instruction`、占位 `model`（`dsh-default`，completion_params）、`vision`、可选 `model_selector`；Edge 保留分类 id 句柄 | provider/model 不导入；memory；文件变量/vision 选择器不迁移；非单一引用的输入导出为 `sys.query`；不支持的 completion 参数 warning；未连接出线的分类运行时失败 |
| `parameter-extractor` | `parameter-extractor` | `query`（兼容 `query_variable_selector`）→ 输入模板；`parameters` 的 `name`/`type`/`description`/`required`/`options` → 提取参数（`bool`→`boolean`；`select`→`string`+枚举；非法/重复名称或未知类型按项跳过并 warning；空描述兜底）；`instruction` 转换变量引用；`completion_params` 保留 `temperature`/`max_tokens`/`reasoning_effort`；`model_selector` 双向；`vision` 只保留启用状态与 detail；`reasoning_mode=function_call` 降级为提示词模式并 warning；`memory` 忽略 | `query` 选择器、`parameters`（带枚举的字符串写 `select`+`options`）、`instruction`、占位 `model`、`reasoning_mode: 'prompt'`、`vision`、可选 `model_selector` | provider/model 不导入；函数/工具调用模式未实现（降级提示词）；memory；文件变量/vision 选择器不迁移；非单一引用的输入导出为 `sys.query`；不支持的 completion 参数 warning |
| `variable-aggregator` | `variable-aggregator` | `variables`（选择器数组）→ 引用列表；`output_type` → 输出类型提示（未知→`any` warning）；`advanced_settings.group_enabled` + `groups[]`（`group_name`/`output_type`/`variables`/`groupId`）→ 分组；空/无效选择器跳过 warning，空组名兜底 `GroupN`，无可用变量的分组跳过 | `output_type`、`variables` 选择器数组；有分组设置时写 `advanced_settings`（`group_enabled`、`groups`，保留 `groupId`）；非单一引用候选跳过 warning | 单路径引擎用引用软解析模拟多路汇合；`output_type` 仅提示不保真；主输出取第一命中分组为本插件适配；分组名/变量变更不自动改写下游引用；全部未命中时节点成功但无输出字段 |
| `document-extractor` | `document-extractor` | `variable_selector` → 本地路径来源模板（Start/`sys.query`→`{{input}}`，节点字段→引用）；`['sys','files']`/空/无法映射→空来源并 warning；`is_array_file:true` → 忽略并 warning；所有映射都 warning 说明文件变量不迁移 | `variable_selector`（单一来源引用）或空选择器；`is_array_file:false`；文件变量模型不可互通，需 Dify 侧重选 | 无 File/Array[File] 变量，只能读本地路径；支持格式少于参考实现（无 DOC/XLS/PPT/ODT/EPUB/EML/MSG/OCR）；输出形态按单路径/JSON 路径数组决定 |
| `list-operator` | `list-operator` | `variable` → `listSource`（要求 JSON 数组文本，warning）；`var_type`/`item_var_type` 推断 `listItemType`（无法推断/`array[object]` 回退 string warning）；`filter_by.conditions[]`（`comparison_operator`/`key`/value 转文本，多条件全部保留，未知运算符回退 contains warning）；`extract_by`/`order_by`/`limit` 映射，缺失 limit size 启用时按 -1 warning | `variable`（单一引用）或空；`var_type: array[<type>]`、`item_var_type`；`filter_by`（数字/字符串值文本、布尔值 bool、文件枚举 in/not in 数组）、`extract_by`、`order_by`、`limit`；多条件 warning 编辑器可能只显示第一条 | 无原生数组类型，输入为 JSON 文本；元素类型由 Studio 人工选定；文件元素为简化 JSON 对象；空 first/last 为 `''`；非单一引用来源导出空选择器 warning |
| `code` | `code` | `code_language`：`python3`→`python`、`javascript`→`javascript`（其他值 warning 后按 python）；`code` 原样 | `python`→`python3`、`javascript`→`javascript`；`variables: []`、`outputs: {}` | Dify `variables`（输入变量声明）丢弃——DSH 契约为 `main(inputs)`，`inputs` 固定 `{input, vars, nodes}`，与 Dify 的 `main(*args, **kwargs)` 不同；`outputs` 声明丢弃（DSH 由返回对象自动派生字段） |
| `http-request` | `http` | `method`（小写→大写）、`url`、`headers`（`"Key: Value"` 多行字符串或 `[{key,value}]`）、`authorization`（bearer/basic/custom → `Authorization` header）、`params`（`key:value` 行 → 并入 URL 查询串）、`body`（`json`/`raw-text` 字符串直用；form-data/x-www-form-urlencoded 序列化为 `k=v&...`；binary 置空）、`timeout`（取 connect/read/write/max_* 最大值；≤120 视为秒×1000，否则视为毫秒；限制 1000–120000ms） | `method` 小写、`url`、`headers` 数组、`body:{type:'json'|'raw-text'|'none', data}`、`timeout:{connect,read}`（毫秒）、`authorization:{type:'no-auth'}` | `ssl_verify`、body 文件字段、form-data 的 multipart 语义、params 独立字段（已并入 URL） |
| `if-else` | `if-else` | 新格式 `cases[0]`（`logical_operator`+`conditions`）或旧格式 `conditions`+`logical_operator`；运算符双向映射（见下）；出线句柄 `true`/`false` 或 case_id | 单个 case（`case_id:'true'`）+ 映射回 Dify 运算符 | **多 case 有损**：仅第一个 case → `true` 分支，其余 case 出线按 `false`（可能多条 false 出线，运行时报错并 warning）；右值只能是常量（引用按字面文本保留并 warning）；`in`/`not in`/`all of`/`exists` 等运算符不支持（warning 后按 `equals`） |
| `template-transform` | `template-transform` | `template` 原样（引用转换）；`variables` 声明丢弃（引用已在模板文本中） | `template` + `variables: []` | 变量声明元数据 |
| `variable-assigner` | `variable-assigner` | 旧版 `items`：仅 `variable_selector:['sys',name]` 的项 → `{name, value}`；`input_type:'variable'` 时 `value_selector` → `{{#...#}}` 引用；`conversation.*` 等其他目标跳过并 warning；新版 `advanced_settings` 格式不支持（warning，赋值列表为空） | `items`：`variable_selector:['sys',name]`，纯引用 → `input_type:'variable'`+`value_selector`，否则 `input_type:'constant'` | 新版 `advanced_settings.groups` 格式；混合常量与引用的值（按常量文本导出） |
| `answer` | `answer` | `data.answer` 经 `convertImportText` 转换变量引用（`{{#sys.query#}}` → `{{input}}` 等）；缺失/空 → `{{input}}`；`variables` 声明丢弃（非空 warning） | `answer` 模板 + `variables: []` | Dify 变量声明；Chatflow 运行时行为；多 Answer/无 End 的 Dify 兼容性 |
| `knowledge-retrieval` | `knowledge-retrieval` | `knowledgeBaseId: ''`（Dify dataset_ids 无法映射，需重绑并 warning）；`query: '{{input}}'`（selector 非 `['sys','query']`/空时 warning）；`topK` 取 `multiple_retrieval_config.top_k` 或 `single_retrieval_config.top_k`（clamp 1–10）；`scoreThreshold` 取对应 `score_threshold`；reranking/weights 等忽略并 warning | `dataset_ids: []`、`query_variable_selector: ['sys','query']`、`retrieval_mode: 'multiple'`、`multiple_retrieval_config: {top_k, score_threshold, reranking_enable:false, reranking_mode:null, weights:null}` | 本地知识库与 Dify 数据集不互通（需重绑）；自定义查询模板不保留；reranking/weights/多知识库选择 |
| `end` | `end` | `outputs` 映射为命名输出变量：`variable` → `name`、`value_selector` → 模板引用、`value_type` → 类型；非法变量名、重复名称、缺少或无法映射的选择器按项 warning 后跳过 | `outputs` 由输出变量生成（`variable` / `value_selector` / `value_type`）；无输出变量时为空数组；非单一引用无法导出为选择器，逐项 warning 忽略 | 非单一引用/复杂表达式的输出只能保留在 Studio 工作流中 |
| `iteration` | `iteration` | 读取 `iteration` 字段与子节点：`parentId`/`data.iteration_id` → `containerId`；跳过合成的 `iteration-start`；子节点间边消费为 `bodyOrder`（顶层仅保留迭代节点入/出线）；`iterator_selector`→`iteratorSource`（`sys.query`/开始变量→`{{input}}`）；`output_selector`→`outputNodeId`+`outputField`；`is_parallel`/`parallel_nums`/`error_handle_mode`/`flatten_output` 直接映射；`iterator_input_type`/`output_type` 存入节点元数据 | `start_node_id`（新生成 `iter_start_<id>`）、`iterator_selector`、`output_selector`、`iterator_input_type`/`output_type`、`is_parallel`、`parallel_nums`、`error_handle_mode`、`flatten_output`；子步骤按普通节点导出并加 `parentId`、`data.iteration_id`、`data.isInIteration`；另生成 `iteration-start` 子节点与顺序子连线 | 仅线性子步骤：迭代体内的分支、问题分类器、嵌套迭代/循环及显式连线不支持；含不支持子节点时导入失败（`DIFY_DSL_INVALID`），分支子节点会被线性化并 warning；输入/输出类型元数据缺失时导出按 `array[string]` 占位；Studio 的 `{{input}}` 输入导出为 `sys.query`，Dify 侧需绑真实数组变量 |
| `loop` | `loop` | 读取 `loop_count`（1–100，越界/非整数保留并 warning 后钳制）、`loop_variables`（名称、8 种类型、常量/变量初值）、`break_conditions`（最多 20 条，左值必须为单一引用）、`logical_operator`；跳过合成的 `loop-start`；以 `parentId`/`loop_id` 收集循环体子节点，子节点间边消费为线性 `bodyOrder`；`loop-end` 子步骤映射为内部步骤；`sub_variable_condition`、`error_handle_mode` 忽略并 warning | `start_node_id`（新生成 `loop_start_<id>`）、`loop_count`、`loop_variables`、`break_conditions`、`logical_operator`；子步骤按普通节点导出并加 `parentId`、`data.loop_id`、`data.isInLoop`、`data.isInIteration:false`；另生成 `custom-loop-start`（`data.type:'loop-start'`）子节点与顺序子连线 | 仅线性子步骤：循环体内的分支、嵌套循环/迭代及显式连线不支持，分支结构线性化并 warning，含不支持子节点时导入可能失败；`break_conditions` 仅支持左值单引用、右值按常量文本，`sub_variable_condition` 不迁移；`loop_round`/`loop_index`/`completed_reason` 为 Studio 扩展，不导出；`variable-assigner` 目标需为 `sys.*` 或当前循环变量；循环变量初值导出为单引用。详见 [LOOP-NODE.md](./LOOP-NODE.md) |
| `loop-end`（Studio 内部步骤） | `loop-end`（不在节点面板） | 作为循环体的内部步骤导入（也可识别 Dify 数据中 `type:'loop-end'` 的 `custom` 节点）；导出为 `custom-simple` 占位节点 | `custom-simple`，保留节点 id/title/位置，`data.type:'loop-end'` 位于循环体内 | Dify 没有独立的 loop-end 语义；导出后的占位步骤需在 Dify 侧改用 `break_conditions` 或人工调整才能保持提前跳出行为；在循环体之外不合法 |
| `human-input` / `human-input-v2` | `human-input` | 读取 `form_content`、`inputs`（段落/单选/文件/文件列表）、`user_actions`、`timeout`、`timeout_unit`；动作 id 作为出线句柄，标题/`__timeout` 等回退或跳过并 warning；`delivery_methods`、v2 收件人/消息模板/调试通道不迁移并 warning；字段变量默认值/常量选项转换 | 写 Dify `human-input` v1 表单字段、`form_content`、`user_actions`、超时；段落常量/变量默认值、单选常量选项、文件/文件列表占位配置；动作分支句柄保留 | 仅本地表单：外部投递/v2 渠道、真实文件上传、变量单选选项、`__timeout` 自动分支与 Studio 暂停/渲染扩展不完整往返；文件字段在 Dify 侧需重配上传；详见 [HUMAN-INPUT.md](./HUMAN-INPUT.md) |
| `tool` | `tool`（仅 Studio→Dify 占位导出） | **跳过**：Dify 工具市场/凭据/参数 Schema 无法安全迁移为 DSH Agent 桥接；删除节点与相关边，写入 `warnings` 与 `skippedNodes` | 占位 Dify `tool`：`provider_id:'dsh-agent'`、`provider_type:'builtin'`、`provider_name:'DSH Agent'`、`tool_name:'agent'`、`tool_label:'DSH Agent (placeholder)'`、空 `tool_parameters`/`tool_configurations`、`tool_node_version:'2'`；保留已启用的错误处理；Prompt/preset/cwd/工具提示/模型覆盖不回写，Dify 侧需重配 | Dify 工具运行时、工具市场、凭据、参数 Schema、文件/JSON 输出、可运行往返 |
| 其他（`agent-v2` 等 trigger…） | — | **跳过**：删除节点与相关边，写入 `warnings` 与 `skippedNodes` | 不产生 | 整个节点语义 |

`assigner`（variable-assigner 的旧别名）也被接受。

> **问题分类器分支**：`classes[].id` 同时是出线 `sourceHandle`。导入/导出保持分类顺序与 id 不变；导入时若重写了非法/重复 id，会把指向旧 id 的出线同步映射到新 id。未连接的分类会写入 warning，命中时运行时返回 `INVALID_GRAPH`。详见 [QUESTION-CLASSIFIER.md](./QUESTION-CLASSIFIER.md)。

> **参数提取器**：导入/导出保留参数顺序、类型、必填与枚举选项；模型响应校验和 `__is_success`/`__reason`/`__usage` 语义见 [PARAMETER-EXTRACTOR.md](./PARAMETER-EXTRACTOR.md)。

> **变量聚合器**：`variables` 在导出/导入时按 `ValueSelector` 往返；分组模式下 End 节点通常以 `[nodeId, group_name, 'output']` 引用分组输出。Studio 侧字段为 `<分组名>.output`，并在步骤字段中保留；多入线汇合仍按单路径执行。详见 [VARIABLE-AGGREGATOR.md](./VARIABLE-AGGREGATOR.md)。

> **文档提取器**：Dify 的 File/Array[File] 变量由 Studio 的本地路径/JSON 路径数组来源替代；`sys.files` 无法迁移。支持格式与 Python 依赖见 [DOCUMENT-EXTRACTOR.md](./DOCUMENT-EXTRACTOR.md)。

> **列表操作符**：Studio 用 JSON 数组文本和显式元素类型替代 Dify 的数组 Segment；`var_type`/`item_var_type` 仅作导入推断并重新导出。多条件会全部往返；Dify 编辑器可能只显示第一条。详见 [LIST-OPERATOR.md](./LIST-OPERATOR.md)。

> **工具节点**：DSH 中通过真实 Agent 工具循环运行，不是 Dify provider/tool 调用；Dify `tool` 导入跳过，Studio 工具节点导出为不可运行的 `tool` 占位。详见 [TOOL-NODE.md](./TOOL-NODE.md)。

> **迭代节点**：仅迁移线性顺序子步骤；Dify 的 `iteration-start` 是合成节点（导入时跳过，导出时生成），子步骤归属与顺序通过 `parentId`、`iteration_id` 与子连线表达。分支/嵌套/循环迭代体不完整支持，详见 [ITERATION-NODE.md](./ITERATION-NODE.md)。

> **循环节点**：仅迁移线性顺序子步骤；Dify 的 `loop-start` 是合成节点（导入时跳过，导出时生成），子步骤归属通过 `parentId`/`loop_id` 表达，循环变量与 break 条件双向映射；`loop-end` 是 Studio 内部步骤，导出为 `custom-simple` 占位。分支/嵌套不完整支持，详见 [LOOP-NODE.md](./LOOP-NODE.md)。

> **错误处理（Block C）**：`llm`/`code`/`http-request`/`agent` 的 `retry_config`（`retry_enabled` 或旧 `enabled`、`max_retries`、`retry_interval`、`exponential_backoff`）、`error_strategy`（`default-value`/`fail-branch`）与 `default_value[]` 双向映射；Studio 工具节点导出时保留同样的错误处理字段（Dify `tool` 导入仍跳过）。HTTP 默认值键 `body`/`status_code`/`headers` ↔ 插件 `text`/`status`/`headers`，默认值类型保留、运行时按文本处理。`fail-branch` 出线保留；详见 [ERROR-HANDLING.md](./ERROR-HANDLING.md)。

> **模型变量（Block E）**：`workflow.environment_variables` 中 `value_type:'llm'` 的条目与插件 `environmentVariables` 双向映射（`value.name` ↔ 内部 `model`；`completion_params.{temperature,max_tokens,reasoning_effort}` 双向）；LLM 节点的 `model_selector:['env', 名称]` 与 `modelSelector` 双向映射。非 LLM 类型环境变量导入时 warning 跳过；未知 completion 参数 warning 忽略。导出总带 `environment_variables` 列表（可为空）。详见 [MODEL-VARIABLES.md](./MODEL-VARIABLES.md)。

> **Jinja2 提示模板（Block F 部分）**：LLM `prompt_template` 的 `edition_type:'jinja2'`、`jinja2_text` 与插件 `promptMessages[].editionType`/`jinja2Text` 双向映射；`prompt_config.jinja2_variables[]` 的 `{variable,value_selector}` 与插件 `jinja2Variables[]` 的 `{name,value}` 双向映射。导入时非法/重复/缺失 selector 的变量 warning 跳过；导出时非单一引用的映射 warning 忽略。`jinja2_text` 源码原样往返，不做引用转换。详见 [JINJA2.md](./JINJA2.md)。

## 运算符映射（import / export 双向）

| Dify | Studio | | Dify | Studio |
|---|---|---|---|---|
| `contains` | `contains` | | `empty` / `is null` | `isEmpty` |
| `not contains` | `notContains` | | `not empty` / `is not null` | `isNotEmpty` |
| `start with` | `startsWith` | | `>` | `gt` |
| `end with` | `endsWith` | | `<` | `lt` |
| `is` / `=` | `equals` | | `≥` | `gte` |
| `is not` / `≠` | `notEquals` | | `≤` | `lte` |
| `in` / `not in` / `all of` / `exists` / `not exists` | 不支持 → warning + `equals` | | | |

## 变量引用转换

Import（Dify → Studio）：

| Dify 写法 | Studio 写法 |
|---|---|
| `{{#sys.query#}}` | `{{input}}` |
| `{{#<startNodeId>.<var>#}}`（开始节点输出变量） | `{{input}}` |
| `{{#sys.<name>#}}`（其他 sys 变量） | `{{#vars.<name>#}}`（假定由变量赋值节点写入；与 export 互为逆操作） |
| `{{#<nodeId>.<field>#}}` | 原样保留（DSH 简写语法相同） |
| 无法映射（如 `sys.files`） | 按原样保留 + warning（运行时会报 `VARIABLE_NOT_FOUND`） |

Export（Studio → Dify）：`{{input}}` → `{{#sys.query#}}`；`{{#vars.<name>#}}` → `{{#sys.<name>#}}`；`{{#nodes.<id>.<field>#}}` → `{{#<id>.<field>#}}`；其余保留。

> 约定：Dify 侧变量赋值写入 `sys.<name>`，DSH 侧对应 `{{#vars.<name>#}}`；`sys.query` 对应 `{{input}}`。这样 export→import 可无损还原引用。

## 信封与句柄

- Import 容错：版本 0.1.0–0.7.0 均可（不依赖单一版本）；`version` 缺失按 0.1.0 处理；节点字段缺省容错；`data.type` 缺失时回退 `node.type`。
- Export 输出：`{version:'0.7.0', kind:'app', app:{name, mode:'workflow'}, workflow:{environment_variables:[...], graph:{nodes,edges}}}`；节点 `type:'custom'`、`data.type` 用 Dify 类型名（`http` → `http-request`）；LLM 变量模式节点额外带 `model_selector:['env', 名称]`。
- 句柄：Dify 非 if-else 边的 `source`/`target`/空/省略句柄 → `out`/`in`；异常分支边 `fail-branch` 在源节点启用 `fail-branch` 策略时保留，否则删除并 warning；if-else 边 `true`/`false` 或第一个 case_id → `true`，其余 → `false`。
- 节点 id：尽量保留原 id（含 `.`/空格等非法字符或为空时清理为 `[A-Za-z0-9_-]` 并去重，边与文本中的变量引用同步改写，附 warning）。边 id 保留，重复/缺失时重生成。
- 跳过节点后：删除引用它的边；若 resulting 图缺 start 或没有任何终端（End/Answer）或无支持节点 → 抛 `DifyDslError`（带 code）；缺入线/缺出线/条件分支句柄不全等结构问题写入 `warnings`（不阻断导入，运行时会给出明确错误）。

## 已知限制

1. **不是 Dify 的通用 DAG 调度器**：DSH 引擎是确定性路径遍历（唯一 start、至少一个终端 End/Answer、普通节点单出线、if-else 恰好 true/false 各一条）。导入的复杂 Dify 图（多分支合并、迭代分支、并行等）可能结构合法但运行受限。
2. LLM 的 Dify 模型配置不导入（DSH 用默认路由）；export 的 provider/model 为占位 `dsh-default`。提示消息的角色/顺序与 temperature/max_tokens/reasoning_effort 已双向映射；top_p、frequency penalty、presence penalty、stop 等 DSH 不可用参数导入时 warning 忽略。structured_output_enabled/structured_output.schema 双向映射；导入后在 DSH 侧以提示词回退 + 本地校验执行（DSH 无原生 response_format），AI 生成 Schema 与模型能力标记不迁移。retry_config/error_strategy/default_value 与异常分支出线已双向映射（见上）；Jinja2 消息（`edition_type`/`jinja2_text`）与 `prompt_config.jinja2_variables` 已双向映射（见上）；`context.variable_selector` 与知识检索 `result` 已双向映射（见上）。
3. 多 case 条件分支有损（见支持矩阵）。
4. Code 节点契约不同：Dify `main()` 接收 `**kwargs` 展开的变量；DSH `main(inputs)` 接收 `{input, vars, nodes}`。导入的代码若按 Dify 签名写，运行时会失败（需在 DSH 中改写）。
5. HTTP：DSH 不跟随重定向、禁止私网/内网地址（SSRF 边界）；导入/导出均提醒。timeout 秒/毫秒启发式：≤120 视为秒。
6. 不处理 Dify 的 `features`、conversation variables、文件类型变量；environment variables 仅映射 LLM 类型，Jinja2 仅映射提示消息与 `prompt_config.jinja2_variables`（见上）。
7. 导入结果不保证可运行（只保证 `normalizeWorkflow` 合法 + start/end 存在）；结构性问题以 warnings 提示。
8. Answer 节点只映射模板与图结构；Dify Chatflow 的 `variables` 声明、流式回答等不迁移（人工输入由 [HUMAN-INPUT.md](./HUMAN-INPUT.md) 的节点映射单独支持）；多 Answer、无 End 的工作流在 Dify 侧兼容性未验证。
9. 知识检索节点仅映射 TopK/阈值与结构：Dify `dataset_ids` 不映射到本地知识库（需在 DSH 重新选择），自定义查询模板导出为 `sys.query` 占位，reranking/weights 丢弃；多知识库/dataset 组合不迁移。
10. **异常处理差异**：Dify 0.10.0 的 Graphon 仅使用固定间隔重试，不使用 `exponential_backoff`（插件按 DSL/文档实现并执行）；插件不重试取消与 400 配置错误；没有独立「备用模型」字段（可用 fail-branch 接另一 LLM 节点）；`error_type` 为插件错误码；默认值在插件内部以字符串传递，`array[file]` 仅文本保留。
11. **环境变量仅 LLM 类型**：string/number/secret 环境变量与 `{{#env.NAME#}}` 模板引用未实现，导入时非 LLM 类型 warning 跳过；Dify 的 provider/model 名称按原样保留，DSH 目录不同时需重新选择；节点静态模型在变量模式下仍以 `dsh-default` 占位导出，Dify 以环境变量中的模型为准；Agent 节点不支持 `model_selector`。
12. **Jinja2 差异**：导入/导出的 Jinja2 源码原样保留，渲染使用 Nunjucks 而非 Python Jinja2，过滤器/测试与错误细节可能不同（见 [JINJA2.md](./JINJA2.md)）；映射支持单引用 selector，Dify 中无法映射或非法/重复变量导入时 warning 跳过；`prompt_config` 中除 `jinja2_variables` 外的字段、文件变量不迁移。
13. **上下文与引用差异**：`context` 文本注入与 LLM `citations` 字段已实现（见 [CONTEXT-CITATIONS.md](./CONTEXT-CITATIONS.md)）；`citations` 来自被引用知识检索节点的 `sources`，不是 Dify 的 `retriever_resources` SSE 事件；不支持文件/图片/对象数组上下文；知识检索 `dataset_ids` 仍需重绑；Jinja2 消息不自动替换 `{{#context#}}`。
14. **视觉差异**：LLM `vision.enabled`/`configs.detail` 双向映射；DSH 使用本地图片路径经附件服务发送图片，Dify 启动文件变量/运行前上传/文件选择器不迁移（导入 warning，导出使用 `['sys','files']` 选择器占位并 warning）；仅支持图片，不支持通用文件/文档内容块；`detail` 不影响 DSH 运行时（见 [VISION.md](./VISION.md)）。
15. **迭代差异**：Dify iteration 的任意子图无法完整迁移，Studio 仅支持线性普通子步骤；分支迭代体导入时会线性化（含 `if-else`/问题分类器等不支持子节点时校验失败）；嵌套迭代/循环及显式 body 连线不保留；`iterator_selector` 映射为 JSON 数组文本模板，`sys.query`/开始变量导出为 `sys.query` 占位；输入/输出数组类型只作元数据，缺失时导出为 `array[string]`；子步骤以文本/JSON 读取字段，子节点实时流式事件不逐条发送；真实运行中迭代调度、错误策略与 Dify 行为可能不同。详见 [ITERATION-NODE.md](./ITERATION-NODE.md)。
16. **循环差异**：Dify loop 的任意子图无法完整迁移，Studio 仅支持线性普通子步骤或 `loop-end`；分支循环体会被线性化，含 `if-else`/问题分类器等不支持子节点时导入可能失败；嵌套循环/迭代与显式 body 连线不保留；`sub_variable_condition`、`error_handle_mode` 不导入；循环变量初值仅支持常量或单一引用；`loop_round`/`loop_index`/`completed_reason` 与 Studio 的 `loop-end` 提前跳出属于本地扩展，导出后 Dify 侧需改用 `break_conditions` 并核对循环变量类型/条件；循环节点不做首轮前终止预检。详见 [LOOP-NODE.md](./LOOP-NODE.md)。
17. **人工介入差异**：Dify Human Input 的投递渠道（WebApp/Email/Slack/Teams 等）和 v2 收件人/消息模板/调试通道不迁移；Studio 只在本地运行面板提供表单。问卷字段支持段落/单选/文件/文件列表，单选仅支持常量选项，文件仅存本地路径文本而不上传；Dify `__timeout` 自动分支不导出/不执行，Studio 在提交时惰性检查过期并报 `HUMAN_INPUT_EXPIRED`；动作与普通字段可往返，`__action_id`/`__action_value`/`__rendered_content` 为插件扩展输出，不导出。详见 [HUMAN-INPUT.md](./HUMAN-INPUT.md)。

18. **定时触发器差异**：Dify trigger-schedule 与 Studio 一样用 Cron/可视化计划、IANA 时区和空输入，但 Dify 的启用状态属于发布后的独立 trigger；Studio 将 `scheduleEnabled` 存在节点中且**不导出**，保存即同步计划，导出的 Dify 侧需在发布后重新启用并核对触发器配置。Dify 的配额、分布式 poller、trigger log、租约/补跑与多 trigger 组合不迁移；Studio 计划状态/手动运行扩展字段仅保存在本地。详见 [SCHEDULE-TRIGGER.md](./SCHEDULE-TRIGGER.md)。
19. **集成触发器差异**：Dify `trigger-plugin` 依赖插件 provider 订阅和事件回调投递，Studio 只保留 provider/事件/订阅/插件元数据用于 DSL 往返，不调用 provider、不创建订阅，也不接收外部回调；本地事件改由 `/integration-event` 注入，Inspector 可用 Schema 示例负载「模拟事件」。`event_parameters` 在 Dify 中是带类型的表单参数定义，Studio 导入时统一取 `value` 作为静态默认值（非 `constant` 只 warning），导出时固定包装为 `constant`；`output_schema` 仅用于 Studio 顶层字段校验和示例负载生成，不实现完整 JSON Schema；`event_configurations` 原样保留但不参与本地校验；provider 订阅状态、投递/签名/重试、事件启用状态与 Dify 触发器日志不迁移。详见 [INTEGRATION-TRIGGER.md](./INTEGRATION-TRIGGER.md)。

20. **Webhook 触发器差异**：Dify `trigger-webhook` 通过公网生成的 `webhook_url`/`webhook_debug_url` 与事件认证接收 HTTP；Studio 迁移方法、Content-Type、Header/查询/请求体参数、响应状态/响应体与 `async_mode`，但入口改为 DSH 本地认证路径 `/workflow-canvas/webhook/<appId>/<nodeId>`，Dify 的 webhook URL、独立 token/签名与外部可达性不迁移。Dify 的 `variables` 声明与内部 `timeout` 不导出；`async_mode=false` 是 Studio 本地同步调试扩展，Dify 只支持异步（导入/导出会 warning）。文件上传在 Studio 不落盘、不产生 Dify File 变量，只输出含 base64 的 JSON 元数据；请求体上限 2 MB。详见 [WEBHOOK-TRIGGER.md](./WEBHOOK-TRIGGER.md)。

## 测试

`tests/dify-dsl-smoke.mjs`（esbuild 打包本模块后 import 验证）：

```
node tests/dify-dsl-smoke.mjs
```

覆盖：全节点类型 import（含 tool 跳过与边清理）、字段映射与 warnings、export 信封结构、roundtrip 关键字段、export→import 再导出结构稳定、多 case/旧版 if-else/旧版 headers/数字 timeout/点号 id 清理、全部错误码路径；retry_config/exponential_backoff、error_strategy、default_value、fail-branch 出线、HTTP 默认值键/类型映射（Block C）；环境变量 LLM 类型与 model_selector 往返、非 LLM 类型/未知参数的 warning（Block E）；Jinja2 消息 `edition_type`/`jinja2_text` 与 `prompt_config.jinja2_variables` 往返、缺失 selector 的 warning（Block F 部分）；LLM `context.variable_selector` 与知识检索 `result` 往返、启用但缺少上下文占位符的 warning（Block D）；LLM `vision` 启用/detail 往返、文件变量选择器不迁移的 warning（Block F 视觉部分）；Studio 工具节点占位导出字段、错误处理透传与 warning；迭代节点导入（`iteration-start`/`parentId`/body 边消费）、字段映射、导出合成 start 与顺序边、warning 与往返；循环节点导入（`loop-start`/`loop_id`/body 边消费、`loop_variables`/`break_conditions`/`logical_operator`、循环目标赋值）、导出合成 loop-start 与顺序边、`loop-end` 占位导出、warning 与往返；人工介入导入（字段/默认值/选项/动作/超时、delivery 与 v2 warning、动作出线映射与标题回退）、导出、文件占位 warning、往返与 `human-input-v2` 兼容；定时触发器导入（可视化/Cron 字段、根出线 `source` 映射）、导出、启用开关 warning、Cron 模式往返与不导出扩展状态。集成触发器导入（provider/事件/订阅/插件元数据、常量事件参数与非 constant 类型 warning、输出 Schema 与事件配置、根节点 source 出线映射）、导出（trigger-plugin 元数据、event_parameters 常量包装、订阅回调不迁移 warning）、往返核对元数据与参数，以及无 Start 时作为根节点通过导入校验。Webhook 触发器导入（方法大小写、Header 原始名、查询/请求体参数类型、async_mode、状态码、响应体、webhook_url 不迁移 warning、根连线）、导出（trigger-webhook 字段与 warning）、往返及 async_mode=false 的同步/异步差异 warning。

## Host / Client 集成（2026-12-28，lead 接入）

- Host `src/host/http.ts`：
  - `POST /workflow-canvas/import-dsl`，body `{ args: { dsl } }` → `{ workflow, warnings, skippedNodes? }`（不落盘）；
  - `POST /workflow-canvas/export-dsl`，body `{ args: { workflow?, id?, saveToFile? } }` → `{ dsl, warnings, path? }`；
    `saveToFile: true` 时以 `yaml` 序列化写到 `$DSH_HOME/workflow-canvas/exports/<appName>-<timestamp>.dify.yml` 并返回绝对路径。
- Client：工具栏「导入 DSL」用原生文件选择器读取 `.yml/.yaml/.json`，`yaml.parse` 后调用 import API，替换画布并标为未保存；「导出 DSL」调用 export API（`saveToFile: true`），在底部状态显示导出路径，warnings 显示在顶部 banner。
- 真实 GUI 验证：导出默认工作流得到 `version: 0.7.0` 的 YAML 文件；导入 `docs/examples/sample.dify.yml` 后运行输出 `Imported: hello from dify`。

## Agent 节点映射（2026-12-29 追加）

- Studio `agent` → Dify `agent` 节点占位导出：写入 `prompt_template`（system/user）与空的 `agent_strategy_*` / `agent_parameters` / `tools`，并 warning 提示 Dify 侧需重新配置策略与工具。
- Dify `agent` → Studio `agent` 简化导入：`prompt_template` 的 system/user 合并为 `systemPrompt`/`prompt`（无 user 时 prompt 用 `{{input}}`）；Dify 的 Agent 策略、工具与模型丢弃并 warning；presetId/cwd 不映射（由 DSH 侧配置）。
- 此前支持矩阵中“其他（含 agent）跳过”的说明以本节为准；`dify-dsl-smoke` 的 8 类节点基础用例仍通过。

## 工具节点映射（2026-12-30 追加）

- Studio `tool` → Dify `tool` 占位导出：`provider_id:'dsh-agent'`、`provider_type:'builtin'`、`provider_name:'DSH Agent'`、`tool_name:'agent'`、`tool_label:'DSH Agent (placeholder)'`、空 `tool_parameters`/`tool_configurations`、`tool_node_version:'2'`；保留此节点启用的错误处理字段，并 warning 提示 Dify 侧需重新选择真实工具、配置参数与凭据；任务 Prompt、System Prompt、preset、cwd、工具提示与模型覆盖不会回写。
- Dify `tool` → Studio：仍整体跳过（不创建 Studio 工具节点），删除相关连线并写入 `warnings`/`skippedNodes`。Dify 工具市场、provider/tool_name 解析、凭据来源与参数 Schema 无法安全映射为 DSH Agent 桥接；生成一个可能调用不同工具的节点比跳过更危险。
- 因此该映射是“Studio→Dify 占位导出、Dify→Studio 跳过”的单向有损关系，不构成可运行往返。`dify-dsl-smoke` 继续断言 Dify `tool` 导入跳过，并新增导出占位字段、错误处理透传与 warning 断言。详见 [TOOL-NODE.md](./TOOL-NODE.md)。

## 迭代节点映射（2026-12-30 追加）

- Dify `iteration` → Studio `iteration`：`parentId`（兼容 `data.iteration_id`/`data.container_id`）→ `containerId`；`iteration-start` 合成子节点被跳过，其出边用于确定子步骤起点；迭代体子节点之间的边被消费为线性 `bodyOrder`，不作为 Studio 顶层边保留。`iterator_selector` → `iteratorSource`；`output_selector` → `outputNodeId` + `outputField`；并行/错误模式/拍平/类型元数据直接映射。`bodyOrder` 的主链路按迭代起始边、子节点出边顺序推导，分支/不可达子节点会 warning 后按线性顺序补齐。
- Studio `iteration` → Dify `iteration`：写入上述字段，并新生成 `iter_start_<id>` 合成 `iteration-start` 子节点（`type: custom-iteration-start`，`data.type: iteration-start`）；每个子步骤按普通节点导出并附加 `parentId`、`data.iteration_id`、`data.isInIteration`；生成 `iteration-start → 第一子步骤 → …` 的顺序边（Dify 风格 `source`/`target` 句柄）。Studio 缺少输入/输出数组类型时按 `array[string]` 占位并 warning；`{{input}}` 来源导出为 `sys.query`，Dify 侧需绑真实数组变量。
- 该映射仅支持线性顺序迭代体：Dify 迭代体内的 `if-else`、`question-classifier`、嵌套迭代/循环或终端子节点无法完整迁移（导入校验会失败）；分支结构不保留。Dify 的 `loop` 节点见下一节循环节点映射。详见 [ITERATION-NODE.md](./ITERATION-NODE.md)。

## 循环节点映射（2026-12-30 追加）

- Dify `loop` → Studio `loop`：`parentId`（兼容 `data.loop_id`/`data.container_id`）→ `containerId`；`loop-start` 合成子节点被跳过，其出边用于确定循环体起点；循环体子节点之间的边被消费为线性 `bodyOrder`，不作为 Studio 顶层边保留。`loop_count` → `loopCount`（1–100，越界/非整数 warning 后钳制）；`loop_variables` → `loopVariables`（合法且唯一的变量名；8 种类型；常量按类型解析；变量模式仅接受单一选择器）；`break_conditions` → `breakConditions`（最多 20 条；`sub_variable_condition` 忽略并 warning）；`logical_operator` → `breakLogic`；`error_handle_mode` 忽略并 warning。
- Studio `loop` → Dify `loop`：写入 `start_node_id`（新生成 `loop_start_<id>`）、`loop_count`、`loop_variables`、`break_conditions`、`logical_operator`；每个子步骤按普通节点导出并附加 `parentId`、`data.loop_id`、`data.isInLoop:true`、`data.isInIteration:false`；另生成 `custom-loop-start`（`data.type:'loop-start'`）合成子节点与 `loop-start → 第一子步骤 → …` 的顺序边。循环变量常量按 var_type 写回数字/布尔/JSON；变量模式写唯一 selector；非单一引用 warning 并以空数组占位。
- Studio 内部步骤 `loop-end` 导出为 Dify `custom-simple` 占位节点，导入时仍识别为 `loop-end`；Dify 没有该步骤的原生提前跳出语义，Dify 侧需改用 `break_conditions` 或人工调整。`loop_round`/`loop_index`/`completed_reason` 属于 Studio 扩展，不导出。
- 循环体内的 `variable-assigner`：导入时目标选择器可为 `['sys', 名称]` 或 `[父循环 id, 循环变量名]`，后者生成同名赋值；导出时若目标名匹配父循环变量，写为 `[父循环 id, 名称]`，否则写 `['sys', 名称]`。赋值值仍遵循单来源规则（常量文本或单一 selector）。
- 该映射仅支持线性顺序循环体：Dify 循环体内的 `if-else`、`question-classifier`、嵌套迭代/循环等无法完整迁移（分支结构线性化并 warning，含不支持子节点时导入可能失败）；不支持 `sub_variable_condition`、`error_handle_mode`；不导出 Studio 扩展字段。详见 [LOOP-NODE.md](./LOOP-NODE.md)；`dify-dsl-smoke.mjs` 覆盖循环导入、循环目标赋值、loop-start/loop-end 子节点、导出与往返。

## 定时触发器映射（2026-12-30 追加）

- Dify `trigger-schedule` → Studio `trigger-schedule` 根节点：读取 `mode`（visual/cron）、`frequency`、`cron_expression`、`visual_config`（`time`/`weekdays`/`on_minute`/`monthly_days`）、`timezone`，映射到 `scheduleMode`/`scheduleFrequency`/`scheduleCronExpression`/`scheduleVisualConfig`/`scheduleTimezone`；导入后 `scheduleEnabled=true`。导入的工作流不再需要 Start，`trigger-schedule` 替代根节点。
- 根节点规则：触发器不能与 `start` 共存，一个工作流最多一个定时触发器；无效 Cron（必须 5 字段或固定 @ 宏）、无效 IANA 时区、无效 12 小时制时间、空星期/日期或未来八年无执行时间会归一化失败并返回 `DIFY_DSL_INVALID`。根节点出线 `sourceHandle` 为 `source`/`out`/空时映射为 Studio `out`。
- Studio → Dify：写 `trigger-schedule` 的 `mode`、`frequency`、`cron_expression`、`visual_config`、`timezone`，节点 `type` 为 `custom`；**不导出**客户端 `scheduleEnabled`，并 warning 提示 Dify 侧发布后管理启用状态。Studio 的计划状态、下次/上次运行、`lastRunId` 与 `trigger_source`/`scheduled_at`/`triggered_at` 扩展字段不写入 DSL。
- 计划调度、手动运行、停用/错误/暂停与历史语义详见 [SCHEDULE-TRIGGER.md](./SCHEDULE-TRIGGER.md)；`dify-dsl-smoke.mjs` 覆盖可视化/Cron 导入、根连线、导出 warning、启用状态不导出、往返与 Dify trigger root 校验。

## 集成触发器映射（2026-12-31 追加）

- Dify `trigger-plugin` → Studio `trigger-integration` 根节点：读取 `provider_id`/`provider_type`/`provider_name`、`event_name`/`event_label`、`subscription_id`、`plugin_unique_identifier`、`plugin_id`、`version`、`event_node_version`、`event_parameters`、`event_configurations` 与 `output_schema`。导入后节点替代 Start；不能与 `start` 共存，同一工作流最多 5 个集成触发器。根节点出线 `sourceHandle` 为 `source`/`out`/空时映射为 Studio `out`。
- `event_parameters`：Dify 的 `{type,value}` 表单参数取 `value` 作为 Studio 静态事件参数；非 `constant` 类型只 warning 并按常量导入。`output_schema`/`event_configurations` 以 JSON 文本保存在节点，供本地校验、示例负载与 DSL 往返；`event_configurations` 不参与本地执行。
- Studio → Dify：写 `trigger-plugin` 的 provider/事件/订阅/插件元数据与 `output_schema`/`event_configurations` 对象，`event_parameters` 统一包装为 `{type:'constant',value}`；节点 `type` 为 `custom`。导出 warning 说明订阅/provider 回调、事件投递与本地 `/integration-event` 入口不迁移，Dify 侧需重新选择插件订阅。
- 导入 warning 提示 Dify 插件订阅/provider 回调不迁移、本地通过 `/integration-event` 注入事件，并提示核对事件参数与输出 Schema。本地注入、Schema 校验、触发历史、模拟事件与暂停恢复见 [INTEGRATION-TRIGGER.md](./INTEGRATION-TRIGGER.md)；`dify-dsl-smoke.mjs` 覆盖元数据导入/导出、常量包装、根连线、warning 与往返。

## Webhook 触发器映射（2026-12-31 追加）

- Dify `trigger-webhook` → Studio `trigger-webhook` 根节点：读取 `method`、`content_type`、`headers`、`params`、`body`、`async_mode`、`status_code`、`response_body`。`method` 统一大写；Header 保留原始名称（如 `X-Token`，输出字段仍替换为 `X_Token`）；参数保留 `name`/`type`/`required` 与 Dify 类型字符串；`status_code`/`response_body` 原样迁移。根节点出线 `sourceHandle` 为 `source`/`out`/空时映射为 Studio `out`。
- 导入 warning：Dify `webhook_url`/`webhook_debug_url` 不迁移，本地路径由应用与节点生成并受 DSH 本地认证边界保护；`async_mode=false` 额外提示本地同步与 Dify 异步的差异。无 Start 时仍可作为根节点通过导入校验。
- Studio → Dify：写 `trigger-webhook` 的方法、Content-Type、Header（`{name,required}`）、查询参数（`{name,type,required}`）、请求体参数、`async_mode`、`status_code` 与 `response_body`，节点 `type` 为 `custom`；导出 warning 说明本地认证入口与 Dify Webhook URL 不迁移，需在 Dify 侧重置/发布。
- `variables` 声明、`webhook_url`、`webhook_debug_url` 与 Dify 内部 `timeout` 不导出；本地 Dify DSL 测试覆盖方法大小写、Header 原名、参数类型、异步/同步 warning、状态/响应体、根连线、往返与无 Start 导入。

## 人工介入节点映射（2026-12-30 追加）

- Dify `human-input` → Studio `human-input`：读取 `form_content`（普通引用转 Studio 语法，`{{#$output.<name>#}}` 原样保留）、`inputs`、`user_actions`、`timeout`、`timeout_unit`。`human-input-v2` 及数据中的 v2 版本按同一表单节点导入，收件人（`recipients_spec`）、消息模板（`message_template`）、调试通道（`debug_mode`）不迁移并 warning。
- 字段映射：`output_variable_name` → `name`（最长 30 字符的合法标识符）；`type` 映射 `paragraph`/`text-input`、`select`、`file`、`file-list`；段落 `default.type=variable` 的 selector 转为单个 Studio 引用，常量值经 `convertImportText`；`option_source.type=constant` 的字符串数组转为选项，变量选项 warning 后留空；文件/文件列表只保留类型，上传配置不迁移并 warning。Dify 字段超过 20 个或动作超过 10 个时截断并 warning。
- 动作映射：`user_actions[].id` → 动作 id，`title` → 标题（缺失用 id 并 warning），`button_style` → 样式；保留 id `__timeout` 跳过并 warning。Studio 出线按动作 id 校验；导入连线时如果 `sourceHandle` 是动作标题则回退映射并 warning，未知句柄删除该连线并 warning。
- 超时：`timeout`（1–720 整数，越界 warning 后钳制；非法值回退 24）与 `timeout_unit`（`hour`/`day`）写入节点；Studio 在提交时惰性检查过期并删除暂停，不执行 Dify 的 `__timeout` 分支。
- 导出：写 `form_content`、`inputs`、`user_actions`、`timeout`、`timeout_unit` 到 Dify `human-input`（v1）。段落默认值按常量文本或单个 selector 导出；单选写常量 `option_source`；文件/文件列表写占位上传配置（图片、local_file/remote_url，列表 `number_limits:5`）并 warning；投递渠道不导出。动作句柄与表单/字段一并保留。
- 有损边界：外部投递、v2 收件人/消息模板/调试、真实文件上传、变量单选选项和 `__timeout` 分支不迁移；`__action_id`/`__action_value`/`__rendered_content` 属于 Studio 扩展输出，不导出。详见 [HUMAN-INPUT.md](./HUMAN-INPUT.md)；`dify-dsl-smoke.mjs` 覆盖导入、导出、往返、动作出线映射、delivery/v2 与文件 warning。

## Answer 节点映射（2026-12-29 追加）

- Studio `answer` ↔ Dify `answer`：导出 `{ type:'answer', answer:<模板>, variables:[] }`；导入 `answer` 经变量引用转换后写入 `data.answer`（缺失/空 → `{{input}}`），Dify `variables` 声明丢弃并 warning（非空时）。
- 导入终端校验改为至少一个 End/Answer；`Start → Answer`（无 End）与多 Answer 分支合法；`DIFY_DSL_NO_END` 错误码保留（消息提及结束/回答）。
- Dify Chatflow 的运行时行为、变量声明与流式回答不迁移；多 Answer/无 End 图在 Dify 侧的兼容性未验证。详见 [ANSWER-NODE.md](./ANSWER-NODE.md)。
- `dify-dsl-smoke` 的既有 8 类节点用例保持通过；`answer-smoke.mjs` 新增 Answer 导入/导出/roundtrip 断言。

## 知识检索节点映射（2026-12-29 追加）

- Studio `knowledge-retrieval` ↔ Dify `knowledge-retrieval`：导入时 `knowledgeBaseId: ''`、`query: '{{input}}'`、TopK/scoreThreshold 按 Dify 配置映射并 warning（dataset_ids 需重绑、selector 简化、reranking 丢弃）；导出时生成占位 Dify knowledge-retrieval 节点（`dataset_ids: []`、`query_variable_selector: ['sys','query']`、`multiple_retrieval_config`），自定义查询模板不保留并 warning。
- 与 Dify 数据集不互通：导入后的节点必须在 Studio 重新选择本地知识库；Dify 侧使用导出节点也需重新绑定数据集。
- 详见 [KNOWLEDGE-NODE.md](./KNOWLEDGE-NODE.md)；`knowledge-node-smoke.mjs` 覆盖导入/导出/roundtrip/warning；`dify-dsl-smoke` 既有用例保持通过。
