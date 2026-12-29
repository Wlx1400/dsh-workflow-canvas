# Answer（回答）节点

本文档记录 `dsh-workflow-canvas` 的 Answer 节点：语义、数据字段、校验规则、与 End 的区别、Dify DSL 映射、Client 集成与已知限制。

## 语义

Answer 是**终端输出节点**（Chatflow 风格）：

- 与 End 一样是图终端：执行到 Answer 即结束运行，Answer 之后不再有节点。
- 可以**替代 End**：`start → answer`（无 End）是合法工作流。
- 允许**多个 Answer 分支**：例如 if-else 的 true/false 各接一个 Answer，或 End 与 Answer 混合。
- 与 End 的关键区别：**End 直接透传上游输入**（`output = 上游文本`）；**Answer 用自己的模板渲染输出**（默认 `{{input}}`，即默认也等于透传，但可以自定义）。

## 数据字段

`StudioNodeData.answer?: string` —— 回答模板，支持与其他节点相同的模板语法：

- `{{input}}`：上游输出文本
- `{{#nodes.<id>.<field>#}}`（及简写 `{{#<id>.<field>#}}`）：已执行节点的输出字段
- `{{#vars.<name>#}}`：variable-assigner 写入的工作流变量

未解析的 `{{#...#}}` 引用沿用 `VARIABLE_NOT_FOUND`（400）语义，不会静默置空。

归一化（`normalizeWorkflow`）：

- 缺失、空串或纯空白 → `'{{input}}'`
- 非字符串 → `'{{input}}'`
- 上限 32,000 字符，超出截断
- `NODE_TITLE_FALLBACK.answer = '回答'`；`STUDIO_NODE_KINDS` 含 `'answer'`

## 图校验规则（engine `buildIndex`）

| 规则 | End | Answer |
| --- | --- | --- |
| 开始节点恰好 1 个 | 适用 | 适用 |
| 终端节点（End 或 Answer）**至少 1 个** | 适用 | 适用；无任何终端报 `INVALID_GRAPH`：「工作流至少需要一个「结束」或「回答」节点」 |
| 终端节点不能有出线 | 「结束」节点不能有出线 | 「回答」节点不能有出线（均 `INVALID_GRAPH`） |
| 终端节点至少一条入线 | 「结束」节点至少需要一条入线 | 「回答」节点至少需要一条入线 |
| 可达性 / 无环 / 其他节点 out、true、false 规则 | 不变 | 不变 |

行为变化说明：旧版强制**恰好一个** End；现在强制**至少一个**终端（End 或 Answer 均可，允许多个）。只含 End 的旧工作流行为完全不变；`End → ...` 出线仍非法；`Start → Answer`（无 End）合法。

## 运行行为

- `answer` executor 解析 `data.answer`（默认 `{{input}}`）模板作为该节点输出；模板上下文与其他节点相同（input/vars/nodes）。
- 引擎在 `node.type === 'end' || node.type === 'answer'` 时作为终态返回（`result.output` 为该节点输出）。
- `stopAtNodeId` 预览、取消（`RUN_CANCELLED`）、流式事件（`node-start`/`node-end`/`run-end`）对 Answer 与 End 同样适用；预览到未选中分支上的目标仍报 `PREVIEW_TARGET_NOT_REACHED`。
- Answer 节点不产生 `node-token` 事件（无模型调用）。

## Dify DSL 映射

- 类型映射：Dify `answer` ↔ Studio `answer`（`DIFY_TYPE_TO_KIND` / `KIND_TO_DIFY_TYPE`）。answer 不再出现在「不支持节点」清单中。
- **Import**：`data.answer` 经 `convertImportText` 转换变量引用（`{{#sys.query#}}`、开始节点变量 → `{{input}}`；其他 `sys.*` → `{{#vars.*#}}`；节点引用保留）；缺失/空 → `{{input}}`。Dify 的 `variables` 等额外字段忽略（非空时产生 warning，不阻断）。边、位置、title 沿用现有逻辑。
- **Export**：Studio `answer` → Dify `answer` 节点：`data: { ...base, answer: convertExportText(answerTemplate || '{{input}}'), variables: [] }`；`{{input}}` 导出为 `{{#sys.query#}}`。
- 导入后的终端校验改为「至少一个 end/answer 终端」；错误码仍为 `DIFY_DSL_NO_END`（消息提及结束/回答）。多终端时 warning 提示「运行时要求至少一个」。
- Roundtrip 稳定：answer 节点导出 → 再导入 → 再导出的节点结构一致（有 answer-smoke 覆盖）。

## 与 End 的区别速览

| | End | Answer |
| --- | --- | --- |
| 输出 | 上游输入透传 | 自身模板渲染（默认 `{{input}}`） |
| Dify DSL | `end` 节点（`outputs: []`） | `answer` 节点（`answer` 模板 + `variables: []`） |
| 定位 | 传统 workflow 终端 | Chatflow 风格回答终端 |

## Client 集成（lead，2026-12-29）

- 节点面板「基础」新增 **回答**（ANS，绿色 glyph）；画布节点类型 `answer`（tag `ANSWER`，绿色 pill）；`nodePreview` 显示回答模板；Answer 节点只有左侧入线 handle，**没有右侧出线 handle**，因此不能继续连线。
- Inspector：节点标题/ID 通用字段 + 「回答内容」textarea（`answer`，默认 `{{input}}`）+ 提示「支持变量…；「回答」是终端节点，没有出线；可同时存在多个回答分支」；`模板 / 条件 / 变量赋值 / HTTP / Agent / Answer` 等节点底部都有「可用变量」面板（Answer 也在内），但终端节点（End/Answer）不会作为其他节点的可用变量候选。
- 运行/流式/取消/历史/预览均复用现有流程：Answer 作为终态出现在步骤列表与运行画布状态标记中；运行面板最终输出为 Answer 模板渲染结果。
- 删除/撤销/重做/导入导出对 Answer 与普通节点一致（无出线 handle，所以不会产生非法出线；Host 仍校验并拒绝 Answer 出线）。

## 限制

- 不做 Chatflow 的流式回答 / 人工输入（human-input）；Answer 是同步终态输出，无 `node-token`。
- tool / 知识库 / 迭代 / 循环等 Dify 节点仍不支持（导入时跳过并 warning）；Agent 仍为占位导出 / 简化导入；多 case 条件分支仍只导出第一个 case。
- DSL 中多个 Answer / 多分支只映射图结构；Dify 侧对多终端、无 End 工作流的兼容性需在真实 Dify 导入时验证。
- Answer 不产生 `node-token`；流式输出仅 LLM 节点。

## 验证

- `node tests/answer-smoke.mjs`：无 End 运行、模板解析、if-else 双 Answer 分支、终端校验（无终端/有出线/无入线）、预览 stopAt、Dify DSL import/export/roundtrip、旧节点回归。
- 既有套件（host/stream/cancel/run-history/node-debug/dify-dsl/agent-node）全部通过，旧工作流行为不变。
- ✅ 真实 GUI 验证（2026-12-29，DSH 0.4.0-rc.1，临时工作流 `开始 → 回答`，**无 End**）：
  - 节点面板「基础」显示「回答 — 终端输出回答文本（Chatflow 风格）」；画布渲染 `ANSWER 回答` 节点，右侧无出线 handle；选中后 Inspector 显示 `ANSWER` pill、节点名称「回答」、`可用变量 (3)`、`回答内容` textarea 值 `答复：{{input}}` 及提示；
  - 点击「运行」：`运行完成`，最终输出 `答复：hello answer`（Start 输入 `hello answer`）；步骤为「开始 0 ms」「回答 1 ms」；画布两节点均绿色 ✓；「历史 (1)」出现；
  - 截图：`docs/screenshot-answer.jpg`；验证后恢复默认工作流（SHA-256 `B147…CB0FF` 一致）、移除测试历史文件/目录，并刷新历史视图确认空历史自动关闭。
- 真实 GUI 未逐一验证：if-else 双 Answer 分支运行、无终端/Answer 出线等非法图的错误展示、Dify DSL 导入导出（这些由 `tests/answer-smoke.mjs` 覆盖；Client 错误展示沿用既有 banner）。
