# 参数提取器（Parameter Extractor）

参数提取器调用 DSH 模型，把输入文本转换成一组结构化参数。每个参数作为独立字段输出；`__is_success` / `__reason` / `__usage` 报告提取是否通过校验以及模型用量。

## 界面与配置

- 节点面板「逻辑与数据」分组中的 **参数提取器**（英文 **Parameter Extractor**），画布标签为 `PE`。
- **输入变量**：默认 `{{input}}`，支持 `{{#nodes.<id>.<field>#}}` 和 `{{#vars.<name>#}}`。运行时解析后作为待提取文本，不能为空。
- **指令（可选）**：补充提取规则，支持变量，会随参数 Schema 一起交给模型。
- **提取参数**：至少 1 个、最多 30 个。每项包含：
  - **名称**：以字母或下划线开头，只含字母、数字、下划线，最长 30 字符。名称不能以 `__` 开头（保留给输出标志），也不能重复。
  - **类型**：`string`、`number`、`boolean`、`array[string]`、`array[number]`、`array[object]`、`array[boolean]`。
  - **描述**：必填；会写入发给模型的 JSON Schema。
  - **必填**：参与模型提示和结果校验；缺失时 `__is_success=0`。
  - **枚举选项**（仅 `string`）：可选，每行或逗号分隔。设置后会作为 JSON Schema 的 `enum`，并校验输出值必须属于该集合；导出 DSL 时写为 `select` 类型。
- 支持添加、删除、上下移动参数。参数为空时无法保存/运行。默认新建节点不预置参数，需要先添加。
- 模型配置与 LLM 节点一致：可留空跟随 DSH 默认模型，或指定 provider/model；支持共享模型变量、温度、最大 Token 与推理强度；变量带 completion 参数时优先使用变量参数。
- 视觉：可启用本地图片路径并随提取请求发送（PNG/JPEG/WebP/GIF，最多 8 张）。
- 参数改名不会自动改写其它节点中的 `{{#nodes.<id>.<参数名>#}}` 引用；改名后请相应更新下游引用。

## 提取过程

- 系统消息声明这是参数提取引擎，要求只返回一个 JSON 对象，键必须与 Schema 完全一致，不允许额外键；缺失的可选参数仍返回对应类型的空值，必填参数不得编造。
- 用户消息是一个 JSON 载荷：
  - `input_text`：解析后的输入文本；
  - `schema`：根据参数列表生成的 JSON Schema（`type: object`、`properties`、`required`；数组带 `items`；字符串可带 `enum`）；
  - `instructions`：解析后的指令（无指令时为空字符串）。
- 节点解析模型返回的 JSON（容忍 `<think>` 标签与 Markdown 代码围栏），然后按下面的规则校验与转换。

## 校验与转换语义

校验顺序与参考实现一致：

1. **键数量**：返回对象的键数必须等于配置参数数量；多键、少键都算失败。
2. 逐参数检查：
   - 必填参数缺失 → 失败；
   - 值类型不匹配（按 JSON 类型严格判断）→ 失败；
   - 字符串参数设置了枚举选项且值不在枚举中 → 失败。
3. 遇到第一个失败后停止校验，记录 `__reason`，但运行仍正常结束；随后对每个参数独立做类型转换/兜底。

类型转换规则：

| 类型 | 接受的值 | 缺失/非法时的结果 |
| --- | --- | --- |
| `string` | 字符串 | `""` |
| `number` | 有限数字；数值字符串或布尔值也会在兜底时转换（布尔转 1/0） | `0` |
| `boolean` | 布尔值；整数在兜底时转布尔 | `false` |
| `array[string]` | 字符串数组 | `[]`；非字符串元素被丢弃 |
| `array[number]` | 数字数组 | `[]`；可转换的数值字符串/布尔元素保留，其余丢弃 |
| `array[object]` | 对象数组 | `[]`；非对象元素被丢弃 |
| `array[boolean]` | 布尔数组 | `[]`；非布尔元素被丢弃 |

因此，`__is_success=0` 并不表示没有值：例如模型返回 `"30"` 作为数字字段，校验会标记失败，但输出值仍会转换成数字 `30`。

- 模型响应完全不是 JSON 对象时，所有参数使用默认值，`__is_success=0`，`__reason` 说明无法解析。
- 模型调用本身失败（服务不可用、超时、取消等）会按普通节点失败处理，不会生成成功结果。
- 不提供节点级重试/默认值/异常分支配置。

## 输出字段

| 字段 | 类型 | 内容 |
| --- | --- | --- |
| 主输出 / `text` | string（JSON） | 所有参数的**类型化** JSON 对象，例如 `{"name":"李雷","age":30}` |
| 每个参数名 | 按参数类型序列化 | `string` 原样；数字为十进制文本；布尔为 `true`/`false`；数组/对象为 JSON 文本 |
| `__is_success` | string | 校验通过为 `1`，否则为 `0` |
| `__reason` | string | 失败原因；成功时为空字符串 |
| `__usage` | string（JSON） | 本次模型调用的 token 用量 |
| `usage`（运行结果级） | object | 汇总到运行的 token 统计 |
| `provider` / `model`（步骤） | string | 实际生效的模型 |

- 下游节点的 `{{input}}` 是全部参数的 JSON；也可用 `{{#nodes.<id>.<参数名>#}}`、`{{#nodes.<id>.__is_success#}}`、`{{#nodes.<id>.__reason#}}`、`{{#nodes.<id>.__usage#}}`。
- 可用变量面板会列出每个参数和三个保留字段；参数列表或类型变化后，已引用字段需自行核对。
- 运行步骤在 `__is_success=0` 时显示「提取校验未通过」chip；字段明细中包含完整校验结果。
- 单节点运行与「运行到此节点」同样返回提取字段和成功标志。
- 节点不写 `result.outputs`；需要把提取结果返回给调用者时，请接输出节点或模板节点。

## 保存校验与错误

- 保存/校验（`INVALID_WORKFLOW`）：
  - 缺少参数、参数超过 30 个；
  - 参数名不合法、超过 30 字符、以 `__` 开头、重复；
  - 类型不支持；
  - 描述为空；
  - 模型变量选择器格式错误。
- 运行时：`PARAMETER_EXTRACTOR_PARAMETERS_REQUIRED`、`PARAMETER_EXTRACTOR_QUERY_EMPTY`、共享模型变量错误码以及 LLM 调用错误码。
- 兼容别名：`bool` → `boolean`；`select` → `string` + 枚举选项（缺少选项时保留为普通字符串并 warning）。
- 模型调用模式使用提示词（prompt）；DSL 的 `reasoning_mode=function_call` 会按提示词模式执行并给出 warning，导出时写回 `prompt`。
- 不支持对话记忆（`memory`）；导入时忽略并 warning。

## DSL 兼容

- 导入：
  - `query`（或兼容字段 `query_variable_selector`）→ 输入模板；
  - `parameters[]` 的 `name`/`type`/`description`/`required`/`options` → 提取参数；`bool`→`boolean`，`select`→`string`+枚举；
  - `instruction` → 指令（变量引用转换）；
  - `model.completion_params` 的 `temperature`、`max_tokens`、`reasoning_effort` 保留，provider/model 不导入并 warning；
  - `model_selector` → 共享模型变量；`vision` 只保留启用状态与 detail；`memory` 忽略并 warning；
  - 非法/重复参数名或未知类型按项跳过并 warning；空描述用默认描述兜底并 warning。
- 导出：
  - `query` 写回 `query_variable_selector` 对应的选择器（非单一引用时回退 `sys.query` 并 warning）；
  - `parameters` 写回当前类型；带枚举的字符串写为 `select` + `options`；
  - `instruction`、占位 `model`（`dsh-default`）、`reasoning_mode: 'prompt'`、`vision`、可选 `model_selector`；
  - 不导出 `memory`。
- 完整映射表见 [DIFY-DSL.md](./DIFY-DSL.md)。

## 验证

- 自动化：`tests/parameter-extractor-smoke.mjs` 覆盖多类型提取、Schema 提示词、`__is_success`/`__reason`/`__usage`、类型/数量/必填/枚举校验、无 JSON 兜底、共享模型变量、查询/指令模板解析、预览、保存校验和持久化。该套件已纳入 `npm run check`（29 个 smoke + 客户端 smoke）。
- DSL：`tests/dify-dsl-smoke.mjs` 覆盖参数提取器的导入、导出、`select`/`bool` 映射、函数调用模式降级与往返。
- 真实 DSH：临时工作流「开始 → 信息提取 → 整理结果 → 输出」运行真实默认模型；输入“我叫李雷，今年30岁，来自北京，喜欢篮球和音乐，是会员。”，结果：
  - `name=李雷`、`age=30`、`city=北京`、`hobbies=["篮球","音乐"]`、`member=true`、`__is_success=1`；
  - 下游模板输出 `姓名=李雷 年龄=30 城市=北京 爱好=["篮球","音乐"] 会员=true 成功=1`，输出节点 `extracted` 取得该文本；
  - 验证后已恢复验证前的数据目录。
