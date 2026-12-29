# LLM 节点（对齐 Dify 文档，Block A）

日期：2026-12-29
依据：Dify 文档《[大语言模型](https://docs.dify.ai/zh/self-host/use-dify/nodes/llm.md)》（用户提供 2026-12-29 版本）。

本文件记录 **LLM 节点逐块复刻的第一块**：多角色提示词、DSH 支持的模型参数、推理内容分离与流式输出、Dify DSL 映射与兼容策略。结构化输出、错误重试/回退、上下文与引用、跨节点模型配置、Jinja2、文件/视觉、记忆等列在「尚未完成」。

## 1. 已实现（Block A）

### 1.1 有序多角色提示消息

- 数据字段 `promptMessages: [{ role: 'system' | 'user' | 'assistant', text }]`（`src/shared/workflow.ts`）。
- Inspector 用消息编辑器替代原来的 System Prompt + Prompt 两个文本框：
  - 每条消息可选角色，支持上移/下移/删除；
  - 底部 `+ 系统`、`+ 用户`、`+ 助手` 添加消息；至少保留一条消息；
  - 每条消息支持 `{{input}}`、`{{#nodes.<id>.<field>#}}`、`{{#vars.<name>#}}` 模板变量；
  - 最多 64 条消息，单条最长 32,000 字符；执行时跳过空白消息；全部为空时报 `LLM_PROMPT_EMPTY`。
- 兼容旧工作流：`promptMessages` 不存在时，仍将旧的 `systemPrompt` + `prompt` 折叠为 system + user 消息；在 UI 中首次编辑/增删消息后自动转成 `promptMessages` 并清空旧字段。旧节点无需迁移即可继续运行。
- Host 将消息转换成 DSH 的 durable message（`id` 为一次性 UUID；system 的 source 为 `system-prompt`，assistant 的 source 为该次解析出的 provider/model，user 的 source 为 `user`），按顺序放进 `GenerateOptions.messages`。旧单提示词路径保持原有 `options.system + RequestUserInput` 形状。
- 画布 LLM 节点副标题改为显示最后一条 user 消息（旧的 `prompt` 字段不再作为唯一显示来源）。

### 1.2 模型与参数

- 沿用节点级模型覆盖（provider/model 下拉，留空跟随 DSH 默认模型）与 `reasoningEffort`。
- 新增 `maxTokens`（输出 token 上限），透传到 DSH `GenerateOptions.maxTokens`；0/非法值在归一化时丢弃。
- `temperature`（0–2）与 `reasoningEffort` 继续透传。
- **当前不可用**（在 UI 中不提供，Dify DSL 导入时给 warning 并忽略）：
  - `top_p`、`frequency_penalty`、`presence_penalty`：DSH `GenerateOptions`/`LlmCallControls` 未暴露这些字段；
  - `stop`：DSH 接口有 `GenerateOptions.stop`，但本环境默认的 `pi-ai` 适配器明确拒绝（实测报 `llm-pi-ai does not support GenerateOptions.stop（UNSUPPORTED_OPTION）`），因此不提供该控件，避免运行时失败；
  - 预设（精确/平衡/创意）：依赖上述未暴露参数，暂未实现；
  - 旧 `provider/model` 覆盖与 Dify 模型配置的差异不变（Dify 的 model 对象不导入，导出用 `dsh-default` 占位）。
- 将 `temperature` / `max_tokens` / `reasoning_effort` 在 Dify DSL 的 `completion_params` 中双向映射；对 `stop`、`top_p` 等未支持参数在导入时逐个 warning。

### 1.3 推理内容分离与流式输出

- DSH 原生的 `reasoning-delta`（以及 `block-end` 的 reasoning block 兜底）始终被捕获，写入 `reasoning_content` 输出字段，不会混入 `text`。
- 新增节点开关 **启用 `<think>` 推理标签分离**（`separateReasoning`）：
  - 开启：`text` 流中的 `<think>…</think>` 内容被剥离到 `reasoning_content`；支持多个 think 块、跨 chunk 截断的标签、未闭合 think 块（结束时按 reasoning 输出）；标签本身不进入 `text`；
  - 关闭（默认）：`<think>…</think>` 原样保留在 `text` 中；DSH 原生 reasoning 仍然单独输出（这是与 Dify「关闭时 reasoning_content 为空」的一处有意差异：DSH 已经原生分层，不丢弃原生 reasoning）。
- 新增流式事件 `node-reasoning`（`{ type, at, nodeId, delta }`），与 `node-token` 并列；Host 在 LLM 节点执行时通过 `onReasoningDelta` 发出。事件顺序仍为 `run-start → node-start → (node-token | node-reasoning)* → node-end → run-end`。
- UI 实时运行面板在文本输出上方显示「推理过程」区（`.wfc-run-reasoning`），随 `node-reasoning` 增量更新；完成后可在步骤 `fields` 中看到 `reasoning_content`。
- `reasoning_content` 作为 LLM 节点输出变量向下游暴露：`{{#nodes.<llm_id>.reasoning_content#}}`；Inspector「可用变量」中会列出该字段。
- 运行历史同样保存步骤字段；通用字段截断规则（32k）仍然生效。

### 1.4 Dify DSL 映射

- 导入 `prompt_template` → `promptMessages`：保留 system/user/assistant 的顺序与重复次数；`{{#sys.query#}}`、`{{#<node>.<field>#}}` 等引用照旧转换为本引擎语法。
  - `role="tool"` 等未知角色丢弃并 warning；
  - Jinja2 条目（`edition_type: "jinja2"` 或只有 `jinja2_text`）跳过并 warning（Jinja2 引擎尚未实现，不把 Jinja 源码冒充普通文本）。
- 导入 `model.completion_params`：`temperature`、`max_tokens`（或 `maxTokens`）、`reasoning_effort`、`reasoning_format`（`separated` → `separateReasoning: true`）；`stop`、`top_p`、`frequency_penalty`、`presence_penalty` 等 warning 后忽略。
- 导出：用有效消息（`promptMessages` 或折叠后的旧字段）生成 `prompt_template`；`completion_params` 输出 temperature、max_tokens、reasoning_effort；模型仍为 `dsh-default` 占位并 warning。`reasoning_format` 未导出（避免给 Dify 节点数据引入未验证字段）。
- Agent 节点的 `prompt_template` 处理保持旧逻辑（system/user 合并）。

## 2. 验证

### 2.1 自动化

- 新增 `tests/llm-node-smoke.mjs`；`package.json` 的 `check` 增加该套件。全部 15 个 smoke + client smoke + `tsc` + 构建通过。
- 覆盖：
  - 4 条不同角色消息的顺序、角色、模板替换、durable message id/source 与 `promptMessages` 优先于旧字段；
  - `temperature`、`maxTokens`、`reasoningEffort` 透传；
  - 空提示词 → `LLM_PROMPT_EMPTY`，不调用模型；
  - 原生 reasoning + 跨 chunk `<think>` 标签的流式分离、`node-reasoning`/`node-token` 事件、`reasoning_content` 字段；
  - 关闭开关时标签保留在文本、原生 reasoning 仍单独捕获；
  - `reasoning_content` 下游模板变量；
  - 保存/加载后的消息与数值归一化（未知角色丢弃、maxTokens 取整）。
- 更新 `tests/dify-dsl-smoke.mjs` 的 prompt 角色/参数/Jinja2/不支持参数断言。

### 2.2 真实 DSH（0.4.0-rc.1 Desktop）

- 临时工作流 `LLM Block A 验证`：`开始(input=blue) → LLM → 结束`；LLM 节点：
  - 消息：system（要求一词回答）→ user(`My favorite color is {{input}}.`) → assistant(`Understood.`) → user(`What is my favorite color? Answer with one word.`)；
  - `temperature: 0`、`maxTokens: 64`、`separateReasoning: true`、provider/model 留空（使用 DSH 默认 `qwen-token-plan-cn / deepseek-v4.1-flash`）。
- 真实运行（最终构建）：**成功**，输出 `Blue`，507 ms；运行历史 `steps[llm].fields.reasoning_content` 长度 76（DSH 原生 reasoning，已被捕获并单独存储）；`usage.totalTokens=88`。截图：[screenshot-llm-node.jpg](./screenshot-llm-node.jpg)。
- 过程中真实发现的限制：首次运行时带 `stopSequences` 的请求被 `pi-ai` 适配器以 `UNSUPPORTED_OPTION` 拒绝；据此移除了 stop 控件并记录在 §1.2，而不是保留一个运行时报错的参数。
- 验证后恢复默认工作流与运行历史（default SHA-256 `ECBC91B0…` 一致），测试工作流文件已移除。

## 3. Dify 文档覆盖矩阵

| Dify LLM 文档功能 | 状态 | 说明 |
|---|---|---|
| 模型选择（已配置供应商） | 部分/沿用 | DSH 模型目录下拉 + provider/model 覆盖；不是 Dify 的供应商配置体系 |
| 温度、`max_tokens` | 已实现 | 透传 DSH；温度范围 0–2 |
| 核采样 top_p / 频率惩罚 / 存在惩罚 | 未实现 | DSH LLM 接口未暴露 |
| stop 序列 | 未实现 | DSH 接口有但默认 `pi-ai` 适配器拒绝，已从 UI 移除 |
| 预设（精确/平衡/创意） | 未实现 | 依赖未暴露参数；后续可退化为温度预设 |
| 跨节点共享模型配置（环境变量 LLM 类型） | 未实现 | 需工作流级环境变量系统（Block E） |
| 系统/用户/助手多角色 | 已实现 | 可增删、排序、混合多条；变量替换 |
| 简单完成模型文本续写 | 不支持 | 当前按 chat messages 运行；DSH 路由均为对话模型 |
| 上下文变量（RAG 引用） | 未实现 | 现可手动引用知识检索节点的 `text`/`sources`；专门 context + citations 待做（Block D） |
| 结构化输出（可视化/JSON Schema/AI 生成） | 未实现 | Block B：DSH 无原生 response_format，可做提示词回退 + 校验 |
| 记忆（Chatflow 多轮） | 不适用/未实现 | 本插件是 workflow 模式；Dify 文档也将其限定为 Chatflow |
| 文件/视觉（多模态、图片细节） | 未实现 | 需要文件变量/附件输入（Block F） |
| Jinja2 模板 | 未实现 | 导入时 warning 跳过；后续可引入模板引擎（Block F） |
| 流式结果 | 已实现 | 文本 `node-token`；新增推理 `node-reasoning` |
| 推理标签分离（`<think>`，`reasoning_format`） | 已实现 | 原生 reasoning 始终单独；`<think>` 由开关控制 |
| 错误重试/回退（最大次数、间隔、退避、默认值/备用模型/错误路由） | 未实现 | Block C |

## 4. 下一块建议

按对 LLM 节点实用性的影响排序：

1. **Block B：结构化输出** —— JSON Schema 文本编辑 + 可视化字段编辑（基础版）、Schema 注入提示词、容错 JSON 解析与 Schema 校验、`structured_output` 输出字段、失败错误码；DSH 无原生 response_format 时采用 Dify 的「模型不支持」回退方式。
2. **Block C：错误处理** —— retry（次数/间隔/退避）、备用模型回退、默认值回退；错误路由需要引擎增加错误边支持。
3. **Block D：上下文与引用** —— context 选择器、把知识检索 sources 与 LLM 输出关联、引用/来源展示。
4. **Block E：跨节点共享模型配置** —— 工作流环境变量（含 LLM 类型）+ 节点模型字段的变量模式。
5. **Block F：Jinja2、文件/视觉** —— 需评估模板引擎与附件输入；记忆（Chatflow）在本插件 workflow 模式下暂不适用。

## 5. 给后续开发的约束

- 不引入 `@deepseek-ai/*` 编译期依赖；全部 DSH 能力通过 `ctx.get(...)` 结构契约解析。
- 模型消息通过 `ctx.llm.stream()` 发送；不要绕过 DSH LLM 服务直接调用提供商。
- 每次运行只读当前 `ctx.llm` 能力；不要假设 `GenerateOptions` 的字段都被当前适配器接受（`stop` 即反例）。
- 现有旧字段 `systemPrompt`/`prompt`、`/run` 兼容性与历史数据必须保持。
