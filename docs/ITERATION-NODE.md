# 迭代节点（Iteration）

## 1. 定位

迭代节点对输入数组的每个元素执行一组子步骤，并按输入顺序收集每轮的输出。Studio 的迭代体当前实现为 **线性顺序步骤**：子步骤按顺序执行，前一步的输出成为后一步的 `{{input}}`；每个子步骤仍然是一个完整的 Studio 节点（LLM、Agent、Tool、模板、代码、HTTP 等），可在 Inspector 中编辑。

受现有单路径确定性引擎限制，当前**不支持**迭代体内的 `if-else`、`question-classifier` 分支、嵌套迭代/循环以及显式子流程连线。它们会在保存/运行/导入时被明确拒绝，而不是静默改写。

## 2. 界面与配置

- 节点面板「逻辑与数据」分组中的 **迭代**（英文 **Iteration**，画布标签 `ITER`）。
- 新建节点默认：
  - `iteratorSource = {{input}}`；
  - 顺序模式、`parallelNums = 10`、`errorHandleMode = terminated`、`flattenOutput = true`；
  - `outputField = text`，没有子步骤。
- Inspector：
  - **迭代输入（JSON 数组）**：支持变量，默认 `{{input}}`；解析结果必须是 JSON 数组；空/空白输入按 `[]` 处理；最多 `1000` 项。
  - **并行执行**（默认关闭）与 **最大并发数（1–100）**：开启后最多同时执行指定数量的项，输出与步骤仍按输入索引排序。
  - **单项失败处理**：`terminated`（默认，终止迭代）、`continue-on-error`（失败项输出 `null` 后继续）、`remove-abnormal-output`（继续并省略该失败项的输出）。
  - **拍平数组输出**（默认开启）：若每轮输出都是 JSON 数组，则拼成一维数组；否则保留每轮字符串或 `null`。
  - **迭代体（顺序步骤）**：按顺序列出子步骤，支持**添加步骤**、**上移/下移**、**编辑**、**移除**。可添加“顺序普通节点”类型：LLM、模板、变量赋值、代码、HTTP、Agent、工具、参数提取器、变量聚合器、文档提取器、列表操作符、知识检索。
  - **输出配置**：选择输出子节点（`outputNodeId`）和输出字段（`outputField`，默认 `text`）；新添加的第一个子步骤会自动成为输出节点，删除/移除当前输出节点时会回退到最后一个剩余子步骤。
  - 子步骤变量：`{{#nodes.<迭代节点ID>.item#}}` 当前项、`{{#nodes.<迭代节点ID>.index#}}` 0 起始索引；第一步的 `{{input}}` 也是当前项，后续步骤的 `{{input}}` 是前一步输出。
- 子步骤只显示在迭代 Inspector 的步骤列表中，不画在顶层画布上。点击步骤的**编辑**后，右侧切换为该子节点的完整普通编辑器，顶部显示“返回迭代「…」”提示；子步骤下不显示“运行到此节点/仅运行节点”。子步骤的“可用变量”面板会列出当前迭代的 `item`/`index` 以及可用的外层节点引用。
- 删除迭代节点会级联删除其子步骤；删除子步骤会同步更新迭代的 `bodyOrder` 与输出选择。复制工作流会连同隐藏的子步骤一起复制。
- 子步骤随迭代节点一起保存到工作流 JSON，因此节点上限（200）包含迭代子步骤。

## 3. 执行语义

1. 解析迭代输入（父级上下文中的 `input`、`variables`、`outputs` 均可用于 `iteratorSource`），再按 JSON 数组解析。
2. 校验子步骤与输出配置；没有子步骤、归属错误、输出节点不属于该迭代体等都会返回明确错误码。
3. 对每个元素 `index = 0..n-1`：
   - 当前项字符串化后作为第一步的输入；
   - 迭代父节点的输出字段临时写入局部 `outputs[迭代ID]`：`item`、`index`、`text`（其中 `text` 为当前项文本）；
   - 依次执行子步骤；每步保留自己的重试、默认值回退、模型/工具配置；子步骤失败可按 `errorHandleMode` 处理；
   - 每轮完成后按 `outputNodeId`/`outputField` 读取该轮输出；若字段不存在则记为 `null`；
   - 顺序模式下每轮成功结束后，子步骤对 `variables` 的写入会合并回父级（最后一轮写入生效）；并行模式在全部 worker 结束后按输入索引顺序合并成功轮次的变量。
4. 汇总输出数组：`flattenOutput=true` 且所有非 `null` 输出均可解析为 JSON 数组时，合并为一维数组；否则保留每轮原始值（字符串 / `null`）。
5. 节点主输出 `text` 为结果数组的紧凑 JSON；步骤字段：
   - `output`：同上；
   - `iteration_length`：输入数组长度；
   - `failed` / `succeeded`：失败/成功的项数；
   - 有模型用量时：`inputTokens` / `outputTokens` / `totalTokens`（子步骤用量之和）；
   - 子步骤的用量同时汇总到 `outcome.usage`，参与运行级 token 统计。

每个子步骤步骤记录都带 `iterationId`、`iterationIndex`、`iterationLength`；运行面板会在步骤标题旁显示 `迭代 1/3` 之类的标记。子步骤在结果 `steps` 中按“迭代父节点步骤 + 每轮子步骤”的顺序出现，并按输入索引排列。

当前运行中/流式阶段**不会向前端逐条推送子步骤事件**：实时面板显示迭代节点处于运行中，完成后通过 `run-end` 一次性展示子步骤。取消信号会传给正在执行的子节点；已取消的运行不会继续调度新项。取消的端到端真实 UI 测试未单独加入本轮，Agent/LLM 取消由既有引擎测试覆盖。

## 4. 错误码与错误处理

迭代节点自身不进入 Dify 通用错误处理节点集合（Dify 也未把 Iteration 列入通用错误处理表），而是使用 `errorHandleMode`：

- 子节点自己的 `retryConfig`、`default-value` 回退照常生效。`fail-branch` 在迭代体内不被支持，保存/运行时拒绝（没有目标分支边可走）。
- `terminated`：第一个失败项使整个迭代（以及整个运行）失败；顺序模式立即停止，并行模式等待已调度任务收敛且不再启动新项。
- `continue-on-error`：失败项在结果数组中占 `null`，其余项继续。
- `remove-abnormal-output`：失败项不进入结果数组，数组长度可能短于输入长度。
- 取消优先于所有错误模式；`RUN_CANCELLED` 不会被 `continue`/`remove` 吞掉。
- 迭代输入错误码：

| 错误码 | 场景 |
|---|---|
| `ITERATION_INPUT_NOT_ARRAY` | 输入不是合法 JSON 数组 |
| `ITERATION_TOO_MANY_ITEMS` | 数组长度超过 1000 |
| `ITERATION_BODY_EMPTY` | 没有子步骤 |
| `ITERATION_BODY_INVALID` | `bodyOrder` 指向不存在的子节点/归属错误 |
| `ITERATION_BODY_UNSUPPORTED` | 子节点类型/异常分支不受支持 |
| `ITERATION_OUTPUT_REQUIRED` / `ITERATION_OUTPUT_NOT_FOUND` | 未配置输出节点或输出节点不在迭代体 |
| `INVALID_GRAPH` | 迭代子节点存在显式连线，或顶层图非法 |
| `PREVIEW_TARGET_NOT_REACHED` | “运行到此节点”的目标位于迭代体内 |

保存/加载时的关系校验返回 `INVALID_WORKFLOW`：子节点必须属于一个已存在的迭代节点（暂不支持嵌套），子节点类型必须在线性迭代体允许列表内，不能使用 `fail-branch`，`bodyOrder` 会自动追加遗漏的直接子节点，`parallelNums` 必须在 1–100。

## 5. 与 Dify Iteration 的差异

| 维度 | Dify Iteration | 本插件迭代 |
|---|---|---|
| 迭代体 | 任意子图（含分支） | 线性顺序普通节点；不支持分支/嵌套 |
| 输入 | 数组变量选择器 | JSON 数组文本模板（默认 `{{input}}`）；类型信息仅作 DSL 元数据 |
| 输出 | `output_selector`，按 Selector 读类型化值 | `outputNodeId` + `outputField`；字段值以文本读取；`null` 表示缺失 |
| 并行 | `is_parallel` + `parallel_nums` | 同样支持；并发上限额外限制为 100 |
| 错误模式 | terminated / continue-on-error / remove-abnormal-output | 同义支持 |
| 拍平 | `flatten_output` | 全部非空输出可解析为 JSON 数组时拍平 |
| 变量 | 子图变量池、host 写回 | 每轮复制外层变量，顺序轮/并行成功后按索引合并；子图节点输出不泄漏到顶层 `outputs` |
| 类型 | 强类型 `ArraySegment` | 文本 + JSON 文本约定 |
| 子步骤步骤记录 | 每轮子引擎步骤 | 父步骤 + 带 `iterationId/Index/Length` 的子步骤；实时不逐条推送 |
| 预览 | 支持进入子图 | 暂不支持运行到子步骤；可运行到迭代节点本身 |

其他限制：每个子步骤的支持字段仍遵循相应节点自身限制；迭代子步骤不能是输出/回答/开始节点；当前没有迭代级重试或全局 `errorStrategy`；`iteratorInputType`/`iteratorOutputType` 只能随 DSL 导入导出携带，Inspector 暂不编辑；子步骤编辑使用普通节点编辑器，但没有独立子画布/自动布局。

## 6. Dify DSL 映射

- **导入**：识别 Dify `iteration` 节点与其 `iteration-start` 子节点。`parentId`/`data.iteration_id` 等被归一为 `containerId`；`iteration-start` 合成节点不导入 Studio 节点，而是用于确定线性步骤起点；子节点之间的 Dify 连线被消费为 `bodyOrder`，顶层仅保留迭代节点自己的入/出线。
  - 字段：`iterator_selector` → `iteratorSource`（`sys.query` / 开始变量 → `{{input}}`）；`output_selector` → `outputNodeId` + `outputField`；`is_parallel`、`parallel_nums`、`error_handle_mode`、`flatten_output` 直接映射；`iterator_input_type`/`output_type` 保存在节点数据中。
  - 仅支持**线性**子步骤。若子节点间出现分支/多后继，会按首条出线/节点顺序线性化并 warning；但若迭代体内含 `if-else`、`question-classifier`、嵌套迭代/循环或其它不受支持的子节点，导入会因关系校验失败而返回 `DIFY_DSL_INVALID`。Dify 的顶层循环节点另见 [LOOP-NODE.md](./LOOP-NODE.md)。
  - 缺少 `start_node_id` 或 start 连线的迭代体，会回退到首个无内部入线的子节点，再回退到节点顺序，并 warning。
- **导出**：Studio 迭代节点导出为 Dify `iteration`，写入 `start_node_id`（新生成的 `iter_start_<id>`）、`iterator_selector`、`output_selector`、`iterator_input_type`/`output_type`、`is_parallel`、`parallel_nums`、`error_handle_mode`、`flatten_output`。
  - 每个子步骤按普通节点导出，并附加 `parentId`、`data.iteration_id`、`data.isInIteration`；另生成 `iteration-start` 子节点及 `iteration-start → 第一步 → …` 的顺序边（`sourceHandle: source`、`targetHandle: target`）。
  - 若 Studio 没有类型元数据，会用 `array[string]` 占位并 warning；输入映射为 `sys.*` 时会提示 Dify 侧应改绑真实数组变量；未配置输出节点、没有子步骤也会 warning。
  - 这是线性子步骤的有损映射：Dify 侧仍需核对类型、子图结构及运行行为。详见 [DIFY-DSL.md](./DIFY-DSL.md)。

## 7. 自动化测试

- `tests/iteration-node-smoke.mjs`（纳入 `npm run check`）：归一化/保存/加载、容器关系校验、顺序执行、item/index 作用域、输入传递、输出节点选择、空/空白/非数组/超量输入、flatten 开关、缺失输出字段、变量写回、Agent 子步骤用量、子节点默认值回退、顺序三档错误模式、并行并发窗口与输出顺序、并行 continue-on-error、预览内部子步骤拒绝与运行到迭代节点、子步骤连线拒绝、嵌套/分支/fail-branch 保存拒绝。
- `tests/dify-dsl-smoke.mjs`：Dify iteration 导入（含 `iteration-start`、parentId 子节点、body 边消费）、字段映射、导出占位/合成 start/顺序边、warning、导入导出往返。
- 当前 `npm run check` 为 **33 个 smoke + 客户端 smoke**。

## 8. 真实 DSH 验证（2026-12-30）

在 DSH Desktop 0.4.0-rc.1 的真实 Studio 中，用临时工作流验证了**串行 LLM 迭代 + 并行模板迭代**：

```
开始（["苹果","香蕉","葡萄"]）
  → 串行翻译（iteration，串行，子步骤：LLM 翻译）
  → 重置数组（template，输出 ["x","y","z"]）
  → 并行标记（iteration，并行 2，子步骤：模板）
  → 输出
```

- 真实运行：**成功**，最终输出 `["word=x idx=0","word=y idx=1","word=z idx=2"]`；运行耗时 2685 ms，共 11 个步骤。
- 串行 LLM 迭代：3 次真实 LLM 调用（`qwen-token-plan-cn/deepseek-v4.1-flash`，分别 834/755/1085 ms），输出 `["apple","banana","grape"]`；迭代步骤字段 `iteration_length=3, failed=0, succeeded=3, tokens=180/195/375`；运行级 `usage` 同为 `180 in / 195 out / 375 total`。
- 并行模板迭代：3 个标记子步骤全部成功，输出 `["word=x idx=0","word=y idx=1","word=z idx=2"]`，`iteration_length=3, succeeded=3`；并行真实 UI 中未测量墙钟并发峰值，并发上限/稳定顺序由自动化测试的 2 并发用例验证。
- 真实步骤记录顺序：`开始 > 串行翻译 > 翻译×3 > 重置数组 > 并行标记 > 标记×3 > 输出`；运行面板显示 `迭代 1/3`、`2/3`、`3/3` 标记，LLM 子步骤显示真实 provider/model/ms。
- 界面核验：两个迭代节点在顶层画布渲染 `ITER` 与“迭代 · 1 步 · 串行/并行 2”预览；Inspector 显示输入、并行、失败策略、拍平、子步骤列表、输出节点/字段；点击“编辑”进入隐藏 LLM 子步骤，顶部“返回迭代「串行翻译」”，子步骤不显示运行到此节点/仅运行节点；LLM 子步骤“可用变量”中出现 `{{#nodes.iter_1.item#}}` 与 `{{#nodes.iter_1.index#}}`。
- 验证后恢复了默认数据（默认工作流 SHA-256 `ECBC91B0…`，`activeId=default`、`apps=1`、`runs=1`），并清理临时工作流/备份。
