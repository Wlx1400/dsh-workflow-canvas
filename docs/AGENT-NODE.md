# Agent 节点（DSH 官方 Agent 运行时）

`src/host/agent-node.ts` 导出 `executeAgentNode(options): Promise<AgentNodeResult>`，
为工作流画布提供**真正的 Agent 节点**：一次节点运行 = 一个由 DSH 官方 agent-loop
驱动的真实 Agent（带工具循环、权限/审批/沙箱机制），运行结束返回最终 assistant 文本。

当前状态：**已接入 `nodes.ts` 执行器与画布（Agent 节点），并在真实 DSH 0.4.0-rc.1 中完成一次带工具调用的端到端运行验证**（见 §9）；fake-ctx 冒烟测试 15 例通过。

---

## 1. 可行性结论

**可行，且无需父 Agent。** 证据（DSH 0.4.0-rc.1，运行安装于
`E:\DeepSeek\resources\app.asar\dsh\`，经 read 工具与 Electron-as-Node 运行时取证）：

| 事实 | 证据位置 |
|---|---|
| `ctx.agents.create()` 不检查 initiator/父 Agent；工厂缺失才报 `no agent factory registered` | `@deepseek-ai/dsh-agent/src/index.ts`（`create()` → `requireFactory()` → `start()`；全文无 initiator 校验；`currentInitiator()` 仅用于归因，返回 `undefined` 不报错） |
| agent-loop 工厂只要求调用方 fiber 活跃 + `sessionData.create` | `@deepseek-ai/dsh-agent-loop/src/index.ts`（`startAgent()`/`acquireSessionData()`；`ownerCtx.fiber.assertActive()`） |
| 回合驱动自行把新 Agent 设为 initiator，工具/审批在该上下文运行 | `dsh-agent-loop/src/agent.ts`（`wakeDriver`: `loopCtx.agents.withInitiator(this, () => this.kick())`） |
| `agent.followup()` 是官方投递通道（GUI 同路径）；idle 后 `whenIdle()` 收敛 | `dsh-agent-loop/src/agent.ts`（`followup`→`send(msg,'next-turn',true)`；`whenIdle` 等待 activityDone）；`dsh-api-session-controller/src/commands.ts:407` |
| 官方 GUI 创建会话的完整范式：`agents.create({ meta:{cwd,agentPreset}, setup: mount preset })` | `dsh-api-session-controller/src/agent.ts`（`createAgent()`/`composeAgent()`） |
| preset 解析/绑定：`agentPresets.resolve(id?)`（缺省用部署默认）、`mount(agentCtx, id)` | `dsh-agent-preset-registry/src/index.ts`；运行时 cordis_inspect 服务契约确认两方法存在 |
| 部署默认 preset 为 `standard`，roster 含 standard/chat/ptc/minimal/cordis | `@deepseek-ai/dsh-web-app/cordis.patch.yml:713-716`（`agent-preset-registry` 配置 `default: standard`）；`dsh-web-app/presets/*.patch.yml` |
| 回合终态/文本/usage 全部来自会话日志：`turn/end.reason.kind`、`assistant/message`（含 `usage`）、`step/start`、`tool/call` | `@deepseek-ai/dsh-session/src/types.ts`（SessionEventMap）；cordis_inspect `agents` 契约同源确认 |
| 无 provider/model 时回合直接失败 → 必须创建前解析模型路由 | `dsh-agent-loop/src/agent.ts` `preStep()`（`has no provider/model` 抛错） |
| `dispose()` 只停驱动/注销/脱离内存注册表，**持久化日志保留** | `dsh-agent-loop/src/index.ts` teardown；`dsh-session-store/src/index.ts`（`detachEntered` 仅 `store.delete`，不触磁盘） |

**阻塞点（未采用路线的原因）：** `ctx.subagents.startActivation` 要求 `parent` 是
`agents.get(id)` 返回的同一 live Agent，否则 `UNAUTHORIZED`（Visual-Workflow 在
DSH 0.3.0-rc.3 的取证，0.4.0 语义一致）。host 插件 HTTP 上下文没有父 Agent；
为此再造一个临时父 Agent 属于多余层级，故不采用（见 §4）。

## 2. 公共 API

```ts
export interface AgentNodeOptions {
  ctx: { get(name: string): unknown }   // 与其他节点一致的 DSH 服务解析入口
  config?: StudioHostConfig             // 可选；模型路由回退用
  task: string                          // 必填、非空白：交给 Agent 的用户任务
  systemPrompt?: string                 // 可选：注入为 agent 作用域系统提示词段（字面文本）
  agentPreset?: string                  // 可选：preset id；缺省 = 部署默认（本部署为 standard）
  provider?: string; model?: string; reasoningEffort?: string  // 模型覆盖
  cwd?: string                          // 可选：工作目录（自动 mkdir，写入会话 header）
  timeoutMs?: number                    // 硬超时；默认 180s，clamp [1s, 600s]
  maxSteps?: number                     // 可选：模型步数软上限（超限经官方 cancel 中止）
  signal?: AbortSignal                  // 外部取消（工作流取消）
}

export interface AgentNodeResult {
  text: string            // 最后一个非空 assistant 消息文本
  sessionId: string       // Agent/会话 id（会话像普通对话一样持久化）
  provider: string; model: string; reasoningEffort?: string
  preset?: string         // 无 preset roster 时缺席
  usage?: ModelCallUsage  // 回合内各步 token usage 求和
  steps: number; toolCalls: number
  turnEndReason: string   // 'completed' | 'max-tokens' | ...
}
```

### 错误码（全部为 `StudioError`，含 `code`/`status`）

| code | status | 场景 |
|---|---|---|
| `AGENT_NODE_TASK_EMPTY` | 400 | task 缺失/空白 |
| `AGENT_SERVICE_UNAVAILABLE` | 503 | `ctx.agents` 缺失或运行时接口不完整 |
| `AGENT_FACTORY_UNAVAILABLE` | 503 | agent-loop 工厂未注册 |
| `AGENT_PRESET_NOT_FOUND` | 404 | preset 不存在（`agent-preset/not-found`） |
| `AGENT_PRESET_UNAVAILABLE` | 503 | 无默认 preset / preset 损坏 / mount 失败 |
| `NO_MODEL` | 503 | 无任何可用模型路由（复用 `llm.ts` 的解析链） |
| `AGENT_CWD_FAILED` | 400 | 工作目录无法创建 |
| `AGENT_CREATE_FAILED` | 502 | 创建失败（其他） |
| `AGENT_TIMEOUT` | 504 | 超时（经官方 `cancel({kind:'hook'})` 中止） |
| `AGENT_CANCELLED` | 500 | 外部 signal 取消 |
| `AGENT_STEP_LIMIT` | 500 | 超过 `maxSteps` 软上限 |
| `AGENT_TURN_FAILED` | 502 | 回合 `error` 终态（无 provider code 时的兜底） |
| `AGENT_TURN_ABORTED` / `AGENT_TURN_BLOCKED` | 500 | 回合被中止 / pre-step 被拒 |
| `AGENT_NO_TURN` | 502 | 未观察到 `turn/end` |
| 透传 provider code | 502 | 回合 `error` 终态携带 LLM failure code 时直接透传 |

### 生命周期（每次调用）

1. 校验 task → 解析 `agents`/`agentPresets` 服务 → 解析模型路由
   （节点覆盖 > `agentDefaultModel` > 插件 config > catalog，复用 `llm.ts`）→
   解析 preset（`resolve()`，失败即抛，**不创建任何会话**）。
2. `agents.create({ agentOptions, meta:{cwd?, agentPreset?}, setup, signal })`。
   `setup`（未发布窗口）内：自定义系统提示词经 `agentCtx.systemPrompt.section()`
   注册为 agent 作用域段（`interpolate:false`，order 10300 置尾）；
   `agentPresets.mount(agentCtx, presetId)` 绑定 preset 修订——与官方
   `ApiSessionAgentController.composeAgent` 同范式。
3. `agent.followup({ id, role:'user', content:[{type:'text',text:task}], source:{kind:'user'} })`
   提交任务（官方通道，GUI 同路径）；记录发送前 `session.seq` 偏移。
4. `agent.whenIdle()` 与 超时/外部取消/步数监视 竞态；中止一律走官方
   `agent.cancel({kind:'hook', reason})`。
5. 从日志偏移读取事件：定位最后一个 `turn/end` → 按 `reason.kind` 分类 →
   提取该回合最后一个非空 assistant 文本、usage 求和、`step/start`/`tool/call` 计数。
6. `finally` 中 `handle.dispose()`（停驱动、注销、脱离内存注册表；持久化日志保留）。

## 3. 依赖的 DSH 服务（全部运行时 `ctx.get`，零编译期依赖）

- `agents`（`AgentRegistry.create`，dsh-agent）——工厂由 `dsh-agent-loop` 注册。
- `agentPresets`（`AgentPresetRegistry.resolve/mount`，dsh-agent-preset-registry）——可选；
  缺失时按"无 preset 组合"运行（仅全局工具，通常为空；结果中 `preset` 缺席）。
- `systemPrompt`（经 `agentCtx.get('systemPrompt')`，agent 作用域注册段）——仅当提供
  `systemPrompt` 时需要。
- `agentDefaultModel` / `llm`（模型路由解析，复用 `llm.ts`）。
- 会话事件词汇：`turn/end`、`assistant/message`、`step/start`、`tool/call`（dsh-session）。

## 4. 备选路线（未采用原因）

| 路线 | 结论 |
|---|---|
| `subagents.startActivation`（Visual-Workflow 路线） | **要求 live 父 Agent**（`agents.get(spec.parent.id) !== spec.parent` → UNAUTHORIZED）。host HTTP 上下文无父 Agent；需先造临时父 Agent，层级冗余。适合"编排树"，不适合独立节点执行。 |
| 继续用 `ctx.llm.stream` 一次性调用（现 `llm` 节点） | 无工具循环，正是本节点要补足的能力；且 `finish.reason.kind === 'tool-calls'` 时现有实现直接报 `TOOL_CALLS_UNSUPPORTED`。 |
| `dsh-sdk-*` / ACP | 面向外部进程/客户端协议，引入序列化边界与额外部署面，不如进程内 registry 直接。 |
| 自拼工具循环 | 违反 fail-closed 要求（绕过 DSH 权限/审批/沙箱），明确禁止。 |

## 5. 权限 / 审批 / 工作区 / 会话行为

- **权限与审批**：Agent 在 DSH 官方权限体系内运行。需要审批的工具调用会让 Agent
  `agent/paused`（回合挂起），节点**等待不绕过**：审批请求出现在该会话的 GUI 聊天中，
  用户可在节点运行期间于 GUI 批准；无人批准则 `timeoutMs` 后以 `AGENT_TIMEOUT` 失败。
  本部署 `permission-presets` 默认 `danger-full-access`（approval: never），但实现
  不依赖该配置——任何审批策略下都 fail closed。
- **沙箱**：工具的文件/命令边界由 DSH sandbox/permission 决定（与 GUI 会话一致），
  节点不额外放宽。
- **工作区（cwd）**：提供 `cwd` 时自动 `mkdir -p` 并写入会话 header；缺省时由
  `workingDirectory` 服务回退到部署 `defaultDirectory`（dsh-working-directory）。
- **会话可见性**：创建的会话经 `sessions.enter/announce` 进入运行时注册表，像普通
  对话一样被持久化（与 GUI 会话同一存储）。`dispose()` 后 Agent 注销、会话脱离
  内存注册表，但**持久化日志保留**——运行轨迹可在 GUI 会话历史中审计（是否在侧栏
  继续列出待 GUI 验证，见 §7）。插件卸载会级联清理其创建的 Agent（工厂所有权）。

## 6. 已知限制

1. **无原生步数上限**：agent-loop 没有 per-agent iteration cap；`maxSteps` 是 500ms
   轮询日志的软护栏（经官方 cancel 中止），非精确边界。
2. **最终文本口径**：取回合内最后一个非空 assistant 消息（Dify 式"最终回答"）；
   中间步骤的 assistant 文本不入输出（日志中完整保留）。
3. **usage 口径**：各步 `assistant/message.usage` 求和；字段仅在该步上报时出现。
4. **单轮任务**：一次调用 = 一个回合。多轮续跑需 `agents.resume(sessionId)`
   （未实现；如需"节点内多轮"应扩展为 resume 同会话）。
5. **preset 缺失降级**：无 `agentPresets` 服务时按无 preset 运行（无工具、无人设），
   结果 `preset` 缺席——这是文档化降级，不是错误。
6. **并发**：每次调用独立 Agent/会话，互不共享上下文；同一工作流多节点并行 = 多会话。
7. `installModelSelection`（模型切换提示）未注入——它只添加"model changed"提示段，
   非必需（官方 controller 注入它是为了 GUI 体验）。

## 7. 真实接入注意事项与验证步骤

### 接入（lead 侧）

- `nodes.ts` 增加 `agent` 执行器：`executeAgentNode({ ctx, config, task: 模板渲染后的
  任务文本, systemPrompt, agentPreset, provider/model/reasoningEffort, cwd, timeoutMs, maxSteps })`，
  返回 `{ text, fields: { sessionId, provider, model, steps, toolCalls, ... } }`。
- `shared/workflow.ts` 节点数据字段建议：`kind:'agent'`、`prompt`（任务，支持 `{{input}}`
  等模板）、`systemPrompt`、`presetId`、`provider/model/reasoningEffort`、`cwd`、
  `timeoutMs`、`maxSteps`。
- **不需要** `agentPresets.mount` 的额外手工处理：`executeAgentNode` 已在 setup 内完成
  （这是官方 controller 的同款做法）。**不需要**对工具调用/审批做额外处理：全部走
  DSH 官方机制。
- HTTP 端点超时注意：agent 运行可达分钟级，run 端点的超时/心跳需 ≥ `timeoutMs`。

### GUI 验证步骤（安装后）

1. 安装/启用插件后，在 Studio 建一个最小工作流：`start → agent → end`，
   agent 节点任务填「列出当前目录的文件并总结」，preset 留空（= standard）。
2. 运行；预期：节点返回 assistant 文本；DSH 侧栏/会话历史出现新会话（含工具调用
   轨迹）；会话标题由官方 title 插件生成。
3. 验证审批路径：把 permission preset 临时切到 `ask` 档，给一个会触发写文件审批的
   任务；预期节点挂起、GUI 该会话出现审批请求；批准 → 节点完成；不批准 →
   `AGENT_TIMEOUT`。
4. 验证取消：运行中取消工作流 → `AGENT_CANCELLED`，会话日志出现 `turn/end aborted`。
5. 验证错误码：preset 填不存在的 id → `AGENT_PRESET_NOT_FOUND`；断网/错模型 →
   透传 provider code。
6. 观察 `dispose` 后会话是否仍列在侧栏（持久化日志应保留；若侧栏只列 live 会话
   属预期行为，记录即可）。

## 8. 测试状态

- `tests/agent-node-smoke.mjs`（fake ctx，esbuild 打包源码后经 data: URL 导入）：
  组合（preset mount/系统提示词段/模型路由）、多步回合文本与 usage 口径、
  空任务/无服务/无工厂/preset 不存在/无默认 preset/无模型/预取消、超时、外部取消、
  步数上限、回合 error/blocked 分类、无 roster 降级、dispose——**全部通过**
  （bundled node v24.22.3）。
- `tsc --noEmit` 通过。
- 未验证（需真实 DSH）：真实 agent-loop 端到端、审批挂起/批准、GUI 会话呈现、
  cwd 工具边界、`whenIdle` 在审批等待期间的实际行为。

## 9. 真实运行验证（2026-12-29，lead）

- 接入：`src/host/nodes.ts` 新增 `agent` 执行器（渲染 task/systemPrompt 模板 → 调用 `executeAgentNode` → 输出 `text` + fields `sessionId/provider/model/steps/toolCalls/turnEndReason/usage`）；`src/shared/workflow.ts` 增加 `agent` 节点与 `presetId/cwd/maxSteps/timeoutMs` 字段；Client 增加 Agent 节点（模型分组面板、AGENT 徽标、Inspector：任务 Prompt / System Prompt / preset / 工作目录 / 超时 / 最大步数 / 模型说明）。
- 真实 GUI：工作流 `开始 → Agent → 结束`；Agent 任务为「用 shell 工具只读列出当前目录最多 3 个文件/文件夹并总结」；preset 留空、cwd 留空、timeout 180s。
  - 结果：运行完成；Agent 步骤耗时 **3269 ms**，模型 `qwen-token-plan-cn / deepseek-v4.1-flash`；输出为一句中文总结（列出 `plugin-manager`、`node_modules`、`cordis.patch.yml`，并说明未修改文件）。
  - 会话：新建持久化会话 `a6164d85-f5f4-4d66-8235-a63b685c4ba2`（`~/.dsh/sessions/_no-cwd/<id>/session.v4.jsonl.zstd`，41 KB）；解压日志确认 **tool/call = 1、tool/result = 1**，实际调用 `pwsh` 执行 `Get-ChildItem`/`Select-Object`，`assistant/message = 2`、`turn/end = 1`。
  - 默认 cwd 观察：未指定 cwd 时，Agent 的工具运行在 DSH 默认目录（本机为 `C:\Users\wlx20\.dsh\profiles\desktop`），而非某个代码仓库；用于编程任务时应在 Agent 节点填写目标仓库路径（`cwd`）。
  - 验证后恢复 default 已保存工作流；创建的 Agent 会话按设计保留（可在 DSH 会话列表中查看/删除）。
- 仍未真实验证：工具审批挂起/批准（本机默认 `danger-full-access`，未触发审批）、超时/取消、preset 错误；这些由 fake-ctx 测试覆盖。

## 10. Agent 模型覆盖 UI（2026-12-29 追加）

- Client Inspector 的 Agent 节点新增与 LLM 相同的模型覆盖下拉（按 provider 分组，首项「DSH 默认模型（跟随设置）」）与「推理强度（可选）」输入；末尾模型卡片显示生效模型，说明文字改为「Agent 节点支持节点级模型与推理强度覆盖；未设置时跟随 DSH 默认模型」。Host 侧 `nodes.ts` 已把节点 `provider/model/reasoningEffort` 传入 `executeAgentNode`（`agent-node-smoke` 的模型路由用例覆盖）；`workflow.ts` 归一化保留这三项。
- 真实 GUI 验证（临时 `开始 → Agent → 结束`，未运行）：
  - 选中 Agent 节点，Inspector 出现「模型」下拉（当前值「DSH 默认模型（跟随设置）」）、提示文本、「推理强度（可选）」输入与生效模型 `qwen-token-plan-cn / deepseek-v4.1-flash · high`；
  - 展开模型下拉，无障碍树列出 22 个模型项（如 `DeepSeek-V4.1-Flash (deepseek-flash)`、`DeepSeek-V4-Pro`、`DeepSeek V4 Pro 0813`、`GLM-5.1/5.2/5.3/5.4`、`Kimi K2.6/K2.7 Code/K3.1 Pro`、`Qwen3.6–3.8`、`Qwen4 Max`、`qwen4-35b-a3b` 等），说明选项来自 DSH 当前模型目录；
  - 截图：`docs/screenshot-agent-model.jpg`；验证后恢复默认工作流（数据未保存任何 UI 修改）。
- 未在 GUI 实际运行：选择非默认模型后运行 Agent（未额外创建 Agent 会话）；Host 模型路由与覆盖参数由 `tests/agent-node-smoke.mjs` 覆盖，默认模型 Agent 端到端已在 §9 验证。

## 11. 真实取消路径验证（2026-12-29 追加）

- 场景：临时工作流 `开始 → Agent → 回答`；Agent 任务「请使用 shell 工具运行命令 Start-Sleep -Seconds 30，等它完成后只回答 DONE。不要执行其他操作」；preset/cwd 留空，timeout 180s。
- 操作：运行约 16.8 s 后点击运行面板「停止运行」。
  - 界面：错误 banner「运行已取消」；开始绿色 ✓、Agent 红色描边 + `!`、回答无标记；「历史 (1)」；工具栏恢复「运行」。
  - 运行历史：`runs/default.json` 记录 `status=error, source=stream, input="开始长时间任务", ms=16852, error.code=RUN_CANCELLED, error.message=运行已取消`，无 `result`。
  - DSH 会话（`~/.dsh/sessions/_no-cwd/28acfb48-2d4e-4207-b50d-a6fc8a6ae1a7/session.v4.jsonl.zstd`，新建）日志证据：
    - `job/registered`：`kind=pwsh`, `label="Start-Sleep -Seconds 30"`, `toolCall.callId=call_00_GDwHNzyXegvwxKYrnl1f6130`；
    - `job/settled`：`status="killed"`, `cause="kill"`（子进程被终止）；
    - `tool/result`：`content=[{type:'text', text:'Error: tool call aborted'}]`, `isError=true`, `error={name:'AbortError', code:'ABORTED'}`；
    - `turn/end`：`reason={kind:'aborted', reason:{kind:'hook', reason:'workflow-canvas workflow cancelled'}}`。
  - 结论：停止按钮 → `/run-stream` 断连 → Host AbortSignal → `executeAgentNode` 官方 `agent.cancel()` 全链路生效，Agent 工具循环被中止、正在运行的 `pwsh` 子进程被 kill、会话回合以 `aborted(hook)` 收敛，历史记为 `RUN_CANCELLED`。截图：`docs/screenshot-agent-cancel.jpg`。
- 验证后恢复默认工作流/index（SHA-256 `B147…CB0FF` 一致）并移除 `runs/` 与临时脚本；该 Agent 会话按设计保留。
- 仍未真实验证：工具审批挂起/批准（本机默认 `danger-full-access` 未触发）、preset 错误（fake-ctx 覆盖）；Agent 超时真实路径见 §12。

## 12. 真实超时路径验证（2026-12-29 追加）

- 场景：临时工作流 `开始 → Agent → 回答`；Agent 任务「请使用 shell 工具运行命令 Start-Sleep -Seconds 20，等它完成后只回答 DONE…」；`timeoutMs = 3000`，preset/cwd 留空。
- 运行结果（不人工干预）：
  - 约 3.2 s 后 `运行完成` 未出现，运行面板错误 banner：**「节点「Agent」失败：Agent 执行超时（AGENT_TIMEOUT）」**；画布开始绿色 ✓、Agent 红色 `!`、回答无标记；「历史 (1)」。
  - `runs/default.json`：`status=error, source=stream, input="开始超时任务", ms=3190, error.code=AGENT_TIMEOUT, error.message="节点「Agent」失败：Agent 执行超时"`，无 `result`。
  - DSH 会话 `721ad3a5-5e98-4e22-8a4c-be33096418f8` 日志：pwsh job `Start-Sleep -Seconds 20` → `job/settled status="killed", cause="kill"`；`turn/end reason={kind:'aborted', reason:{kind:'hook', reason:'workflow-canvas agent node timeout'}}`。
  - 结论：`timeoutMs` 到点后 Agent 被官方 `agent.cancel()` 中止，工具子进程被 kill，回合以 `aborted(hook)` 收敛，节点以 `AGENT_TIMEOUT` 失败并写入历史。截图：`docs/screenshot-agent-timeout.jpg`。
- 验证后恢复默认工作流/index（SHA-256 `B147…CB0FF` 一致），移除 `runs/` 与临时脚本；该 Agent 会话按设计保留。
- 仍未真实验证：工具审批挂起/批准（本机 `danger-full-access` 未触发）；preset 错误由 fake-ctx 覆盖；超时错误文本未包含具体 ms 值（仅 code/概述）。
