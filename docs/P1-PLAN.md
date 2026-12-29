# P1 计划：从单链路 P0 到多节点工作流 MVP

> 状态：**进行中**（2026-12-29：P1.0 完成；11 类节点（含真实 DSH Agent 与模型覆盖 UI、Answer、知识检索）、多工作流、Dify DSL 子集导入导出、撤销/重做、流式运行、取消运行、运行历史、单节点调试（运行到此节点 + 仅运行节点）、画布运行态标记已落地并实测；P2 运行监控、本地知识库、知识检索节点与 DSH 工具发布已启动，见 [P1-PROGRESS.md](./P1-PROGRESS.md)）
> 目标：在 DSH 内以原生插件形式提供可用的 Dify 风格工作流编辑器与执行器；无需 Docker/Python 服务。
> 量级：约 4–6 周（一名熟悉 React/TS 与 DSH 插件的开发者 + AI 辅助）；以 P1.0 细化后的清单为准。

## 1. P1 范围（建议先做这些）

### 1.1 引擎与数据模型

- 把 P0 的“单链路线性执行”升级为 Dify 风格图执行：
  - 节点注册表（type → schema / executor / UI panel）；
  - 变量池（节点输出路径、`{{#node.variable#}}` 或统一变量选择器—P1 先定一种并写入 DSL 适配器）；
  - 分支（if-else）与显式条件边；
  - 节点级输入/输出/耗时/用量/错误记录；运行历史。
- 从 P0 的 `StudioWorkflow` 平滑迁移；保存旧 `workflow.json` 仍可加载。
- 运行协议：保留 HTTP 一次性 `/run` + 步骤明细；新增 NDJSON `/run-stream` 事件流（节点事件 + LLM token），运行面板实时显示（2026-12-29 已落地）。

### 1.2 节点（Batch A 精简版，按优先级）

| 优先级 | 节点 | 说明 |
|---|---|---|
| P1 | `llm`（增强） | 变量选择器、模型覆盖 UI（provider/model/reasoningEffort）、temperature、流式输出（已落地） |
| P1 | `if-else` | 条件表达式/比较运算；显式分支；DSH 变量引用 |
| P1 | `code` | 执行 Python/JS 片段：经 DSH 沙箱/受控本机进程，不走 Dify sandbox；明确禁止网络或按策略控制 |
| P1 | `http` | 带 SSRF 防护的 HTTP 请求（或先复用 DSH web fetch 能力）；超时/错误处理 |
| P1 | `template-transform` | 模板渲染（{{var}}） |
| P1 | `variable-assigner` | 变量赋值/聚合（与变量池配套） |
| P1 | `start`/`end`/`answer` | 输入变量定义、输出、回答节点（Chatflow 前置） |
| P1 后段 | `tool` | 映射 DSH tools/MCP（先只读/白名单工具） |
| P1 后段 | `question-classifier` / `parameter-extractor` | 依赖 LLM 的结构化输出；评估 DSH 模型能力后加入 |

**P1 不做**：Dify Agent-v2（策略/工具市场版）、Knowledge base/RAG、Human-input 表单、Trigger 节点、DSL 完整 27 节点、Dify 插件市场、多租户、发布/监控/知识库页面。这些按原总方案 P2/P3 推进；其中 **P2 运行监控基础版**（[MONITOR.md](./MONITOR.md)）、**本地知识库基础版（词法检索）**（[KNOWLEDGE.md](./KNOWLEDGE.md)）、**知识检索节点**（[KNOWLEDGE-NODE.md](./KNOWLEDGE-NODE.md)）与**发布为 DSH 工具**（[PUBLISH.md](./PUBLISH.md)）已完成。（DSH Agent 节点已作为简化实现加入，见 [AGENT-NODE.md](./AGENT-NODE.md)。）

### 1.3 画布与编辑体验

- 节点面板分类（开始/逻辑/数据/模型/工具…）；不同节点颜色/图标，按 DSH 主题 token。
- 每类节点的 Inspector 表单（复用 P0 的字段样式）；变量选择器（上游节点输出列表）。
- 连线校验（类型/端口/环检测）；删除节点/连线；撤销重做（先做简单的历史栈）；自动布局（可选）。
- 运行面板：节点级状态、流式输出（后段）、错误定位、运行历史（最近 N 次）。
- 可保存多个工作流（App 列表 / 名称 / 最近打开）；为 P2 知识库/发布预留页面入口（tab 或侧栏）。

### 1.4 Dify DSL 兼容（子集）

- 按 `docs/research/dify-canvas-extraction.md`：Dify DSL 当前 `0.7.0`，graph 信封 `{nodes, edges, viewport}`；无独立前端 serializer；节点 data 字段以各节点 schema 为准。
- 新建 `src/shared/dify-dsl.ts`：Dify DSL 子集 ↔ 本插件 `StudioWorkflow` 双向适配；P1 先支持 start/llm/end/if-else/code/http/template/variable-assigner；无法映射的节点保留提示并拒绝/标记。
- 提供“导入 Dify 工作流 JSON”入口（P1 后段），导出采用本插件 schema + 兼顾 Dify 字段。

### 1.5 持久化与安全

- 数据目录：`$DSH_HOME/workflow-canvas/`；每工作流一个 JSON 文件或 SQLite；P1 先 JSON（保持可读），加 revision/updatedAt。
- `/workflow-canvas` API：bootstrap/save/run + 新增 list/create/delete/duplicate/runHistory；参数校验/大小限制；保持同源校验。
- 代码/HTTP 节点的沙箱、SSRF、审批策略：默认保守（禁止外网或按 DSH 配置），写清楚限制。

## 2. P1 里程碑（建议）

| 里程碑 | 内容 | 验收 |
|---|---|---|
| P1.0（2–3 天） | 节点/变量/图模型设计定稿；拆分 `engine/`、`nodes/`、`shared/schema`；向后兼容 P0 数据；制定节点 I/O 契约 | **已完成**（2026-12-28）：[P1.0-DESIGN.md](./P1.0-DESIGN.md)；P0 测试通过 |
| P1.1（1 周） | 节点注册表；start/end/answer/llm（增强）/template；变量池；多工作流/保存 | **基本完成**：start/end/answer/llm/template/if-else/variable-assigner 已落地并实测；多工作流、LLM/Agent 模型覆盖 UI、流式输出已完成 |
| P1.2（1–1.5 周） | if-else 显式分支；code（DSH 沙箱）；http；variable-assigner | **基本完成**：if-else / variable-assigner / code / http 已落地并实测；tool 等后续节点待做 |
| P1.3（1–1.5 周） | 画布体验：分类面板、变量选择器、节点状态/运行历史、撤销重做、连线校验、多工作流 | **部分完成**：分类面板、多工作流（新建/复制/切换/删除/命名、点击添加节点）、撤销/重做、流式节点状态与画布运行态标记、取消运行、运行历史（列表/回放/清空）、单节点调试（运行到此节点 + 仅运行节点）已落地并实测；变量自动插入/连线校验待做 |
| P1.4（1 周） | Dify DSL 子集导入导出；测试与文档；性能/大小检查 | **已完成（2026-12-28）**：适配器 + API + 导入/导出按钮；真实 GUI 导入样例并运行输出 `Imported: hello from dify`；测试全绿；有损项见 [DIFY-DSL.md](./DIFY-DSL.md) |

## 3. 验收标准（P1 完成）

- 能在 DSH 内不借助 Docker/Python 服务完成：新建多节点工作流（含 LLM、IF-ELSE、Code、HTTP 中至少 3 类）→ 保存 → 重新打开 → 运行 → 查看节点级结果；
- 已有 P0 的 `workflow.json` 可被读取/迁移；
- `tsc --noEmit`、构建、client smoke、host smoke、引擎/节点单测全部通过；
- 旧插件 `dsh-visual-workflow` 仍未被修改/共享；
- 明确记录 P1 未做的节点/功能，并给出 P2 清单。

## 4. 风险与待确认

- **Code 节点沙箱**：DSH 内执行用户代码需要明确哪一层沙箱/权限；P1 先做受控本机进程 + 超时/资源限制，是否允许网络需确认。
- **HTTP 节点**：需 SSRF 防护与内网访问策略；可用 DSH `web` 服务或受控 fetch。
- **变量系统设计**：P1 需一次定清（DSH 变量引用语法、节点输出 schema），否则会返工。
- **模型能力**：tool 节点仍需工具调用循环/权限映射；Agent 节点已走 `ctx.agents` 官方路径（真实工具调用已验证，审批路径待补测）。
- **DSH rc 版本**：锁定 0.4.0-rc.1，升级前跑回归。
- **范围**：P1 只做上述节点；Knowledge/发布/监控/完整 27 节点放 P2/P3，避免一次承诺过大。
- 参考：`docs/research/dify-canvas-extraction.md`、`docs/research/p0-runtime-api.md`、`docs/research/p0-client-build.md`。
