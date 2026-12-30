# DSH Workflow Canvas

DSH Workflow Canvas 是 DSH 的独立插件：在 DSH 页面内提供 Dify 风格的工作流画布，并直接使用 DSH 的模型服务运行，不需要 Docker、PostgreSQL、Redis 或额外的 Python 服务。

本插件与 `dsh-visual-workflow` 完全独立：不共享代码、服务、数据目录或界面入口。

## 当前能力（P0 + P1 首批节点，v0.2.0）

- **画布**：拖拽添加节点、连线；节点属性面板；保存/加载；运行并查看输出、步骤与变量；**撤销/重做**（工具栏 ↶/↷ 与快捷键）；运行态节点标记（执行中蓝色 / 完成绿色 ✓ / 失败红色 `!`）。
- **节点**：
  - `开始`：用户输入；
  - `LLM`：有序多角色提示消息（system/user/assistant，可增删/排序，每条支持变量，兼容旧的 System Prompt + Prompt 字段；每条可切换 Jinja2 并配置输入变量映射）；可配置上下文变量并注入 `{{#context#}}`，知识检索 `sources` 可写入 `citations`；可配置本地图片路径作为视觉输入；模型覆盖（留空跟随 DSH 默认模型）、温度、最大输出 Token、推理强度；推理标签分离开关；**结构化输出**（启用开关 + 字段可视化编辑 / JSON Schema 文本 + AI 生成 Schema + 提示词回退与校验，输出 `structured_output` 和 `structured_output.<key>`）；显示生效模型。DSH 原生 reasoning 始终单独记录，开启分离后 `<think>` 标签内容从 text 移入 `reasoning_content` 并支持流式 `node-reasoning`；错误处理见 [ERROR-HANDLING.md](./ERROR-HANDLING.md)；Jinja2 见 [JINJA2.md](./JINJA2.md)；上下文与引用见 [CONTEXT-CITATIONS.md](./CONTEXT-CITATIONS.md)；视觉见 [VISION.md](./VISION.md)；其余 LLM 能力详见 [LLM-NODE.md](./LLM-NODE.md)；
  - `模板`（template-transform）：用模板拼装文本与变量；
  - `条件分支`（if-else）：AND/OR 条件（12 种比较运算符），true / false 两个出口；
  - `变量赋值`（variable-assigner）：写入工作流变量，供下游引用；
  - `代码`（code）：运行 Python / JavaScript 片段（`main(inputs)`，`inputs = { input, vars, nodes }`）；通过 DSH 沙箱（只读）+ 子进程执行；
  - `HTTP`：GET/POST/PUT/PATCH/DELETE/HEAD；带 SSRF 防护（禁止本机/内网地址），不跟随重定向；
  - `Agent`：通过 DSH 官方 Agent 运行时执行一次真实 Agent（工具循环、权限/审批/沙箱）；可配置任务 Prompt、System Prompt、preset、工作目录、超时与最大步数，以及节点级模型覆盖（provider/model、推理强度；留空跟随 DSH 默认）；返回最终回答以及 sessionId/steps/toolCalls 等字段，会话持久化；
  - `工具`（tool）：DSH Agent 桥接——把任务交给真实 Agent 工具循环，复用权限/审批/沙箱与 Agent 的 preset、工作目录、超时、步数、模型覆盖；支持可选工具提示（只作为任务提示，不强制）和只读宿主作用域工具清单；输出 text 及 sessionId/preset/provider/model/steps/toolCalls/turnEndReason/usage 字段，支持错误处理。DSH 无按名称直接执行工具的插件 API，不能直接调用 `ToolDefinition`，也不提供 Dify 工具市场/凭据/参数 Schema 绑定。详见 [TOOL-NODE.md](./TOOL-NODE.md)。
  - `问题分类器`（question-classifier）：调用 LLM 将输入归入预设分类；每个分类的 id 是动态出线句柄，命中后只走对应分支；支持输入模板、分类指令、类别描述/分支标签变量、共享模型变量、模型参数与本地图片视觉；输出 class_name/class_label/class_id/usage，步骤记录命中分类 route。详见 [QUESTION-CLASSIFIER.md](./QUESTION-CLASSIFIER.md)。
  - `参数提取器`（parameter-extractor）：调用 LLM 按 JSON Schema 从文本中提取多个类型化参数；支持 7 种类型、必填、字符串枚举选项、输入/指令模板、共享模型变量、模型参数与本地图片视觉；输出各参数字段及 `__is_success`/`__reason`/`__usage`，主输出为类型化参数 JSON。详见 [PARAMETER-EXTRACTOR.md](./PARAMETER-EXTRACTOR.md)。
  - `变量聚合器`（variable-aggregator）：按有序候选引用选择第一个可用变量；支持条件分支汇合、空值命中、全部未命中成功空输出、分组多输出（`<分组名>.output`）与输出类型提示。详见 [VARIABLE-AGGREGATOR.md](./VARIABLE-AGGREGATOR.md)。
  - `文档提取器`（document-extractor）：从本地路径或 JSON 路径数组提取文档文本；文本/代码/JSON/YAML/CSV/TSV 在 Node 内处理，PDF/DOCX/XLSX/PPTX 通过 DSH Python 辅助提取；输出 text 及 count/filenames/extractor 字段。详见 [DOCUMENT-EXTRACTOR.md](./DOCUMENT-EXTRACTOR.md)。
  - `列表操作符`（list-operator）：对 JSON 数组文本执行过滤、取第 N 项、排序、取前 N 项；按元素类型（string/number/boolean/file）严格校验，支持多过滤条件、文件字段过滤/排序、模板值与错误码。详见 [LIST-OPERATOR.md](./LIST-OPERATOR.md)。
  - `迭代`（iteration）：对 JSON 数组逐项执行线性子步骤；支持串行/受限并行（1–100）、`terminated`/`continue-on-error`/`remove-abnormal-output`、输出字段选择与数组拍平、`item`/`index` 变量；子步骤保存在同一节点列表的隐藏子节点中，可在 Inspector 增删/排序/编辑，步骤带迭代索引标记。当前仅支持线性普通节点，不含分支、嵌套迭代/循环；详见 [ITERATION-NODE.md](./ITERATION-NODE.md)。
  - `循环`（loop）：按 `loopCount`（1–100）串行重复线性子步骤；支持循环变量（8 种类型、常量/变量引用初始化、后声明引用前序变量）、同名 `variable-assigner` 写回、AND/OR 终止条件与显式 `loop-end` 步骤；输出最终循环变量与 `loop_round`，子步骤带循环索引标记；循环体内的 `loop-end` 只作为步骤使用，不属于面板节点。当前仅支持线性普通节点/loop-end，不支持条件分支、嵌套循环/迭代；详见 [LOOP-NODE.md](./LOOP-NODE.md)。
  - `人工介入`（human-input）：运行到节点时暂停并展示本地表单，支持段落/单选/文件路径/文件路径数组字段、默认值、动作按钮分支、超时过期校验、持久化暂停与刷新恢复；提交后按所选动作出线继续，字段和渲染内容作为输出。暂停期间不写历史，恢复使用暂停时的工作流快照；详见 [HUMAN-INPUT.md](./HUMAN-INPUT.md)。
  - `定时触发器`（trigger-schedule）：作为根节点替代「开始」，按可视化计划或 5 字段 Cron/@ 宏自动运行工作流；支持 IANA 时区、启停、保存同步、5 秒轮询、计划状态持久化、下次运行估算和 `source:'schedule'` 历史；触发字段含 `trigger_source`/`scheduled_at`/`triggered_at`。详见 [SCHEDULE-TRIGGER.md](./SCHEDULE-TRIGGER.md)。
  - `集成触发器`（trigger-integration）：作为根节点替代「开始」，通过本地 `/integration-event` 接收事件；按节点声明的 JSON Schema 校验并收集顶层字段，合并静态事件参数后以 `source:'integration'` 运行工作流；支持事件名、provider/订阅元数据、多个集成触发器根节点、人工介入暂停与 Dify `trigger-plugin` 元数据往返；Inspector 可生成示例负载并「模拟事件」。详见 [INTEGRATION-TRIGGER.md](./INTEGRATION-TRIGGER.md)。
  - `Webhook 触发器`（trigger-webhook）：作为根节点替代「开始」，通过本地 `/workflow-canvas/webhook/<appId>/<nodeId>` 接收实际 HTTP 请求；支持 GET/POST/PUT/PATCH/DELETE/HEAD、五种 Content-Type、Header/查询/请求体参数校验与类型转换、文件元数据、自定义状态码/响应体、异步（默认）或同步执行、`source:'webhook'` 历史与人工介入暂停；Inspector 可生成并发送模拟请求。详见 [WEBHOOK-TRIGGER.md](./WEBHOOK-TRIGGER.md)。
  - `输出`（内部类型仍为 `end`，兼容旧工作流）：配置命名输出变量并映射到 11 种值类型，写入运行结果 `outputs`；未配置变量时透传上游文本。详见 [OUTPUT-NODE.md](./OUTPUT-NODE.md)。
  - `回答`（answer）：Chatflow 风格终端节点，用回答模板（默认 `{{input}}`，支持变量）渲染输出；可替代 End，允许多个回答分支；没有出线。
  - `知识检索`（knowledge-retrieval）：对本地知识库执行 BM25 检索；选择知识库、查询模板（默认 `{{input}}`）、Top K（1–10）、得分阈值；输出格式化的命中块文本（`[n] 标题 (chunk, score)` + 正文），fields 含 kbId/kbName/count/totalChunks/topK/tookMs/sources；可接 LLM/Answer 下游；详见 [KNOWLEDGE-NODE.md](./KNOWLEDGE-NODE.md)。
- **错误处理（Block C）**：LLM / HTTP / Code / Agent / 工具支持失败时重试（最大次数、间隔、可选指数退避）、默认值回退与异常分支；异常分支节点底部提供橙色 `error` 出口，失败时输出 `error_message`/`error_type` 并沿该出口继续；详见 [ERROR-HANDLING.md](./ERROR-HANDLING.md)。
- **模型变量（Block E）**：工具栏「模型变量」管理环境变量 LLM 类型；LLM Inspector 新增「使用工作流环境变量模型（共享）」，多个 LLM 节点可引用同一个变量，修改变量后共享新 provider/model 与 completion 参数；详见 [MODEL-VARIABLES.md](./MODEL-VARIABLES.md)。
- **Jinja2 提示模板（Block F 部分）**：每条消息可切换 Jinja2；存在 Jinja2 消息时显示输入变量映射（默认 `var = {{input}}`，改名会同步模板标签中的变量名）；模板可使用循环、条件与常用过滤器，JSON 数组/对象自动解析；未定义变量严格报错并返回 `LLM_JINJA2_RENDER_ERROR`；Dify DSL 双向映射 `edition_type`/`jinja2_text`/`prompt_config.jinja2_variables`；详见 [JINJA2.md](./JINJA2.md)。
- **上下文与引用（Block D）**：LLM Inspector 新增「上下文」区（开关、变量、一键插入 `{{#context#}}`）；普通消息与旧字段按字面注入上下文，知识检索 `result` 别名提供检索文本，`sources` 写入 LLM `citations` 并在运行结果/步骤显示「引用来源」；Dify DSL 双向映射 `context.variable_selector` 与知识检索 `result`；详见 [CONTEXT-CITATIONS.md](./CONTEXT-CITATIONS.md)。
- **视觉/图片输入（Block F 部分）**：LLM Inspector 新增「视觉（图片输入）」区（启用开关、本地图片路径每行一个、图片细节）；运行时读取本地图片并经 DSH 附件服务转为图片内容块附加到 user 消息；文本模型由 DSH 降级为占位文本；Dify `vision` 的启用状态/detail 保留，文件变量不迁移；详见 [VISION.md](./VISION.md)。
- **变量写法**（LLM 提示消息、模板、条件左右值、变量赋值值）：
  - `{{input}}`：上游输出文本；
  - `{{#nodes.<节点ID>.text#}}`：引用某节点输出（`{{#<节点ID>.text#}}` 为简写）；
  - `{{#vars.<变量名>#}}`：引用变量赋值节点写入的变量。
  - `{{#nodes.<LLM节点ID>.reasoning_content#}}`：引用 LLM 节点单独输出的推理内容（原生 reasoning 始终可用；`<think>` 标签需开启分离）。
  - `{{#nodes.<LLM节点ID>.structured_output#}}` / `{{#nodes.<LLM节点ID>.structured_output.<field>#}}`：启用结构化输出并校验成功后，引用规范化 JSON 或顶层字段值（嵌套结构请用 JSON 或 Code 节点解析）。
  - `{{#nodes.<节点ID>.error_message#}}` / `{{#nodes.<节点ID>.error_type#}}`：节点失败并由默认值或异常分支接管后，引用错误信息与稳定错误码。
  - 节点属性面板会显示当前节点的 ID；未解析的 `{{#...#}}` 会报错（`VARIABLE_NOT_FOUND`）。
- LLM / 模板 / 条件分支 / 变量赋值 / HTTP 节点/知识检索节点的 Inspector 底部有「可用变量」折叠面板（LLM 额外列出 `reasoning_content`，启用结构化输出时还列出 `structured_output` 及 Schema 顶层字段；启用了错误处理的节点还列出 `error_type`/`error_message`；编辑迭代子步骤时额外列出父迭代的 `item`/`index`）；点击条目复制引用。
- **分支**：条件成立走绿色 `true` 边，不成立走红色 `false` 边；未选中的分支不执行。
- **持久化**：启动时读取 `index.json` 与 `workflows/<id>.json`（原子写；兼容 P0 v0.1.0 工作流并迁移为 v0.2.0；容忍 UTF-8 BOM；损坏文件隔离回退；旧单文件 `workflow.json` 首次迁移后保留为备份）。
- **运行**：使用 DSH 默认模型（LLM 节点）；`{{#nodes.<id>.text#}}` 与 `{{#vars.<name>#}}` 可用于 LLM 提示词；步骤明细显示分支、耗时、模型与 token 用量（如有）。
- **流式运行**：运行面板实时显示当前节点与节点进度（执行中/完成）；LLM 节点逐 token 显示输出（带光标），推理内容实时显示在「推理过程」区，等待首 token 时显示「等待模型输出…」；完成后展示最终输出与步骤明细。Host 事件契约见 [STREAMING.md](./STREAMING.md)。
- **取消运行**：流式运行期间工具栏「运行」变为红色「停止」，运行面板标题右侧也有「停止运行」；点击后中止当前节点（LLM/Agent/HTTP/Code 透传取消信号，同步节点在边界停止），断开 `/run-stream`；界面显示「运行已取消」，运行中节点标红，历史记录该次为失败（`RUN_CANCELLED`）；`/run` 一次性接口不支持取消。详见 [CANCEL.md](./CANCEL.md)。
- **运行历史**：每次运行（成功/失败、`/run` 或 `/run-stream`）按工作流记录到 `runs/<appId>.json`，保留最近 20 次；运行面板「历史 (N)」展示成功/失败、开始时间、耗时、流式标记与结果预览，点击可回放完整输出/步骤或错误信息；支持确认后清空。详见 [RUN-HISTORY.md](./RUN-HISTORY.md)。
- **单节点调试（运行到此节点）**：选中节点后点击 Inspector 的「▶ 运行到此节点」；从「开始」沿真实路径执行到目标节点即停止，不执行后续节点、不写入运行历史；运行面板显示「运行到此节点 · 节点名」与提示，并只列出已执行到的步骤。实现为「从开始运行到目标节点」，不是孤立执行单个节点。详见 [NODE-DEBUG.md](./NODE-DEBUG.md)。
- **仅运行节点**：Inspector 的「▶ 仅运行节点」打开输入弹窗（预填 Start 默认输入，可修改）；只执行当前节点，不执行上游/下游，variables/outputs 为空（引用上游会报错）；不做图校验；不写入运行历史；结果显示「仅运行节点 · 节点名」与单步输出（流式/取消可用）。详见 [SINGLE-NODE.md](./SINGLE-NODE.md)。
- **运行监控（P2 基础版）**：工具栏「监控」打开只读聚合面板，展示总运行次数/成功率/平均耗时/Token 总量（输入/输出）、按工作流的运行数/成功率/平均耗时/Token/最近运行，以及跨工作流最近运行（状态、应用、时间、耗时、输出/错误预览）；支持刷新、`Esc`/遮罩关闭。数据来自保留的运行历史，面板不写任何数据。详见 [MONITOR.md](./MONITOR.md)。
- **发布为 DSH 工具（P2）**：插件加载时通过 `ctx.tools.register` 注册 `workflow_canvas_run`——Agent 可按工作流 id/精确名称（或省略=当前激活工作流）运行已保存工作流并可传 `input`；返回最终输出、步数、耗时与可选 token 用量；工具调用写入运行历史/监控（source 记为 `run`），只读解析、不切换 active 应用、尊重取消 signal；不新增外部 HTTP 接口，鉴权沿用 DSH 工具管线。详见 [PUBLISH.md](./PUBLISH.md)。
- **本地知识库（P2 基础版）**：工具栏「知识库」管理本地知识库——创建/删除知识库、添加/删除文档（粘贴或读取 `.txt/.md/.json/.csv/.log` 文本文件，≤300k 字符；约 450 字分块、80 字重叠）、检索测试（BM25 词法检索、Top K 1–10，展示命中块、chunk 序号、得分与耗时）；数据存 `knowledge/`，与工作流/运行数据隔离。v1 为纯词法检索（无 embedding/向量）；工作流「知识检索」节点已接入。详见 [KNOWLEDGE.md](./KNOWLEDGE.md)、[KNOWLEDGE-NODE.md](./KNOWLEDGE-NODE.md)。
- **多工作流**：顶部应用下拉切换、可编辑名称、新建、复制（生成「X 副本」并切换，不含运行历史）、删除（确认后）；
  存储为 `$DSH_HOME/workflow-canvas/index.json`（activeId + apps）与 `workflows/<id>.json`；旧的单文件 `workflow.json` 首次打开时自动迁移为 `workflows/default.json`（旧文件保留备份）。
- **Dify DSL 导入/导出**：顶部「导入 DSL」选择 `.yml/.yaml/.json`（YAML 解析后经 Host 适配为当前画布，未保存状态）；「导出 DSL」由 Host 生成 Dify 0.7.0 子集 YAML 并写入 `$DSH_HOME/workflow-canvas/exports/<name>-<timestamp>.dify.yml`，底部状态显示路径；有损项在顶部 banner 提示。支持范围与限制见 [DIFY-DSL.md](./DIFY-DSL.md)。
- **撤销/重做**：覆盖节点/连线增删、拖动位置、节点属性编辑、工作流重命名与导入替换后的画布状态；350 ms 防抖合并连续输入，最多 50 步；`Ctrl/Cmd+Z` 撤销，`Ctrl/Cmd+Shift+Z` 或 `Ctrl/Cmd+Y` 重做；输入框/文本域/下拉框聚焦时让给原生文本撤销；加载/运行中禁用，切换/重载/新建/导入会重置历史；历史仅存于当前页面内存，不持久化。

## 怎么打开

安装并启用后，点击左侧栏的 **DSH Workflow Canvas** 图标，主区域会打开工作台。

## 操作

1. 从左侧面板**点击或拖拽**节点到画布（基础：开始/输出/回答；模型：LLM/Agent/工具；逻辑与数据：模板/条件分支/迭代/循环/变量赋值；知识库：知识检索；代码与网络：代码/HTTP）；点击会把节点添加到画布中心附近并选中；
2. 普通节点从其右侧圆点拖到下一个节点左侧圆点；条件分支从 `true` / `false` 出口分别连线；启用「走异常分支」的节点底部有橙色 `error` 出口，需连接到处理节点；
3. 选中节点，在右侧编辑：
- LLM：提示消息列表（角色、内容、增删/排序、Jinja2 切换与输入变量映射）、上下文（开关、变量、占位符插入）、视觉（开关、本地图片路径、detail）、模型来源（节点模型或共享模型变量）、模型参数（温度、最大输出 Token、推理强度、推理标签分离）、结构化输出（开关、字段/JSON Schema 编辑器、AI 生成）、异常处理（重试/退避、默认值、异常分支）；
   - 模板：模板内容；
   - 条件分支：AND/OR、条件列表（左值、运算符、右值）；
   - 变量赋值：变量名与值。
4. 点击 **保存** 持久化；点击 **运行** 执行；运行中底部实时显示当前节点、节点进度与 LLM 流式文本/推理过程，完成后显示最终输出、输出变量、每个执行步骤、分支、变量与 token 用量；
5. 点击 **重新加载** 可恢复已保存版本。
6. 顶部应用下拉切换工作流；**新建** / **复制** / **删除** 管理应用；改名称后 **保存** 即重命名；**导入 DSL** / **导出 DSL** 处理 Dify 0.7.0 子集。
7. 工具栏 **↶ / ↷** 或 `Ctrl/Cmd+Z` / `Ctrl/Cmd+Shift+Z` / `Ctrl/Cmd+Y` 撤销与重做；在输入框内时快捷键用于文本编辑。
8. 运行完成后点击运行面板右上角 **历史 (N)** 查看/回放最近运行；**清空历史** 需确认，仅影响当前工作流。
9. 选中任意节点，点击 Inspector 头部 **▶ 运行到此节点** 只执行到该节点；不会执行后续节点，也不会产生运行历史。
10. 运行中可点击工具栏 **停止** 或运行面板 **停止运行** 中止流式运行；取消的运行会以失败记录进入历史（`RUN_CANCELLED`）。
11. 点击工具栏 **监控** 查看聚合运行统计与最近运行；可刷新，按 `Esc` 或点击遮罩关闭。
12. 点击工具栏 **知识库** 创建/管理知识库与文档，并在「检索测试」中验证命中效果；知识库操作不影响当前工作流/运行数据。
13. 无需界面开关：插件启用后自动注册 DSH 工具 `workflow_canvas_run`，Agent 可直接调用（如「用 workflow_canvas_run 运行工作流 X，输入 …」）；在 DSH 工具列表中确认可见即可。
14. 选中节点后可用 **▶ 仅运行节点** 只跑该节点（输入弹窗可改写，不跑上下游、不写历史）；用 **▶ 运行到此节点** 则按真实上游上下文执行到该节点。
15. 点击工具栏 **模型变量** 管理环境变量 LLM 类型（名称、provider/model、温度、最大 Token、推理强度、说明）；在 LLM Inspector 勾选「使用工作流环境变量模型（共享）」后选择变量即可跨节点共享模型配置。
16. 在 LLM Inspector 把某条消息切换到 **Jinja2**，在「Jinja2 输入变量」中配置变量名与单个引用（如 `items = {{input}}`），模板即可用 `{{ items }}`、`{% for %}` 等；重命名变量会同步替换模板标签中的名称。变量重命名同步与真实运行已在 DSH 验证，循环/过滤器和错误路径见自动化测试。
17. 在 LLM Inspector 勾选 **启用上下文变量**，填入单个引用（如知识检索的 `{{#nodes.knowledge_1.result#}}`），再点击按钮把 `{{#context#}}` 插入最后一条普通用户消息；运行后若引用知识检索节点，运行结果会显示「引用来源」。Jinja2 消息不会自动替换占位符，需显式映射。
18. 在 LLM Inspector 勾选 **启用图片输入（视觉）**，每行填写一个本地图片路径（PNG/JPEG/WebP/GIF，最多 8 张），模型即可接收图片内容；真实 DSH 默认模型已验证能识别测试图片。文本模型会由 DSH 自动降级为占位文本，Dify 文件变量/上传不迁移。
19. 选中输出节点，在 Inspector 的「输出变量」中添加变量、选择类型并填写数据来源；变量名在全工作流内唯一。运行时按类型校验，失败返回 `OUTPUT_TYPE_MISMATCH`；运行结果面板会显示 `outputs` JSON。
20. 选中问题分类器，配置输入变量、分类指令和分类列表；每个分类右侧对应一个出线圆点，至少连接一条分类出线，每个分类最多一条。命中分类后步骤摘要显示分类标签，下游输入为 `class_name`；类别描述为空时保存会被拒绝，命中分类未连接出线时返回 `INVALID_GRAPH`。
21. 选中参数提取器，配置输入变量、指令和提取参数（名称、类型、描述、必填、可选枚举）；至少添加一个参数后才能保存。运行后主输出为全部参数的 JSON，步骤字段给出每个参数及 `__is_success`/`__reason`/`__usage`；校验失败时运行仍成功但 `__is_success=0`，运行步骤的「提取校验未通过」chip 会显示原因。
22. 选中变量聚合器，按优先级填写候选引用（或开启「启用聚合分组」配置多个分组）。候选通常是各分支模板/LLM 等节点的输出引用；未执行分支的候选会被自动跳过。非分组输出字段为 `output`，分组输出为 `<分组名>.output`；组名/变量改名不会自动更新下游引用。
23. 选中文档提取器，在「输入变量」中填写本地文件路径或 JSON 路径数组（支持模板，默认 `{{input}}`）。PDF/Office 提取依赖 DSH Python 运行时及 pypdf/python-docx/openpyxl/python-pptx；不支持的文件类型/不存在/过大等返回独立错误码，文本类格式不受 Python 缺失影响。
24. 选中列表操作符，输入 JSON 数组文本来源并选择元素类型；按需启用过滤、取第 N 项、排序和取前 N 项。过滤条件按顺序全部应用（可添加多条），操作固定按 filter → extract → order → limit 执行；`result` 为 JSON 数组文本，`first_record`/`last_record`/`count` 可直接引用。
25. 选中工具节点，填写任务 Prompt（默认 `{{input}}`）并按需配置 System Prompt、preset、工作目录、超时、最大步数、模型覆盖与工具提示；工具提示仅拼入任务说明，不强制限制工具范围。运行时由 DSH Agent 的工具循环决定是否调用工具，工具调用要求审批时会挂起；输出字段包含 sessionId、steps、toolCalls、turnEndReason 与 usage。Inspector 的“当前宿主作用域可见工具”来自插件作用域的 `ctx.tools.getAll()`，可能不含 preset 运行时注入的内置工具（如 `pwsh`），可手动输入提示。
26. 选中迭代节点，填写 JSON 数组来源（默认 `{{input}}`），按需开启并行模式并配置失败处理、拍平输出、输出节点/字段；在“迭代体（顺序步骤）”中添加、排序和编辑子步骤。点击“编辑”进入子步骤普通编辑器（顶部有“返回迭代”），可用 `{{#nodes.<迭代ID>.item#}}` 与 `.index#`；子步骤不显示在顶层画布，随迭代一起保存与删除。当前迭代体仅支持线性普通节点，不支持条件分支、问题分类器、嵌套迭代/循环或显式子步骤连线。
27. 选中循环节点，配置最大循环次数、循环变量（名称/类型/常量或变量引用初值）与终止条件（AND/OR），在“循环体（顺序步骤）”中添加步骤，并可加入“跳出循环”步骤。循环体内通过同名 `variable-assigner` 更新循环变量；`{{#nodes.<循环ID>.<变量名>#}}` 取变量，`loop_round`（1 基）/`loop_index`（0 基）表示当前轮。终止条件每轮结束后检查；`loop-end` 之后的步骤不执行。Dify Loop 的线性子步骤、循环变量与终止条件可导入导出，branch/嵌套不支持。
28. 选中人工介入节点，配置表单说明（可用 `{{#$output.<字段>#}}` 占位）、段落/单选/文件路径/文件路径数组字段、动作按钮与超时。运到此处后，在运行面板填写表单并点击动作按钮继续；动作 id 对应画布出线。待处理表单在刷新/重载后恢复；「放弃等待」会删除暂停且不写历史。恢复使用暂停快照；文件字段仅本地路径。Dify `human-input`/`human-input-v2` 的表单字段、动作与超时可导入导出，Dify 投递渠道、v2 收件人/消息模板和真实上传不迁移。
29. 在「触发器」分组添加定时触发器：选择一个可视化频率（每小时/每天/每周/每月，填写分钟、12 小时制时间、星期与每月日期）或 Cron 表达式（5 字段或 `@daily` 等宏），填写 IANA 时区并勾选启用；Inspector 显示解析后的 Cron 与下一次运行估算。保存后后台按计划运行并写入 `source:'schedule'` 历史；触发器不能与「开始」共存，一个工作流只能有一个定时触发器。手动点击「运行」可从触发器根节点执行一次（`trigger_source=manual`，不推进计划）。
30. 在「触发器」分组添加集成触发器：填写事件名称/显示名/提供方、输出 Schema（顶层 `object` 的 `properties`/`required`）与事件参数常量 JSON。保存后通过 Inspector 的「模拟事件」（按 Schema 生成示例负载）或本地 `/integration-event` 入口传入 `nodeId` 与 `payload`；事件字段与静态参数合并、负载同名键优先，校验失败返回 `INTEGRATION_EVENT_INVALID` 且不写历史。成功运行写入 `source:'integration'`，支持多个集成触发器根节点（最多 5 个），但不能与「开始」共存；停在人工介入节点时返回暂停并持久化，恢复后仍以 `source:'integration'` 记录。手动点击「运行」暴露声明字段（静态参数或空字符串，不校验必填）以测试下游，`trigger_source=manual`。
31. 在「触发器」分组添加 Webhook 触发器：选择请求方法、Content-Type、响应状态码/响应体与异步响应开关，配置 Header、查询参数与请求体参数（名称、类型、必填）。保存后用 Inspector 的「模拟请求」或带 DSH 认证的 HTTP 请求访问 `/workflow-canvas/webhook/<appId>/<nodeId>`；校验失败返回 Dify 风格 400 且不写历史，成功运行写入 `source:'webhook'`，默认异步先返回自定义响应，运行结果进入历史。Webhook 触发器不能与「开始」共存；人工介入暂停/恢复沿通用流程。详见 [WEBHOOK-TRIGGER.md](./WEBHOOK-TRIGGER.md)。

## 当前限制（后续阶段补充）

- 仅支持上述 23 种节点（含 Answer、问题分类器、参数提取器、变量聚合器、文档提取器、列表操作符、工具、迭代、循环、人工介入、定时触发器、集成触发器、Webhook 触发器、知识检索；另含循环内部的 loop-end 步骤）；
- 工具节点：是 DSH Agent 桥接，不是按 provider/tool_name 调用指定工具；`allowedTools`/工具提示不具强制力；不迁移 Dify 工具市场、凭据与参数 Schema，不支持 Dify 的 `files`/`json` 工具输出绑定；每次运行会创建真实 DSH Agent 会话并可能产生真实工具副作用，需关注 Prompt、preset、cwd 与权限设置；审批调用会挂起；插件作用域工具清单可能不含 preset/运行时注入的内置工具；Dify `tool` 导入跳过，Studio 工具节点导出为不可运行占位；
- 迭代节点：迭代体仅支持线性普通子步骤，不支持条件分支、问题分类器、嵌套迭代/循环与显式子步骤连线；输入需为 JSON 数组文本（最多 1000 项），输出字段以字符串/JSON 文本读取，类型元数据不参与运行；并行上限 100；子步骤不逐条推送实时流式事件，完成后才出现在步骤列表；不可“运行到此”内部子步骤；迭代节点本身不支持通用错误处理/重试（仅三档 `errorHandleMode`，子步骤保留自己的重试/默认值）；Dify 迭代 DSL 仅线性迁移（分支/嵌套结构不完整保留，含不支持子节点时会失败）；取消信号传给子节点但未单独做循环迭代取消的真实 UI 验证；
- 人工介入节点：仅顶层节点，不能放入迭代/循环体；无外部邮件/Slack/IM 投递与 v2 收件人/消息模板；无 `__timeout` 自动分支，过期后提交返回 `HUMAN_INPUT_EXPIRED` 并需重新运行；所有字段必填，文件字段只接收本地路径文本、不验证路径存在也不上传/复制；单选仅支持常量选项；暂停期间不写历史，恢复使用暂停快照，历史耗时包含等待时间；运行面板只显示最新待处理表单；取消等待只能通过「放弃等待」；预览「运行到此节点」/「仅运行节点」不支持人工介入节点；
- 定时触发器：不能与「开始」共存、一个工作流最多一个定时触发器；保存即生效（默认启用，无草稿/发布分离）；调度器随 DSH Host 运行，离线期间最多补触发一次，不逐个补跑；无分布式锁/配额/权限、无自动重试与专用触发日志面板；Cron 仅 5 字段与固定 @ 宏，无秒级；DST 跳时跳过、重复小时只触发一次；计划状态/下次时间通过 `/schedule-status` 查询，Inspector 仅按当前配置估算；
- 集成触发器：不能与「开始」共存；同一工作流最多 5 个集成触发器，调用时按 `nodeId` 选择；本地事件入口受 DSH 本地认证边界保护，无外部公网 webhook、签名校验、重试/死信或持久化队列；未配置事件名时接受任意调用，配置后调用方 `eventName` 需一致（可省略）；Schema 只校验顶层字段的 `type`/`required`，不实现完整 JSON Schema（如嵌套对象、`additionalProperties`、格式、枚举约束）；输出只包含声明的顶层字段与 `trigger_type`/`trigger_source`/`triggered_at`，嵌套值序列化为 JSON 文本；事件参数仅提供静态默认值，不能引用变量或从插件订阅拉取；Dify provider/订阅回调、事件投递与签名不迁移；人工介入暂停/恢复沿用通用流程；
- Webhook 触发器：入口在 DSH 本地认证边界内，没有未认证公网 URL、独立 token/签名、IP 白名单或 Dify 的 webhook_url/webhook_debug_url；异步执行为进程内 fire-and-forget，无持久化队列、重试、死信、去重/幂等或重启恢复；请求体上限 2 MB，JSON 根必须为对象；文件上传不落盘、不产生 File 变量，仅输出 `{filename, contentType, size, base64}` 元数据；没有自定义响应 Header，状态码 200–399，响应体不做模板；不支持额外 Content-Type 或响应超时配置；异步失败只进入历史；Dify `variables` 不迁移，`async_mode=false` 是本地扩展；
- 问题分类器：模型响应无法解析或无法匹配分类时回退到第一个分类；不提供节点级重试/默认值/异常分支、memory 与 reasoning_content；视觉仅支持本地图片路径；每个分类最多一条出线，未连接出线的分类命中时会报错；
- 参数提取器：模型响应必须为 JSON 对象且键数等于参数数量，否则 `__is_success=0` 并回退空值（仍输出已提取的可用值）；不提供函数/工具调用模式、节点级重试/默认值/异常分支、memory；参数改名不会自动改写下游引用；视觉仅支持本地图片路径；
- 变量聚合器：只沿当前单路径执行，依赖候选引用软解析模拟多路汇合；全部候选不可用时节点成功但输出为空（不写 output 字段），空字符串仍视为命中；输出类型仅作 DSL/编辑器提示，不做类型转换；分组改名/关闭分组不会自动改写下游引用；不提供节点级异常处理；
- 文档提取器：没有 Dify 文件变量/上传/远程 URL，只能解析 Host 可读的本地路径；单文件 20 MB；仅支持支持的文本类与 PDF/DOCX/XLSX/PPTX，其他格式（DOC/XLS/PPT/ODT/EPUB/EML/MSG、图片/音视频）不支持；扫描 PDF 无 OCR；PDF/Office 依赖 DSH Python 及其 pypdf/python-docx/openpyxl/python-pptx 包；提取排版与参考实现可能有差异；
- 列表操作符：没有原生数组类型，输入/输出均以 JSON 文本传递，需手动选择元素类型；不支持 array[object]；字符串 `in`/`not in` 是子串语义；空数组 first/last 为空字符串；文件元素为简化 JSON 对象；过滤界面多条件为扩展，Dify 编辑器可能只显示第一条；取第 N 项非法序号统一返回 LIST_INVALID_INDEX；
- 单节点调试：「运行到此节点」沿用真实上游上下文、目标位于未选中分支会报 `PREVIEW_TARGET_NOT_REACHED`；「仅运行节点」不执行上下游、variables 为空（引用上游/变量会报错）、不写运行历史，但输出节点仍按配置返回 `outputs`；不做图校验、仅 `/run-stream` 支持；两者均不写运行历史；不支持手动注入变量或图形级校验；撤销历史仅在当前页面内存中（不跨重载/切换工作流），且撤销回已保存状态后仍显示「未保存」；
- 运行历史只保留最近 20 条；超长字段会被截断（input 4000 / 输出与步骤文本 32000 / 错误 2000 字符）；无单条删除/搜索/跨工作流查询，清空需确认；历史记录 best-effort，磁盘故障时可能缺失；
- 运行监控仅统计保留历史（每工作流最近 20 条），无时间序列/趋势、无跨时间持久聚合；`apps` 行使用当前应用名，`recent` 行使用运行当时的 `appName`；无鉴权（本机同源信任边界）；
- 知识库 v1：支持粘贴/API 传 text 与客户端读取纯文本文件（txt/md/json/csv/log，≤300k 字符），无 PDF/DOCX/二进制解析；BM25 词法检索（无 embedding/向量、无 rerank、无增量索引）；中文以 bigram 为主、单字 CJK 查询 BM25 零命中时回退字符级匹配（多字查询保持纯 BM25；无分词/语义）；每次查询读盘建索引，适合小规模（每库几篇文档/几百块）；无权限隔离；Dify DSL 的知识检索映射为占位（dataset_ids 需重绑、自定义查询模板不保留）；
- 发布为 DSH 工具：单工具覆盖所有已保存应用，无按应用单独启停/鉴权；工具结果不含完整步骤明细、不支持 preview/stopAt；工具调用在历史/监控中记为 `source:'run'`，无法与本地 `/run` 区分；Agent 的工具根/preset 需可见该工具；未提供外部 Web/API 发布（受 DSH Web 外层鉴权边界约束）；
- 流式输出仅 LLM 节点逐 token；Agent/HTTP/Code 等节点只显示节点开始/结束进度；取消仅对 `/run-stream` 生效，`/run` 不可取消；同步节点（模板/条件/变量赋值）只在节点边界响应取消；Agent 取消走官方 cancel 语义；
- LLM 节点当前支持 temperature、maxTokens（max_tokens）、reasoningEffort；DSH 未暴露 top_p / frequency_penalty / presence_penalty，且默认 pi-ai 适配器拒绝 stop，因此这些参数暂不提供（Dify DSL 导入会 warning 忽略）。结构化输出（Block B）采用提示词回退 + 本地 Schema 校验（DSH 无原生 response_format）；字段页仅编辑根 object 的顶层字段，嵌套结构用 JSON Schema 编辑；AI 生成 Schema 已实现（见 LLM-NODE.md §8），但生成的 Schema 同样受此子集/可视化限制；校验失败可按节点重试配置自动重试；支持常见 JSON Schema 关键字子集（详见 LLM-NODE.md §6）。错误处理（Block C）已实现重试/退避/默认值/异常分支，但独立「备用模型」字段未做（可用异常分支接第二个 LLM 节点），且只重试瞬时失败，详见 [ERROR-HANDLING.md](./ERROR-HANDLING.md)；模型变量（Block E）仅支持环境变量 LLM 类型，string/number/secret 类型、模板引用与 Agent 变量模式未实现；Jinja2（Block F 部分）已实现按消息模板、映射与 Nunjucks 渲染（见 [JINJA2.md](./JINJA2.md)），但为 Nunjucks 方言，过滤器/测试不保证与 Python Jinja2 完全一致，且仅映射变量可见、仅 JSON 容器自动解析；上下文与引用（Block D）已实现文本上下文注入、知识检索 result 与 citations 引用展示（见 [CONTEXT-CITATIONS.md](./CONTEXT-CITATIONS.md)），但不支持文件/图片/对象数组上下文，citations 为步骤字段；视觉（Block F 部分）已实现本地图片路径经 DSH 附件服务作为图片内容发送（见 [VISION.md](./VISION.md)），但 Dify 文件变量/运行前上传、通用文件内容块与任意文件类型未实现，detail 不影响运行时；文件变量/上传、记忆等仍待后续分块实现；
- 模型下拉选项来自 DSH 当前模型目录；推理强度为自由文本（off/low/high/max 以实际适配器为准）；节点级覆盖不校验目录成员资格；
- Code 节点运行在 DSH 只读文件沙箱中（不能写文件；不阻断网络）；HTTP 节点不跟随重定向；SSRF 仍存在 DNS rebinding 残余风险；
- Agent 节点是单轮任务；需要审批的工具调用会挂起等待，须在超时前到对应会话批准；取消与 `timeoutMs` 超时真实路径均已验证（停止/超时会中止 Agent 工具循环并 kill 正在运行的子进程，会话以 aborted(hook) 收敛，见 AGENT-NODE §11/§12）；审批挂起/批准与 preset 错误仍未真实验证；未指定 cwd 时工具运行在 DSH 默认目录（编程任务请填目标仓库）；模型覆盖为自由选择目录中的 provider/model，不校验组合可用性，实际路由错误由运行时报出；
- 条件分支为单层 if/else（多条件 AND/OR），不是 Dify 的多 case + else 表单；
- Dify DSL 支持 23 类 Dify 节点导入映射与 24 类 Studio 节点导出（含内部 loop-end；Agent/工具为占位导出；Dify tool 导入跳过；迭代/循环仅支持线性子步骤；人工介入为本地表单/动作分支；定时触发器导出计划配置但不导出 Studio 启用开关；集成触发器保留 provider/事件元数据但订阅回调与投递不迁移；Webhook 触发器保留方法/Content-Type/参数/响应/async_mode，但本地认证入口与文件变量不迁移；知识检索为占位导出、需重绑数据集），存在有损项（多 case、LLM 模型、Dify Code 契约、HTTP 重定向/私网限制、迭代/循环分支与嵌套、人工介入投递/v2/文件上传、定时触发器发布/启用状态、集成触发器 provider 订阅/事件参数类型、Webhook 的 webhook_url/文件上传/异步模式差异、知识检索 datasets/query 选择器等），详见 DIFY-DSL.md；
- 已通过真实 DSH 0.4.0-rc.1 验证 P0、P1 分支流程与撤销/重做；窄面板（约 175% 界面缩放）已做响应式适配并实测，浅色主题仍需继续检查。

## 设计说明

- Host：Node/TypeScript，在 DSH 进程内运行；`webServer` 注册 `/workflow-canvas` 本地 API；`ctx.get('llm')` 调用 DSH LLM 流式接口；图模型与变量解析在 `src/shared/workflow.ts`、`src/host/template.ts`、`src/host/nodes.ts`、`src/host/engine.ts`。
- Client：React 19 + `@xyflow/react`（React Flow 12）；CSS 使用 DSH 主题 token（`--dsw-alias-*`）；文案走 Client locale 服务。
- 数据：`$DSH_HOME/workflow-canvas/`（`index.json`、`workflows/`、`runs/`、`knowledge/`、`exports/`、迁移前遗留的 `workflow.json`）；不写 DSH session log。
- 本插件当前使用 `ctx.get(...)` 运行时解析服务，不引入 `@deepseek-ai/*` 编译期依赖。

## 免责声明

本项目是独立实现的工作流实验，与 Dify（LangGenius）无关联，也不包含或分发 Dify 的前端/后端源码。
