# P1 进度记录（2026-12-28）

状态：**P1.0 完成；P1.1/P1.2 部分完成**（模板、条件分支、变量赋值已落地并实测）。Code / HTTP / Tool / Answer、Dify DSL、多工作流、撤销重做、流式输出仍在后续批次。

## 1. 本轮完成

### 1.1 数据模型 v0.2.0（向后兼容 P0）

- `src/shared/workflow.ts`：
  - 新节点类型：`template-transform`、`if-else`、`variable-assigner`；
  - `if-else` 条件：`logic: and|or` + `conditions: [{left, operator, right}]`，12 种比较运算符（equals/notEquals/contains/notContains/startsWith/endsWith/isEmpty/isNotEmpty/gt/lt/gte/lte）；
  - `variable-assigner`：`assignments: [{name, value}]`（变量名校验 + 去重）；
  - 节点/边校验与长度上限；版本 `0.1.0`（P0）与 `0.2.0` 均可加载，保存统一为 `0.2.0`。

### 1.2 Host 引擎

- `src/host/template.ts`：变量解析与比较运算纯函数。
  - `{{input}}`、`{{#nodes.<id>.<field>#}}`、`{{#<id>.<field>#}}`、`{{#vars.<name>#}}`；
  - 未解析 `{{#...#}}` → `VARIABLE_NOT_FOUND`（400），错误信息带引用路径。
- `src/host/nodes.ts`：节点执行器注册表 `start / end / llm / template-transform / if-else / variable-assigner`。
  - LLM prompt / systemPrompt 也走同一变量解析；
  - if-else 输出透传 `text` 并产生 `result` 字段 + `branch`；
  - variable-assigner 写入运行期 `variables`。
- `src/host/engine.ts`：从线性顺序升级为「确定性路径遍历」：
  - 唯一 start / end；普通节点恰好一条 `out`；if-else 恰好一条 `true` + 一条 `false`；所有节点从 start 可达；整图无环；
  - 只执行活跃分支；未执行分支不出现在步骤中；
  - 每步记录输入/输出/耗时；if-else 步骤带 `branch`；结果附 `variables`；
  - 错误统一为 `INVALID_GRAPH` / `VARIABLE_NOT_FOUND` / `INVALID_CONDITION` / LLM 错误码（含节点标题前缀）。
- `src/host/storage.ts`：加载时容忍 UTF-8 BOM（Windows 工具常写入）；损坏文件隔离为 `workflow.invalid-*.json` 并回退默认模板。

### 1.3 Client 画布

- 节点面板按「基础 / 模型 / 逻辑与数据」分组：开始、结束、LLM、模板、条件分支、变量赋值。
- 新节点 UI：
  - 模板：模板 textarea + 变量语法提示；
  - 条件分支：AND/OR 选择、条件列表（左值 / 运算符 / 右值，可增删）、true/false 两个出口与标签；
  - 变量赋值：变量名 / 值列表（可增删）；
  - 节点属性显示节点 ID（方便写 `{{#nodes.<id>.text#}}` 引用）。
- 画布：if-else 双出口；true 边绿色、false 边红色；节点徽标/调色使用 DSH 主题 token。
- 运行面板：true/false 分支标签、变量回显、步骤明细。
- 保存/加载：`toWorkflow` 输出 v0.2.0；旧 P0 文件自动迁移。
- 仍保持独立插件：不 import、不共享 `dsh-visual-workflow` 的任何内容。

### 1.4 测试

- `tests/host-smoke.mjs` 扩展覆盖：
  - P0 原有：bootstrap / save / load / run / 错误路径 / LLM failure；
  - template-transform 渲染 + `{{#nodes.<id>.text#}}` + 简写 `{{#<id>.text#}}` + `{{#vars.<name>#}}`；
  - if-else true / false 分支（未选分支不执行）、AND / OR 逻辑；
  - `{{input}}` 与 `{{#nodes.<startId>.input#}}` 在 LLM prompt 中生效；
  - 缺失变量 → 400 `VARIABLE_NOT_FOUND`；
  - if-else 缺 false 边 → 400 `INVALID_GRAPH`；环 → 400 `INVALID_GRAPH`；
  - v0.1.0 旧工作流可保存为 v0.2.0 并可运行；
  - UTF-8 BOM 的 workflow.json 可加载。
- `tsc --noEmit`、esbuild 构建、`scripts/smoke-client.mjs` 均通过。

### 1.5 真实 DSH 运行时验证

- 用临时工作流文件（v0.2.0：开始 → 条件分支 → 真/假模板 → 结束）替换 `~/.dsh/dify-studio/workflow.json`，在真实 DSH 窗口中打开 Dify Studio：
  - 新节点面板（基础 / 模型 / 逻辑与数据）正常显示；
  - 条件分支节点显示 true/false 出口与绿/红边；
  - 点击「运行」→ 状态「运行完成」，最终输出 `TRUE:ok`；
  - 步骤：开始 0 ms → 条件分支 1 ms（显示 `true 分支`）→ 真分支 0 ms → 结束；未执行假分支；
  - 验证后已恢复原 P0 工作流文件（`~/.dsh/dify-studio/workflow.json`，1468 字节，已保存于 23:26:53）。
- 截图：`docs/screenshot-p1.jpg`（主面板裁剪，无侧栏/账号信息）。

## 2. 验证中发现并修复

- Windows PowerShell `Set-Content -Encoding UTF8` 写出的 BOM 导致 JSON.parse 失败，插件已隔离坏文件并回退默认模板；随后在 `storage.ts` 增加 BOM 剥离并清理测试产生的隔离文件。此问题由真实运行时测试暴露，已加入 Host 冒烟测试。

## 3. 尚未完成（下一批）

- P1 后续节点：`code`（DSH 沙箱）、`http`（SSRF 防护）、`answer`、`tool`、`question-classifier` / `parameter-extractor`；
- LLM 节点 UI 级 provider/model/reasoningEffort/temperature 覆盖（Host 已支持，UI 暂只读默认模型）；
- 变量选择器（当前为文本提示 + 节点 ID 展示）、单节点调试、边缘校验 UI；
- 多工作流（列表/新建/删除/重命名）、撤销重做、流式输出、运行历史；
- Dify DSL 子集导入导出（`src/shared/dify-dsl.ts` 尚未实现）；
- 视觉回归：浅色主题、窄窗口、拖拽新增节点/连线的自动 UI 测试（本轮真实 GUI 验证为手工点击 + 临时工作流文件）。

## 4. 下一步

按 [P1-PLAN.md](./P1-PLAN.md) 继续 P1.2：Code / HTTP 节点与 DSH 沙箱、SSRF 策略；随后多工作流与 Dify DSL 子集。每个节点继续沿用 `src/host/nodes.ts` 注册表 + 变量解析 + 节点面板的模式，并补齐测试。
