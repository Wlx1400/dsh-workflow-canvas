# 工具节点（Tool / DSH Agent 桥接）

## 1. 定位与 DSH 限制

DSH 没有“按 provider + tool_name 直接执行某个工具”的插件 API。工具由 DSH 的 Agent 工具循环调用，并经过权限、审批与沙箱管线；插件不能直接调用 `ToolDefinition.execute`，否则会绕过这些安全边界。

因此本插件的工具节点是 **DSH Agent 桥接**：节点把任务交给一个真实 DSH Agent，由 Agent 决定是否以及如何调用它可用的工具。它不是 Dify 工具市场/插件市场的替代品，不提供 Dify 的 `provider_id`、`tool_name`、凭据来源或工具参数 Schema 绑定。

## 2. 界面与配置

- 节点面板「模型」分组中的 **工具**（英文 **Tool**，画布标签 `TOOL`）。
- 新建节点默认 `prompt={{input}}`、`presetId` 留空（部署默认，通常为 `standard`）、`timeoutMs=180000`、无工具提示。
- Inspector 复用 Agent 桥接的字段：
  - **任务 / Prompt**：支持变量，默认 `{{input}}`；会作为用户消息发给 DSH Agent。
  - **System Prompt**：可选，渲染后注入为 Agent 作用域的 systemPrompt section。
  - **Agent Preset**：可选；留空使用部署默认。preset 决定可用工具范围与 Agent 行为，以本机安装为准。
  - **工作目录**：可选；留空使用 DSH 默认目录。Agent 的工具在此目录执行，缺失时自动创建。
  - **超时**：1000–600000 ms；默认 180000 ms。
  - **最大步数**：1–1000，软上限；超过后取消 Agent。
  - **模型覆盖**：provider/model 与推理强度；留空跟随 DSH 默认模型。
  - **工具提示（可选）**：一组工具名，逗号/换行分隔，最多 50 个。它只会追加到任务文本中作为提示，**不是强制白名单**；DSH 没有在此处按工具名限制 Agent 的 API。
- 节点底部提示：需要审批的工具调用会挂起，直到在对应会话中批准或在超时前取消；DSH 侧没有 Dify 的参数绑定。
- 工具提示下方显示 **当前宿主作用域可见工具（只读）**：来自 `ctx.tools.getAll()`，每个工具为一项可点击的名称（显示描述作为 title）。点击只会把名称加入/移出“工具提示”，不代表授权或强制限定。

> **清单范围**：该列表是选择工具时的辅助信息。真实 DSH 0.4.0-rc.1 中，插件作用域的 `ctx.tools.getAll()` 只返回当前作用域注册的条目（例如 `workflow_canvas_run`、`team_task_list` 等），**不包含** preset 运行时注入的内置工具（如 `pwsh`、`read`）。因此界面同时允许手动输入工具名，并明确提示“实际可用工具由所选 preset 决定”。插件不执行这些工具，也不根据清单做权限判断。

## 3. 执行语义

1. 解析任务模板（`{{input}}`、`{{#nodes.<id>.<field>#}}`、`{{#vars.<name>#}}`）。
2. 任务非空时，把非空工具提示追加为一段说明：
   ```
   [DSH 工具提示] 本任务建议优先尝试以下工具：pwsh、read。这只是提示，不构成强制限制；实际可用工具范围由所选 DSH Agent preset 决定。
   ```
3. 解析 System Prompt、preset、cwd、超时、步数、模型覆盖后，调用 `executeAgentNode`（与 Agent 节点共用同一执行链）。
4. Agent 通过 DSH 官方 `agents.create` / `followup` / `whenIdle` / `cancel` 运行；工具调用进入 DSH 的工具管线。节点支持运行取消信号透传。
5. 返回最后一个 assistant 文本作为主输出，并把 Agent 运行信息写入步骤 `fields`。

空任务（解析后为空）返回 `AGENT_NODE_TASK_EMPTY`（400）；工具提示不会单独构成任务。模板缺引用等错误在创建 Agent 之前返回（如 `VARIABLE_NOT_FOUND`）。

## 4. 输出与下游引用

主输出 `text` 为最终 assistant 文本。步骤字段（以及下游 `{{#nodes.<id>.<field>#}}`）：

| 字段 | 说明 |
|---|---|
| `sessionId` | DSH Agent 会话 ID |
| `preset` | 实际使用的 preset（存在时） |
| `provider` / `model` | 实际路由 |
| `steps` | 模型步数（`step/start` 计数） |
| `toolCalls` | 本轮观察到的 `tool/call` 次数 |
| `turnEndReason` | `turn/end` 的原因 kind，如 `completed` |
| `inputTokens` / `outputTokens` / `totalTokens` | 有 usage 时汇总；同时透传到运行结果 `usage` |

运行步骤的 `provider`/`model` 同步显示实际路由。工具节点与 Agent 节点使用同一套 `AGENT_*` 错误码；完整表见 [AGENT-NODE.md](./AGENT-NODE.md)。

## 5. 错误处理

工具节点与 LLM/HTTP/Code/Agent 一样支持 [错误处理](./ERROR-HANDLING.md)：

- 重试：仅对 408/429/5xx 等瞬时失败（含 `AGENT_CREATE_FAILED`、`AGENT_FACTORY_UNAVAILABLE` 等）；取消与 400 配置错误不重试。
- 默认值继续：`errorStrategy: 'default-value'`，默认 `text`（可用 `defaultErrorOutputs('tool')`）；失败后输出 `error_message`/`error_type` 并走正常出口。
- 异常分支：`errorStrategy: 'fail-branch'`，沿 `fail-branch` 出线继续；正常出口仍保留。
- 单节点运行支持重试/default-value，不执行异常分支（与其它节点一致）。

## 6. 与 Dify Tool 节点的差异

| 维度 | Dify Tool | 本插件工具节点 |
|---|---|---|
| 工具选择 | provider/tool_name + 工具市场 | 由 DSH Agent 依据任务与 preset 选择 |
| 参数绑定 | 动态参数 Schema（variable/mixed/constant） | 任务 Prompt + 工具提示；没有字段级参数绑定 |
| 凭据/授权 | `credential_source`、end_user_auth、复用节点等 | 由 DSH 宿主与工具自身管理；无插件级凭据模型 |
| 输出 | `text` / `files` / `json` 及 provider 扩展字段 | `text` + session/provider/model/steps/toolCalls/turnEndReason/usage |
| 安全边界 | Dify 工具运行时自行执行 | 只能经 DSH Agent 工具管线；不直接执行 `ToolDefinition` |

## 7. Dify DSL

- **导入**：Dify `tool` 节点仍会被跳过（删除节点与相关边，写入 `warnings` 与 `skippedNodes`）。Dify 的工具市场、provider/schema/授权语义无法安全迁移为 DSH Agent 桥接，不能静默改写成一个可能调用不同工具的节点。
- **导出**：Studio 工具节点导出为 **占位 Dify `tool` 节点**：`provider_id:'dsh-agent'`、`provider_type:'builtin'`、`provider_name:'DSH Agent'`、`tool_name:'agent'`、`tool_label:'DSH Agent (placeholder)'`、空 `tool_parameters`/`tool_configurations`、`tool_node_version:'2'`，并保留已启用的错误处理字段。任务 Prompt、System Prompt、preset、cwd、工具提示、模型覆盖不会回写；Dify 侧必须重新配置真实工具、参数与凭据，否则无法运行。导出时写入 warning。
- 往返不保证可运行；详见 [DIFY-DSL.md](./DIFY-DSL.md)。

## 8. 自动化测试

- `tests/tool-node-smoke.mjs`（纳入 `npm run check`）：宿主工具清单与描述、模板（输入/vars/节点引用）、System Prompt、preset/cwd/模型覆盖、多步工具调用统计与 usage 透传、End 命名输出引用、默认 Prompt 回退、空任务与缺引用前置失败、瞬时失败重试后 default-value、fail-branch、规范化边界（超时/步数/非数组与超量工具提示）以及保存/加载。
- `tests/dify-dsl-smoke.mjs`：Dify `tool` 导入跳过（既有断言）；Studio 工具节点导出占位字段、错误处理透传与 warning。
- 该两项已纳入 `npm run check`（**32 个 smoke + 客户端 smoke**）。

## 9. 真实 DSH 验证（2026-12-30）

在 DSH Desktop 0.4.0-rc.1、默认 preset `standard` 下，以临时工作流 `开始 → 工具 → 输出` 验证：

- 工具节点：`cwd=F:\分区1\tool-verify-dir`（隔离测试目录，内含 `alpha.txt`、`beta.txt`、`gamma.txt`），`timeoutMs=120000`、`maxSteps=10`、工具提示 `pwsh`；Prompt 要求只读列出当前目录文件名，不创建/修改/删除文件。
- 运行结果：**成功**，输出 `文件名：alpha.txt，beta.txt，gamma.txt`；验证目录仍只有 3 个文件、无新增子目录。
- 运行步骤（来自 `runs/tool-test.json`）：`provider=qwen-token-plan-cn`、`model=deepseek-v4.1-flash`、`steps=2`、`toolCalls=1`、`preset=standard`、`turnEndReason=completed`、`sessionId=a52379b6-fc29-49ec-a767-0554c6fc5ff8`，耗时 3249 ms；usage `18174 in / 89 out / 37335 total`，与运行结果一致。
- DSH 会话日志（解压 `session.v4.jsonl.zstd`）：1 条 `tool/call`（name=`pwsh`，command=`Get-ChildItem -File | Select-Object -ExpandProperty Name | Sort-Object`）、1 条 `tool/result`（`alpha.txt\r\nbeta.txt\r\ngamma.txt\r\n`，`isError=false`）、2 条 `step/start`、1 条 `turn/end`（`completed`）。
- 真实宿主界面核验：画布渲染 `TOOL / 执行工具` 与预览、Inspector 显示桥接说明、Prompt、preset、cwd、步数、工具提示输入框、工具清单与输出字段说明；`ctx.tools.getAll()` 的插件作用域列出 10 个工具（如 `workflow_canvas_run`、`team_task_list`），其中不含 preset 注入的 `pwsh`，故清单仅作辅助且提示“实际以 preset 为准”。
- 验证过程中发现并修复了一个真实界面问题：`nodeTypes` 未注册 `tool` 导致节点首次打开时被 React Flow 以默认节点绘制成空白小框；补注册后重新构建、重载并完成上述运行。
- 验证后已恢复验证前的工作流数据（默认工作流 SHA-256 回到 `ECBC91B0…`，`activeId=default`、`apps=1`、`runs=1`），并清理临时工作流与测试目录。

## 10. 已知限制

- 不是按名称调用指定工具：Agent 可能选择其它工具或不调用工具；`allowedTools`/工具提示不具强制力。
- 不提供 Dify 的 provider/tool_name、凭据来源、参数 Schema 与 `files`/`json` 输出绑定；要精确调用某个工具，需要 DSH 宿主未来提供受管工具执行入口。
- 每次运行会创建真实 DSH Agent 会话并可能产生真实工具副作用（读写文件、执行命令等）；请把 Prompt、preset、cwd 与权限设置视为执行配置，而非纯文本配置。
- 需要审批的工具调用会挂起至批准或超时；在无人值守调用（如 `workflow_canvas_run`）中需特别留意。
- 工具清单是插件作用域的只读列表，可能缺少 preset 注入/运行时注册的工具；界面不会据此限制或授权工具。
- Dify `tool` 导入跳过，导出为不可运行占位；与 Dify 工具不存在往返等价。
