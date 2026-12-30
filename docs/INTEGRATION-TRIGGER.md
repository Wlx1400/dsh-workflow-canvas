# 集成触发器（Integration Trigger）

## 1. 定位

集成触发器是**根节点**：它替代普通的「开始」节点，接收本地事件，按节点声明的输出 Schema 校验负载，再把事件字段交给下游节点运行工作流。它对应 Dify 的 `trigger-plugin` 插件事件触发器，但本地不运行 Dify 插件 provider，也不建立外部订阅；事件通过 DSH Host 的本地入口注入。

- 不能与「开始」节点共存；同一工作流最多 **5 个集成触发器**，调用时按 `nodeId` 选择。
- 集成触发器可与定时触发器等其他触发器根节点并存；手动点击「运行」默认从第一个根节点开始，事件入口和调度器则使用各自指定的节点。
- 触发器的字段可被下游引用：
  - 输出 Schema 中声明的顶层字段，例如 `{{#nodes.<触发ID>.message#}}`
  - `{{#nodes.<触发ID>.trigger_type#}}` = `integration`
  - `{{#nodes.<触发ID>.trigger_source#}}` = `integration`（事件运行）或 `manual`（手动运行）
  - `{{#nodes.<触发ID>.triggered_at#}}` = 实际触发时间（UTC ISO）
- 触发节点的主文本是负载字段的 JSON；下游通常使用字段引用或普通模板。
- `trigger_type`、`trigger_source`、`triggered_at` 是保留字段，始终覆盖负载中的同名键。

## 2. 界面与配置

- 节点面板顶部「触发器」分组新增 **集成触发器**（画布标签 `INTEG`，节点名显示为「集成 · 事件名 / 输出字段摘要」）。新增后无入线句柄、一个出线，不能放入迭代/循环体。
- 新建节点的默认配置：事件名 `event.received`、事件显示名「收到事件」、提供方「本地集成」、输出 Schema 声明一个必填字符串字段 `message`、事件参数 `{}`、事件配置 `{}`。
- Inspector 提供：
  - **事件名称**与**事件显示名（可选）**：事件名是调用约定，不参与签名。
  - **提供方名称（可选）**：本地显示用；Dify 导入后还会保留 provider/订阅/插件 ID 等元数据。
  - **输出 Schema（JSON）**：顶层为 `object`，`properties` 声明事件字段，`required` 声明必填字段；留空表示接受任意对象并把全部键作为输出字段。解析错误会即时提示，保存时也会校验。
  - **事件参数常量（JSON 对象，可选）**：静态默认值；负载同名键覆盖它。声明了 Schema 时只有 Schema 中的参数会成为字段；Schema 为空时全部键都会成为字段。
  - **输出字段**：Schema 字段摘要；以及**本地事件入口** `POST /workflow-canvas/integration-event` 的请求示例。
  - **模拟事件**：按 Schema 生成示例负载（已有静态事件参数的键使用配置值），调用同一入口、以 `source:'integration'` 运行并写历史；若停在人工介入节点则显示待处理表单。按钮在运行/触发忙碌时禁用。
  - 若节点携带 Dify provider/订阅元数据，Inspector 会提示这些信息只用于 DSL 往返。
- `integrationEventConfigurations`（Dify `event_configurations`）只作为元数据保留，不在 Inspector 编辑、不参与本地执行。

保存时 `normalizeWorkflow` 会校验：

- Schema 必须是 JSON 对象，顶层 `type` 若存在必须为 `object`；`properties` 必须是对象，字段名须匹配 `^[A-Za-z_][A-Za-z0-9_]*$`，最多 100 个、每个名称最多 80 字符；`required` 必须是字符串数组且每个名称都在 `properties` 中。
- 事件参数必须是 JSON 对象且键名为合法标识符；事件配置必须是 JSON 对象。
- 集成触发器不能与 `start` 共存，超过 5 个集成触发器会被拒绝；保存失败返回 `INVALID_WORKFLOW`。

## 3. 本地事件入口

```http
POST /workflow-canvas/integration-event
Content-Type: application/json

{
  "args": {
    "id": "可选的应用 id；省略时使用当前活动应用",
    "nodeId": "必填，集成触发器节点 id",
    "eventName": "可选；节点配置了事件名且请求提供时须一致",
    "payload": { "message": "hello", "amount": 12 }
  }
}
```

- 成功返回 `{ ok: true, value: { result, runId? } }`。`result` 是标准运行结果；成功运行带 `runId`，停在人工介入节点时没有 `runId` 且 `result.paused` 存在。
- 只使用**已保存**的工作流；未保存的编辑器修改不会进入本次事件运行。
- 入口挂在 DSH 本地 Web 服务上并使用 DSH 的本地认证边界；未认证的直接 HTTP 请求会得到 401，因此真实 DSH 中推荐用 Inspector 的「模拟事件」。没有公网回调地址、签名验证或外部调用凭据。
- 主要错误：
  - `INVALID_REQUEST`（400）：缺少 `nodeId`。
  - `APP_NOT_FOUND`（404）：应用不存在。
  - `INTEGRATION_TRIGGER_NOT_FOUND`（404）：`nodeId` 不是已保存工作流中的集成触发器。
  - `INTEGRATION_EVENT_MISMATCH`（400）：请求事件名与节点配置不一致。
  - `INTEGRATION_EVENT_INVALID`（400）：负载不是对象、缺少必填字段或字段类型不符。
- 上述校验失败都发生在执行前，不写运行历史。运行阶段失败按普通运行错误返回，并记录一条 `source:'integration'` 的失败历史。

## 4. 负载合并与 Schema 校验

处理顺序：

1. 事件参数作为静态值，事件负载作为覆盖值，合并成一个对象（负载同名键优先）。
2. 若 Schema 声明了 `properties`：按声明顺序输出字段；必填字段缺失报错；存在字段按声明的顶层 `type` 校验；可选字段缺失时输出空字符串；未在 Schema 中声明的负载键**忽略**。
3. 若 Schema 为空：合并后的每个键都成为输出字段。
4. 所有字段值以字符串形式暴露：字符串原样，数字/布尔/对象/数组序列化为 JSON 文本，`null` 为 `"null"`；缺少的可选字段为 `""`。

支持的类型仅为顶层校验：`string`/`file`（字符串）、`number`（有限数字）、`integer`（整数）、`boolean`、`object`（非数组对象）、`array`、`null`；`type` 为数组时任一类型匹配即可；未知类型不限制。`enum`、`default`、`minimum`、`pattern`、嵌套对象 Schema、`additionalProperties` 等**不参与**运行时校验（`default`/`enum` 只用于生成示例负载）。Schema 中不存在的参数可以作为静态值或负载传入，但不会成为输出字段。

## 5. 运行历史与人工介入

- 事件运行写入运行历史，`source:'integration'`；输入是合并后字段的 JSON（包含静态参数）。历史列表显示来源「集成」。
- 手动点击「运行」从集成触发器根节点执行时，按普通运行记为 `source:'run'` 或 `source:'stream'`，`trigger_source=manual`。手动运行没有事件负载：已声明的 Schema 字段暴露为静态参数值或空字符串，**不校验必填**；Schema 为空时暴露全部静态参数。这便于在 Inspector 测试下游引用。
- 集成事件运行停在人工介入节点时：响应包含暂停信息，不写历史；暂停记录保存在 `pauses/`，`source` 为 `integration`，恢复使用暂停时的工作流快照。提交后由 `human-resume` / `human-resume-stream` 到达终端或失败时写入历史，来源仍为 `integration`；`trigger_source` 仍为 `integration`。放弃等待不写历史。
- 没有独立的集成事件投递日志、重试队列或去重/幂等记录；历史只显示每次实际执行的结果。

## 6. Dify DSL 映射

- Dify `trigger-plugin` → Studio `trigger-integration` 根节点：导入 `provider_id`/`provider_type`/`provider_name`、`event_name`/`event_label`、`subscription_id`、`plugin_unique_identifier`、`plugin_id`、`version`、`event_node_version`、`event_parameters`、`output_schema`、`event_configurations`。导入后替代 Start，根节点出线 `source` 映射为 `out`；无 Start 也可通过导入校验（但仍要求至少一个结束/回答节点）。
- `event_parameters` 中 Dify 的 `{type,value}` 参数在导入时取 `value` 作为静态值；非 `constant` 类型按常量导入并 warning。`output_schema`、`event_configurations` 保存为 JSON 文本。
- Studio → Dify：写回 `trigger-plugin` 的元数据，`event_parameters` 统一重新包装为 `{type:'constant', value}`，`output_schema`/`event_configurations` 写 JSON 对象；导出 warning 提示 provider/订阅回调与本地事件入口不迁移。
- 导入 warning 同时提示：Dify 插件订阅/provider 回调不迁移，本地通过 `/integration-event` 注入事件，请核对事件参数与输出 Schema。
- 双向映射都保留 `provider_id`、`event_name`、`subscription_id` 等字段只为 DSL 往返；Studio 不会校验或调用 Dify 插件。provider 订阅、事件投递、签名、参数类型、触发器发布/启用状态与 Dify 触发器日志均不迁移。详见 [DIFY-DSL.md](./DIFY-DSL.md)。

## 7. 自动化测试

- `tests/integration-trigger-smoke.mjs`：
  - 纯函数：Schema 解析、字段/示例负载（含静态参数值）、参数合并与负载覆盖、缺失/类型校验、空 Schema、坏 Schema/参数。
  - 保存校验：与 Start 共存、坏 Schema/参数、超过 5 个集成触发器。
  - HTTP：保存/重载、事件入口成功、`runId`、历史 `source:'integration'`、手动运行 `trigger_source=manual` 与字段暴露、`eventName` 不匹配、未知节点/应用、坏负载不入历史。
  - 暂停：`integration-event` 停在人工介入节点不写历史、暂停记录 `source:'integration'`、`human-resume` 后历史来源仍为 `integration`、无残留待处理暂停。
- `tests/dify-dsl-smoke.mjs` 增加 `trigger-plugin` 导入/导出/往返用例：provider/事件/订阅/插件元数据、常量参数与非 `constant` 类型 warning、输出 Schema/事件配置、根出线映射、无 Start 校验、导出参数常量包装与迁移 warning。
- 两个套件均已加入 `npm run check`；当前完整回归为 **34 个 smoke + 客户端 smoke + 类型检查 + 构建**。

## 8. 真实 DSH 验证（2026-12-31）

临时应用 `集成触发器验证` 的结构：`订单事件（trigger-integration，eventName=order.created，输出 Schema 字段 message:string 必填/amount:number/region:string，事件参数 region=cn，提供方 本地订单）→ 整理（模板）→ 输出`；无 Start。

- GUI 核验节点面板「触发器」分组出现「定时触发器」「集成触发器」；画布节点标签为 `INTEG` /「订单事件」/「集成 · order.created，输出 message / amount / region」；选中后 Inspector 显示事件名称 `order.created`、显示名「订单创建」、提供方「本地订单」、Schema 字段、事件参数 `region=cn`、本地入口示例（示例负载的 `region` 使用配置值 `cn`）与「模拟事件」按钮。
- 点击「模拟事件」：状态显示「集成事件已触发」，最终输出
  `{"summary":"summary=示例值;amount=1;region=cn;source=integration","message":"示例值","trigger_source":"integration"}`；
  历史出现 `成功 00:47:47 3 ms · 集成`（列表来源「集成」）。
- 点击顶部「运行」手动执行：最终输出
  `{"summary":"summary=;amount=;region=cn;source=manual","message":"","trigger_source":"manual"}`；
  历史增加到 2 条，手动运行在文件中记为 `source:'stream'`（界面流式运行），快照字段为空/静态值。
- 磁盘核对：`runs/integration-test.json` 中事件运行 `source:'integration'`、手动运行 `source:'stream'`，两者均 `status:'success'`；事件运行耗时 3 ms。
- 验证后恢复数据：`activeId=default`、`apps=2`、`index.json` 386 bytes、`runs/default=1`、默认工作流 SHA-256 `0F22366D5782CA1832BCE2386808DF7AAAD1CC71A2760098C0C9C31A06D84B25`，工作流仅 `default` 与 `wf-myaakg09-sln4`，无 `schedules/`、无 `pauses/`，并在 GUI 重新打开默认工作流（含原有迭代节点）确认。临时应用、备份与脚本已清理。

本轮真实 GUI 验证覆盖模拟事件、Inspector、来源显示、输出与手动运行；暂停/恢复、多触发器选择、无效负载与 Dify 往返由自动化测试覆盖，未在真实 GUI 中逐项演练。

## 9. 当前限制

- 不是公开 Webhook：没有公网/外部回调端点、请求签名、验签密钥、IP 白名单、事件订阅管理或供应商 SDK；外部接入需要先通过 DSH 的本地认证边界。真正的 HTTP Webhook 由 [Webhook 触发器](./WEBHOOK-TRIGGER.md) 实现，同样受 DSH 本地认证边界保护。
- 没有持久化事件队列、投递重试、死信、去重/幂等或每个事件的投递日志；每次调用直接执行一次。
- 事件名只做配置与请求的一致性检查，不是认证或签名；事件名留空时接受任意调用。
- Schema 只做顶层字段形状校验；不限制额外负载键，不支持文件上传/二进制事件、嵌套对象字段级校验、条件 Schema 或完整 JSON Schema 语义。
- 事件参数只是静态 JSON 值，不能引用变量、不能使用 Dify 插件参数表单的动态类型，也不会从 Dify 订阅拉取；`event_configurations` 仅保留元数据。
- 一个集成触发器是根节点，不能作为迭代/循环的子步骤；不能放入隐藏子图。
- Dify provider 订阅与回调、插件凭据、事件投递与签名不迁移；Dify 侧导入后需重新选择插件与订阅。
- 没有针对集成触发的专用日志面板、触发配额、限流或并发互斥；运行历史和应用运行共享同一套记录机制。
