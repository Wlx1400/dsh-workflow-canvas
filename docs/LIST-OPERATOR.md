# 列表操作符（List Operator）

列表操作符对数组执行**过滤 → 取第 N 项 → 排序 → 取前 N 项**，并输出操作后的数组、首项、末项与数量。本插件没有独立数组类型，数组以 **JSON 文本** 在节点间传递；节点用「元素类型」对 JSON 数组元素做严格校验。

## 界面与配置

- 节点面板「逻辑与数据」分组中的 **列表操作符**（英文 **List Operator**），画布标签为 `LIST`。
- **输入变量（JSON 数组）**：默认 `{{input}}`，支持模板；解析结果必须是 JSON 数组文本，例如 `["a","b"]`、`[1,2,3]`、`[true,false]` 或文件对象数组。
- **元素类型**：`string`、`number`、`boolean`、`file`。运行时严格检查每个元素；不匹配返回 `LIST_SOURCE_TYPE_MISMATCH`。`array[object]` 不在支持范围（与参考实现运行时一致）。
- **过滤条件**：开关启用后可配置多条条件（按顺序全部生效，AND）。每条包含：
  - 文件字段（仅 `file` 类型）：`name`、`type`、`extension`、`mime_type`、`url`、`related_id`、`transfer_method`、`size`；
  - 运算符；
  - 比较值（文本，支持变量模板；布尔用 true/false 下拉）。
  - 启用过滤但没有条件时，结果为空数组（与参考实现一致）。
  - 界面支持添加/删除多条条件；参考实现的编辑器通常只展示第一条，但运行时会应用全部条件。
- **取第 N 项**：开关 + 序号（1 起，支持模板）。在过滤之后、排序之前执行。
- **排序**：开关；方向 `asc`/`desc`。文件数组可选择排序字段；字符串/数字/布尔忽略字段。
- **取前 N 项**：开关 + 数量（整数）。`0` 返回空数组；负值不限制；数量大于数组长度时返回全部。
- 新建节点默认 `listSource={{input}}`、元素类型 `string`，四个操作均关闭（取第 N 项默认序号 `1`，排序默认 `asc`，限制默认数量 `10`）。

## 执行顺序与语义

1. 解析输入来源为 JSON 数组，校验元素类型。
2. **空数组短路**：输入为空数组时跳过所有操作（包括配置的取第 N 项/过滤等），成功返回空结果。
3. 按固定顺序执行已启用操作：
   1. **过滤**：依次应用全部条件（每个条件对当前结果重新过滤）；某条件不匹配任何元素时结果为空。
   2. **取第 N 项**：对当前数组取第 N 项，结果变为单元素数组。此步在排序之前，所以“先取项再排序”与“先排序再取项”结果不同。
   3. **排序**：稳定排序；字符串按 Unicode 码点，数字按数值，布尔 `false < true`；文件数组按字段（字符串字段按码点，`size` 按数值，缺失 size 按 -1）。
   4. **取前 N 项**：`slice(0, size)`；`size < 0` 不限制。
4. 输出结果。

过滤运算符：

| 元素类型 | 可用运算符 |
| --- | --- |
| `string` | `contains`、`not contains`、`start with`、`end with`、`is`、`is not`、`empty`、`not empty`、`in`、`not in` |
| `number` | `=`、`≠`、`<`、`>`、`≥`、`≤` |
| `boolean` | `is`、`is not` |
| `file` 文本字段（`name`/`extension`/`mime_type`/`url`/`related_id`） | 字符串运算符全集 |
| `file.type` / `file.transfer_method` | 仅 `in`、`not in`（列表值：JSON 数组或逗号分隔） |
| `file.size` | `=`、`≠`、`<`、`>`、`≥`、`≤` |

注意：

- 字符串 `contains` 是“比较值是元素的子串”（`item.includes(value)`）；字符串数组的 `in` / `not in` 是**元素是否为比较值字符串的子串**（参考实现的 `x in value` 语义），不是集合成员判断。例如 `["a","ap","app"]` 用 `in "ap"` 得到 `["a","ap"]`。
- 数字值经模板解析后用 `Number` 解析；空串或非数字返回 `LIST_INVALID_FILTER_VALUE`。数字相等为精确浮点比较。
- 布尔比较值必须是 `true` 或 `false`（忽略大小写）；否则 `LIST_INVALID_FILTER_VALUE`。
- `in` / `not in` 的列表值若以 `[` 开头，按 JSON 字符串数组解析；否则按逗号分隔。非法 JSON 返回 `LIST_INVALID_FILTER_VALUE`。
- 文件数组元素是普通 JSON 对象；为兼容 Dify 风格字段，允许别名读取：
  - `name` ← `name` 或 `filename`
  - `mime_type` ← `mime_type` 或 `mimeType`
  - `transfer_method` ← `transfer_method` 或 `transferMethod`
  - `url` ← `url` 或 `remote_url`
  - `related_id` ← `related_id` 或 `relatedId`
  - `size` 缺失按 `-1`
- 文件 `type`/`transfer_method` 使用其他运算符、或使用不在上述列表的文件字段，返回 `LIST_INVALID_CONDITION` / `LIST_INVALID_KEY`。

## 输出

| 字段 | 类型 | 内容 |
| --- | --- | --- |
| 主输出 / `text` | string（JSON） | 操作后的 JSON 数组文本 |
| `result` | string（JSON） | 与主输出相同（Dify 的 `result` 是数组段，本插件以 JSON 文本表示） |
| `first_record` | string | 首项序列化值：字符串原样，数字十进制文本，布尔 `true`/`false`，文件为 JSON 对象文本 |
| `last_record` | string | 末项序列化值，规则同上 |
| `count` | string | 操作后元素数量（本插件扩展字段） |

- 空数组时主输出为 `"[]"`，`first_record`/`last_record` 为空字符串（参考实现为 `None`；本插件字段只能为字符串）。
- 不产生 `usage`、`provider`、`model`。
- 下游使用 `{{input}}` 时为 `result` 的 JSON 文本；也可引用 `{{#nodes.<id>.result#}}`、`first_record`、`last_record`、`count`，需要再解析数组时可接 Code 节点或 LLM。
- 不提供节点级重试/默认值/异常分支配置。

## 错误码

| 错误码 | HTTP | 场景 |
| --- | --- | --- |
| `LIST_SOURCE_EMPTY` | 400 | 来源解析后为空 |
| `LIST_SOURCE_INVALID_JSON` | 400 | 来源不是合法 JSON |
| `LIST_SOURCE_NOT_ARRAY` | 400 | JSON 不是数组 |
| `LIST_SOURCE_TYPE_MISMATCH` | 400 | 数组元素不符合选定元素类型 |
| `LIST_ITEM_TYPE_INVALID` | 400 | 内部元素类型非法（正常保存会归一化，不会出现） |
| `LIST_INVALID_CONDITION` | 400 | 运算符与元素类型/文件字段不兼容 |
| `LIST_INVALID_FILTER_VALUE` | 400 | 数字/布尔/列表/大小过滤值无法解析 |
| `LIST_INVALID_KEY` | 400 | 文件过滤或排序字段不合法/缺失 |
| `LIST_INVALID_INDEX` | 400 | 取第 N 项序号不是整数、小于 1 或超过当前数组长度 |

- 来源引用未执行节点/未赋值变量时，沿用引擎的 `VARIABLE_NOT_FOUND`。
- 保存时遇到未知比较运算符会返回 `INVALID_WORKFLOW`；元素类型非法会回退 `string`，来源为空会回退 `{{input}}`。

## 与参考实现的差异

- 没有真正的数组 Segment/类型系统：输入输出均为 JSON 文本，`listItemType` 是必须由用户选择的类型提示；不会自动推断。
- 过滤条件界面支持多条；参考实现 UI 通常只编辑第一条（运行时同样应用全部）。
- `first_record`/`last_record` 空值为空字符串而不是 `null`/`None`；`result` 是 JSON 文本。
- 字符串排序按 Unicode 码点（与 Python 一致）；不依赖语言环境。
- 取第 N 项的非法序号统一转为 `LIST_INVALID_INDEX`（参考实现在部分情况下会抛未捕获异常）。
- 文件元素是简化 JSON 对象（兼容部分 Dify File 字段名），不是完整的 File/Segment 模型。
- 单节点运行/预览不改变上述操作语义；空输入仍短路。

## DSL 兼容

- 导入：
  - `variable` → `listSource`（选择器映射为模板引用；空/无法映射回退 `{{input}}` 并 warning）；Studio 要求 JSON 数组文本，导入时会 warning。
  - `var_type`/`item_var_type` 用于推断 `listItemType`（`string`/`number`/`boolean`/`file`，支持 `array[...]`）；无法推断或 `array[object]` 时默认 `string` 并 warning。
  - `filter_by.enabled`、`conditions[]`（`key`、`comparison_operator`、`value`）→ 多条条件；数字值转为文本、布尔值转为 `true`/`false`、字符串数组（如文件 in/not in）转为 JSON 文本、模板引用转换；未知运算符 warning 后回退 `contains`；最多 20 条。
  - `extract_by` → `listExtract`（serial 做模板转换）；`order_by` → `listOrder`（key 支持选择器数组取末段；value/direction）；`limit` → `listLimit`（缺失 size 时：启用则按 `-1` 不限制并 warning，否则 10）。
- 导出：
  - `variable` 由 `listSource` 的单一引用映射；非单一引用导出空选择器并 warning。
  - 写回 `var_type`/`item_var_type`；`filter_by.conditions[]` 写回 `comparison_operator` 与转换后的值：number/字符串/文件 size 写成字符串，boolean 写回真实布尔，文件 `type`/`transfer_method` 的 in/not in 写回字符串数组。
  - 多条条件时 warning：Dify 编辑器可能只显示第一条，但运行时会全部应用。
  - `extract_by.serial`、`order_by.{key,value}`、`limit.{enabled,size}` 按原值写回；固定提示 Studio 以 JSON 文本传递数组，Dify 侧需重选数组变量。
- 有损项：没有类型系统；Dify 数组变量需改为 JSON 文本来源；文件元素模型不同；Studio 执行校验与参考实现的存在性判断（如空数组短路）一致，但文本化输出不同。

## 验证

- 自动化：`tests/list-operator-smoke.mjs` 覆盖字符串/数字/布尔/文件过滤、全部字符串运算符、多条件、操作顺序、空数组短路、取第 N 项（含模板与越界）、排序、取前 N 项（0/负值/关闭）、文件字段别名、模板变量、错误码、归一化默认值与保存/加载。该套件已纳入 `npm run check`（30 个 smoke + 客户端 smoke）。
- DSL：`tests/dify-dsl-smoke.mjs` 覆盖列表操作符导入/导出、多条件、类型缓存推断、数字/布尔/文件值转换与往返。
- 真实 DSH：临时工作流「开始（`["banana","apple","apricot","avocado"]`）→ 列表操作符（元素类型 string；过滤 contains `a`；降序；取前 2 项）→ 结果模板 → 输出」：
  - 输出 `列表=["banana","avocado"] 首项=banana 末项=avocado 数量=2`，列表步骤耗时 1 ms；
  - 界面 Inspector 显示过滤条件、元素类型、取第 N 项、排序/方向、取前 N 项及输出说明；
  - 验证后已恢复验证前的数据目录（默认工作流 SHA-256 回到验证前值，恢复原索引和名称）。
