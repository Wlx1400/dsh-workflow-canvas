# 流式运行（NDJSON）— `/workflow-canvas/run-stream`

本文档记录 dsh-workflow-canvas Host 侧流式运行的事件契约、端点行为、兼容性承诺与已知限制。
事件类型定义位于 `src/shared/run-events.ts`（Host 与 Client 共享的唯一契约来源）。

## 端点

`POST /workflow-canvas/run-stream`

- 请求体与 `/workflow-canvas/run` 完全相同：`{ args: { workflow?, id?, input? } }`。
  - `args.workflow` 提供时先经 `normalizeWorkflow` 校验；否则按 `args.id` 从存储加载应用。
- 成功响应头：
  - `Content-Type: application/x-ndjson; charset=utf-8`
  - `Cache-Control: no-store`
- 响应体为 NDJSON：每行一个 JSON 事件对象，以 `\n` 结尾，每个事件产生后立即写入（`res.write`），不做聚合缓冲。
- 前置校验（方法、跨站、请求体 JSON、工作流归一化、应用加载）在发送流头**之前**完成，失败时仍按现有 JSON 错误信封返回（非 2xx 状态码），不会发出任何 NDJSON 事件。
- 若运行环境提供的响应对象没有 `write` 方法，返回 JSON 错误 `{ ok: false, error: { message, code: 'STREAM_UNAVAILABLE' } }`（500）。

## 事件契约

成功运行的事件顺序（`Start -> LLM -> End` 为例）：

```
run-start
node-start(index=1, start)   node-end
node-start(index=2, llm)     (node-token | node-reasoning)*   node-end
node-start(index=3, end)     node-end
run-end
```

| 事件 | 字段 | 发出时机 |
| --- | --- | --- |
| `run-start` | `at` | `runWorkflow` 开始执行时（图校验之前）发出的第一个事件 |
| `node-start` | `at`, `nodeId`, `nodeType`, `title`, `index` | 在实际执行某节点**之前**发出；`index` 为沿活跃路径的执行顺序，从 1 开始 |
| `node-token` | `at`, `nodeId`, `delta` | 仅 LLM 节点：每个 `text-delta` 增量同步发出一次；`delta` 为该次增量的文本。无重试时，所有 `node-token.delta` 按顺序拼接等于该节点最终输出文本；有重试时，失败尝试的 token 仍会先发出，客户端收到 `node-retry` 后应丢弃该节点已累积的文本/推理 |
| `node-reasoning` | `at`, `nodeId`, `delta` | 仅 LLM 节点且存在推理内容时发出：DSH 原生 `reasoning-delta` 始终触发；开启 `<think>` 标签分离后，标签内文本也走此事件。所有 `node-reasoning.delta` 拼接并去除首尾空白后等于 `step.fields.reasoning_content`。`text` 中不再包含已分离的 `<think>` 内容 |
| `node-retry` | `at`, `nodeId`, `attempt`, `maxRetries`, `delayMs`, `error:{message,code}` | 节点一次尝试失败且按 `retry_config` 将重试时发出；`attempt` 从 1 开始（首次重试为 1），`delayMs` 为本次重试前等待的毫秒数；同一节点仍只有一次 `node-start` 与一次最终 `node-end`，不会为每次尝试重复 `node-start` |
| `node-end` | `at`, `nodeId`, `step` | 节点完成、`StudioRunStep` 构造并发出；`step` 与最终 `run-end.result.steps` 中对应元素内容一致 |
| `run-paused` | `at`, `pause` | 运行到人工介入节点并成功持久化暂停时发出；`pause` 为 `StudioHumanInputPrompt`。该事件后本次流正常结束，**不会发 `run-end`**；后续通过 `/workflow-canvas/human-resume-stream` 续跑 |
| `run-end` | `at`, `result` | 成功到达结束节点后发出；`result` 与 `/workflow-canvas/run` 返回的 `StudioRunResult` 一致 |
| `run-error` | `at`, `error: { message, code }` | 流已开始后发生任何运行期错误（图校验、节点失败、LLM 超时等）时，由 HTTP 端点发出**恰好一次**，随后结束流；不会再有 `run-end` |

要点：

- 节点执行抛错时**没有**对应的 `node-end`；错误消息保留引擎原有包装（如「节点「标题」失败：…」），`code` 为稳定机器码（`FAKE_ERROR`、`INVALID_GRAPH`、`LLM_TIMEOUT` 等，与 `/run` 一致）。
- 错误处理（Block C）：重试只发 `node-retry`，不产生额外 `node-start`/`node-end`；重试成功后的 `node-end.step` 含 `retries`，输出只包含最后成功尝试的结果。重试耗尽并启用 `default-value` 或 `fail-branch` 时，节点正常发出 `node-end`（`step.fallback` 标明策略，`step.fields` 含 `error_message`/`error_type`），流继续；`fail-branch` 还会使节点在画布上标为异常（红色 `!`），但运行继续沿异常出口。没有任何策略时，重试耗尽后以 `run-error` 结束且无该节点的 `node-end`。取消会中断重试等待并以 `RUN_CANCELLED` 结束。
- 引擎（`runWorkflow`）本身仍然抛出原有 `StudioError`，不吞错；`run-error` 事件仅由 HTTP 层在流已开始的前提下转换产生。
- 事件中的 `at` 为 Host 侧毫秒时间戳（`Date.now()`）。
- 人工介入（2026-12-30 追加）：流到人工介入节点时发出 `node-start` 后直接发 `run-paused`（没有该节点的 `node-end`），流结束且不写历史。`human-resume-stream` 从检查点再次发出 `run-start`，然后是该人工节点的 `node-start`/`node-end` 和后续节点事件，最终以 `run-end` 结束；如果后续又遇到人工介入节点，则再次以 `run-paused` 结束。

## 兼容性

- `POST /workflow-canvas/run` 行为完全不变：无事件、返回 `{ ok: true, value: StudioRunResult }` JSON。
- `runWorkflow(ctx, config, workflow, requestedInput?, onEvent?)`：新增的 `onEvent` 为可选参数，旧签名调用（4 参）不受影响；不传 `onEvent` 时引擎行为与之前完全一致。
- `ModelCallRequest.onTextDelta` 为可选回调；回调内部异常被 try/catch 忽略，绝不中断模型调用。
- `ModelCallRequest.onReasoningDelta` 为可选回调；不提供时仍会累积 `reasoning_content`，只是不发实时 `node-reasoning` 事件。未产生推理的模型不会发出 `node-reasoning`，旧事件序列保持不变。
- `NodeExecutionInput.emit` 为可选事件通道，仅在流式运行时由引擎注入。
- 跨站防护、请求体大小限制、错误码等安全与错误语义与 `/run` 相同。

## Client 集成（lead，2026-12-29）

- `src/client/index.tsx`：新增 `callStudioStream(endpoint, args, onEvent, timeoutMs)`，用 `fetch` + `ReadableStream` + `TextDecoder` 按 `\n` 分帧解析 NDJSON；非 2xx/非 `ndjson` 响应按现有 JSON 错误信封解析；收到 `run-error` 转为 `StudioApiError(message, code)`。
- `handleRun` 改为调用 `/run-stream`；维护 `liveRun = { startedAt, nodes[{nodeId,nodeType,title,index,status}], tokens }`：`node-start` 追加执行中节点，`node-token` 按 nodeId 累加，`node-end` 标记完成，`run-end` 设置最终结果并退出实时态；`run-error`/断流/超时清空实时态并显示错误。
- LLM 节点推理（2026-12-29 追加）：`liveRun` 增加 `reasoning: Record<nodeId, string>`；`node-reasoning` 按 nodeId 累加，运行面板在「实时输出」上方显示「推理过程」区。完成后的 `reasoning_content` 在步骤 `fields` 中展示（空值不显示），并可通过 `{{#nodes.<id>.reasoning_content#}}` 供下游使用。
- 结构化输出（2026-12-29 追加）：事件类型不变；`node-token` 仍推送模型的原始生成文本（可能含代码围栏），LLM 节点校验成功后 `node-end`/`run-end` 的 `step.output` 与 `fields.structured_output` 为规范化 JSON；若 JSON 解析或 Schema 校验失败，会在已推送部分 token 后以 `run-error` 结束（`LLM_STRUCTURED_OUTPUT_INVALID` / `MISMATCH`），无 `node-end`。
- 错误处理（2026-12-29 追加）：`LiveRunState` 增加 `retries`（每节点最近一次尝试的 `attempt`/`maxRetries`/`message`）；收到 `node-retry` 时清空该节点 `tokens`/`reasoning` 并显示「重试中 n/N」；`node-end` 的 `step.fallback==='fail-branch'` 时节点标记错误、`default-value` 时保留回退文本；`run-end` 只把仍在运行的节点改为完成，保留异常分支节点的错误标记。
- 运行面板新增实时分支：显示「正在运行…」、`实时输出 · <当前节点>`、流式文本 + 光标、「等待模型输出…」占位，以及节点进度列表（执行中/完成）；完成后无缝切换到现有最终输出 + 步骤明细。
- 完整运行只在 `run-end` 时进入完成态；`run-paused` 进入待处理人工输入态并保留实时节点。若流既没有 `run-end` 也没有 `run-paused` 就结束，客户端报 `STREAM_INCOMPLETE`。
- 未实现 `/run` 降级：Client 与服务端同版本发布；若旧 Host 不支持 `/run-stream`，会显示错误而非回退。
- 画布运行态标记（2026-12-29 追加）：`StudioNodeView` 通过 `RunMarksContext` 订阅节点状态——`node-start` 时蓝色描边 + 旋转指示，`node-end`/`run-end` 时绿色描边 + ✓，失败时运行中节点红色描边 + `!`；错误处理中 `fail-branch` 节点在 `node-end` 时即标红并保留到运行结束；未执行节点不标记；新运行、切换工作流、查看历史或清空结果时重置。
- 取消运行（2026-12-29 追加）：流式运行中可点「停止 / 停止运行」；客户端 abort 连接，Host 通过 `res.on('close')` 触发 `AbortSignal` 中止当前节点并以 `RUN_CANCELLED` 记录历史；详见 [CANCEL.md](./CANCEL.md)。
- 人工介入（2026-12-30 追加）：`run-paused` 设置待处理表单与等待节点标记；提交动作时调用 `human-resume-stream`，`run-start` 不清空已有运行态，恢复节点重新发 `node-start` 后继续；`run-end` 清除表单并展示最终步骤。详见 [HUMAN-INPUT.md](./HUMAN-INPUT.md)。

## 限制（当前版本）

- **取消边界**：流式运行支持停止/断开取消（见 [CANCEL.md](./CANCEL.md)）；取消经由节点边界与透传的 AbortSignal 生效，节点自身的超时仍独立生效。
- **仅 LLM 节点产生 `node-token`**：Agent、HTTP、Code、模板、分支等节点不发出文本增量；它们的进度只体现为 `node-start` / `node-end`。
- 引擎沿单一活跃路径执行（if-else 只走 true/false 之一），事件顺序即该路径的执行顺序。
- 除人工介入的暂停检查点外，无通用断点续传 / 事件重放：流断开后普通运行需重新发起；人工介入见 [HUMAN-INPUT.md](./HUMAN-INPUT.md)。
- `run-error` 之后流立即结束；不存在「部分成功」的 `run-end`。

## 验证状态

- ✅ `tsc -p tsconfig.json --noEmit` 通过。
- ✅ `tests/host-smoke.mjs` 通过（`/run` 及全部既有用例未破坏）。
- ✅ `tests/stream-smoke.mjs` 通过（fake LLM，覆盖：正常事件顺序与 token 拼接、`node-end.step` 与 `result.steps` 一致、流中 `run-error`、无效图 `run-error`、前置 JSON 错误、`STREAM_UNAVAILABLE`、`/run` 兼容）。
- ✅ 真实 DSH 0.4.0-rc.1 GUI 验证（2026-12-29 00:54，临时工作流 `开始 → LLM → 结束`，prompt 约 1500 字文章，DSH 默认模型 `qwen-token-plan-cn/deepseek-v4.1-flash`）：
  - 点击运行后约 1.8–2.1 s：按钮变为「运行中…」，运行面板显示「正在运行…」「实时输出 · LLM」「等待模型输出…」，节点列表显示「开始 完成 / LLM 执行中…」；
  - 运行中界面显示实时面板已渲染部分输出文本，同时按钮仍为「运行中…」，证明不是等待最终 JSON 后一次性渲染；
  - 完成后状态「运行完成」，显示「最终输出」与完整步骤；LLM 步骤耗时 **25915 ms**（模型 `qwen-token-plan-cn/deepseek-v4.1-flash`），最终文本与实时预览开头一致；
  - 验证后已恢复默认工作流（`workflows/default.json` 1468 字节，SHA-256 `B147…CB0FF` 与备份一致）。
- ⏳ 未在真实 GUI 验证：流中错误（run-error）展示、流中断/超时、Agent/HTTP/Code 节点在实时列表中的表现（fake 测试覆盖前两者的事件路径；实际节点事件由同一 `node-start/node-end` 路径驱动）。真实流式期间节点列表在输出较长时位于滚动区下方（当时只看到实时文本），短输出时可同时看到节点进度。

测试命令（仓库根目录）：

```
node node_modules\typescript\bin\tsc -p tsconfig.json --noEmit
node scripts\build.mjs
node tests\host-smoke.mjs
node tests\stream-smoke.mjs
```
