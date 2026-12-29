# 知识检索节点（knowledge-retrieval）

本插件的工作流节点类型 `knowledge-retrieval`（标题回退「知识检索」），在工作流运行时对本地知识库（P2，`src/host/knowledge.ts` 的 BM25 词法检索）执行一次查询，并把命中块格式化后传给下游节点（LLM / 回答 / 模板等）。

## 节点数据字段（`StudioNodeData`）

| 字段 | 类型 | 默认 | 归一化（`normalizeWorkflow`） |
| --- | --- | --- | --- |
| `knowledgeBaseId` | `string?` | 无（运行时必填） | bounded 100 字符；空串保留（运行时才报错）；缺失则省略 |
| `query` | `string?` | `'{{input}}'` | bounded 32000；空白/缺失归一为 `'{{input}}'` |
| `topK` | `number?` | 3 | 有限数 → floor 后 clamp 1..10；非法/缺失 → 省略（executor 默认 3） |
| `scoreThreshold` | `number?` | 0 | 有限数且 >=0 → 保留（上限 1e6 防异常）；非法/负 → 省略（等价 0） |

其他节点类型的归一化不受影响。

## 查询模板（`query`）

与 LLM/回答节点相同的模板语法（`src/host/template.ts`）：

- `{{input}}`：上游文本（start 输入或上一节点输出）。
- `{{#nodes.<id>.text#}}` / `{{#nodes.<id>.<field>#}}`：已执行节点的输出（如 `{{#nodes.s.text#}}`、`{{#nodes.k.count#}}`）。
- `{{#vars.<name>#}}`：变量赋值节点写入的工作流变量。

模板解析后 trim 为空 → 节点失败（`INVALID_REQUEST`，400）。

## 执行与输出

执行流程：取 `knowledgeBaseId`（trim 后为空 → `KNOWLEDGE_BASE_REQUIRED`）→ 解析查询模板 → `createKnowledgeStore(resolveDataDir(config))` 调用 `query({ kbId, query, topK, scoreThreshold })`。节点是纯读盘查询，无流式 token；预览（`stopAtNodeId`）、取消、运行历史均走现有流程。

**输出 `text`**：每个命中一段，段间空行：

```
[1] <文档标题> (chunk <chunkIndex+1>, score <score.toFixed(3)>)
<命中块文本（store 已截断至 1200 字符）>

[2] ...
```

无命中时 `text = ''`（运行成功，不是错误）。

**输出 `fields`**（全部 string，可被 `{{#nodes.<id>.<field>#}}` 引用）：

| 字段 | 含义 |
| --- | --- |
| `kbId` | 知识库 id |
| `kbName` | 知识库名称 |
| `count` | 命中数 |
| `totalChunks` | 库内总块数 |
| `topK` | 生效的 topK（clamp 后） |
| `tookMs` | 检索耗时（毫秒） |
| `sources` | `标题#chunkIndex+1` 以 `, ` 连接；无命中为空串 |
| `result` | Dify 兼容别名，值等于格式化检索文本 `text`；供 LLM `context.variable_selector: ['<id>','result']` 与模板引用使用 |

下游用法示例：回答节点模板 `根据以下资料回答：{{input}}`（`{{input}}` 即检索文本），或 `{{#nodes.k.text#}}` / `{{#nodes.k.result#}}` / `{{#nodes.k.sources#}}` 显式引用；LLM 节点可将 `context.variable` 设为 `{{#nodes.k.result#}}`，并在提示词中用 `{{#context#}}` 注入，来源会自动写入 `citations`（见 [CONTEXT-CITATIONS.md](./CONTEXT-CITATIONS.md)）。

## 错误码

| 场景 | code | HTTP status |
| --- | --- | --- |
| 未选择知识库（id 缺失/空白） | `KNOWLEDGE_BASE_REQUIRED` | 400 |
| 查询模板解析后为空 | `INVALID_REQUEST` | 400 |
| 知识库文件不存在 | `KB_NOT_FOUND`（store 错误，engine 包装为「节点「…」失败：…」，保留 code/status） | 404 |
| 知识库文件损坏 | `KB_CORRUPT`（同上） | 404 |
| kbId 形状非法（不匹配 `^[A-Za-z0-9_-]{1,80}$`） | `INVALID_REQUEST`（store `requireId`） | 400 |

## Dify DSL 映射（有损）

**导出（Studio → Dify `knowledge-retrieval` 占位）**：

```json
{
  "dataset_ids": [],
  "query_variable_selector": ["sys", "query"],
  "retrieval_mode": "multiple",
  "multiple_retrieval_config": {
    "top_k": <topK>,
    "score_threshold": <scoreThreshold ?? 0>,
    "reranking_enable": false,
    "reranking_mode": null,
    "weights": null
  }
}
```

warning：dataset_ids 需在 Dify 侧重绑；自定义查询模板未保留（仅 TopK/阈值）。

**导入（Dify `knowledge-retrieval` → Studio）**：

- `knowledgeBaseId: ''`（Dify dataset_ids 无法映射到本地知识库；非空时 warning「Dify 知识库数据集需要重新绑定到本地知识库」）。
- `query: '{{input}}'`；`query_variable_selector` 非 `['sys','query']` 且非空时 warning「查询变量选择器已简化为 {{input}}」。
- `topK`：`multiple_retrieval_config.top_k`（或 `single_retrieval_config.top_k`），有限数则 floor clamp 1..10，否则 3。
- `scoreThreshold`：对应 `score_threshold`，有限数且 >=0 保留（上限 1e6），否则 0。
- reranking / weights 等配置忽略并 warning。

Roundtrip（导入 → 导出 → 导入）结构稳定；导出节点再次导入得到相同的 `knowledgeBaseId`/`query`/`topK`/`scoreThreshold`。

## 限制（v1）

- 检索为本地 BM25 词法检索（中英文混合分词），无 embedding/向量检索、无 reranking。
- 导出到 Dify 时查询模板不保留（仅 `sys.query` 占位），dataset_ids 需人工重绑。
- Dify 侧导入的知识库数据集不能自动映射，必须在 Studio 内重新选择本地知识库后才能运行。
- 真实 GUI 未逐一验证：节点面板拖拽新建、Dify DSL 导入导出界面流程、未选库/KB 不存在等错误展示（Host 测试覆盖后两者；节点面板/Inspector 已通过临时工作流与选中节点验证）。

## Client 集成（lead，2026-12-29）

- 节点面板新增「知识库」分组，含「知识检索」（KB，蓝色 glyph）；画布节点 tag `KB`、`KNOWLEDGE-RETRIEVAL` pill；`nodePreview` 显示「知识检索（未选择知识库时提示）+ 查询模板 + Top K」；节点有入线/出线 handle，可作为中间节点连接下游 LLM/Answer/模板。
- Inspector：知识库下拉（打开/选中节点时从 `knowledge-list` 加载；已选 id 不在列表时仍保留显示）+「管理知识库」按钮（打开知识库管理面板，新建/删除后选项同步）、查询模板 textarea、Top K（1–10）、得分阈值（可选）、说明文字；「可用变量」面板包含 `{{input}}` 与上游 `text/count/sources` 等。
- 支持拖拽/撤销重做/保存/加载/删除；未选知识库运行时 Host 返回 `KNOWLEDGE_BASE_REQUIRED`，由运行面板错误 banner 展示；预览、取消、流式、历史、运行态标记复用现有流程。

## 真实 GUI 验证（2026-12-29，lead，DSH 0.4.0-rc.1）

- 准备：通过知识库面板创建「产品手册」并添加 450 字文档「工作流引擎说明」（`1 docs · 1 块`）；写入临时工作流 `开始（输入「取消运行时如何标记？运行历史会记录什么？」）→ 知识检索（knowledgeBaseId=kb-…，query='{{input}}'，topK=3，scoreThreshold=0）→ 回答（`检索结果：{{input}}`）`并重新加载。
- 画布渲染 `START 开始 → KB 知识检索 → ANSWER 回答`；选中知识检索节点后 Inspector 显示 `KNOWLEDGE-RETRIEVAL` pill、`可用变量 (3)`、知识库下拉值 `产品手册 (1 docs · 1 块)`、查询模板 `{{input}}`、Top K `3`、得分阈值 `0` 与说明。
- 点击运行：`运行完成`；步骤为「开始 0 ms」「知识检索 4 ms」「回答 0 ms」；最终输出以 `检索结果：[1] 工作流引擎说明 (chunk 1, score 3.811)` 开头并接完整块文本；三节点绿色 ✓；「历史 (1)」出现；截图 `docs/screenshot-knowledge-node.jpg`。
- 验证后恢复默认工作流/index（SHA-256 `B147…CB0FF` 一致），移除 `knowledge/` 与测试历史目录；界面重新加载并刷新历史为空。
