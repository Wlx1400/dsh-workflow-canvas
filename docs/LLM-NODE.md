# LLM 节点（对齐 Dify 文档，Block A/B/C/D + AI 生成 + 模型变量 + Jinja2 + 视觉）

日期：2026-12-29
依据：Dify 文档《[大语言模型](https://docs.dify.ai/zh/self-host/use-dify/nodes/llm.md)》（用户提供 2026-12-29 版本）。

本文件记录 LLM 节点逐块复刻的进度：

- **Block A（2026-12-29）**：多角色提示词、DSH 支持的模型参数、推理内容分离与流式输出、Dify DSL 映射与兼容策略；
- **Block B（2026-12-29）**：结构化输出（JSON Schema / 可视化字段编辑、提示词回退、JSON 解析与 Schema 校验、`structured_output` 输出与顶层字段变量、Dify DSL 映射）。
- **Block C（2026-12-29）**：错误处理——重试（最大次数/间隔/指数退避）、默认值回退、异常分支、`error_message`/`error_type` 输出、流式 `node-retry`、Dify DSL 映射；同时覆盖 HTTP/Code/Agent 的同类能力。
- **Block B 补充（2026-12-29）**：AI 生成结构化输出 Schema（见 §8）。
- **Block E（2026-12-29）**：跨节点共享模型配置——环境变量 LLM 类型与节点模型变量模式（见 §9）。
- **Block F 部分（2026-12-30）**：Jinja2 提示模板——按消息切换 Jinja2、输入变量映射、Nunjucks 渲染与 Dify DSL 往返（见 §10 与 [JINJA2.md](./JINJA2.md)）。
- **Block D（2026-12-30）**：上下文与引用——`context` 变量、`{{#context#}}` 注入、知识检索 `result` 别名与 `citations` 来源展示、Dify DSL 映射（见 §11 与 [CONTEXT-CITATIONS.md](./CONTEXT-CITATIONS.md)）。
- **Block F 部分（2026-12-30）**：视觉——本地图片路径经 DSH 附件服务转为图片内容块附加到 user 消息（见 §12 与 [VISION.md](./VISION.md)）。

文件变量/上传、记忆等仍列在后续 Block。

## 1. 已实现（Block A）

### 1.1 有序多角色提示消息

- 数据字段 `promptMessages: [{ role: 'system' | 'user' | 'assistant', text }]`（`src/shared/workflow.ts`）。
- Inspector 用消息编辑器替代原来的 System Prompt + Prompt 两个文本框：
  - 每条消息可选角色，支持上移/下移/删除；
  - 底部 `+ 系统`、`+ 用户`、`+ 助手` 添加消息；至少保留一条消息；
  - 每条消息支持 `{{input}}`、`{{#nodes.<id>.<field>#}}`、`{{#vars.<name>#}}` 模板变量；
  - 每条消息可切换 **Jinja2** 模板模式（编辑 `jinja2Text`），并按需配置 `jinja2Variables` 映射；详见 §10；
  - 可通过 `context` 变量把上游文本/知识检索结果注入 `{{#context#}}`；详见 §11；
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
  - Jinja2 条目（`edition_type: "jinja2"` 或只有 `jinja2_text`）保留为 `editionType: 'jinja2'` + `jinja2Text`；`jinja2_text` 源码不转换；`prompt_config.jinja2_variables` 转成 `jinja2Variables` 映射（见 §10）。
- 导入 `model.completion_params`：`temperature`、`max_tokens`（或 `maxTokens`）、`reasoning_effort`、`reasoning_format`（`separated` → `separateReasoning: true`）；`stop`、`top_p`、`frequency_penalty`、`presence_penalty` 等 warning 后忽略。
- 导出：用有效消息（`promptMessages` 或折叠后的旧字段）生成 `prompt_template`；Jinja2 消息带 `edition_type: 'jinja2'` 与 `jinja2_text`，映射写到 `prompt_config.jinja2_variables`；`completion_params` 输出 temperature、max_tokens、reasoning_effort；模型仍为 `dsh-default` 占位并 warning。`reasoning_format` 未导出（避免给 Dify 节点数据引入未验证字段）。
- Agent 节点的 `prompt_template` 处理保持旧逻辑（system/user 合并）。

## 2. 验证

### 2.1 自动化

- 新增 `tests/llm-node-smoke.mjs`、`tests/llm-structured-output-smoke.mjs`、`tests/error-handling-smoke.mjs`、`tests/environment-variables-smoke.mjs`、`tests/jinja2-smoke.mjs`、`tests/context-citations-smoke.mjs` 与 `tests/vision-smoke.mjs`；`package.json` 的 `check` 增加这些套件。全部 21 个 smoke + client smoke + `tsc` + 构建通过。
- 覆盖：
  - 4 条不同角色消息的顺序、角色、模板替换、durable message id/source 与 `promptMessages` 优先于旧字段；
  - `temperature`、`maxTokens`、`reasoningEffort` 透传；
  - 空提示词 → `LLM_PROMPT_EMPTY`，不调用模型；
  - 原生 reasoning + 跨 chunk `<think>` 标签的流式分离、`node-reasoning`/`node-token` 事件、`reasoning_content` 字段；
  - 关闭开关时标签保留在文本、原生 reasoning 仍单独捕获；
  - `reasoning_content` 下游模板变量；
  - 保存/加载后的消息与数值归一化（未知角色丢弃、maxTokens 取整）。
- 更新 `tests/dify-dsl-smoke.mjs` 的 prompt 角色/参数/不支持参数断言，并增加 Jinja2 消息与 `prompt_config.jinja2_variables` 往返断言。
- 结构化输出覆盖（见 §6）：提示词注入、围栏/散文中的 JSON 解析、嵌套对象/数组/枚举/边界/附加字段校验、`structured_output` 与顶层字段、下游变量引用、`MISMATCH`/`INVALID`/`SCHEMA_INVALID` 错误、旧 systemPrompt/prompt 路径、保存/加载归一化；Dify DSL 的 `structured_output_enabled`/`structured_output.schema` 往返断言。
- 错误处理覆盖（见 §7 / [ERROR-HANDLING.md](./ERROR-HANDLING.md)）：重试成功/上限/关闭、`node-retry` 事件、固定与指数退避、default-value（LLM/HTTP/Code 与 error 字段）、fail-branch 路由/成功回退/缺边校验、单节点回退、保存归一化；Dify DSL 的 retry/error/default/fail-branch 往返。
- AI 生成 Schema 覆盖（见 §8）：提示词与参数透传、围栏解析、规范化、`$ref` 拒绝、坏输出与空描述。
- 模型变量覆盖（见 §9 / [MODEL-VARIABLES.md](./MODEL-VARIABLES.md)）：共享 provider/model、completion 参数覆盖节点参数、无 completion 参数时节点参数回退、缺失变量错误、保存/归一化；Dify DSL 环境变量与 `model_selector` 往返。
- Jinja2 覆盖（见 §10 / [JINJA2.md](./JINJA2.md)）：循环/条件/过滤器、JSON 数组与对象映射、普通/Jinja2 消息混用、严格未定义与语法错误（400 且不调用模型）、保存/加载、非法变量名保存校验；Dify DSL `edition_type`/`jinja2_text`/`prompt_config.jinja2_variables` 往返。
- 上下文与引用覆盖（见 §11 / [CONTEXT-CITATIONS.md](./CONTEXT-CITATIONS.md)）：知识检索 `result` 上下文注入、citations 与 sources 关联、普通上游值、字面模板不递归、禁用上下文、旧字段路径、缺失引用错误、保存/加载；Dify DSL `context.variable_selector` 与知识检索 `result` 往返。
- 视觉覆盖（见 §12 / [VISION.md](./VISION.md)）：本地图片经 fake 附件服务转成 DSH 图片块、附加位置、无 user 消息追加、旧字段路径、禁用路径、附件/文件/格式错误、保存/加载；Dify DSL `vision` 导入/导出 warning。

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
| 跨节点共享模型配置（环境变量 LLM 类型） | **已实现（仅 LLM 类型）** | **Block E**：应用级模型变量面板；LLM Inspector 变量模式；多个节点按名称引用共享 provider/model 与 completion 参数；Dify DSL `environment_variables` + `model_selector` 映射。string/number/secret 环境变量与 Agent 变量模式未实现（见 [MODEL-VARIABLES.md](./MODEL-VARIABLES.md)） |
| 系统/用户/助手多角色 | 已实现 | 可增删、排序、混合多条；变量替换 |
| 简单完成模型文本续写 | 不支持 | 当前按 chat messages 运行；DSH 路由均为对话模型 |
| 上下文变量（RAG 引用） | **已实现（文本上下文 + 引用字段）** | **Block D**：LLM Inspector 上下文开关/变量/占位符插入；`{{#context#}}` 注入普通消息与旧字段；知识检索 `result` 别名与 `citations` 来源字段；运行面板引用来源；Dify DSL `context.variable_selector` 往返。文件/多模态上下文未实现（见 [CONTEXT-CITATIONS.md](./CONTEXT-CITATIONS.md)） |
| 结构化输出（可视化/JSON Schema/AI 生成） | **已实现（可视化基础版/JSON Schema/AI 生成）** | **Block B + AI 生成补充**：JSON Schema 文本 + 基础可视化字段编辑、提示词回退、容错 JSON 解析与 Schema 校验、`structured_output`/顶层字段输出、AI 自然语言生成 Schema 均已实现；嵌套字段可视化与原生 response_format（DSH 未提供）、模型能力标记未做 |
| 记忆（Chatflow 多轮） | 不适用/未实现 | 本插件是 workflow 模式；Dify 文档也将其限定为 Chatflow |
| 视觉/图片（多模态、图片细节） | **已实现（本地图片路径，DSH 附件服务）** | **Block F 部分**：LLM Inspector 视觉开关/本地图片路径/detail；运行时经 `ctx.attachments.saveImage` 生成附件并作为 DSH 图片内容块附加到最后一条 user 消息；文本模型由 DSH 降级为占位文本；错误码 `LLM_VISION_*`。Dify 文件变量/upload/任意文件内容块未实现（见 [VISION.md](./VISION.md)） |
| Jinja2 模板 | **已实现（Nunjucks 方言）** | **Block F 部分**：按消息切换 Jinja2、输入变量映射与重命名同步、循环/条件/常用过滤器、JSON 数组/对象自动解析、`LLM_JINJA2_RENDER_ERROR`、Dify DSL `edition_type`/`jinja2_text`/`prompt_config.jinja2_variables` 映射；与 Python Jinja2 的差异及限制见 [JINJA2.md](./JINJA2.md) |
| 流式结果 | 已实现 | 文本 `node-token`；新增推理 `node-reasoning` |
| 推理标签分离（`<think>`，`reasoning_format`） | 已实现 | 原生 reasoning 始终单独；`<think>` 由开关控制 |
| 错误重试/回退（最大次数、间隔、退避、默认值/备用模型/错误路由） | **已实现（默认值/异常分支/重试/退避）** | **Block C**：`retry_config`（含 `exponential_backoff`）、`default_value`、`error_strategy=fail-branch` 与异常出口；独立「备用模型」字段在 Dify 0.10.0 中不存在，可用异常分支连接另一个 LLM 节点实现（见 [ERROR-HANDLING.md](./ERROR-HANDLING.md)） |

## 4. 下一块建议

按对 LLM 节点实用性的影响排序：

Block C 已完成（见 §7）。按剩余功能对 LLM 节点实用性的影响排序：

1. **Block D：上下文与引用** —— 已完成（见 §11）。
2. **Block E：跨节点共享模型配置** —— 已完成（见 §9）。
3. **Block F 剩余：文件变量/上传** —— Jinja2 见 §10、视觉见 §12；Dify 启动文件变量、运行前上传与通用文件内容块仍待实现；记忆（Chatflow）在本插件 workflow 模式下暂不适用。
4. **Block B 后续**：可视化嵌套对象/数组编辑、原生结构化输出（需 DSH 适配器提供 response_format）。
5. **更远的 Dify 对齐**：Question Classifier、Parameter Extractor、Tool、Iteration/Loop、Document Extractor、List Operator 等节点；以及 Chatflow 专属的记忆/对话变量。

## 5. 给后续开发的约束

- 不引入 `@deepseek-ai/*` 编译期依赖；全部 DSH 能力通过 `ctx.get(...)` 结构契约解析。
- 模型消息通过 `ctx.llm.stream()` 发送；不要绕过 DSH LLM 服务直接调用提供商。
- 每次运行只读当前 `ctx.llm` 能力；不要假设 `GenerateOptions` 的字段都被当前适配器接受（`stop` 即反例）。
- 现有旧字段 `systemPrompt`/`prompt`、`/run` 兼容性与历史数据必须保持。

## 6. Block B：结构化输出（2026-12-29）

### 6.1 配置与界面

- 数据字段（`src/shared/workflow.ts`）：`structuredOutputEnabled?: boolean`、`structuredOutputSchema?: string`（JSON Schema 文本，≤100,000 字符；归一化保留）。
- LLM Inspector 新增「启用结构化输出」：
  - **字段**页：基础可视化编辑器，编辑根对象的顶层字段（字段名、类型 string/number/integer/boolean/object/array/enum、必填、描述、枚举值）；支持添加/删除字段，保留根上的其它 JSON Schema 关键字。
  - **JSON Schema** 页：直接编辑 JSON Schema 文本（等价的 Schema 源），实时显示 JSON 解析错误。
  - 启用且 Schema 为空时自动填入一个 `{"type":"object", ...}` 的默认 Schema；关闭后保留 Schema 文本供再次启用。
  - 根为 object 且 `properties` 为对象时字段页可用；否则提示切到 JSON Schema 页。嵌套对象/数组的内部结构请在 JSON Schema 页编辑。
  - 这是 Dify 文档「可视化编辑器 / JSON Schema」两页的基础版；AI 生成见 §8。
- Prompt 回退：DSH 无原生 `response_format`，启用后运行时会自动在消息最前面插入一条 system 指令（要求只返回符合给定 JSON Schema 的 JSON），或在旧 `systemPrompt` 前拼接同样指令。Schema 本身不会导出到 Dify DSL。

### 6.2 运行与错误处理

- 新增 `src/host/structured-output.ts`：
  - `parseStructuredOutputSchema`：解析并检查 Schema 对象（类型、properties、required、items、additionalProperties、enum、组合关键字等），失败 → `LLM_STRUCTURED_OUTPUT_SCHEMA_INVALID`（400，不调用模型）；
  - `parseStructuredOutput`：从模型输出中接受纯 JSON、json 代码围栏、或散文中的一个 JSON 值（平衡括号扫描），逐个候选解析并校验；
  - 校验支持 `type`、`properties`、`required`、`additionalProperties`（false 或子 Schema）、`items`/`additionalItems`、`enum`/`const`、`minItems`/`maxItems`/`uniqueItems`、`minLength`/`maxLength`/`pattern`、`minimum`/`maximum`/`exclusive*`/`multipleOf`、`minProperties`/`maxProperties`、`allOf`/`anyOf`/`oneOf`/`not`；其它 JSON Schema 关键字（如 `$ref`）未实现，请使用上述子集。
  - 不合法 JSON → `LLM_STRUCTURED_OUTPUT_INVALID`（502）；不符合 Schema → `LLM_STRUCTURED_OUTPUT_MISMATCH`（502），错误信息带 JSON 路径（如 `$.sentiment`）和缺失必填/额外字段等细节。
- 成功后：`text` 输出替换为**规范化 JSON**（无围栏/散文）；`fields.structured_output` = 同一 JSON 字符串；顶层字段额外展开为 `structured_output.<key>`（字符串直接输出，其它类型为 JSON 文本），供 `{{#nodes.<id>.structured_output.<key>#}}` 引用；嵌套结构请使用 `structured_output` JSON 或 Code 节点解析。
- `reasoning_content` 仍独立捕获；`text` 为校验后的 JSON，不含推理内容。流式阶段仍逐 token 推送原始模型输出（可能含围栏），节点完成后以校验结果为准。
- 若模型输出不合格，节点失败，不写 `node-end`，运行历史记录失败；**不自动重试**（重试/回退留给 Block C）。

### 6.3 Dify DSL

- 导入：`structured_output_enabled: true` 且 `structured_output.schema` 为对象 → `structuredOutputEnabled: true` + `structuredOutputSchema`（pretty JSON 文本）；启用但缺 schema、或 schema 存在但未启用时 warning 忽略。
- 导出：启用且 Schema 合法对象 → `structured_output_enabled: true` + `structured_output: { schema }`；Schema 为空/非法 JSON/非对象时 warning 忽略。其它 Schema 关键字原样保留。
- 明确保留但未实现的 Dify structured output 能力：原生 `response_format`（DSH 无）、模型「不支持」标记（DSH 模型目录无该能力元数据）；AI 生成 Schema 已在 §8 实现。

### 6.4 验证

- 自动化：`tests/llm-structured-output-smoke.mjs`（提示词注入顺序与 system 合并、带围栏/散文 JSON 解析、嵌套对象/数组/枚举/边界/附加字段校验、`structured_output` 与顶层字段输出、下游模板变量、`MISMATCH`/`INVALID`/`SCHEMA_INVALID` 错误、无效 Schema 不调用模型、旧字段路径、保存/加载归一化）；`dify-dsl-smoke` 增加 `structured_output_enabled`/`structured_output.schema` 往返；共 16 个 smoke 通过。
- 真实 DSH 0.4.0-rc.1：临时工作流 `LLM 结构化输出验证`（`开始 → LLM → 结束`；消息要求对产品反馈返回 sentiment/confidence/summary，`structuredOutputEnabled=true`、`separateReasoning=true`、`maxTokens=300`）运行成功：777 ms，`qwen-token-plan-cn/deepseek-v4.1-flash`；最终输出规范化 JSON `{"sentiment":"positive","confidence":0.98,"summary":"User loves the product, praising its speed and reliability."}`；运行历史 `fields` 含 `reasoning_content`（87 字符）、`structured_output` 及 `structured_output.sentiment/confidence/summary`；`usage.totalTokens=313`。界面验证：字段页显示 3 个字段并可切换到 JSON Schema 页；点击「+ 添加字段」新增 `field4` 并标脏；随后重载丢弃未保存修改。
- 验证后恢复默认工作流/索引/历史（default SHA-256 `ECBC91B0…` 一致），移除测试应用与临时脚本。截图：[screenshot-structured-output.jpg](./screenshot-structured-output.jpg)。

## 7. Block C：错误处理（2026-12-29）

完整说明、DSL 字段、限制与截图见 **[ERROR-HANDLING.md](./ERROR-HANDLING.md)**；这里记录 LLM 节点相关摘要：

- **Inspector**：新增「失败时重试」（最大 1–10 次、间隔 100–5000ms，可选指数退避乘数/最大间隔）与「异常处理策略」（中断 / 使用默认值继续 / 走异常分支）。LLM/Agent 默认值含 `text`；HTTP 默认值含 `text`/`status`/`headers`（对应 Dify `body`/`status_code`/`headers`）；Code 可手动添加输出字段。
- **运行**：最多重试 `maxRetries` 次；只重试 408/429/5xx 等可恢复错误，取消与 400 配置错误不重试。重试耗尽后按策略：
  - `default-value`：默认值成为节点输出（`text` 作为 `{{input}}`），同时输出 `error_message`/`error_type`，沿普通出口继续；
  - `fail-branch`：节点底部出现橙色 `error` 出口；失败时沿该出口继续，错误字段与错误信息传给下游；成功时仍走普通 `out`。
  - 节点步骤带 `retries` 与 `fallback`；运行面板显示「重试 N」「默认值」「异常分支」标记；失败分支节点在画布上标红，运行整体仍继续。
- **流式**：新增 `node-retry` 事件（`attempt`/`maxRetries`/`delayMs`/`error`）；一个节点仍只有一次 `node-start`；Client 收到后清空该节点失败尝试的 token/推理内容。取消会中断重试等待。
- **Dify DSL**：双向映射 `retry_config`（`retry_enabled`/旧 `enabled`、`max_retries`、`retry_interval`、`exponential_backoff`）、`error_strategy`、`default_value` 与 `fail-branch` 出线。Dify 0.10.0 的 Graphon 引擎只使用固定间隔；插件按文档/DSL 实现了退避块，这属于对当前 Dify 引擎的增强。
- **备用模型**：Dify 0.10.0 没有独立的「备用模型」字段；推荐用 `fail-branch` 连接另一个 LLM/Agent 节点实现（不同 provider/model）。本插件不另造不兼容字段。
- **自动化**：新增 `tests/error-handling-smoke.mjs`，`dify-dsl-smoke` 增加 retry/error/default/fail-branch 往返；共 17 个 smoke + client smoke + `tsc` + 构建通过。
- **真实 DSH**：临时工作流中主 LLM 使用 default-value、备用 LLM 使用 fail-branch，两者都指向不存在的 provider 并开启 1 次重试；运行成功（223 ms），两个 LLM 的 `retries=1`、`fallback` 分别为 `default-value`/`fail-branch`，`error_type=NO_ADAPTER`；最终输出 `default=REAL-FALLBACK; error=NO_ADAPTER; message=LLM 调用失败：no adapter registered for provider "invalid-provider-blockc"`。界面已验证默认值编辑器、重试开关/数值、异常策略、橙色异常出口与连线、画布状态标记和步骤标记。截图：[screenshot-error-handling.jpg](./screenshot-error-handling.jpg)、[screenshot-error-handling-steps.jpg](./screenshot-error-handling-steps.jpg)、[screenshot-fail-branch.jpg](./screenshot-fail-branch.jpg)。验证后恢复默认数据（default SHA-256 `ECBC91B0…` 一致）。
- **限制**：独立备用模型字段未实现（见上）；无逐次重试日志详情；`error_type` 为插件错误码；默认值在插件内部按字符串传递；文件类型默认值 `array[file]` 仅文本保留；仅运行节点不执行异常分支。

## 8. Block B 补充：AI 生成 Schema（2026-12-29）

对应 Dify 文档结构化输出的第三种配置方式「AI 生成」。需求由用户用自然语言描述，经 DSH 当前解析出的 LLM 生成 JSON Schema，再回填到「JSON Schema」/「字段」两个编辑器。

- **界面**：LLM Inspector 的结构化输出区新增第三个页签「AI 生成」；包含需求描述输入、生成按钮、错误/生成中状态与提示。请求使用当前节点的 provider/model/推理强度/温度/maxTokens（未指定时由 DSH 默认模型与默认参数接管）；成功后自动切到「JSON Schema」页并标记未保存，可直接继续修改或切到「字段」页调整顶层字段。生成会替换当前 Schema，失败时保留原值。
- **Host 端点**：`POST /workflow-canvas/generate-schema`；`args: { description（必填，≤8000 字符）, provider?, model?, reasoningEffort?, temperature?, maxTokens? }` → `{ schema, provider, model }`。默认 `temperature=0.2`、`maxTokens=2000`；只调用 `ctx.llm.stream()`，不绕过 DSH。描述为空/过长返回 400 `LLM_SCHEMA_GENERATION_INVALID_REQUEST`，不调用模型。生成/解析/校验失败统一为 502 `LLM_SCHEMA_GENERATION_FAILED`。
- **提示与安全**：系统提示限定输出为一个 draft-07 子集 JSON Schema（根 object、properties、required、additionalProperties:false；禁用 `$ref`/`$defs`/`$schema`/format 等）；用户描述被明确当作数据规格而非格式指令。最终 Schema 仍经过本地校验，不能执行插件不支持的 Schema。
- **规范化**：生成结果经容错 JSON 解析（纯 JSON/代码围栏/散文）后：
  - 根必须 `type=object` 且有 `properties` 对象；
  - 拒绝任何 `$ref`；
  - `required` 缺失时补 `[]`，并过滤掉不在 `properties` 中的字段名、去重；
  - `additionalProperties` 强制为 `false`（与 Dify 可视化编辑器模型一致）；
  - 最终再走 `parseStructuredOutputSchema`，确保与运行时校验使用同一子集。
- **自动化**：扩展 `tests/llm-structured-output-smoke.mjs`（未新增套件，仍为 17 个 smoke）：AI 端点提示词与参数字段透传、代码围栏解析、生成 Schema 规范化、`$ref` 拒绝、坏输出 502、空描述 400 且不调用模型。全量 smoke + client smoke + `tsc` + 构建通过。
- **真实 DSH**：在默认工作流 LLM 节点（`qwen-token-plan-cn/deepseek-v4.1-flash`）上临时启用结构化输出，切到「AI 生成」，输入「从产品评论中提取：sentiment（positive/negative/neutral）、confidence（0 到 1 的数字）、summary（简短中文摘要）」并生成；真实模型返回合法 Schema：三个字段均带中文 `description`，`sentiment` 含 enum，`confidence` 有 0–1 边界，`summary` 有长度限制，`required` 含三项，`additionalProperties=false`。界面自动切到 JSON Schema 并显示结果；切到「字段」页显示 3 个字段且可编辑。未保存，重新加载后恢复默认工作流；`default.json` SHA-256 `ECBC91B0…` 不变、`runs=1`。截图：[screenshot-ai-schema.jpg](./screenshot-ai-schema.jpg)（AI 生成页）、[screenshot-ai-schema-result.jpg](./screenshot-ai-schema-result.jpg)（生成结果 JSON Schema）、[screenshot-ai-schema-fields.jpg](./screenshot-ai-schema-fields.jpg)（字段页）。
- **限制**：生成质量依赖模型，需要用户复核；提示要求不使用 `$ref`/`$schema`/format 等，其中 `$ref` 会被拒绝，`$schema`/format 等未知关键字在运行期不生效；AI 生成只覆盖根 object 的顶层字段可视化，嵌套结构仍用 JSON Schema 页编辑；不保存生成历史/提示词；覆盖当前 Schema 时没有独立确认（可重新加载放弃或手工改回）。

## 9. Block E：模型变量 / 环境变量 LLM 类型（2026-12-29）

完整说明见 **[MODEL-VARIABLES.md](./MODEL-VARIABLES.md)**。摘要：

- **数据**：`StudioWorkflow.workflow.environmentVariables` 保存 LLM 类型环境变量（id/name/valueType/value：provider/model/mode/completionParams）；LLM 节点用 `modelSelector: ['env', 变量名]` 引用。变量名唯一且符合 Dify 命名规则。
- **界面**：工具栏「模型变量」打开面板，可新建（按当前 DSH 默认模型预填）、改名（同步引用节点）、改 provider/model/温度/maxTokens/推理强度/说明、删除（引用节点切回节点模型）。LLM Inspector 新增「使用工作流环境变量模型（共享）」，可绑定变量并显示生效模型；变量带 completion 参数时节点级参数输入禁用。环境变量编辑参与画布撤销/重做与保存。
- **运行**：按名称查找变量并解析 provider/model；变量带 `completionParams` 时整体覆盖节点参数，否则节点参数作回退；缺失变量报 `LLM_ENV_MODEL_NOT_FOUND`（400），不调用模型；仍只走 `ctx.llm.stream()`。
- **Dify DSL**：`workflow.environment_variables`（仅 LLM 类型）与 LLM 节点 `model_selector` 双向映射；非 LLM 类型与不支持的 completion_params warning 跳过；provider/model 按 Dify 名称保留，DSH 侧可能需要重选。
- **自动化**：新增 `tests/environment-variables-smoke.mjs`；`dify-dsl-smoke` 增加环境变量与 model_selector 往返；18 个 smoke + client smoke + `tsc` + 构建通过。
- **真实 DSH**：在默认工作流创建 `SHARED_MODEL`（DSH 默认模型）并绑定 LLM 节点，运行成功 904 ms，步骤 provider/model 为 `qwen-token-plan-cn/deepseek-v4.1-flash`，usage 28 in / 28 out；界面验证变量面板、绑定与生效模型提示。未保存，重新加载恢复默认；`default.json` SHA-256 `ECBC91B0…` 一致、`runs=1`。截图：[screenshot-model-variables.jpg](./screenshot-model-variables.jpg)、[screenshot-model-variable-run.jpg](./screenshot-model-variable-run.jpg)。
- **限制**：仅 LLM 类型环境变量；字符串/数字/secret 类型与 `{{#env.NAME#}}` 模板引用未实现；Agent 节点不支持变量模型；completion 仅支持 temperature/maxTokens/reasoningEffort；Dify provider/model 名称与 DSH 目录不一致时需重选。

## 10. Block F 部分：Jinja2 提示模板（2026-12-30）

完整说明、方言差异与限制见 **[JINJA2.md](./JINJA2.md)**。摘要：

- **数据**：`LlmPromptMessage` 新增 `editionType: 'text' | 'jinja2'` 与 `jinja2Text`；LLM 节点新增 `jinja2Variables: [{ name, value }]`（最多 32 条；名称合法且唯一；保存归一化拒绝非法/重复名称）。
- **界面**：每条消息角色旁新增 Jinja2 切换，Jinja2 模式下编辑 `jinja2Text`；存在 Jinja2 消息时显示输入变量映射区，可添加（默认 `var = {{input}}`）、改名（同步替换 Jinja 标签内同名标识符）、删除；画布副标题对 Jinja2 消息显示 `Jinja2 · <模板>`。模板只看到映射变量，不隐式提供 `input/nodes/vars`。
- **运行**：`src/host/jinja2.ts` 用 Nunjucks（`autoescape:false`、`throwOnUndefined:true`）渲染；映射值经现有模板解析，JSON 数组/对象自动解析，其它保持字符串；自定义 `tojson`/`fromjson`/`items` 过滤器；语法错误或未定义变量报 `LLM_JINJA2_RENDER_ERROR`（400），不调用模型。普通消息与 Jinja2 消息可按原顺序混用，仍只通过 `ctx.llm.stream()`。
- **Dify DSL**：`prompt_template` 的 `edition_type`/`jinja2_text` 与 `prompt_config.jinja2_variables` 双向映射；导入时非法/重复/缺失 selector 的映射 warning 跳过；导出时非单引用的映射 warning 忽略；模板源码不做引用转换。
- **自动化**：新增 `tests/jinja2-smoke.mjs`（循环/条件/过滤器、JSON 数组/对象、普通与 Jinja2 混用、严格错误、保存/加载、非法变量名校验）；`dify-dsl-smoke` 增加 Jinja2 往返；19 个 smoke + client smoke + `tsc` + 构建通过。
- **真实 DSH**：默认工作流 user 消息切换为 Jinja2，映射 `q = {{input}}`，模板 `{% if q %}请先单独输出一行 JINJA2-OK，然后回答：{{ q }}{% else %}请回答：{{ input }}{% endif %}`；界面验证变量重命名后模板同步。真实运行成功 803 ms，输出以 `JINJA2-OK` 开头；未保存重载后恢复默认（default SHA-256 `ECBC91B0…` 一致、`runs=1`）。截图：[screenshot-jinja2.jpg](./screenshot-jinja2.jpg)、[screenshot-jinja2-run.jpg](./screenshot-jinja2-run.jpg)。
- **限制**：Nunjucks 不是 Python Jinja2，过滤器/测试与扩展不保证完全一致，模板不支持 `include`/`extends`；布尔/数字等标量映射仍为字符串（仅 JSON 数组/对象自动解析）；仅支持单个模板引用映射；文件/视觉、Context/记忆当时未实现（Context 见 §11，视觉见 §12）。Nunjucks 作为运行时依赖 external，BSD-2-Clause 许可见 `third_party/Nunjucks-LICENSE.txt`。

## 11. Block D：上下文与引用（2026-12-30）

完整说明、数据模型、真实运行证据与限制见 **[CONTEXT-CITATIONS.md](./CONTEXT-CITATIONS.md)**。摘要：

- **数据**：LLM 节点新增 `context: { enabled, variable? }`；`variable` 是单个 Studio 模板引用。知识检索节点新增 Dify 兼容别名 `result`（等于格式化检索文本）。
- **界面**：LLM Inspector 新增「上下文」区（启用开关、变量输入、在最后一条普通用户消息中插入 `{{#context#}}`、空变量/未引用/未启用告警）；可用变量面板列出 `{{#context#}}`、知识检索 `result` 与 LLM `citations`；运行结果与步骤详情显示「引用来源」，运行历史回放同样显示。
- **运行**：普通消息与旧 `systemPrompt`/`prompt` 中的 `{{#context#}}` 被替换为解析后的上下文；上下文文本按字面插入不递归解析；缺失上下文引用报 `VARIABLE_NOT_FOUND`（400，不调用模型）；未启用/空上下文替换为空串。上下文引用知识检索节点字段时，以该节点 `sources` 生成 LLM 输出字段 `citations`；仍只走 `ctx.llm.stream()`。
- **Dify DSL**：`context: { enabled, variable_selector }` 双向映射；导入 `['knowledge_1','result']` → `{{#knowledge_1.result#}}`；导出知识检索 `text` 上下文时归一为 `['<id>','result']`；启用但提示依赖占位符缺失、无变量或选择器无法映射时给 warning；`{{#context#}}` 原样往返。
- **自动化**：新增 `tests/context-citations-smoke.mjs`；`dify-dsl-smoke` 增加 context 与知识检索 result 往返；知识检索测试增加 `result` 别名断言；20 个 smoke + client smoke + `tsc` + 构建通过。
- **真实 DSH**：默认工作流上下文 `{{input}}` + 按钮插入占位符，运行成功（LLM 992 ms）；再创建临时知识库并导入 Dify DSL，重新绑定知识检索节点后运行成功 598 ms（LLM 594 ms），输出「资料的主题是：上下文变量如何将知识检索结果注入提示词并保留来源归属。」，LLM 步骤 `fields.citations=上下文说明#1`，运行面板显示「引用来源 上下文说明#1」。恢复备份后 default SHA-256 `ECBC91B0…` 一致、`runs=1`，临时知识库已移除。截图：[screenshot-context.jpg](./screenshot-context.jpg)、[screenshot-context-citations.jpg](./screenshot-context-citations.jpg)。
- **限制**：LLM 上下文本身仅支持文本，不支持文件/图片/对象数组（图片输入见 §12）；`citations` 是步骤字段而非 Dify `retriever_resources` SSE；只有显式节点字段引用才自动关联来源；`{{input}}` 间接传入检索结果不推断来源；Jinja2 消息不自动替换 `{{#context#}}`；知识检索 `dataset_ids` 仍需重绑；文件变量/上传、记忆未实现。

## 12. Block F 部分：视觉与本地图片输入（2026-12-30）

完整说明、DSH 适配差异与限制见 **[VISION.md](./VISION.md)**。摘要：

- **数据**：LLM 节点新增 `vision: { enabled, imagePaths?, detail? }`；最多 8 个本地图片路径；`detail` 保留用于 Dify DSL。
- **界面**：LLM Inspector 新增「视觉（图片输入）」区：启用开关、本地图片路径多行输入、图片细节选择、空路径告警；说明本地图片作为 DSH 图片内容发送，文本模型会由 DSH 自动降级为占位文本。
- **运行**：`resolveVisionImages()` 读取本地文件，按扩展名确定 PNG/JPEG/WebP/GIF，经 `ctx.attachments.saveImage()` 生成 DSH 附件引用；`attachImagesToMessages()` 将 `{type:'image',attachment}` 附加到最后一条 user 消息（无 user 消息时追加仅图片 user 消息）；仍只走 `ctx.llm.stream()`。错误码：`LLM_VISION_UNAVAILABLE`(503)、`LLM_VISION_FILE_NOT_FOUND`(400)、`LLM_VISION_UNSUPPORTED_TYPE`(400)、`LLM_VISION_ATTACHMENT_FAILED`(400)，均在调用模型前失败。
- **Dify DSL**：导入保留 `vision.enabled` 与 `configs.detail`，文件变量/选择器不迁移并 warning；导出启用状态、`variable_selector:['sys','files']` 与 `detail` 并 warning 需在 Dify 侧重选文件变量。
- **自动化**：新增 `tests/vision-smoke.mjs`（图片块位置/无 user 消息/旧字段/禁用/附件缺失/文件缺失/格式错误/持久化）；`dify-dsl-smoke` 增加 vision 导入导出与 warning；21 个 smoke + client smoke + `tsc` + 构建通过。
- **真实 DSH**：生成 900×360 测试图片（`VISION-42`），默认工作流 LLM 启用视觉并填写本地路径，用户消息要求只输出图片中的字母数字；默认模型 `qwen-token-plan-cn/deepseek-v4.1-flash` 运行成功 852 ms（LLM 849 ms），输出 `VISION-42`，证明图片真实发送并被识别。恢复备份后 default SHA-256 `ECBC91B0…` 一致、`runs=1`。截图：[screenshot-vision.jpg](./screenshot-vision.jpg)、[screenshot-vision-run.jpg](./screenshot-vision-run.jpg)。
- **限制**：DSH 适配采用本地图片路径，未实现 Dify 启动文件变量/运行前上传/文件选择器；仅图片，不支持通用文件/文档内容块；路径静态配置，不能来自上游/运行输入；`detail` 不影响 DSH 运行时；文本模型收到占位文本；模型 `inputModalities` 未在 UI 展示。
