# Dify 前端「工作流画布 + 节点配置」可抽取度评估

- 样本：`F:\分区1\dify-dsh-eval\dify-src`（稀疏克隆，commit d37a006，2026-12-28，web v1.21.1）
- 方法：本地行数/import 静态统计（排除 `__tests__`、`*.spec.*`、`*.test.*`）；缺文件处未拉 GitHub
- 置信度：★★★=直接测量 ★★★☆=测量+推断 ★★☆=推断
- 只读任务，未修改仓库任何文件

## 1. 核心模块清单与体量

`web/app/components/workflow/` 合计 **1095 个非测试文件 / 132,968 行**。

| 模块 | 文件 | 行数 | 说明 |
|---|---|---|---|
| `nodes/` | 615 | 65,747 | 35 个节点目录；最大 `_base` 154/18,709 |
| ├ `nodes/_base/components` | 139 | 16,458 | 所有节点面板共用的表单/变量/编辑器组件 |
| ├ `nodes/_base/hooks` | 10 | ~1,866 | `use-one-step-run.ts` 1,203 行为最重 |
| ├ `nodes/llm` | 44 | 4,930 | 最重的业务节点 |
| `hooks/` | 68 | 8,792 | 顶层 41 文件；`use-nodes-interactions.ts` 2,153、`use-checklist.ts` 1,256 |
| `panel/` | 51 | 7,629 | `debug-and-preview/hooks.ts` 1,170、`env-panel/index.tsx` 805、`workflow-preview.tsx` 429 |
| `block-selector/` | 54 | 7,305 | 节点/触发器目录，强依赖 marketplace 插件查询 |
| `run/` | 57 | 5,578 | 运行日志（agent-log/iteration-log/loop-log/retry-log/tool-calls/subagent-calls） |
| `variable-inspect/` | 15 | 2,079 | 变量检查抽屉 |
| `workflow-preview/` | 18 | 1,019 | 预览面板 |
| `store/workflow/` | 16 | ~700 | 15 个 zustand slice（`index.ts` 104 行聚合） |
| 根文件 | 34 | ~4,600 | `index.tsx` 729、`types.ts` 534、`constants.ts` 279、`node-catalog.ts` 162 |
| 其它 | — | — | collaboration 19/2,833、comment 21/2,936、point-and-talk 14/3,688、header 26/2,476、utils 24/2,235 |

依赖方向（★★★，按 import 计数）：`index.tsx` → store + hooks + nodes + panel + block-selector；节点面板 → `_base/components` → `store` + `@/service` + i18n。**变量解析是唯一深度枢纽**：`_base/components/variable/utils.ts` 1,033 行 + `node-used-vars.ts` 899 行，硬编码 10+ 个节点类型（agent-v2 / human-input / data-source / trigger-plugin / variable-assigner…），任何抽取都绕不开它。

## 2. 「最小可用 Dify 风格编辑器」所需组件与卡点

最小集（★★★☆，约 8–12k 行可落地代码）：`index.tsx` 骨架 + `store/workflow`（node/panel/layout/history/draft 5 个 slice）+ `hooks`（use-nodes-interactions、use-edges-interactions、use-workflow、use-panel-interactions、use-selection-interactions）+ `custom-edge/custom-node` + `panel/index.tsx` + `nodes/_base/components`（field/split/selector/variable 子集）+ 3–5 个节点目录 + `block-selector` 简化版。

**前 10 个耦合点（含证据）**

| # | 耦合 | 证据 | 量 |
|---|---|---|---|
| 1 | `@/app/**` 应用层 | `index.tsx:45-53`（model-provider-page、`@/app/notifications`、`@/service/console`、`@/service/workflow`、`@/config`） | 1,996 处 import |
| 2 | `@langgenius/dify-ui` 私有 UI 包 | `index.tsx:17-18`（alert-dialog、cn）；`nodes/code/panel.tsx` tooltip | 1,034 处；不在 DSH 模块表，需 bundle 或换 ui-primitives |
| 3 | i18n（react-i18next + `web/i18n/locales`） | 所有面板 `useTranslation` | 1,061 处；文案 key 全在 Dify 语言包 |
| 4 | `@/service/**` 生成式 API 客户端 | `block-selector/all-start-blocks.tsx:12-18`（marketplace/consoleQuery） | 206 处 |
| 5 | 生成契约 `@dify/contracts/**` | `types.ts:1-3`、`web/types/workflow.ts:1-6` | 144 处 `@/types` + contracts |
| 6 | store 反向依赖应用 store | `store/workflow/index.ts:19-20`（`@/app/components/rag-pipeline/store`、`workflow-app/store`） | 破坏独立打包 |
| 7 | 变量解析枢纽 | `variable/utils.ts:11-60`、`node-used-vars.ts:16-36` | 1,932 行，跨 10+ 节点类型 |
| 8 | 单步运行/调试 | `_base/hooks/use-one-step-run.ts` 1,203、`panel/debug-and-preview/hooks.ts` 1,170 | 绑 SSE + console API |
| 9 | 校验清单 | `hooks/use-checklist.ts` 1,256（依赖节点默认值 + DSL 规则） | 与 store/DSL 强绑 |
| 10 | 图标/资源 | `block-icon*`、`@/app/components/base/icons`、editor-resource（monaco 45 处、lexical 32 处） | 资源体系独立 |

注：`next/router` **0 处**——该版本已迁到 React Router v8（★★★），路由不是卡点。reactflow 11.11.4 / zustand 5.1.0 / react 19.3.1（`pnpm-workspace.yaml`）。

## 3. 节点配置面板独立性（★★★）

约定统一：每个节点目录 = `default.ts` + `node.tsx` + `panel.tsx` + `types.ts` + `use-config.ts` + `use-single-run-form-params.ts`，**结构上高度可分**，但每个都拖 `_base/components`(16,458) + store + i18n + dify-ui。

| 节点 | 文件/行 | 外部依赖 | 可抽性 |
|---|---|---|---|
| `start` | 8 / 648（panel 105） | dify-ui、jotai、immer、es-toolkit、i18n | ★★★★ 最干净，纯表单 |
| `code` | 7 / 682 | dify-ui/tooltip、monaco code-editor、`_base` field/selector/split/var-list、`consoleQuery`(use-config) | ★★★★ `code-parser.ts` 纯函数可直拷 |
| `http` | 20 / 2,035 | 同上 + `curl-parser.ts`(149，纯)、key-value/edit-body/authorization 自洽 | ★★★★ 表单组件可复用 |
| `if-else` | 19 / 2,546 | `condition-item.tsx` 493；`utils.ts` 193 + `use-config.helpers.ts` 190 较纯 | ★★★☆ |
| `agent` / `tool` | 7/910、18/1,505 | tool 拖 plugin/marketplace 查询 | ★★☆ |
| `llm` | 44 / 4,930 | `panel.tsx:382` 引 `header/account-setting/model-provider-page/ModelParameterModal`（深度应用耦合）+ json-schema-config-modal 426/257/258 | ★★ 最难独立 |

结论：**start/code/http/if-else 可单独抽取（需替换 dify-ui 与 i18n）**；llm/tool/agent 与 Dify 模型供应商、插件市场深度绑定，只宜参考交互重写。

## 4. DSL / 节点 schema 位置与兼容性（★★★☆）

- 前端类型真源：`web/app/components/workflow/types.ts`(534) — `BlockEnum` L30-66（字符串联合 L67）、`CommonNodeType` L88、`Node`/`Edge` L114/L161、`VarType`/`InputVarType`
- 草稿信封：`web/types/workflow.ts` L144-174 `FetchWorkflowDraftResponse.graph = { nodes, edges, viewport? }` + `environment_variables` / `conversation_variables` / `version`
- 后端契约：`api/core/workflow/graph_config.py`（`WorkflowGraphConfigDict` / `WorkflowGraphEdgeDict`，TypedDict + 边界 pydantic 校验，注释明确「editor 存的额外 edge key 被忽略」）；`api/constants/dsl_version.py`：`CURRENT_APP_DSL_VERSION="0.7.0"`、无版本读作 `0.1.0`；`api/models/workflow.py`（WorkflowDraft ORM）
- **没有前端 serializer**：导出走服务端 `web/app/components/app/use-export-app-dsl.ts`（调 `consoleClient.apps.byAppId.export` + `downloadBlob`）。所以「DSL 兼容」= 自己写 graph JSON 解析/生成，不是复用序列化器
- 本地稀疏克隆缺 `api/core/workflow/nodes/{llm,code,if-else,http}` 的 pydantic 实体（仅 agent/agent_v2/datasource/human_input*/knowledge_*/trigger_* 在），字段级对齐需补拉 GitHub 或全量 checkout（★★☆）

适合作兼容格式：**是**，graph 三元组 `{nodes[{id,data{type,title,outputs,…}}], edges[{id,source,target}], viewport}` 稳定且跨版本（0.1.0→0.7.0）演进小；建议 DSH 插件自定义 schema + 一个 `dify-dsl` 双向适配器，而非直接吃 Dify 全量字段。

## 5. 许可证结论与建议（★★★）

`LICENSE`（修改版 Apache 2.0）关键条款：①多租户运营需商业授权；②**使用 Dify 前端时不得移除或修改 LOGO 与版权信息**（前端定义 = `web/` 目录全部组件）；③「interactive design … protected by appearance patent」（交互设计受外观专利保护）。

| 路线 | 成本 | 风险 |
|---|---|---|
| A. 直接抽代码进 DSH 插件 | 低（1–2 周出雏形），但需替换 1,034 处 dify-ui + 1,061 处 i18n + 206 处 service，实际改造量≈重写 | **高**：衍生前端 + 去 Dify 品牌即违反 ②；交互外观专利风险；多租户场景触发 ① |
| B. 参考交互自建 React Flow 画布 | 高（4–8 周），但依赖干净（@xyflow/react + zustand + ui-primitives） | **低**：只借交互思路与数据 schema；schema/常量属事实性数据，保留 NOTICE 即可 |

**建议：路线 B 为主 + 极小量路线 A**。理由：耦合密度实测（1,996 `@/app` + 1,034 dify-ui + 1,061 i18n / 132,968 行）说明「抽」的成本接近重写，而重写还能顺带把 store/变量解析换成 DSH 宿主能力；外观专利与 LOGO 条款使「抽 UI」长期不可维护。可直拷的只有无 UI、无 service 的纯逻辑/类型文件（见 §6），并保留 Apache 头与版权声明。

## 6. P1「自建画布 + Dify DSL 兼容」最小复用清单

**可直拷（纯类型/常量/纯函数，★★★）**

| 源文件 | 行 | 处理方式 |
|---|---|---|
| `workflow/types.ts` | 534 | 只取 `BlockEnum`(L30-66)、`CommonNodeType`(L88)、`Node`/`Edge`(L114/161)、`VarType`；删 `@dify/contracts`、`@/app/components/{plugins,tools,base}`、`@/types/app` import（约剩 200 行有效） |
| `workflow/constants.ts` | 279 | 节点尺寸/自定义节点类型/颜色；去 Dify 品牌串 |
| `nodes/code/code-parser.ts` + `nodes/code/types.ts` | ~120 | `extractFunctionParams`/`extractReturnType`/`CodeLanguage` 零外部依赖，原样拷 |
| `nodes/http/components/curl-parser.ts` | 149 | 纯函数，原样拷 |
| `nodes/if-else/utils.ts` + `use-config.helpers.ts` + `types.ts` | 193+190+85 | `comparisonOperator*`、条件树纯逻辑；去 i18n |
| `nodes/start/types.ts` + `default.ts` | 4+25 | 原样拷 |
| `api/core/workflow/graph_config.py` | ~40 | 作为字段契约文档参照（不改代码） |

**必须自建/改写**

1. store：15 个 zustand slice → DSH 侧 5 个（node/panel/layout/history/draft），去掉 `rag-pipeline`/`workflow-app` 反向依赖
2. 变量系统：`variable/utils.ts`(1,033) + `node-used-vars.ts`(899) 重写为 DSH 变量池 + 节点输出注册表（只借「value_selector 路径 + 类型匹配」思路）
3. UI 原语：dify-ui → `ui-primitives`/`ui-slots`（tooltip/dialog/form/field/split/selector 约 15 个组件）
4. i18n：1,061 处 → DSH 文案层，或 P1 先内嵌英文常量
5. 运行/调试：`use-one-step-run.ts`(1,203) + `debug-and-preview/hooks.ts`(1,170) 换成 DSH agent/tool 调用，不 port
6. DSL 适配器：新写 `dify-dsl.ts`（import 解析 graph → DSH 节点；export 反向），字段对齐 `graph_config.py` + `dsl_version 0.7.0`
7. block-selector：7,305 行 → DSH 节点目录（去 marketplace/plugin 查询，`all-start-blocks.tsx:12-18` 类依赖全删）

**P1 建议范围**：React Flow 画布 + 5 节点（start/code/http/if-else/llm-lite）+ DSL 导入导出 + 变量选择器 v1；预计新增代码 8–12k 行，其中可复用 Dify 文本 < 1k 行。

## 后续实现说明（2026-12-29）

以上为评估阶段的抽取建议。最终实现采用独立重写：画布、节点、变量系统与 `dify-dsl.ts` 均由本项目编写，未复制上表「可直拷」文件中的 Dify 代码或任何 Dify 前端资源；仅按公开的 Dify DSL 字段契约实现兼容。仓库不含 Dify 素材，Dify 许可证参考副本与声明见根目录 `NOTICE` 与 `third_party/`。
