# 上下文变量与引用来源（LLM 节点 Block D）

日期：2026-12-30

依据：Dify 文档《[大语言模型](https://docs.dify.ai/zh/self-host/use-dify/nodes/llm.md)》的「上下文变量」；Dify 0.10.0 前端 `LLMNodeType.context`、`use-llm-prompt-config` 与 context block；Graphon 0.10.0 `LLMNode._fetch_context` / `_collect_run_context` / `llm_utils.handle_list_messages`；本插件知识检索节点的 `text` / `sources` 输出。

本文件记录 LLM 节点上下文注入、知识检索引用与 Dify DSL 映射。

## 1. 数据模型

```ts
interface LlmContextConfig {
  enabled: boolean
  variable?: string        // 单个 Studio 模板引用，如 {{input}} 或 {{#nodes.knowledge_1.result#}}
}

interface StudioNodeData {
  context?: LlmContextConfig
}
```

- 一个 LLM 节点最多一个上下文变量；`variable` 使用现有模板引用语法，槽位与代码/模板节点一致。
- `enabled: false` 时保留变量配置但不解析、不注入、不输出 `citations`。
- 保存归一化接受 `{enabled, variable}`；`variable` 最长 4,000 字符，仅保留对象形式。非法/缺失变量不会被拒绝，但运行时按空上下文处理并给出界面提示。
- 知识检索节点新增 Dify 兼容别名 `result`：值等于格式化后的检索文本 `text`（本插件用可读文本而非 Dify 原始对象数组）；现有 `text`、`sources`、`count` 等字段不变。

## 2. 界面

LLM Inspector 的提示消息区下方新增「上下文」区：

- **启用上下文变量** 复选框；关闭时保留已填变量。
- **上下文变量** 输入框，提示可用 `{{input}}`、`{{#nodes.knowledge_1.result#}}` 等单个引用；可从「可用变量」面板复制。知识检索节点的 `result` 也出现在变量辅助面板。
- **在最后一条普通用户消息中插入 `{{#context#}}`** 按钮：优先修改最后一条非 Jinja2 用户消息；若没有则新增一条普通用户消息。插入后按钮禁用。
- 提示与告警：
  - 已启用但未填写变量 → 将按空上下文渲染；
  - 已启用但普通消息中没有 `{{#context#}}` → 上下文不会进入提示词，但引用来源仍会输出；
  - 未启用但提示词包含 `{{#context#}}` → 渲染为空文本。
- 「可用变量」面板在上下文启用时额外列出 `{{#context#}}`；下游节点在 LLM 启用上下文时可引用 `{{#nodes.<llm_id>.citations#}}`。
- 运行结果面板：
  - 最终输出下方显示 **引用来源** 汇总（去重所有步骤的 `citations`）；
  - 步骤详情中单独显示 `引用来源`，并从通用 `fields` 列表中排除 `citations`，避免重复；
  - 运行历史回放同样显示，因为 citations 保存在步骤字段中。

## 3. 运行时

### 3.1 上下文解析

- 当 `context.enabled === true` 且 `variable` 非空：用现有 `resolveTemplate()` 解析变量为字符串；引用不存在时沿用 `VARIABLE_NOT_FOUND`（400）。
- 上下文变量来自普通值（`{{input}}`、上游 `text` 等）时，值直接作为上下文字符串；来自知识检索节点 `result`/`text`/`sources` 等字段时同理。
- 公开上下文占位符为 **`{{#context#}}`**（Graphon 的 `CONTEXT_PLACEHOLDER`；兼容空格写法 `{{ #context# }}`）。只有普通文本消息和旧 `systemPrompt`/`prompt` 字段会替换；Jinja2 消息不走该替换，Jinja2 输入变量映射可显式引用检索节点。
- 替换采用「按占位符切分 → 各段用现有模板解析 → 用已解析上下文连接」：上下文文本原样插入，不会被递归当作模板解析；提示词中的其它 `{{#nodes...}}` 引用仍正常解析。
- 上下文为空或未启用时，占位符渲染为空字符串；不会报错。
- 上下文只进入发给模型的文本，不额外增加模型调用；仍通过 `ctx.llm.stream()`。

### 3.2 引用来源

- 当上下文启用且 `variable` 是**节点字段引用**时，取其节点输出中的 `sources` 作为 LLM 输出字段 `citations`：
  - 支持 `{{#nodes.<id>.<field>#}}` 与 `{{#<id>.<field>#}}`；
  - 只要求被引用节点有 `sources` 输出字段；目前知识检索节点满足；
  - 若上下文引用 `{{input}}`、变量或非知识节点，则 `citations` 为空字符串。
- 只要上下文启用，LLM 输出就包含 `citations`（无来源时为空串），供下游模板引用和运行面板过滤显示；上下文禁用时不写入该字段。
- `citations` 值直接复用知识检索节点的 `sources`（`标题#chunk序号` 以逗号连接），不构造 Dify 的 `retriever_resources` 事件结构。
- 该关联按上下文变量引用的节点计算，不扫描整张图或上游所有节点；若希望自动引用来源，请让 `context.variable` 指向知识检索节点字段。

## 4. Dify DSL 映射

- **导入**：
  - LLM `context: { enabled, variable_selector }` → 内部 `context`；`variable_selector` 用现有 `selectorToRef` 转换。
  - `['knowledge_1','result']` → `{{#knowledge_1.result#}}`；知识检索节点的 `result` 别名让该引用可在 DSH 运行。
  - `enabled: true` 但无选择器 → 保留启用状态并 warning；
  - `enabled: true` 且提示消息没有 `{{#context#}}` → warning（若直接引用检索变量可忽略此提示；该提示不阻止导入）；
  - `enabled: false` 但保留选择器时也保留配置，供用户之后启用。
- **导出**：
  - `data.context` → `context: { enabled, variable_selector }`；
  - 变量为知识检索节点的 `text` 时，导出选择器使用 `['<id>','result']` 以贴合 Dify；其它引用原样经 `refToSelector` 导出；
  - 上下文变量不是单一引用时 warning 并导出空选择器；启用但未选变量时 warning；
  - `{{#context#}}` 在提示文本里原样往返。
- Dify 导入的知识检索节点仍需重新绑定本地知识库（`dataset_ids` 不映射），见 [DIFY-DSL.md](./DIFY-DSL.md)。

## 5. 验证

### 5.1 自动化

- 新增 `tests/context-citations-smoke.mjs`（第 20 个 Host smoke，`package.json` 的 `check` 已加入）：
  - 从知识检索 `result` 取上下文并注入 `{{#context#}}`；
  - `citations` 等于知识检索 `sources`；`result` 别名等于检索文本；
  - 普通上游值作为上下文，且上下文中的字面 `{{#nodes.missing.text#}}` 不被递归解析；
  - 上下文禁用时占位符为空且不输出 `citations`；
  - 旧 `systemPrompt`/`prompt` 字段的上下文替换；
  - 缺失上下文引用 → 400 `VARIABLE_NOT_FOUND` 且不调用模型；
  - 保存/加载保留 `context`。
- `tests/dify-dsl-smoke.mjs` 增加 LLM `context` 导入/导出、知识检索 `result` 选择器往返，以及启用但提示无占位符的 warning 断言。
- 新增知识检索 `result` 别名的 smoke 断言。
- 最终回归：**20 个 Host/端到端 smoke + client smoke + `tsc --noEmit` + esbuild 构建全部通过**。

### 5.2 真实 DSH（0.4.0-rc.1 Desktop）

- 备份数据；先在默认工作流启用上下文（`{{input}}`），用 Inspector 按钮插入 `{{#context#}}`，运行成功（LLM 992 ms，约 12 秒等待窗口内完成）；截图：[screenshot-context.jpg](./screenshot-context.jpg)。
- 再在真实 DSH 中创建临时知识库「上下文引用测试」并添加文档「上下文说明」（1 块），导入一个带 `context.variable_selector: ['knowledge_1','result']` 的 Dify DSL 工作流「上下文引用验证」，在界面中把知识检索节点重新绑定到该临时知识库：
  - 导入后 LLM Inspector 显示上下文已启用、变量 `{{#knowledge_1.result#}}`、占位符插入按钮禁用；知识检索节点 `result` 可用；
  - 真实运行成功：**598 ms**（LLM 594 ms）；知识检索命中 `[1] 上下文说明 (chunk 1, score 1.151)`；LLM 输出「资料的主题是：上下文变量如何将知识检索结果注入提示词并保留来源归属。」；步骤字段包含 `citations=上下文说明#1` 与 `reasoning_content`；
  - 运行面板显示「引用来源 上下文说明#1」；知识检索步骤 `fields.result` 等于其格式化文本；
  - 截图：[screenshot-context-citations.jpg](./screenshot-context-citations.jpg)。
- 运行历史从 1 条变为 3 条；随后恢复备份、刷新历史并重新加载 UI：`default.json` SHA-256 `ECBC91B0…` 不变、`runs=1`、`activeId=default`，临时知识库与导入的未保存工作流均不存在；临时导入文件与备份已删除。

## 6. 限制与差异

- DSH LLM 支持图片/文件内容块（图片视觉见 [VISION.md](./VISION.md)）；上下文槽位本身仅支持文本注入，不支持 Dify 的文件/图片/Array 多模态上下文。
- `citations` 是插件步骤字段，不是 Dify 的 `retriever_resources` 流式事件；没有单独的引用 SSE 事件，运行历史回放用步骤字段。
- 只有显式节点字段引用才会关联来源；通过 `{{input}}` 间接传入检索结果时不会自动推导来源节点。
- 一个 LLM 节点只有一个上下文引用；多知识库/多路检索需先合并文本，或用多个节点。
- 上下文变量不是 Dify selector 的完整类型系统；不处理知识检索原始对象数组的 summary/元数据。
- Jinja2 消息不自动替换 `{{#context#}}`；需要显式映射（例如 `ctx = {{#knowledge_1.result#}}`）。
- 视觉（本地图片路径）已另行实现（见 [VISION.md](./VISION.md)）；Dify 文件变量/运行前上传、Chatflow 记忆、`context` 中的文件及完整引用 UI 未实现。
- Dify 知识检索 `dataset_ids` 仍不迁移；真实 Dify 知识库需在 DSH 重建/重绑。

## 7. 下一步

- **Block F 剩余：Dify 文件变量/运行前上传与通用文件内容块** —— 本地图片视觉已完成（见 [VISION.md](./VISION.md)）。
- **相关的工作流级功能**：Dify 的 Question Classifier、Parameter Extractor、Tool、Iteration/Loop、Document Extractor、List Operator 等节点，以及 Chatflow 专属记忆。
