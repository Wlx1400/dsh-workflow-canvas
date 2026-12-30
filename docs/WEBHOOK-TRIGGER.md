# Webhook 触发器（Webhook Trigger）

## 1. 定位

Webhook 触发器是**根节点**：它替代「开始」节点，通过实际的 HTTP 请求方法和本地 Webhook 入口接收数据，按方法、Content-Type、Header、查询参数与请求体参数配置校验后运行工作流。它对应 Dify 的 `trigger-webhook` 节点，但入口位于 DSH 的本地认证边界内。

- 不能与「开始」节点共存；支持多个 Webhook 触发器，入口路径按 `appId` 与 `nodeId` 选择。可与定时/集成等触发器根节点并存；手动「运行」默认从第一个根节点开始。
- 请求方法：`GET`、`POST`、`PUT`、`PATCH`、`DELETE`、`HEAD`（默认 `POST`）。
- Content-Type：`application/json`、`application/x-www-form-urlencoded`、`multipart/form-data`、`text/plain`、`application/octet-stream`（默认 JSON）。
- 触发字段可供下游引用：
  - 配置的 Header 输出字段（名中的 `-` 替换为 `_`，如 `X-Token` → `X_Token`）
  - 配置的查询参数与请求体参数名
  - `{{#nodes.<触发ID>._webhook_raw#}}` = 原始请求 JSON（见 §4）
  - `{{#nodes.<触发ID>.trigger_type#}}` = `webhook`
  - `{{#nodes.<触发ID>.trigger_source#}}` = `webhook`（Webhook 运行）或 `manual`（手动运行）
  - `{{#nodes.<触发ID>.triggered_at#}}` = 实际触发时间（UTC ISO）
- 触发节点的主文本是字段 JSON；下游通常使用字段引用或 `_webhook_raw`。

## 2. 界面与配置

- 「触发器」分组新增 **Webhook 触发器**（画布标签 `HOOK`）。新增节点无入线句柄、一个出线，不能放入迭代/循环体。
- 新建节点默认：`POST`、`application/json`、Header/查询/请求体参数均为空、异步响应开启、状态码 `200`、响应体为空。
- Inspector 配置：
  - **请求方法**、**Content-Type**。
  - **响应状态码**：`200–399` 的整数。
  - **响应体**：JSON 对象/数组文本原样返回；其他文本包装为 `{"message":"..."}`；留空返回默认 `{"status":"success","message":"Webhook processed successfully"}`。
  - **异步响应（立即返回）**：默认开启，先返回配置响应，再在后台运行工作流；关闭后等待运行到达终端或暂停再返回（用于本地调试）。
  - **请求头**：名称、必填。最多 30 项。名称去掉/替换连字符后必须能作为 Studio 字段名；重复的输出字段名被拒绝。
  - **查询参数**：名称、类型（`string`/`number`/`boolean`）、必填。最多 50 项。
  - **请求体参数**：名称、类型、必填。最多 50 项。类型选项随 Content-Type 变化（见 §4）；切换 Content-Type 会把不兼容的已有类型改为该 Content-Type 的首个可选项。
  - **输出字段**：Header/查询/请求体字段、`_webhook_raw`、`trigger_type`、`trigger_source`、`triggered_at`。
  - **本地 Webhook 路径**：`/workflow-canvas/webhook/<appId>/<nodeId>`。
  - **模拟请求预览**：按当前配置生成的 `method` / `headers` / `query` / `body` 示例；文件参数使用含 base64 的 `sample.txt`。
  - **模拟请求**：通过浏览器同源认证请求实际 Webhook 路径（不是绕过入口的测试 API），显示 HTTP 状态/响应体，并刷新运行历史与暂停表单。响应头里的示例 Header 使用 ASCII `sample-value`；JSON/表单/文本请求体可以用中文示例值。
- 保存归一化会校验方法、Content-Type、状态码、Header/参数名称与类型、保留字段名与数量上限；失败返回 `INVALID_WORKFLOW`。触发字段名 `_webhook_raw`、`trigger_type`、`trigger_source`、`triggered_at` 为保留名，配置参数不能占用。

## 3. 本地 Webhook 入口

```http
POST /workflow-canvas/webhook/<appId>/<nodeId>?page=2
Content-Type: application/json
X-Token: secret

{"message":"hello","amount":3,"meta":{"k":1}}
```

- 路径说明：`<appId>` 是已保存应用 ID，`<nodeId>` 是该应用中的 Webhook 触发器节点 ID。方法和 Content-Type 必须与节点配置一致；实际请求的 `Content-Type` 可带参数（如 `text/plain; charset=utf-8`、`multipart/form-data; boundary=...`），比较时只看媒体类型。
- **DSH 本地认证**：入口受 DSH 的本地 Web 认证边界保护。未认证的直接 HTTP 调用会得到 401；在 DSH GUI 中用「模拟请求」走同源认证。路径是相对 DSH Web 地址的 `/workflow-canvas/webhook/...`，例如运行时 Web 地址为 `http://127.0.0.1:<port>` 时，完整地址是 `http://127.0.0.1:<port>/workflow-canvas/webhook/<appId>/<nodeId>`。
- 没有 Dify 的公网 `webhook_url`/`webhook_debug_url`、独立 token/签名或事件订阅；真实外部接入需经过 DSH 暴露与认证。
- 校验失败发生在执行前，不写历史。错误响应是 Dify 风格的 JSON：

```json
{"error":"Bad Request","message":"Required header missing: X-Token","code":"WEBHOOK_REQUEST_INVALID"}
```

常见状态：方法不匹配 / Content-Type 不匹配 / 缺必填 Header、查询值、请求体字段 / 类型转换失败 / 非法 JSON → 400；跨站浏览器请求 → 403；应用或节点不存在、路径形状不对 → 404；请求体超过 2 MB → 413。

## 4. 请求解析与校验

### 4.1 Header 与查询参数

- Header 名大小写不敏感，并兼容 `-` / `_` 变体；必填缺失报错。输出字段名把 `-` 替换为 `_`。Header 值按字符串输出。
- 查询参数来自 URL，同名参数取第一个值。配置参数按 `string` / `number` / `boolean` 转换：
  - number：有限数值，整数/小数均可；空串或非法文本报错。
  - boolean：`true`/`false`、`1`/`0`、`yes`/`no`（大小写不敏感）。
- 未配置的查询参数保留在 `_webhook_raw.query_params`（字符串），但不会成为单独输出字段。

### 4.2 请求体

- **JSON**：空体视为 `{}`；非空必须是 JSON **对象**，数组/标量/非法 JSON 返回 400。配置字段按 JSON 原生类型校验（`string`/`number`/`boolean`/`object`/`array[string]`/`array[number]`/`array[boolean]`/`array[object]`）；不支持文件类型。未配置的键保留在 `_webhook_raw.body`。
- **application/x-www-form-urlencoded**：解析键值对，值按 `string`/`number`/`boolean` 转换。配置对象/数组/文件类型会报错（UI 不提供这些选项）。
- **text/plain**：整个请求体为原始文本；所有配置的请求体字段都得到这段文本（Dify 同义）。存在必填字段且请求体为空时返回 400；未配置字段时文本仍在 `_webhook_raw.body.raw`。
- **multipart/form-data**：解析文本字段（按表单规则转换）与文件字段；文件不写入磁盘，输出 JSON 元数据 `{filename, contentType, size, base64}`。未配置文件字段仅保留在 `_webhook_raw.files`。缺少必填文件返回 400。
- **application/octet-stream**：整个请求体按一个文件处理，输出元数据 `{filename, contentType, size, base64}`（文件名取 `x-filename` 或 `Content-Disposition`，缺省为空）；必填文件参数在空体时返回 400。不识别具体二进制类型。
- 请求体大小上限与插件其他 JSON API 相同：**2 MB**。

### 4.3 输出字段与 `_webhook_raw`

- 配置的 Header、查询参数、请求体参数按配置顺序输出；所有字段都是字符串：字符串原样，数字/布尔/对象/数组序列化为 JSON 文本，缺失的可选字段为 `""`。
- `_webhook_raw` 为 JSON 文本：

```json
{
  "method": "POST",
  "headers": {"content-type": "application/json", "x-token": "secret"},
  "query_params": {"page": 2, "extra": "x"},
  "body": {"message": "hello", "amount": 3, "extra": "ignored"},
  "files": {}
}
```

  - `headers` 使用 Node 收到的小写名与原始值；`query_params`/`body` 是校验/转换后的值（含未配置键）；`files` 仅在 multipart 中带文件元数据。`text/plain` 与 octet-stream 的 `body` 为 `{raw: ...}`。
- `_webhook_raw` 与 `trigger_type`/`trigger_source`/`triggered_at` 是保留字段，始终覆盖同名的配置字段；不同分组中出现同名参数时，后写入的分组覆盖前面的分组（Header → 查询 → 请求体 → 原始数据 → 触发器字段）。

## 5. 响应与执行模式

- 校验通过后，HTTP 响应由节点的状态码与响应体决定，始终是 `Content-Type: application/json; charset=utf-8`。`HEAD` 只返回响应头，不发送响应体。
- **异步模式（默认 `async_mode=true`，Dify 语义）**：校验通过后立即返回配置响应，工作流在后台执行；执行结果/错误只写入运行历史，不改变 HTTP 响应。
- **同步模式（`async_mode=false`，本地调试扩展）**：等待工作流执行到达终端或人工介入暂停，再返回配置响应；运行失败也仍返回配置响应并记录失败历史。官方 Dify 只支持异步，导出 `async_mode=false` 时会提示差异。
- 工作流运行失败不会改变 Webhook 的配置响应；在异步模式下可能发生在响应之后。
- 人工介入暂停时：异步响应仍立即返回，暂停表单写入 `pauses/`；同步模式下响应在暂停后返回。暂停不写历史；恢复后以 `source:'webhook'` 写入。
- 没有自定义响应 Header 配置；不支持通过响应体做运行结果模板（与 Dify Webhook 节点一致）。

## 6. 运行历史与手动运行

- Webhook 运行写入历史：`source:'webhook'`，输入是输出字段 JSON；成功/失败均记录，失败包含错误信息；历史列表显示来源「Webhook」。
- 手动点击「运行」从 Webhook 触发器根节点执行：`source:'run'` 或 `'stream'`，`trigger_source=manual`；没有 HTTP 请求，配置的 Header/查询/请求体字段输出为空字符串，`_webhook_raw` 为空的骨架对象（`{"method":"POST","headers":{},"query_params":{},"body":{},"files":{}}`），用于测试下游引用。
- 预览/单节点运行不写历史；单节点执行 Webhook 触发器同样使用手动字段。 
- 暂停/恢复与 SDK 常规流程一致；暂停期间不写历史，恢复使用暂停快照；放弃等待不写历史。

## 7. Dify DSL 映射

- Dify `trigger-webhook` → Studio `trigger-webhook` 根节点：读取 `method`、`content_type`、`headers`、`params`、`body`、`async_mode`、`status_code`、`response_body`。`status_code` 保留、`response_body` 原样保存；`method` 统一大写。
- Header 名称保留原始形式（如 `X-Token`），输出字段仍按 Dify 规则替换 `-` 为 `_`；参数保留 `name`/`type`/`required` 与 Dify 类型字符串（`string`、`number`、`boolean`、`object`、`array[string]`、`array[number]`、`array[boolean]`、`array[object]`、`file`）。
- 导入 warning：Dify 的 `webhook_url`/`webhook_debug_url` 不迁移，本地由应用与节点生成路径，入口受 DSH 本地认证边界保护。`async_mode=false` 额外 warning（Dify 只支持异步）。
- Studio → Dify：写 `trigger-webhook` 的 `method`/`content_type`/`headers`/`params`/`body`/`async_mode`/`status_code`/`response_body`，节点 `type` 为 `custom`；导出 warning 说明本地认证入口与 Dify Webhook URL 不迁移，需在 Dify 侧重置/发布。`variables`、`webhook_url`、`webhook_debug_url`、Dify 内部 `timeout` 不导出。
- 根节点出线 `source`/`out`/空映射为 Studio `out`；无 Start 也可通过导入校验。Dify 的 `trigger-webhook` 与本地节点共享相同的方法、Content-Type、参数与自定义响应语义；差异主要在认证入口、文件变量（本地为元数据）和异步模式扩展。

## 8. 自动化测试

- `tests/webhook-trigger-smoke.mjs`：
  - 纯函数：方法/状态码/Header/查询参数归一化、保留字段拒绝、输出字段列表、示例请求、手动字段骨架。
  - JSON POST：Header/查询/请求体类型、必需字段、`_webhook_raw`、自定义 202 响应、`source:'webhook'` 历史、`trigger_source=webhook`、手动运行/手动历史。
  - GET（无 Content-Type 时默认 JSON、查询参数转换、同步模式立即有历史）、form-urlencoded、text/plain、multipart（文本+文件元数据）、octet-stream（文件元数据）、HEAD（204 无响应体）。
  - 默认响应体；失败运行仍返回配置响应且历史为 `status:'error'`。
  - 方法/Content-Type 不匹配、缺必填 Header/查询/请求体、数字/布尔转换失败、非法 JSON（含数组体）、未知应用/节点、错误路径、跨站请求（403）；校验失败不写历史。
  - 人工介入暂停：Webhook 响应先返回、暂停记录 `source:'webhook'`、无历史、恢复后历史来源仍为 `webhook`。
  - 保存校验：与 Start 共存、非法方法/Content-Type/状态码、Header 重复/保留名、非法参数名/类型。
  - 同一工作流两个 Webhook 根节点：按路径 `nodeId` 分别选择并按各自的方法/参数配置校验。
- `tests/dify-dsl-smoke.mjs` 增加 `trigger-webhook` 导入/导出/往返：方法大小写、Header 原始名、参数类型、异步/同步、状态码、响应体、`webhook_url` 不迁移 warning、无 Start 根连线、导出 warning 与往返。
- 全套 `npm run check` 当前为 **34 个 smoke + 客户端 smoke + tsc + 构建**。

## 9. 真实 DSH 验证（2026-12-31）

临时应用 `Webhook 验证`：`订单 Webhook（trigger-webhook；POST；application/json；必填 Header X-Token；查询 page:number 必填；请求体 message:string 必填、amount:number、meta:object；async_mode=true；状态码 202；响应体 {"ok":true,"queued":true}）→ 整理（模板）→ 输出`；无 Start。

- GUI 核验：节点面板出现「Webhook 触发器」；画布标签 `HOOK`，预览为 `Webhook · POST · application/json` 与输出字段；Inspector 显示请求方法 `POST`、Content-Type `application/json`、响应状态码 202、异步响应勾选、响应体、Header `X-Token`（必填）、查询 `page:number`、请求体 `message:string` 等、字段摘要、本地路径、示例请求与「模拟请求」按钮。
- 首轮发现浏览器拒绝含中文的示例 Header 值，且自定义 `dsh-app://` 协议下绝对地址显示成非 HTTP URL；改为 ASCII 示例 Header 与同源相对路径后重新验证通过。
- 点击「模拟请求」：显示 `HTTP 202 Accepted` 与响应体 `{"ok":true,"queued":true}`，状态提示「Webhook 请求已处理」。
- 异步运行完成后历史显示 `成功 01:17:55 3 ms · Webhook`，输出为：
  `{"summary":"token=sample-value;page=1;message=示例值;amount=1;meta={\"key\":\"value\"};source=webhook","trigger_source":"webhook"}`。
- 磁盘核对：`runs/webhook-test.json` 中 1 条 `source:'webhook'`、`status:'success'`、耗时 3 ms；首步字段含 `X_Token/page/message/amount/meta/_webhook_raw/trigger_*`，`_webhook_raw.method='POST'`。
- 验证后恢复数据：`activeId=default`、`apps=2`、`index.json` 386 bytes、`runs/default=1`、默认工作流 SHA-256 `0F22366D5782CA1832BCE2386808DF7AAAD1CC71A2760098C0C9C31A06D84B25`，工作流仅 `default` 与 `wf-myaakg09-sln4`，无 `schedules/`、无 `pauses/`，并在 GUI 重新打开默认工作流（含原有迭代节点）确认。临时应用、备份与脚本已清理。

本轮真实 GUI 验证覆盖 POST JSON 异步请求、Inspector、模拟入口、状态/响应与来源历史；GET、表单、文本、multipart、octet-stream、HEAD、同步模式、失败运行、暂停/恢复及 Dify 往返由自动化测试覆盖，未在真实 GUI 中逐项演练。

## 10. 当前限制

- 不是公开的 Dify Webhook 端点：没有未认证公网 URL、独立 webhook token、请求签名/验签、IP 白名单或供应商订阅；入口在 DSH 本地认证边界内，外部调用需要 DSH 认证或受信本地客户端。Dify 的 `webhook_url`/`webhook_debug_url` 不迁移。
- 异步运行是进程内 fire-and-forget：没有持久化队列、重试、死信、去重/幂等、分布式锁或重启后恢复；Host 重启可能丢失正在执行的异步任务。人工介入暂停状态持久化，但异步运行本身不持久化。
- 文件上传不写磁盘/不产生 Dify File 变量，只暴露含 base64 的 JSON 元数据；下游文档提取/视觉等节点不能把它当作文件使用。
- 请求体上限 2 MB；JSON 根必须是对象；Content-Type 仅支持上述五种；不解析未知 Content-Type，也不支持 XML、YAML、multipart 混合嵌套等。
- 不支持自定义响应 Header、状态码范围 200–399、响应体不做变量模板；HEAD 响应无响应体；错误响应固定 JSON。
- 不校验 Header/查询/请求体参数的业务格式（如正则、枚举、最小/最大长度）；`enum` 等约束不适用于 Webhook。
- 没有专用 Webhook 日志/重试面板；只共享应用运行历史（`source:'webhook'`）。运行历史会因现有截断规则截断超长输出，`base64` 文件数据可能被截断，不能作为可靠文件传输。
- Dify `variables` 声明不迁移；`async_mode=false` 是本地扩展，Dify 侧仍异步；Dify 的 `timeout` 不迁移，本地同步模式没有单独的 Webhook 超时上限（受浏览器/客户端超时约束）。
- 同一应用有多个触发器根节点时，手动运行默认使用第一个根节点；Webhook 入口始终按路径中的节点 ID 选择。
