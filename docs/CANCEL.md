# 运行取消（Host 侧）协议说明

本文档记录 `dsh-workflow-canvas` 的运行取消机制：谁触发取消、signal 如何透传到各节点、错误码约定、历史记录行为与已知限制。Client 侧「停止」按钮与 AbortController 见下文「Client 集成」。

## 触发范围：仅 `/run-stream`

- **`POST /workflow-canvas/run-stream`** 支持客户端断开取消。handler 在写流头之前创建一个 `AbortController`，并通过 `res.on('close', ...)` 监听连接关闭：若响应尚未由 handler 正常结束（本地 `responseFinished` 标志在 `res.end()` 之前置位），则 `controller.abort()`，该 signal 与 `stopAtNodeId` 一起经 `options` 传给 `runWorkflow`。正常完成路径会在 `res.end()` 前置位标志并尽量用 `res.off?.('close', ...)` 移除监听，因此 Node 在正常结束后同样会触发的 `close` 事件不会误取消。
- **`POST /workflow-canvas/run` 保持原样，不接 signal、不可取消**（请求-响应模型，客户端断开时结果无人消费；如需取消请使用 `/run-stream`）。
- 其余端点（bootstrap/save/run-history/…）与取消无关。

## Engine（`src/host/engine.ts`）

`runWorkflow(ctx, config, workflow, requestedInput?, onEvent?, options?: { stopAtNodeId?: string; signal?: AbortSignal })`：

- **进入时已 aborted**：立即抛 `StudioError('运行已取消', 'RUN_CANCELLED', 499)`，不执行任何节点、不产生 node 事件（也不发 run-start）。
- **节点边界检查**：每个节点执行前、`executeNode` 返回后、进入下一节点前各检查一次 signal；aborted → 抛 `RUN_CANCELLED`。同步节点/模板类节点在自身内部不检查 signal，取消只在节点边界生效。
- **错误归一化**：`executeNode` 抛错时，若 `signal.aborted` 则抛 `RUN_CANCELLED`，**不会**包装成「节点「…」失败：…」；否则保持原有包装与错误码。
- **透传**：signal 作为 `NodeExecutionInput.signal`（可选字段）传给每个节点执行器。
- **取消时不发 `run-end`**；是否向流写入 `run-error` 由 HTTP 层决定（见下）。
- **预览与取消并存**：`stopAtNodeId` 语义与错误码不变；取消优先（signal aborted → `RUN_CANCELLED`，早于 stoppedAt/preview 错误路径）。

## 各节点的 signal 透传（`src/host/nodes.ts`）

`NodeExecutionInput` 新增可选 `signal?: AbortSignal`；执行器按条件透传：

| 节点 | 透传目标 | 内部取消码 | 说明 |
| --- | --- | --- | --- |
| LLM | `callModel` 的 `ModelCallRequest.signal` | `LLM_CANCELLED`(499) | 与内部 timeout AbortController 合并：外部 abort 立即 abort 传给 `llm.stream` 的 signal；外部取消与超时区分（超时仍 `LLM_TIMEOUT` 504）；listener 在 finally 清理 |
| Agent | `executeAgentNode` 的 `signal` | `AGENT_CANCELLED`(500) | `agent-node.ts` 已支持外部 signal，走官方 Agent cancel 语义；本插件未改动该文件 |
| HTTP | `executeHttp` 的 `HttpNodeOptions.signal` | `HTTP_CANCELLED`(499) | 与 timeout controller 合并，外部取消立即 abort fetch；超时仍 `HTTP_TIMEOUT` 504；body 读取阶段取消同样抛 `HTTP_CANCELLED`；listener 清理 |
| Code | `executeCode` 的 `CodeNodeOptions.signal` | `CODE_CANCELLED`(499) | 合并进已用于 `sandbox.confine` / subprocess 的 controller，外部取消即终止子进程；超时仍 `CODE_TIMEOUT` 504；listener 清理 |
| Start/End/template/if-else/variable-assigner | —（同步节点） | — | 不接收 signal，取消在节点边界生效 |

各节点内部取消码（`LLM_CANCELLED` / `AGENT_CANCELLED` / `HTTP_CANCELLED` / `CODE_CANCELLED`）到达 engine 后一律归一化为 **`RUN_CANCELLED`(499)**。

## HTTP 层（`src/host/http.ts`）

- `/run-stream` 取消时 `runWorkflow` 抛 `RUN_CANCELLED`；内层 catch 对非 preview 运行记录历史（`errorInfoOf` 取 `error.code` → `RUN_CANCELLED`），随后 outer catch 在流已开始时尝试写 `run-error` 事件（code `RUN_CANCELLED`）并 `res.end()`；连接已断时写入失败被 try/catch 吞掉，不会崩溃。
- `StudioResponse` 接口扩展了可选的 `on?/off?/writableEnded?`（真实 Node ServerResponse 具备；无 `on` 的 fake/降级对象安全跳过）。

## 历史记录

- **取消的流式运行按 `status:'error'`、`error.code='RUN_CANCELLED'`、`source:'stream'` 记录**（普通运行）。
- **preview 运行（带 `stopAtNodeId`）无论成功、失败还是取消都不记录历史**，保持既有语义。
- 记录本身仍是 best-effort：存储失败不影响运行结果。

## Client 集成（lead，2026-12-29）

- `callStudioStream(endpoint, args, onEvent, timeoutMs, externalSignal?)` 新增外部 `AbortSignal`：与内部超时 controller 合并；外部 abort 时抛 `StudioApiError('运行已取消','RUN_CANCELLED')`，超时仍为 `TIMEOUT`（两者区分）。
- `executeRun` 每次运行创建 `AbortController`（`runAbortRef`）并传入流；正常/失败/取消结束都会清理引用；组件卸载时 abort 当前运行。
- 停止入口：
  - 工具栏主按钮在运行中变为红色「停止」（取代禁用的运行按钮）；
  - 运行面板标题右侧在运行中显示「停止运行」；
  - 两者都调用 `handleCancelRun()` → `AbortController.abort()`，浏览器中断 `/run-stream` 连接，Host 侧 `res.on('close')` 触发取消。
- 取消后的界面：错误 banner「运行已取消」；运行面板清空实时态；画布上运行中的节点标记为红色 `!`（已完成节点保持绿色 ✓）；工具栏恢复「运行」；`refreshHistory` 延迟 800 ms 再拉取（等待 Host 记录 `RUN_CANCELLED`），历史列表出现该失败记录。
- 附带修复：`refreshHistory`/初始加载在历史为空时会关闭历史视图（`setHistoryOpen(false)`），避免外部删除历史后卡在空「运行历史」页且无返回按钮。

## 已知限制

1. `/run`（非流式）不可取消。
2. 同步节点（start/end/template/if-else/variable-assigner）与模板解析不在节点内部检查 signal；取消只在节点边界（执行前/返回后）生效，单个同步节点一旦开始必然跑完。
3. 取消不会回滚已发出的内容：取消前已写入流的 `node-token`/节点输出不会撤回，历史记录中该运行仅表现为 error。
4. 客户端断开后通常收不到 `run-error` 事件（连接已断，写入失败被忽略）；取消状态以历史记录（`RUN_CANCELLED`）与客户端本地状态为准。
5. Agent 节点取消走 DSH 官方 Agent cancel 语义（`agent-node.ts` 既有实现），取消时回合以 `aborted` 收敛；其内部码为 `AGENT_CANCELLED`(500)，engine 归一化为 `RUN_CANCELLED`(499)。
6. 真实 GUI 已验证 LLM 流式中途取消；Agent/HTTP/Code 的取消透传由代码与既有 fake 测试覆盖（Agent `signal`、HTTP/Code 取消分支），未在真实 GUI 逐一触发。

## 真实验证（2026-12-29，lead）

- 环境：DSH 0.4.0-rc.1，临时工作流 `开始 → LLM → 结束`，prompt 约 1500 字，默认模型 `qwen-token-plan-cn/deepseek-v4.1-flash`。
- 点击「运行」后约 15.3 s，点击运行面板「停止运行」：
  - 界面：工具栏恢复「运行」；错误 banner「运行已取消」；「开始」绿色 ✓；「LLM」红色描边 + `!`；「结束」无标记；运行面板显示「历史 (1)」；
  - Host 历史：`runs/default.json` 仅 1 条记录：`status='error'`, `source='stream'`, `ms=15346`, `error.code='RUN_CANCELLED'`, `error.message='运行已取消'`, 无 `result`——说明运行确实在 Host 侧被中止（未走到结束节点/未生成完整结果），不是仅客户端停止渲染；
  - 截图：`docs/screenshot-cancel.jpg`；验证后恢复默认工作流（SHA-256 `B147…CB0FF` 一致）并移除测试历史文件/目录。
- 未在真实 GUI 验证：Agent/HTTP/Code 节点运行中的停止、预览运行取消、`/run`（不支持取消）。`tests/cancel-smoke.mjs` 覆盖预取消、流式中途断开（token 仅产出 2/10、无 run-end、历史 RUN_CANCELLED、signal 透传）、正常流不受影响、`/run` 兼容与 preview 取消不写历史。
