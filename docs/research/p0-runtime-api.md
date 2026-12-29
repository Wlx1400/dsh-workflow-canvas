# dsh-workflow-canvas 运行时 API 查证笔记（P0）

> 查证时间：2026-12-28（Asia/Shanghai）。只读研究，未修改任何 DSH profile/preset，未安装插件。
> 运行版本：**0.4.0-rc.1**（cordis_inspect `Runtime.getVersion` 实测）。
> 安装位置：`E:\DeepSeek\resources\app.asar\dsh\`（app.asar 内；read 工具可读，原生 shell/grep/glob 不可遍历）。
> Web GUI：`http://127.0.0.1:58481`。profile：`desktop`（`DSH_PROFILE_DIR=C:\Users\wlx20\.dsh\profiles\desktop`，`DSH_HOME=C:\Users\wlx20\.dsh`，pwsh 实测）。
> 证据标注：`[实测]`=cordis_inspect 或环境变量实测；`[源码]`=带文件:行号的源码/文档证据；`[推断]`=未直接验证。

---

## 0. 结论速览（应该用哪条路）

| 需求 | 推荐路线 | 置信度 |
|---|---|---|
| Host 调 LLM | `ctx.llm.stream(GenerateOptions)` 直接流式调用；默认模型用 `ctx.agentDefaultModel.currentSelection()` | 高（类型+README 双证据，未在本 profile 实跑） |
| Client↔Host | `ctx.webServer.register({ kind:'prefix', path:'/workflow-canvas', handler })` + client 同源 fetch（visual-workflow 已验证模式）；**不要**走 Typert | 高（第三方插件 visual-workflow 生产验证） |
| 持久化 | `cordis.patch.yml` 里 `dataDir: !!js dshHomePath('workflow-canvas')`，Host 代码 `fs.mkdir(recursive)` 后读写 JSON | 高（visual-workflow 同法生产验证） |
| 主面板 | client 注册 `main` slot（自定义 key）+ `sidebar.panellist` 图标；点击侧栏行**自动**切换面板，无需额外调用 | 高（官方 schedule 插件 + live slot 契约双证据） |
| 安装/热更新 | `plugin_manager install_bundle`（target=绝对包目录）；改文件后 `set_plugin enabled:true` 触发重组 | 高（官方 skill 文档） |

---

## 1. Host 插件调用 DSH LLM

### 1.1 服务与入口 `[实测]`

cordis_inspect Host Service 目录确认存在：

- **`llm`**（key=`llm`）：描述 "The abstract `llm` service: an adapter registry plus a streaming model-call API, interceptable via the `llm/stream` waterfall."
  关键方法（签名实测）：
  - `stream(options: GenerateOptions): AsyncIterable<StreamChunk>` ← 主入口
  - `listProviders(): LlmProviderInfo[]`（@Remote）
  - `listModels(provider: string): Promise<LlmModelInfo[]>`
  - `resolveModelInfo(provider, model, signal?): Promise<LlmResolvedModelInfo>`
  - `resolveCallConfig(config: LlmCallConfig, signal?): Promise<LlmCallConfig>`
  - `prepareCall(config: LlmCallConfig, signal?, configure?: ConfigureCall): Promise<PreparedLlmCall>`
  - `registerAdapter(providers: string[], adapter: LlmAdapter)`
- **`agentDefaultModel`**：`currentSelection(): ModelSelection`（"a detached provider, model, and optional reasoning selection"）、`saveSelection(next)`。

访问方式（webServer 同款 optional/hard 两种，llm 同理）：
```js
// 硬依赖（插件声明）：export const inject = ['llm']  →  ctx.llm
// 可选依赖（服务不在时插件保持 inactive 而非抛错，practices.md L20 要求）：
const llm = ctx.get('llm')
if (!llm) { /* 降级 */ }
```

### 1.2 GenerateOptions 准确类型 `[源码]`

`E:\DeepSeek\resources\app.asar\dsh\node_modules\@deepseek-ai\dsh-llm\src\types.ts` L581-623：

```ts
export interface GenerateOptions<Purpose extends string = LlmRequestPurpose> {
  provider: string                    // 已注册的 provider 路由（如 'deepseek-official'）
  model: string                       // 模型 id（如 'deepseek-flash'）
  reasoningEffort?: ReasoningEffortId // 适配器私有强度 id（deepseek: off|low|high|max）
  messages: RequestMessage[]          // Message | RequestUserInput（见下）
  system?: string                     // 一次性调用的 system prompt；适配器映射到 provider system 槽
  tools?: ToolSchema[]                // { name, description, parameters(JSON Schema), deferLoading? }
  toolHistory?: ToolHistory
  temperature?: number
  maxTokens?: number
  stop?: string[]
  signal?: AbortSignal
  sessionId?: Branded<'SessionId'>    // 可选；路由/重放用
  purpose?: Purpose                   // 辅助请求分类；普通对话省略
}
```

**采样字段只有 temperature/maxTokens/stop**——没有 tool_choice/top_p（README "Known Limitations" L186）。

消息构造（types.ts L547-556）：
```ts
/** 请求专用 user 输入：无持久身份，一次性调用最简形式 */
export interface RequestUserInput {
  readonly role: 'user'
  readonly content: UserMessage['content']  // ContentBlock[]：[{ type:'text', text }...]
  readonly id?: never
  readonly source?: never
}
export type RequestMessage = Message | RequestUserInput
```
持久 `UserMessage` 需要 `id`（MessageId）、`content`、`source: { kind: 'user' }`（message.ts L163-189）——**一次性调用用 RequestUserInput 即可，不要造持久消息**。system 用 `GenerateOptions.system` 字符串字段，不要塞 system role 消息。

### 1.3 StreamChunk 准确类型 `[源码]`

types.ts L506-525：
```ts
export type StreamChunk =
  | { type: 'block-start'; index: number; blockType: ContentBlockType }
  | { type: 'text-delta'; index: number; text: string }
  | { type: 'reasoning-delta'; index: number; text: string }
  | { type: 'tool-call-delta'; index: number; id: ToolCallId; name?: string; argumentsDelta: string }
  | { type: 'block-end'; index: number; block: ContentBlock }
  | { type: 'usage'; usage: TokenUsage }
  | { type: 'finish'; reason: FinishReason; replayState?: ReplayEnvelope; requestId?: ...; traceId?: ... }
```
FinishReason（types.ts L169-179）：`{kind:'stop'} | {kind:'tool-calls'} | {kind:'max-tokens',maxTokens?} | {kind:'aborted',failure} | {kind:'error',failure}`。
LlmFailure（L52-72）：`{ message, code, status?, providerRetryAfterMs?, requestId?, traceId?, offloadImages? }`。
**协议保证**：流必以且仅以一个 terminal `finish` 结束；`usage` 在 `finish` 之前；失败也归一化为 terminal finish（README L100、types.ts L498-505）。错误按 `code` 路由（`NO_ADAPTER`/`MISSING_CREDENTIAL`/`AUTH`/`RATE_LIMIT`/`CONTEXT_WINDOW_EXCEEDED` 等，README L100）。

### 1.4 可复制的最小配方（Host 半区）`[源码+推断，未实跑]`

```js
// host/llm-once.js —— 跑一次提示词并收集最终文本
export const inject = ['llm']  // 或可选：const llm = ctx.get('llm')

export async function runPromptOnce(ctx, { system, prompt, provider, model, reasoningEffort, maxTokens, signal }) {
  const llm = ctx.get('llm')
  if (!llm) throw new Error('llm service unavailable')
  let text = ''
  let finish = null
  for await (const chunk of llm.stream({
    provider,                       // 例如 'deepseek-official'
    model,                          // 例如 'deepseek-flash'
    system,                         // 可选 system prompt 字符串
    messages: [{ role: 'user', content: [{ type: 'text', text: prompt }] }],
    reasoningEffort,                // 可选：'off'|'low'|'high'|'max'（以适配器公布为准）
    maxTokens,                      // 可选输出上限
    signal,                         // 可选 AbortSignal
  })) {
    if (chunk.type === 'text-delta') text += chunk.text
    else if (chunk.type === 'reasoning-delta') { /* 思考流，按需丢弃或转发 */ }
    else if (chunk.type === 'finish') finish = chunk.reason
  }
  if (finish && (finish.kind === 'error' || finish.kind === 'aborted')) {
    throw Object.assign(new Error(finish.failure.message), { code: finish.failure.code, status: finish.failure.status })
  }
  return { text, finish }
}
```

要点：
- **不需要** `prepareCall`/`resolveCallConfig`——它们用于「录制/一次性派发且需要固化 controls」的场景（README L68：prepareCall 绑定适配器 generation、应用默认值、校验并返回冻结配置）。直接 `stream()` 已内置校验与适配器默认值物化（README L94 "Validate call config"）。
- 想收集结构化块用 `BlockAssembler`（`@deepseek-ai/dsh-llm` 导出，README L50/L90）；只要文本就上面 10 行。
- 提取文本也可用 `extractTextContent(content)` from `@deepseek-ai/dsh-llm/message`（README L89）。

### 1.5 默认模型 / 可用模型选择 `[实测+源码]`

```js
// 默认模型（用户在 GUI 选的）：
const sel = ctx.agentDefaultModel.currentSelection()
// → ModelSelection：{ provider, model, reasoningEffort? }（detached 副本；inspect 实测描述）
// 直接喂给 stream：
const sel = ctx.agentDefaultModel.currentSelection()
for await (const chunk of ctx.llm.stream({
  provider: sel.provider, model: sel.model,
  reasoningEffort: sel.reasoningEffort,   // 可选
  messages: [{ role: 'user', content: [{ type: 'text', text: prompt }] }],
})) { /* ... */ }

// 可用 provider 路由：
const providers = ctx.llm.listProviders()   // LlmProviderInfo[]：{ id, name }，注册序
// 某 provider 的模型目录（GUI 选择需目录成员资格）：
const models = await ctx.llm.listModels('deepseek-official')  // LlmModelInfo[]：{ provider, id, name, ... }
const info = await ctx.llm.resolveModelInfo('deepseek-official', 'deepseek-flash')
// → LlmResolvedModelInfo：context.contextWindow、defaultMaxTokens、reasoning.efforts[]、systemPromptUpdate...
```

本安装已确认存在 `@deepseek-ai/dsh-llm-deepseek-api-key@0.4.0-rc.1`（package.json 实测）。其 provider 路由为 **`deepseek-official`**，默认目录模型 `deepseek-flash`（文本+图像）与 `deepseek-v4-pro`（纯文本），上下文 1,048,576（dsh-llm-deepseek README L36/L53/L62）；reasoningEffort 默认 `high`，取值 `off|low|high|max`（README L45/L59）。baseURL 默认 `https://api.deepseek.com/anthropic`（L57）。
**注意**：本 profile 实际挂载了哪些 adapter 未实测（需运行时 `listProviders()` 确认）——workflow-canvas 应在运行时读 `listProviders()`/`currentSelection()`，不要硬编码 provider。

### 1.6 直接 llm.stream vs 用 agents 跑一次 `[对比]`

- **`ctx.llm.stream`（推荐 MVP）**：一次 provider 尝试、无会话日志、无工具、token 级流、代码 ~20 行。适合「给一段提示词拿一段文本」。限制：无重试执行（重试是 `dsh-llm-retry` 在 agent step 边界的事，README L184）；无工具循环；模型可见输入不经会话日志（practices.md 原则 1 针对的是「模型可见内容」——插件自有辅助调用不在会话日志义务内，README L66 明确允许 request-only 输入）。
- **`ctx.agents.create()`（重）**：走完整 agent 循环（会话日志、工具、审批、压缩）。visual-workflow 的编排走这条（`src/host/agent/member-launcher.ts`，实测它**没有**直接调 `ctx.llm.stream`，而是经 agents 启动子代理，模型路由经 `agent.model.select()`/AgentOptions 注入，见 `model-selection.ts` L5-16 注释）。只有需要工具执行/多步/会话持久化时才值这个成本。
- 结论：**workflow-canvas 的「跑一次 LLM」用 `ctx.llm.stream`；若以后要工作流节点带工具，再切 agents 通道。**

---

## 2. Client↔Host 通信

### 2.1 推荐路线：webServer 前缀路由 + 同源 fetch（visual-workflow 生产验证模式）

**WebRoute 准确形状** `[实测，cordis_inspect webServer.referencedTypes]`：
```ts
export type WebRouteKind = 'exact' | 'prefix'
export interface WebRoute {
  kind: WebRouteKind
  path: string
  handler: (req: IncomingMessage, res: ServerResponse, peer?: PeerScope) => void | Promise<void>
  auth?: WebAuthenticationRule   // 'anonymous' | 'required' | 'deny' | ((request: WebAuthRequest) => policy)
}
export interface WebResourceRoute {
  kind: WebRouteKind
  path: string
  resource: (request: Request, peer?: PeerScope) => Promise<Response>  // fetch 风格
  auth?: WebAuthenticationRule
}
```
服务方法（实测）：`register(route): () => void`（重复 (kind,path) 抛错）、`registerUpgrade`、`registerFallback`、`getOrigin()`（如 `http://127.0.0.1:3080`）。**exact 优先于最长 prefix**（visual-workflow `src/host/web-server.ts` L11 注释）。webServer 是 optional 服务：`ctx.get('webServer')` 需判空（inspect access 字段实测）。

**Host 侧最小注册**（照抄 visual-workflow `src/host/api/routes.ts` L181-235 骨架）：
```js
export function registerRoutes(ctx, host) {
  const webServer = ctx.get('webServer')
  if (!webServer || typeof webServer.register !== 'function') {
    ctx.logger?.warn?.('[workflow-canvas] webServer unavailable, GUI API not mounted')
    return () => {}
  }
  return webServer.register({
    kind: 'prefix',
    path: '/workflow-canvas',
    async handler(req, res) {
      try {
        if (req.method !== 'POST') { sendJson(res, 405, { ok: false, error: { message: 'method not allowed; use POST' } }); return }
        // 来源校验（可选但推荐，见 2.3）：拒绝浏览器跨站请求
        const url = new URL(String(req.url ?? '/'), 'http://localhost')
        const endpoint = url.pathname.split('/').filter(Boolean).pop() ?? ''
        const body = await readBody(req)              // 读体，带上限（413）
        const args = body.trim() ? (JSON.parse(body).args ?? {}) : {}
        const value = await handleEndpoint(endpoint, args)  // 白名单分发
        sendJson(res, 200, { ok: true, value })
      } catch (error) {
        const code = String(error?.code ?? '')
        sendJson(res, statusOf(error), { ok: false, error: { message: error.message, ...(code ? { code } : {}) } })
      }
    },
  })
}
```
响应契约（visual-workflow 客户端依赖，`src/client/lib/remote.ts` L112-135、L214-219）：成功 `{ ok: true, value }`；失败 `{ ok: false, error: { message, code? } }`；HTTP 状态按稳定 code 映射（routes.ts L55-144 的 ERROR_STATUS 表）。

**Client 侧 fetch**（照抄 remote.ts L176-223 的要点）：
```js
// 路径必须以 document.baseURI 为基准解析——官方 Web 注入 <base href="./"> 支持带路径前缀的反向代理；
// 写死 '/workflow-canvas/...' 会绕过前缀（remote.ts L166-175 注释）。
function studioPath(endpoint) {
  const fallback = `/workflow-canvas/${endpoint}`
  const base = typeof document !== 'undefined' ? document.baseURI : ''
  if (!base) return fallback
  try {
    const parsed = new URL(base)
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return fallback
    if (!parsed.pathname.endsWith('/')) parsed.pathname += '/'
    parsed.search = ''; parsed.hash = ''
    return new URL(`workflow-canvas/${endpoint}`, parsed).pathname
  } catch { return fallback }
}

export async function call(endpoint, args = {}, { signal, timeoutMs = 120_000 } = {}) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  const onExternal = () => controller.abort()
  signal?.addEventListener('abort', onExternal)
  try {
    const response = await fetch(studioPath(endpoint), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ args }),
      signal: controller.signal,
    })
    if (!response.ok) {
      let payload = {}
      try { payload = await response.json() } catch {}
      const err = new Error(payload?.error?.message ?? `HTTP ${response.status}`)
      err.code = payload?.error?.code ?? `HTTP_${response.status}`
      throw err
    }
    const payload = await response.json()
    if (payload?.ok === false) { const e = new Error(payload.error?.message); e.code = payload.error?.code; throw e }
    if (!payload || !('value' in payload)) throw new Error('REMOTE_PARSE')  // 200 但体不可解析≠成功
    return payload.value
  } finally { clearTimeout(timer); signal?.removeEventListener('abort', onExternal) }
}
```

**流式（SSE）端点**（LLM 输出流场景，照抄 remote.ts L231-277 `streamCall`）：Host 写 `Content-Type: text/event-stream` 逐行 flush `data: ...`；client 用 `response.body.getReader()` + TextDecoder 按行回调。visual-workflow 的 serviceDebug 端点即此模式（routes.ts L218-222）。

### 2.2 鉴权 `[源码，visual-workflow 裁决]`

**同源 fetch 不需要 token/cookie。** visual-workflow 的明确定位（`src/host/api/routes.ts` L6-13、`src/host/api/http.ts` L80-107）：
- 「本 API 仅本机可信，无应用层鉴权——不校验 token、不校验会话身份」。
- 只做两件收敛暴露面的事：① 来源校验 `guiRequestTrust`：有 `Sec-Fetch-Site` 时必须 `same-origin`/`none`（拒绝跨站，403）；无该头时有 `Origin` 则要求与 `Host` 一致或回环地址；curl/本地脚本无来源头放行。② 按端点的请求体上限（16KB/2MB/16MB/64MB 分级，http.ts L19-28）。
- client 调用就是普通同源 `fetch`，无任何认证头。webServer 路由的 `auth` 字段不设即默认（visual-workflow 未设，浏览器实测可用）。
- workflow-canvas 可照抄这套（把 `guiRequestTrust` 逻辑搬过来，约 20 行）。**若将来要进程级鉴权属架构变更**（routes.ts L12-13 原话）。

### 2.3 Typert Remote 对比 `[实测 typert 契约]`

- `ctx.typert.register(contribution: TypertContribution)` 要求**生成的**贡献：`{ package, face: 'host'|'client', schemas: TypertSchemaFactory[]（Zod）, model: TypertPackageModel（服务/事件/对象的反射模型）, invocations: InvocationDescriptor[]（wire codec、scope、cancellation 描述）}`。这是 typert 代码生成管线的产物（官方包的 `@Remote` 装饰器 + codegen），第三方手写成本极高且格式严格（重复 package-face/schema/invocation/endpoint 身份整批拒绝）。
- client 侧 `ctx.remote.<namespace>` 命名空间由生成代码提供（schedule 插件用 `ctx.remote.schedule.*`，`src/client/index.ts` L104-110）。
- **结论：第三方插件 MVP 用 webServer 前缀路由 + 同源 fetch（visual-workflow 模式），不要碰 Typert。** 前者最少步骤、已被同形态第三方插件生产验证；后者需要完整 codegen 流程。
- 另注意：main slot 实测 occupants 里有 `registerUi` 注册方（key=`forge-review`）——存在某种 UI 注册 API，但形状未查证 `[未验证]`；schedule 的 slots 模式已足够。

### 2.4 用户操作双通道（可选，后续）

user-actions.md：操作实现一次为 Host 服务方法；UI 经 client-callable Host 入口（如 session command `ctx.remote.commands.execute()`）调用；agent 工具用相同参数调同一方法。授权类操作（批准工具调用等）保持 user-only。workflow-canvas 的「运行工作流」类操作可按此模式同时暴露给 UI 和 agent 工具。

---

## 3. 持久化（dataDir）

### 3.1 数据目录解析 `[源码，visual-workflow 生产验证]`

`cordis.patch.yml`（visual-workflow L12-16 原文注释）：
```yaml
- insert:
    - id: workflow-canvas            # 配置树中稳定行身份
      name: dsh-workflow-canvas      # Loader 可解析的包名（package.json name）
      config:
        # dshHomePath 是 DSH 在 !!js 求值上下文注入的宿主 home 路径助手
        # （官方 packages/util/home-paths；dshHomePath(...segments) 拼接 DSH_HOME 与子段）
        dataDir: !!js dshHomePath('workflow-canvas')
```
- 解析结果：`$DSH_HOME/workflow-canvas`；本机 `DSH_HOME=C:\Users\wlx20\.dsh`（pwsh 实测）→ **`C:\Users\wlx20\.dsh\workflow-canvas`** `[推断：DSH_HOME 实测 + 注释语义]`。
- `dshHomePath` 的具体包位置未在读到的路径下找到（`@deepseek-ai/dsh-util-home-paths` 不存在）`[未验证包名]`，但机制由 visual-workflow 生产使用证实（其注释 L14-16 + docs/archive 引用）。**照抄写法即可，不需要知道包名。**

### 3.2 Host 侧读写 `[源码]`

- Config schema 必须声明 `dataDir`（visual-workflow `src/host/config.ts` L23/L61：`dataDir: z.string().default('')`；host 根校验非空，`visual-workflow-host.ts` L565-568：「dataDir 必须非空：真实运行由 patch 层的 dshHomePath 在 Loader 求值期解析」，空则抛错）。
- 目录创建：首次使用幂等 `fs.mkdir(dir, { recursive: true })`（visual-workflow task-store.ts L59 注释「init 由 FlowStore 幂等建目录」）。
- 落盘形态参考：单文件 JSON 原子写 + 文件锁（embedding/indexer.ts L5）、SQLite（assets.db）、子目录规划（storage/storage-paths.ts L9）。workflow-canvas 用「JSON 文件 + 原子写（写临时文件再 rename）」即够。
- **权限注意**：dataDir 在用户 home（`~/.dsh/`）下，无沙箱限制；不要写 profile 的 `cordis.patch.yml` 本身（configuration.md L3：那是用户的文件）；配置变更走 `configEditor` 服务（configuration.md L5-10），密钥走 `ctx.credentials.modifyRecord()`（configuration.md L11）。

### 3.3 配置编辑与密钥 `[源码，configuration.md]`

```js
// 改自己的配置（会重启插件）：
const entry = ctx.fiber.entry
const editor = ctx.get('configEditor')
if (entry === undefined || editor === undefined) throw new Error('Configuration cannot be saved in this profile')
await editor.edit(entry, current => ({ ...current, field: value }))
// 密钥（不入库配置）：
ctx.credentials.modifyRecord(key, mutate)   // 需 inject 'credentials' 或 ctx.get('credentials')
```

---

## 4. 主面板注册（main slot + sidebar.panellist）

### 4.1 client 产物格式 `[源码，官方模板]`

`templates/decoration/client.js`（skill 模板，可照抄骨架）：
```js
window.__ModuleLoader__.load({
  id: '@local/my-decoration',        // 必须等于 package name
  factory(require) {
    const React = require('react')   // React 来自浏览器模块表，不要自带/CDN
    // ... 组件 ...
    return {
      inject: ['slots'],
      apply(ctx) {
        ctx.slots.inject('conversation.composer.dock', () => ctx.slots.register({
          name: 'conversation.composer.dock', id: 'my-decoration', order: 5,
        }, Decoration))
      },
    }
  },
})
```
package.json 的 `dsh.client` 段（模板 + visual-workflow 实测）：
```json
"dsh": {
  "bundle": { "patch": "./cordis.patch.yml" },
  "client": {
    "platform": "web",
    "immediately": true,                      // 装饰类可用；主面板插件可不设
    "inject": ["@deepseek-ai/dsh-client-locale", "@deepseek-ai/dsh-client-ui-sidebar", "@deepseek-ai/dsh-client-ui-layout"]
  }
}
```
`exports` 需含 `"./client"`（visual-workflow package.json L15-18：`"./client": { "default": "./lib/client.js" }`）。构建：tsdown bundle → `lib/client.js`（visual-workflow scripts/build.mjs L9：「client tsdown bundle → lib/client.js（__ModuleLoader__ 协议）」）。

### 4.2 main slot 注册 `[实测 live 契约 + 源码 schedule]`

live 契约（cordis_inspect client Slots.listSubTree root=`main`）：
- `main`：keyed slot，root scope，purpose "Central panel selected by sidebar entry id."
- 注册必填项：`[{ name: 'key', type: 'string', required: true }]`——**自定义 key 即面板 id**；"Registering an already-occupied key replaces that occupant"。
- 现有 occupants：`conversation`（保留，承载会话）、`plugins`、`skill-toggles`、`schedules`、`forge-review`（第三方注册方 `registerUi`）。
- 目录说明："The reserved `conversation` key hosts the Conversation; **other keys receive no Session binding**"（自定义面板没有会话绑定，需要会话数据时自己经 remote/fetch 取）。
- 标准 props 含 `usePanelInfo`、`useRemoteAccess`、`useWorkspaces`、`useTheme`、`useMediaQuery` 等（组件内可用）。

注册写法（照抄官方 schedule `src/client/index.ts` L200-229）：
```tsx
const PANEL_ID = 'workflow-canvas'   // schedule 用 'schedules' as MainPanelId（L44）；自定义 key 是开放字符串（live keyDomain），无需 as 转换

// apply(ctx) 内：
yield ctx.slots.inject('main', () => ctx.slots.register({
  name: 'main',
  key: PANEL_ID,
  locale: MANAGER_NS,            // ctx.locale.register(NS, { zh, en, ... }) 后的命名空间
  store: createEditorStore(),    // 可选：组件本地 store
  inject: (): MyInjected => ({ /* 传给组件的 props/hooks */ }),
}, StudioPage))                  // 组件：自己写 React 组件，勿 require 官方 primitives（practices.md L36）

yield ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
  name: 'sidebar.panellist',
  id: PANEL_ID,                  // 与 main 的 key 同值——sidebar 用同一 id 寻址 main 组件
  order: 10,
  locale: MANAGER_NS,
  label: () => t('panel'),       // 可见文本 + 无障碍名 + 折叠 tooltip
}, StudioIcon))                  // 纯装饰图标组件，如 TaskManagerIcon.tsx L14-16
```

### 4.3 点击切换面板 `[源码，sidebar README L42/L85]`

**不需要额外调用。** sidebar README（dsh-client-ui-sidebar README.md L42）："Plugins add an icon component to the root-scoped `sidebar.panellist` list with an `id`, optional `order`, and a string or locale-aware `label`. **The same id addresses the component registered in the layout's root-scoped `main` keyed slot**; selecting a missing main entry throws without changing the current selection." L85："Panel metadata is derived from list registrations and locale changes; **selection belongs to the layout store**." 图标组件是装饰性的（TaskManagerIcon 只渲染 glyph，L14-16「the sidebar owns its accessible navigation label」）；点击行由 sidebar 布局 store 完成选择。**前提：`main` 里必须注册同 key 组件，否则点击抛错不切换。**

### 4.4 其他注意 `[源码]`

- schedule 把所有注册包在 `ctx.remoteAccess.whenAccess('schedule/catalog', function* () {...})`（index.ts L102）——访问门控，workflow-canvas 可不用或照抄。
- locale：`ctx.effect(() => ctx.locale.register(NS, { zh, en, ... }), 'name')`（index.ts L84）；UI 文本走 locale 服务，不硬编码。
- 样式用 `--dsw-alias-*` 主题 token（practices.md L35），不要 iframe 挂 HTML 页（L34），不要 require 官方 client 包（L36：`dsh.client.inject` 只排序激活，模块加载会炸槽）。
- 可选 `sidebar.panellist.trailing`（同 id，计数等内嵌内容，README L44）、`sidebar.panellist.actions`（More 菜单，L46）。

---

## 5. 安装 / 热更新（只写步骤，未执行）

依据：host-plugin.md L81-85、plugin-development.md L3-5/L19-20、dsh-version.md。

1. **包准备**：workspace 内普通目录；`package.json` 声明 `dsh.bundle.patch`、`dsh.client`、`exports`（`.`/`./client`/`./locale/*.json`/`./icon`/`./package.json`）、`files`、`engines.dsh`。
   - **engines.dsh 写法**（dsh-version.md L5-9）：运行版本 `0.4.0-rc.1` 作下界、原样带 prerelease 后缀：`"^0.4.0-rc.1"`——它接受 `0.4.0-rc.1`/`0.4.0`/`0.4.9`，不接受 `0.5.0`。`^0.4.0`（无后缀）会**拒绝** rc.1。空/非法/`workspace:` 范围拒绝一切版本。
   - 参考教训：visual-workflow 声明 `">=0.3.0-rc.3 <0.4.0"`（package.json L34）——**不覆盖 0.4.0-rc.1**，在 0.4.0 上装会被拒（`incompatible-version`）。workflow-canvas 别学。
   - 显示元数据清单（host-plugin.md L42-48）：locale 的 `meta.title`/`meta.description`（纯文本、句首大写）、可选 `meta.detail`（Markdown，≤1MiB）、原创/可再分发 icon（≤256KiB，SVG/PNG/JPEG/WebP，拒绝绝对路径/URL/包外符号链接）。第三方命名避开 `@deepseek`/`@deepseek-ai` 等官方样式（L37）。
2. **安装**：`plugin_manager` `action: install_bundle`，`target` = 包目录绝对路径。**不要**手写 profile 的 package.json/cordis.patch.yml、不要在 `$DSH_HOME` 下建包、不要在 profile 目录跑 pnpm（plugin-development.md L5）——install_bundle 全做了。构建脚本只在用户明确批准后传 `approvedBuilds`（host-plugin.md L83）。
3. **生效判定**：看返回的 `application` 字段——`applied` 才是已生效；`failed` 要诊断；`overridden` 是更高优先层覆盖；`restart-required` 是未生效（host-plugin.md L85、plugin-development.md L20）。**不要**用日志/进程列表/页面 boot payload 判断。新行用免审批的 `cordis_inspect`（Config.listConfigs 按 name 过滤）确认，不用 list_plugins。
4. **热更新**：安装新 bundle 即经 HMR 激活；已安装包**磁盘文件变化**（含本地安装链接的目录）在下次 profile 重组时重载，无需重启——对其行调 `set_plugin enabled: true` 可强制重组（即使行已启用）。`install_bundle` 对已安装 spec 返回 `already-installed` 且不重载任何东西。client 半区 `client.js` 变化经 Client HMR 到达已打开页面（host-plugin.md L85）。改完后**实际行使能力**验证，不要凭槽 id 未变推断浏览器代码已更新。
5. **本 GUI 的额外现实**（系统提示）：client 插件 HMR 接收器已激活，但**只有 `pnpm run dev:web` 在同 checkout 运行时**才自动重建 bundle；apps/web shell 与普通 packages 的改动需重建 Web 产物并刷新页面验证。第三方 bundle 走 install_bundle 路径不受此限。

---

## 6. 置信度与未验证项汇总

**高置信（实测/生产证据）**：
- llm/agentDefaultModel/webServer/typert/storage 服务存在性与方法签名（cordis_inspect 实测）。
- WebRoute/WebResourceRoute/GenerateOptions/StreamChunk/FinishReason 类型（源码逐行）。
- provider 路由 `deepseek-official`、模型目录、reasoningEffort 取值域（dsh-llm-deepseek README）。
- visual-workflow 的 prefix 路由 + 同源 fetch + 无 token 鉴权模式（其源码生产验证）。
- main/sidebar.panellist 注册与点击自动切换（官方 schedule 源码 + live slot 契约 + sidebar README）。
- `!!js dshHomePath('...')` 写法（visual-workflow cordis.patch.yml 生产使用）。
- 运行版本 0.4.0-rc.1、DSH_HOME/PROFILE（实测）。

**未验证/推断**：
- 本 profile 实际挂载的 LLM adapter 与当前默认模型选择（需运行时 `ctx.llm.listProviders()`/`currentSelection()`；笔记未实跑——只读约束下未调用业务服务）。
- `ctx.llm.stream` 端到端实跑（类型与 README 双重保证，未在本机发真实请求）。
- `dshHomePath` 的宿主包名/实现位置（机制由 visual-workflow 证实，包文件未在预期路径找到）。
- `workflow-canvas` dataDir 实际解析路径（推断 `C:\Users\wlx20\.dsh\workflow-canvas`，未建目录验证）。
- `registerUi` 注册 API 的形状（main slot 第三方 occupant 用了它，未深查）。
- SSE 流式端点在 workflow-canvas 场景的端到端行为（visual-workflow serviceDebug 模式存在，未逐项验证其帧格式细节）。
- Client HMR 对 `lib/client.js` 变化的具体时序（文档保证，未实测）。

## 7. 关键文件索引（证据锚点）

| 证据 | 位置 |
|---|---|
| GenerateOptions/StreamChunk/FinishReason/RequestUserInput | `E:\DeepSeek\resources\app.asar\dsh\node_modules\@deepseek-ai\dsh-llm\src\types.ts` L506-525, L547-556, L581-623, L169-179 |
| llm 服务用法/限制 | 同包 `README.md` L36, L50-68, L89-102, L184-190 |
| Message/UserMessage/createMessage | 同包 `src\message.ts` L163-250 |
| deepseek adapter 配置/provider | `...\@deepseek-ai\dsh-llm-deepseek\README.md` L36, L41-78 |
| webServer 契约（WebRoute 等） | cordis_inspect host Service `webServer`（referencedTypes 实测） |
| prefix 路由注册骨架 | `F:\分区2\dsh-plugins\dsh-Visual-Workflow\src\host\api\routes.ts` L181-235 |
| 鉴权裁决/来源校验/体上限 | 同插件 `src\host\api\http.ts` L12-107 |
| client fetch/路径解析/SSE | 同插件 `src\client\lib\remote.ts` L166-277 |
| webServer 最小结构契约 | 同插件 `src\host\web-server.ts` L11-29 |
| dshHomePath 用法 | 同插件 `cordis.patch.yml` L8-16；`docs\archive\01-项目与接入点_2026_12_17.md` L109 |
| dataDir 校验/建目录 | 同插件 `src\host\visual-workflow-host.ts` L565-568；`src\host\scheduler\task-store.ts` L59 |
| main/sidebar 注册 | `...\@deepseek-ai\dsh-client-ui-schedule\src\client\index.ts` L44, L83-97, L200-229；`TaskManagerIcon.tsx` L14-16 |
| main slot live 契约 | cordis_inspect client Slots.listSubTree root=`main`（keyed/required key/occupants/props） |
| sidebar 导航机制 | `...\@deepseek-ai\dsh-client-ui-sidebar\README.md` L42-46, L85 |
| client 产物格式 | skill 模板 `...\dsh-doc\templates\decoration\client.js`、`package.json` |
| 安装/HMR/engines | skill references `host-plugin.md` L81-85、`plugin-development.md` L3-5、`dsh-version.md` L5-9 |
| 配置编辑/密钥 | skill references `configuration.md` L3-11 |
| 插件实践规则 | skill references `practices.md` L7-22, L34-39 |