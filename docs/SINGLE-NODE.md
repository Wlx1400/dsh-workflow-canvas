# 仅运行节点（Single-Node Run）

「仅运行节点」允许调试者**只执行工作流中的某一个节点**，用于快速验证某个节点
（LLM、回答、模板、代码、HTTP 等）自身的配置与输出，而无需运行整张图。
对应实现：`src/host/single-node.ts`（`runSingleNode`）与 `src/host/http.ts`
中的 `args.onlyNodeId` 支持。客户端入口（节点弹窗/按钮）由 Client 侧提供。

## 语义

- **只执行目标节点**：在 `workflow.workflow.graph.nodes` 中按 id 查找目标节点
  并执行一次。**不校验图结构**（不调用 `buildIndex`），**不执行任何上游或
  下游节点**。
- **执行上下文为空**：`variables = {}`、`outputs = {}`。因此目标节点若引用
  上游节点输出（`{{#nodes.<id>.text#}}`）或工作流变量（`{{#vars.<name>#}}`），
  会自然失败（`VARIABLE_NOT_FOUND`）——这是预期行为，提示该节点依赖上游。
- **输入**：请求提供 `args.input` 时直接使用；否则使用 Start 节点的默认输入
  `data.input`；没有 Start 节点时为空串 `''`。
- **不做图校验**：工作流仍会经过 `normalizeWorkflow`（结构/字段规范化），但
  连线完整性、可达性、终端节点等图级校验全部跳过。

## HTTP 接口

仅 **`POST /workflow-canvas/run-stream`** 支持 `args.onlyNodeId`（非空字符串）：

```json
{ "args": { "workflow": {...}, "onlyNodeId": "llm_1", "input": "可选输入" } }
```

- `onlyNodeId` 无效（非字符串/空串）→ **400 `INVALID_REQUEST`**（在流头发出
  之前，返回普通 JSON 错误）。
- `onlyNodeId` 与 `stopAtNodeId` **互斥**，同时提供 → **400 `INVALID_REQUEST`**。
- 目标节点 id 不存在 → 流内 `run-error`，code **`NODE_NOT_FOUND`**（status 404
  语义；因流已开始，以带内事件报告，前置为 `run-start`）。
- **`/run` 不支持 `onlyNodeId`**：提供即 **400 `INVALID_REQUEST`**（不静默
  忽略），提示改用 `/run-stream`。

## 与「运行到此节点」（stopAtNodeId）的区别

| | `onlyNodeId`（仅运行节点） | `stopAtNodeId`（运行到此节点） |
|---|---|---|
| 执行范围 | 只有目标节点一个节点 | 从 Start 沿真实路径执行到目标节点为止 |
| 上游节点 | **不执行**，`outputs`/`variables` 为空 | 按图正常执行，上游输出可见 |
| 图校验 | 不做 | 做（`buildIndex`） |
| 结果 steps | 恒为 1 步 | Start 到目标的多步 |
| 未知目标 | `NODE_NOT_FOUND`（404） | `PREVIEW_TARGET_NOT_FOUND`（400） |

## 事件顺序

与 engine 的单节点运行一致：

```
run-start
node-start { nodeId, nodeType, title, index: 1 }
node-token *          （LLM 节点经 NodeExecutionInput.emit 透传）
node-end { nodeId, step }
run-end { result }
```

- `node-end.step` 与 `result.steps[0]` 是同一内容；`run-end.result` 与返回值
  一致。
- `result = { output, steps: [step], variables: {}, ...(usage?) }`；step 构造
  （含 `branch`/`fields`/`provider`/`model`）与时间/usage 口径与 engine 相同。

## 错误

| 情况 | 报告方式 | code / status |
|---|---|---|
| `onlyNodeId` 非字符串/空串 | 流头前 JSON 400 | `INVALID_REQUEST` / 400 |
| `onlyNodeId` + `stopAtNodeId` | 流头前 JSON 400 | `INVALID_REQUEST` / 400 |
| `/run` 携带 `onlyNodeId` | JSON 400 | `INVALID_REQUEST` / 400 |
| 目标节点不存在 | 流内 `run-error`（前置 `run-start`） | `NODE_NOT_FOUND` / 404 |
| 节点执行失败 | 流内 `run-error` | `节点「title」失败：<message>`，保留节点错误 code/status |
| 取消 | 流内 `run-error`（无 `run-end`） | `RUN_CANCELLED` / 499 |

## 运行历史

单节点运行**不写入运行历史**（与 preview 相同）：成功、失败、取消、目标不存在
均不记录。普通 `/run`、`/run-stream`、`stopAtNodeId` 预览的历史行为不变
（预览本来就不记录；普通运行照常记录）。

## Client 集成（lead，2026-12-29）

- Inspector 头部在「▶ 运行到此节点」旁新增「▶ 仅运行节点」按钮（`title` 说明不执行上游/下游、手动输入、不写历史）。
- 点击后打开小型模态框「仅运行节点 · 节点名」：说明只执行当前节点；输入 textarea 预填当前 Start 节点的默认输入（无 Start 则为空），可自由修改；提示上游输出/变量为空、引用可能报错；「运行」/「取消」，遮罩与 `Esc` 可关闭。
- 点击运行后复用现有流式运行管线：`executeRun({nodeId,title,kind:'single'}, inputOverride)` 向 `/run-stream` 发送 `onlyNodeId` 与 `input`；实时面板显示该节点进度/LLM token；运行中节点状态标记、可停止（AbortSignal）；结束后只显示该节点一步；不刷新历史。
- 结果面板标签为「仅运行节点 · 节点名」，提示「仅执行当前节点（未执行上游/下游，不记录运行历史）」；状态 `正在单独运行节点「…」` → `已单独运行节点「…」`；切换/重载/查看历史/清空结果会清除该标记。

## 取消与断连

沿用 `/run-stream` 现有的 close→abort 逻辑：客户端断开连接时通过
`AbortSignal` 取消。预取消（signal 已 abort）直接抛 `RUN_CANCELLED` 且不发任何
事件；执行中取消归一化为 `RUN_CANCELLED`（不把节点错误包装成「节点失败」），
且**不发送 `run-end`**。

## 限制

- 不支持手动注入工作流变量或上游上下文（`variables`/`outputs` 恒为空）。
- 不支持图依赖：目标节点引用上游/变量会报错，这是有意的提示而非缺陷。
- 不用于验证整图正确性（不跑图校验、不跑上下游）。
- 仅 `/run-stream` 提供；`/run` 明确拒绝。

## 验证

- `node tests/single-node-smoke.mjs`：事件顺序、输入覆盖、各节点类型、错误码、
  取消、历史跳过与回归。
- 既有回归：`node-debug-smoke.mjs`、`stream-smoke.mjs`、`cancel-smoke.mjs`、
  `run-history-smoke.mjs`、`host-smoke.mjs`、`tool-smoke.mjs`、`answer-smoke.mjs`。
- ✅ 真实 GUI 验证（2026-12-29，lead，DSH 0.4.0-rc.1，默认工作流 `开始 → LLM → 结束`）：
  - 选中 LLM：Inspector 显示「▶ 运行到此节点」「▶ 仅运行节点」；点击「仅运行节点」弹出模态框（标题「仅运行节点 · LLM」），输入框预填 Start 默认输入；
  - 将输入改为「请只回答：SINGLE-NODE-OK。不要解释。」→ 点击弹窗「运行」：约 0.7 s 后状态「已单独运行节点「LLM」」，输出标签「仅运行节点 · LLM」+ 提示「仅执行当前节点（未执行上游/下游，不记录运行历史）」，最终输出 **`SINGLE-NODE-OK`**；
  - 步骤仅「LLM」1 步（688 ms，模型 `qwen-token-plan-cn/deepseek-v4.1-flash`；tokens 56 in / 47 out）；画布只有 LLM 绿色 ✓，开始/结束无标记；运行面板无「历史」按钮；
  - 验证后检查 `runs/` 目录不存在（无历史写入）、默认工作流 SHA-256 `B147…CB0FF` 未变；截图 `docs/screenshot-single-node.jpg`。
- 未在真实 GUI 验证：在弹窗中取消/停止、错误节点（引用上游变量）的错误展示、Start/Answer/知识检索等其它节点的单跑（`single-node-smoke` 覆盖事件/输入覆盖/节点类型/错误/取消/历史跳过）；弹窗预填的默认输入改写生效已验证。
