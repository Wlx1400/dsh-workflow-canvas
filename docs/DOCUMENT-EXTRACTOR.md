# 文档提取器（Document Extractor）

文档提取器读取本地文档并把内容转换为文本，供下游 LLM、模板或输出节点使用。本插件没有文件变量/上传模型，因此输入改为**本地路径或路径数组**的模板，而不是文件选择器。

## 界面与配置

- 节点面板「逻辑与数据」分组中的 **文档提取器**（英文 **Document Extractor**），画布标签为 `DOC`。
- 唯一配置项 **输入变量（本地路径或 JSON 数组）**，默认 `{{input}}`，支持模板：
  - 解析结果可以是**单个本地路径**，例如 `C:\docs\report.pdf`；
  - 也可以是 **JSON 字符串数组**，例如 `["C:/docs/a.pdf","C:/docs/b.docx"]`（数组来自上游变量或 Start 输入）。
  - 相对路径按 Host 进程工作目录解析；建议使用绝对路径。
  - 输入为空字符串或空数组时节点成功返回空文本。
- 支持格式：
  - **Node 内直接处理**：`txt`、`md`、`markdown`、`mdx`、`html`、`htm`、`xml`、`log`、`ini`、`cfg`、`conf`、`toml`、`env`、`vtt`、`properties` 及常见代码/配置文本（`c`、`h`、`cpp`、`py`、`js`、`ts`、`java`、`go`、`rs`、`sh`、`sql`、`css` 等）；`json`；`yaml`/`yml`；`csv`/`tsv`。
  - **需要 DSH 本地 Python**（见下）：`pdf`（`pypdf`）、`docx`（`python-docx`）、`xlsx`（`openpyxl`）、`pptx`（`python-pptx`）。
- 与 Dify 面板一样没有 OCR、分页、输出格式等额外开关。
- 单文件上限 **20 MB**；PDF/Office 辅助进程单文件超时 60 秒、输出缓冲上限 24 MB。运行历史仍按 32k 字符截断保存；大文本建议用输出节点或文件方式处理。

## Python 运行时依赖

PDF 与 Office 提取调用 DSH 自带 Python 运行时中的固定辅助脚本（不执行用户代码）；脚本使用 `pypdf`、`python-docx`、`openpyxl`、`python-pptx`。这些库在当前 DSH runtime 中已安装。

- 如果环境没有可用 Python / 缺少这些库：文本、JSON、YAML、CSV/TSV 仍可正常工作；PDF/Office 会报 `DOCUMENT_RUNTIME_UNAVAILABLE` 或 `DOCUMENT_EXTRACTION_FAILED`，错误信息包含原因。
- Python 查找顺序与 Code 节点一致：插件配置 `pythonPath` → 环境变量 `WORKFLOW_CANVAS_PYTHON` → `~/.dsh/dsh-runtimes/*/dependencies/python`。
- 辅助进程直接由 Host 启动（固定脚本 + 参数数组，不经过 shell），不依赖沙箱；它与插件宿主具有相同的本地文件读取权限。

## 提取行为

- **文本类**：检测 UTF-8 BOM、UTF-16LE/BE BOM，否则依次尝试 UTF-8、GB18030、Windows-1252，最后以 UTF-8 容错解码。`html`/`xml` 与文本一样原样读取，不解析 DOM、不剥离标签。
- **JSON**：解析后重新格式化为 2 空格缩进（与 Dify 的 `json.dumps(indent=2)` 对应）；解析失败报错。
- **YAML**：解析多文档并重新输出（`yaml` 规范化）；解析失败报错。
- **CSV/TSV**：解析引号、逗号/制表符与单元格内换行，转换为 Markdown 表格（首行表头；单元格换行变 `<br>`，竖线转义）。
- **properties**：`key=value` / `key:value` 归一为 `key: value`，保留注释与空行。
- **PDF**：`pypdf` 逐页 `extract_text()` 后以换行连接；无文本层的扫描 PDF 返回空文本（不做 OCR）。
- **DOCX**：`python-docx` 读取正文段落与表格（表格转 Markdown）；不读取页眉页脚、文本框、脚注、批注、图片 OCR、超链接文字。
- **XLSX**：`openpyxl`（只读、`data_only=True`）按 sheet 顺序输出 `## <sheet>` + Markdown 表格；过滤全空行；读取缓存值而非重算公式；不做日期/数字格式转换（日期可能以原始值/字符串输出）。
- **PPTX**：`python-pptx` 按幻灯片顺序输出 `## Slide N`、文本框与表格文本；不读取演讲者备注、分组内的嵌套文本与图片 OCR。
- 任一文件失败时整个节点失败，不返回部分结果。

## 输出

- 主输出 `text`：
  - 单个路径输入 → 提取文本字符串；
  - JSON 数组输入 → **JSON 字符串数组**，顺序与路径一致（即使数组只有一个元素也保持数组形态）。
  - 空输入/空数组 → 空字符串。
- 额外字段（便于下游/调试）：
  - `count`：处理的文件数；
  - `filenames`：JSON 文件名数组；
  - `extractor`：JSON 格式/扩展名数组，例如 `["txt","pdf","docx"]`。
- 下游可用 `{{input}}` 或 `{{#nodes.<id>.text#}}` 获取文本；数组输入下二者都是 JSON 字符串，可接 Code 节点或 LLM。
- 不产生 `usage`、`provider`、`model`。
- 不提供节点级重试/默认值/异常分支配置。

## 错误码

| 错误码 | HTTP | 场景 |
| --- | --- | --- |
| `DOCUMENT_INVALID_SOURCE` | 400 | 输入以 `[` 开头但不是合法 JSON，或数组元素不是字符串 |
| `DOCUMENT_FILE_NOT_FOUND` | 400 | 文件不存在 |
| `DOCUMENT_NOT_A_FILE` | 400 | 路径是目录等非普通文件 |
| `DOCUMENT_READ_FAILED` | 400 | 读取失败（权限、I/O 等） |
| `DOCUMENT_TOO_LARGE` | 400 | 单文件超过 20 MB |
| `DOCUMENT_UNSUPPORTED_TYPE` | 400 | 扩展名不在支持表，或 `.doc`/`.xls`/`.ppt` 等给出转换提示 |
| `DOCUMENT_EXTRACTION_FAILED` | 400 | 解析/提取失败（JSON/YAML 语法错误、损坏文档、Python 库报错等） |
| `DOCUMENT_EXTRACTION_TIMEOUT` | 504 | Python 辅助进程超时 |
| `DOCUMENT_EXTRACTION_CANCELLED` | 499 | 运行取消时中止提取 |
| `DOCUMENT_RUNTIME_UNAVAILABLE` | 503 | 未找到可用的 DSH Python 运行时 |

不支持的常见格式：`.doc`（请转 `.docx`）、`.xls`（转 `.xlsx`）、`.ppt`（转 `.pptx`）、ODT/EPUB/EML/MSG，以及图片/音频/视频；错误会给出转换提示。

## 图语义

- 普通非终端节点：一个 `in` 入线、一个 `out` 出线；需要入线和恰好一条出线。
- 无特殊分支句柄，不做分支路由。
- 单节点运行/「运行到此节点」可用；取消会传递给 Python 辅助进程。

## DSL 兼容

- 导入：
  - `variable_selector` → `documentSource` 模板（`[nodeId, field...]` → `{{#<nodeId>.<field...>#}}`，Start 节点引用/`sys.query` → `{{input}}`）。同时 warning：Dify 的文件变量在 Studio 中不存在，已改为本地路径来源；请确认上游输出的是本地路径或 JSON 路径数组。
  - `['sys','files']`（以及无法映射的选择器）→ 空来源并 warning；`sys.files` 表示用户上传文件，Studio 无法自动转换。
  - `is_array_file` 仅 Dify UI 提示，导入时忽略；为 `true` 时生成 warning。Studio 按输入实际形态决定输出字符串或 JSON 数组。
- 导出：
  - 如果 `documentSource` 是单一引用，写回 `variable_selector`（`{{input}}` → `['sys','query']`，节点字段 → `[nodeId, field]`），否则写空选择器；两种情况都会 warning：Dify 需要 File/Array[File] 变量，导出后需在 Dify 侧重选文件变量。
  - 固定写 `is_array_file: false`（无法从 Studio 的本地路径来源推断）。
  - 文档提取器的 **File/Array[File] 变量模型和提取实现不可迁移**；Studio 仅支持本地路径来源。
- 归一化/往返：`documentSource` 保存为字符串，缺失时默认 `{{input}}`；不解析或校验路径，运行时才读取文件。

## 限制与差异

- 没有文件变量/上传/远程 URL；只能读取 Host 可访问的本地路径。读取权限与插件宿主相同，请谨慎在工作流中使用不可信路径。
- 与参考实现相比，支持格式更少（无 DOC/XLS/PPT/ODT/EPUB/EML/MSG/OCR）；提取的排版细节也可能不同（PDF 页间换行、DOCX 表格、XLSX sheet 标题、PPTX 幻灯片标题为本插件格式）。
- `pdf`/Office 依赖 DSH 运行时 Python 和上述包；缺少时这些格式失败而文本类仍可用。
- 单文件 20 MB 上限；没有分块/流式提取，大文档一次性读入内存。
- 不解析 HTML/XML DOM；不保留 DOCX 样式、页眉页脚、批注等；不重算 XLSX 公式；扫描 PDF 无文本。
- 输出大量文本会进入运行结果和运行历史；历史只保留截断版本（32k）。

## 验证

- 自动化：`tests/document-extractor-smoke.mjs` 覆盖文本/BOM/UTF-16/GB18030、JSON/YAML/CSV/TSV/properties、多文件数组、空输入、错误路径、PDF/DOCX/XLSX/PPTX 真实提取、默认来源和持久化。该套件已纳入 `npm run check`（27 个 smoke + 客户端 smoke）。在缺少 DSH Python 库的环境中，PDF/Office 用例会跳过并打印说明。
- DSL：`tests/dify-dsl-smoke.mjs` 覆盖 `variable_selector`、`is_array_file`、`sys.files` 与往返 warning。
- 真实 DSH：临时工作流「开始（5 个路径的 JSON 数组）→ 文档提取 → 输出」：
  - 输入包含 `hello.txt`、`sample.pdf`、`sample.docx`、`sample.xlsx`、`sample.pptx`；
  - 节点耗时 2064 ms，`count=5`，`filenames=["hello.txt","sample.pdf","sample.docx","sample.xlsx","sample.pptx"]`，`extractor=["txt","pdf","docx","xlsx","pptx"]`；
  - 输出为 5 项文本数组，分别包含 `Hello 文档验证`、`Hello PDF Document`、`Test Document` + `Hello DOCX 文档` + 表格、`## Data`/`## Other` 工作表、`## Slide 1` + `Slide Title`/`Bullet one`；
  - 验证后已恢复验证前的数据目录。
