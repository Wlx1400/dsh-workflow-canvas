# 「运行到此节点」预览 / 调试运行（Node Debug Run）

Host 侧支持从「开始」节点沿真实活跃路径执行，并在指定的目标节点完成后立即停止，
用于在 Studio 画布上调试/预览某一段工作流。Client 侧的触发按钮与结果展示见下文「Client 集成」。

## 端点参数

`POST /workflow-canvas/run` 与 `POST /workflow-canvas/run-stream` 的请求体新增可选字段：

```json
{ "args": { "workflow": { ... }, "id": "...", "input": "...", "stopAtNodeId": "llm_1" } }
```

- `args.stopAtNodeId`：可选，**非空字符串**，值为目标节点的 `id`。
- 未提供（`undefined`/`null`）或提供空串以外的合法值时行为如上；**提供但类型非法
  或非空串以外（如空串、数字）→ `400 INVALID_REQUEST`**，且在校验通过前不会发出
  流式响应头、不会执行任何节点。
- 不提供 `stopAtNodeId` 时即为普通完整运行，行为与旧版完全一致（`runWorkflow`
  的旧 4/5 参调用不受影响，第 6 参 `options` 可选）。

## 停止语义

- 预览运行**从开始节点出发**，沿真实活跃路径执行（if-else 按真实条件选分支，
  上游变量/输出按真实计算），**不是只执行单个节点**。
- 目标节点完成（构造 step、累计 usage、发出 `node-end`）后：
  - 构造结果 `{ output, steps, variables, usage?, stoppedAt: <目标节点 id> }`，
    发出 `run-end`（携带该结果）并立即返回；**目标之后的节点不再执行**。
  - `StudioRunResult.stoppedAt` 仅在预览/提前停止时存在；普通运行不带该字段。
- 目标是 `start` 节点也允许：执行完 start 即返回（steps 长度 1）。
- 目标是 `end` 节点本身：命中提前停止，返回带 `stoppedAt` 的结果（而非普通完成）。
- `steps` 与 `node-end` 事件只包含实际执行到的节点。

## 错误码

| code | HTTP | 场景 |
| --- | --- | --- |
| `INVALID_REQUEST` | 400 | `stopAtNodeId` 提供但类型非法/空串（执行/发流头之前校验）。 |
| `PREVIEW_TARGET_NOT_FOUND` | 400 | 目标 id 不在节点表中（图校验之后检查）。 |
| `PREVIEW_TARGET_NOT_REACHED` | 400 | 设置了目标但直到 End 节点都没执行到它（例如目标位于 if-else 未选中的分支）。此时**不发 `run-end`**。 |

图校验本身与普通运行一致（`INVALID_GRAPH` 等不变）；`run-start` 事件仍在图校验
之前发出，无效图行为不变。

## 事件顺序（/run-stream）

成功预览：

```
run-start → (node-start → node-token* → node-end)* → run-end(result.stoppedAt = 目标 id)
```

错误预览（错误发生在 `runWorkflow` 内，流已开始）：

```
run-start → ... 已执行节点事件 ... → run-error { message, code }
```

- `PREVIEW_TARGET_NOT_FOUND`：`run-start` 之后立即 `run-error`（无节点事件）。
- `PREVIEW_TARGET_NOT_REACHED`：真实路径（含 End 节点）的 `node-end` 发出后，
  以 `run-error` 收尾，无 `run-end`。
- `INVALID_REQUEST`（非法 `stopAtNodeId`）发生在发流头之前：走普通 JSON 错误信封
  （非 2xx），不产生 NDJSON 流。

`/run` 的上述错误一律走既有 JSON 错误信封 `{ ok: false, error: { message, code } }`。

## 预览不记录运行历史

只要 `args.stopAtNodeId` 存在，`/run` 与 `/run-stream` 的成功与失败记录
（`recordRun`）全部跳过——预览运行不会进入 run-history。普通运行（无
`stopAtNodeId`）的历史记录行为完全不变。

## Client 集成（lead，2026-12-29）

- Inspector 头部（节点类型 pill 右侧）新增「▶ 运行到此节点」按钮；`title` 提示「从开始沿当前有效路径执行到本节点；不执行后续节点，也不写入运行历史」；加载/保存/运行期间禁用。
- 点击后 `executeRun({ nodeId, title })` 复用现有流式运行路径（`/run-stream`），多传 `stopAtNodeId`：实时面板照常显示节点进度/LLM token；不调用历史刷新。
- 运行状态：`正在运行到节点「<title>」` → `已运行到节点「<title>」`；运行面板输出标签改为 `运行到此节点 · <title>`，并显示提示「仅执行到该节点（未执行后续节点，不记录运行历史）」；步骤列表只包含实际执行到的节点。
- 预览失败（`PREVIEW_TARGET_*` 等）沿用现有错误 banner，实时态清空；`stopAtNodeId` 非法参数在前置阶段以 JSON 错误返回，同样进入错误 banner。
- 切换工作流/重新加载、查看历史记录、开始新运行或清空结果时清除预览标记。

## 与「单节点独立执行」的区别

当前实现是「**从开始运行到目标节点**」，而非孤立地只运行目标节点：

- 目标节点的上游输入、变量、分支选择都按真实路径计算，结果与完整运行一致；
- 代价是目标之前的节点会真实执行（包括 LLM/HTTP/代码等节点的开销）；
- 不执行目标之后的任何节点；不写运行历史。

## 限制

- 不执行后续节点；
- 不写运行历史（成功/失败均不记录）；
- 目标位于未选中的 if-else 分支时报 `PREVIEW_TARGET_NOT_REACHED`；
- 目标 id 不存在时报 `PREVIEW_TARGET_NOT_FOUND`。

## 验证状态

- `tests/node-debug-smoke.mjs`：覆盖停止语义、事件顺序、两类错误码、非法参数、
  历史跳过与普通运行记录、旧签名兼容（全部通过）。
- ✅ 真实 GUI 验证（2026-12-29，DSH 0.4.0-rc.1，默认工作流 `开始 → LLM → 结束`）：
  - 选中 LLM 节点，Inspector 头部出现「▶ 运行到此节点」按钮；
  - 点击运行（流式）：约 6.6 s 后状态「已运行到节点「LLM」」，输出标签「运行到此节点 · LLM」，提示「仅执行到该节点（未执行后续节点，不记录运行历史）」；步骤仅「开始」「LLM」（无「结束」）；LLM 步骤 6646 ms；此时运行面板**没有**「历史」按钮；
  - 随后点击工具栏「运行」完整运行（LLM 10775 ms）：状态「运行完成」，步骤含「开始 / LLM / 结束」，「历史 (1)」出现；
  - 检查 `runs/default.json`：仅 1 条成功记录（来源 stream），证明预览运行未写入历史；随后恢复默认工作流并移除测试历史文件/目录（SHA-256 `B147…CB0FF` 一致）；截图：`docs/screenshot-node-debug.jpg`。
- 真实 GUI 未单独验证：未知目标、未选中分支目标（`PREVIEW_TARGET_*`）与非法 `stopAtNodeId` 的界面展示（fake 测试覆盖 Host 路径；Client 错误 banner 已在上一轮流式错误路径验证）。多节点预览（模板/条件分支）未逐一手工验证。
