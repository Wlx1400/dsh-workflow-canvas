# DSH Workflow Canvas — 阶段交付报告

> 日期：2026-12-30 · 环境：DSH Desktop `0.4.0-rc.1`（Windows）· 仓库：`F:\分区2\dsh-plugins\dsh-workflow-canvas`
> 约束：从零新建独立插件；**不依赖 Docker / 外部数据库 / 额外 Python 服务**；与 `dsh-visual-workflow` 零代码/零数据/零运行态共享（旧插件与 `~/.dsh/visual-workflow` 全程未修改）。

## 1. 交付结论

- 已作为独立插件安装为 `workflow-canvas`（DSH 侧栏 **DSH Workflow Canvas**，主面板工作台），使用 DSH 模型服务与官方 Agent 运行时，数据仅写入 `~/.dsh/workflow-canvas/`。
- 完成 P0 技术验证（React Flow 画布、Start→LLM→End、保存/加载/运行、持久化，以及 Dify 画布复用性评估）与 P1 核心阶段（11 类节点、图引擎、分支/变量、DSL 子集、调试/流式/取消/历史等）。
- 启动并交付 P2 首批能力：运行监控、本地知识库与知识检索节点、工作流复制、**发布为 DSH 工具 `workflow_canvas_run`**。
- 最终测试（含 2026-12-29/30 LLM Block A/B/C/D、AI 生成、Block E/Jinja2 与视觉新增套件）：21 个 Host/端到端 smoke 套件 + Client bundle smoke + `tsc --noEmit` + esbuild 构建**全部通过**（0 失败）。
- 旧插件 `dsh-Visual-Workflow` 最近 24 小时 0 个文件改动；数据目录恢复为 `exports/ + workflows/default.json + index.json + 旧 workflow.json`。

## 2. 架构

```
src/shared/    workflow.ts（图模型/归一化/校验约束）、dify-dsl.ts（Dify DSL 子集双向映射）、
               run-events.ts、run-history.ts、monitor.ts、knowledge.ts
src/host/      index.ts（插件入口：本地 API + DSH 工具注册）、http.ts（/workflow-canvas 路由）、
               engine.ts（确定性路径图执行）、single-node.ts（仅运行节点）、nodes.ts（执行器注册表）、
               llm.ts（DSH LLM 流式调用）、agent-node.ts（DSH Agent 运行时）、code-node.ts（DSH 只读沙箱 + 子进程）、
               http-node.ts（SSRF 防护 HTTP）、template.ts、storage.ts（多工作流/历史/监控）、
               knowledge.ts（知识库存储/分块/BM25）、tool.ts（workflow_canvas_run 工具）
src/client/    index.tsx（React Flow 画布、Inspector、运行面板、监控/知识库/单节点弹窗）、studio.css
```

- Host 在 DSH 进程内运行，只通过 `ctx.get(...)` 运行时解析 `webServer`、`llm`、`agents`、`agentPresets`、`tools`、`agentDefaultModel` 等服务；不引入 `@deepseek-ai/*` 编译期依赖。
- Client 为 DSH 客户端插件：React 19 + `@xyflow/react`（React Flow 12），CSS 使用 DSH 主题 token；通过同源 `POST /workflow-canvas/*` 访问 Host；不替换 app root、不使用 iframe。
- 数据目录 `~/.dsh/workflow-canvas/`：`index.json`（应用索引/activeId）、`workflows/<id>.json`、`runs/<appId>.json`（每应用最近 20 条）、`knowledge/`、`exports/`、以及迁移后保留的旧 `workflow.json`。全部原子写；损坏文件隔离回退。

## 3. 节点矩阵（11 类）

| 节点 | 能力要点 |
| --- | --- |
| 开始 start | 默认输入；运行时输入/单节点输入可覆盖 |
| LLM | DSH 模型流式调用；有序多角色提示消息（system/user/assistant，可增删/排序，兼容旧 System/Prompt）；节点级 provider/model/温度/maxTokens/推理强度；原生 reasoning 与 `<think>` 分离、`node-reasoning` 流式输出、`reasoning_content` 输出变量；**结构化输出**（开关、字段/JSON Schema 编辑、提示词回退、JSON 解析与 Schema 校验、`structured_output`/`structured_output.<key>` 输出）；详见 [LLM-NODE.md](./LLM-NODE.md) |
| Agent | DSH 官方 `agents.create` + `followup`/`whenIdle`；工具循环、权限/审批/沙箱；preset、cwd、超时、步数软上限、模型/推理强度覆盖；取消/超时走官方 `cancel` |
| 模板 template-transform | 文本拼装与变量引用 |
| 条件分支 if-else | AND/OR 多条件、12 种比较运算符、true/false 双出口（绿/红边） |
| 变量赋值 variable-assigner | 写入工作流变量供下游 `{{#vars.x#}}` |
| 代码 code | Python/JavaScript `main(inputs)`；DSH 只读沙箱 + 子进程；无沙箱 fail closed；超时/取消 |
| HTTP | GET/POST/PUT/PATCH/DELETE/HEAD；SSRF 防护（私网/回环/全部 DNS 解析）；不跟随重定向；超时/取消 |
| 知识检索 knowledge-retrieval | 本地知识库 BM25；query 模板、TopK、得分阈值；输出 `[n] 标题 (chunk, score)` + 文本；fields（kbId/kbName/count/totalChunks/topK/tookMs/sources） |
| 回答 answer | Chatflow 风格终端，回答模板；可替代 End、允许多 Answer 分支；无出线 |
| 结束 end | 透传上游输出；终端 |

图校验：唯一 Start、至少一个终端（End/Answer，可多终端）、终端无出线/至少一入线、其他节点按出线规则、全图可达且无环。执行沿唯一活跃路径（if-else 真实分支）；非活跃分支不执行。

## 4. 画布与运行体验

- React Flow 画布：分组节点面板（点击 / Enter/Space / 拖拽添加；点击落在画布中心附近）、自定义节点（类型色、if-else 双出口）、MiniMap 已移除以避免窄画布遮挡、minZoom 0.2、容器查询响应式布局（约 175% 界面缩放下验证）。
- Inspector：全部节点字段编辑；条件/变量赋值列表；LLM 提示消息编辑与参数（温度、maxTokens、推理标签分离）；Agent 模型覆盖；知识检索选择知识库/query/TopK/阈值；「可用变量」折叠面板（点击复制引用；排除终端节点；含 LLM 的 reasoning_content、knowledge 的 count/sources）。
- 运行调试：
  - 流式 `POST /run-stream` NDJSON：节点进度 + LLM token + 推理 `node-reasoning`；实时面板（文本 + 推理过程）+ 画布节点运行态（蓝/绿 ✓/红 `!`）；
  - 取消：停止按钮/停止运行 → 断连 → AbortSignal → LLM/Agent/HTTP/Code 透传；历史记 `RUN_CANCELLED`；
  - 运行到此节点（`stopAtNodeId`）：从 Start 按真实路径执行到目标；不写历史；
  - 仅运行节点（`onlyNodeId`）：只执行单节点、手动输入、上下文为空；不写历史；仅 `/run-stream`；
  - 运行历史：每应用最近 20 条，成功/失败/取消；历史列表回放输出或错误；清空需确认；
  - 运行监控：聚合统计卡、按工作流统计、最近运行列表（只读）。
- 工作流管理：多工作流下拉切换、新建、复制（「X 副本」）、删除（确认）、改名保存、旧单文件自动迁移、导出 DSL 到 `exports/`、导入 DSL。
- 历史/撤销：Ctrl/Cmd+Z、Ctrl/Cmd+Shift+Z、Ctrl/Cmd+Y；覆盖节点/连线增删、拖动、属性编辑、重命名；350ms 防抖、50 步。
- 知识库：创建/删除知识库、添加/删除文档（粘贴或读取 `.txt/.md/.json/.csv/.log` ≤300k 字符）、约 450 字块/80 重叠、BM25（k1=1.5/b=0.75，CJK bigram，单字 CJK 查询零命中时字符级回退）、检索测试（TopK 1–10、得分、耗时、命中块）。
- 发布：自动注册 DSH 工具 `workflow_canvas_run`（按 id/名称/当前激活运行，可传 input；返回 output/steps/ms/usage；只读解析不改 activeId；写入运行历史 source='run'）。

## 5. Dify DSL 子集

- 支持 11 类节点双向映射：start、end、answer、llm、code、http-request、if-else、template-transform、variable-assigner、agent（占位导出/简化导入）、knowledge-retrieval（占位导出、需重绑 datasets/自定义 query 模板不保留）。
- 不支持（导入跳过并 warning）：tool、agent-v2、知识库 dataset 语义、迭代、循环、人工输入、trigger、参数提取器、完整 27 节点。
- 其他有损项：LLM provider/model 不导入；多 case 条件仅首 case；Code 契约差异；HTTP 不跟随重定向/禁私网；Answer 变量声明/流式；Agent/knowledge 的特殊配置。详见 [DIFY-DSL.md](./DIFY-DSL.md)。

## 6. 验证与测试

### 自动化（最终全部通过）

- `tsc -p tsconfig.json --noEmit`、`node scripts/build.mjs`、`node scripts/smoke-client.mjs`。
- Host/端到端 smoke（14）：`host-smoke`、`duplicate-smoke`、`answer-smoke`、`stream-smoke`、`cancel-smoke`、`run-history-smoke`、`node-debug-smoke`、`single-node-smoke`、`monitor-smoke`、`knowledge-smoke`、`knowledge-node-smoke`、`tool-smoke`、`dify-dsl-smoke`、`agent-node-smoke`。
- 覆盖：节点执行/分支/变量、DSL 往返与错误码、Code 沙箱 fail-closed、HTTP SSRF、Agent fake-ctx（组合/模型路由/超时/取消/步数/回合分类）、流式事件顺序/取消、历史/监控、知识库分块/BM25/单字回退、知识检索节点、DSH 工具注册/注销/只读/历史、单节点/预览、重复复制、旧版迁移与错误路径。

### 真实 DSH 0.4.0-rc.1 验收（详见各专题文档）

- P0：Start→LLM→End 真实模型运行、保存/加载（`qwen-token-plan-cn/deepseek-v4.1-flash`）。
- 分支/模板/变量、Code Python→JS、HTTP GET 公网。
- Agent 真实工具循环：`pwsh` 列目录，会话日志 tool/call=1、tool/result=1。
- Agent 取消：`Start-Sleep 30` 运行中停止 → 子进程 `killed`、`tool/result aborted`、`turn/end aborted(hook: workflow-canvas workflow cancelled)`。
- Agent 超时：`timeoutMs=3000` → `AGENT_TIMEOUT`，子进程 `killed`、`turn/end aborted(hook: workflow-canvas agent node timeout)`。
- 流式运行：1500 字 prompt，运行中已渲染部分文本而按钮仍「运行中」；LLM 25915 ms。
- 取消：LLM 1500 字运行约 15.3 s 停止 → 历史 `RUN_CANCELLED`、无 result。
- 历史：成功/失败记录回放与清空；运行到此节点不写历史。
- 监控：4 条历史 → 总运行 4、成功率 75.0%、平均 757 ms、Token 464（53 in/411 out）。
- 知识库：建库/加 450 字文档（修复分块 bug 后 1 块）/检索命中 `#1 得分 3.811`/删除；文件读取 `.md` 342 字入库。
- 知识检索节点：输出 `[1] 工作流引擎说明 (chunk 1, score 3.811)`，步骤 开始 0ms / 知识检索 4ms / 回答 0ms。
- 单节点运行：LLM 688 ms 输出 `SINGLE-NODE-OK`，仅 1 步、无历史。
- 复制：生成「新工作流 副本」，源文件 SHA-256 不变；删除副本恢复。
- 工具发布：`cordis_inspect` 确认 Agent 工具列表含 `workflow_canvas_run`；真实 Agent 调用运行 `wf-toolquick`，`runs/wf-toolquick.json` 记 input `agent-tool-ok`、output `答复：agent-tool-ok`，activeId 不变。

## 7. 已修复的真实缺陷

1. **分块尾部 bug**：到达文本末尾的窗口继续按重叠回退，450 字文档被拆成 81 块；修复 `end >= len` 立即结束；新增 450/900 字回归断言。
2. **历史空视图卡死**：外部清空历史后若正停留在历史视图，返回按钮消失；空列表时自动关闭历史视图。
3. **工具栏窄容器溢出**：新增按钮后在约 175% 缩放下面板横向溢出；改为紧凑按钮/图标/分组换行 + 容器查询 + 移除 MiniMap。
4. **单字查询回退误命中**：初版字符回退对多字 query 生效导致无关短语因「的」命中；限制为仅单字 CJK 查询，多字保持纯 BM25。

## 8. 已知限制与后续路线（未完成）

- **Tool 节点**：尚未实现；直接调用 DSH 工具容易绕过权限/审批管线，需要设计安全映射（复用 `ctx.tools`/Agent 工具管线）。
- **Agent 审批挂起/批准**：本机默认 `danger-full-access`，真实审批路径未触发；取消与超时已真实验证；preset 错误由 fake 测试覆盖。
- **外部 Web/API 发布**：未做；DSH Web 外层鉴权使插件路由不能直接对外，当前仅提供 DSH 工具发布。后续需 DSH 认证网关/凭证方案。
- **知识库**：仅 BM25 词法检索（无 embedding/向量、无 rerank、无增量索引）；DSH `llm` 服务未暴露 embedding 能力；仅文本文件，无 PDF/DOCX/二进制解析；每次查询读盘建索引（小规模）。
- **监控**：仅基于每应用最近 20 条历史；无时间序列/趋势/持久聚合；`apps` 行当前应用名、`recent` 行运行当时 appName。
- **Dify DSL**：有损映射，非完整 27 节点；Agent/知识检索为占位/需重绑。
- **Answer**：终端输出，不做 Chatflow 流式回答/人工输入。
- **其他**：运行历史上限 20/应用；Code 只读沙箱不阻断网络；HTTP DNS rebinding 残余风险；Agent 单轮任务；LLM 节点不支持工具调用；浅色主题未系统回归；真实 GUI 未逐一验证所有错误分支/拖拽连线自动测试。

## 9. 提交与文档索引

- 截至 2026-12-29 更名与迁移里程碑：共 27 个提交（自 P0 `a60a3f5` 起累计 90 文件、约 +22.2k 行 / -1.2k 行）；此后的许可与公开提交见 Git 历史。
- 专题文档：`P0-VERIFICATION.md`、`P1.0-DESIGN.md`、`P1-PLAN.md`、`P1-PROGRESS.md`、`DETAIL.md`、`DIFY-DSL.md`、`NODE-DEBUG.md`、`SINGLE-NODE.md`、`STREAMING.md`、`CANCEL.md`、`RUN-HISTORY.md`、`MONITOR.md`、`KNOWLEDGE.md`、`KNOWLEDGE-NODE.md`、`AGENT-NODE.md`、`PUBLISH.md`、`LLM-NODE.md`、`FINAL-REPORT.md`（本文件）。
- 截图：`docs/screenshot-*.jpg`（P0、P1 分支、Code、HTTP、导入、Agent、Agent 模型、撤销、流式、历史、运行态、运行到此节点、取消、Agent 取消/超时、Answer、监控、知识库、知识库文件、知识检索、发布工具、单节点、复制）。

## 10. 交付后修复（2026-12-29）

- **问题**：DSH 重启/重载后，DSH Workflow Canvas 页面可打开，但 LLM 模型下拉只有「DSH 默认模型」，模型卡片显示「未检测到可用模型」，运行报 `HTTP 405`。
- **定位**：`POST /workflow-canvas/bootstrap` 返回 405、GET 返回 404，说明 `/workflow-canvas` 未注册、请求落到 DSH Web 的 SPA fallback；`workflow_canvas_run` 工具也缺失，而插件仍显示 active。根因是 Host 入口未声明 Cordis 服务依赖：`webServer`/`tools` 晚就绪或被重建时，`apply` 不会重跑，路由与工具注册静默丢失。
- **修复**：`src/host/index.ts` 导出 `inject = ['webServer', 'tools']`，由 Cordis 在服务就绪后执行 `apply`、在服务重建时自动重载插件；`tests/host-smoke.mjs` 增加 `inject` 断言。
- **验证**：重载后未认证探测返回 401（路由存在）；页面 bootstrap 成功，LLM 节点下拉显示「DSH 默认模型」+ 22 个模型（DeepSeek / GLM / Kimi / Qwen），选择 `DeepSeek-V4.1-Flash` 后下拉值与节点更新为 `deepseek-account / deepseek-flash` 覆盖、标记「未保存」；未保存修改在 HMR 重载后被丢弃，默认工作流 SHA-256 未变，无运行残留。`tsc`、构建、`host-smoke`、`tool-smoke`、client smoke 通过。

## 11. 更名与迁移：DSH Workflow Canvas（2026-12-29）

- **更名范围**：产品名统一为 **DSH Workflow Canvas**；包名 `dsh-workflow-canvas`；插件行/面板 key `workflow-canvas`；Client locale 命名空间 `workflowCanvas`；CSS 类与变量前缀 `wfc-`；MIME 类型 `application/workflow-canvas-node`。
- **数据与接口**：数据目录 `~/.dsh/workflow-canvas`；HTTP API 前缀 `/workflow-canvas/*`；DSH 工具 `workflow_canvas_run`；Code 节点环境变量 `WORKFLOW_CANVAS_PYTHON` / `WORKFLOW_CANVAS_NODE`；子进程标记 `__WORKFLOW_CANVAS_RESULT__` / `__workflow_canvas_main__`；Agent 取消/超时 hook 文本改为 `workflow-canvas …`。
- **保留的兼容性命名**：`src/shared/dify-dsl.ts`、`tests/dify-dsl-smoke.mjs`、`docs/DIFY-DSL.md` 与「Dify DSL 子集」表述保留，用于说明 DSL 兼容性；README 已加入商标说明（Dify 为其权利人商标，本项目与 Dify 官方无关）。
- **迁移与验证**：移除旧插件 bundle（数据未动）→ 原数据目录整体迁移到 `~/.dsh/workflow-canvas`（保留 default 工作流、1 条运行历史、导出文件；default SHA-256 `ECBC91B0…` 一致）→ 目录更名为 `dsh-workflow-canvas` → 重建 pnpm `node_modules`（目录移动后 junction 仍指向旧路径，导致 `yaml` 无法解析）→ 安装并启用 `dsh-workflow-canvas`、清除 profile 中残留的旧 junction。
  - 真实 GUI：侧栏仅有「DSH Workflow Canvas」；打开后加载用户已保存工作流（`已保存 08:43:41`、历史 (1)、LLM `qwen-token-plan-cn / deepseek-v4.1-flash`），模型下拉列出「DSH 默认模型」+ 22 个模型；新接口探测返回 401（路由已注册），旧接口 405（已移除）。
  - 工具：`cordis_inspect` 确认 `workflow_canvas_run` 已注册（旧工具未再出现）。
  - `tsc`、构建、21 个 smoke 套件、client smoke 在更名后的新目录全部通过。
- **Git**：`Wlx1400/dsh-workflow-canvas`（先以私有仓库上传，随后设为公开）；更名前版本已先推送（当时远端 HEAD `b0d0ccf`），更名作为后续提交推送。历史截图保留为更名前验证记录；`docs/screenshot-workflow-canvas.jpg` 为当前界面。

## 12. 许可证与公开仓库（2026-12-29）

- **本项目许可**：原创代码与文档采用 **Apache License 2.0**（根目录 `LICENSE`，Copyright 2026 Wlx1400；`package.json` `license: Apache-2.0`）；`NOTICE` 提供版权与来源声明；`third_party/Dify-LICENSE.txt` 为 Dify 许可证参考副本，`third_party/README.md` 记录获取来源与用途。
- **来源核查**：本插件为独立实现，未包含 Dify 源码、前端组件、LOGO 或其他 Dify 素材；与 Dify 工作流前端代码的行级比对仅匹配通用样板与 DSL 字段（11 行），无代码段复用。Dify 名称仅用于说明 DSL 兼容性，README 与 NOTICE 均含商标/非关联声明。
- **公开与下载**：仓库已设为公开，可通过 `git clone`、GitHub **Code → Download ZIP** 或 [Releases v0.9.0](https://github.com/Wlx1400/dsh-workflow-canvas/releases/tag/v0.9.0)（含 LLM Block A/B/C/D、AI 生成 Schema、模型变量、Jinja2、上下文引用与视觉图片输入）随时下载；README 新增「获取与安装（公开仓库）」。GitHub 许可证识别为 Apache-2.0，匿名 API 确认 `private: false`。
- **Dify 许可证要点**：Dify 采用修改版 Apache 2.0（多租户商业授权、前端 LOGO/版权保留、外观专利提示等附加条款）；本项目不使用 Dify 源码/前端，故附参考副本与声明而不将其作为本项目许可证。该说明为工程层面记录，不构成法律意见；商业发行前建议专业审查。
- **界面品牌**：清理界面头部残留的旧字母标识（`D` → `W`），更新当前界面截图；历史验证截图保留为更名前记录。

## 13. LLM 节点增强：Dify 对齐 Block A（2026-12-29）

- **范围**：按 Dify 文档《大语言模型》逐块复刻的第一块——多角色提示消息、DSH 可支持的模型参数、推理内容分离与流式、Dify DSL 映射；详见 [LLM-NODE.md](./LLM-NODE.md)。
- **多角色提示**：LLM 节点新增 `promptMessages`（system/user/assistant，可多条/排序），每条支持变量替换；旧 `systemPrompt`+`prompt` 自动折叠兼容，UI 首次编辑后转为新格式；Dify DSL 导入导出保留角色与顺序（assistant 不再丢弃）。
- **模型参数**：`temperature`、`maxTokens`、`reasoningEffort` 透传 DSH；`top_p`/`frequency_penalty`/`presence_penalty` 因 DSH 接口未暴露而不可用；`stop` 因默认 pi-ai 适配器拒绝（实测 `UNSUPPORTED_OPTION`）而不提供；这些在 Dify DSL 导入时 warning 忽略。
- **推理**：DSH 原生 `reasoning-delta` 始终写入 `reasoning_content`（真实运行捕获 76 字符）；开启 `separateReasoning` 后 `<think>…</think>` 从 `text` 剥离，支持跨 chunk 标签；新增流式 `node-reasoning` 事件、运行面板「推理过程」、`{{#nodes.<id>.reasoning_content#}}` 下游变量；关闭开关时标签保留在 text（原生 reasoning 仍单独捕获）。
- **验证**：新增 `tests/llm-node-smoke.mjs`（15 个 smoke 全部通过）；真实 DSH 0.4.0-rc.1 运行临时 4 消息工作流（system/user/assistant/user、maxTokens=64、separateReasoning=true）成功输出 `Blue`（507 ms，模型 `qwen-token-plan-cn/deepseek-v4.1-flash`，reasoning_content 76 字符，tokens 88）；截图 [screenshot-llm-node.jpg](./screenshot-llm-node.jpg)。测试后已恢复默认数据（default SHA-256 `ECBC91B0…` 一致）。
- **未完成（Block A 时点）**：结构化输出（已在 §14 / Block B 完成）、错误重试/回退、上下文与引用、跨节点模型配置（环境变量 LLM 类型）、Jinja2、文件/视觉、记忆（Chatflow）；见 LLM-NODE 覆盖矩阵。

## 14. LLM 节点增强：结构化输出 Block B（2026-12-29）

- **配置**：LLM 节点新增 `structuredOutputEnabled` + `structuredOutputSchema`（JSON Schema 文本）；Inspector 提供「字段」可视化基础编辑器（顶层字段名/类型/必填/描述/枚举值，添加/删除，保留根及其他关键字）与「JSON Schema」文本页；根必须为 object 才能用字段页。启用且为空时自动填入默认 object Schema。
- **DSH 无原生 response_format**：采用 Dify 的提示词回退——运行时在消息最前插入 system 指令，要求只输出符合 Schema 的 JSON；旧 `systemPrompt/prompt` 则把指令拼接到 system。解析容忍纯 JSON、json 代码围栏及散文中的 JSON（平衡括号扫描）；支持常见 JSON Schema 子集（type/properties/required/additionalProperties/items/enum/const/数值与长度边界/组合关键字等）。
- **输出**：成功后 `text` 为规范化 JSON，`fields.structured_output` 同值，并按顶层字段展开 `structured_output.<key>`（字符串直接输出，其余 JSON 文本），可由 `{{#nodes.<id>.structured_output.<key>#}}` 引用；`reasoning_content` 独立保留；`usage` 照常。失败：`LLM_STRUCTURED_OUTPUT_SCHEMA_INVALID`（400，不调用模型）、`LLM_STRUCTURED_OUTPUT_INVALID`（502，非 JSON）、`LLM_STRUCTURED_OUTPUT_MISMATCH`（502，Schema 不符并带 JSON 路径）；不自动重试（留给 Block C）。
- **Dify DSL**：`structured_output_enabled`/`structured_output.schema` 双向映射（启用缺 schema 或未启用但有 schema 时 warning 忽略）；AI 生成 Schema（后在 §16 实现）、模型「不支持」标记不迁移。
- **验证**：新增 `tests/llm-structured-output-smoke.mjs`（提示词注入、围栏/散文解析、嵌套/数组/枚举/边界/额外字段、错误码、旧路径、保存归一化）；`dify-dsl-smoke` 增加 structured_output 往返；共 16 个 smoke 通过。真实 DSH 0.4.0-rc.1 临时工作流 `开始 → LLM → 结束`（反馈分类，Schema 含 sentiment enum / confidence 0–1 / summary）成功：777 ms，模型 `qwen-token-plan-cn/deepseek-v4.1-flash`，输出规范化 JSON `{"sentiment":"positive","confidence":0.98,"summary":"User loves the product, praising its speed and reliability."}`；`fields` 含 `reasoning_content`（87 字符）、`structured_output` 及三个顶层字段；tokens 313。界面验证：字段页显示 3 个字段、可切 JSON Schema 页、点击「+ 添加字段」新增 `field4` 并标脏，重载丢弃未保存修改。截图 [screenshot-structured-output.jpg](./screenshot-structured-output.jpg)。验证后恢复默认数据（default SHA-256 `ECBC91B0…` 一致）。
- **未完成**：AI 生成 Schema（已在 §16 完成）、嵌套对象/数组的可视化字段编辑（当前用 JSON Schema 页）、原生 response_format（DSH 未提供）、校验失败重试/回退（Block C 已完成，见 §15）。

## 15. LLM 节点错误处理 Block C（2026-12-29）

- **配置与界面**：LLM/HTTP/Code/Agent Inspector 新增「异常处理」——重试开关（最大 1–10 次、间隔 100–5000ms，可选指数退避乘数与最大间隔）、策略（中断 / 使用默认值继续 / 走异常分支）、默认值编辑器（LLM/Agent `text`；HTTP `text`/`status`/`headers`；Code 自定义字段）；节点步骤新增 `retries`/`fallback`。
- **运行**：先重试（408/429/5xx 等可恢复错误；取消与 400 配置错误不重试），再按策略回退。`default-value` 写入默认输出与 `error_message`/`error_type` 并走正常出口；`fail-branch` 沿橙色 `error` 出口继续，仍保留正常出口。异常策略要求恰好一条 `fail-branch` 出线；单节点运行支持重试/default-value，不执行异常分支。
- **流式与画布**：新增 `node-retry` 事件；Client 清空失败尝试的部分 token/推理、显示重试状态；异常分支节点标红后运行继续；步骤显示重试次数、默认值/异常分支标记；可用变量列出 `error_type`/`error_message`。
- **Dify DSL**：`retry_config`（含 `exponential_backoff`，兼容旧 `enabled`）、`error_strategy`、`default_value`、`fail-branch` 出线双向映射；HTTP 默认值键映射为 body/status_code/headers；类型保留并在导出时转换。Dify 0.10.0 没有独立备用模型字段，用异常分支连接另一 LLM 节点实现；其 Graphon 引擎不使用退避块，本插件按文档/DSL 实现。
- **验证**：新增 `tests/error-handling-smoke.mjs`；`dify-dsl-smoke` 增加错误处理往返；共 17 个 smoke + client smoke + `tsc` + 构建全部通过。真实 DSH 0.4.0-rc.1 临时工作流（主 LLM default-value + 备用 LLM fail-branch，均使用无效 provider 并开启 1 次重试）运行成功 223 ms：两个节点各重试 1 次后分别回退/转异常分支，`error_type=NO_ADAPTER`；最终输出 `default=REAL-FALLBACK; error=NO_ADAPTER; message=LLM 调用失败：no adapter registered for provider "invalid-provider-blockc"`。GUI 已核验重试/策略编辑器、默认值、橙色异常出口与连线、画布/步骤标记；截图 [screenshot-error-handling.jpg](./screenshot-error-handling.jpg)、[screenshot-error-handling-steps.jpg](./screenshot-error-handling-steps.jpg)、[screenshot-fail-branch.jpg](./screenshot-fail-branch.jpg)。验证后恢复默认数据（default SHA-256 `ECBC91B0…` 一致）。
- **限制**：独立备用模型字段未实现；不保存逐次重试日志；`error_type` 为插件错误码；默认值在插件内部按字符串传递；`array[file]` 仅文本保留；Tool 节点未实现。

## 16. LLM 节点 AI 生成 Schema（Block B 补充，2026-12-29）

- **界面**：结构化输出区新增「AI 生成」页签；自然语言描述需求，生成成功后自动切到 JSON Schema 页并可切回「字段」页；请求携带当前节点模型/参数，生成会替换当前 Schema 并标脏。
- **端点**：`POST /workflow-canvas/generate-schema`（`description` 必填 ≤8000 字符；可选 provider/model/reasoningEffort/temperature/maxTokens）→ `{schema, provider, model}`；走 DSH LLM 服务，不绕过 `ctx.llm`。空描述 400 不调用模型；解析/校验失败 502。
- **规范化与安全**：提示词要求 draft-07 子集、根 object、additionalProperties:false、禁用 `$ref`；生成结果经容错解析、`$ref` 拒绝、required 规范化/过滤、根 object 校验、additionalProperties 强制 false，并用运行期同一个 `parseStructuredOutputSchema` 复核。
- **测试与验证**：扩展 `tests/llm-structured-output-smoke.mjs`（提示词/参数透传、围栏解析、规范化、$ref 拒绝、坏输出、空描述）；17 个 smoke + client smoke + tsc + 构建全部通过。真实 DSH 0.4.0-rc.1 默认工作流 LLM 节点生成 sentiment/confidence/summary 完整 Schema，字段页显示 3 字段；未保存重载后恢复默认数据（default SHA-256 `ECBC91B0…` 一致）。截图 [screenshot-ai-schema.jpg](./screenshot-ai-schema.jpg)、[screenshot-ai-schema-result.jpg](./screenshot-ai-schema-result.jpg)、[screenshot-ai-schema-fields.jpg](./screenshot-ai-schema-fields.jpg)。
- **限制**：生成质量依赖模型；不支持 `$ref`；仅根 object 顶层字段可视化；无生成历史/覆盖确认。

## 17. LLM 模型变量 / 环境变量 LLM 类型 Block E（2026-12-29）

- **数据**：`StudioWorkflow.workflow.environmentVariables` 保存 LLM 类型环境变量（provider/model/mode/completionParams）；LLM 节点以 `modelSelector: ['env', 名称]` 引用。数据归一化限制变量名/唯一性、provider/model 必填、mode=chat、参数范围。
- **界面**：工具栏「模型变量」面板（列表/新建/改名同步引用/删除切回节点模型/DSH 模型下拉/温度/最大 Token/推理强度/说明）；LLM Inspector「使用工作流环境变量模型（共享）」复选框、变量选择、生效模型提示、参数覆盖提示与禁用；环境变量改动参与 undo/redo、保存、应用切换。
- **运行**：按名称解析变量 provider/model；变量带 completionParams 时整体覆盖节点参数，否则节点参数回退；缺失变量 `LLM_ENV_MODEL_NOT_FOUND`(400)、错误 mode `LLM_ENV_MODEL_MODE_INVALID`(400)，不调用模型；仍只通过 `ctx.llm.stream()`。
- **DSL**：`workflow.environment_variables`（仅 LLM 类型）与 LLM `model_selector` 双向映射；非 LLM 类型和未知 completion_params warning 跳过；导出始终包含 `environment_variables` 列表。
- **验证**：新增 `tests/environment-variables-smoke.mjs`；`dify-dsl-smoke` 增加环境变量与 model_selector 往返；共 18 个 smoke + client smoke + tsc + 构建全部通过。真实 DSH 0.4.0-rc.1 默认工作流创建 `SHARED_MODEL`（qwen-token-plan-cn/deepseek-v4.1-flash），LLM 绑定变量模式并运行成功 904 ms，usage 28 in / 28 out / 56 total；界面验证变量面板、改名、绑定与生效模型；未保存重载恢复默认（default SHA-256 `ECBC91B0…` 一致、runs=1）。截图 [screenshot-model-variables.jpg](./screenshot-model-variables.jpg)、[screenshot-model-variable-run.jpg](./screenshot-model-variable-run.jpg)。
- **限制**：仅 LLM 类型环境变量；string/number/secret、`{{#env.NAME#}}` 模板引用与 Agent 变量模式未实现；completion 仅支持 temperature/maxTokens/reasoningEffort；Dify provider/model 名称与 DSH 目录不一致时需重选；变量面板/绑定已真实验证，参数覆盖与缺失变量为自动化覆盖。

## 18. LLM Jinja2 提示模板 Block F 部分（2026-12-30）

- **数据**：`LlmPromptMessage` 新增 `editionType:'text'|'jinja2'` 与 `jinja2Text`；LLM 节点新增 `jinja2Variables:[{name,value}]`。消息上限/长度沿用 LLM 限制；映射最多 32 条，名称合法且唯一，值 ≤4000 字符；保存归一化拒绝非法/重复名称（400 `INVALID_WORKFLOW`）。
- **界面**：每条消息可切换 Jinja2，Jinja2 文本单独编辑并保留 `text` 回退；存在 Jinja2 消息时显示输入变量映射区，可添加（默认 `var={{input}}`）、改名（同步替换 Jinja 标签内同名标识符）、删除；画布副标题显示 `Jinja2 · 模板`；映射编辑参与 undo/redo 与保存。模板只看到映射变量，不隐式提供 `input`/`nodes`/`vars`。
- **运行**：`src/host/jinja2.ts` 使用 Nunjucks（autoescape=false、throwOnUndefined=true）；映射值经现有模板解析，JSON 数组/对象自动解析，其它保持字符串；可用循环、条件、Nunjucks 自带过滤器与自定义 `tojson`/`fromjson`/`items`；渲染/语法/未定义错误返回 400 `LLM_JINJA2_RENDER_ERROR`，不调用模型；普通与 Jinja2 消息可混用；仍只通过 `ctx.llm.stream()`。
- **Dify DSL**：`prompt_template` 的 `edition_type`/`jinja2_text` 与 `prompt_config.jinja2_variables` 双向映射；导入时非法/重复/缺失 selector 映射 warning 跳过；导出时非单引用映射 warning 忽略；模板源码不做引用转换。
- **验证**：新增 `tests/jinja2-smoke.mjs`（循环/条件/过滤器、JSON 数组/对象、普通/Jinja2 混用、严格错误、保存/加载、非法变量名）；`dify-dsl-smoke` 增加 Jinja2 往返；19 个 smoke + client smoke + tsc + 构建全部通过。真实 DSH 默认工作流 user 消息切换 Jinja2，映射 `q={{input}}`，模板包含 `{% if q %}` 与 `{{ q }}`；界面确认变量重命名同步；运行成功 803 ms，输出以 `JINJA2-OK` 开头。未保存重载恢复默认（default SHA-256 `ECBC91B0…` 一致、`runs=1`）。截图 [screenshot-jinja2.jpg](./screenshot-jinja2.jpg)、[screenshot-jinja2-run.jpg](./screenshot-jinja2-run.jpg)。
- **依赖/许可**：Nunjucks 3.2.5 为运行时依赖，构建保持 external（与 yaml 相同）；补充 BSD-2-Clause 许可副本与 NOTICE/third_party 说明。
- **限制**：Nunjucks 非 Python Jinja2，过滤器/测试/扩展不保证一致，`include`/`extends` 需要 loader 不可用；布尔/数字标量映射仍为字符串；仅单个模板引用映射；文件/视觉、Context/记忆当时未实现（Context 见 §19，视觉见 §20）；重命名范围仅限 Jinja 标签但比 Dify 更宽。

## 19. LLM 上下文与引用来源 Block D（2026-12-30）

- **数据**：LLM 节点新增 `context:{enabled,variable?}`；知识检索节点新增 Dify 兼容 `result` 别名（值等于格式化文本 `text`）。
- **界面**：LLM Inspector「上下文」区支持启用、变量输入、在最后一条普通用户消息中插入 `{{#context#}}`；提示空变量、提示词未引用、未启用但含占位符；变量辅助面板列出 `{{#context#}}`、知识检索 `result` 与 LLM `citations`；运行结果/步骤显示「引用来源」，运行历史回放同样显示。
- **运行**：普通消息与旧字段中的 `{{#context#}}` 按字面注入解析后的上下文，不递归解析；缺失引用返回 400 `VARIABLE_NOT_FOUND`；上下文禁用/为空时替换为空串；上下文引用知识检索节点时，用其 `sources` 生成 LLM `citations`；仍只通过 `ctx.llm.stream()`。
- **DSL**：`context:{enabled,variable_selector}` 双向映射；知识检索 `result` 选择器与内部引用往返；启用但缺变量/缺占位符/选择器无法映射时 warning；知识检索 `text` 上下文导出为 `result`。
- **验证**：新增 `tests/context-citations-smoke.mjs`，`dify-dsl-smoke` 增加 context 与知识检索 result 往返，知识检索测试增加 `result` 别名断言；20 个 smoke + client smoke + tsc + 构建全部通过。真实 DSH 默认工作流上下文 `{{input}}` 运行成功（LLM 992 ms）；另创建临时知识库「上下文引用测试」并导入 Dify DSL 工作流，重绑知识检索节点后运行成功 598 ms（LLM 594 ms），输出「资料的主题是：上下文变量如何将知识检索结果注入提示词并保留来源归属。」，LLM 步骤 `fields.citations=上下文说明#1`，运行面板显示「引用来源 上下文说明#1」。恢复备份后 default SHA-256 `ECBC91B0…` 一致、`runs=1`，临时知识库/导入文件已清理。截图 [screenshot-context.jpg](./screenshot-context.jpg)、[screenshot-context-citations.jpg](./screenshot-context-citations.jpg)。
- **限制**：上下文槽位仅支持文本，不支持文件/图片/对象数组（图片视觉见 §20）；`citations` 为步骤字段而非 Dify `retriever_resources` SSE；只有显式节点字段引用才关联来源；一个 LLM 节点一个上下文变量；Jinja2 消息不自动替换占位符；知识检索 `dataset_ids` 仍需重绑；文件变量/上传、记忆未实现。

## 20. LLM 视觉与本地图片输入 Block F 部分（2026-12-30）

- **数据**：LLM 节点新增 `vision:{enabled,imagePaths?,detail?}`；最多 8 个路径，去重、路径 ≤2000 字符；`detail` 保留用于 Dify DSL。
- **界面**：LLM Inspector 新增「视觉（图片输入）」区（开关、本地图片路径每行一个、detail 高/低、空路径告警）；说明 DSH 文本模型会降级为占位文本。
- **运行**：读取本地图片，按扩展名判断 PNG/JPEG/WebP/GIF，经 `ctx.attachments.saveImage()` 生成 DSH 附件引用；以 `{type:'image',attachment}` 附加到最后一条 user 消息（无 user 消息时追加仅图片 user 消息）；system/assistant/较早 user 保持纯文本；仍只通过 `ctx.llm.stream()`。错误码：`LLM_VISION_UNAVAILABLE`(503)、`LLM_VISION_FILE_NOT_FOUND`(400)、`LLM_VISION_UNSUPPORTED_TYPE`(400)、`LLM_VISION_ATTACHMENT_FAILED`(400)。
- **DSL**：导入保留 `vision.enabled`/`configs.detail`，Dify 文件变量/选择器不迁移并 warning；导出启用状态、`variable_selector:['sys','files']`、detail 并 warning 需在 Dify 侧重选；未启用导出 `{enabled:false}`。
- **验证**：新增 `tests/vision-smoke.mjs`（图片块附加位置、无 user 追加、旧字段、禁用、附件缺失、文件缺失/不支持格式、保存/加载）；`dify-dsl-smoke` 增加 vision 导入导出和 warning；21 个 smoke + client smoke + tsc + 构建全部通过。真实 DSH 默认工作流视觉启用并填本地测试图（900×360，`VISION-42`），默认模型 `qwen-token-plan-cn/deepseek-v4.1-flash` 运行成功 852 ms（LLM 849 ms），输出 `VISION-42`；恢复备份后 default SHA-256 `ECBC91B0…` 一致、`runs=1`，测试图/备份已清理。截图 [screenshot-vision.jpg](./screenshot-vision.jpg)、[screenshot-vision-run.jpg](./screenshot-vision-run.jpg)。
- **限制**：DSH 适配使用本地图片路径，未实现 Dify 启动文件变量/运行前上传/文件选择器；仅图片，不支持通用文件/文档内容块；路径静态配置；`detail` 不影响运行时；文本模型收到占位文本；模型 `inputModalities` 未展示。
