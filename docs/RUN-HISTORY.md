# 运行历史（Run History）

dsh-workflow-canvas 的 Host 侧为每个工作流维护一份**最近运行历史**，供 Client 历史面板展示。本文档描述存储、API、记录时机与容错行为。

## 数据位置与格式

- 每个工作流一个文件：`<dataDir>/runs/<appId>.json`（`dataDir` 即配置里的 `workflow-canvas` 目录，默认 `$DSH_HOME/workflow-canvas`）。
- 文件格式：

```json
{
  "version": 1,
  "runs": [ StudioRunRecord, ... ]
}
```

- `StudioRunRecord` 类型定义见 `src/shared/run-history.ts`：`id / appId / appName / input / status / source / startedAt / finishedAt / ms / result? / error?`。
- `id` 形如 `run-<startedAt 的 36 进制>-<6 位随机>`；`startedAt/finishedAt` 为 ISO 时间戳；`ms = finishedAt - startedAt`。
- 写入为**原子写**（临时文件 + rename，复用 `writeAtomic`），与 workflow/index 文件同一套机制。
- 历史文件**不参与** app index 重建（`rebuildFromFiles` 只扫描 `workflows/`）。

## 上限、截断与保留策略

| 项目 | 值 |
| --- | --- |
| 每应用保留条数 | 最新 **20** 条（新记录插最前，超出截掉最旧） |
| `input` 截断 | 4000 字符 |
| `result.output`、每个 step 的 `input/output`、`fields` 值 | 32000 字符 |
| `result.variables` 值 | 4000 字符 |
| `error.message` 截断 | 2000 字符 |

- 超长字段截断后追加 `"\n…（已截断）"`；`error.message` 追加 `"…（已截断）"`（无换行）。
- `usage/branch/provider/model/ms/nodeId` 等字段原样保留，不截断、不改写。
- 排序：文件内始终**新→旧**；列表接口按此顺序返回。

## API：`POST /workflow-canvas/run-history`

请求体：`{ "args": { "id?": string, "limit?": number, "clear?": true } }`

- `id` 缺省时使用当前 active app（解析失败回退 `'default'`）；显式 `id` 非法（不匹配 `^[A-Za-z0-9_-]{1,80}$`）返回 `400 INVALID_APP_ID`。
- `limit` 默认 **20**，clamp 到 **1–50**；非数字/非有限值按 20 处理。
- `clear: true`：清空该应用历史，返回 `{ ok: true, value: { appId, runs: [], total: 0, limit } }`。
- 其余情况返回：

```json
{
  "ok": true,
  "value": {
    "appId": "default",
    "runs": [ StudioRunRecord ],
    "total": 20,
    "limit": 20
  }
}
```

`runs` 新→旧、最多 `limit` 条；`total` 为文件内实际存储条数（最多 20，截断前语义上即全部保留数）。

## 记录时机

- `POST /run`：`runWorkflow` 成功 → 记录 `status:'success', source:'run'` + 完整 `result`；抛错 → 记录 `status:'error', source:'run'` + `error:{message, code}`，随后**原错误照旧**走外层错误响应（502/400 等，语义不变）。
- `POST /run-stream`：同上，`source:'stream'`；失败时记录后仍由外层 catch 发送 `run-error` NDJSON 事件，**事件流行为不变**。
- **人工介入暂停不写历史**：`/run` 返回 `result.paused` 或 `/run-stream` 发出 `run-paused` 时，本次调用不记录运行；暂停状态持久化在 `pauses/`。提交后由 `human-resume`/`human-resume-stream` 在到达终端或失败时写一条记录，`source` 和 `startedAt` 沿用暂停前的值，因此 `ms` 包含人工等待时间。提交校验失败（动作/字段错误）和过期响应不写历史；暂停被成功认领后的运行失败会写 `status:'error'`。放弃等待不写历史。
- **定时触发历史**：Host 调度器通过 `runWorkflow` 从 `trigger-schedule` 根节点执行后，以 `source:'schedule'` 记录成功/失败（输入为空）；计划状态另存于 `schedules/state.json`。若计划运行停在人工介入节点，则按上一条不写历史，计划状态标记为 `paused`；恢复后仍以 `source:'schedule'` 写入。手动点击「运行」从触发器根节点执行时按 `/run` 或 `/run-stream` 记为 `run`/`stream`。
- **集成触发历史**：`/integration-event` 通过 `executeIntegrationEvent` 从 `trigger-integration` 根节点执行后，以 `source:'integration'` 记录成功/失败；输入为事件字段 JSON（事件负载与静态参数合并后的字段）。Schema/事件名/节点校验失败发生在执行前，不写历史；运行失败会记录 `status:'error'`。若运行停在人工介入节点则返回暂停且不写历史，暂停记录的 `source` 为 `integration`，恢复后仍以 `source:'integration'` 写入。手动点击「运行」从集成触发器根节点执行时按 `/run` 或 `/run-stream` 记为 `run`/`stream`。
- **Webhook 触发历史**：`/workflow-canvas/webhook/<appId>/<nodeId>` 校验通过并进入执行后，Webhook 运行以 `source:'webhook'` 记录成功/失败；输入为输出字段 JSON。方法/Content-Type/Header/查询/请求体校验失败发生在执行前，不写历史；异步模式下运行失败发生在 HTTP 响应之后，仍记录 `status:'error'`。若运行停在人工介入节点则不写历史，暂停记录的 `source` 为 `webhook`，恢复后仍以 `source:'webhook'` 写入。手动点击「运行」从 Webhook 触发器根节点执行时按 `/run` 或 `/run-stream` 记为 `run`/`stream`。
- `appId` 解析：`args.id` 存在则用之（不校验格式，非法时记录静默失败）；否则用已加载/active app 的 id。`appName` 取已解析 workflow 的 `app.name`。
- `input` 记录引擎实际使用的输入：请求未提供 `input` 时取 start 节点默认输入。
- `startedAt` 在 `runWorkflow` 调用前取值，`finishedAt` 在完成/失败时取值。
- **前置错误不记录**：非法 JSON、跨站拒绝、`normalizeWorkflow` 失败、`id` 不存在（404）等发生在解析 workload/app 之前，不产生历史记录。
- 记录失败（磁盘错误、非法 id 等）**静默忽略**，绝不影响运行结果、错误响应或流事件。

## 删除应用时的清理

`deleteApp` / `POST /delete` 在删除 workflow 文件的同时**尽力删除** `runs/<id>.json`（ENOENT 及其他错误忽略），避免孤儿历史。删除后对该 id 查询历史返回空列表。

## 错误与损坏容忍

- 读取时文件不存在（ENOENT）→ 返回 `[]`。
- JSON 损坏或结构非法 → 返回 `[]`，并尽力把坏文件重命名为 `runs/<appId>.invalid-<时间戳>.json` 隔离；历史 API 不会因此失败。
- 读取时会过滤明显非法的记录（缺 id、status/source 非法、时间戳非字符串等）。`source` 可为 `run`/`stream`/`schedule`/`webhook`/`integration`。

## Client 集成（lead，2026-12-29）

- `src/client/index.tsx`：`currentId` 变化或初次 `hydrated` 时调用 `run-history` 载入当前应用记录；每次运行结束（成功或失败）在 `finally` 中刷新；打开历史列表时再刷新一次，避免与刚结束的失败记录产生时序竞争。
- 运行面板标题列在存在历史时显示「历史 (N)」；点击切换为「运行历史」列表（新→旧），每项显示状态（成功/失败）、开始时间、耗时、`流式` 标记与输出/错误预览（140 字符截断 + hover 完整预览）。
- 点击历史项：成功记录把 `result` 加载回现有运行面板（显示「历史记录 · 时间」、最终输出与步骤明细）；失败记录加载错误信息（含 code）并显示错误 banner；不会改动当前画布/工作流内容。
- 「清空历史」使用原生确认框；清空后列表收起并返回空闲状态。`busy`（加载/保存/运行）期间禁用历史切换；clear 期间禁用清空按钮。
- 历史 API 失败时静默保留旧列表/空列表，不影响画布与运行。

## 限制（当前不做）

- 无单条记录删除接口（只能 `clear: true` 整体清空）。
- 无跨工作流历史查询（每应用独立文件）。
- 已删除应用之外的旧历史不会自动清理/过期；只有删除应用时才删其历史文件。
- 历史为 best-effort：极端情况下（如记录时磁盘故障）可能缺失个别记录。
- 历史记录读取/存储不完全按 `args.id` 校验（见「记录时机」），非法 id 时静默不记录；历史文件名仍受 `isValidAppId` 约束。

## 验证状态

- 单元/集成：`tests/run-history-smoke.mjs`（fake ctx，覆盖空历史、run/stream 成功与失败记录、排序、limit、20 条上限、clear、多应用隔离、删除清理、截断、损坏文件容忍）已通过；`host-smoke` / `stream-smoke` / `dify-dsl-smoke` / `agent-node-smoke` 回归通过。
- ✅ 真实 GUI 验证（2026-12-29，DSH 0.4.0-rc.1，默认工作流 `开始 → LLM → 结束`）：
  - 首次运行（流式，默认模型，LLM 2119 ms）：运行完成后运行面板出现「历史 (1)」；打开列表显示 1 条「成功 01:06:19 2119 ms · 流式 `DSH（Dify Self-Hosted）是 Dify 的自托管部署形态…`」；
  - 点击该条：列表收起，标题显示「历史记录 · 01:06:19」，最终输出与步骤明细完整回放；
  - 临时把 LLM prompt 改为 `{{#nodes.missing.text#}}` 后重载并运行：错误 banner 显示「节点「LLM」失败：引用的节点尚未执行或不存在：…（VARIABLE_NOT_FOUND）」，「历史 (2)」；列表中新在前为「失败 01:07:10 1 ms · 流式 节点「LLM」失败…」，旧成功记录在后；点击失败项可回放该错误；
  - 「清空历史」→ 原生确认「确定清空当前工作流的全部运行历史？此操作不可撤销。」→ 确认后历史按钮消失、回到「点击「运行」执行工作流。」；`runs/default.json` 中 `runs` 为空（随后删除测试用空文件/目录）；
  - 验证后恢复默认工作流（1468 字节，SHA-256 `B147…CB0FF` 与备份一致）。
- 真实 GUI 未验证：多工作流切换后的历史隔离（Host 冒烟覆盖）、20 条上限后的滚动体验、清空对话框「取消」路径（原生 confirm 的确定路径已验证）。
