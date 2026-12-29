# P1 进度记录（2026-12-28）

状态：**P1.0 完成；P1.1 基本完成；P1.2 部分完成；多工作流、Dify DSL 子集、Agent 节点（含模型覆盖 UI）、Answer 节点、撤销/重做、流式运行、取消运行、运行历史、单节点调试（运行到此节点 + 仅运行节点）、画布运行态标记已完成**（11 类节点 + 多工作流 + DSL + 画布历史 + 流式事件 + 历史 + 预览 + 节点状态 + 取消）。Tool 节点仍在后续。

## 1. 本轮完成

### 1.1 数据模型 v0.2.0（向后兼容 P0）

- `src/shared/workflow.ts`：
  - 新节点类型：`template-transform`、`if-else`、`variable-assigner`；
  - `if-else` 条件：`logic: and|or` + `conditions: [{left, operator, right}]`，12 种比较运算符（equals/notEquals/contains/notContains/startsWith/endsWith/isEmpty/isNotEmpty/gt/lt/gte/lte）；
  - `variable-assigner`：`assignments: [{name, value}]`（变量名校验 + 去重）；
  - 节点/边校验与长度上限；版本 `0.1.0`（P0）与 `0.2.0` 均可加载，保存统一为 `0.2.0`。

### 1.2 Host 引擎

- `src/host/template.ts`：变量解析与比较运算纯函数。
  - `{{input}}`、`{{#nodes.<id>.<field>#}}`、`{{#<id>.<field>#}}`、`{{#vars.<name>#}}`；
  - 未解析 `{{#...#}}` → `VARIABLE_NOT_FOUND`（400），错误信息带引用路径。
- `src/host/nodes.ts`：节点执行器注册表 `start / end / llm / template-transform / if-else / variable-assigner`。
  - LLM prompt / systemPrompt 也走同一变量解析；
  - if-else 输出透传 `text` 并产生 `result` 字段 + `branch`；
  - variable-assigner 写入运行期 `variables`。
- `src/host/engine.ts`：从线性顺序升级为「确定性路径遍历」：
  - 唯一 start / end；普通节点恰好一条 `out`；if-else 恰好一条 `true` + 一条 `false`；所有节点从 start 可达；整图无环；
  - 只执行活跃分支；未执行分支不出现在步骤中；
  - 每步记录输入/输出/耗时；if-else 步骤带 `branch`；结果附 `variables`；
  - 错误统一为 `INVALID_GRAPH` / `VARIABLE_NOT_FOUND` / `INVALID_CONDITION` / LLM 错误码（含节点标题前缀）。
- `src/host/storage.ts`：加载时容忍 UTF-8 BOM（Windows 工具常写入）；损坏文件隔离为 `workflow.invalid-*.json` 并回退默认模板。

### 1.3 Client 画布

- 节点面板按「基础 / 模型 / 逻辑与数据」分组：开始、结束、LLM、模板、条件分支、变量赋值。
- 新节点 UI：
  - 模板：模板 textarea + 变量语法提示；
  - 条件分支：AND/OR 选择、条件列表（左值 / 运算符 / 右值，可增删）、true/false 两个出口与标签；
  - 变量赋值：变量名 / 值列表（可增删）；
  - 节点属性显示节点 ID（方便写 `{{#nodes.<id>.text#}}` 引用）。
- 画布：if-else 双出口；true 边绿色、false 边红色；节点徽标/调色使用 DSH 主题 token。
- 运行面板：true/false 分支标签、变量回显、步骤明细。
- 保存/加载：`toWorkflow` 输出 v0.2.0；旧 P0 文件自动迁移。
- 仍保持独立插件：不 import、不共享 `dsh-visual-workflow` 的任何内容。

### 1.4 测试

- `tests/host-smoke.mjs` 扩展覆盖：
  - P0 原有：bootstrap / save / load / run / 错误路径 / LLM failure；
  - template-transform 渲染 + `{{#nodes.<id>.text#}}` + 简写 `{{#<id>.text#}}` + `{{#vars.<name>#}}`；
  - if-else true / false 分支（未选分支不执行）、AND / OR 逻辑；
  - `{{input}}` 与 `{{#nodes.<startId>.input#}}` 在 LLM prompt 中生效；
  - 缺失变量 → 400 `VARIABLE_NOT_FOUND`；
  - if-else 缺 false 边 → 400 `INVALID_GRAPH`；环 → 400 `INVALID_GRAPH`；
  - v0.1.0 旧工作流可保存为 v0.2.0 并可运行；
  - UTF-8 BOM 的 workflow.json 可加载。
- `tsc --noEmit`、esbuild 构建、`scripts/smoke-client.mjs` 均通过。

### 1.5 真实 DSH 运行时验证

- 用临时工作流文件（v0.2.0：开始 → 条件分支 → 真/假模板 → 结束）替换 `~/.dsh/workflow-canvas/workflow.json`，在真实 DSH 窗口中打开 DSH Workflow Canvas：
  - 新节点面板（基础 / 模型 / 逻辑与数据）正常显示；
  - 条件分支节点显示 true/false 出口与绿/红边；
  - 点击「运行」→ 状态「运行完成」，最终输出 `TRUE:ok`；
  - 步骤：开始 0 ms → 条件分支 1 ms（显示 `true 分支`）→ 真分支 0 ms → 结束；未执行假分支；
  - 验证后已恢复原 P0 工作流文件（`~/.dsh/workflow-canvas/workflow.json`，1468 字节，已保存于 23:26:53）。
- 截图：`docs/screenshot-p1.jpg`（主面板裁剪，无侧栏/账号信息）。

### 1.6 Code / HTTP 节点（P1.2，2026-12-28 追加）

- **Code**（`code`）：`language: python | javascript`，`code` 定义 `main(inputs)` 并返回 JSON 可序列化值；`inputs = { input, vars, nodes }`。
  - 执行路径：DSH `sandbox.confine(argv, { mode: 'read-only', workspaceRoot })` → DSH `subprocess.spawn`；超时（默认 15s，上限 60s）、stdout/stderr 收集、结果标记解析、临时目录清理。
  - 运行时自动探测：DSH bundled runtime 的 Python / Node，或 `config.pythonPath` / `config.nodePath` / 环境变量 `WORKFLOW_CANVAS_PYTHON`、`WORKFLOW_CANVAS_NODE`；找不到则 `CODE_RUNTIME_UNAVAILABLE`。
  - **沙箱不可用/子进程不可用则 fail closed**（503），不会无沙箱运行；结果对象各键成为节点输出字段，`text`（或 `output`/`result` / JSON）为主输出。
  - 限制：DSH 文件沙箱为 `read-only`，代码不能写文件；DSH 进程沙箱不阻断网络（需要网络请用 HTTP 节点）；代码运行在宿主内核（不是容器隔离）。
- **HTTP**（`http`）：`method / url / headers / body / timeoutMs`；URL、Header、Body 支持变量；默认超时 30s（上限 120s）。
  - SSRF 边界：仅 http/https；拒绝 URL 内用户名/密码；解析全部 DNS 地址并拒绝 loopback/私网/链路本地/CGNAT/组播/保留/文档段（含 IPv4-mapped IPv6）；`localhost`、`*.local`、`*.internal` 直接拒绝；**不跟随重定向**（3xx 作为结果返回）；屏蔽 hop-by-hop 与 Host/content-length Header。
  - 输出：`text` 为响应体（截断 200k 字符）；字段 `status`、`ok`、`contentType`、`location`、`truncated`（如有）。
  - 限制/残余风险：DNS rebinding（校验与 fetch 之间）未完全消除；P1 只实测了 GET 公网页面，POST/Header/Body 尚未做真实公网自动化测试。
- **真实运行验证**：
  - Code：`开始 → Python 代码 → JS 代码 → 结束`，输入 `hello`，最终输出 `js(py:hello)`；步骤：Python 1309 ms、JavaScript 1259 ms；运行完成。`code-runs/` 已清理，无残留。
  - HTTP：`开始 → HTTP GET https://example.com → 结束`，运行完成，最终输出为 example.com 的 HTML（含 `<title>Example Domain</title>`）。
  - 验证后已恢复 P0 工作流文件（`~/.dsh/workflow-canvas/workflow.json`，1468 字节，hash 与备份一致）。
  - 截图：`docs/screenshot-code.jpg`、`docs/screenshot-http.jpg`（主面板裁剪）。
- **新增测试**：`isPrivateAddress` 15 个地址用例；`assertPublicUrl` 对 `127.0.0.1`、`10.0.0.1`、`localhost`、`[::1]`、`file:`、`ftp:`、userinfo URL 的拒绝；HTTP 节点私网 URL 经引擎返回 400 `HTTP_BLOCKED_PRIVATE_NETWORK`；无沙箱时 Code 节点返回 503 `CODE_SANDBOX_UNAVAILABLE`。`tsc`、构建、client smoke 均通过。

### 1.7 多工作流与存储升级（2026-12-28 追加）

- 存储布局：`index.json`（`activeId` + `apps[{id,name,createdAt,updatedAt}]`）与 `workflows/<id>.json`；每个工作流仍为 StudioWorkflow v0.2.0。
- **旧单文件迁移**：启动时若没有 `index.json` 但存在 P0/P1 的 `workflow.json`，自动复制为 `workflows/default.json` 并写 index（旧文件保留作备份）。
- 健壮性：`index.json` 损坏时隔离为 `index.invalid-*.json` 并从 `workflows/*.json` 重建；单个工作流损坏时隔离并回退其他工作流/默认模板；BOM 容忍保留。
- 新 API（均经 `/workflow-canvas` 本地同源 POST）：
  - `bootstrap { id? }` → `{ appId, workflow, savedAt, isDefault, apps, activeId, warning?, model, models }`；
  - `save { workflow, id? }` → `{ id, savedAt, apps }`；
  - `create { name? }` → `{ id, workflow, savedAt, apps }`；
  - `delete { id }` → `{ activeId, apps, workflow, savedAt, isDefault }`（删除最后一个会得到虚拟默认应用）。
- UI：应用下拉选择器（按 id 切换）、可编辑名称（保存即重命名）、新建、删除（原生确认框）、保存/重新加载；切换/创建/删除前若未保存会提示确认。
- 真实 GUI 验证：升级后首次打开，原 P0 工作流从 `workflow.json` 迁移为 `index.json` + `workflows/default.json` 并正常显示；点击「新建」→ index 出现第二个应用 `wf-…`、状态更新为已保存；点击「删除」→ 原生确认框 → 确认后第二个应用被删除、界面回到 default 应用；原工作流内容与 1468 字节文件未丢。
- 测试：Host 冒烟覆盖 建/切/删/不存在的 id（404 `APP_NOT_FOUND`）/非法 id（400 `INVALID_APP_ID`）/删最后一个/legacy 迁移；全部通过。

### 1.8 Dify DSL 子集导入导出（2026-12-28 追加）

- 适配器：`src/shared/dify-dsl.ts`（由子代理实现，lead 审查并接入）：
  - `importDifyDsl(dsl, fallbackName?)` / `exportDifyDsl(workflow)`；支持 8 类节点的双向映射（Dify `http-request` → 本插件 `http`，`assigner` 旧别名兼容）；不支持节点跳过 + 删边 + warnings/skippedNodes；多 case 等有损项 warning。
  - 支持矩阵/运算符/变量引用/已知限制见 [DIFY-DSL.md](./DIFY-DSL.md)；测试 `tests/dify-dsl-smoke.mjs` 通过。
- Host API：
  - `import-dsl { dsl }` → `{ workflow, warnings, skippedNodes? }`（不自动保存）；
  - `export-dsl { workflow?, id?, saveToFile? }` → `{ dsl, warnings, path? }`；`saveToFile: true` 时把 YAML 写入 `$DSH_HOME/workflow-canvas/exports/<name>-<timestamp>.dify.yml`。
- Client UI：新增「导入 DSL」「导出 DSL」按钮。
  - 导入：原生文件选择器（.yml/.yaml/.json）→ YAML 解析 → Host import → 替换画布、显示 warnings、标为未保存；若当前有未保存修改会先确认。
  - 导出：Host 生成 YAML 文件保存到 `exports/`，底部状态显示完整路径；warnings（如 LLM 模型占位）显示在顶部 banner。
- 真实 GUI 验证：
  - 导出默认工作流：状态显示 `已导出 Dify DSL → C:\Users\wlx20\.dsh\workflow-canvas\exports\新工作流-2026-12-28T16-04-43-640Z.dify.yml`；文件存在（1542 字节，`version: 0.7.0`、含 start/llm/end 节点）。
  - 用文件选择器导入 `docs/examples/sample.dify.yml`：应用名变为 `UI Import Test`，画布变为 Start → Template → End（Start 默认值 `hello from dify`，模板 `Imported: {{input}}`），状态「未保存」、底部「已导入 Dify DSL（尚未保存）」；点击运行输出 `Imported: hello from dify`。随后通过「重新加载」确认放弃未保存导入，界面恢复 default 已保存工作流，数据未被覆盖。
- 测试：`tests/host-smoke.mjs` 新增 import/export API 往返（含导入后运行、导出文件落盘断言）；`tests/dify-dsl-smoke.mjs` 通过；`tsc`、构建、client smoke 通过。

### 1.9 LLM 模型覆盖 UI 与变量引用辅助（2026-12-29 追加）

- LLM 节点 Inspector 新增：模型覆盖下拉（按 provider 分组；留空 = 跟随 DSH 默认模型）、温度（0–2）、推理强度（off/low/high/max 文本）、生效模型提示。Host 的节点级 `provider/model/reasoningEffort/temperature` 覆盖此前已支持；Host 冒烟新增断言确认四者原样进入 LLM 请求。
- 变量引用辅助：对 llm / template-transform / if-else / variable-assigner / http 节点显示可折叠「可用变量」面板（`{{input}}`、上游节点 `{{#nodes.<id>.text#}}`、start 的 `.input`、if-else 的 `.result`、http 的 `.status`、变量赋值节点的 `{{#vars.<name>#}}`；结束节点被排除）；点击条目复制引用（`navigator.clipboard`），底部状态显示「已复制：…」。
- 真实 GUI 验证：选中 LLM 节点可见模型覆盖下拉/默认模型提示/温度/推理强度；滚动到 Inspector 底部可见「可用变量」并展开，点击条目后底部显示 `已复制：{{#nodes.end_1.text#}}`（该条目随后已从列表排除，避免引用结束节点）。
- 未手工验证：通过下拉实际切换模型后运行（Host 冒烟覆盖请求参数；UI 下拉选项来自 `bootstrap.models`）；浅色主题下新增控件外观。

### 1.10 Agent 节点（真实 DSH Agent，2026-12-29 追加）

- 子代理 `agent-node-dev` 研究并实现 `src/host/agent-node.ts`：在 host 插件 HTTP 上下文无父 Agent 时，走官方 `ctx.agents.create()` + `agent.followup()` + `whenIdle()`（而非需要父 Agent 的 `subagents.startActivation`）；setup 内 mount preset 并注入自定义系统提示词段；通过官方 `cancel` 处理超时/取消；从会话日志读取 `turn/end`、assistant 文本、usage、`tool/call` 计数；`dispose()` 后保留持久化会话日志。
- 集成：`nodes.ts` 增加 `agent` 执行器；`workflow.ts` 增加 `agent` 节点及 `presetId/cwd/maxSteps/timeoutMs`；Client 增加 Agent 节点（模型分组面板）、Inspector（任务 Prompt、System Prompt、preset、工作目录、超时、最大步数、模型说明）与可用变量面板支持。
- 真实 GUI 验证：`开始 → Agent → 结束`，任务为“用 shell 工具只读列出当前目录最多 3 项并总结”；preset/cwd 留空；运行完成，Agent 步骤 3269 ms，模型 `qwen-token-plan-cn / deepseek-v4.1-flash`，输出正确列出 `plugin-manager`、`node_modules`、`cordis.patch.yml` 并说明未修改文件。
- 会话/工具证据：新会话 `a6164d85-f5f4-4d66-8235-a63b685c4ba2` 落盘（`_no-cwd`，41 KB）；解压 `session.v4.jsonl.zst` 确认 `tool/call=1`、`tool/result=1`、实际 `pwsh` + `Get-ChildItem`/`Select-Object`；`assistant/message=2`、`turn/end=1`。会话按设计保留。
- 重要观察：未指定 cwd 时工具默认运行在 `C:\Users\wlx20\.dsh\profiles\desktop`（DSH 默认目录）；编程任务应填写 Agent 节点的 cwd 为目标仓库。
- 测试：`tests/agent-node-smoke.mjs`（15 例 fake-ctx）通过；`host-smoke` 新增无 Agent 服务时 fail closed（503 `AGENT_SERVICE_UNAVAILABLE`）；`tsc`、构建、DSL 冒烟、client smoke 均通过。
- 限制/未验证：真实审批挂起/批准、超时/取消、preset 错误路径未在 GUI 验证（fake-ctx 覆盖）；Agent 节点 UI 尚未暴露模型覆盖（Host 支持 provider/model 覆盖；1.15 已补齐 UI）；单轮任务；Dify DSL 中 Studio Agent 导出为占位 Dify agent，Dify agent 导入为简化映射（策略/工具丢弃 + warning）。
- 截图：`docs/screenshot-agent.jpg`。

### 1.11 撤销/重做与窄容器适配（2026-12-29 追加）

- `src/client/index.tsx`：图快照 `GraphSnapshot { name, nodes[id/type/position/data 深拷贝], edges[id/source/target/sourceHandle/targetHandle] }`，排除选中/测量/样式等瞬态；历史栈 `{ past, future, current }` 最多 50 步。属性编辑/重命名后 350 ms 防抖提交一组历史；`applyWorkflow`（启动、重载、新建、切换、导入）重置历史。
- 撤销/重做：工具栏 ↶/↷ 图标按钮（`aria-label`/`title` 含快捷键，空历史或 busy/未加载时禁用）；快捷键 `Ctrl/Cmd+Z`、`Ctrl/Cmd+Shift+Z`、`Ctrl/Cmd+Y`；忽略 INPUT/TEXTAREA/SELECT/contentEditable 聚焦，让原生文本撤销生效；应用快照后清空选择、标记「未保存」。
- 真实 GUI 验证（default 工作流，未保存任何改动）：
  - 选中 LLM → `Delete`：节点与两条边删除、撤销可用、重做禁用、状态「未保存」；
  - 工具栏「撤销」：LLM 与两条边恢复、撤销禁用、重做可用；工具栏「重做」：再次删除；
  - 快捷键 `Ctrl+Z`、`Ctrl+Shift+Z`、`Ctrl+Y` 均按预期切换（CUA 窗口定向键盘）；
  - 名称输入框改为「撤销测试」，等待 >350 ms 后点空白失焦，`Ctrl+Z` → 名称恢复「新工作流」，确认防抖历史提交；撤销按钮禁用、重做可用；
  - 最后「重新加载 → 确定」放弃修改；`workflows/default.json` 前后 SHA-256 一致（`B147…CB0FF`，1468 字节）。
- 窄容器适配（验证中发现）：工具栏新增按钮后在窄面板横向溢出并挤压画布，改为紧凑按钮 + 图标按钮 + 按钮分组（容器 ≤1100px 时操作组独占第二行）；移除 MiniMap（在窄画布/高缩放下遮挡 LLM/结束节点）；`.workflow-canvas` 启用容器查询，≤940px 时收窄节点面板与属性栏；`minZoom` 0.3 → 0.2。真实环境界面缩放约 175%（主面板约 823 CSS px）下完成上述验证。
- 测试：`tsc --noEmit`、构建、`host-smoke`、`dify-dsl-smoke`、`agent-node-smoke`、`client-smoke` 全部通过（本轮仅 Client 改动）。
- 未覆盖/限制：拖拽节点与连线、节点属性编辑后的撤销未逐一手工验证（与删除/重命名共用同一快照路径）；历史逻辑在组件内，暂无独立单元测试（GUI 实测 + tsc）；切换应用/重新加载会清空历史；撤销回已保存内容后仍标「未保存」（不做自动比对）；截图见 `docs/screenshot-undo.jpg`。

### 1.12 流式运行（NDJSON 事件 + 实时输出面板，2026-12-29 追加）

- Host（子代理 `stream-dev` 实现，lead 审阅）：新增共享契约 `src/shared/run-events.ts`（`run-start / node-start / node-token / node-end / run-end / run-error`）与 `POST /workflow-canvas/run-stream` NDJSON 端点；`runWorkflow` 增加可选 `onEvent` 第 5 参数，`node-start/node-end` 与最终 result 步骤一致；`callModel` 增加可选 `onTextDelta`，仅 LLM 节点发出 `node-token`；流已开始后的错误由 HTTP 层以 `run-error` 带内发出（不重复写 JSON）；`/run` 保持兼容。详见 [STREAMING.md](./STREAMING.md)。
- Client（lead）：`callStudioStream` 以 `fetch` 流 + `TextDecoder` 按行解析 NDJSON；`handleRun` 切换到 `/run-stream`，维护 `liveRun`（节点进度 + 每节点 token 累积）；运行面板新增「实时输出 · 当前节点」、流式文本 + 光标、等待占位与节点状态列表，完成后无缝切换到最终输出/步骤；`run-error`/断流会清空实时态并显示错误。
- 真实 GUI 验证（临时 `开始 → LLM → 结束`，prompt 要求约 1500 字文章，默认模型 `qwen-token-plan-cn/deepseek-v4.1-flash`）：
  - 运行开始约 1.8–2.1 s：工具栏按钮「运行中…」、运行面板「正在运行…」「实时输出 · LLM」「等待模型输出…」，节点列表「开始 完成 / LLM 执行中…」；
  - 运行中截图（`docs/screenshot-streaming.jpg`）已显示部分输出文本，同时按钮仍为「运行中…」，证明边生成边渲染；
  - 完成后「运行完成」+「最终输出」+ 步骤明细；LLM 步骤 **25915 ms**，输出长度与实时预览开头一致；
  - 验证后恢复 `workflows/default.json`（1468 字节，SHA-256 `B147…CB0FF` 与备份一致）。
- 测试：`tests/stream-smoke.mjs`（fake LLM）覆盖事件顺序、token 拼接=最终文本、node-end.step 与 result.steps 一致、流中 run-error（含无效图）、前置 JSON 错误、`STREAM_UNAVAILABLE`、`/run` 兼容；`host-smoke`、`dify-dsl-smoke`、`agent-node-smoke`、`client-smoke`、tsc、构建全部通过。
- 限制/未覆盖：无取消（客户端断开不会中止 Host 运行）；仅 LLM 发 token，Agent/HTTP/Code 只显示节点进度；无事件重放；真实 GUI 未单独验证流中错误/超时（fake 测试与错误事件契约覆盖）；长输出时实时节点列表位于滚动区下方（短输出时可同时看到）；Client 不降级到 `/run`。

### 1.13 运行历史（持久化 + 历史列表/回放，2026-12-29 追加）

- Host（子代理 `history-dev` 实现，lead 审阅）：`src/shared/run-history.ts` 共享类型；`storage.ts` 新增 `recordRun/listRuns/clearRuns`（每应用 `runs/<appId>.json`，新→旧最多 20 条，原子写，损坏隔离，字段截断 input 4000 / 输出与步骤 32000 / 变量 4000 / 错误 2000；删除 app 连带删除历史）；`http.ts` 新增 `POST /workflow-canvas/run-history`（id 缺省取 active app、limit clamp 1–50、`clear:true`），并在 `/run` 与 `/run-stream` 成功/失败时 best-effort 记录（source 区分 run/stream；前置错误不记录；记录失败不影响运行响应/事件流）。
- Client（lead）：`currentId`/`hydrated` 变化时加载历史，运行结束与打开列表时刷新；运行面板新增「历史 (N)」开关 → 列表（状态、时间、耗时、`流式` 标记、输出/错误预览），点击成功记录回放 `result` 到原运行面板（「历史记录 · 时间」），点击失败记录回放错误 + code；「清空历史」走原生确认；busy 期间禁用历史切换。
- 真实 GUI 验证（默认工作流 `开始 → LLM → 结束`）：
  - 运行成功（流式，LLM **2119 ms**）后出现「历史 (1)」；列表项「成功 01:06:19 2119 ms · 流式 DSH（Dify Self-Hosted）…」；点击回放显示「历史记录 · 01:06:19」+ 最终输出 + 步骤明细；
  - 临时把 prompt 改为 `{{#nodes.missing.text#}}` 后重载运行：错误 banner「节点「LLM」失败：…（VARIABLE_NOT_FOUND）」，「历史 (2)」按新→旧显示失败（1 ms）/成功；点击失败项可回放错误；
  - 「清空历史」→ 确认 → 历史按钮消失、回到空闲提示；`runs/default.json` 中 0 条（随后移除测试用空文件/目录）；恢复默认工作流（1468 字节，SHA-256 `B147…CB0FF` 一致）；
  - 截图 `docs/screenshot-history.jpg`（失败+成功两条）。
- 测试：新增 `tests/run-history-smoke.mjs`（空历史、run/stream 成功失败、排序/limit/20 上限、clear、多应用隔离、删除清理、截断、损坏文件容忍）通过；`host-smoke`、`stream-smoke`、`dify-dsl-smoke`、`agent-node-smoke`、`client-smoke`、tsc、构建全部通过。
- 限制/未覆盖：历史无单条删除/搜索/跨应用查询；真实 GUI 未验证多应用切换隔离（Host 测试覆盖）、20 条滚动与取消清空；历史文件截断后回放为截断文本；记录 best-effort；无 `runs/` 目录时初始为空，不自动创建直到首次运行；文档见 [RUN-HISTORY.md](./RUN-HISTORY.md)。

### 1.14 单节点调试「运行到此节点」（2026-12-29 追加）

- Host（子代理 `node-debug-dev` 实现，lead 审阅）：`StudioRunResult` 增加 `stoppedAt?`；`runWorkflow` 第 6 参 `options.stopAtNodeId`：从 Start 沿真实活跃路径执行，目标节点完成/发出 `node-end` 后返回 `{ output, steps, variables, usage?, stoppedAt }` 并立即停止（不发后续节点事件）；目标为 End 也命中提前停止；目标不存在 → `PREVIEW_TARGET_NOT_FOUND`（400），目标未到达（未选中分支）→ `PREVIEW_TARGET_NOT_REACHED`（400，不发 run-end）；`/run` 与 `/run-stream` 接受 `args.stopAtNodeId`（非法/空串→400 INVALID_REQUEST，发流头前）；**预览运行成功/失败均不写入运行历史**，普通运行记录行为不变。详见 [NODE-DEBUG.md](./NODE-DEBUG.md)。
- Client（lead）：Inspector 头部新增「▶ 运行到此节点」按钮（title 提示不执行后续、不写历史）；`executeRun(preview)` 复用流式运行并附加 `stopAtNodeId`；状态「正在运行到节点 / 已运行到节点」，运行面板标签「运行到此节点 · 节点名」+ 提示，步骤仅实际执行到的节点；预览不刷新历史；切换/重载/查看历史/清空结果会清除预览标记。实现为「从开始运行到目标节点」，而非孤立运行单节点。
- 真实 GUI 验证（默认工作流 `开始 → LLM → 结束`）：
  - 选中 LLM：Inspector 出现「▶ 运行到此节点」；点击后约 6.6 s 完成，状态「已运行到节点「LLM」」，输出标签「运行到此节点 · LLM」，提示「仅执行到该节点（未执行后续节点，不记录运行历史）」；步骤仅「开始」「LLM」（LLM 6646 ms），没有「结束」；运行面板无「历史」按钮；
  - 随后工具栏「运行」完整运行（LLM 10775 ms）：步骤含「开始 / LLM / 结束」，「历史 (1)」出现；`runs/default.json` 仅 1 条成功记录（完整运行），证明预览未写入历史；
  - 验证后恢复默认工作流（SHA-256 `B147…CB0FF` 一致）并移除测试历史文件/目录；截图 `docs/screenshot-node-debug.jpg`。
- 测试：新增 `tests/node-debug-smoke.mjs`（目标 start/llm/end 停止语义、事件顺序、未知/未到达目标错误码、非法 stopAtNodeId、预览跳过历史而普通运行记录、旧签名兼容）通过；`host-smoke`、`stream-smoke`、`run-history-smoke`、`dify-dsl-smoke`、`agent-node-smoke`、`client-smoke`、tsc、构建全部通过。
- 限制/未覆盖：不是「仅运行单节点」，上游节点会真实执行并有开销；不支持手动覆盖输入/变量（取消运行已于 1.16 支持）；真实 GUI 未单独验证 `PREVIEW_TARGET_*` 错误展示与多节点（模板/条件分支）预览（Host 测试覆盖）；预览不记录历史，因此无法回放。

### 1.15 画布运行态标记 + Agent 模型覆盖 UI（2026-12-29 追加）

- 画布运行态：`StudioNodeView` 通过 `RunMarksContext` 读取节点状态；`executeRun` 收到 `node-start` 标 running、`node-end`/`run-end` 标 done、失败时把运行中的节点标 error；新运行/切换工作流/查看历史/清空结果清除标记。样式：运行中蓝色描边 + 旋转指示、完成绿色描边 + ✓、失败红色描边 + `!`；未执行节点不标记（含 if-else 未选分支）。
- Agent 模型覆盖 UI：Inspector 的 Agent 节点新增与 LLM 相同的模型覆盖下拉（复用同一 `renderModelOverride`，按 provider 分组，留空跟随 DSH 默认）及「推理强度（可选）」输入，更新模型说明；Host 已有 `provider/model/reasoningEffort` 透传（`agent-node-smoke` 模型路由覆盖）。
- 真实 GUI 验证（画布状态）：默认工作流选中 LLM 点击「运行到此节点」→ 运行中截图显示「开始」绿色描边+✓、「LLM」蓝色运行态描边；完成后两节点均绿色 ✓，未执行的「结束」无标记；截图 `docs/screenshot-node-status.jpg`。
- 真实 GUI 验证（Agent 模型覆盖）：临时 `开始 → Agent → 结束`，选中 Agent 后 Inspector 显示模型下拉（当前「DSH 默认模型（跟随设置）」）、提示、推理强度输入与生效模型 `qwen-token-plan-cn / deepseek-v4.1-flash · high`；展开下拉，无障碍树列出 22 个模型项（DeepSeek-V4.1-Flash/Pro、GLM-5.1–5.4、Kimi K2.6/K2.7 Code/K3.1 Pro、Qwen3.6–3.8/4、qwen4-35b-a3b 等）；截图 `docs/screenshot-agent-model.jpg`；验证后恢复默认工作流并重新加载（无保存改动）。
- 测试：`tsc`、构建、host/stream/run-history/node-debug/dify-dsl/agent/client 全部通过（本轮仅 Client 改动，无新增 Host 测试；Agent 模型路由由既有 agent-node-smoke 覆盖）。
- 限制/未覆盖：真实 GUI 未以非默认模型运行 Agent（未创建新 Agent 会话；Host 路由/覆盖由 fake-ctx 覆盖）；节点失败红标在真实 GUI 未单独验证（选择错误路径会进入 catch 标红，Host 错误路径已由 fake 测试覆盖）；运行态标记不跨刷新/切换保留。

### 1.16 取消运行（停止按钮 + AbortSignal + 断连取消，2026-12-29 追加）

- Host（子代理 `cancel-dev` 实现，lead 审阅）：`runWorkflow` 第 6 参新增 `signal?: AbortSignal`——入口已取消立即 `RUN_CANCELLED`(499)（不发 node 事件）；每个节点前/后及 `executeNode` 返回后检查；节点因取消抛错时归一化为 `RUN_CANCELLED`（不包装为节点失败）；`signal` 透传 `NodeExecutionInput.signal`。
  - LLM：`callModel` 合并外部 signal 与超时 controller，外部取消 → `LLM_CANCELLED`(499)，超时仍 `LLM_TIMEOUT`；
  - Agent：透传已有 `executeAgentNode({ signal })`（官方 cancel 语义）；
  - HTTP：`executeHttp` 合并 signal，取消 → `HTTP_CANCELLED`，超时仍 `HTTP_TIMEOUT`；
  - Code：`executeCode` 合并 signal 并 abort 子进程，取消 → `CODE_CANCELLED`，超时仍 `CODE_TIMEOUT`；
  - `/run-stream`：监听 `res.on('close')`（`responseFinished`/`writableEnded` 防止正常结束后误取消），断连时 abort；`/run` 不接 signal、保持不可取消；取消的流式运行按 `status:'error', error.code='RUN_CANCELLED', source:'stream'` 记录历史（preview 仍不记录）；outer catch 仍尝试发 `run-error`（连接已断时写入失败被忽略）；详见 [CANCEL.md](./CANCEL.md)。
- Client（lead）：`callStudioStream` 增加外部 `AbortSignal`（外部取消→`RUN_CANCELLED`，内部超时仍 `TIMEOUT`）；`executeRun` 每次创建 `AbortController`（`runAbortRef`），停止时 abort 并清理/卸载时 abort；工具栏运行中把「运行」替换为红色「停止」、运行面板标题侧增加「停止运行」；取消后错误 banner「运行已取消」、实时态清空、运行中节点标红、延迟 800 ms 刷新历史（等 Host 记录 `RUN_CANCELLED`）；顺带修复历史为空时仍停留在历史视图的边界问题（`refreshHistory` 空列表自动关闭历史视图）。
- 真实 GUI 验证（临时约 1500 字 prompt 的 `开始 → LLM → 结束`）：
  - 运行约 15.3 s 后点击运行面板「停止运行」：工具栏恢复「运行」、错误 banner「运行已取消」、「开始」绿色 ✓、「LLM」红色描边 + `!`、「结束」无标记；「历史 (1)」出现；
  - `runs/default.json` 仅 1 条：`status=error, source=stream, ms=15346, error.code=RUN_CANCELLED, error.message=运行已取消`，无 `result`——证明运行在 Host 侧中止、未到结束节点；截图 `docs/screenshot-cancel.jpg`；
  - 验证后恢复默认工作流（SHA-256 `B147…CB0FF` 一致）并移除测试历史文件/目录。
- 测试：新增 `tests/cancel-smoke.mjs`（预取消无节点事件/不调用 LLM、60 ms 中断开仅产出 2/10 token、无 run-end、run-error RUN_CANCELLED、历史 error/RUN_CANCELLED/stream、signal 透传、正常流结束后 close 不误取消、`/run` 兼容、preview 取消不写历史、旧签名兼容）通过；`host-smoke`、`stream-smoke`、`run-history-smoke`、`node-debug-smoke`、`dify-dsl-smoke`、`agent-node-smoke`、`client-smoke`、tsc、构建全部通过。
- 限制/未覆盖：`/run` 不可取消；同步节点只在节点边界响应；已发出的 token 不回滚，历史仅记为失败；真实 GUI 未逐一验证 Agent/HTTP/Code 运行中停止与 preview 取消（fake 测试覆盖 LLM 取消与 Agent signal 既有测试；HTTP/Code 取消分支在 fake 测试/代码中）；Agent 取消走官方语义，未在 GUI 实测。

### 1.17 Answer（回答）节点（2026-12-29 追加）

- Host/共享/DSL（子代理 `answer-dev` 实现，lead 审阅）：`StudioNodeKind`/`STUDIO_NODE_KINDS` 增加 `answer`；`StudioNodeData.answer` 回答模板（归一化上限 32k，默认 `{{input}}`）；`NODE_TITLE_FALLBACK.answer='回答'`；`nodes.ts` 新增 `answer` executor（模板解析，支持 `{{input}}`/节点引用/变量）；`engine.ts` 的终端从「恰好一个 End」改为「至少一个终端（End 或 Answer）」，允许多个 Answer 分支；End/Answer 不可有出线、至少一条入线，其他图校验（唯一 Start、可达、无环、if-else 双出口）不变；旧只含 End 工作流行为不变。
- Dify DSL：`answer` ↔ Dify `answer` 双向映射（`answer` 模板 + `variables: []`；导入 `variables` 丢弃并 warning）；导入终端校验改为至少一个 End/Answer（错误码保留 `DIFY_DSL_NO_END`，消息更新）；最终导出 warning 不再把 answer 列为不支持；有损项（Chatflow 变量声明/运行时/多 Answer 兼容性）记入 DIFY-DSL.md。
- Client（lead）：节点面板「基础」新增「回答」（ANS，绿色）；画布 tag `ANSWER`、无出线 handle；Inspector 新增「回答内容」textarea + 终端提示；Answer 纳入「可用变量」面板，Answer/End 不作为其他节点的可用变量候选；撤销/重做、流式/取消/历史/预览/导入导出复用现有流程。
- 真实 GUI 验证（临时 `开始 → 回答`，**无 End**）：
  - 面板显示「回答 — 终端输出回答文本（Chatflow 风格）」；画布节点 `ANSWER 回答` 无右侧出线 handle；
  - 选中 Answer：Inspector 显示 `ANSWER` pill、节点名称「回答」、`可用变量 (3)`、`回答内容` = `答复：{{input}}` 及提示；
  - 点击运行：`运行完成`，最终输出 `答复：hello answer`（Start 输入 hello answer），步骤「开始 0 ms / 回答 1 ms」，两节点绿色 ✓，「历史 (1)」出现；
  - 截图 `docs/screenshot-answer.jpg`；验证后恢复默认工作流（SHA-256 `B147…CB0FF` 一致）并移除测试历史文件/目录；刷新历史视图确认空历史自动关闭。
- 测试：新增 `tests/answer-smoke.mjs`（无 End 运行、模板解析、if-else 双 Answer 分支、终端校验（无终端/Answer 出线/无入线）、预览 stopAt、Dify DSL import/export/roundtrip、旧节点回归）通过；`host-smoke`、`stream-smoke`、`cancel-smoke`、`run-history-smoke`、`node-debug-smoke`、`dify-dsl-smoke`、`agent-node-smoke`、`client-smoke`、tsc、构建全部通过；既有测试零修改。
- 限制/未覆盖：真实 GUI 未逐一验证 if-else 双 Answer 运行、非法图错误展示、Dify DSL 导入导出（`answer-smoke` 覆盖）；Answer 无 `node-token`，不做 Chatflow 流式回答/人工输入；Dify 侧对多 Answer/无 End 的兼容性未验证；Tool 节点仍未实现。

### 1.18 仅运行节点（单节点执行，2026-12-29 追加）

- Host（子代理 `single-node-dev` 实现，lead 审阅）：新建 `src/host/single-node.ts`（`runSingleNode`）——不校验图结构、按 id 查找节点（不存在 `NODE_NOT_FOUND` 404）、input 覆盖或 Start 默认输入、空 variables/outputs、事件序 `run-start → node-start(index 1) → node-token* → node-end → run-end`、取消归一化 `RUN_CANCELLED`、step/usage 口径同 engine；`/run-stream` 支持 `args.onlyNodeId`（流头前校验非法/空串→400、与 `stopAtNodeId` 互斥→400；历史全部跳过；沿用 close→abort 取消）；`/run` 携带 onlyNodeId → 400；详见 [SINGLE-NODE.md](./SINGLE-NODE.md)。
- Client（lead）：Inspector 头部新增「▶ 仅运行节点」；点击打开小型模态框（标题「仅运行节点 · 节点名」、说明、输入 textarea 预填当前 Start 默认输入可改写、提示上下游为空、运行/取消、遮罩/Esc）；`executeRun({kind:'single'}, inputOverride)` 复用流式运行发送 `onlyNodeId`+`input`；状态「正在单独运行节点→已单独运行节点」；结果标签「仅运行节点 · 节点名」+ 提示；仅该节点显示运行态标记；不刷新历史。
- 真实 GUI 验证（默认工作流 `开始 → LLM → 结束`）：选中 LLM →「仅运行节点」弹窗预填 Start 默认输入；改为「请只回答：SINGLE-NODE-OK。不要解释。」→ 运行：状态「已单独运行节点「LLM」」，输出标签「仅运行节点 · LLM」+「仅执行当前节点（未执行上游/下游，不记录运行历史）」，最终输出 **`SINGLE-NODE-OK`**；步骤仅「LLM」1 步（688 ms，模型 `qwen-token-plan-cn/deepseek-v4.1-flash`，tokens 56 in / 47 out）；画布只有 LLM 绿色 ✓（开始/结束无标记）；运行面板无「历史」按钮；`runs/` 目录不存在（无历史写入）；默认工作流 SHA-256 `B147…CB0FF` 未变；截图 `docs/screenshot-single-node.jpg`。
- 测试：新增 `tests/single-node-smoke.mjs`（单节点事件序列/输入覆盖/answer/start/template/未知节点/非法值/互斥/取消/失败/历史跳过/既有回归）通过；`node-debug`、`host`、`stream`、`cancel`、`run-history`、`tool`、`answer`、`client` 冒烟、tsc、构建全部通过。
- 限制/未覆盖：不支持手动注入 variables/outputs 或上游上下文，引用上游会 `VARIABLE_NOT_FOUND`；不做图校验；仅 `/run-stream`；不写历史；真实 GUI 未验证弹窗取消/停止、错误节点展示与其它节点类型单跑（single-node-smoke 覆盖）；Tool 节点仍未实现；Agent 取消与超时真实路径已分别于 1.19/1.21 验证，审批路径待补测。

### 1.19 画布点击添加节点 + Agent 取消真实路径验证（2026-12-29 追加）

- 画布交互：节点面板项增加 `role="button"`/`tabIndex`/`onClick`/Enter/Space；`addNodeAtCenter` 通过画布 `getBoundingClientRect()` 中心 + `screenToFlowPosition` 计算落点（±随机小偏移），添加后选中并标脏；`onDrop` 与点击共用 `addNode`；面板提示改为「点击或拖拽节点到画布」。
  - 真实 GUI 验证：点击面板「回答」→ 画布中心出现 ANSWER 节点并选中、状态「未保存」、撤销可用；`Ctrl+Z` 后节点移除、撤销禁用、重做可用。
- Agent 取消真实路径（补齐 P1 待验证项）：临时 `开始 → Agent → 回答`，任务要求 shell 执行 `Start-Sleep -Seconds 30`；运行约 16.8 s 后点击「停止运行」。
  - 界面：错误 banner「运行已取消」，开始绿色 ✓、Agent 红色 `!`、回答无标记，历史 (1)。
  - 历史：`runs/default.json` → `status=error, source=stream, input="开始长时间任务", ms=16852, error.code=RUN_CANCELLED`，无 result。
  - DSH 会话 `28acfb48-2d4e-4207-b50d-a6fc8a6ae1a7` 日志：`job/registered` pwsh `Start-Sleep -Seconds 30` → `job/settled status="killed" cause="kill"`；`tool/result isError=true, content="Error: tool call aborted", error=AbortError/ABORTED`；`turn/end reason={kind:'aborted', reason:{kind:'hook', reason:'workflow-canvas workflow cancelled'}}`。证明取消信号经 Host → `executeAgentNode` 官方 `agent.cancel()` → 工具循环中止并 kill 子进程。截图 `docs/screenshot-agent-cancel.jpg`。
  - 验证后恢复默认工作流/index（SHA-256 `B147…CB0FF` 一致）、移除 `runs/` 与临时脚本；该 Agent 会话按设计保留。
- 未真实验证：Agent 工具审批挂起/批准（本机 danger-full-access 未触发）、Agent `timeoutMs` 超时真实路径、preset 错误（fake 测试覆盖）；真实 GUI 未验证点击「开始/结束/知识检索」等其它面板项（通用逻辑相同）。

### 1.20 复制工作流（Duplicate app，2026-12-29 追加）

- Host（子代理 `duplicate-dev` 实现，lead 审阅）：`StudioStore.duplicateApp(id)` —— 校验 id、ensureIndex、`readAppFile` 源文件（深拷贝）、生成新 id `wf-…`、名称 `<源名> 副本`（≤120）、原子写入新文件、index 追加并把 `activeId` 设为副本；不复制 runs/知识库；源文件/历史不被修改；虚拟 default（空 index）可从 `defaultWorkflow()` 物化；损坏源文件报错且不新增 app。`POST /workflow-canvas/duplicate {id}` → `{ id, workflow, savedAt, apps }`；头部注释更新；详见代码/测试。
- Client（lead）：工具栏「新建」旁新增「复制」；若 dirty 则确认「将复制已保存版本」；调用 duplicate → `applyWorkflow`、更新 apps/currentId/savedAt、清 dirty；应用下拉立即显示副本。
- 真实 GUI 验证：默认工作流「新工作流」→ 点击「复制」→ 应用下拉/名称/标题变为「新工作流 副本」，画布内容一致，状态已保存；文件检查：`workflows/wf-my7nhsji-udij.json`（1475 字节）新增，`default.json` 仍 1468 字节且 SHA-256 `B147…CB0FF` 未变，index apps 2 项、activeId=副本；随后点击「删除」→ 原生确认「确定删除当前工作流？此操作不可撤销。」→ 确定后回到「新工作流」、index 仅 default、副本文件移除；再恢复备份确认数据干净。截图 `docs/screenshot-duplicate.jpg`。
- 测试：新增 `tests/duplicate-smoke.mjs`（副本名称/内容深比较、源不可变、相互独立、运行历史隔离、错误信封、损坏源、虚拟默认、create/save/delete/bootstrap 回归）通过；`host`、`run-history`、`monitor`、`tool`、`single-node`、`client` 冒烟、tsc、构建全部通过。
- 限制/未覆盖：不复制运行历史/知识库/发布状态（当前发布为全局工具无每应用状态）；副本名称不要求唯一；真实 GUI 未验证 dirty 确认路径与虚拟默认复制（Host 测试覆盖虚拟默认）。

### 1.21 Agent 超时真实路径验证（2026-12-29 追加）

- 临时 `开始 → Agent → 回答`：任务用 shell 执行 `Start-Sleep -Seconds 20`，`timeoutMs=3000`，preset/cwd 留空。
- 结果（不人工干预）：约 3.2 s 后错误 banner「节点「Agent」失败：Agent 执行超时（AGENT_TIMEOUT）」；开始绿色 ✓、Agent 红色 `!`、回答无标记；历史 (1)；`runs/default.json` → `status=error, source=stream, input="开始超时任务", ms=3190, error.code=AGENT_TIMEOUT, error.message="节点「Agent」失败：Agent 执行超时"`，无 result。
- DSH 会话 `721ad3a5-5e98-4e22-8a4c-be33096418f8`：pwsh job `Start-Sleep -Seconds 20` → `job/settled status="killed", cause="kill"`；`turn/end reason={kind:'aborted', reason:{kind:'hook', reason:'workflow-canvas agent node timeout'}}`。证明 `timeoutMs` 到点后走官方 cancel 中止工具循环并 kill 子进程。
- 验证后恢复默认工作流/index（SHA-256 `B147…CB0FF` 一致）、移除 `runs/` 与临时脚本；该 Agent 会话按设计保留；截图 `docs/screenshot-agent-timeout.jpg`。
- 仍未真实验证：工具审批挂起/批准（本机 danger-full-access 未触发）、preset 错误（fake 测试覆盖）；错误文本未包含具体毫秒值。

### 1.22 中文单字查询的字符级回退（2026-12-29 追加）

- 问题：BM25 索引仅含 CJK bigram，单字查询（如「向」）token 无法命中；此前文档化为限制。
- 改进（`src/host/knowledge.ts`）：仅当 query 恰好是**单个 CJK 字符**且 `bm25Search` 返回 0 命中时调用 `cjkFallbackSearch`——按该字符在 chunk 中的出现次数作为 score，仍应用 `scoreThreshold`、topK 与「score 降序→语料顺序」稳定排序；多字 query 不触发回退（保持纯 BM25，避免「不存在的词语甲乙丙」因「的」字重合而误命中——该回归首先由 knowledge-node-smoke 捕获并修正）；无任何字符重叠仍返回空。`tookMs` 包含回退耗时。
- 测试：`tests/knowledge-smoke.mjs` 新增「单字『向』命中回退测试文档」「『火星』无字符重叠返回空」断言；既有 BM25/topK/threshold/tie-break 用例保持通过。
- 文档：KNOWLEDGE.md 分词与限制、DETAIL 知识库限制同步更新；真实 GUI 无需界面改动（检索节点/检索测试沿用 API）。
- 限制：回退为字符级词频匹配（无分词/语义），仅在 BM25 零命中时生效；不改变多字 bigram 排序。

### 1.23 修复：LLM 模型下拉为空 / HTTP 405（Host 服务依赖，2026-12-29 追加）

- 现象：DSH 进程重启（进程启动于 08:21）且 profile 状态变化后，DSH Workflow Canvas 仍可打开并显示默认画布，但运行结果出现 `HTTP 405`、模型卡片显示「未检测到可用模型」，LLM Inspector 的模型下拉只有「DSH 默认模型（跟随设置）」；直接探测 `POST /workflow-canvas/bootstrap` 返回 405（GET 返回 404），`Tool.listTools` 中也看不到 `workflow_canvas_run`。插件在 `plugin_manager` 中仍显示 `enabled:true, fiberPhase:"active"`。
- 排查：405/404 来自 DSH Web 的 SPA fallback（非插件 JSON 错误），说明 `/workflow-canvas` 路由未注册；工具注册同样缺失。对插件执行一次「停用 → 启用」后，未认证探测变为 401（路由存在），页面重新 bootstrap 成功，LLM 模型下拉列出「DSH 默认模型」+ 22 个模型（DeepSeek/GLM/Kimi/Qwen 分组），用键盘选择 `DeepSeek-V4.1-Flash` 后下拉值与节点均更新为 `deepseek-account / deepseek-flash` 覆盖、状态「未保存」。
- 根因与修复：Host 入口此前只通过 `ctx.get('webServer')`/`ctx.get('tools')` 懒解析服务，未声明 Cordis 依赖。若插件在 `webServer`/`tools` 就绪前激活，或这些服务被重建/重载，`apply` 不会重新执行，导致路由与工具丢失且无报错。`src/host/index.ts` 现导出 `inject = ['webServer', 'tools']`；`ctx.effect` 中的路由与工具注册随插件在服务就绪/重建时自动重跑。`tests/host-smoke.mjs` 增加对 `inject` 导出的断言。
- 验证：`tsc`、构建、`host-smoke`、`tool-smoke`、client smoke 通过；HMR 重载后未认证探测仍为 401（路由已注册）；构建期间插件的未保存模型选择被重载丢弃，默认工作流文件 SHA-256 仍为 `B147…CB0FF`，无 `runs/` 残留。
- 经验：排查此类「插件已启用但 API 404/405 且工具消失」时，先看 DSH Web 是否命中 fallback，再检查 Host 入口是否声明了注册型服务依赖；客户端可继续保留 bootstrap 失败时的默认画布降级，但错误会在运行结果区显示。

### 1.24 更名与迁移：DSH Workflow Canvas（2026-12-29 追加）

- 产品名统一为 **DSH Workflow Canvas**，包名 `dsh-workflow-canvas`，插件行/面板 key `workflow-canvas`，locale 命名空间 `workflowCanvas`，CSS 前缀 `wfc-`；数据目录 `~/.dsh/workflow-canvas`，HTTP API `/workflow-canvas/*`，工具 `workflow_canvas_run`。详见 [FINAL-REPORT.md](./FINAL-REPORT.md) §11。
- 迁移：移除旧 bundle → 数据目录整体迁移（default 工作流、1 条运行历史、导出文件均保留，default SHA-256 `ECBC91B0…` 一致）→ 目录更换为 `dsh-workflow-canvas` → 重建 pnpm 依赖链接 → 安装并启用新 bundle、清理 profile 残留旧 junction。
- 验证：更名后 `tsc`、构建、14 个 smoke + client smoke 全部通过；真实 GUI 侧栏仅显示新名称，加载到已保存工作流，模型下拉 22 个模型；`workflow_canvas_run` 在 `cordis_inspect` 工具列表中存在；新路由未认证探测 401、旧路由 405。
- 保留：Dify DSL 兼容命名（`dify-dsl.ts`、`DIFY-DSL.md`、`sample.dify.yml` 等）与商标说明；历史验证截图保留，另新增 `docs/screenshot-workflow-canvas.jpg` 展示当前界面。

## 2. 验证中发现并修复

- Windows PowerShell `Set-Content -Encoding UTF8` 写出的 BOM 导致 JSON.parse 失败，插件已隔离坏文件并回退默认模板；随后在 `storage.ts` 增加 BOM 剥离并清理测试产生的隔离文件。此问题由真实运行时测试暴露，已加入 Host 冒烟测试。

## 3. 尚未完成（下一批）

- P1 后续节点：`tool`、`question-classifier` / `parameter-extractor`；
- 变量选择器目前为「可用变量面板 + 点击复制」，尚未做成自动插入当前输入框的光标位置；单节点调试、边缘校验 UI 待做；
- Tool 节点（多工作流、撤销重做、流式输出、取消运行、运行历史、运行到此节点、仅运行节点、Agent 模型覆盖 UI、Answer 节点已具备并实测/验证）；
- Dify DSL 适配的已知有损项（多 case、LLM 模型、Dify Code 契约等，见 DIFY-DSL.md）；
- 视觉回归：浅色主题、拖拽新增节点/连线的自动 UI 测试（窄容器已在约 175% 界面缩放实测；本轮真实 GUI 验证为手工点击 + 临时工作流文件）；
- Agent 节点的审批真实路径与 cwd 工具边界待补测（取消已于 1.19、超时已于 1.21 验证）。

## 4. 下一步

按 [P1-PLAN.md](./P1-PLAN.md) 继续：tool 节点、Agent 节点的审批路径验证。Code/HTTP 的 POST/Header/Body 与超时/沙箱失败路径需在真实运行时补测。P2 运行监控、知识库、知识检索节点与 DSH 工具发布已完成，见下节。

## 5. P2 启动：运行监控与本地知识库基础版（2026-12-29）

- Host（子代理 `monitor-dev` 实现，lead 审阅）：`StudioStore.monitorStats(limit?)` 聚合所有应用保留的运行历史（每应用最近 20 条）与 index 应用列表；`POST /workflow-canvas/monitor`（`args.limit?` 默认 20、clamp 1–50）返回 `MonitorStats`（totals / apps / recent / retention）；**严格只读**（不迁移、不隔离、不写任何文件；损坏/缺失 runs 按空处理）。指标口径：cancelled 包含于 error（success+error=runs）、successRate/avgMs 空值 null、tokens 缺 totalTokens 用 input+output 补齐、无 usage 记 0；apps 按 runs 降序→appName→appId；recent 按 startedAt 新→旧、preview 空白归一+140 字截断；详见 [MONITOR.md](./MONITOR.md)。
- Client（lead）：工具栏新增「监控」按钮（busy 时禁用）；打开面板模态框（遮罩/关闭/Esc 可关，刷新重拉）：4 张统计卡（总运行、成功率、平均耗时、Token 总量）、按工作流表格（运行/成功率/平均耗时/Token/最近运行）、最近运行列表（状态/应用/时间·耗时/预览）；无写请求；空数据/加载/失败有对应状态。
- 真实 GUI 验证：用 4 条真实运行（默认 LLM 成功 3022 ms / 464 tokens；Answer 成功 ×2；Answer 无效引用失败 ×1）打开监控 → 总运行 4（成功 3/失败 1/取消 0）、成功率 75.0%、平均耗时 757 ms（总耗时 3.03 s）、Token 464（输入 53/输出 411）；按工作流 `新工作流` 行 4 / 75.0% / 757 ms / 464 / 02:03:10；最近运行 4 行新→旧含失败记录；`Esc` 关闭；截图 `docs/screenshot-monitor.jpg`。验证后恢复默认工作流与 index（SHA-256 `B147…CB0FF` 一致）、移除测试历史并在界面刷新确认无残留历史按钮。
- 测试：新增 `tests/monitor-smoke.mjs`（空数据形状、limit clamp、聚合口径/取消计入 error、token 兜底、排序、preview、runs-only app、损坏容忍、只读保证、删除清理）通过；`run-history`、`host`、`stream`、`cancel`、`node-debug`、`answer`、`dify-dsl`、`agent-node`、`client` 冒烟、tsc、构建全部通过。
- 限制/未覆盖：监控仅统计保留历史（20/应用），无时间序列/趋势/持久聚合；`apps` 用当前应用名、`recent` 用运行当时 appName；真实 GUI 未单独验证多应用行、空数据/失败/刷新中状态与窄窗口（Host 测试覆盖空数据/多应用）。Tool 节点、Agent 审批路径仍待做。

### P2.2 本地知识库基础版（存储 + 分块 + BM25 + 管理面板）

- Host（子代理 `kb-dev` 实现，lead 审阅）：新建 `src/host/knowledge.ts`（`createKnowledgeStore(dataDir)`，导出 `chunkText`/`tokenize` 供后续节点复用）；数据目录 `knowledge/index.json` 与 `knowledge/<kbId>.json`（与 workflows/runs 隔离）；7 个 API：`knowledge-list/create/get/delete/add-doc/delete-doc/query`。分块目标 450 字、重叠 80 字、断点取窗口内最后换行/句读；BM25 k1=1.5/b=0.75、中文 bigram、query token 去重、topK 1–10（默认 3）、`scoreThreshold` 可选、tie-break 稳定、命中截断 1200 字；损坏索引/库文件隔离容错；详见 [KNOWLEDGE.md](./KNOWLEDGE.md)。
- Client（lead）：工具栏新增「知识库」按钮（busy 时禁用）；管理模态框（遮罩/关闭/Esc/刷新）：左栏知识库列表 + 新建（名称/描述）；右栏详情、删除知识库（确认）、文档列表（标题/字符数/块数/删除）、添加文档（标题 + 纯文本 textarea）、检索测试（查询/Top K 1–10/检索）与命中结果（排名、标题、chunk 序号、得分、块文本、总块数/TopK/耗时）；查询结果自动滚动到可见位置；操作错误/空态/加载态齐全。
- **真实 GUI 验证发现并修复分块 bug**：首次粘贴 450 字文档显示 `450 chars · 81 块`；检查存储发现第 1 块 450 字后出现 80/79/78… 递减尾部块，原因是到达末尾的窗口仍按重叠回退起点。修复 `chunkText`（`end >= len` 时 break），新增「正好 450 字 → 1 块」「900 字 → ≤3 块」回归断言；修复后同一文档为 `450 chars · 1 块`。
- 修复后真实 GUI 验证：创建「产品手册」（描述 DSH Workflow Canvas 测试知识库）→ 添加 450 字文档「工作流引擎说明」→ `1 docs · 1 块`；查询「取消运行时如何标记？运行历史会记录什么？」Top K=3 → `1 总块数 · Top 3 · 1 ms`，命中 `#1 工作流引擎说明 chunk 1 · 得分 3.811`，结果区自动滚动显示完整块文本；截图 `docs/screenshot-knowledge.jpg`；「删除知识库」原生确认后回到空态，`Esc` 关闭；验证后恢复默认工作流（SHA-256 `B147…CB0FF` 一致）、移除 `knowledge/` 测试目录。
- 文件读取补充（2026-12-29，本轮）：知识库添加文档表单新增「读取文本文件」按钮（`.txt/.md/.markdown/.json/.csv/.log`，≤300,000 字符）；客户端 `file.text()` 读取，空文件/超限/失败有错误提示；标题为空时自动取文件名。真实 GUI 验证：创建「文件导入验证」→ 原生打开对话框选择 `kb-sample.md`（342 字符）→ 标题自动 `kb-sample`、正文填入 → 添加文档后 `1 docs · 1 块`、`342 chars · 1 块`；截图 `docs/screenshot-knowledge-file.jpg`；验证后恢复默认工作流并移除 `knowledge/` 与临时文件。
- 测试：新增 `tests/knowledge-smoke.mjs`（存储/分块/中英混合 BM25/topK/threshold/tie-break/校验/持久化/损坏容错/完整 HTTP 流程/不触碰 workflows 与 runs/分块回归）通过；`host`、`monitor`、`run-history`、`stream`、`cancel`、`node-debug`、`answer`、`dify-dsl`、`agent-node`、`client` 冒烟、tsc、构建全部通过。
- 限制/未覆盖：v1 只有 BM25 词法检索（无 embedding/向量/rerank/增量索引）；支持粘贴/API 与客户端读取纯文本文件，无 PDF/DOCX/二进制解析；中文以 bigram 为主、单字 CJK 查询 BM25 零命中时回退字符级匹配（多字查询保持纯 BM25；无分词/语义）；每次查询读盘建索引，适合小规模；无权限隔离；真实 GUI 未验证文档删除按钮、多库切换、错误/加载状态与窄窗口（Host 测试覆盖文档删除/多库/错误）。发布尚未开始；Tool 节点、仅运行单节点、Agent 审批路径仍待做。

### P2.3 知识检索工作流节点（knowledge-retrieval）

- Host/共享/DSL（子代理 `kbnode-dev` 实现，lead 审阅）：`StudioNodeKind`/`STUDIO_NODE_KINDS` 增加 `knowledge-retrieval`；`StudioNodeData` 增加 `knowledgeBaseId/query/topK/scoreThreshold`；`normalizeWorkflow` 归一化（kbId≤100、query 默认 `{{input}}`≤32000、topK clamp 1–10 默认 3、scoreThreshold ≥0 上限 1e6）；`nodes.ts` executor：未选库 → `KNOWLEDGE_BASE_REQUIRED`(400)、空查询 → `INVALID_REQUEST`(400)、读 `knowledge/` 执行 BM25 查询；输出 `text` = `[i] 标题 (chunk n, score x.xxx)\n块文本`（段间空行；无命中 `''`），`fields` = kbId/kbName/count/totalChunks/topK/tookMs/sources；`dify-dsl.ts` 双向映射（知识检索节点导出占位 Dify 节点：dataset_ids:[]、sys.query 占位、top_k/score_threshold；导入 knowledgeBaseId:''、query `{{input}}`、TopK/阈值映射、dataset/selector/reranking warning）。
- Client（lead）：节点面板新增「知识库」分组与「知识检索」节点（KB 蓝色 glyph、`KNOWLEDGE-RETRIEVAL` pill、预览显示查询/TopK/未选库提示）；Inspector：知识库下拉（选中节点时加载 `knowledge-list`，已选 id 不在列表仍显示）+「管理知识库」按钮、查询模板、Top K、得分阈值、说明；可用变量面板增加 `count`/`sources`；撤销/重做/保存/预览/取消/历史/状态标记复用现有流程。
- 真实 GUI 验证（临时 `开始 → 知识检索 → 回答`；知识库「产品手册」/450 字文档；kbId=kb-…、query `{{input}}`、topK 3、scoreThreshold 0）：
  - 画布 `START 开始 → KB 知识检索 → ANSWER 回答`；选中知识检索节点显示 `KNOWLEDGE-RETRIEVAL`、`可用变量 (3)`、知识库 `产品手册 (1 docs · 1 块)`、查询模板 `{{input}}`、Top K 3、得分阈值 0；
  - 运行：`运行完成`，步骤「开始 0 ms / 知识检索 4 ms / 回答 0 ms」，输出以 `检索结果：[1] 工作流引擎说明 (chunk 1, score 3.811)` 开头并接完整块文本；三节点绿色 ✓；「历史 (1)」出现；截图 `docs/screenshot-knowledge-node.jpg`；
  - 验证后恢复默认工作流/index（SHA-256 `B147…CB0FF` 一致），移除 `knowledge/` 与测试历史目录；重新加载并刷新空历史。
- 测试：新增 `tests/knowledge-node-smoke.mjs`（节点运行/fields/Answer 透传、查询模板、错误码 KNOWLEDGE_BASE_REQUIRED/KB_NOT_FOUND/空查询、归一化 clamp、流式+预览、Dify DSL 导入导出/roundtrip、旧节点回归）通过；`knowledge`、`host`、`answer`、`stream`、`cancel`、`run-history`、`node-debug`、`monitor`、`dify-dsl`、`agent-node`、`client` 冒烟、tsc、构建全部通过。
- 限制/未覆盖：检索为本地 BM25 词法检索（无 embedding/向量/reranking）；Dify 数据集不互通（导入后需重选本地知识库；导出 dataset_ids 需 Dify 重绑、自定义查询模板不保留）；真实 GUI 未验证节点面板拖拽新建、DSL 导入导出界面流程与错误展示（Host 测试覆盖错误/DSL）；Tool 节点、Agent 审批路径仍待做。

### P2.4 发布：注册为 DSH 工具 `workflow_canvas_run`

- Host（子代理 `tool-dev` 实现，lead 审阅）：新建 `src/host/tool.ts`（`registerWorkflowTool`）；`index.ts` 经 `ctx.effect` 注册，tools 服务缺失/不支持/注册抛错时 warn+noop，不阻断插件；`storage.ts` 新增只读 `resolveSavedApp(reference?)`（id 优先→精确 name；省略=active；BOM 容忍；index 缺失/损坏从 workflows 重建内存视图；不写盘、不改 activeId；空库回退虚拟 default；损坏文件报 WORKFLOW_FILE_CORRUPT）。
- 工具：`workflow_canvas_run`，参数 `workflow?`（id 或精确名称；省略=当前激活）、`input?`；调用 `runWorkflow(..., { signal: exec.signal })`；返回 `{workflowId, workflowName, output, steps, ms, usage?}`；`output.render` 生成有界文本（输出 >4000 字截断，结构化 output 保留完整）；`timeoutMs:600000`；成功/失败/取消均 best-effort 写入运行历史（source 记为 `'run'`，preview 不涉及）；参数非法/未知工作流不记录。
- 真实验证：
  - `cordis_inspect` 的 Tool.listTools 确认当前 Agent 可调用工具包含 `workflow_canvas_run`（描述/参数/输出契约符合设计）；
  - 真实 Agent 端到端：两个应用（`default`=`开始→Agent→回答`，任务要求调用工具运行 `wf-toolquick` input `agent-tool-ok`；`wf-toolquick`=`开始→回答` 输出 `答复：{{input}}`，activeId 保持 default）。运行 default → Agent **2344 ms** 完成，最终输出 `答复：agent-tool-ok`；`runs/default.json`：source=stream, output=答复：agent-tool-ok, ms=2346；`runs/wf-toolquick.json`：source=run, input=agent-tool-ok, output=答复：agent-tool-ok, ms=1；activeId 仍为 default；截图 `docs/screenshot-publish-tool.jpg`；验证后恢复默认工作流/index（SHA-256 `B147…CB0FF` 一致）、移除测试应用/runs/临时脚本。
- 测试：新增 `tests/tool-smoke.mjs`（注册形状/注销、active+按 id+按名运行且 active 不变、input 覆盖、空输出渲染、非法参数/未知工作流 reject、取消 RUN_CANCELLED、历史成功/失败/取消 source run、usage、tools 缺失/不支持/register 抛错降级、本地 API 回归）通过；`host`、`run-history`、`monitor`、`stream`、`cancel`、`answer`、`dify-dsl`、`knowledge-node`、`client` 冒烟、tsc、构建全部通过。
- 限制/未覆盖：单工具覆盖所有应用（无按应用启停/鉴权）；工具结果不含完整步骤明细、不支持 preview/stopAt；工具调用历史 source 记为 run（无法与本地 /run 区分）；Agent 工具根/preset 需可见该工具；外部 Web/API 发布未做（受 DSH Web 外层鉴权边界约束）；真实 Agent 工具取消/按名称解析未单独验证（tool-smoke 覆盖）。发布文档见 [PUBLISH.md](./PUBLISH.md)。

## 6. LLM 节点 Dify 对齐（Block A，2026-12-29）

按用户提供的 Dify 文档《大语言模型》逐块复刻，详见 [LLM-NODE.md](./LLM-NODE.md)。

- 数据/共享：LLM 节点新增 `promptMessages`（system/user/assistant 有序消息）、`maxTokens`、`separateReasoning`；旧的 `systemPrompt`/`prompt` 保留兼容，`effectiveLlmPromptMessages` 统一折叠旧字段；归一化校验消息角色、64 条上限、32k 文本、maxTokens 1–1,000,000 取整。Dify DSL 导入/导出改为保留角色/顺序；`completion_params` 映射 temperature/max_tokens/reasoning_effort/reasoning_format，`stop`/top_p/频率/存在惩罚等 warning 忽略；Jinja2 条目跳过并 warning。
- Host：`llm.ts` 构造 DSH durable messages（system/user/assistant，一次性 id；assistant source 用当前选择 provider/model）；支持 `GenerateOptions.maxTokens`、temperature、reasoningEffort；捕获 `reasoning-delta` 与 reasoning block，`<think>` 增量解析器支持跨 chunk 标签；`reasoning_content` 字段始终输出；新增 `node-reasoning` 流式事件（`run-events.ts`）；默认 `pi-ai` 适配器拒绝 `stop`，因此不提供 stop 参数。
- Client：LLM Inspector 改为提示消息列表（角色选择、增删、上移/下移、变量提示）；新增最大输出 Token 输入、推理标签分离开关；运行面板新增「推理过程」区；可用变量增加 `reasoning_content`；LLM 节点副标题显示最后一条 user 消息；新增 i18n 与样式。
- 测试：新增 `tests/llm-node-smoke.mjs`（4 角色消息顺序/模板/durable source、参数透传、空提示错误、原生 reasoning + 跨 chunk `<think>` 分离、关闭标签分离、`reasoning_content` 下游模板、保存归一化）；更新 `dify-dsl-smoke` 与 `package.json` 的 check（共 15 个 smoke）；`tsc`、构建、15 个 smoke + client smoke 全部通过。
- 真实 DSH：临时工作流 `开始(blue) → LLM(4 消息: system/user/assistant/user, temperature=0, maxTokens=64, separateReasoning=true) → 结束` 运行成功，输出 `Blue`（507 ms，`qwen-token-plan-cn/deepseek-v4.1-flash`）；`reasoning_content` 76 字符（原生 reasoning），fields 为 `['reasoning_content']`，usage total 88；截图 `docs/screenshot-llm-node.jpg`。验证后恢复默认工作流/index/runs（default SHA-256 `ECBC91B0…` 一致）。
- 未完成（Block A 时点）：结构化输出（已在下方 Block B 完成）、错误处理重试/回退、上下文/引用、跨节点模型配置（环境变量 LLM）、Jinja2、文件/视觉、记忆（Chatflow）；DSH 未暴露 top_p/频率/存在惩罚、默认 pi-ai 不支持 stop、presets 未实现。

## 7. LLM 节点结构化输出（Block B，2026-12-29）

- 数据/共享：LLM 节点新增 `structuredOutputEnabled` 与 `structuredOutputSchema`（JSON Schema 文本，≤100,000 字符，归一化保留）；`structuredOutputPropertyNames` 辅助函数供变量面板列出顶层字段。Dify DSL 双向映射 `structured_output_enabled`、`structured_output.schema`（对象）；启用缺 Schema / 有 Schema 未启用时 warning 忽略；AI 生成 Schema、模型能力标记不迁移。
- Host：新增 `src/host/structured-output.ts`（Schema 解析/定义校验、提示词指令、容错候选解析、JSON Schema 子集校验、字段展开）。执行时把指令作为 system 插到用户消息前（旧 `systemPrompt` 路径拼接到 system），调用模型后解析并校验；成功将 `text` 替换为规范化 JSON，字段写入 `structured_output` 与顶层 `structured_output.<key>`；错误码 `LLM_STRUCTURED_OUTPUT_SCHEMA_INVALID`(400, 不调用模型)、`LLM_STRUCTURED_OUTPUT_INVALID`(502)、`LLM_STRUCTURED_OUTPUT_MISMATCH`(502, 带 JSON 路径)。
- Client：LLM Inspector 新增「启用结构化输出」；「字段」页可增删顶层字段、编辑名称/类型（string/number/integer/boolean/object/array/enum）/必填/描述/枚举值；「JSON Schema」页直接编辑文本并显示解析错误；启用且为空时自动填入默认 object Schema；变量面板新增 `structured_output` 与 Schema 顶层字段引用。
- 测试：新增 `tests/llm-structured-output-smoke.mjs`；`dify-dsl-smoke` 增加 structured_output 往返；`package.json` check 增至 16 个 smoke；`tsc`、构建、16 个 smoke + client smoke 全部通过。
- 真实 DSH：临时工作流 `开始("I love this product...") → LLM → 结束`，Schema 含 `sentiment (enum)/confidence (0-1)/summary`，`structuredOutputEnabled=true`、`separateReasoning=true`、`maxTokens=300`；运行成功 **777 ms**，`qwen-token-plan-cn/deepseek-v4.1-flash`，最终输出 `{"sentiment":"positive","confidence":0.98,"summary":"User loves the product, praising its speed and reliability."}`；运行历史 fields 含 `reasoning_content`（87 字符）、`structured_output` 与 `structured_output.sentiment/confidence/summary`；usage total 313。真实 GUI：字段页显示 3 个字段，可切 JSON Schema 页；点击「+ 添加字段」新增 `field4` 并标脏，重载丢弃未保存修改。
- 验证后恢复默认工作流/index/runs（default SHA-256 `ECBC91B0…` 一致），移除测试应用/临时脚本/备份。截图 `docs/screenshot-structured-output.jpg`。
- 限制：DSH 无原生 response_format，采用提示词回退（模型可能不遵守 Schema）；可视化字段页仅支持根 object 的顶层字段（嵌套/数组内部用 JSON Schema 页）；AI 生成 Schema（已在 §9 实现）；JSON Schema 仅支持子集关键字（$ref 等未支持）；校验失败不自动重试（留给 Block C）；流式 token 仍是原始文本，节点成功后的最终 text 才规范化为校验后的 JSON。

## 8. LLM 节点错误处理（Block C，2026-12-29）

- 数据/共享：`StudioNodeData` 新增 `retryConfig`（enable/maxRetries/retryIntervalMs，可选 `exponentialBackoff`）、`errorStrategy`（default-value/fail-branch）、`defaultValues[]`；`StudioRunStep` 新增 `retries`/`fallback`。`normalizeWorkflow` 归一化并将重试/间隔/乘数限制在 1–10、100–5000ms、1–10、100–600000ms；default-value 时 LLM/Agent 自动补 `text`、HTTP 自动补 `text/status/headers`。
- Host：新增 `src/host/error-handling.ts` 与 `src/host/node-runner.ts`。节点执行先按 `retryConfig` 重试（408/429/5xx 等可恢复错误；取消与 400 配置错误不重试），每次重试发出 `node-retry`；耗尽后按策略：
  - `default-value`：写入默认输出与 `error_message`/`error_type`，沿正常出口继续；
  - `fail-branch`：输出错误信息，沿异常出口继续；
  - 无策略：抛出最后错误。`errorHandling` 同样适用于 HTTP/Code/Agent；`runSingleNode` 支持重试与 default-value，异常分支因无图上下文不执行。
- 图校验：`errorStrategy=fail-branch` 要求恰好一条 `fail-branch` 出线，仍要求普通出线；未知/错配句柄报 `INVALID_GRAPH`。
- Client：LLM/HTTP/Code/Agent Inspector 增加「异常处理」区（重试开关、1–10 次、100–5000ms、指数退避乘数/最大间隔、策略下拉、默认值编辑器）；启用 fail-branch 时节点底部显示橙色 `error` 出口并可连线；异常边使用橙色虚线；流式 `node-retry` 清空失败尝试的部分输出并显示重试状态；步骤显示重试次数与默认值/异常分支标记；fail-branch 节点标红但运行继续；可用变量面板列出 `error_type`/`error_message`。
- Dify DSL：`retry_config`（`retry_enabled` 或旧 `enabled`、`max_retries`、`retry_interval`、`exponential_backoff`）、`error_strategy`、`default_value`、`fail-branch` 出线双向映射；HTTP 默认值 body/status_code ↔ text/status；类型保留并在导出时转换。Dify 0.10.0 引擎不支持退避块，本插件按文档/DSL 实现并执行；Dify 0.10.0 也没有独立备用模型字段（用异常分支接第二 LLM 节点实现）。
- 测试：新增 `tests/error-handling-smoke.mjs`（重试成功/上限/关闭、node-retry 事件、固定/指数退避、default-value/HTTP/Code、fail-branch 正常与异常路径、缺边校验、单节点回退、保存归一化）；`dify-dsl-smoke` 增加 retry/backoff/error/default/fail-branch 往返；`package.json` check 增至 17 个 smoke。
- 真实 DSH：临时工作流「LLM 异常处理验证（Block C）」—主 LLM（default-value，text=REAL-FALLBACK）→备用 LLM（fail-branch）→正常结束；异常出口→异常处理→异常结束。两 LLM 均用不存在的 provider 且重试 1 次/间隔 100ms。真实运行成功 223ms：两节点各重试 1 次后分别回退/转异常分支，`error_type=NO_ADAPTER`；输出 `default=REAL-FALLBACK; error=NO_ADAPTER; message=LLM 调用失败：no adapter registered for provider "invalid-provider-blockc"`；GUI 验证默认值编辑器、重试开关与数值、异常策略、橙色 error 出口/异常边、画布状态与步骤标记；截图 `docs/screenshot-error-handling.jpg`、`docs/screenshot-error-handling-steps.jpg`、`docs/screenshot-fail-branch.jpg`。
- 验证后恢复默认工作流/index/runs（default SHA-256 `ECBC91B0…` 一致，runs=1，仅 default 应用），清理备份/临时脚本/研究下载物。
- 限制：独立备用模型字段未实现（见上）；不保存逐次重试日志；`error_type` 为插件错误码；默认值内部按字符串传递；`array[file]` 仅文本保留；仅运行节点不执行异常分支；错误处理未覆盖 Tool 节点（未实现）。

## 9. LLM 节点 AI 生成结构化输出 Schema（Block B 补充，2026-12-29）

- 数据/UI：LLM 结构化输出编辑器新增第三个页签「AI 生成」：自然语言需求输入 + 生成按钮/状态/错误；成功后自动切换 JSON Schema 页并标脏；请求携带当前节点 provider/model/推理强度/温度/maxTokens（未指定使用 DSH 默认）；生成仅替换当前节点 Schema，不自动保存。
- Host：新增 `src/host/schema-generation.ts` 与 `POST /workflow-canvas/generate-schema`（`args: { description, provider?, model?, reasoningEffort?, temperature?, maxTokens? }` → `{ schema, provider, model }`）。通过 `callModel` → `ctx.llm.stream()` 生成；系统提示要求 draft-07 子集 JSON Schema、根 object、`additionalProperties:false`、禁用 `$ref`/`$defs`/`$schema` 等；用户描述被标注为数据规格而非指令。空/超长描述 400 `LLM_SCHEMA_GENERATION_INVALID_REQUEST`，不调用模型；解析/校验失败 502 `LLM_SCHEMA_GENERATION_FAILED`。
- 规范化：容错 JSON 解析（围栏/散文）；根必须 `type=object` 且有 `properties`；拒绝 `$ref`；`required` 缺失补 `[]` 并过滤不在 properties 中的字段；`additionalProperties` 强制 false；最终走 `parseStructuredOutputSchema` 保证与运行期同一子集。
- 测试：扩展 `tests/llm-structured-output-smoke.mjs`（提示词/参数透传、围栏解析、规范化、$ref 拒绝、坏输出 502、空描述 400 且不调用模型）；仍为 17 个 smoke；全量通过。
- 真实 DSH：默认工作流 LLM 节点（`qwen-token-plan-cn/deepseek-v4.1-flash`）临时启用结构化输出并切「AI 生成」，描述为「从产品评论中提取：sentiment（positive/negative/neutral）、confidence（0 到 1 的数字）、summary（简短中文摘要）」。真实模型返回完整 Schema：三字段带中文描述，sentiment 枚举、confidence 0–1 边界、summary 长度限制，required 三项，additionalProperties false；界面自动切到 JSON Schema，字段页显示 3 个字段。未保存，重新加载恢复默认；default SHA-256 `ECBC91B0…` 一致、runs=1。截图 `docs/screenshot-ai-schema.jpg`、`docs/screenshot-ai-schema-result.jpg`、`docs/screenshot-ai-schema-fields.jpg`。
- 限制：质量依赖模型需复核；不支持 `$ref`；仅根 object 顶层字段可视化；生成不保存历史、覆盖当前 Schema 无独立确认；输出仍受 Dify/运行时 Schema 子集限制。

## 10. LLM 模型变量 / 环境变量 LLM 类型（Block E，2026-12-29）

- 数据/共享：`StudioWorkflow.workflow.environmentVariables` 保存 LLM 类型环境变量（id/name/valueType:llm/value:{provider,model,mode:'chat',completionParams?}）；LLM 节点新增 `modelSelector:['env',name]`。`normalizeWorkflow` 归一化变量名/唯一性/provider/model/mode/参数范围（temperature 0–2、maxTokens 1–1e6、reasoningEffort ≤100），仅接受 LLM 类型。
- Host：`NodeExecutionInput` 传入 `environmentVariables`；LLM 执行时按 `modelSelector` 查找变量，使用其 provider/model；变量带 completionParams 时整体覆盖节点参数，否则节点参数回退；缺失变量 `LLM_ENV_MODEL_NOT_FOUND`(400)、错误 mode `LLM_ENV_MODEL_MODE_INVALID`(400)，均不调用模型；仍只走 `ctx.llm.stream()`。
- Client：工具栏「模型变量」面板（列表/新建/改名同步引用节点/删除切回节点模型/模型下拉/温度/maxTokens/推理强度/说明）；LLM Inspector 新增「使用工作流环境变量模型（共享）」、变量选择、生效模型提示、参数覆盖提示与禁用节点参数输入；变量与节点变动进入画布 undo/redo 和保存；已有「管理模型变量」入口。
- Dify DSL：`workflow.environment_variables`（LLM 类型）与 `model_selector` 双向映射；`value.name` ↔ 内部 `model`；completion_params 字段映射；非 LLM 类型/未知参数 warning 跳过；导出总带 `environment_variables`；dify-dsl-smoke 增加往返断言。
- 测试：新增 `tests/environment-variables-smoke.mjs`（共享 provider/model、变量参数覆盖节点参数、无参数时节点参数回退、缺失变量 400 不调用模型、未知参数忽略、保存/加载）；`package.json` check 增至 18 个 smoke；全量 18 smoke + client smoke + tsc + 构建通过。
- 真实 DSH：默认工作流临时创建 `SHARED_MODEL`（qwen-token-plan-cn/deepseek-v4.1-flash），LLM 勾选变量模式并绑定；真实运行成功 904ms，步骤显示 `qwen-token-plan-cn/deepseek-v4.1-flash`，输出「Dify 与 DSH 之间不存在公开确认的直接技术或产品关系，二者通常只是名称缩写相近，容易混淆。」，usage 28 in / 28 out / 56 total；界面验证变量面板、改名、绑定、生效模型与运行结果。未保存，重新加载丢弃改动并恢复默认；default SHA-256 `ECBC91B0…` 一致、runs=1。截图 `docs/screenshot-model-variables.jpg`、`docs/screenshot-model-variable-run.jpg`。
- 限制：仅 LLM 类型环境变量；string/number/secret、`{{#env.NAME#}}` 引用、Agent 变量模式未实现；completion 仅支持 temperature/maxTokens/reasoningEffort；Dify provider/model 名称与 DSH 目录不一致时需重选；变量面板与节点绑定已真实验证，参数覆盖与缺失变量由自动化测试覆盖。

## 11. LLM Jinja2 提示模板（Block F 部分，2026-12-30）

- 数据/校验：`LlmPromptMessage` 新增 `editionType:'text'|'jinja2'`、`jinja2Text`；LLM 节点新增 `jinja2Variables:[{name,value}]`。`normalizeWorkflow` 保留消息 Jinja2 字段；映射最多 32 条、名称合法且唯一、值 ≤4000 字符；非法/重复名称保存返回 400 `INVALID_WORKFLOW`。`effectiveLlmPromptMessages` 保留 Jinja2 字段。
- Host：新增 `src/host/jinja2.ts`，用 Nunjucks（autoescape=false、throwOnUndefined=true）渲染；`buildJinja2Values` 用现有模板解析映射值，JSON 数组/对象自动解析，其它保持字符串；仅映射变量可见；自定义 `tojson`/`fromjson`/`items`；语法/未定义错误 `LLM_JINJA2_RENDER_ERROR`(400)，不调用模型。LLM 执行时普通消息与 Jinja2 消息按顺序混用，仍只走 `ctx.llm.stream()`。
- Client：LLM Inspector 每条消息新增 Jinja2 切换；Jinja2 文本单独编辑并保留 `text` 回退；存在 Jinja2 消息时显示「Jinja2 输入变量」区，可添加（默认 `var={{input}}`）、改名、删除；变量名自动规范化且唯一，改名同步替换 Jinja 标签中的同名标识符；节点副标题显示 `Jinja2 · 模板`；提示明确仅映射变量可见；编辑参与 undo/redo 与保存。
- Dify DSL：`prompt_template` 的 `edition_type`/`jinja2_text` 与 `promptConfig.jinja2_variables` 双向映射；导入时非法/重复/缺失 selector 映射 warning 跳过；导出时非单引用映射 warning 忽略；源码不做引用转换；`dify-dsl-smoke` 增加往返断言。
- 测试：新增 `tests/jinja2-smoke.mjs`（循环/条件/过滤器、JSON 数组与对象、普通/Jinja2 混用、严格未定义/隐式 input/语法错误、保存/加载、非法变量名不覆盖已保存内容）；`package.json` check 增至 19 个 smoke；全量 19 smoke + client smoke + tsc + 构建通过。构建时 `nunjucks` 与 `yaml` 一起保持 external；补充 `NOTICE`、`third_party/Nunjucks-LICENSE.txt`、`third_party/README.md`（BSD-2-Clause）。
- 真实 DSH：默认工作流 user 消息切到 Jinja2，映射 `q={{input}}`（由默认 `var` 重命名，界面确认模板同步），模板使用 `{% if q %}` 与 `{{ q }}`；真实运行成功 803 ms，输出以 `JINJA2-OK` 开头并回答关系问题；未保存重载恢复默认（default SHA-256 `ECBC91B0…` 一致、`runs=1`）。截图 `docs/screenshot-jinja2.jpg`、`docs/screenshot-jinja2-run.jpg`。
- 限制：Nunjucks 非 Python Jinja2，过滤器/测试/扩展不保证完全一致，`include`/`extends` 不可用；布尔/数字标量映射仍为字符串，仅 JSON 容器自动解析；仅支持单个模板引用；文件/视觉、Context/记忆当时未实现（Context 见 §12，视觉见 §13）；重命名范围比 Dify 更宽但仅限 Jinja 标签内。

## 12. LLM 上下文与引用来源（Block D，2026-12-30）

- 数据/校验：LLM 节点新增 `context:{enabled, variable?}`；`variable` 为单个 Studio 模板引用。保存归一化保留对象，`variable` 去除首尾空白并截断至 4000 字符；知识检索节点新增 Dify 兼容 `result` 别名字段（值等于格式化检索文本）。
- Host：LLM 执行读取 `context`，解析上下文变量；普通提示消息与旧 `systemPrompt`/`prompt` 中的 `{{#context#}}` 按字面注入；不递归解析上下文文本；缺失引用沿用 `VARIABLE_NOT_FOUND`(400)；未启用/空变量替换为空串。上下文变量引用节点字段时，使用该节点 `sources` 生成 LLM `citations` 字段（启用时始终输出，可为空）；仍只走 `ctx.llm.stream()`。
- Client：LLM Inspector 新增「上下文」区（启用复选框、变量输入、插入 `{{#context#}}` 按钮、空变量/未引用/未启用告警）；变量辅助面板列出 `{{#context#}}`、知识检索 `result` 与 LLM `citations`；运行结果最终输出下方汇总「引用来源」，步骤详情单独显示并排除重复 fields；运行历史回放同步显示。
- Dify DSL：`context:{enabled, variable_selector}` 双向映射；导入 `['knowledge','result']` → `{{#knowledge.result#}}`；导出知识检索 `text` 上下文归一为 `result`；启用但提示缺少占位符/无变量/选择器无法映射时 warning；`{{#context#}}` 原样往返。
- 测试：新增 `tests/context-citations-smoke.mjs`（知识检索上下文与 citations、普通上游值、字面模板不递归、禁用上下文、旧字段路径、缺失引用、保存/加载）；`dify-dsl-smoke` 增加 context 与知识检索 result 往返；`knowledge-node-smoke` 增加 `result` 别名断言；`package.json` check 增至 20 个 smoke；全量 20 smoke + client smoke + tsc + 构建通过。
- 真实 DSH：默认工作流启用上下文 `{{input}}` 并用按钮插入占位符，运行成功（LLM 992 ms）；另在真实 DSH 中临时创建知识库「上下文引用测试」并导入 Dify DSL 工作流「上下文引用验证」，重绑知识检索节点后运行成功 598 ms（LLM 594 ms），输出「资料的主题是：上下文变量如何将知识检索结果注入提示词并保留来源归属。」，LLM 步骤 `fields.citations=上下文说明#1`，运行面板显示「引用来源 上下文说明#1」；恢复备份后 default SHA-256 `ECBC91B0…` 一致、`runs=1`，临时知识库已清理。截图 `docs/screenshot-context.jpg`、`docs/screenshot-context-citations.jpg`。
- 限制：上下文槽位仅文本，未实现文件/图片/对象数组上下文；`citations` 为步骤字段而非 Dify `retriever_resources` 事件；仅显式节点字段引用自动关联来源；一个 LLM 节点一个上下文变量；Jinja2 消息不自动替换占位符；知识检索 dataset_ids 仍需重绑；视觉当时未实现（见 §13）；文件变量/上传、记忆未实现。

## 13. LLM 视觉与本地图片输入（Block F 部分，2026-12-30）

- 数据/校验：LLM 节点新增 `vision:{enabled,imagePaths?,detail?}`；归一化去重、最多 8 个路径、路径 ≤2000 字符；`detail` 仅保留用于 Dify DSL。`vision.enabled=false` 时保留路径但不读取。
- Host：新增 `resolveVisionImages()` 读取本地图片，按扩展名判断 PNG/JPEG/WebP/GIF，调用 `ctx.get('attachments').saveImage({data,mediaType,name})` 生成 DSH 附件引用；`attachImagesToMessages()` 把 `{type:'image',attachment}` 追加到最后一条 user 消息（无 user 消息时追加仅图片 user 消息）；仍只走 `ctx.llm.stream()`。错误码 `LLM_VISION_UNAVAILABLE`(503)、`LLM_VISION_FILE_NOT_FOUND`(400)、`LLM_VISION_UNSUPPORTED_TYPE`(400)、`LLM_VISION_ATTACHMENT_FAILED`(400)。
- Client：LLM Inspector 新增「视觉（图片输入）」区（开关、本地图片路径多行输入、detail 高/低、空路径告警）；说明 Dify 文件变量不迁移、文本模型由 DSH 降级为占位文本。
- Dify DSL：导入保留 `vision.enabled`/`detail` 并 warning 文件变量选择器不迁移；导出启用状态、`variable_selector:['sys','files']`、detail 并 warning 需在 Dify 侧重选文件变量；未启用导出 `{enabled:false}`；dify-dsl-smoke 增加断言。
- 测试：新增 `tests/vision-smoke.mjs`（多图附加到最后 user、其他消息纯文本、无 user 追加、旧字段、禁用、附件缺失、文件缺失/不支持格式、保存/加载）；`package.json` check 增至 21 个 smoke；全量 21 smoke + client smoke + tsc + 构建通过。
- 真实 DSH：生成 900×360 测试图（`VISION-42` 与蓝色圆形），默认工作流视觉启用并填 `F:\分区1\vision-test.png`，用户消息要求只输出图片中字母数字；默认模型 `qwen-token-plan-cn/deepseek-v4.1-flash` 运行成功 852 ms（LLM 849 ms），输出 `VISION-42`；恢复备份后 default SHA-256 `ECBC91B0…` 一致、`runs=1`，测试图片/备份已清理。截图 `docs/screenshot-vision.jpg`、`docs/screenshot-vision-run.jpg`。
- 限制：DSH 适配为本地图片路径，未实现 Dify 启动文件变量/运行前上传/文件选择器；仅图片，不支持通用文件/文档内容块；路径静态配置；`detail` 不影响运行时；文本模型收到占位文本；模型 `inputModalities` 未展示。
