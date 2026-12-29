# 本地知识库（P2 基础版）

`dsh-workflow-canvas` 的本地知识库：JSON 文件存储 + 确定性分块 + BM25 词法检索。
v1 为纯词法检索（无 embedding/向量）；工作流「知识检索」节点已接入（见 [KNOWLEDGE-NODE.md](./KNOWLEDGE-NODE.md)）。
Client 管理面板（工具栏「知识库」）已实现，见下文 Client 集成与真实验证。

## 数据位置与格式

数据目录：`resolveDataDir(config)/knowledge/`（复用 `storage.ts` 的 `resolveDataDir`，
即 `cordis.patch.yml` 配置的 `dataDir`，默认 `~/.dsh/workflow-canvas`）。

- `knowledge/index.json`：`{ version: 1, bases: KnowledgeBaseSummary[] }`
- `knowledge/<kbId>.json`：每个知识库一个文件：
  `{ version: 1, id, name, description, createdAt, updatedAt, documents: [{ id, title, text, chars, chunks: [{ index, text }], createdAt }] }`

所有写入均为原子写（临时文件 + rename）。知识库 id 形如 `kb-<base36 时间>-<rand4>`，
文档 id 形如 `doc-<base36 时间>-<rand4>`；id 校验 `^[A-Za-z0-9_-]{1,80}$`。
知识库数据与 workflows/runs 完全隔离，任何知识库操作不触碰 `workflows/`、`runs/`、`index.json`。

## 限制与校验

- 知识库名称上限 120 字符（trim 后为空报 400；超长截断）；描述上限 500（截断）。
- 文档标题上限 200；标题为空（或未提供）时取正文首行前 60 字，首行为空则 `未命名文档`。
- 文档正文上限 300,000 字符；超限报 400 `KNOWLEDGE_TEXT_TOO_LARGE`（消息含上限与当前长度）。
- 正文 trim 后为空报 400 `INVALID_REQUEST`。`chars` 为 trim 后正文字符数。
- 支持粘贴 / API 传 `text`，以及客户端读取纯文本文件（`.txt/.md/.markdown/.json/.csv/.log`，≤300,000 字符）；无 PDF/DOCX/二进制文件解析（v1）。

## 分块参数与规则

目标 ~450 字符/块（`CHUNK_TARGET`），块间重叠 ~80 字符（`CHUNK_OVERLAP`）。
确定性算法：

1. 窗口为 `[start, start+450)`（文末窗口到文本末尾）。
2. 从窗口末端向前找最后一个断点：换行符 `\n` 或句读
   `。！？!?…；;.`；找不到则按窗口末端硬切。
3. 块文本 trim；trim 后为空的块丢弃，剩余块 `chunkIndex` 重新从 0 连续编号。
4. 下一块起点 = 断点后移 - 80（重叠），且严格大于上一块起点（保证推进与终止）。
5. **到达文本末尾的窗口（`end >= len`）在产出该块后立即结束**——否则重叠会把起点移回最后一块内部，
   产生大量递减尾部块（2026-12-29 真实 GUI 验证中 450 字文档曾被拆成 81 块，已修复并加回归测试）。

每块文本 ≤ 450 字符；`chunkCount` 为该库所有文档块数之和。

## 分词与 BM25 口径

- 分词：拉丁/数字按小写单词（长度 ≥ 2，`[a-z0-9]{2,}`）；CJK 连续片段
  （`\u3400-\u4dbF\u4e00-\u9fff\uF900-\uFAFF`）取字符 bigram；单字 CJK 片段取单字 token。
  中英混合文本同时产生两类 token。**query token 去重**（重复 token 只计一次）。
- BM25：k1=1.5，b=0.75；`idf = ln(1 + (N - df + 0.5)/(df + 0.5))`；
  块长按该块 token 数计，`avgdl` 为全库块平均 token 数；按 query token 求和。
- 仅返回 `score > 0` 的块；`topK` 默认 3、clamp 1–10（非法值回退默认）；
  `scoreThreshold` 可选（≥ 0，默认 0；非法报 400 `INVALID_REQUEST`），仅保留
  `score >= scoreThreshold`。
- 排序：score 降序；tie-break 按语料位置（文档添加顺序、块 `chunkIndex` 升序），
  重复查询结果完全一致（确定性）。
- `hits[].text` 为完整 chunk 文本，超过 1200 字符截断并加 `…`（块上限 450，实际很少触发）。
- `tookMs` 为查询耗时（`Date.now()` 差）；`totalChunks` 为该库全部块数。
- 无命中返回 `hits: []`（不是错误）；空 query 报 400 `INVALID_REQUEST`。
- 中文检索以 bigram 为主；当 query 恰好是**单个 CJK 字符**且 BM25 零命中时（单字无法匹配 bigram 索引），回退到 **CJK 字符级匹配**：按该字符在块中的出现次数作为得分，仍按得分降序、语料顺序 tie-break、topK 与 `scoreThreshold` 过滤。多字 query 不触发回退（保持纯 BM25 语义，避免无关短语因单个字符重合而误命中）；单字与该库无字符重叠时返回空。
- 性能：每次查询读盘重建索引；规模小（每库几篇文档、几百块）时可接受。

## API（POST /workflow-canvas/...，沿用 `{ok:true,value}` / `{ok:false,error}` 封装）

| 端点 | args | value |
| --- | --- | --- |
| `knowledge-list` | `{}` | `{ bases: KnowledgeBaseSummary[] }`（updatedAt 降序→name→id） |
| `knowledge-create` | `{ name, description? }` | `{ base, bases }` |
| `knowledge-get` | `{ id }` | `{ base: KnowledgeBaseDetail }` |
| `knowledge-delete` | `{ id }` | `{ bases }`（同时删库文件与索引条目） |
| `knowledge-add-doc` | `{ kbId, title?, text }` | `{ base }`（刷新 documentCount/chunkCount/updatedAt） |
| `knowledge-delete-doc` | `{ kbId, docId }` | `{ base }` |
| `knowledge-query` | `{ kbId, query, topK?, scoreThreshold? }` | `{ result: KnowledgeQueryResult }` |

示例：

```
POST /workflow-canvas/knowledge-create  {"args":{"name":"产品手册","description":"产品资料"}}
-> {"ok":true,"value":{"base":{"id":"kb-...","name":"产品手册",...,"documentCount":0,"chunkCount":0},"bases":[...]}}

POST /workflow-canvas/knowledge-add-doc {"args":{"kbId":"kb-...","text":"向量检索先把文档切分成块。..."}}
-> {"ok":true,"value":{"base":{"id":"kb-...","documentCount":1,"chunkCount":3,"documents":[...]}}}

POST /workflow-canvas/knowledge-query  {"args":{"kbId":"kb-...","query":"向量检索","topK":3}}
-> {"ok":true,"value":{"result":{"kbId":"kb-...","kbName":"产品手册","query":"向量检索","topK":3,"totalChunks":3,"hits":[{"documentId":"doc-...","title":"...","chunkIndex":0,"text":"...","score":2.31}],"tookMs":1}}}
```

## 错误码

| code | 状态码 | 场景 |
| --- | --- | --- |
| `INVALID_REQUEST` | 400 | 空名称/空正文/空 query、非法 id（不匹配 `^[A-Za-z0-9_-]{1,80}$`）、非法 `scoreThreshold`、缺少 text/query 等 |
| `KNOWLEDGE_TEXT_TOO_LARGE` | 400 | 正文超过 300,000 字符 |
| `KB_NOT_FOUND` | 404 | 知识库文件不存在 |
| `KB_CORRUPT` | 404 | 知识库文件损坏（已隔离为 `<id>.invalid-<时间>.json`，并从索引移除） |
| `KNOWLEDGE_DOC_NOT_FOUND` | 404 | 文档不存在 |

## 容错

- `index.json` 缺失 → 列表返回 `[]`；损坏 → best-effort 隔离为
  `index.invalid-<时间>.json` 后返回 `[]`，列表接口不崩溃。
- 知识库文件损坏 → 隔离并报 `KB_CORRUPT` 404（见上）。
- 共享契约见 `src/shared/knowledge.ts`；host 实现见 `src/host/knowledge.ts`
  （导出 `createKnowledgeStore(dataDir)`、`chunkText`、`tokenize` 及常量，
  供 HTTP 与未来检索节点复用）。
- 冒烟测试：`tests/knowledge-smoke.mjs`（含精确 450 字/900 字分块回归）。

## Client 集成（lead，2026-12-29）

- 工具栏新增「知识库」按钮（加载/保存/运行期间禁用），打开覆盖在 Studio 上的管理模态框（遮罩/关闭/`Esc` 可关，刷新可重载）。
- 左栏：知识库列表（名称、文档数、块数；选中高亮）；新建表单（名称、可选描述）+「新建知识库」；无库时显示空态。
- 右栏：选中知识库的详情（名称/描述/文档数/块数）、「删除知识库」（原生确认）、文档列表（标题、字符数、块数、删除按钮）、添加文档表单（可选标题 + 纯文本 textarea +「读取文本文件」按钮）、检索测试（查询输入、Top K 1–10、检索按钮）、结果列表（命中块数/TopK/耗时、排名、文档标题、chunk 序号、BM25 得分、完整块文本）。
- 文件读取：隐藏 `<input type=file accept=".txt,.md,.markdown,.json,.csv,.log">` → `file.text()`；空文件/超过 300,000 字符/读取失败在面板错误 banner 提示；标题为空时自动取文件名（去扩展名，≤120 字符），正文填入 textarea 后仍需点「添加文档」入库。
- 状态与错误：初次加载/详情加载占位；操作失败显示错误 banner；新建/删除/添加/查询按钮在操作期间禁用；空查询/空名称/空正文在前端提示。
- 查询返回后自动把结果区滚动到可见位置（`scrollIntoView({block:'nearest'})`）；`Esc` 与遮罩可关闭。
- 面板所有操作都调用 `knowledge-*` API；不触碰工作流画布/运行数据。

## 真实验证（2026-12-29，lead，DSH 0.4.0-rc.1）

- 首次 GUI 验证发现分块 bug：粘贴 450 字文档后界面显示 `450 chars · 81 块`；检查 `knowledge/kb-*.json` 发现第 1 块 450 字、随后 80/79/78… 递减尾部块。原因：到达末尾的窗口仍按重叠回退起点。修复 `chunkText`（`end >= len` 时 break）并在 `knowledge-smoke` 增加「正好 450 字 → 1 块」「900 字 → ≤3 块」回归断言；修复后同一文档显示 `450 chars · 1 块`。
- 修复后完整 GUI 流程：
  - 工具栏「知识库」→ 空态；填写名称「产品手册」、描述「DSH Workflow Canvas 测试知识库」→ 新建成功（知识库 (1)，0 docs · 0 块）；
  - 添加文档「工作流引擎说明」（约 450 字中文，覆盖工作流、运行历史/取消、知识库、Dify DSL/Answer/Agent）→ `450 chars · 1 块`，知识库摘要 `1 docs · 1 块`；
  - 检索测试输入「取消运行时如何标记？运行历史会记录什么？」Top K=3 → 结果 `1 总块数 · Top 3 · 1 ms`；命中 `#1 工作流引擎说明 chunk 1 · 得分 3.811`，展示完整块文本；截图 `docs/screenshot-knowledge.jpg`；
  - 「删除知识库」→ 原生确认「确定删除该知识库及其全部文档？此操作不可撤销。」→ 确认后回到空态；`Esc` 关闭。
- 验证后恢复默认工作流/index（SHA-256 `B147…CB0FF` 一致），移除 `knowledge/` 测试目录；数据目录恢复干净。
- 未在真实 GUI 验证：文档删除按钮、多知识库切换、错误/加载状态、空查询校验、窄窗口布局（Host 测试覆盖文档删除/多库/错误；Client 复用既有错误/空态样式）。
- 文件读取补充验证（2026-12-29）：创建知识库「文件导入验证」→ 点击「读取文本文件」→ 原生打开对话框选择 `F:\分区1\dify-dsh-eval\kb-sample.md`（342 字符）→ 确定后标题自动为 `kb-sample`、textarea 填入文件内容 → 点击「添加文档」→ 知识库 `1 docs · 1 块`，文档 `kb-sample` 显示 `342 chars · 1 块`；截图 `docs/screenshot-knowledge-file.jpg`。验证后恢复默认工作流/index，移除 `knowledge/` 与临时文件。
