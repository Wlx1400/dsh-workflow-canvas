# P0 验证记录（2026-12-28）

环境：Windows 11；DSH `0.4.0-rc.1`（Desktop / `desktop` profile）；Web GUI `http://127.0.0.1:58481`；插件目录 `F:\分区2\dsh-plugins\dsh-workflow-canvas`。

## 1. 交付物

- 独立插件 `dsh-workflow-canvas@0.1.0`，Loader 行 `workflow-canvas`，主面板 key `workflow-canvas`，侧栏入口 **DSH Workflow Canvas**。
- Host 半区：`/workflow-canvas/{bootstrap,save,run}` 本地 HTTP API；持久化目录 `$DSH_HOME/workflow-canvas/workflow.json`；使用 DSH LLM 服务执行 Start → LLM → End。
- Client 半区：React 19 + `@xyflow/react` 12.12.1 画布（三个节点：开始 / LLM / 结束）；属性检查器；保存、加载、运行、结果/步骤面板；主题 token 适配。
- 未使用 Docker、PostgreSQL、Redis、Weaviate、Python 或额外服务。

![DSH Workflow Canvas P0 界面（LLM 节点选中）](./screenshot-p0.jpg)

> 截图为本次 Harness 窗口主面板区域裁剪；不含侧栏会话与账号信息。

## 2. 验证结果

| 验证项 | 方法 | 结果 |
|---|---|---|
| 类型检查 | `tsc -p tsconfig.json --noEmit`（TypeScript 5.9.3） | **通过**（exit 0） |
| 构建 | `node scripts/build.mjs`（esbuild 0.25.12） | **通过**：`lib/index.js` ≈28.7 KB、`lib/client.js` ≈234.8 KB |
| Client bundle 契约 | `node scripts/smoke-client.mjs`：Node 内模拟 `window.__ModuleLoader__` + 宿主模块表 | **通过**：注册 id `dsh-workflow-canvas`，导出 `apply/inject/StudioPage/StudioIcon/StudioNodeView/PANEL_ID`；React 等宿主模块均能应答 |
| Host 逻辑 | `node tests/host-smoke.mjs`：假 DSH 上下文（fake `ctx.llm` / `ctx.agentDefaultModel` / `webServer`） | **通过**：bootstrap、默认模板、保存→重载、`{{input}}` 模板渲染、模型路由（provider/model/reasoningEffort/system）、usage 汇总、无效工作流 400、跨站 403、未知端点 404、LLM failure 502、disposer 清理 |
| 安装 | `plugin_manager install_bundle`（target=`F:\分区2\dsh-plugins\dsh-workflow-canvas`） | **生效**：`application: applied`，`enabled: true`，`warnings: []`，版本 0.1.0 |
| Client 注册 | `cordis_inspect` Client `Slots.listSubTree(root="main")` | **活体确认**：`main` occupants 含 `{key: "workflow-canvas", active: true}`；侧栏出现 **DSH Workflow Canvas** 图标，点击可切换主面板 |
| GUI 渲染 | 在真实 DSH 窗口中点击 **DSH Workflow Canvas** | **通过**：显示工具栏、节点面板、Start→LLM→End 画布、节点属性面板、运行结果面板；主题 token 正确 |
| 节点选择/属性 | 在真实 GUI 点击 LLM 节点 | **通过**：右侧显示节点名、System Prompt、Prompt 模板、模型信息（默认 `qwen-token-plan-cn / deepseek-v4.1-flash · max`，来自 DSH 默认模型） |
| 保存 | 在真实 GUI 点击 **保存** | **通过**：工具栏显示「已保存 23:26:53」；`~/.dsh/workflow-canvas/workflow.json` 生成（1468 字节，3 节点 2 连线）；`workflow` 结构经 Host 校验并原子写入 |
| 真实模型运行 | 在真实 GUI 点击 **运行**（使用 DSH 默认模型 `qwen-token-plan-cn / deepseek-v4.1-flash`） | **通过**：状态「运行完成」；步骤明细显示 `开始 0 ms → LLM qwen-token-plan-cn/deepseek-v4.1-flash 6690 ms → 结束 0 ms`；最终输出显示在运行结果面板（示例回答与 Dify 相关，内容随模型变化） |
| 隔离性 | 检查旧插件源码/数据目录；搜新仓库 import | **通过**：`dsh-visual-workflow` 目录未修改（最近 60 分钟内 0 个非 node_modules 文件被改）；`~/.dsh/visual-workflow` 未动；新仓库仅文档注释提到旧插件，无 import/服务/数据共享 |
| 文档与元数据 | `locale/zh.json`、`locale/en.json`、`icon.svg`、`docs/DETAIL.md` | 已提供（插件管理页可读取） |

## 3. 验证过程中发现并修复的问题

1. **点击 DSH Workflow Canvas 后主面板空白**：`useReactFlow()` 在 `ReactFlowProvider` 外调用导致组件崩溃。已把注册组件包在 `<ReactFlowProvider>` 中；重建后正常显示。
2. **主题对比度问题**：`--dsw-alias-brand-primary` 在本主题是单色（暗色下近白），用作蓝色强调/主按钮出现“白底白字”。已改用：
   - 强调/选中/节点 LLM 色：`--dsw-alias-button-info-fill`（DeepSeek 蓝）；
   - 主按钮：`--dsw-alias-button-primary-fill` + `--dsw-alias-label-primary-foreground`（DSH 原生主按钮配色）。
3. **HMR 后主面板回到 conversation**：重建 `lib/client.js` 后 DSH 热更新会让当前 `main` 面板重置；再次点击 **DSH Workflow Canvas** 即可，属正常现象。

## 4. 测试边界与未自动化验证项

- P0 的 UI 验证通过真实 DSH 窗口完成（点击侧栏、保存、运行、选择节点、读取运行状态）；未对拖拽新增节点、输入框逐字编辑、删除节点做自动化 UI 操作，但它们走的是同一套 React 状态与已通过的 Host 校验/持久化路径，建议 P1 开始时再人工点验一遍。
- 样式只在当前深色主题下目视验证；浅色主题与窄窗口需 P1 复核。
- 真实运行只测了一次（默认模型）；超时/限流/凭证失效等真实 LLM 错误路径由 Host 冒烟测试用 fake 错误覆盖。
- `~/.dsh/visual-workflow` 与新数据目录并存，无共享文件。
- 没有复制、引用或改写 Dify 源码；P0 的 React Flow 画布为自主实现。

## 5. Dify 画布可复用性实测结论（摘要）

- 本地 Dify 1.21.1（commit `d37a006`）`web/app/components/workflow/` 实测：**1,095 个非测试文件 / 132,968 行**；画布 import 计数：`@/app` 1,996、`@langgenius/dify-ui` 1,034、i18n 1,061、`@/service` 206、reactflow 157。
- nodes（615 文件 / 65,747 行）中 `start`、`code`、`http`、`if-else` 的**纯函数/解析器**（code-parser、curl-parser、条件工具等）可直拷，合计 <1k 行；`llm`/`tool`/`agent` 面板深绑 Dify 模型供应商/插件市场，不宜抽。
- 变量解析枢纽（`variable/utils.ts` + `node-used-vars.ts` ≈1,932 行）硬编码 10+ 节点类型；store 反向依赖 rag-pipeline/workflow-app store；前端无独立 DSL serializer（导出走服务端）。
- 结论：**抽取成本≈重写**，且直接搬运 Dify 前端会触发修改版 Apache 的 LOGO/版权条款与外观专利风险。P0 采用 **参考交互自建 React Flow 画布 + 自定 Dify 兼容 schema**；仅后续 P1 可少量复用无 UI 的纯类型/解析函数（保留 Apache 头与 NOTICE）。后续实现复核：未复制上述 Dify 源码/素材，最终画布、节点与 DSL 适配器均为独立编写（见仓库 `NOTICE`）。
- 详细证据：[docs/research/dify-canvas-extraction.md](./research/dify-canvas-extraction.md)。

## 6. 复现命令

```powershell
$nodeDir = 'C:\Users\wlx20\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\node\bin'
$node = "$nodeDir\node.exe"
$repo = 'F:\分区2\dsh-plugins\dsh-workflow-canvas'
& $node "$repo\node_modules\typescript\bin\tsc" -p "$repo\tsconfig.json" --noEmit
& $node "$repo\scripts\build.mjs"
& $node "$repo\tests\host-smoke.mjs"
& $node "$repo\scripts\smoke-client.mjs"
```
