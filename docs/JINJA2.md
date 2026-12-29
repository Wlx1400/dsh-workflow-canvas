# Jinja2 提示模板（LLM 节点 Block F 部分）

日期：2026-12-30

依据：Dify 文档《[大语言模型](https://docs.dify.ai/zh/self-host/use-dify/nodes/llm.md)》的 Jinja2 提示模板；Dify 前端 `PromptItem` / `prompt_config.jinja2_variables` / `use-llm-prompt-config`；Graphon 0.10.0 `llm_utils.render_jinja2_message` 与默认 `jinja2.Environment(autoescape=False, undefined=StrictUndefined)`；Dify 0.10.0 的 LLM 节点 `prompt_config` 契约。

本文件记录 LLM 节点按消息启用 Jinja2 模板的实现。它属于 Dify 对齐的 **Block F（Jinja2、文件/视觉）** 中的 Jinja2 部分；Block D 上下文/引用已另行实现（见 [CONTEXT-CITATIONS.md](./CONTEXT-CITATIONS.md)），视觉已另行实现（见 [VISION.md](./VISION.md)）；Dify 文件变量/运行前上传仍未实现。

## 1. 数据模型

```ts
interface LlmPromptMessage {
  role: 'system' | 'user' | 'assistant'
  text: string                       // 普通消息文本；Jinja2 消息保留作回退
  editionType?: 'text' | 'jinja2'   // 对应 Dify edition_type；缺省/text 为普通文本
  jinja2Text?: string               // 对应 Dify jinja2_text；仅 editionType=jinja2 时渲染
}

interface LlmJinja2Variable {
  name: string                       // 模板变量名
  value: string                      // 单个 Studio 模板引用，如 {{input}} 或 {{#nodes.<id>.<field>#}}
}

interface StudioNodeData {
  promptMessages?: LlmPromptMessage[]
  jinja2Variables?: LlmJinja2Variable[]
}
```

- 消息数量/长度沿用 LLM 节点限制：最多 64 条，单条 32,000 字符；空消息执行时跳过。
- `jinja2Variables` 最多 32 条，名称需匹配 `^[A-Za-z_][A-Za-z0-9_]*$`，最长 80 字符且不可重复；值最长 4,000 字符。保存归一化时非法/重复名称会返回 400 `INVALID_WORKFLOW`，不会静默覆盖已有数据。
- 同一节点可混用普通文本消息和 Jinja2 消息；普通消息仍使用原有的 `{{input}}` / `{{#nodes...}}` / `{{#vars...}}` 解析，Jinja2 消息只使用 `jinja2Variables` 映射的变量。

## 2. 界面

LLM Inspector 的每条提示消息在角色下拉旁新增 **Jinja2** 切换：

- 普通模式编辑 `text`；点击 Jinja2 后编辑 `jinja2Text`，并保留 `text` 作为回退；
- 切回普通文本时继续编辑 `text`；再次切到 Jinja2 会保留之前的 `jinja2Text`；
- 消息的上下移/删除、添加系统/用户/助手消息、节点副标题均保留；画布副标题对 Jinja2 消息以 `Jinja2 · <模板>` 形式显示。
- 只要节点中存在任一 Jinja2 消息，Inspector 就显示 **Jinja2 输入变量** 区：
  - `+ 添加输入变量` 新增一条映射，默认变量名 `var`（冲突时自动加后缀）、默认引用 `{{input}}`；
  - 每行可编辑变量名和引用；变量名自动规范为合法且唯一的名称；
  - 重命名变量会同步改写 Jinja2 模板标签（`{{ ... }}`、`{% ... %}`、`{# ... #}`）中的同名标识符，普通文本中的同名文字不替换；
  - 可删除映射；删除后模板若仍引用旧变量，运行时会以严格未定义错误失败；
  - 值必须是单个模板引用；运行前用现有模板解析器解析。指向 JSON 数组/对象的结果会自动 `JSON.parse`，因此 `{% for %}` 可遍历来自 Code/知识检索等节点的 JSON 文本；普通字符串保持字符串。
- 提示文案明确：模板只能看到映射的输入变量，不隐式提供 `input`/`nodes`/`vars`（与 Graphon 一致）。

## 3. 运行时

新增 `src/host/jinja2.ts`：

1. `buildJinja2Values(mappings, context)`：按 `name -> resolveTemplate(value, context)` 构建输入；若结果去除空白后以 `[`/`]` 或 `{`/`}` 包裹且能解析，则暴露为数组/对象，否则暴露为字符串。映射引用不存在时沿用 `VARIABLE_NOT_FOUND`（400）。
2. `renderJinja2Template(template, values)`：用 Nunjucks 渲染；渲染/语法/未定义错误统一为 `LLM_JINJA2_RENDER_ERROR`（400），在调用模型前失败。
3. 环境：`autoescape: false`、`throwOnUndefined: true`；只有映射变量可见。模板为空时返回空字符串，随后沿用空消息跳过规则。
4. 自定义过滤器：`tojson`（`JSON.stringify`）、`fromjson`（解析失败返回原值）、`items`（对象转 `[key, value]` 列表）；Nunjucks 自带过滤器（`length`、`join`、`first`、`lower` 等）可使用。
5. LLM 执行时，普通消息与 Jinja2 消息按原顺序渲染后，仍通过 `ctx.llm.stream()` 发送；未绕过 DSH，也没有新增模型调用路径。

示例：

```jinja2
{% for item in items %}{{ loop.index }}={{ item }}{% if not loop.last %};{% endif %}{% endfor %}
```

映射 `items = {{input}}` 时，若上游文本为 `["Alpha","Beta","Gamma"]`，渲染为 `1=Alpha;2=Beta;3=Gamma`。

## 4. Dify DSL 映射

- **导入**：
  - `prompt_template` 中 `edition_type: "jinja2"`（或仅带 `jinja2_text`）的消息保留为 `editionType: 'jinja2'` + `jinja2Text`；`text` 仍经现有 Dify 引用转换保留作回退。`jinja2_text` 内的源码不转换，原样保留。
  - `role="tool"` 等未知角色仍丢弃并 warning。
  - `prompt_config.jinja2_variables` 的 `{ variable, value_selector }` 转为 `{ name, value }`；`value_selector` 用现有 `selectorToRef` 转换（`sys.query`/开始节点 → `{{input}}`，其它节点 → `{{#nodes.<id>.<field>#}}`）。
  - 变量名非法、重复、缺少 `value_selector` 或无法映射时逐个 warning 跳过，不阻断导入。
- **导出**：
  - Jinja2 消息输出 `role`、`text`、`edition_type: 'jinja2'`、`jinja2_text`；普通消息不写 `edition_type`。
  - 单引用映射输出到 `data.prompt_config.jinja2_variables: [{ variable, value_selector }]`；存在 Jinja2 消息或映射时总会带 `prompt_config`（可以是空数组）。
  - 映射值不是单个模板引用时 warning 忽略（无法表示为 Dify value_selector）。
  - `jinja2_text` 内的源码不做导出转换，保证模板源码往返稳定。

## 5. 验证

### 5.1 自动化

- 新增 `tests/jinja2-smoke.mjs`（第 19 个 Host smoke，`package.json` 的 `check` 已加入）：
  - JSON 数组映射 + `{% for %}` / `{% if %}` / `loop.index` / `loop.last` / `length` / `join`；
  - JSON 对象映射、条件、`tojson`、`fromjson`、`items`；
  - 普通文本消息与 Jinja2 消息混用、角色顺序；
  - 非 JSON 字符串保持字符串；
  - 未定义变量、隐式 `input`、Jinja2 语法错误均返回 400 `LLM_JINJA2_RENDER_ERROR` 且不调用模型；
  - 保存/加载保留 `editionType`/`jinja2Text`/`jinja2Variables`；
  - 非法变量名保存返回 400 且不覆盖已保存内容。
- `tests/dify-dsl-smoke.mjs` 增加 `edition_type`/`jinja2_text`、`prompt_config.jinja2_variables` 导入导出断言，以及无效/缺失映射 warning。
- 最终回归：**19 个 Host/端到端 smoke + client smoke + `tsc --noEmit` + esbuild 构建全部通过**。
- Nunjucks 作为运行时依赖保持 external（与 `yaml` 相同）；构建不会把它打进 `lib/index.js`，安装时由 `package.json` 安装。BSD-2-Clause 声明与许可证见 `NOTICE`、`third_party/Nunjucks-LICENSE.txt`、`third_party/README.md`。

### 5.2 真实 DSH（0.4.0-rc.1 Desktop）

- 备份数据目录；在默认工作流（`开始 → LLM → 结束`）把 LLM 的 user 消息切换为 Jinja2：
  - 模板：`{% if q %}请先单独输出一行 JINJA2-OK，然后回答：{{ q }}{% else %}请回答：{{ input }}{% endif %}`；
  - 映射：`q = {{input}}`（由默认 `var` 重命名而来；界面验证重命名后模板中的 `var` 同步改为 `q`）。
- 真实运行成功，**803 ms**（步骤）/ 805 ms（运行记录）；`provider=qwen-token-plan-cn`、`model=deepseek-v4.1-flash`；输出：

  ```text
  JINJA2-OK
  Dify 是开源的大模型应用开发平台，DSH 并非其官方已知模块或概念，二者没有可直接确认的既定关系，需依据你所在文档或团队的 DSH 具体定义来判断。
  ```

  输出以 `JINJA2-OK` 开头证明条件分支和映射变量实际参与渲染；未保存修改。
- 截图：[screenshot-jinja2.jpg](./screenshot-jinja2.jpg)（Jinja2 模式 + 映射）、[screenshot-jinja2-run.jpg](./screenshot-jinja2-run.jpg)（真实运行结果）。
- 运行历史从 1 条变为 2 条；随后恢复备份、刷新历史并重新加载 UI：`default.json` SHA-256 `ECBC91B0…` 不变、`runs=1`、界面回到默认工作流且无未保存修改。
- 真实 DSH 只验证了单变量、条件与映射；循环、过滤器、错误路径、DSL 往返由自动化测试覆盖。

## 6. 与 Dify/Graphon 的差异与限制

- 模板引擎为 **Nunjucks**（JavaScript），不是 Python Jinja2。语法与常见循环/条件/过滤器接近，但不保证 Python Jinja2 的全部测试、过滤器和扩展；`{% include %}`/`{% extends %}` 等需要模板加载器的功能不可用。
- 仅映射变量可见且严格未定义，这点对齐 Graphon；但未定义检测的细节（如未定义值参与条件/运算）与 Python `StrictUndefined` 可能不同。
- 映射值为 Studio 字符串：只自动解析 JSON 数组/对象；`true`/`false`、数字等 JSON 标量保持字符串（可用 `== 'true'` 或 `|fromjson` 自行处理）。变量类型系统与 Dify 的 selector value type 不完全一致。
- 映射值只支持单个模板引用；不支持 Dify 的任意变量选择器/常量，也不支持环境变量模板引用。
- 变量重命名只替换 Jinja 标签内的同名标识符，范围比 Dify 的 `{{ old }}` 精确替换更宽（可覆盖 `{% for x in vars %}` 等），但仍可能改名过滤器参数字符串等极端内容。
- Dify 文件变量/运行前上传、通用文件内容块、记忆、`prompt_config` 其它字段未实现；视觉本地图片路径见 [VISION.md](./VISION.md)；Jinja2 消息不会自动替换 `{{#context#}}`（Block D 上下文需在输入变量中显式映射）。
- 不提供 prompts 模板的导入/导出文件、不保存生成历史；Jinja2 模板源码按用户输入保存，无沙箱隔离声明。

## 7. 下一步

- **Block D：上下文与引用** —— 已完成（见 [CONTEXT-CITATIONS.md](./CONTEXT-CITATIONS.md)）。
- **Block F 剩余**：Dify 文件变量/运行前上传与通用文件内容块（视觉已完成，见 [VISION.md](./VISION.md)）。
- 更远的 Dify 对齐：Question Classifier、Parameter Extractor、Tool、Iteration/Loop、Document Extractor、List Operator 等节点；Chatflow 专属记忆/对话变量。
