# 问题分类器（Question Classifier）

问题分类器调用 DSH 模型，把输入归入一个预设分类，然后只沿命中分类的出线继续执行。它适合做意图分流：每个分类对应一条出线，下游节点可以通过 `{{input}}` 或 `class_name` 等变量取得分类结果。

## 界面与配置

- 节点面板「模型」分组中的 **问题分类器**（英文 **Question Classifier**），画布标签为 `QC`。
- **输入变量**：默认 `{{input}}`，也支持 `{{#nodes.<id>.<field>#}}` 和 `{{#vars.<name>#}}`。运行时先解析模板，结果作为分类文本，不能为空。
- **分类指令**（可选）：额外的判断规则，支持变量；会随分类列表一起交给模型。
- **分类**：至少 1 个、最多 20 个分类。每个分类包含：
  - **分支标签**：界面和出线上的显示名称，同时作为 `class_label` 输出；留空时使用 `CLASS N`。
  - **类别描述**：提示词中的类别说明，同时作为 `class_name` 输出。类别描述支持变量，运行时解析。
  - 每个分类内部有稳定 `id`，这个 `id` 就是画布上的出线句柄。分支标签和类别描述可以随时修改，已连接的出线不会断开。
- 支持添加、删除和上下移动分类；删除分类时会同时删除该分类的出线。删除到只剩一个分类时，删除按钮不可用。
- 节点右侧为每个分类渲染一个出线圆点。至少需要连接一条分类出线；每个分类最多一条出线。某个分类没有连接出线时，保存不受影响，但该分类一旦命中，运行会返回 `INVALID_GRAPH` 并指出未连接的分类标签。
- 模型配置与 LLM 节点一致：可留空跟随 DSH 默认模型，或指定 provider/model；支持共享模型变量（`model_selector`）、温度、最大 Token 和推理强度；共享模型变量带 completion 参数时优先使用变量参数。
- 视觉：可启用本地图片路径并随分类请求发送（PNG/JPEG/WebP/GIF，最多 8 张）。文本模型会由 DSH 降级为占位文本。
- 新建节点默认创建两个分类：`分类 1`、`分类 2`（英文界面为 `Class 1`、`Class 2`），ID 为 `class-1`、`class-2`。新建节点的输入为 `{{input}}`。

## 分类过程

运行时向模型发送一条系统消息和一条用户消息：

- 系统消息说明它是文本分类引擎，只返回一个 JSON 对象，字段为 `keywords`、`category_id`、`category_name`，且只能选择给定分类。
- 用户消息是分类载荷，包含：
  - `input_text`：解析后的输入（数组形式，和参考实现一致）；
  - `categories`：每个分类的 `category_id` 与 `category_name`；
  - `classification_instructions`：分类指令（数组，无指令时为空数组）。

模型返回后按以下顺序选择分类：

1. 先清洗 `<think>…</think>` 标签、Markdown 代码围栏，再尝试解析 JSON 对象（也接受 JSON 数组的第一个对象）。
2. 若 `category_id` 与某个分类 ID 相同，选择该分类。
3. 否则若 `category_name` 与某个已解析的类别描述相同，选择该分类。
4. 否则（响应不是 JSON、缺少字段、ID/名称都匹配不到）回退到**第一个分类**，不报错——这与参考实现的默认解析行为一致。

## 输出与下游

命中分类后，节点产生：

| 字段 | 类型 | 内容 |
| --- | --- | --- |
| 主输出 / `text` | string | 选中分类的 `name`（类别描述解析后的值） |
| `class_name` | string | 选中分类的类别描述 |
| `class_label` | string | 选中分类的分支标签 |
| `class_id` | string | 选中分类的 ID（也用于选择出线） |
| `usage` | string（JSON） | 本次模型调用的 token 用量对象 |
| `route`（步骤字段） | string | 选中分类的分支标签，运行步骤中以彩色 chip 显示 |

- 下游节点的 `{{input}}` 是选中分类的 `class_name`。如需其它字段，使用 `{{#nodes.<id>.class_name#}}`、`{{#nodes.<id>.class_label#}}`、`{{#nodes.<id>.class_id#}}` 或 `{{#nodes.<id>.usage#}}`。
- 可用变量面板会列出这些字段；输入变量、分类指令和类别描述也可以引用上游节点。
- 运行结果中该步骤显示分类标签 chip，并带 provider/model 和耗时；token 用量同时计入运行级 `usage`。
- 单节点运行、运行到此节点均返回分类字段；预览停在分类器时不要求命中分支一定有出线。
- 分类器不输出命名结果变量（`result.outputs`）；需要返回给调用者的值请接到输出节点。

## 错误与校验

- 保存/校验：
  - 空分类列表、超过 20 个分类、缺少类别描述、非法或重复的分类 ID 均返回 `INVALID_WORKFLOW`。
  - 分类 ID 需匹配 `^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$`；分支标签最长 200 字符，类别描述最长 4000 字符。
  - 输入、分类指令和类别描述最长 32000 字符。
- 运行：
  - `CLASSIFIER_CLASSES_REQUIRED`：运行时没有分类；
  - `CLASSIFIER_QUERY_EMPTY`：解析后的输入为空；
  - `INVALID_GRAPH`：缺少分类出线、同一分类多条出线、出线句柄不属于任何分类，或命中分类没有连接出线；
  - `LLM_ENV_MODEL_NOT_FOUND` / `LLM_ENV_MODEL_MODE_INVALID`：共享模型变量不存在或不是 chat 模式；
  - 模型调用错误沿用 LLM 节点的错误码与 HTTP 状态（超时、取消、不可用等）。
- 分类器当前不提供节点级异常处理（重试/默认值/异常分支）；模型调用失败会按普通节点失败处理。需要重试时可在上游或下游单独编排。

## 与 LLM 节点的差异

- 提示词由节点内部构造，不使用 LLM 的提示消息、上下文或结构化输出配置；分类指令是唯一的额外提示入口。
- 没有对话记忆（`memory`）适配：工作流模式没有 Chatflow 历史，导入时的 `memory` 配置会 warning 忽略。
- 不暴露 `reasoning_content`；`<think>` 块只用于解析 JSON。
- 输出是分类结果与动态分支，而不是任意生成文本。

## DSL 兼容

- 导入：`query_variable_selector` → 输入模板；`classes` → 分类（`id`/`name`/`label`）；`instruction` → 分类指令；`model.completion_params` 的 `temperature`、`max_tokens`、`reasoning_effort` 保留；provider/model 不导入并给出 warning；视觉只保留启用状态与 detail；`memory` 忽略并 warning。
- 分类 ID 非法或重复时会重写为合法 ID，并把引用它的出线句柄同步改写，同时给出 warning；类别描述为空时用标签或 `类别 N` 兜底；分支标签为空时使用 `CLASS N`。
- 导入时出线句柄优先按分类 ID 匹配；若句柄等于类别描述，或只有一个分类且句柄为空，也会映射并 warning。不属于任何分类的句柄会删除并 warning。
- 导出：写回 `query_variable_selector`、`classes`、`instruction`、占位 `model`（`dsh-default`）、`vision`；共享模型变量写入 `model_selector`；不写 `memory`。
- 未连接出线的分类会在导入结果中给出 warning；详情与完整映射见 [DIFY-DSL.md](./DIFY-DSL.md)。

## 验证

- 自动化：`tests/question-classifier-smoke.mjs` 覆盖正常分类、Markdown/think 清洗、非法响应回退、输入/指令/类别模板解析、共享模型变量与参数覆盖、预览、非法分类校验、未连接分支运行错误，以及保存/加载。该套件已纳入 `npm run check`（24 个 smoke + 客户端 smoke）。
- DSL：`tests/dify-dsl-smoke.mjs` 覆盖问题分类器的导入、导出、分支句柄保留与往返。
- 真实 DSH：临时工作流「开始 → 意图分类 → 数学分支 / 问候分支 → 输出」：
  - 输入 `1+1等于几？` 命中 `math`，`class_name=数学计算或逻辑推理`、`class_label=数学`，运行输出 `math_result`；
  - 输入 `你好，今天心情怎么样？` 命中 `greeting`，`class_name=日常问候或寒暄`、`class_label=问候`，运行输出 `greet_result`；
  - 两次均使用真实默认模型，步骤耗时约 0.8 s，运行级 token 用量正常；验证后已恢复验证前的数据目录。
