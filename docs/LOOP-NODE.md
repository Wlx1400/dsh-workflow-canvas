# 循环节点（Loop）

## 1. 定位

循环节点按固定上限重复执行一组子步骤，支持循环变量、每轮写回和终止条件，以及显式的 `loop-end`（跳出循环）步骤。循环为**串行**执行，没有数组驱动、并行或失败继续模式。

循环体当前同样是**线性顺序步骤**：子步骤每轮按 `bodyOrder` 顺序执行，前一步输出成为后一步的 `{{input}}`。不支持循环体内的条件分支、嵌套循环/迭代或显式子流程连线；遇到 `loop-end` 即停止当前轮并跳出循环，后续步骤不会执行。

## 2. 界面与配置

- 节点面板「逻辑与数据」分组中的 **循环**（英文 **Loop**，画布标签 `LOOP`）。
- 新建节点默认：`loopCount=10`、无循环变量、无终止条件（AND 逻辑）、无子步骤。
- Inspector：
  - **最大循环次数（1–100）**：达到上限时以 `loop_completed` 结束；终止条件或 `loop-end` 可以提前结束。
  - **循环变量**：每项包含变量名、类型、取值方式与初值。
    - 类型：`string`、`number`、`boolean`、`object`、`array[string]`、`array[number]`、`array[object]`、`array[boolean]`。
    - 常量：按类型校验；数字/布尔直接输入，对象/数组为 JSON 文本；保存时规范化。
    - 变量引用：初值必须是单个引用（如 `{{input}}`、`{{#nodes.start_1.text#}}`，或引用前面已声明的循环变量 `{{#nodes.<loopId>.<label>#}}`）。
    - 变量名为合法且唯一的标识符（字母/下划线开头，仅字母/数字/下划线，最长 80，最多 20 个变量）。
  - **循环终止条件**：条件列表与 AND/OR 组合；每条由左值（变量/模板引用）、运算符与右值组成，最多 20 条。每轮结束后检查，按逻辑组合为真时立即结束。循环变量、当前轮子步骤输出和外层节点引用都可用。
  - **循环体（顺序步骤）**：可添加普通顺序节点以及 **跳出循环**（`loop-end`）步骤，支持上移/下移/编辑/移除。普通子步骤用完整节点编辑器编辑；`loop-end` 没有字段且不提供编辑按钮。删除循环会级联删除子步骤。
- 子步骤只显示在 Inspector 循环体中，不显示在顶层画布。子步骤的“可用变量”列出当前循环变量、`loop_round`、`loop_index` 及可用的外层引用。
- 子步骤可用变量：
  - `{{#nodes.<循环ID>.<变量名>#}}`：当前循环变量值；同轮后续步骤可立即看到更新。
  - `{{#nodes.<循环ID>.loop_round#}}`：当前轮次，1 基（Studio 扩展，便于条件与记录使用）。
  - `{{#nodes.<循环ID>.loop_index#}}`：当前轮次，0 基。
- **如何更新循环变量**：在循环体内使用 `variable-assigner`，变量名与循环变量同名即可（例如 `n = <某节点输出>`）。循环助手每轮在子步骤执行后读取同名变量并更新循环变量，后续步骤立即看到新值，下一轮继续使用。其他变量名的写入仍合并回外层工作流变量；循环变量本身不泄漏到外层 `variables`。
- 初值变量模式按声明顺序初始化，因此后面的变量可以引用前面已初始化的循环变量。

## 3. 执行语义

1. 校验循环体、循环次数和输出/失败相关配置；循环体至少一个步骤。
2. 按声明顺序初始化循环变量：常量使用规范化值；变量模式在当前上下文中解析单个引用（可引用 `input`、外层节点输出、工作流变量或先声明的循环变量）。
3. 对 `round = 0..loopCount-1` 串行执行：
   - 每轮使用父 `variables` 与当前循环变量（循环变量优先同名遮蔽）构造帧变量；输出上下文中写入循环变量、`loop_round`（1 基）与 `loop_index`（0 基）。
   - 首个子步骤的输入为循环节点上游输入，后续步骤为前一步主输出。
   - 子步骤保留自己的重试、默认值回退、模型/工具配置；任一子步骤最终失败则整个循环失败（无错误继续模式）。
   - 执行到 `loop-end` 时记录该步骤并标记本轮 `reachedBreak`，不再执行后续步骤。
   - 每轮结束后把同名 `variable-assigner` 的写入收回为循环变量，非循环变量写入合并到外层工作流变量。
   - 用本轮变量池（含子步骤输出）检查终止条件；条件为真或 `reachedBreak` 时以 `loop_break` 结束；否则达到 `loopCount` 时以 `loop_completed` 结束。
4. 输出：最终循环变量 + `loop_round`（最后完成轮次，1 基）的紧凑 JSON 为主输出 `text`。步骤字段：
   - 每个循环变量（最终值）；
   - `loop_round`、`loop_count`、`completed_reason`（`loop_break` / `loop_completed`）、`output`（与主输出一致）；
   - 有模型用量时：`inputTokens`、`outputTokens`、`totalTokens`。
5. 子步骤步骤记录带 `loopId`、`loopIndex`（0 基）、`loopLength`（配置的 `loopCount`）；运行面板显示 `循环 1/5` 等标记。子步骤在主步骤之后的 `steps` 中按轮次与顺序排列。

每个子步骤的 token 用量汇总到循环节点 `outcome.usage` 并计入运行级用量；没有模型用量时不会写出 token 字段或空 usage 对象。`completed_reason` 与 `loop_round` 是插件扩展输出，便于下游判断与记录。

当前流式运行**不会逐条推送子步骤事件**：实时面板显示顶层循环节点运行中，完成后通过最终结果展示子步骤。取消信号会传给当前子节点并在轮边界检查；循环取消未单独做真实 UI 端到端测试。

**未实现启动前 break 检查**：Dify 可在首轮开始前用父变量池尝试检查终止条件；本插件首轮至少执行一次，随后才检查终止条件。若终止条件只依赖外层变量且一开始即为真，仍需先执行一轮。

没有显式 `continue` 原语；一轮正常结束即进入下一轮。需要“提前继续”只能在当前线性模型中通过不触发 `loop-end` 的方式表达。

## 4. 错误码与错误处理

循环节点没有 Dify 通用错误处理（`errorStrategy`/`retryConfig` 不适用于循环节点）；失败即整个循环（及运行）失败，取消优先。

- 运行期错误码：

| 错误码 | 场景 |
|---|---|
| `LOOP_BODY_EMPTY` | 没有子步骤 |
| `LOOP_BODY_INVALID` | `bodyOrder` 指向不存在/归属错误的子节点 |
| `LOOP_BODY_UNSUPPORTED` | 循环体包含不受支持的节点或 `fail-branch` 子步骤 |
| `LOOP_COUNT_INVALID` | 运行期循环次数非法（防御性检查） |
| 子节点错误码（如 `VARIABLE_NOT_FOUND`） | 子步骤失败直接上抛，并附带“循环第 N 轮子节点「…」失败”上下文 |
| `PREVIEW_TARGET_NOT_REACHED` | “运行到此节点”的目标位于循环体内 |
| `INVALID_GRAPH` | 循环体子节点存在显式连线 |

保存/加载校验返回 `INVALID_WORKFLOW`：`loopCount` 必须是 1–100 的整数；循环变量名/类型/常量/变量引用须合法且不重复；终止条件必须有左值且运算符在支持集合内；`loop-end` 只能属于循环节点；循环体不允许分支、循环/迭代、终端节点、显式连线；`fail-branch` 子步骤被拒绝；最多 20 个变量与 20 个条件。

`loopCount` 超过上限、子步骤失败、条件引用缺失等都会使运行失败；没有 `continue-on-error` 或 `remove-abnormal-output`。

## 5. 与 Dify Loop 的差异

| 维度 | Dify Loop | 本插件循环 |
|---|---|---|
| 循环体 | 任意子图（含分支） | 线性顺序步骤；不支持条件分支/嵌套 |
| 驱动 | `loop_count`，串行 | 同；上限额外限制为 100 |
| 循环变量 | 类型化变量池 + 选择器 | 变量以文本保存，类型校验常量并在 DSL 中保留元数据；通过同名 variable-assigner 更新 |
| 初值 | constant / variable selector | 同；常量规范化，变量模式要求单个引用；后声明可引用先声明循环变量 |
| 终止条件 | `break_conditions` + AND/OR，首轮前可预检 | AND/OR 每轮结束后检查；**不做首轮前预检** |
| loop-end | 子图内可条件到达 | 线性 body 中的 `loop-end` 步骤；执行到即本轮结束，后续步骤不执行 |
| continue | 无显式原语 | 同样无；轮正常结束即继续 |
| 输出 | 循环变量 + loop_round / 变量映射 | 最终循环变量 + `loop_round` JSON；额外提供 `loop_count`/`completed_reason` |
| 错误处理 | 无容器错误模式 | 同；子步骤自身重试/默认值仍可用 |
| 运行中轮次 | 变量池/运行日志 | 子步骤上下文额外暴露当前 `loop_round`/`loop_index` |

## 6. Dify DSL 映射

- **导入**：识别 Dify `loop` 节点及其 `loop-start`（跳过合成为子步骤起点）与 `loop-end`（映射为 Studio `loop-end` 子步骤）孩子。`parentId`/`data.loop_id` 归一为 `containerId`；子步骤之间的边消费为线性 `bodyOrder`，顶层只保留循环节点自己的入/出线。
  - `loop_count`、`logical_operator`、`loop_variables`、`break_conditions` 映射为 `loopCount`、`breakLogic`、`loopVariables`、`breakConditions`；`loop_count` 超界/非整数会限制并 warning；`error_handle_mode` 忽略并 warning。
  - `loop_variables[].var_type`/`value_type`/`value` 映射；constant 值按类型转文本；variable 的 selector 经引用转换（开始变量/`sys.query` → `{{input}}`）；`sub_variable_condition` 忽略并 warning。
  - `break_conditions` 的 `variable_selector` → 左值引用，`comparison_operator` 经与 if-else 相同的映射（不支持的运算符按 equals 并 warning），`value` 转文本；`logical_operator` → `breakLogic`。
  - 循环体内的 `variable-assigner` 若目标为 `[当前循环ID, label]`，映射为同名 Studio 赋值（用于更新循环变量）；其他非 `sys.*` 目标仍 warning 跳过。`loop-end` 是真实子节点。
  - 仅支持线性步骤；分支/不可达子步骤会按顺序线性化并 warning；含不受支持的子节点类型时导入会校验失败。缺少 `loop-start` 或起始边时回退到首个无内部入线的子节点/节点顺序。
- **导出**：写出 Dify `loop` 字段、合成的 `loop-start`（`type: custom-loop-start`、`data.type: loop-start`）；每个子步骤（含 `loop-end`）按普通/`custom-simple` 节点导出并附带 `parentId`、`loop_id`、`isInLoop`、`isInIteration:false`，生成 `loop-start → 第一步 → …` 顺序边。循环变量的常量按类型转换回数字/布尔/对象/数组；variable 模式写 selector（非单一引用 warning 并置空）；`break_conditions` 写 selector/运算符/文本值。`variable-assigner` 在循环体内且目标同名时导出为 `[loopId, label]` 选择器，其余为 `sys.*`。
  - Dify 侧仍需核对循环变量、条件类型、循环体结构与行为；`loop_round`/`completed_reason` 是本插件扩展，不写入 Dify 字段。
- 详见 [DIFY-DSL.md](./DIFY-DSL.md)。

## 7. 自动化测试

- `tests/loop-node-smoke.mjs`（纳入 `npm run check`）：归一化与持久化、loopCount/循环变量/终止条件边界、循环体种类与 loop-end 归属校验、固定轮次、循环变量同名写回与同轮可见、外层变量不泄漏、AND/OR 终止条件（含子步骤输出与最后一轮 break 优先级）、显式 loop-end 跳过后续步骤、变量/常量/多类型初始化、Agent 子步骤用量汇总、子步骤失败、空循环体、预览子步骤拒绝与运行到循环节点。
- `tests/dify-dsl-smoke.mjs`：Dify loop 导入（loop-start 跳过、循环变量常量/变量模式、break conditions、loop-end、循环变量目标的 variable-assigner）、字段映射、warning、导出 loop-start/loop-end/子步骤归属与顺序边、往返。
- 当前 `npm run check` 为 **34 个 smoke + 客户端 smoke**。

## 8. 真实 DSH 验证（2026-12-30）

在 DSH Desktop 0.4.0-rc.1 的真实 Studio 中运行临时工作流（三个循环串联）：

```
开始（input=start）
  → 条件跳出（loopCount=5，变量 n=0；body：variable-assigner n=loop_round；终止条件 n ≥ 2）
  → 固定三轮（loopCount=3，变量 m=0；body：variable-assigner m=loop_round）
  → 显式跳出（loopCount=5，变量 k=0；body：variable-assigner k=loop_round → loop-end）
  → 输出（命名输出引用三个循环的变量/轮次/完成原因）
```

- 真实运行成功；`result.outputs` 与最终输出为：

```json
{
  "a_n": "2", "a_round": "2", "a_reason": "loop_break",
  "b_m": "3", "b_round": "3", "b_reason": "loop_completed",
  "c_k": "1", "c_round": "1", "c_reason": "loop_break"
}
```

- 三个循环步骤字段：
  - `条件跳出`：`loop_count=5, loop_round=2, completed_reason=loop_break`，主输出 `{"n":"2","loop_round":"2"}`；2 个 `写入轮次` 子步骤（循环 1/5、2/5）。
  - `固定三轮`：`loop_count=3, loop_round=3, completed_reason=loop_completed`，主输出 `{"m":"3","loop_round":"3"}`；3 个子步骤（循环 1/3、2/3、3/3）。
  - `显式跳出`：`loop_count=5, loop_round=1, completed_reason=loop_break`，主输出 `{"k":"1","loop_round":"1"}`；子步骤为 `写入轮次` + `跳出循环`（均循环 1/5），后续无步骤。
- 共 12 个步骤；没有模型子步骤，因此 `result.usage` 缺失且循环字段不含 token 字段（与修复后的“无用量不写空 usage”一致）。
- 界面核验：节点面板出现「循环」；顶层画布显示 `LOOP` 节点及“循环 · 最多 N 轮 · N 变量 · N 条件”预览；Inspector 显示最大次数、循环变量（名/类型/取值方式/初值）、终止条件（AND/OR 与条件行）、循环体列表、loop-end 行及输出/变量说明；点击子步骤“编辑”显示“返回循环”提示与普通 `variable-assigner` 编辑器；子步骤“可用变量”包含 `{{#nodes.loop_3.k#}}`、`loop_round`、`loop_index`；运行面板显示 `循环 1/5`、`2/5`、`3/3` 标记及 `跳出循环 循环 1/5` 步骤。
- 验证过程中发现并修复两个问题：循环字段在无模型子步骤时误写 `inputTokens/outputTokens/totalTokens=0`（空 usage 对象被累加为 0）；循环 Inspector 的提示把变量名占位符也替换成了循环 ID。修复后重新构建、重载并完成上述运行。
- 验证后恢复默认数据（默认工作流 SHA-256 `ECBC91B0…`，`activeId=default`、`apps=1`、`runs=1`），清理临时工作流/备份。

## 9. 已知限制

- 线性循环体，不支持条件分支、嵌套循环/迭代、显式 body 连线；`loop-end` 之后的步骤不会执行。
- 循环变量全部按文本保存；类型仅用于常量校验与 DSL 元数据，不进行运行时类型转换。数组/对象输出为 JSON 文本。
- 无并行、无 `continue-on-error`/异常分支/默认值回退；子步骤自身的重试/默认值仍生效，但循环节点本身不提供通用错误处理。
- 不做首轮前 break 预检；首轮至少执行一次。
- 循环变量通过同名 `variable-assigner` 更新；没有独立“写循环变量”的节点类型。变量名与外层同名工作流变量时，循环体内按循环变量遮蔽解释，循环外仍保留外层变量。
- Dify DSL 导入/导出只支持线性子步骤/线性化；Dify 的分支或嵌套循环结构不会完整保留，含不支持子节点时导入可能失败；`sub_variable_condition` 与 `error_handle_mode` 不导入；`loop_round`/`completed_reason` 不导出到 Dify。
- 实时运行不逐条推送子步骤事件；子步骤取消端到端 UI 测试未单独覆盖。
