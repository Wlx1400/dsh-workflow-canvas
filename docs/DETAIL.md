# Dify Studio（P0）

Dify Studio 是 DSH 的独立插件：在 DSH 页面内提供一块 Dify 风格的工作流画布，并直接使用 DSH 的模型服务运行，不需要 Docker、PostgreSQL、Redis 或额外的 Python 服务。

本插件与 `dsh-visual-workflow` 完全独立：不共享代码、服务、数据目录或界面入口。

## P0 能做什么

- 拖拽添加 `开始` / `LLM` / `结束` 节点，拖拽节点端点连线；
- 选中节点后在右侧编辑：
  - 开始：用户输入；
  - LLM：System Prompt、Prompt 模板（`{{input}}` 引用上游输出）；
  - 结束：汇总上游输出。
- 通过 DSH 当前默认模型执行（若未检测到默认模型，会显示提示）；
- 保存/加载工作流到 `$DSH_HOME/dify-studio/workflow.json`；
- 查看运行结果、每个节点的输入/输出与耗时。

## 怎么打开

安装并启用后，点击左侧栏的 **Dify Studio** 图标（工作流节点图标），主区域会打开工作台。

## 操作

1. 从左侧节点面板把 `开始`、`LLM`、`结束` 拖到画布；
2. 从节点右侧圆点拖到下一个节点左侧圆点连线（P0 只支持单链路）；
3. 选中节点，在右侧编辑 Prompt；`{{input}}` 会被替换为上游输出；
4. 点击 **保存** 持久化；点击 **运行** 调用 DSH 默认模型；
5. 底部显示最终输出与步骤明细；点击 **重新加载** 可恢复已保存版本。

## P0 限制（后续阶段补充）

- 仅支持 `start` / `llm` / `end` 三种节点、单链路；不支持分支、循环、变量面板、知识库、工具节点、Agent 节点；
- 只使用 DSH 默认模型；节点级 provider/model 暂不在 UI 暴露；
- 运行结果一次性返回，流式输出、单节点调试在 P1 补充；
- 暂不支持 Dify DSL 导入导出、多工作流、版本历史。

## 设计说明

- Host：Node/TypeScript，在 DSH 进程内运行；通过 `webServer` 注册 `/dify-studio` 本地 API；通过 `ctx.get('llm')` 调用 DSH LLM 流式接口。
- Client：React 19 + `@xyflow/react`（React Flow 12）；CSS 通过 DSH 主题 token（`--dsw-alias-*`）适配明暗主题；文案走 Client locale 服务。
- 数据：`$DSH_HOME/dify-studio/`；不写 DSH session log。
- 本插件当前使用 `ctx.get(...)` 运行时解析服务，不引入 `@deepseek-ai/*` 编译期依赖。

## 免责声明

本项目是独立实现的工作流实验，与 Dify（LangGenius）无关联，也不包含或分发 Dify 的前端/后端源码。
