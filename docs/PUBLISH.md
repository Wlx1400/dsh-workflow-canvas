# PUBLISH — 发布为 DSH 工具 `workflow_canvas_run`

P2 发布：把已保存的工作流注册为一个 DSH Agent 工具，让 Agent 可以直接运行
`dsh-workflow-canvas` 中保存的工作流。**不新增任何外部 HTTP 接口**；工作流的创建、
编辑、删除仍只通过 `/workflow-canvas` 本地 API（仅供客户端半区使用，受同源校验
保护）。工具调用走 DSH 自身的工具管线，鉴权边界即 DSH Web/Agent 的外层鉴权。

## 注册方式

- `src/host/tool.ts` 导出 `registerWorkflowTool(ctx, config, store): () => void`，
  通过 `ctx.get('tools')`（回退 `ctx.tools`）取得工具服务并 `register(tool)`。
- `src/host/index.ts` 在 `apply` 中经 `ctx.effect(..., 'workflow-canvas: workflow tool')`
  注册，外层 try/catch + `logger.warn`：
  - `tools` 服务缺失或不支持 `register` → 警告并返回 noop（工具是可选能力）；
  - `register` 抛错（如重名）→ 警告并返回 noop；
  - 任何情况下都不阻断插件加载与本地 API。
- 注册返回的 disposer 会调用 DSH 的注销函数；disposer 自身失败会被吞掉，
  不影响插件卸载。

## 工具契约

- **name**：`workflow_canvas_run`。
- **description**：运行一个已保存的 DSH Workflow Canvas 工作流并返回最终输出；可按 id
  或精确名称选择，省略则运行当前激活工作流。
- **parameters**（`type:'object'`，`additionalProperties:false`）：
  - `workflow?: string` — 工作流 id 或精确名称（完全匹配、区分大小写）。
    省略 = 当前激活工作流；若尚未保存任何工作流 = 内置默认工作流（虚拟
    `default`，与 UI 首次打开一致，不落盘）。
  - `input?: string` — 传给 Start 节点的输入，覆盖其默认输入；省略 = Start
    节点默认输入。
- **output.schema**：`{ workflowId, workflowName, output, steps, ms }` 必填，
  可选 `usage: { inputTokens, outputTokens, totalTokens }`（整数）。
- **output.render**：单个 `{type:'text'}` 文本块，包含工作流名/id、最终输出、
  步数与耗时；有 usage 时附 token 行。输出为空显示 `(empty output)`。渲染文本
  有界：输出部分超过 4000 字符截断并加「…（已截断）」标记；结构化返回值中的
  `output` 保留完整最终输出。**工具结果不包含完整步骤明细**（只有步数计数）。
- **timeoutMs**：`600000`（10 分钟）。与 agent 节点的超时上限一致；普通 LLM
  节点另有独立的 `requestTimeoutMs`（默认 180 秒）。

## execute 行为

1. **参数校验**：args 必须为对象；`workflow` 若提供必须为非空字符串（两端
   空白会被去除后再匹配）；`input` 若提供必须为字符串。非法类型抛
   `INVALID_REQUEST`，由工具管线转为失败。
2. **只读解析**（`store.resolveSavedApp`，见下）；随后计时并调用
   `runWorkflow(ctx, config, workflow, input, undefined, { signal: exec.signal })`。
3. **取消**：`ToolRunContext.signal` 直接传给引擎——预先 abort 的 signal 在
   引擎入口即抛 `RUN_CANCELLED`（无节点事件、不调 LLM）；运行中 abort 在每个
   节点边界生效。
4. **运行历史（best-effort）**：成功记录 `result`，失败/取消记录
   `error: { message, code }` 后仍抛出原错误。`source` 固定为 `'run'`——
   **工具调用来源在历史中记为 run**（与本地 `/run` 相同；监控统计因此自动
   包含工具调用）。`input` 取实际生效输入（`args.input` 或 Start 默认）。
   记录失败（磁盘等）不影响工具返回。预校验失败（参数非法、工作流不存在）
   发生在解析阶段、没有 appId，因此**不记录**历史。
5. **返回值**：`{ workflowId, workflowName, output, steps, ms, ...(usage?) }`
   （JSON 安全对象）。

## 只读解析 `resolveSavedApp(reference?)`（storage.ts 新增）

- 按 **id 优先、其次精确 appName** 匹配 `index.json` 中的应用；找不到抛
  `工作流不存在：<ref>`（`APP_NOT_FOUND`）。
- **严格只读**：不写 `index.json`、不写工作流文件、**不改变 activeId**。
- BOM 容忍；index 缺失或损坏时从 `workflows/*.json` 重建**内存视图**
  （按文件名排序，第一个文件作为回退激活项；损坏的工作流文件仍列为条目，
  被引用时抛 `工作流文件损坏，无法运行「…」：<原因>`
  （`WORKFLOW_FILE_CORRUPT`）而不是误报不存在）。全程不写盘。
- 一个已保存工作流都没有时，返回内置虚拟默认工作流（`default`），与
  `loadApp` 的 `virtualDefault` 语义一致。
- 该辅助方法为只读新增，不改变 `loadApp`/`saveApp` 等既有语义。

## 限制

- 单工具覆盖所有已保存应用；没有按应用单独启用/停用或单独鉴权的能力
  （DSH 工具可见性由 Agent 工具根/preset 配置决定，需 Agent 的工具根可见
  `workflow_canvas_run` 才能被调用；本轮已在真实 Agent 中验证可见并可调用）。
- 工具结果不含完整步骤明细、不支持 preview/stopAt（调试请用客户端）。
- 工具调用在历史/监控中记为 `source:'run'`，无法与客户端 `/run` 区分。

## 验证

- `tests/tool-smoke.mjs`：注册形状与注销、省略/按 id/按名称运行、active 不变、
  input 覆盖与默认、空输出渲染、非法参数与未知工作流 reject、取消
  `RUN_CANCELLED`、历史（成功/失败/取消，source run）、usage、tools 服务
  缺失/不支持/register 抛错降级、既有本地 API 回归。
- 既有冒烟（host/run-history/monitor/stream/cancel/answer/dify-dsl、
  smoke-client）保持通过。

## 真实验证（2026-12-29，lead，DSH 0.4.0-rc.1）

- **工具可见性**：安装并重载插件后，`cordis_inspect` 的 `Tool.listTools` 返回当前 Agent 可调用工具，其中包含 `workflow_canvas_run`（description/parameters 与设计一致）。
- **Agent → 工具 → 工作流 端到端**（真实 DSH Agent 运行时 + 真实工具调用）：
  - 准备两个应用：`default` = `开始 → Agent → 回答`（Agent 任务要求调用 `workflow_canvas_run`，`workflow: 'wf-toolquick'`、`input: 'agent-tool-ok'`，并把工具 output 原样作为最终回答）；`wf-toolquick` = `开始 → 回答`（`答复：{{input}}`）；activeId 保持 `default`。
  - 在 Studio 点击运行 default：`运行完成`；Agent 步骤 **2344 ms**（模型 `qwen-token-plan-cn/deepseek-v4.1-flash`）；最终输出 **`答复：agent-tool-ok`**——Agent 成功调用工具并取回内层工作流输出；三个节点绿色 ✓，「历史 (1)」出现；截图 `docs/screenshot-publish-tool.jpg`。
  - 运行历史文件：`runs/default.json` 记录 `status=success, source=stream, input="请调用工具", output="答复：agent-tool-ok", ms=2346`；`runs/wf-toolquick.json` 记录 `status=success, source=run, input="agent-tool-ok", output="答复：agent-tool-ok", ms=1`——证明工具真实执行了目标工作流并写入历史/监控；`index.json` 的 `activeId` 仍为 `default`，验证只读解析不切换当前应用。
  - 验证后恢复默认工作流/index（SHA-256 `B147…CB0FF` 一致），移除测试应用文件、`runs/` 与临时脚本；界面重新加载并刷新历史为空。
- 未在真实环境验证：工具取消（Agent 取消时 signal 透传）在真实 Agent 中的表现；工具按**精确名称**解析在真实 Agent 中的调用（`tool-smoke` 覆盖）；多 Agent/preset 工具根可见性差异（本轮 current Agent 可见，标准 Agent 节点也可调用）。
