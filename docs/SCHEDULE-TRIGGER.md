# 定时触发器（Schedule Trigger）

## 1. 定位

定时触发器是**根节点**：它替代普通的「开始」节点，按 Cron 或可视化计划由后台调度器自动运行工作流。工作流保存后，插件 Host 的调度器会扫描已保存工作流、维护计划并触发运行。

- 触发器和「开始」节点**不能共存**；同一工作流最多一个定时触发器。
- 计划运行使用空输入（不取 `start.input`）；触发字段可供下游引用：
  - `{{#nodes.<触发ID>.trigger_type#}}` = `schedule`
  - `{{#nodes.<触发ID>.trigger_source#}}` = `schedule`（定时）或 `manual`（手动运行）
  - `{{#nodes.<触发ID>.scheduled_at#}}` = 本次计划时间（UTC ISO；手动运行时为 `""`）
  - `{{#nodes.<触发ID>.triggered_at#}}` = 实际触发时间（UTC ISO）
- 触发节点没有主文本输出（`text` 为空）；下游可引用上述字段，或使用固定文本。
- 这里只描述定时触发器；集成触发器见 [INTEGRATION-TRIGGER.md](./INTEGRATION-TRIGGER.md)，Webhook 触发器见 [WEBHOOK-TRIGGER.md](./WEBHOOK-TRIGGER.md)；编辑器和服务端只接受一个定时触发器。

## 2. 界面与配置

- 节点面板顶部新增「触发器」分组，含 **定时触发器**（画布标签 `SCHED`）。新增后节点无入线句柄、一个出线；它不能放入迭代/循环体。
- 新建节点默认：可视化模式、每天 `12:00 AM`、`on_minute=0`、星期 `["sun"]`、每月日期 `[1]`、时区 `UTC`、启用。
- Inspector：
  - **启用定时触发器**：取消勾选并保存后保留配置但不再自动运行；重新启用并保存后从下一次计划开始。
  - **计划模式**：可视化 / Cron 表达式。
  - 可视化：频率（每小时/每天/每周/每月）；每小时填 `on_minute`（0–59）；其余频率填 12 小时制时间（如 `12:00 AM`、`2:30 PM`）；每周勾选星期；每月勾选 1–31 和/或 `last`。
  - Cron：5 字段表达式（分 时 日 月 周）或 `@hourly`、`@daily`、`@midnight`、`@weekly`、`@monthly`、`@yearly`、`@annually`。
  - **时区**：IANA 名称（默认 `UTC`，例如 `Asia/Shanghai`）。浏览器与 Host 使用 `Intl.DateTimeFormat` 的时区数据，计划以 UTC 保存。
  - **下次运行**：按当前编辑器配置即时估算 3 个未来时间；无效配置显示错误。
- 保存会立即同步计划（`syncApp`）；之后每 5 秒轮询一次。保存/复制/删除应用会同步更新/删除计划。
- 运行面板「运行」可从定时触发器根节点手动运行（`trigger_source=manual`，不推进计划，也不写入 `scheduled_at`），用于测试下游节点。手动运行写入历史时按 `/run-stream` 规则记为 `stream`/`run`。

## 3. 计划语义

- 计划状态保存在 `<dataDir>/schedules/state.json`：
  - 每个 `appId + nodeId` 保存 `enabled`、有效的 5 字段 `cronExpression`、`timezone`、`nextRunAt`、`lastRunAt`、`lastStatus`（`idle`/`running`/`success`/`error`/`paused`）、`lastError`、`lastRunId`。
  - 指纹由“有效 Cron + 时区”组成；修改计划语义会重算下次运行，标题/应用名变化只更新状态，保留下次运行。
- 每个 tick 顺序：
  1. 只读扫描 `workflows/*.json`，同步当前工作流中的定时触发器；节点删除或应用删除会移除计划。
  2. 找出 `enabled && nextRunAt <= now` 且未在运行的计划。
  3. **先推进/持久化**：把计划的下次运行时间推进到未来，`lastRunAt` 设为领取时间，`lastStatus='running'`，再异步执行；同一计划不会并发重入，崩溃/重启不会重放同一轮次。
  4. 执行成功后写入一条 `source:'schedule'` 的运行历史；失败写入 `source:'schedule'` 的错误历史；两者都更新计划状态。
  5. 若触发的工作流停在人工介入节点：保存暂停记录（`source:'schedule'`），计划状态为 `paused`，不写历史；用户通过常规 `human-resume*` 提交后，历史记录使用 `source:'schedule'` 和原 `startedAt`。
- 计划执行时重新读取当前已保存工作流；手动运行则直接使用当前编辑器工作流。
- 启动/重载后，如果下一次计划时间已过，会触发**一次**并推进到下一个未来时间；离线期间错过的轮次不会逐个补跑。
- 调度器运行在插件 Host 中：DSH/插件未运行时不触发；它不注册系统计划任务。

## 4. Cron 与可视化规则

- 可视化模式映射为标准 5 字段 Cron：
  - 每小时 `on_minute=15` → `15 * * * *`
  - 每天 `2:30 PM` → `30 14 * * *`
  - 每周 `12:00 AM`、星期 `["fri","mon"]` → `0 0 * * 1,5`
  - 每月 `9:05 AM`、日期 `[15,1,"last"]` → `5 9 1,15,L * *`
- Cron 字段支持 `*`、列表、范围、步长（`*/15`、`1-10/2`）、月份/星期英文缩写；星期 `0` 或 `7` 为周日，`L` 仅用于每月日期。日字段和星期字段都被限定时，采用标准 Cron 的“任一匹配”（OR）；只有一个被限定时按该字段匹配。
- 时间以指定 IANA 时区解析并换算为 UTC；夏令时跳过的本地时间会跳过，回拨造成的重复本地时间只触发一次。未来 8 年内无任何可执行时间的表达式会被拒绝。
- 秒级 6 字段表达式不支持。

## 5. API

所有请求为 `POST /workflow-canvas/<endpoint>`，body `{ args: ... }`：

| endpoint | args | 返回 |
|---|---|---|
| `schedule-status` | `{ id? }` | `{ plans: StudioSchedulePlan[] }`；省略 id 返回所有计划 |
| `save`/`duplicate`/`delete` | 原参数 | 成功后同步/移除对应计划 |

`StudioSchedulePlan` 字段：`appId/appName/nodeId/title/enabled/cronExpression/timezone/nextRunAt/lastRunAt/lastStatus/lastError?/lastRunId?/updatedAt`。计划状态仅保存在 Host 本地，不写入运行历史；运行历史记录来源为 `schedule`。

## 6. 与 Dify Schedule Trigger 的差异

| 维度 | Dify | 本插件 |
|---|---|---|
| 触发条件 | 发布后的触发器计划 | 保存即生效（`scheduleEnabled` 默认 true，可显式关闭） |
| 启用状态 | 独立 trigger 记录，可在发布后开关 | 保存在节点 `scheduleEnabled`；关闭后计划停用但保留节点 |
| 触发数量 | 最多一个 schedule plan；可与其他 trigger 共存 | 当前只能有一个定时触发器，且不能与 Start 共存 |
| 输入 | 空输入 + 系统变量 | 空输入；扩展字段 `trigger_type`/`trigger_source`/`scheduled_at`/`triggered_at` |
| 调度执行 | 分布式 poller、配额、工作空间权限 | 本地 Host 轮询 + 单进程内存防重入；无配额/权限/工作空间模型 |
| 失败处理 | trigger log、重试/配额/租约 | 计划状态 + 运行历史错误；不自动重试 |
| 发布/草稿 | 草稿与发布版本分离 | 无发布概念；保存即同步；计划运行读取最新已保存工作流 |
| 时区/DST | 支持 IANA 时区 | 支持 IANA；DST 跳时跳过、重复小时只触发一次 |
| 外部投递 | 无（schedule 直接运行工作流） | 同；仅本地运行 |

## 7. Dify DSL 映射

- 导入：接受 `trigger-schedule`，字段映射：
  - `mode` → `scheduleMode`（`visual`/`cron`）
  - `frequency` → `scheduleFrequency`
  - `cron_expression` → `scheduleCronExpression`
  - `visual_config.time/weekdays/on_minute/monthly_days` → `scheduleVisualConfig`
  - `timezone` → `scheduleTimezone`
  - 导入后的根节点替代 Start；`start` 与触发器共存、多个定时触发器、无效 Cron/时区/时间会在归一化时失败并返回 `DIFY_DSL_INVALID`。
  - `scheduleEnabled` 固定为 true（Dify DSL 不含发布后的启用状态）。
- 导出：写 Dify `trigger-schedule`，含 `mode`、`frequency`、`cron_expression`、`visual_config`、`timezone`；**不导出** Studio 的启用开关，导出时给出 warning。Dify 侧发布后按自身触发器状态管理。
- 根节点连线：导入时 `sourceHandle='source'`/`out`/空均映射为 Studio 的 `out`；导出为 `out`。
- 计划运行状态、`lastRunId`、手动运行字段等为 Studio 运行时扩展，不写入 Dify DSL。

## 8. 自动化测试

- `tests/schedule-trigger-smoke.mjs`（纳入 `npm run check`）：
  - 可视化到 Cron 的映射、Cron 字段/宏/时区/下一次时间（UTC、Asia/Shanghai、America/New_York、2 月 29 日、`last`）、无效配置。
  - 保存归一化、默认值、触发器与 Start 互斥、两个定时触发器、坏 Cron/时区/时间拒绝。
  - `schedule-status`、从触发器根节点手动运行（`trigger_source=manual`）。
  - 用可注入时钟直接驱动调度器：首次同步计划、到期触发、`nextRunAt` 推进、成功/失败/暂停三种结果、停用计划不触发、历史 `source:'schedule'`、暂停文件来源 `schedule`。
- `tests/dify-dsl-smoke.mjs`：`trigger-schedule` 导入/导出/往返、可视化与 Cron 模式、根连线、启用开关 warning。
- 当前 `npm run check` 为 **34 个 smoke + 客户端 smoke**。

## 9. 真实 DSH 验证（2026-12-30）

在 DSH Desktop 0.4.0-rc.1 的真实 Studio 中创建临时应用「定时触发器验证」：

```
每分钟定时（trigger-schedule，Cron "* * * * *"，UTC，启用）
  → 整理（模板：定时触发；scheduled={{#nodes.trigger_1.scheduled_at#}}；source={{#nodes.trigger_1.trigger_source#}}；fired={{#nodes.trigger_1.triggered_at#}}）
  → 结束（summary、scheduled_at、trigger_source）
```

- 插件重载后，`schedules/state.json` 显示计划 `cronExpression="* * * * *"`、`timezone="UTC"`、`enabled=true`，后台在 00:20:00 和 00:21:00 自动触发；运行历史为 `source:'schedule'`、`status:'success'`、`ms=51` 与 `43`，输出包含 `scheduled=2026-12-30T16:20:00.000Z` / `16:21:00.000Z`、`source=schedule`；步骤为 `每分钟定时 → 整理 → 结束`，触发步骤字段含 `trigger_source=schedule`。计划下次运行推进到 00:22:00。
- 界面核验：节点面板出现「触发器 / 定时触发器」；画布渲染 `SCHED` 根节点、无入线句柄、预览 `定时 · 已启用 · * * * * *` 与下次时间；Inspector 显示启用开关、计划模式、Cron 输入、时区、解析后的 Cron、下次运行估算与说明。
- 在 Inspector 中点击「运行」手动运行，输出 `source=manual`、`trigger_source=manual`、`scheduled_at=""`，步骤 `每分钟定时 0 ms → 整理 0 ms → 结束 0 ms`；历史新增 `流式` 记录，定时运行显示 `定时` 来源标记。
- 验证后恢复验证前数据：`activeId=default`、`apps=2`、`runs/default=1`、默认工作流 SHA-256 `0F22366D…`；`schedules/` 和临时应用已移除，临时脚本/备份已清理。

## 10. 已知限制

- 一个工作流只能有一个定时触发器，且不能和 Start 共存。
- 没有发布/草稿分离；保存即激活（默认 `scheduleEnabled=true`）。如果不希望保存后自动运行，请先关闭启用开关。
- 调度器依赖 DSH Host 运行；应用离线期间不执行，重启后最多补触发一次已到期计划，不逐个补跑。
- 无分布式锁/多 Host 协调、配额、权限、工作空间或 trigger log；同机单 Host 内用内存 `running` 集合防重入。
- 手动运行不推进计划；手动运行与定时运行可并行（无跨运行互斥）。计划运行使用空输入；没有专用 `schedule-run`/`trigger-run` API。
- 计划状态仅提供 `/schedule-status` API，Inspector 只显示按当前配置估算的下次时间和最后运行结果的运行历史标签；没有专用触发器日志面板。
- Cron 仅支持 5 字段和固定 @ 宏；无秒级、`@every`、`L` 之外的 Quartz 扩展；DST 回拨的重复本地时间只触发一次。
- 人工介入可通过定时运行暂停（自动化测试覆盖计划状态 `paused` 与暂停记录来源）；在真实 GUI 中未额外演练从该入口恢复，仍使用通用人工输入恢复端点。
- 调度运行的工作流快照使用触发时最新已保存版本；计划期间保存编辑会在下一次触发生效；正在运行的上一轮不受影响。
