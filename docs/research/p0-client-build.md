# P0 笔记：DSH 独立插件 Client 构建工具链验证（esbuild 路线）

日期：2026-12-28 ｜ 状态：**esbuild 路线可行，已全链路验证** ｜ spike 目录：`F:\分区1\dsh-workflow-canvas-spike`

## 1. 环境与版本

- node：`C:\Users\wlx20\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\node\bin\node.exe`（v24.22.3）
- pnpm：同 runtime 的 `dependencies\pnpm\bin\pnpm.mjs`（v11.28.5，用 node 运行；系统 PATH 无 node/pnpm）
- registry：默认 npmjs 可用，无需镜像（store 实际落在 `F:\.pnpm-store\v11`）
- 安装结果（`pnpm install`，exit 0）：
  - react 19.3.1、react-dom 19.3.1（精确锁定）
  - @xyflow/react **12.12.1**（`^12` 解析；registry 提示 13.1.0 可升级，13 对 React 19 的兼容性未验证）
  - esbuild 0.25.12、typescript 5.9.3、@types/react 19.3.4、@types/react-dom 19.3.0
- 安装命令（可复现；**必须把 node bin 目录加进 PATH**，否则 esbuild postinstall 找不到 node）：

```powershell
$nodeDir='C:\Users\wlx20\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\node\bin'
$env:PATH="$nodeDir;$env:PATH"
& "$nodeDir\node.exe" 'C:\Users\wlx20\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\pnpm\bin\pnpm.mjs' install
```

- pnpm 11 构建脚本白名单：`package.json` 的 `pnpm` 字段已不被读取；用 `pnpm-workspace.yaml` 的 `allowBuilds: { esbuild: true }`（pnpm 10 的 `onlyBuiltDependencies` 已改名）。不放行时 install 以 `ERR_PNPM_IGNORED_BUILDS` exit 1（但构建本身仍能跑，esbuild 二进制走 optionalDependencies）。

## 2. 构建方案（scripts/build-client.mjs，esbuild）

契约来源：`@deepseek-ai/dsh-client-modules` README、`dsh-client-ui-react` README、
`F:\分区2\dsh-plugins\dsh-Visual-Workflow\scripts\build-client.ts`（tsdown 参考实现，只读借鉴未复制）。

要点：

1. **产物形态**：CJS bundle，banner/footer 包裹成
   `window.__ModuleLoader__.load({ id: 'dsh-workflow-canvas', factory: (require) => { ...; return module.exports; } });`
   - `id` 必须等于 package.json 包名（加载器按包名对账）。
   - banner 先定义 `var module = { exports: {} }; var exports = module.exports;` 并给 exports 打
     `Symbol.toStringTag='Module'`（loader 按 ESM 命名空间处理导出，缺省则 apply 装配契约失效）。
2. **宿主模块表 external**：`react`、`react/jsx-runtime`、`react-dom`、`react-dom/client`、
   `@tanstack/react-virtual` 标 esbuild `external`，产物保留 `require("<id>")`，由 factory 注入的
   require 应答。基线由 `dsh-client-ui-react`（immediately 行，provides 这 5 个 id）+ shell 静态表提供。
3. **其余依赖内联**：@xyflow/react 及其传递依赖（zustand、classcat、d3-* 等）全部打进单文件。
4. **CSS**：esbuild 自定义 `onLoad({ filter: /\.css$/ })` loader，把 CSS 读成 JS 模块
   （`const css = "..."`），模块执行时幂等注入 `<style data-plugin data-plugin-css>` 标签。
   `import '@xyflow/react/dist/style.css'` 即走此路径；**不产出独立 css 文件**。
   （tsdown 参考实现用 lightningcss 编译 + 三个虚拟 loader；esbuild 路线不需要 lightningcss，
   直接文本内联，React Flow 的全局样式无需 hash。）
5. 其他：`jsx: 'automatic'`（产生 `react/jsx-runtime` external）、
   `define: { 'process.env.NODE_ENV': '"production"' }`（内联依赖读 process.env 的兜底）、minify。

## 3. 验证结果（src/client/entry.tsx 含 ReactFlow/Background/Controls/MiniMap/Handle/useNodesState/useEdgesState）

| 项 | 结果 |
|---|---|
| `node scripts/build-client.mjs` | exit 0，~110ms |
| client.js 体积 | **208,266 bytes（203.4 KB，minified）** |
| 残留 require 扫描 | 仅 `react`、`react/jsx-runtime`、`react-dom` 三个宿主 id（react-dom/client、@tanstack/react-virtual 未被示例用到）；**无未解析 require** |
| smoke（scripts/smoke-client.mjs） | Node 内模拟 `window.__ModuleLoader__` + 模块表执行 factory：注册 id 正确、exports = `WorkflowCanvasPanel, apply, default`，exit 0 |
| `tsc --noEmit` | exit 0（注意：`pnpm exec tsc` 会因 PATH 无 node 失败，直接用 bundled node 跑 `node node_modules\typescript\bin\tsc`） |

## 4. DSH 加载注意点（调研结论）

- **factory 返回值**：返回 `{ inject: [...], apply(ctx) }`（官方 decoration 模板 client.js 同款）。
  `inject` 声明可选服务（如 `['slots']` 或 locale/sidebar 服务），缺失时插件保持 inactive 而非抛错。
  bundle 执行只注册 factory，模块副作用延迟到首次 materialize。
- **`dsh.client` manifest 字段**（package.json）：
  - `platform: 'web'`（必填）；
  - `immediately: true` 仅 stage-one 提供方（ui-react）用，普通插件**不要**设；
  - `inject: [...]` 声明激活顺序依赖的 Client 包（只排序、不 import，值 import 别的 @deepseek-ai 包是纯度错误）；
  - `external: [...]` 声明**非基线**的模块表请求（如需要额外共享库时）；基线 5 id 不用声明。
  - 另需 `exports` 里提供 `./client` 指向 bundle；host 侧 `lib/client.js` 必须在启动前构建好，
    缺 bundle 会响亮报错。
- **主面板注册代码形状**（practices.md + 模板；slot 名待活体验证）：

```js
ctx.slots.inject('main', () => ctx.slots.register(
  { name: 'main', id: 'dsh-workflow-canvas', order: 5 }, WorkflowCanvasPanel))
// sidebar 面板同理走 sidebar.panellist 槽
```

  回调内注册随槽展开自动 dispose/重装；不要用 iframe 嵌 HTML、不要 require ui-primitives。
- 样式用宿主 `--dsw-alias-*` theme token；可见文案走 Client locale 服务。
- 纯度门：除基线 + `dsh.client.external` 外，任何 `@deepseek-ai/*` **值** import 应在构建期报错
  （type-only import 被擦除无妨）。tsdown 参考实现有 resolveId 门，esbuild 路线可等价加 onResolve 门（本 spike 未加）。

## 5. 替代方案

esbuild 路线**可行**，无需替代。若未来需要 CSS Modules hashed class map 或官方 preset 的
asset revision/ sourcemap 全套能力，可切 tsdown + lightningcss（参考实现已验证）；对本 spike
（单文件、CSS 文本内联）esbuild 更轻、零额外依赖。

## 6. 未验证项（P1）

- `main` / `sidebar.panellist` 的确切 slot 名与 register options：需 `cordis_inspect` 的
  Client `Slots.listSubTree` 活体确认（本次未做）。
- 真实浏览器渲染（DOM 挂载、React Flow 交互）：smoke 只验证了 factory 执行与模块表应答，未装 jsdom。
- @xyflow/react 13.x 与 React 19 兼容性；宿主 ui-react 行的 React 具体版本与 19.3.1 的类型一致性。
- sourcemap（本 spike 关闭）；asset revision 路由（无图片/字体资源需求）。
- esbuild 路线下 `process.env` 其他字段（如 `process.env.X` 直读）未全面扫描。