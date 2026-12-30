# DSH Workflow Canvas

**DSH Workflow Canvas**（插件包名 `dsh-workflow-canvas`）是 DSH 的独立工作流画布插件：在 DSH 内原生运行可视化工作流画布与节点（TypeScript 引擎），**不依赖 Docker**，并与 `dsh-visual-workflow` 完全隔离。仓库：<https://github.com/Wlx1400/dsh-workflow-canvas>。

> 名称与商标说明：本插件已统一更名为 **DSH Workflow Canvas**；文中出现的「Dify」仅用于说明工作流 DSL 格式兼容性（Dify 为其权利人的商标），本项目与 Dify 官方无关联，也未复用其源码。


> 当前状态（2026-12-31 交付里程碑）：**P0 已完成并在真实 DSH 0.4.0-rc.1 验证**；**P1 核心阶段完成**（23 类节点、DSL、撤销/重做、流式/取消、运行历史、单节点调试、工作流复制、Agent 取消/超时真实路径验证等），**P2 首批能力已交付**（运行监控、本地知识库、知识检索节点、发布为 DSH 工具 `workflow_canvas_run`）。34 个 smoke 套件 + 客户端 smoke + 类型检查全部通过。范围、验证证据与已知限制见 **[最终交付报告](docs/FINAL-REPORT.md)**；逐项记录见 [P1 进度](docs/P1-PROGRESS.md)。尚未实现 Dify 全量节点能力（如 Agent v2 与 Chatflow 专属节点）、Agent 审批真实路径与外部 Web/API 发布；LLM 节点按 Dify 文档分块增强中，2026-12-29 完成 Block A/B/C、AI 生成 Schema 与模型变量（Block E），2026-12-30 完成 Jinja2 提示模板、上下文/引用（Block D）与视觉图片输入（Block F 部分）（见 [LLM 节点](docs/LLM-NODE.md)）；同日新增带命名输出变量的输出节点（见 [输出节点](docs/OUTPUT-NODE.md)）、问题分类器（见 [问题分类器](docs/QUESTION-CLASSIFIER.md)）、参数提取器（见 [参数提取器](docs/PARAMETER-EXTRACTOR.md)）、变量聚合器（见 [变量聚合器](docs/VARIABLE-AGGREGATOR.md)）、文档提取器（见 [文档提取器](docs/DOCUMENT-EXTRACTOR.md)）、列表操作符（见 [列表操作符](docs/LIST-OPERATOR.md)）、工具节点（见 [工具节点](docs/TOOL-NODE.md)）、迭代节点（见 [迭代节点](docs/ITERATION-NODE.md)）、循环节点（见 [循环节点](docs/LOOP-NODE.md)）、人工介入节点（见 [人工介入节点](docs/HUMAN-INPUT.md)）、定时触发器（见 [定时触发器](docs/SCHEDULE-TRIGGER.md)）、集成触发器（见 [集成触发器](docs/INTEGRATION-TRIGGER.md)）与 Webhook 触发器（见 [Webhook 触发器](docs/WEBHOOK-TRIGGER.md)）。

## P1 首批进展（2026-12-28）

- 数据模型升级到 **v0.2.0**（兼容 P0 v0.1.0）：新增 `template-transform`、`if-else`、`variable-assigner` 节点，AND/OR 条件与 12 种比较运算符，`{{input}}` / `{{#nodes.<id>.text#}}` / `{{#vars.<name>#}}` 变量引用。
- **Answer（回答）节点**：Chatflow 风格终端输出节点，用自己的回答模板渲染结果（默认 `{{input}}`）；可替代 End、允许多个 Answer 分支；图校验由「恰好一个 End」改为「至少一个终端（End/Answer）」。Dify DSL 已双向映射 `answer` 节点。详见 [docs/ANSWER-NODE.md](docs/ANSWER-NODE.md)。
- **输出节点**：原结束节点升级为带命名输出变量的终端节点，支持 11 种值类型、运行结果 `outputs`、全局唯一变量名与旧节点透传兼容；界面、运行历史、单节点运行、工具返回和 DSL 均已适配。详见 [docs/OUTPUT-NODE.md](docs/OUTPUT-NODE.md)。
- **问题分类器**：调用 LLM 将输入归入预设分类，每个分类对应一条动态出线；支持类别描述/分支标签、分类指令、输入/类别模板变量、共享模型变量、温度/Token/推理强度与本地图片视觉；输出 `class_name`/`class_label`/`class_id`/`usage`，运行步骤显示命中分类。详见 [docs/QUESTION-CLASSIFIER.md](docs/QUESTION-CLASSIFIER.md)。
- **参数提取器**：调用 LLM 按 JSON Schema 从文本中提取多个类型化参数；支持字符串/数字/布尔/各类数组、必填与枚举选项、输入/指令模板、共享模型变量、模型参数与本地图片视觉；输出各参数字段及 `__is_success`/`__reason`/`__usage`。详见 [docs/PARAMETER-EXTRACTOR.md](docs/PARAMETER-EXTRACTOR.md)。
- **变量聚合器**：按候选引用顺序选择第一个已执行分支的输出，支持纯文本与 grouped 两种模式、条件分支汇合、空输出/全未命中语义与 DSL 分组往返。详见 [docs/VARIABLE-AGGREGATOR.md](docs/VARIABLE-AGGREGATOR.md)。
- **文档提取器**：从本地路径或路径数组读取文档并提取文本；支持文本/代码/JSON/YAML/CSV/TSV（Node 内处理）以及 PDF/DOCX/XLSX/PPTX（DSH Python 辅助，依赖 pypdf/python-docx/openpyxl/python-pptx）；支持多文件数组、空输入、大小限制与明确错误码。详见 [docs/DOCUMENT-EXTRACTOR.md](docs/DOCUMENT-EXTRACTOR.md)。
- **列表操作符**：对 JSON 数组文本按 filter → extract → order → limit 固定顺序处理；支持字符串/数字/布尔/文件元素、多条件过滤、文件字段过滤/排序、模板值与明确错误码。详见 [docs/LIST-OPERATOR.md](docs/LIST-OPERATOR.md)。
- **工具节点（DSH Agent 桥接）**：通过真实 DSH Agent 工具循环完成工具任务，复用 Agent 的权限/审批/沙箱、preset、工作目录、超时、步数软上限与模型覆盖；支持可选“工具提示”（仅提示、不强制）和只读宿主作用域工具清单；输出 `text` 及 sessionId/provider/model/steps/toolCalls/turnEndReason/usage 字段，支持重试、默认值和异常分支。DSH 无按工具名直接执行的插件 API，节点不直接调用 `ToolDefinition`；Dify 工具市场、凭据与参数 Schema 不迁移，Dify `tool` 导入仍跳过，Studio 工具节点导出为占位节点。详见 [docs/TOOL-NODE.md](docs/TOOL-NODE.md)。
- **迭代节点（Iteration）**：对 JSON 数组逐项执行线性子步骤，支持串行/受限并行（1–100）、`terminated` / `continue-on-error` / `remove-abnormal-output` 三档单项失败策略、数组输出拍平、`item`/`index` 变量与子步骤默认值回退；子步骤是完整普通节点，可在 Inspector 中增删、排序、编辑（不显示在顶层画布），输出可按子节点/字段选择并带 `iterationId/Index/Length` 步骤标记。当前迭代体仅支持线性普通节点（不含条件分支、问题分类器、嵌套/循环）；Dify 迭代 DSL 导入导出支持线性子步骤。详见 [docs/ITERATION-NODE.md](docs/ITERATION-NODE.md)。
- **循环节点（Loop）**：按 `loopCount`（1–100）串行重复线性子步骤；支持循环变量（8 种类型、常量/变量引用初始化、后声明变量引用前序变量）、每轮通过同名 `variable-assigner` 写回、AND/OR 终止条件（引用循环变量/子步骤输出/外层变量）以及显式 `loop-end` 跳出步骤；输出最终循环变量与 `loop_round`，步骤字段含 `loop_count`/`completed_reason`，子步骤带 `loopId/Index/Length` 标记。当前循环体仅支持线性普通节点/loop-end，不含条件分支与嵌套循环/迭代；不做首轮前 break 预检。Dify Loop DSL 支持线性子步骤、循环变量与终止条件导入导出。详见 [docs/LOOP-NODE.md](docs/LOOP-NODE.md)。
- **人工介入节点（Human Input）**：运行到该节点时暂停工作流，展示本地表单；支持段落/单选/文件路径/文件路径数组字段、字段默认值、动作按钮分支、超时过期校验、暂停点持久化、刷新恢复和「放弃等待」；提交值作为节点字段与渲染输出，按所选动作出线继续，支持流式续跑。暂停与恢复使用暂停时的工作流快照，暂停期间不写历史；文件字段仅保存本地路径文本。详见 [docs/HUMAN-INPUT.md](docs/HUMAN-INPUT.md)。
- **定时触发器（Schedule Trigger）**：作为根节点按可视化计划（每小时/每天/每周/每月）或 5 字段 Cron/@ 宏自动运行工作流；支持 IANA 时区、启停开关、保存立即同步、后台 5 秒轮询、计划状态持久化、下次运行估算、成功/失败/暂停状态与 `source:'schedule'` 运行历史；与「开始」节点互斥，手动点击「运行」以 `trigger_source=manual` 测试下游。详见 [docs/SCHEDULE-TRIGGER.md](docs/SCHEDULE-TRIGGER.md)。
- **集成触发器（Integration Trigger）**：作为根节点接收本地事件，按节点声明的 JSON Schema 校验负载，将事件字段与静态事件参数合并后运行工作流，写入 `source:'integration'` 运行历史；支持多个集成触发器根节点、事件名校验、人工介入暂停/恢复；Inspector 提供 Schema 示例负载的「模拟事件」按钮，Host 提供 `/integration-event` 本地入口。Dify `trigger-plugin` 的 provider/订阅/插件元数据与输出 Schema 可导入导出，但 provider 回调与订阅投递不迁移。详见 [docs/INTEGRATION-TRIGGER.md](docs/INTEGRATION-TRIGGER.md)。
- **Webhook 触发器（Webhook Trigger）**：作为根节点接收实际 HTTP 请求；支持 GET/POST/PUT/PATCH/DELETE/HEAD、JSON/表单/文本/multipart/octet-stream、Header/查询参数/请求体校验与类型转换、自定义状态码/响应体、异步（默认）或同步执行、`source:'webhook'` 运行历史和人工介入暂停；Inspector 可生成并发送模拟请求到同源认证入口 `/workflow-canvas/webhook/<appId>/<nodeId>`。Dify `trigger-webhook` 的配置可导入导出，但公网 webhook URL、文件变量与 Dify 内部 timeout 不迁移。详见 [docs/WEBHOOK-TRIGGER.md](docs/WEBHOOK-TRIGGER.md)。
- 新增 **Code**（Python / JavaScript，`main(inputs)`；DSH 只读沙箱 + 子进程，fail closed）与 **HTTP**（SSRF 防护、禁止私网/回环、不跟随重定向）节点。
- **LLM 模型覆盖与变量辅助**：Inspector 可选 provider/model、温度、推理强度；LLM/模板/条件/变量赋值/HTTP 节点提供「可用变量」面板，点击复制引用。
- **多工作流**：应用下拉切换、新建、**复制**、删除、可编辑名称；复制会生成「X 副本」并自动切换到副本（不含运行历史），原应用不变；数据存 `index.json` + `workflows/<id>.json`，旧 `workflow.json` 自动迁移；`exports/` 保存导出的 Dify DSL。
- **Dify DSL 子集导入/导出**：工具栏「导入 DSL / 导出 DSL」；支持 23 类 Dify 节点导入映射与 24 类 Studio 节点导出（含 Answer、问题分类器、参数提取器、变量聚合器、文档提取器、列表操作符、工具、迭代、循环、人工介入、定时触发器、集成触发器、Webhook 触发器及内部 loop-end 步骤、知识检索；Agent 与工具为占位导出，Dify tool 导入跳过，迭代与循环仅支持线性子步骤，人工介入为本地表单/动作分支，定时触发器为根节点计划，集成触发器保留 provider/事件元数据但订阅回调不迁移，Webhook 触发器保留方法/参数/响应/async_mode 但本地认证入口与文件变量不迁移，知识检索为占位导出/需重绑数据集；详见 [docs/DIFY-DSL.md](docs/DIFY-DSL.md)）；导出写入 `~/.dsh/workflow-canvas/exports/*.dify.yml`。
- **Agent 节点**：通过 DSH 官方 `agents.create` + `followup` 运行真实 Agent（带工具循环、权限/审批/沙箱），可使用 preset、工作目录（cwd）、超时与步数软上限；会话按 DSH 正常会话持久化。详见 [docs/AGENT-NODE.md](docs/AGENT-NODE.md)。
- **撤销/重做**：工具栏 ↶ / ↷ 或 `Ctrl/Cmd+Z`、`Ctrl/Cmd+Shift+Z`、`Ctrl/Cmd+Y`；覆盖节点/连线增删、移动、属性编辑与重命名（350 ms 防抖、最多 50 步，输入框聚焦时保留原生文本撤销）；窄面板下工具栏自动分组换行。
- **流式运行**：`POST /workflow-canvas/run-stream`（NDJSON）逐步推送 `node-start / node-token / node-reasoning / node-end / run-paused / run-end`；运行面板实时显示当前节点、节点进度与 LLM 逐 token 文本/推理过程，完成后切换到最终输出与步骤明细；`/run` 一次性接口保持兼容。详见 [docs/STREAMING.md](docs/STREAMING.md)。
- **取消运行**：流式运行中工具栏「运行」变为红色「停止」，运行面板也有「停止运行」；点击后断开 `/run-stream`，Host 通过 `AbortSignal` 中止当前节点（LLM/Agent/HTTP/Code 透传，同步节点在边界停止），取消的运行以 `RUN_CANCELLED` 失败记录进入历史；`/run` 不支持取消。详见 [docs/CANCEL.md](docs/CANCEL.md)。
- **运行历史**：每次运行（含失败）按工作流持久化到 `runs/<appId>.json`，保留最近 20 次；运行面板「历史 (N)」可查看成功/失败列表并回放结果或错误，支持清空（确认）；每条记录含输入、结果/错误、耗时、来源（run/stream）与时间。详见 [docs/RUN-HISTORY.md](docs/RUN-HISTORY.md)。
- **单节点调试（运行到此节点）**：选中节点后点击 Inspector 的「▶ 运行到此节点」，从「开始」沿真实路径执行到该节点即停止；不执行后续节点、不写入运行历史；运行面板显示「运行到此节点 · 节点名」与当前输出、已执行步骤。详见 [docs/NODE-DEBUG.md](docs/NODE-DEBUG.md)。
- **仅运行节点**：Inspector 的「▶ 仅运行节点」打开输入弹窗（预填 Start 默认输入，可改写）；只执行当前节点，不跑上游/下游，variables/outputs 为空；不写运行历史；结果面板显示「仅运行节点 · 节点名」与单步输出。详见 [docs/SINGLE-NODE.md](docs/SINGLE-NODE.md)。
- **画布运行态标记**：运行时节点实时高亮——执行中为蓝色描边 + 旋转指示，完成为绿色描边 + ✓，失败为红色描边 + `!`，人工介入等待时为橙色描边 + `…`；未执行的节点保持不变；与运行面板/流式事件同步，新运行、切换工作流、查看历史或清空结果时重置。
- **Agent 模型覆盖 UI**：Agent 节点 Inspector 新增 provider/model 分组下拉（留空跟随 DSH 默认模型）、推理强度输入与生效模型提示；Host 已支持 `provider/model/reasoningEffort` 覆盖。
- **修复（2026-12-29）**：DSH 重启/重载后 Host 半区未完成注册时，LLM 节点的模型下拉会退化为只有「DSH 默认模型」且 API 报 405。根因为插件未声明核心服务依赖，服务重建/晚就绪时不会重新执行 `apply`。现已在 Host 声明 `inject = ['webServer', 'tools']`，确保路由与工具在服务就绪后注册、并在服务重建时自动重挂；重新启用插件后已验证下拉列出 22 个模型并可切换覆盖（节点显示 `deepseek-account / deepseek-flash`）。
- Host 引擎从线性顺序升级为「确定性路径遍历」：if-else true/false 分支、变量赋值、未选分支跳过、环/不可达校验。
- 画布：分组节点面板（**点击或拖拽**添加节点；键盘 Enter/Space 亦可）、if-else 双出口（true 绿 / false 红）、条件与变量赋值编辑器、变量提示、运行面板分支/变量回显。
- 真实运行验证：开始 → 条件分支 → 真/假模板 → 结束，输出 `TRUE:ok`，步骤显示 `true 分支`；验证后已恢复原 P0 工作流。
- 真实运行验证：Python → JS 代码节点输出 `js(py:hello)`；HTTP GET `https://example.com` 成功返回页面；验证后均已恢复 P0 工作流。
- 真实 GUI 验证：多工作流「新建 → 删除」；导出默认工作流到 `exports/…dify.yml`；导入 `docs/examples/sample.dify.yml` 后运行输出 `Imported: hello from dify`。
- 真实 GUI 验证：默认工作流点击「复制」→ 应用下拉/名称变为「新工作流 副本」、画布内容一致、index 变 2 项且 active 指向副本；原 `default.json` SHA-256 未变；随后「删除 → 确定」回到「新工作流」、index 仅剩 default。
- 真实 GUI 验证：`开始 → Agent → 结束` 任务“列当前目录 3 项并总结”，Agent 用 `pwsh` 工具完成（3269 ms，会话日志含 tool/call + tool/result）；默认 cwd 为 DSH profile 目录，编程任务请填写 cwd。
- 真实 GUI 验证（工具节点）：临时 `开始 → 工具 → 输出`，任务“只读列出当前工作目录文件名”，在隔离目录运行成功，输出 `文件名：alpha.txt，beta.txt，gamma.txt`；步骤 `steps=2, toolCalls=1, turnEndReason=completed`，会话日志含 `pwsh` 的 `tool/call` 与 `tool/result`，耗时 3249 ms；验证后恢复默认工作流与数据。
- 真实 GUI 验证（迭代节点）：临时 `开始（["苹果","香蕉","葡萄"]）→ 串行翻译（迭代/LLM）→ 重置数组 → 并行标记（迭代/模板，并行 2）→ 输出` 运行成功，输出 `["word=x idx=0","word=y idx=1","word=z idx=2"]`；串行迭代输出 `["apple","banana","grape"]`（3 次真实 LLM 调用），两个迭代步骤均 `iteration_length=3, failed=0, succeeded=3`；共 11 步，最终运行耗时 2685 ms；界面核验迭代 Inspector、隐藏子步骤编辑、返回迭代与 item/index 可用变量；验证后恢复默认数据。
- 真实 GUI 验证（循环节点）：临时三循环串联——`条件跳出`（上限 5，n≥2 终止）、`固定三轮`（上限 3）、`显式跳出`（上限 5，loop-end）——运行成功；命名输出显示 `a_n=2/a_round=2/a_reason=loop_break`、`b_m=3/b_round=3/b_reason=loop_completed`、`c_k=1/c_round=1/c_reason=loop_break`；共 12 步，子步骤显示 `循环 1/5` 等标记；界面核验循环 Inspector、循环变量/终止条件、loop-end 行、隐藏子步骤编辑与循环变量可用引用；验证后恢复默认数据。
- 真实 GUI 验证（人工介入节点）：临时 `开始 → 人工审核（段落/单选/文件/文件列表，4 字段）→ 批准输出 / 拒绝输出` 运行后暂停，填写表单并分别点击「批准」「拒绝」沿两条动作分支完成；批准输出包含 `ok_action=批准` 与渲染内容（附件 `C:/tmp/review.pdf`），拒绝输出为 `no_comment=界面审核：附件缺失，退回, no_action=拒绝`；两次运行均成功，历史共 2 条；界面核验暂停表单、动作按钮、刷新后恢复待处理表单与「放弃等待」；恢复验证前数据（`activeId=default`、`apps=2`、`runs/default=1`、默认工作流哈希 `0F22366D…`），清理临时脚本/备份。
- 真实 GUI 验证（定时触发器）：临时 `每分钟定时（Cron "* * * * *"，UTC，启用）→ 整理 → 结束` 运行成功；后台在 00:20:00 与 00:21:00 各自动触发一次，历史来源为 `定时`（`source:'schedule'`），耗时 51 ms / 43 ms，输出含 `scheduled=2026-12-30T16:20:00.000Z`、`source=schedule`，计划下次推进到 00:22；界面核验「触发器」分组、`SCHED` 根节点、无入线句柄、预览下次时间与 Inspector 的计划模式/Cron/时区/下次估算；手动点击「运行」得到 `source=manual`；验证后恢复原数据并清理计划状态。
- 真实 GUI 验证（集成触发器）：临时 `订单事件（集成触发器，eventName=order.created，消息必填/数量/区域，事件参数 region=cn）→ 整理 → 输出` 运行成功；点击「模拟事件」输出 `summary=示例值;amount=1;region=cn;source=integration`、`trigger_source=integration`，历史来源显示「集成」（3 ms），手动点击「运行」得到 `trigger_source=manual`、字段为空/静态值；Inspector 核验事件名、提供方、Schema 字段、事件参数与本地入口示例；验证后恢复原数据（`activeId=default`、`apps=2`、`runs/default=1`、默认工作流哈希 `0F22366D…`，无 `schedules/`、无 `pauses/`），清理临时应用与备份。
- 真实 GUI 验证（Webhook 触发器）：临时 `订单 Webhook（POST application/json；必填 X-Token/page/message；响应 202 {"ok":true,"queued":true}；异步）→ 整理 → 输出` 运行成功；Inspector 核验方法、Content-Type、状态码、异步开关、Header/查询/请求体类型、字段摘要、本地路径与示例请求；点击「模拟请求」得到 `HTTP 202 Accepted`，异步运行历史来源显示「Webhook」（3 ms），输出含 `token=sample-value;page=1;message=示例值;amount=1;meta={"key":"value"};source=webhook`；验证后恢复原数据（`activeId=default`、`apps=2`、`runs/default=1`、默认工作流哈希 `0F22366D…`，无 `schedules/`、无 `pauses/`），清理临时应用与备份。
- 真实 GUI 验证：删除 LLM 节点后工具栏/快捷键撤销、重做恢复（撤销后 LLM 与两条边复原）；重命名防抖后撤销恢复原名；全程未保存，`workflows/default.json` 前后 SHA-256 一致。
- 真实 GUI 验证：临时 `开始 → LLM → 结束`（约 1500 字文章 prompt）运行时，界面先显示「实时输出 · LLM / 等待模型输出… / 开始 完成 / LLM 执行中…」，运行中已渲染部分文本且按钮仍为「运行中…」；完成后显示最终输出，LLM 步骤 **25915 ms**；随后恢复默认工作流。
- 真实 GUI 验证：默认工作流运行后出现「历史 (1)」，列表显示成功 + 耗时 + 流式标记；点击回放显示「历史记录 · 时间」与完整输出/步骤；临时无效引用运行失败后「历史 (2)」按新→旧显示失败/成功，失败记录可回放错误；「清空历史」确认后列表清空；验证后恢复默认工作流。
- 真实 GUI 验证：选中 LLM 点击「运行到此节点」→ 仅执行「开始」「LLM」（无「结束」），状态「已运行到节点「LLM」」，无历史按钮；随后完整运行 → 步骤含「结束」且出现「历史 (1)」；`runs/default.json` 只记录完整运行，证明预览不写历史。
- 真实 GUI 验证：预览运行期间「开始」节点显示绿色 ✓ 与绿色描边、「LLM」显示蓝色运行态描边；完成后「开始」「LLM」均显示绿色 ✓，未执行的「结束」不标记。
- 真实 GUI 验证：临时约 1500 字 prompt 的 `开始 → LLM → 结束` 运行约 15.3 s 后点击「停止运行」→ 工具栏恢复「运行」、错误 banner「运行已取消」、「开始」绿色 ✓、「LLM」红色 `!`、「结束」无标记、「历史 (1)」出现；`runs/default.json` 记录 `status=error, source=stream, ms=15346, error.code=RUN_CANCELLED, 无 result`，证明 Host 侧已中止；随后恢复默认工作流并移除测试历史。
- 真实 GUI 验证：临时 `开始 → 回答`（无 End）工作流，面板显示「回答」节点、画布渲染 `ANSWER`、Inspector 可编辑「回答内容」；运行输出 `答复：hello answer`，步骤「开始 / 回答」，两节点绿色 ✓，「历史 (1)」；随后恢复默认工作流。
- 真实 GUI 验证：默认工作流选中 LLM →「仅运行节点」→ 输入改写为「请只回答：SINGLE-NODE-OK。不要解释。」→ 输出 `SINGLE-NODE-OK`；步骤仅「LLM」1 步（688 ms，56 in / 47 out tokens）；画布仅 LLM 绿色 ✓；无历史按钮、`runs/` 未创建。
- 真实 GUI 验证：点击节点面板「回答」→ 节点添加在画布中心并选中（未保存），`Ctrl+Z` 撤销后恢复；撤销禁用、重做可用；证明点击添加与历史集成正常。
- 真实 GUI 验证（Agent 取消）：`开始 → Agent → 回答` 任务执行 `Start-Sleep -Seconds 30`，运行约 16.8 s 后点击「停止运行」→ 界面「运行已取消」、Agent 红色 `!`、历史 `RUN_CANCELLED`；DSH 会话日志显示 `pwsh` 子进程 `status=killed`、`tool/result` 为 `Error: tool call aborted`（AbortError/ABORTED）、`turn/end` 为 `aborted(hook: workflow-canvas workflow cancelled)`。
- 真实 GUI 验证（Agent 超时）：`timeoutMs=3000` 的任务执行 `Start-Sleep -Seconds 20` → 约 3.2 s 后报「节点「Agent」失败：Agent 执行超时（AGENT_TIMEOUT）」，历史 `ms=3190, error=AGENT_TIMEOUT`；会话日志显示 pwsh job `killed`、`turn/end aborted(hook: workflow-canvas agent node timeout)`。
- 真实 GUI 验证：临时 `开始 → Agent → 结束` 中 Agent Inspector 显示模型下拉（默认「DSH 默认模型（跟随设置）」）、推理强度输入与生效模型；展开下拉列出 22 个模型项；未实际以非默认模型运行 Agent（Host 路由测试覆盖）。
- 测试：Host 冒烟覆盖模板/分支/变量/缺失变量/无效图/旧版迁移/BOM 容忍；tsc、构建、client smoke 通过。

## P2 进展（2026-12-29）

- **运行监控**：工具栏「监控」打开只读聚合面板——总运行次数、成功率、平均耗时、Token 总量（输入/输出）；按工作流统计（运行数、成功率、平均耗时、Token、最近运行）；跨工作流最近运行（状态、应用、时间、耗时、输出/错误预览）。数据来自保留的运行历史（每工作流最近 20 次）；支持刷新与 `Esc`/遮罩关闭。详见 [docs/MONITOR.md](docs/MONITOR.md)。
- **本地知识库（基础版）**：工具栏「知识库」管理本地知识库——创建/删除知识库、添加/删除文档（粘贴或读取 `.txt/.md/.json/.csv/.log` 文本文件，≤300k 字符；约 450 字分块、80 字重叠）、检索测试（BM25 词法检索，Top K 1–10，展示命中块、chunk 序号与得分）；数据存 `knowledge/index.json` 与 `knowledge/<kbId>.json`，与工作流/运行数据隔离。v1 为纯词法检索（无 embedding/向量），无 PDF/DOCX 解析。详见 [docs/KNOWLEDGE.md](docs/KNOWLEDGE.md)。
- **知识检索节点（knowledge-retrieval）**：节点面板「知识库」分组新增知识检索节点——Inspector 选择本地知识库、查询模板（默认 `{{input}}`）、Top K（1–10）、得分阈值；运行时调用本地 BM25 检索，输出 `[n] 标题 (chunk, score)` + 命中块文本，fields 提供 kbId/kbName/count/totalChunks/topK/tookMs/sources；可接 LLM/Answer/模板下游。Dify DSL 支持有损映射（需在 Dify 侧重绑数据集）。详见 [docs/KNOWLEDGE-NODE.md](docs/KNOWLEDGE-NODE.md)。
- **发布为 DSH 工具 `workflow_canvas_run`**：插件加载时自动把「运行已保存工作流」注册为 DSH Agent 工具（`ctx.tools.register`）；Agent 可按 id/精确名称/当前激活应用运行并传入 input，返回最终输出、步数、耗时与 token；工具运行写入运行历史/监控（source 记为 run）；只读解析、不切换 active 应用；尊重取消 signal。不新增外部 HTTP 接口，鉴权沿用 DSH 工具管线。详见 [docs/PUBLISH.md](docs/PUBLISH.md)。
- 真实 GUI 验证：4 条真实历史（1 条 LLM 成功 3022 ms / 464 tokens、2 条 Answer 成功、1 条 Answer 失败）→ 监控面板显示 总运行 4、成功率 75.0%、平均耗时 757 ms、Token 464（53 in / 411 out）；按工作流 1 行；最近运行 4 行按新→旧含失败记录；`Esc` 关闭。之后清理测试历史并恢复默认工作流。
- 真实 GUI 验证（知识库）：创建「产品手册」→ 添加 450 字文档「工作流引擎说明」（1 块）→ 查询「取消运行时如何标记？运行历史会记录什么？」得到 `#1 工作流引擎说明 chunk 1 · 得分 3.811`（`1 总块数 · Top 3 · 1 ms`）→ 删除知识库并确认；验证中发现并修复「末尾窗口继续重叠产生 81 个尾部块」的分块 bug，补充回归测试。
- 真实 GUI 验证（知识库文件读取）：创建「文件导入验证」→「读取文本文件」选择 `kb-sample.md`（342 字符）→ 标题自动为 `kb-sample`、正文填入 → 添加文档后 `1 docs · 1 块`、`342 chars · 1 块`。
- 真实 GUI 验证（知识检索节点）：临时工作流 `开始 → 知识检索 → 回答`（知识库「产品手册」，query `{{input}}`，Top K 3）运行成功：最终输出 `检索结果：[1] 工作流引擎说明 (chunk 1, score 3.811)` + 完整块文本；步骤「开始 0 ms / 知识检索 4 ms / 回答 0 ms」，三节点绿色 ✓，历史 (1)。
- 真实 Agent 端到端验证（工具发布）：`cordis_inspect` 确认当前 Agent 工具列表包含 `workflow_canvas_run`；运行 `开始 → Agent → 回答`（任务要求调用工具运行 `wf-toolquick`，input=`agent-tool-ok`）→ Agent 2344 ms 完成，输出 `答复：agent-tool-ok`；`runs/wf-toolquick.json` 新增 `source=run, input=agent-tool-ok, output=答复：agent-tool-ok`；activeId 保持 default。

详细记录：[docs/P1-PROGRESS.md](docs/P1-PROGRESS.md)、设计：[docs/P1.0-DESIGN.md](docs/P1.0-DESIGN.md)。

## LLM 节点增强（Dify 对齐 Block A/B/C/D、AI 生成、模型变量、Jinja2 与视觉，2026-12-29/30）

- **多角色提示消息**：LLM Inspector 改为可排序的消息列表（system/user/assistant，可多条），每条消息支持变量；旧 `systemPrompt` + `prompt` 工作流自动折叠为消息并可继续运行；Dify DSL 导入/导出保留角色与顺序。
- **模型参数**：temperature、max_tokens（`maxTokens`）、reasoning_effort（沿用节点级模型覆盖）。DSH 当前未暴露 top_p/频率惩罚/存在惩罚，默认 pi-ai 适配器拒绝 stop，因此这些控件暂不提供并在 Dify DSL 导入时给出 warning。
- **推理内容分离**：DSH 原生 reasoning 始终单独写入 `reasoning_content`；打开「启用 `<think>` 推理标签分离」后标签内容从 `text` 剥离；新增流式 `node-reasoning` 事件与运行面板「推理过程」；下游可引用 `{{#nodes.<id>.reasoning_content#}}`。
- **结构化输出（Block B）**：LLM Inspector 新增「启用结构化输出」——「字段」可视化编辑器可增删顶层字段并编辑类型（string/number/integer/boolean/object/array/enum）、必填、描述、枚举值；「JSON Schema」页可直接编辑 Schema 文本。DSH 无原生 `response_format`，运行时通过提示词注入 Schema（Dify 回退方式），对模型输出做代码围栏/散文容错解析与 Schema 校验（嵌套对象/数组/枚举/附加字段/边界/组合等常见关键字）；成功后输出规范化 JSON、`structured_output` 字段及 `structured_output.<key>` 顶层字段变量；错误码 `LLM_STRUCTURED_OUTPUT_SCHEMA_INVALID` / `INVALID` / `MISMATCH`。Dify DSL 双向映射 `structured_output_enabled`/`structured_output.schema`。原生结构化输出未实现；AI 生成见下。
- **AI 生成 Schema（Block B 补充）**：结构化输出新增「AI 生成」页签——用自然语言描述字段/类型/必填项，Host 通过 DSH LLM 生成并校验 JSON Schema，自动切到 JSON Schema 页并可继续在字段页编辑。生成的 Schema 会强制为闭合根 object、规范化 `required`、拒绝 `$ref`；端点 `POST /workflow-canvas/generate-schema`。真实 DSH 已验证（默认 LLM 生成 sentiment/confidence/summary 的完整 Schema），未保存并恢复默认数据。
- **错误处理（Block C）**：LLM / HTTP / Code / Agent / 工具 Inspector 新增「异常处理」——失败时重试（最大 1–10 次、间隔 100–5000ms，可选指数退避）、策略「使用默认值继续」或「走异常分支」。默认值编辑器按节点输出字段配置（LLM/Agent/工具 `text`，HTTP `text`/`status`/`headers`，Code 可添加字段）；失败时自动输出 `error_message` 与 `error_type`。异常分支节点底部有橙色 `error` 出口，需连接到处理节点；成功时仍走正常出口。流式运行新增 `node-retry` 事件并在客户端丢弃失败尝试的部分输出；步骤显示重试次数与回退标记。Dify DSL 双向映射 `retry_config`（含 `exponential_backoff`）、`error_strategy`、`default_value` 与异常分支出线（工具节点在导出时保留这些字段，Dify tool 导入仍跳过）。Dify 0.10.0 没有独立备用模型字段，可用异常分支连接第二个 LLM 节点实现。
- **模型变量（Block E）**：工具栏「模型变量」面板管理环境变量 LLM 类型（变量名、provider/model、温度、最大 Token、推理强度、说明）；LLM Inspector 新增「使用工作流环境变量模型（共享）」，多个 LLM 节点按名称引用同一模型配置。变量带 completion 参数时覆盖节点参数，否则节点参数回退；缺失变量报 `LLM_ENV_MODEL_NOT_FOUND`（不调用模型）。Dify DSL 双向映射 `environment_variables` 与 `model_selector`；当前仅支持 LLM 类型。真实 DSH 已验证创建 `SHARED_MODEL`、绑定 LLM 并成功运行（904 ms），测试后恢复默认数据。
- **Jinja2 模板（Block F 部分）**：每条提示消息可切换 Jinja2，模板使用映射的输入变量（如 `q = {{input}}`）；支持 `{% for %}`、`{% if %}`、常用过滤器，JSON 数组/对象自动解析为可遍历值，未定义变量严格报错；变量重命名同步替换模板标签中的名称。渲染失败返回 `LLM_JINJA2_RENDER_ERROR`（不调用模型）。Dify DSL 双向映射 `edition_type`/`jinja2_text` 与 `prompt_config.jinja2_variables`。真实 DSH 已验证条件与映射渲染，运行成功 803 ms，输出以 `JINJA2-OK` 开头。
- **上下文与引用（Block D）**：LLM Inspector 新增上下文开关与变量输入，可一键在最后一条普通用户消息中插入 `{{#context#}}`；普通消息/旧字段按字面注入上下文，知识检索 `result` 别名提供检索文本，`sources` 自动写入 LLM 的 `citations` 字段并在运行结果中显示「引用来源」。Dify DSL 双向映射 `context.variable_selector` 与知识检索 `result`。真实 DSH 已验证从临时知识库检索并引用，运行成功 598 ms（LLM 594 ms），引用来源为「上下文说明#1」。
- **视觉/图片输入（Block F 部分）**：LLM Inspector 新增视觉开关、本地图片路径（每行一个，最多 8 张）与图片细节；运行时经 `ctx.attachments.saveImage` 转为附件，作为 DSH 图片内容块附加到最后一条 user 消息。文本模型由 DSH 自动降级为占位文本。Dify DSL 保留 `vision` 启用状态与 detail，文件变量/选择器不迁移并 warning。真实 DSH 默认模型识别测试图片 `VISION-42`，运行成功 852 ms（LLM 849 ms）。
- 详见 [docs/LLM-NODE.md](docs/LLM-NODE.md)（含 Dify 文档逐项覆盖矩阵与下一块计划）、[docs/ERROR-HANDLING.md](docs/ERROR-HANDLING.md)、[docs/MODEL-VARIABLES.md](docs/MODEL-VARIABLES.md)、[docs/JINJA2.md](docs/JINJA2.md)、[docs/CONTEXT-CITATIONS.md](docs/CONTEXT-CITATIONS.md) 与 [docs/VISION.md](docs/VISION.md)；新增 `tests/llm-node-smoke.mjs`、`tests/llm-structured-output-smoke.mjs`、`tests/error-handling-smoke.mjs`、`tests/environment-variables-smoke.mjs`、`tests/jinja2-smoke.mjs`、`tests/context-citations-smoke.mjs`、`tests/vision-smoke.mjs`。

## P0 验证状态（2026-12-28）

- 类型检查、构建、Host 冒烟、Client bundle 冒烟全部通过；
- 已通过 `plugin_manager install_bundle` 安装为 `workflow-canvas`，主面板与侧栏入口在真实 GUI 中可见；
- 真实 GUI 中完成：画布加载 → 保存到 `~/.dsh/workflow-canvas/workflow.json` → 运行（默认模型 `qwen-token-plan-cn / deepseek-v4.1-flash`，约 6.7 s）；
- 与 `dsh-visual-workflow` 零共享：旧插件目录与 `~/.dsh/visual-workflow` 未修改，新数据目录 `~/.dsh/workflow-canvas/` 独立。


详见 [P0 验证记录](docs/P0-VERIFICATION.md) 与 [P1 计划](docs/P1-PLAN.md)。Dify 画布可复用性评估见 [docs/research/dify-canvas-extraction.md](docs/research/dify-canvas-extraction.md)：Dify 工作流前端约 13.3 万行且深耦其应用层，不适合直接抽取；最终实现为**自建 React Flow 画布**，未复制 Dify 源码或前端资源，仅依据公开的 Dify DSL 字段契约实现兼容导入/导出（见 [NOTICE](NOTICE)）。

## 获取与安装（公开仓库）

本仓库已设为公开，可随时下载：

- `git clone https://github.com/Wlx1400/dsh-workflow-canvas.git`
- 或在 GitHub 页面点击 **Code → Download ZIP**。
- 或从 [Releases v0.9.0](https://github.com/Wlx1400/dsh-workflow-canvas/releases/tag/v0.9.0) 下载 **Source code (zip)**（含 LLM 节点 Block A/B/C/D、AI 生成 Schema、模型变量、Jinja2、上下文与引用、视觉图片输入，以及 [LLM-NODE.md](docs/LLM-NODE.md)、[ERROR-HANDLING.md](docs/ERROR-HANDLING.md)、[MODEL-VARIABLES.md](docs/MODEL-VARIABLES.md)、[JINJA2.md](docs/JINJA2.md)、[CONTEXT-CITATIONS.md](docs/CONTEXT-CITATIONS.md)、[VISION.md](docs/VISION.md)）。
- 在 DSH 的「插件」页添加本地目录，或在 Agent 中用 `plugin_manager install_bundle` 指向克隆/解压后的目录。
- 安装后插件行为 `workflow-canvas`，侧栏入口显示 **DSH Workflow Canvas**；数据默认保存在 `~/.dsh/workflow-canvas/`。

## 快速开始（开发）

以下为开发机示例（路径中的用户名/目录请替换为你自己的环境）；系统 PATH 可能没有 node/pnpm，本环境使用 DSH 自带运行时：

```powershell
$nodeDir = 'C:\Users\wlx20\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\node\bin'
$pnpm = 'C:\Users\wlx20\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\pnpm\bin\pnpm.mjs'
$env:PATH = "$nodeDir;$env:PATH"
& "$nodeDir\node.exe" $pnpm install --dir 'F:\分区2\dsh-plugins\dsh-workflow-canvas'
& "$nodeDir\node.exe" 'F:\分区2\dsh-plugins\dsh-workflow-canvas\scripts\build.mjs'
& "$nodeDir\node.exe" 'F:\分区2\dsh-plugins\dsh-workflow-canvas\node_modules\typescript\bin\tsc' -p 'F:\分区2\dsh-plugins\dsh-workflow-canvas\tsconfig.json' --noEmit
& "$nodeDir\node.exe" 'F:\分区2\dsh-plugins\dsh-workflow-canvas\scripts\smoke-client.mjs'
```

安装到 DSH profile：用 `plugin_manager` 的 `install_bundle`，target 指向本目录绝对路径（或 DSH「插件」页添加本地目录）。插件会注册为 `workflow-canvas` 行；启用后左侧栏出现 **DSH Workflow Canvas** 入口。

## 目录

```
src/shared/workflow.ts   工作流 DSL、节点数据类型、校验、线性执行顺序
src/host/                Host 半区：HTTP API、持久化、LLM 调用、P0 引擎
src/client/index.tsx     Client 半区：React Flow 画布、属性面板、运行面板
src/client/studio.css    画布与控件样式（使用 DSH 主题 token）
src/client/env.d.ts      CSS 文本模块声明
scripts/build.mjs        esbuild 构建（Host ESM + Client DSH 模块格式）
scripts/smoke-client.mjs 客户端 bundle 冒烟检查
cordis.patch.yml         插件行 + dataDir 配置
locale/                  插件管理页标题/描述
icon.svg                 插件图标
docs/DETAIL.md           插件详情页文档
```

## 数据流

- Client 通过同源 `POST /workflow-canvas/{bootstrap,save,run}` 访问 Host（同源来源校验；无 token）。
- Host 将工作流保存到 `$DSH_HOME/workflow-canvas/index.json`（activeId + apps）与 `workflows/<id>.json`（原子写；旧 `workflow.json` 首次迁移并保留备份）。
- `run`：校验单链路 → Start 输出用户输入 → LLM 节点渲染多角色消息（缺省回退旧 system/user 模板）→ 通过 `ctx.llm.stream()` 调用 DSH 模型（可带 temperature / maxTokens / reasoningEffort）→ 收集文本与 `reasoning_content` → End 输出最终文本。
- Client bundle：React 走宿主模块表，`@xyflow/react` 与 CSS 文本内联；不引入 `@deepseek-ai/*` 运行时代码。

## 独立性与边界

- 不 import/复用 `dsh-visual-workflow` 的任何模块、服务或数据；数据目录为 `~/.dsh/workflow-canvas/`，与其 `~/.dsh/visual-workflow/` 分离。
- 不修改 DSH 核心、不替换 app root、不使用 iframe。
- P0 的 `/workflow-canvas` 接口采用本机同源信任模型（与现有 DSH 插件一致）；发布给他人使用前需要再加鉴权（P2）。

## 参考

- DSH 插件开发：`dsh-doc` skill（plugin-development / host-plugin / ui-plugin / practices）。
- Dify 工作流概念与节点类型：本项目为独立实现，未复制 Dify 源码。

## 许可证与第三方声明

- 本项目原创代码与文档采用 **Apache License 2.0**，见 [LICENSE](LICENSE)；再分发时请保留 [NOTICE](NOTICE) 与许可证副本。
- 本项目为独立实现：**不包含 Dify 源代码、前端组件、LOGO 或其他 Dify 素材**；仅按公开的 Dify 工作流 DSL 字段契约实现兼容导入/导出。「Dify」仅用于说明兼容性，是其权利人的商标；本项目与 Dify 官方无关联，也未获得其背书。
- Dify 本身采用修改版 Apache 2.0（包含多租户商业授权、前端 LOGO/版权保留以及外观专利提示等附加条款）。其许可证参考副本见 [third_party/Dify-LICENSE.txt](third_party/Dify-LICENSE.txt)，说明见 [third_party/README.md](third_party/README.md)；该许可证适用于 Dify，不适用于本项目的原创代码。
- 以上为工程层面的许可与来源说明，不构成法律意见；如计划商业发行，建议就 Dify 许可证中的交互设计/外观专利提示自行咨询专业意见。
