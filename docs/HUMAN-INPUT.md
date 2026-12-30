# 人工介入节点（Human Input）

## 1. 定位

人工介入节点在运行到该节点时**暂停工作流**，向当前 Studio 运行面板展示一个本地表单；用户填写字段并选择动作按钮后，运行从所选动作对应的出线继续。它是一个有多个动作出口的分支节点，不是终端节点。

它是同步、单步、本地表单语义：暂停点持久化在插件数据目录，刷新页面后仍能恢复；没有外部邮件/Slack/IM 投递，也没有后台定时器自动推进。

## 2. 界面与配置

- 节点面板「逻辑与数据」中的 **人工介入**（英文 **Human Input**，画布标签 `HUMAN`）。
- 新建节点默认：一个 `paragraph` 字段也没有，一个动作 `submit`（标题「提交」），超时 24 小时，表单说明为 `请填写以下内容：\n\n`。
- Inspector：
  - **表单说明**：支持普通变量引用（`{{input}}`、`{{#nodes.<id>.<field>#}}`、`{{#vars.<name>#}}`）和字段占位符 `{{#$output.<字段名>#}}`。暂停时解析普通引用；字段占位符保留到提交时再替换。
  - **表单字段**（上限 20 个）：
    - 字段名：合法且唯一的标识符（字母/下划线开头，仅字母、数字、下划线，最长 30 字符）。字段名就是提交后的输出字段名。
    - 类型：`paragraph`（段落）、`select`（单选）、`file`（单个本地文件路径）、`file-list`（本地文件路径 JSON 数组）。
    - 段落默认值：常量，或单个引用（如 `{{input}}`）；暂停时解析为表单初始值。
    - 单选选项：每行一个常量选项（最多 50 个）。所有选项均为空时运行时报 `HUMAN_INPUT_OPTIONS_REQUIRED`。
    - 文件/文件列表：Studio 不执行上传或复制，字段值就是本地路径文本；文件列表必须是 JSON 字符串数组（最多 100 项）。Dify 的 `allowed_file_types` 等上传配置不迁移。
  - **动作按钮**（上限 10 个）：每个动作包含 id、按钮标题和样式（`default`/`primary`/`accent`/`ghost`）。id 必须为最长 20 字符的标识符且唯一，保留值 `__timeout` 被拒绝；每个动作 id 是画布上的一个出线句柄。新增/删除/改名动作会同步增删或重命名单个动作出线。
  - **等待超时**：1–720 的整数，单位小时或天。暂停时记录 `expiresAt`；过期后提交返回 `HUMAN_INPUT_EXPIRED`（410）并删除暂停。
- 运行面板的「待处理人工输入」区：
  - 展示表单说明、字段（默认值预填；单选需显式选择）、动作按钮和「放弃等待」。
  - 选择动作即提交；动作 id 决定后继路径，标题显示在步骤和分支标记中。
  - 放弃等待会删除暂停记录，不写入历史。
- 输出：
  - 主输出 `text` 是提交后的渲染内容（`{{#$output.<name>#}}` 被字段值替换）。
  - 字段：每个表单字段、`__action_id`、`__action_value`、`__rendered_content`。
  - 步骤带 `route`（动作标题）；运行面板显示「人工审核 批准 0 ms」等。
- 仍可引用普通节点输出（字段直接进入 `outputs[humanNodeId]`），并可被下游 `{{#nodes.<id>.<field>#}}` 引用。

## 3. 执行语义

1. 运行到人工介入节点前校验动作列表与单选选项；解析表单说明与段落默认值。
2. 立即发出 `node-start`，随后返回暂停结果并发出 `run-paused`，事件携带 `StudioHumanInputPrompt`（`pauseId`、表单、字段、动作、默认值、过期时间、暂停前步骤）。
3. 持久化内容：规范化工作流快照、原始运行输入、完整恢复检查点（已执行输出/变量/步骤/已访问节点/顺序/token 用量/执行输入）、来源（`run` 或 `stream`）、开始时间。暂停记录位于 `<dataDir>/pauses/<pauseId>.json`。
4. 暂停时**不写运行历史**；`/run` 返回带 `paused` 的 `StudioRunResult`，`/run-stream` 不发 `run-end`。
5. 提交时先对暂停快照做动作/字段/选项校验；无效提交不消费暂停，可修正后重试。有效提交后删除暂停记录，防止重复恢复。
6. 从检查点继续：重新发出该节点的 `node-start`，提交生成节点输出，发出 `node-end`，再沿动作 id 对应的出线执行后续节点；最终发出 `run-end` 并在完成时写入一条历史。历史使用原开始时间，因此耗时包含等待人工的时间。
7. 后续再遇到人工介入节点会再次暂停并生成新的 `pauseId`；只有到达终端或失败时才写历史。
8. 暂停期间保存/修改工作流不会改变已暂停运行；恢复总是使用暂停时的快照。要使用新配置，需要放弃旧暂停后重新运行。

### 恢复 API

所有接口均为 `POST /workflow-canvas/<endpoint>`，body 为 `{ args: ... }`：

| endpoint | args | 返回 |
|---|---|---|
| `run` / `run-stream` | 原参数 | 到达人工介入时返回带 `paused` 的结果 / 发出 `run-paused` |
| `human-pending` | `{ id? }` | `{ appId, pauses }`；按应用过滤，已过期记录会被清理 |
| `human-resume` | `{ pauseId, actionId, values }` | `StudioRunResult`（可能再次带 `paused`） |
| `human-resume-stream` | `{ pauseId, actionId, values }` | NDJSON，续跑事件以 `run-end` 结束（或再次 `run-paused`） |
| `human-cancel` | `{ pauseId }` | `{ cancelled: true, pauseId }` |

`values` 是 `{字段名: 字符串}`；文件列表字段传 JSON 数组文本。`human-resume*` 的校验/过期错误走普通 JSON 错误信封；如果流已开始，错误以 `run-error` 事件返回。恢复期间客户端断开按 `RUN_CANCELLED` 处理。

## 4. 错误码与校验

| 错误码 | 场景 |
|---|---|
| `HUMAN_INPUT_INVALID` | 提交的动作不存在、字段缺失/非字符串/超长、单选值不在选项内、文件为空、文件列表不是字符串数组 |
| `HUMAN_INPUT_ACTIONS_REQUIRED` | 暂停或提交时动作列表为空 |
| `HUMAN_INPUT_OPTIONS_REQUIRED` | 单选字段没有选项 |
| `HUMAN_INPUT_FORM_INVALID` | 表单说明中的普通变量引用无法解析 |
| `HUMAN_INPUT_DEFAULT_INVALID` | 段落变量默认值无法解析 |
| `HUMAN_PAUSE_NOT_FOUND` | 暂停不存在、已恢复、已过期清理或被放弃（404） |
| `HUMAN_INPUT_EXPIRED` | 提交时已超过 `expiresAt`（410） |
| `HUMAN_PAUSE_INVALID` | 持久化记录/恢复检查点损坏或目标节点不匹配 |
| `HUMAN_INPUT_PREVIEW_UNSUPPORTED` | 预览「运行到此节点」或「仅运行节点」遇到人工介入节点 |
| `HUMAN_PAUSE_SAVE_FAILED` / `HUMAN_INPUT_UNAVAILABLE` | 持久化写入失败或运行未提供暂停支持（防御性） |

保存校验返回 `INVALID_WORKFLOW`：字段名/动作 id 非法或重复、保留动作 id、空标题、类型/样式不支持、超时越界、变量默认值不是单个引用等。工作流可以保存没有动作或没有字段的人工介入节点（便于导入后编辑）；动作不足在运行时以 `HUMAN_INPUT_*` 报错。

人工介入没有通用错误处理（不加入 `ERROR_HANDLING_NODE_KINDS`）；暂停前的错误会正常成为节点/运行错误，暂停后提交的校验错误不会写入历史。

## 5. 与 Dify Human Input 的差异

| 维度 | Dify | 本插件 |
|---|---|---|
| 表单字段 | paragraph / select / file / file-list | 同四种；文件字段为本地路径文本 |
| 字段默认值 | 常量或 selector，运行时解析 | 仅段落支持，常量或单个引用；单选为显式选择 |
| 单选选项 | 常量数组或变量 selector | 仅常量选项；变量选项导入 warning 并置空 |
| 动作 | `user_actions`，id 作为出线句柄 | 同；另拒绝保留 id `__timeout` |
| 超时 | `timeout` + `timeout_unit`，可沿 `__timeout` 分支继续 | 保存并执行过期校验；过期即失败，需重跑，不自动走超时分支 |
| 投递 | WebApp/Email/Slack/Teams 等 delivery_methods | 只在 Studio 运行面板提供本地表单，不投递外部渠道 |
| v2 | 收件人、消息模板、调试通道、表单/分支 | 表单、字段、动作、超时按 v1 表单导入；收件人/消息模板/调试通道忽略并 warning |
| 执行 | 可挂起后恢复 | 同；检查点持久化，支持刷新恢复与流式续跑 |
| 文件上传 | 文件变量/上传 | 本地路径字符串，不上传/复制文件 |
| 错误处理 | 取决于 Dify 版本 | 无容器通用错误处理 |

## 6. Dify DSL 映射

- 导入：接受 `human-input` 和 `human-input-v2`（后者映射为同一 Studio 节点并 warning v2 字段不迁移）。读取 `form_content`、`inputs`、`user_actions`、`timeout`、`timeout_unit`。
  - `inputs[].output_variable_name` → 字段名；`type` 支持 `paragraph`/`text-input`、`select`、`file`、`file-list`。
  - 段落 `default.type=variable` 的 selector 经现有引用转换（开始节点变量/`sys.query` → `{{input}}`）；常量文本经 `convertImportText`。
  - `option_source.type=constant` 的字符串数组 → 选项；变量选项 warning 后留空。
  - `user_actions[].id` → 动作 id，`title` → 标题（缺失用 id 并 warning），`button_style` → 样式；`__timeout` 跳过并 warning。
  - `delivery_methods` 不迁移并 warning；`timeout`/`timeout_unit` 映射并钳制，非法值 warning。
  - 人工介入出线按 `sourceHandle` 映射到动作 id；如果句柄是动作标题则按标题回退映射并 warning。
- 导出：写 Dify `human-input`（v1 表单字段/动作/超时），不写收件人、消息模板、投递渠道或 Studio 私有扩展。段落常量/变量默认值、单选常量选项、文件和文件列表占位字段都会写出；文件字段只写占位上传配置并 warning，Dify 侧需重配。
- `form_content` 的 `{{#$output.<name>#}}` 往返保留；普通引用转换为 Dify 语法。动作标题/id 与分支边保留。
- 该映射有损：投递、v2 渠道、变量单选选项、真实文件上传、超时分支和 Studio 的 `__rendered_content` 之外扩展语义不会完整往返。详见 [DIFY-DSL.md](./DIFY-DSL.md)。

## 7. 自动化测试

- `tests/human-input-smoke.mjs`（纳入 `npm run check`）：带字段/动作/超时的保存与加载；非法字段名/重复、保留动作 id、空标题、超时越界、嵌套在迭代体内的拒绝；`/run` 暂停且不写历史；`human-pending`；错误动作/缺字段/坏选项/坏文件列表不消费暂停；成功恢复（批准分支）；拒绝分支；流式暂停与续跑事件；两个连续人工介入节点；过期 410 与清理；预览/单节点拒绝；删除应用清理待处理暂停。
- `tests/dify-dsl-smoke.mjs`：human-input 导入（字段、变量默认值、选项、动作、超时、delivery/v2 warning、动作出线映射）、导出、文件占位 warning、往返、`human-input-v2` 兼容。
- 当前 `npm run check` 为 **32 个 smoke + 客户端 smoke**。

## 8. 真实 DSH 验证（2026-12-30）

在 DSH Desktop 0.4.0-rc.1 的真实 Studio 中运行临时工作流：

```
开始（input=请审核这份申请：材料齐全）
  → 人工审核（4 字段：comment 段落、decision 单选、attachment 文件、attachments 文件列表；
             默认值 comment={{input}}；选项 批准/拒绝；动作 approve=批准、reject=拒绝；超时 2 小时）
      ├─ 批准 → 批准输出（ok_comment/ok_decision/ok_action/ok_rendered）
      └─ 拒绝 → 拒绝输出（no_comment/no_action）
```

- 点击「运行」后停在 `人工审核`：画布节点显示等待标记，运行面板出现待处理表单，`comment` 预填开始输入，`decision` 显示「请选择…」，`attachment`/`attachments` 为空；动作按钮为「批准」「拒绝」「放弃等待」。
- 填写 `comment=界面审核：材料齐全，同意通过`，选择 `批准`，填 `attachment=C:/tmp/review.pdf`、`attachments=["C:/tmp/review.pdf"]`，点击「批准」后运行完成；输出：

```json
{
  "ok_comment": "界面审核：材料齐全，同意通过",
  "ok_decision": "批准",
  "ok_action": "批准",
  "ok_rendered": "人工审核任务\n\n请填写意见：\n界面审核：材料齐全，同意通过\n\n决定：批准\n\n附件：C:/tmp/review.pdf；清单：[\"C:/tmp/review.pdf\"]"
}
```

步骤为 `开始 → 人工审核 [批准] → 批准输出`，人工步骤显示 `人工审核 批准 0 ms`，历史新增 1 条。
- 再次运行，填 `comment=界面审核：附件缺失，退回`、选择 `拒绝`、点击「拒绝」后沿拒绝分支完成；输出为 `{"no_comment":"界面审核：附件缺失，退回","no_action":"拒绝"}`，步骤为 `开始 → 人工审核 [拒绝] → 拒绝输出`，历史变为 2 条。
- 刷新/重新加载后，待处理表单从持久化暂停记录恢复，字段默认值重新出现；放弃等待后显示「已放弃等待，本次运行未写入历史」，历史仍为 2 条，`pauses` 目录为空。
- 两次真实运行的 `ms` 分别为 78391 ms 和 14467 ms；这包含等待人工填写的时间（最终步骤的 0 ms 是人工节点本身的处理耗时）。
- 验证后恢复验证前数据：默认工作流 SHA-256 仍为 `0F22366D…`，`activeId=default`、`apps=2`、`runs/default=1`，无新增应用/暂停/历史；临时脚本与备份已清理。

## 9. 已知限制

- 仅顶层节点；迭代/循环体内不支持人工介入（`STUDIO_ITERATION_BODY_KINDS` 不包含该类型）。
- 无外部投递、无 v2 收件人/消息模板/调试通道；无 `__timeout` 自动分支；过期只能失败重跑。
- 所有字段必填；单选只能选配置的常量选项；文件字段只接收本地路径文本，不验证路径存在、不上传或读取文件。
- 一个动作最多一条出线；存在未连接出线的动作在未选中时可保存，选中时会报 `INVALID_GRAPH`。至少需要一条动作出线才能通过图校验。
- 运行面板一次只显示最新的待处理表单；同一应用存在多个待处理暂停时，其余可通过 API 或清理后恢复，UI 不提供切换列表。
- 暂停/恢复不重放已执行节点，但恢复使用暂停时的工作流快照；暂停期间编辑不会影响该次运行。运行历史只在最终完成/失败时写入，耗时包含人工等待。
- 子步骤/人工节点不提供逐 token 流式事件；等待期间没有后台超时定时器，过期在查询/提交时惰性检查。
- 取消等待只能通过「放弃等待」/`human-cancel`；没有跨删除应用的待处理迁移（删除应用会清理其暂停记录）。
- 无通用错误处理、默认值回退或 fail-branch；提交后下游节点仍可使用各自的重试/默认值。
