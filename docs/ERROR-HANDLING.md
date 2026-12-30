# 错误处理（Dify 对齐，Block C）

日期：2026-12-29

> 更新（2026-12-30）：工具节点已通过 DSH Agent 桥接实现（见 [TOOL-NODE.md](./TOOL-NODE.md)），因此也纳入异常处理。迭代节点使用独立的单项失败策略 `error_handle_mode`（见 [ITERATION-NODE.md](./ITERATION-NODE.md)）；循环节点使用自己的终止条件与 `loop-end` 步骤（见 [LOOP-NODE.md](./LOOP-NODE.md)）；人工介入节点使用暂停/恢复与动作分支（见 [HUMAN-INPUT.md](./HUMAN-INPUT.md)）；定时触发器由调度器启动工作流（见 [SCHEDULE-TRIGGER.md](./SCHEDULE-TRIGGER.md)）；集成触发器由本地事件入口启动（见 [INTEGRATION-TRIGGER.md](./INTEGRATION-TRIGGER.md)）；Webhook 触发器由本地 HTTP 入口启动（见 [WEBHOOK-TRIGGER.md](./WEBHOOK-TRIGGER.md)），均不在本节通用异常处理范围内。

依据：

- Dify 文档《[大语言模型](https://docs.dify.ai/zh/self-host/use-dify/nodes/llm.md)》的「错误处理」一节；
- Dify 文档《[Handle Errors](https://docs.dify.ai/zh/self-host/use-dify/build/predefined-error-handling-logic.md)》（异常处理策略）；
- Dify 使用的 `graphon==0.10.0` 引擎源码（`NodeFailureHandler`、`LLMNode` 的默认值字段）与本仓库前端的重试/异常处理表单。

本文件记录插件对 Dify 异常处理能力的实现：重试、退避、默认值回退与异常分支；以及它与 Dify 0.10.0 实际引擎之间的差异。

## 1. 适用范围

Dify 文档列出的支持节点是 LLM、HTTP Request、Code、Tool、Agent。插件对以下节点开放异常处理：

- `llm`
- `http`
- `code`
- `agent`
- `tool`（DSH Agent 桥接，见 [TOOL-NODE.md](./TOOL-NODE.md)）

开始、结束、回答、模板、条件分支、变量赋值、知识检索暂不提供异常处理表单（Dify 0.10.0 也不把这些节点列为异常处理节点）。

## 2. 数据字段与界面

### 2.1 内部数据（`src/shared/workflow.ts`）

```ts
interface StudioRetryConfig {
  enabled: boolean
  maxRetries: number             // 1–10，默认 3
  retryIntervalMs: number        // 100–5000ms，默认 1000
  exponentialBackoff?: {
    enabled: boolean
    multiplier: number           // 1–10，默认 2
    maxIntervalMs: number        // 100–600000ms，默认 10000
  }
}

interface StudioDefaultValue {
  key: string
  type: 'string' | 'number' | 'boolean' | 'object'
    | 'array[string]' | 'array[number]' | 'array[boolean]' | 'array[object]' | 'array[file]'
  value: string
}

interface StudioNodeData {
  retryConfig?: StudioRetryConfig
  errorStrategy?: 'default-value' | 'fail-branch'
  defaultValues?: StudioDefaultValue[]
}
```

`StudioRunStep` 增加可选的 `retries`（实际重试次数）和 `fallback`（`default-value` / `fail-branch`），随运行历史保存。

### 2.2 Inspector「异常处理」

LLM / HTTP / Code / Agent / 工具 节点 Inspector 底部新增「异常处理」区：

- **失败时重试**开关；开启后可填最大重试次数（1–10）与重试间隔（100–5000ms）；
- **指数退避**开关；开启后填写退避乘数（1–10）与最大间隔（ms）。关闭时使用固定间隔；
- **异常处理策略**下拉：`中断运行（默认）` / `使用默认值继续` / `走异常分支`；
- 选择「使用默认值继续」时显示默认输出编辑器：
- LLM / Agent / 工具：`text`（string）；
  - HTTP：`text`（映射 Dify `body`）、`status`（映射 `status_code`）、`headers`（object）；
  - Code：Dify 的 Code 输出在插件中没有前置声明，因此可手动添加任意输出字段（`+ 添加默认输出`）、类型与值；
  - 默认值以文本形式进入插件变量系统；类型信息用于 Dify DSL 往返与导出时的类型转换；
  - 失败时还会自动输出 `error_message` 与 `error_type`（即使默认值中配置了同名字段，也会被真实错误覆盖）。
- 选择「走异常分支」时，节点底部出现橙色 `error` 出口；需从该出口连接到处理节点。切换回默认值/中断时，自动移除该节点的异常分支出线。

> Dify 的 `default-value` 表单会在选择策略时自动填充节点输出；插件对 LLM/Agent/工具/HTTP 采用相同行为；Code 因没有声明式输出列表，改为手动添加，导入 Dify DSL 时保留原 `default_value` 字段。

## 3. 运行语义

### 3.1 重试

一次正常尝试 + 最多 `maxRetries` 次重试，即最多 `maxRetries + 1` 次执行。

- 仅对**可恢复错误**自动重试：HTTP/模型/Agent/工具 等错误状态码为 `408`、`429` 或 `5xx` 的失败（多数 LLM 调用失败在插件中为 `502`，超时为 `504`，模型不可用为 `503`）。
- **不重试**取消（`*_CANCELLED`、`RUN_CANCELLED`、499）和确定性配置错误（`400`，例如空提示词、非法 Schema、非法 URL、Code 缺少代码等）。
- 该策略比 Dify 0.10.0 引擎更保守：`NodeFailureHandler` 对所有节点失败一视同仁地重试；插件跳过无效配置，避免把重试预算浪费在必然再次失败的输入上。
- 固定间隔：`retryIntervalMs`；指数退避：第 `n` 次重试前等待 `min(retryIntervalMs × multiplier^(n-1), maxIntervalMs)`（`n` 从 1 开始）。
- 每次重试发送流式事件 `node-retry`，仅在重试发生后发出；一个节点仍只有一条 `node-start` 和一条最终 `node-end`。
- 重试等待期间可取消；取消会中断等待并让运行以 `RUN_CANCELLED` 结束。

> 文档与 Dify DSL 中出现退避乘数（`exponential_backoff`），但 Dify 0.10.0 的 `RetryConfig` 与 `NodeFailureHandler` 仅使用固定间隔、未消费该块。插件按文档/DSL 结构**实现了退避语义**，并将该字段双向映射；这属于对 Dify 当前引擎的增强，Dify 侧是否使用取决于其版本。
> 前端字段名使用 `retry_enabled`；旧 fixture 使用 `retry_config.enabled`，插件导入时两者都接受，导出时写 `retry_enabled`。

### 3.2 重试耗尽后的策略

按以下顺序：先重试（若配置且错误可重试），然后按 `errorStrategy` 处理：

1. 未配置策略：抛出最后一个错误，整个运行失败（原有行为）。
2. `default-value`：
   - 将默认值字段写入节点输出；`text` 成为下一节点的 `{{input}}`；
   - 追加 `error_message`、`error_type`；`error_type` 为插件错误码（如 `LLM_STRUCTURED_OUTPUT_MISMATCH`、`HTTP_INVALID_URL`、`NO_ADAPTER`）；
   - 沿普通 `out` 出口继续；节点步骤标记 `fallback: 'default-value'`。
3. `fail-branch`：
   - 节点输出错误信息，`error_type`/`error_message` 可被下游引用；下一节点 `{{input}}` 为错误信息；
   - 沿 `fail-branch` 出口继续；节点步骤标记 `fallback: 'fail-branch'`；
   - 正常 `out` 出口仍保留，节点成功时走正常出口。

异常分支节点在图校验时要求**恰好一条 `fail-branch` 出线和一条普通 `out` 出线**；缺少、重复或来源节点未启用 `fail-branch` 时，运行前报 `INVALID_GRAPH`（400）。

### 3.3 单节点/预览

- 「仅运行节点」：重试和 `default-value` 生效；`fail-branch` 没有图上下文，节点仍按失败返回。
- 「运行到此节点」：按真实图执行到目标节点；异常分支/默认值同完整运行。

### 3.4 下游变量

- `{{#nodes.<id>.error_message#}}`：最后一次失败的原始信息；
- `{{#nodes.<id>.error_type#}}`：插件错误码；
- 默认值回退时，`{{#nodes.<id>.text#}}` 及其他默认字段可用；
- `fail-branch` 时，`{{input}}` 和 `{{#nodes.<id>.error_message#}}` 均为错误信息。

流式重试会丢弃失败尝试的已推送 token：Client 收到 `node-retry` 后清空该节点的实时文本与推理内容；最终步骤只包含成功尝试（或回退/异常步骤）的输出。

## 4. Dify DSL 映射

导入：

- `retry_config` → `retryConfig`：`retry_enabled`（或旧 `enabled`）、`max_retries`、`retry_interval`、`exponential_backoff.{enabled,multiplier,max_interval}`；`max_retries` 与间隔会被限制到插件范围。
- `error_strategy`：`default-value` / `fail-branch`；缺失表示无策略。
- `error_strategy=default-value` 时的 `default_value[]`：`text` 等字段按节点类型映射（HTTP `body`→`text`、`status_code`→`status`）；值统一转为文本存储，类型保留。
- `fail-branch` 出线：`sourceHandle: 'fail-branch'` 保留；若源节点未启用 `fail-branch`，该出线导入时丢弃并给出 warning。
- 已有默认值字段不完整时，规范化会在 LLM/Agent/工具 上补 `text`，在 HTTP 上补 `text`/`status`/`headers`；Code 保持用户/Dify 提供的字段。

导出：

- `retry_config`（`retry_enabled`、`max_retries`、`retry_interval`，有退避块时输出 `exponential_backoff`）；
- `error_strategy`；`default-value` 时输出 `default_value`（类型转换为 Dify 期望的 string/number/boolean/object/array）；
- 异常分支边保留 `sourceHandle: 'fail-branch'`；
- HTTP 默认值字段反向映射为 `body`/`status_code`/`headers`；
- 没有可导出的默认值时给出 warning；`fail-branch` 没有对应出线时给出 warning。

插件不接受「没有 `error_strategy` 但带 `default_value`」或「`fail-branch` 但带默认值」的无效组合，导入时忽略并 warning。

## 5. 验证

### 5.1 自动化

- 新增 `tests/error-handling-smoke.mjs`，覆盖：
  - 重试成功后事件序列（`node-start` 只有一次、`node-retry`、`node-end`）、重试次数、只保留成功尝试的输出；
  - 重试上限（`maxRetries+1` 次调用）与关闭开关时只调用一次；
  - `default-value` 在重试后生效，`text` 默认值、`error_message`/`error_type` 下游引用，以及未配置 `default_value` 时规范化补 `text`；
  - `fail-branch` 仅在失败时走异常出口，成功时仍走正常出口；异常分支缺少出线时 `INVALID_GRAPH`；
  - 指数退避：事件中的 `delayMs` 为 `[100, 200]`（×2 乘数），并实际等待；
  - 400 配置错误不重试但走默认值回退；
  - HTTP 的 `text`/`status`/`headers` 默认值回退；Code 的自定义默认字段回退；
  - 仅运行节点时的重试 + 默认值；保存/加载保留重试、策略、默认值、异常分支边。
- `tests/dify-dsl-smoke.mjs` 增加：
  - LLM 的 `retry_config` + `exponential_backoff`、`error_strategy`、`default_value` 导入/导出；
  - fail-branch 出线与策略往返、旧 `retry_config.enabled`；
  - HTTP 默认值键/类型映射。
- `package.json` 的 `check` 增加该套件；全量 17 个 smoke + client smoke + `tsc` + 构建通过。

### 5.2 真实 DSH（0.4.0-rc.1 Desktop）

测试工作流 `LLM 异常处理验证（Block C）`：

`开始 → 主 LLM（default-value）→ 备用 LLM（fail-branch）→` 正常出口到 `正常结束`；异常出口到 `异常处理 → 异常结束`。

- 主/备 LLM 都使用不存在的 `invalid-provider-blockc / invalid-model-blockc`，各自启用重试 1 次、间隔 100ms；
- 主 LLM 默认值 `text = REAL-FALLBACK`，策略 default-value；备用 LLM 策略 fail-branch；
- 真实运行 **成功**（223 ms，`source=stream`）：两个 LLM 各执行 1 次重试后失败，按预期分别回退/转异常分支；步骤 `retries` 均为 1，`fallback` 分别为 `default-value`、`fail-branch`，`error_type=NO_ADAPTER`；
- 最终输出：`default=REAL-FALLBACK; error=NO_ADAPTER; message=LLM 调用失败：no adapter registered for provider "invalid-provider-blockc"`；
- 真实界面：重试开关/次数/间隔、默认值编辑器显示 `text → REAL-FALLBACK`、异常策略下拉、节点底部橙色 `error` 出口及异常边连线均可见；画布上主 LLM 绿色 ✓、备用 LLM 红色 !、异常分支节点与异常结束绿色 ✓、正常结束未执行；运行面板显示 `默认值 重试 1`、`异常分支 重试 1` 的步骤标记。
- 验证后恢复数据：默认工作流 SHA-256 `ECBC91B0…` 一致，`runs=1`，仅 `default` 应用；临时备份与脚本已清理。

## 6. 与 Dify 0.10.0 的差异 / 已知限制

- **独立备用模型设置**：Dify 文档在错误处理中提及「替代模型」，但 Dify 0.10.0 的 Graphon 引擎与前端异常处理表单只有「默认值」和「异常分支」，没有独立的备用模型字段/DSL。插件同样不新增独立字段；可用异常分支连接到另一个 LLM 节点（不同 provider/model）实现。后续若 Dify 提供字段，可按同样模式扩展。
- **退避乘数**：文档与 DSL fixture 使用 `exponential_backoff`；Dify 0.10.0 引擎未使用。本插件支持并执行；导出的 DSL 可被 Dify 读取，但 Dify 是否按该块退避取决于其版本。
- **重试范围**：插件不重试取消与 400 配置错误；Dify 0.10.0 会重试任意节点失败。该差异已在 §3.1 说明。
- **步骤只记录重试次数**：不保存每次重试的完整日志/错误列表，也不单独提供 Dify 的 retry log 面板；实时阶段会通过 `node-retry` 显示重试次数与错误提示。
- **`error_type`**：插件使用自己的稳定错误码，不是 Dify 的异常类名；`error_message` 为插件错误文本。
- **默认值内部为字符串**：插件变量系统是文本类型；Dify 的类型信息保留在 DSL 中，但运行时下游收到的都是字符串（对象/数组为 JSON 文本）。
- **文件默认值**：`array[file]` 只作为文本保留并在导出时 warning，插件没有文件变量系统。
- **无独立错误分支条件**：走异常分支后不能自动恢复原路径；需在下游自行汇合。异常分支目标可以是任意可执行节点。
- **节点适用范围**：仅 LLM/HTTP/Code/Agent/工具（Tool）；工具节点的错误处理见 [TOOL-NODE.md](./TOOL-NODE.md)。
- **仅运行节点**：不执行异常分支（只重试与 default-value）。

## 7. 下一块

- **Block D：上下文与引用** —— 已完成（见 [CONTEXT-CITATIONS.md](./CONTEXT-CITATIONS.md)）；
- **Block E：跨节点共享模型配置** —— 已完成（见 [MODEL-VARIABLES.md](./MODEL-VARIABLES.md)）；
- **Block F**：Jinja2 —— 已完成（见 [JINJA2.md](./JINJA2.md)）；视觉本地图片 —— 已完成（见 [VISION.md](./VISION.md)）；Dify 文件变量/运行前上传待做；
- Block B 后续：AI 生成 JSON Schema —— 已完成（见 LLM-NODE.md §8）；嵌套字段可视化待做；
- 更远的 Dify 对齐：Agent v2 等其他节点，以及 Chatflow 专属的记忆/对话变量能力。
