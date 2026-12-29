# 运行监控（P2 · Host 聚合 API）

`POST /workflow-canvas/monitor` 把各应用的运行历史聚合成一份只读统计快照，供 Client 监控面板展示。数据来源是既有的按应用运行历史（`<dataDir>/runs/<appId>.json`，每应用最多保留 20 条、新→旧）与应用索引（`index.json`）；`/monitor` 本身**不写入、不迁移、不隔离任何数据文件**，损坏或缺失的历史按空处理，不会导致接口失败。

## API

```
POST /workflow-canvas/monitor
body: { args: { limit? } }
→ { ok: true, value: MonitorStats }
```

- `args.limit`（可选）：`recent` 列表条数上限。非数字/非法值回退默认 20，并 clamp 到 1–50。
- 沿用现有 POST / 本机同源信任 / 错误处理约定；返回契约类型见 `src/shared/monitor.ts`。

## MonitorStats 结构

- `generatedAt`：快照生成时间（ISO）。
- `totals`：全体应用的汇总（`MonitorTotals`）。
- `apps`：每个应用一行（`MonitorAppStats`）。
- `recent`：跨应用合并的最近运行（`MonitorRecentRun`），新→旧。
- `retention.perAppLimit`：现有保留常量 `MAX_RUN_HISTORY`（20）。

## 指标口径

| 指标 | 定义 |
| --- | --- |
| `runs` | 该应用保留的历史记录数（≤20/应用）。 |
| `success` | `status === 'success'` 的记录数。 |
| `error` | `status === 'error'` 的记录数。**cancelled 包含在 error 内**，不重复计数（`success + error === runs`，`cancelled ≤ error`）。 |
| `cancelled` | `status === 'error'` 且 `error.code === 'RUN_CANCELLED'` 的记录数。 |
| `successRate` | `runs > 0 ? success / runs : null`（0..1 小数；无运行时为 `null`）。 |
| `totalMs` / `avgMs` | `sum(ms)`；`avgMs = runs > 0 ? totalMs / runs : null`。 |
| `inputTokens` / `outputTokens` / `totalTokens` | 从每条记录 `result.usage` 取；缺省按 0；`totalTokens` 缺省时用 `input + output` 补齐；无 `usage` 的记录贡献 0。 |
| `lastRunAt` | 该应用最近一条记录的 `startedAt`；无运行为 `null`。 |
| `totals.*` | `apps` = 应用总数；`appsWithRuns` = `runs > 0` 的应用数；其余为各应用求和；总 `runs === 0` 时 `successRate` / `avgMs` 为 `null`。 |

## 应用列表与排序

- `apps` 包含 `index.json` 中的**所有**应用（无运行也出现：`runs=0`，`successRate` / `avgMs` / `lastRunAt` 为 `null`），以及任何有 runs 文件但不在 index 的 appId（`appName` 取最近记录的 `appName`，兜底 appId）。
- index 为空（虚拟 default、无文件）时，`apps` 额外包含 `default`（`appName` 从 defaultWorkflow 兜底），与 `loadApp` 的虚拟默认行为一致；不触发任何迁移。
- 排序（确定性）：`runs` 降序 → `appName` 升序 → `appId` 升序。

## recent 排序与 preview

- 所有应用记录合并，按 `startedAt` 降序（相同则按 `id` 升序兜底），最多 `limit` 条（默认 20，clamp 1–50）。
- 每条 `preview`：成功取 `result.output`，失败取 `error.message`；连续空白归一为单个空格并 trim；超过 140 字符截断并追加 `…`。
- `cancelled` 标志与 `errorCode` 同上口径；`errorCode` 仅在 error 记录时给出。

## Client 集成（lead，2026-12-29）

- 工具栏新增「监控」按钮（加载/保存/运行期间禁用）；点击打开覆盖在 Studio 面板上的模态框（`role="dialog"`），遮罩点击、右上角「关闭」或 `Esc` 可关闭；「刷新」重新调用 `POST /monitor`（`limit: 20`）。
- 弹窗内容：
  - 4 张统计卡：总运行次数（成功/失败/已取消）、成功率（有运行的工作流数 / 工作流总数）、平均耗时（总耗时）、Token 总量（输入/输出）；耗时 <1s 显示 `ms`，否则显示 `s`（保留 1–2 位小数）；空值显示 `—`。
  - 「按工作流 (N)」：工作流名、运行数、成功率、平均耗时、Token、最近运行时间；行 title 显示 appId；无运行应用显示 `0` 与 `—`。
  - 「最近运行 (N)」：状态（成功/失败/已取消）、应用名、开始时间 · 耗时、输出/错误预览（单行省略，title 完整）。
- 数据全部来自 Host `/monitor`；面板不发任何写请求。打开时若失败显示错误 banner（保留上次快照）；无数据时显示空态。
- 响应式：卡片使用 `auto-fit minmax(150px,1fr)`，窄容器（≤760px）压缩表格列宽。

## 已知限制

- 仅统计**保留历史**（每应用最近 20 条）：更早的运行已被清理，不计入任何指标。
- 无时间序列/趋势数据，无跨时间持久聚合；快照即全部能力。
- 无鉴权，沿用本机同源（loopback）信任边界。
- 应用名口径：`apps` 行使用 `index.json` 的当前应用名；`recent` 行使用历史记录里的 `appName`（运行当时的名称），因此改名后两者可能不同。
- 真实 GUI 未验证：空数据弹窗、监控请求失败/刷新中状态、窄窗口下表格换行；均复用既有加载/错误/空态样式（Host 空数据形状由 `monitor-smoke` 覆盖）。

## 真实验证（2026-12-29，lead）

- 环境：DSH 0.4.0-rc.1；为验证面板，准备了 4 条真实运行历史（均属 default 应用）：
  1. 默认工作流 `开始 → LLM → 结束` 成功：LLM 3022 ms，usage 输入 53 / 输出 411 / 合计 464；
  2. 临时 `开始 → 回答` 成功 ×2：约 1–2 ms，「答复：ok」；
  3. 临时 `开始 → 回答`（无效变量引用）失败 ×1：约 2 ms，`VARIABLE_NOT_FOUND`。
- 点击工具栏「监控」后，弹窗（截图 `docs/screenshot-monitor.jpg`）显示：
  - 总运行次数 **4**（成功 3 · 失败 1 · 已取消 0）；成功率 **75.0%**；平均耗时 **757 ms**（总耗时 3.03 s）；Token 总量 **464**（输入 53 · 输出 411）；
  - 按工作流 (1)：`新工作流` — 运行 4、成功率 75.0%、平均耗时 757 ms、Token 464、最近运行 02:03:10；
  - 最近运行 (4) 新→旧：成功 `新工作流`（02:03:10 · 3.02 s · 输出…）、失败 `监控验证-失败`（02:02:48 · 2 ms · `节点「回答」失败：…{{#nodes.missing.text#}}`）、成功 `监控验证-回答` ×2（02:02:28 / 02:01:50 · 1–2 ms · `答复：ok`）；
  - `Esc` 关闭弹窗恢复 Studio 界面。
- 验证后恢复默认工作流与 index（SHA-256 `B147…CB0FF` 一致），移除测试历史文件/目录；在界面点击历史按钮刷新，空历史视图自动关闭（无残留「历史 (N)」按钮）。
- 未在真实 GUI 验证：多应用监控行、空数据弹窗、错误/刷新中状态、窄窗口（Host 多应用/空数据/limit/排序由 `tests/monitor-smoke.mjs` 覆盖）。
