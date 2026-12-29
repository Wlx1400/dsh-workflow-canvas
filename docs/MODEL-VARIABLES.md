# 模型变量：环境变量 LLM 类型（Block E）

日期：2026-12-29

依据：Dify 文档《[大语言模型](https://docs.dify.ai/zh/self-host/use-dify/nodes/llm.md)》的「跨节点共享模型配置」；Dify 前端 `EnvironmentVariable` / `LLMEnvironmentVariableValue`、`resolveLLMNodeModel` 与 `parse_llm_model_selector` 契约。

本文件记录插件对「把模型配置存入环境变量，多个 LLM 节点共用」的实现。当前仅支持 Dify 的 **LLM 类型**环境变量；string / number / secret 环境变量与模板变量引用尚未实现。

## 1. 数据模型

应用级环境变量保存在工作流文件中（`StudioWorkflow.workflow.environmentVariables`），不是运行时的进程环境变量：

```ts
interface StudioModelVariableValue {
  provider: string
  model: string                   // Dify 的 value.name
  mode: 'chat'
  completionParams?: {
    temperature?: number
    maxTokens?: number
    reasoningEffort?: string
  }
}

interface StudioEnvironmentVariable {
  id: string
  name: string                    // 变量名，同时用于 LLM 节点引用
  valueType: 'llm'
  value: StudioModelVariableValue
  description?: string
}

interface StudioNodeData {
  modelSelector?: ['env', string] // 例如 ['env', 'SHARED_MODEL']
}
```

- 只支持 `valueType: 'llm'`；其他类型在保存归一化和 DSL 导入时会被拒绝/跳过。
- `mode` 固定为 `chat`；DSH 路由使用对话模型。
- 变量名需匹配 `^[A-Za-z_][A-Za-z0-9_]*$`，应用内唯一，最多 80 字符；最多 50 个变量。
- 环境变量最多 50 个；值中的 provider/model 必填。
- 环境变量的 completion 参数只支持 temperature、maxTokens、reasoningEffort；Dify 的其他参数在导入时 warning 忽略。

## 2. 界面

### 2.1 模型变量面板

顶部工具栏新增 **模型变量** 按钮（`toolbar.modelVars`），打开「模型变量（环境变量 LLM 类型）」模态：

- 左侧列出所有变量（名称、provider / model），底部「+ 新建模型变量」；
- 新建变量会按当前 DSH 默认模型预填 provider/model，并生成唯一的 `MODEL_VAR` 名称；
- 右侧编辑：变量名、DSH 模型（provider / model）、温度、最大输出 Token、推理强度、说明；
- 删除变量时，引用它的 LLM 节点会自动切回节点级模型（`modelSelector` 清除）；变量改名会自动同步引用它的 LLM 节点；
- 所有编辑即时进入画布状态并标记未保存，参与撤销/重做；保存后写入 `workflows/<id>.json`。

### 2.2 LLM Inspector 的变量模式

LLM Inspector 的模型区新增 **使用工作流环境变量模型（共享）** 复选框：

- 未勾选：保持原有的节点级模型覆盖（provider / model + 参数）。
- 勾选后：显示模型变量下拉，列出所有 LLM 类型变量；选中后节点数据保存 `modelSelector: ['env', 名称]`；
- 显示「生效模型」：变量中的 provider / model；未配置 completion 参数时提示节点的温度/Token/推理强度作为回退；
- 变量已配置 completion 参数时，节点级温度/最大 Token/推理强度输入框禁用，并提示参数来自变量；
- 若引用的变量不存在，Inspector 显示错误提示，运行时报 `LLM_ENV_MODEL_NOT_FOUND`（400）；
- 「管理模型变量」按钮可直接打开模型变量面板。

### 2.3 引用语义

- 变量按 **名称** 引用；一个变量可被任意多个 LLM 节点引用。
- 修改变量的 provider / model 或参数后，所有引用节点在下一次运行时共享新配置，不需要逐个修改节点。
- 未配置 `completionParams` 时：provider/model 来自变量，节点的温度、最大 Token、推理强度仍作为回退。
- 配置了 `completionParams` 时：按 Dify 的解析语义（`completion_params ?? node.completion_params`）整体替代节点参数；节点上的参数值保留但被忽略，Inspector 会禁用这些输入。
- `modelSelector` 对 Agent 节点暂不开放；当前只用于 LLM 节点。

## 3. 运行解析与错误

`LLMRun` 执行前解析：

1. 若 `data.modelSelector` 为 `['env', name]`，在当前工作流的 `environmentVariables` 中查找同名的 `valueType='llm'` 变量。
2. 找不到 → `LLM_ENV_MODEL_NOT_FOUND`（400），不调用模型。
3. 变量 `mode !== 'chat'` → `LLM_ENV_MODEL_MODE_INVALID`（400）。
4. provider/model 使用变量值；completion 参数按 §2.3 的规则。
5. 请求仍通过 `ctx.llm.stream()`（`callModel`）发送，未绕过 DSH LLM 服务。

## 4. Dify DSL 映射

导入：

- `workflow.environment_variables` 中 `value_type: 'llm'` 的条目 → `environmentVariables`：
  - `id`、`name`、`description` 保留；
  - `value: { provider, name, mode, completion_params }` → `{ provider, model: name, mode: 'chat', completionParams }`；
  - `completion_params.temperature` / `max_tokens` / `reasoning_effort` 被映射；未知参数 warning 后忽略；
  - `mode` 不是 `chat` 的条目 warning 后跳过；
  - 非 `llm` 类型的条目 warning 后跳过。
- LLM 节点 `model_selector: ['env', 名称]` → `modelSelector`；如果对应变量不存在/不是 LLM，给出 warning，运行时再报错。
- 节点原有 `model.completion_params` 仍然导入，作为变量无 completion 参数时的回退。
- `model_selector` 为 `[]`、格式错误或其他形式时 warning 忽略，按节点级模型处理。

导出：

- 所有 LLM 类型环境变量写入 `workflow.environment_variables`（含 `id/name/description/value_type/value`，`value.name` 对应内部 `model`）；
- 引用变量模式的 LLM 节点写出 `model_selector: ['env', 名称]`；
- 模型对象仍是 `dsh-default` 占位（Dify 以环境变量的 provider/model 为准），并给 warning 说明；
- 当前不支持非 LLM 环境变量，导出 warning 中注明。

## 5. 验证

### 5.1 自动化

- 新增 `tests/environment-variables-smoke.mjs`（共 18 个 smoke）：
  - 环境变量提供 provider/model，并覆盖节点的 provider/model；
  - 变量带 completionParams 时覆盖节点温度/maxTokens/reasoningEffort；
  - 变量不带 completionParams 时回退到节点级参数；
  - 引用不存在的变量 → 400 `LLM_ENV_MODEL_NOT_FOUND`，不调用模型；
  - 未知 completion_params 字段（如 top_p）被安全忽略；
  - 保存/加载保留环境变量及 LLM 节点 `modelSelector`。
- `tests/dify-dsl-smoke.mjs` 增加：`environment_variables`（LLM 类型）与 `model_selector` 导入/导出往返；非 LLM 类型 warning 跳过；`top_p` warning 忽略。
- `package.json` 的 `check` 增加 `tests/environment-variables-smoke.mjs`；18 个 smoke + client smoke + `tsc` + 构建通过。

### 5.2 真实 DSH（0.4.0-rc.1 Desktop）

- 在默认工作流的 Studio 中打开「模型变量」，新建并命名为 `SHARED_MODEL`，模型选为 `qwen-token-plan-cn / deepseek-v4.1-flash`（DSH 默认模型），completion 参数留空；
- 选中 LLM 节点，勾选「使用工作流环境变量模型（共享）」，绑定 `SHARED_MODEL`；Inspector 显示生效模型 `qwen-token-plan-cn / deepseek-v4.1-flash`；
- 运行默认工作流（未保存改动）：真实运行成功，步骤显示 `qwen-token-plan-cn/deepseek-v4.1-flash`（901 ms），最终输出：
  `Dify 与 DSH 之间不存在公开确认的直接技术或产品关系，二者通常只是名称缩写相近，容易混淆。`
  运行记录 `ms=904`、source `stream`、usage `28 in / 28 out / 56 total`。
- 真实界面核验：模型变量面板、新建/改名、模型下拉、LLM 节点变量模式、变量选择、生效模型提示与运行面板；截图：[screenshot-model-variables.jpg](./screenshot-model-variables.jpg)、[screenshot-model-variable-run.jpg](./screenshot-model-variable-run.jpg)。
- 验证后恢复数据：默认工作流 SHA-256 `ECBC91B0…` 一致，`runs=1`，activeId=`default`，仅 `default` 应用；未保存的环境变量/节点改动已通过重新加载丢弃；临时备份与脚本已清理。
- 参数覆盖与缺失变量错误由自动化测试覆盖；真实 DSH 本次验证了变量创建、绑定和运行解析。

## 6. 已知限制

- **仅支持 LLM 类型环境变量**；string / number / secret 类型、`{{#env.NAME#}}` 模板引用、Dify 的环境变量面板中的其他操作未实现。
- 环境变量是工作流文件的一部分，不是宿主进程环境变量，也不会注入 DSH 或 Code 节点。
- **Agent 节点不支持变量模型**；只对 LLM 节点生效。
- completion 参数只支持 temperature、maxTokens、reasoningEffort；top_p、频率/存在惩罚、stop 等 DSH 不可用参数仍不提供；Dify 环境变量中的其他 completion_params 导入时 warning 忽略。
- Dify 导入的 provider/model 按 Dify 的命名保留，DSH 的 provider/model 目录不同，可能需要重新选择；节点模型占位仍会 warning。
- Dify DSL 导出/导入只覆盖 LLM 类型环境变量；界面也不支持其他类型。
- 没有按应用单独启停/权限隔离；环境变量编辑撤销依赖画布 undo 栈（仅当前页面内存）。
- 未做 Dify 的「环境变量在提示词/模板中作为普通变量引用」的能力。

## 7. 下一步

- **Block D：上下文与引用** —— 已完成（见 [CONTEXT-CITATIONS.md](./CONTEXT-CITATIONS.md)）。
- **Block F 剩余：Dify 文件变量/运行前上传与通用文件内容块**（Jinja2 见 [JINJA2.md](./JINJA2.md)，视觉见 [VISION.md](./VISION.md)，均已完成）。
- 其他 Dify 工作流功能：Question Classifier、Parameter Extractor、Tool、Iteration/Loop、Document Extractor、List Operator 等。
