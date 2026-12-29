# 视觉与本地图片输入（LLM 节点 Block F 部分）

日期：2026-12-30

依据：Dify 文档《[大语言模型](https://docs.dify.ai/zh/self-host/use-dify/nodes/llm.md)》的「视觉能力配置」；DSH 0.4.0-rc.1 `@deepseek-ai/dsh-llm` 的 `ImageBlock` / `GenerateOptions.messages` / `inputModalities` 契约与 `@deepseek-ai/dsh-attachment` 的 `ctx.attachments.saveImage`。本实现是 **DSH 适配版**：使用本地图片路径，而不是 Dify 的启动文件变量/运行前上传。

## 1. 数据模型

```ts
interface LlmVisionConfig {
  enabled: boolean
  imagePaths?: string[]        // 本地图片文件路径；最多 8 张
  detail?: 'high' | 'low'      // Dify 兼容字段；DSH 运行时当前不读取
}

interface StudioNodeData {
  vision?: LlmVisionConfig
}
```

- 最多 8 个图片路径，去重、去除首尾空白；单个路径最长 2,000 字符。
- 支持 `.png` / `.jpg` / `.jpeg` / `.webp` / `.gif`；图片媒体类型由扩展名初步判断，最终由 DSH 附件服务校验并规范化。
- `enabled: false` 时保留路径配置但不读取、不发送图片；`enabled: true` 但路径为空时本次运行不发送图片（界面给出提示）。
- 不新增工作流文件变量、上传控件或运行入参；图片路径属于工作流配置，因此会被保存/加载和撤销/重做。

## 2. 界面

LLM Inspector 提示消息与上下文区下方新增「视觉（图片输入）」区：

- **启用图片输入（视觉）** 复选框；
- **本地图片路径（每行一个）** 多行输入框，最多 8 条；重复/空行自动忽略；
- 启用时显示 **图片细节** 下拉（高/低）；该值保留用于 Dify DSL，当前 DSH 附件服务负责请求图片尺寸；
- 提示说明：运行时读取本地图片作为 DSH 图片内容发送；文本模型会由 DSH 自动降级为占位文本；
- 启用但无路径时显示告警。

## 3. 运行时

- `src/host/nodes.ts` 的 `resolveVisionImages()` 读取每个本地路径，按扩展名确定 `image/png`、`image/jpeg`、`image/webp` 或 `image/gif`，调用 `ctx.get('attachments').saveImage({ data, mediaType, name })` 得到 DSH 附件引用。
- `src/host/llm.ts` 的 `attachImagesToMessages()` 将图片块 `{type:'image', attachment}` 追加到**最后一条 user 消息**的文本内容之后；若提示词中没有 user 消息，则追加一条只含图片的 user 消息。
- 仍通过 `ctx.llm.stream()` 发送；图片能力由 DSH 的模型能力与适配器处理：从文本模型路由收到稳定的图片占位文本，图片模型路由收到请求图片版本。
- 错误在调用模型前发生：
  - DSH 附件服务不存在/不支持 `saveImage` → 503 `LLM_VISION_UNAVAILABLE`；
  - 图片文件不可读 → 400 `LLM_VISION_FILE_NOT_FOUND`；
  - 文件扩展名不是支持的图片类型 → 400 `LLM_VISION_UNSUPPORTED_TYPE`；
  - 附件服务拒绝图片（格式/尺寸/数量限制等）→ 400 `LLM_VISION_ATTACHMENT_FAILED`。
- 视觉与上下文、Jinja2、结构化输出、重试/回退可同时使用；图片附加在最终渲染后的最后一条 user 消息上。
- 只附加到 user 消息，system/assistant 消息保持纯文本。

## 4. Dify DSL 映射

- **导入**：`vision.enabled: true` 时保留启用状态与 `configs.detail`（`low`/`high`），但 Dify 的文件变量选择器不迁移（没有对应本地路径），导入 warning 提示在本插件 LLM 节点填写本地图片路径。`vision.enabled` 非 true 时忽略。
- **导出**：内部启用视觉时导出 `vision: { enabled:true, configs:{ variable_selector:['sys','files'], detail } }` 并 warning 说明 DSH 本地图片路径无法导出为 Dify 文件变量，需在 Dify 侧重选；未启用时导出 `{enabled:false}`。
- 本地图片路径本身不会写入 Dify DSL；`detail` 双向保留。

## 5. 验证

### 5.1 自动化

- 新增 `tests/vision-smoke.mjs`（第 21 个 Host smoke，`package.json` 的 `check` 已加入）：
  - 多张本地图片经 fake `ctx.attachments.saveImage` 转成附件引用，按顺序附加到最后一条 user 消息文本之后；
  - system/assistant/较早的 user 消息保持纯文本；
  - 无 user 消息时追加只含图片的 user 消息；
  - 旧 `systemPrompt`/`prompt` 路径支持图片；
  - 视觉禁用时不读取文件、不依赖附件服务；
  - 附件服务缺失、文件缺失、扩展名不支持分别返回清晰错误且不调用模型；
  - 保存/加载保留 `imagePaths` 与 `detail`。
- `tests/dify-dsl-smoke.mjs` 增加 `vision` 导入/导出、warning 与 `detail` 往返断言。
- 最终回归：**21 个 Host/端到端 smoke + client smoke + `tsc --noEmit` + esbuild 构建全部通过**。

### 5.2 真实 DSH（0.4.0-rc.1 Desktop）

- 生成 900×360 测试图片，白底黑字 **`VISION-42`** 和蓝色圆形；备份数据后在默认工作流 LLM 节点启用视觉，填入 `F:\分区1\vision-test.png`，用户消息改为「请只输出图片中的大写字母和数字，不要解释。」。
- 使用默认模型 `qwen-token-plan-cn/deepseek-v4.1-flash` 真实运行成功：**852 ms**（LLM 849 ms），输出 `VISION-42`；实际证明图片被发送并被模型识别，而不是文本占位。
- 截图：[screenshot-vision.jpg](./screenshot-vision.jpg)（视觉配置）、[screenshot-vision-run.jpg](./screenshot-vision-run.jpg)（真实输出 `VISION-42`）。
- 未保存修改；恢复备份并重新加载 UI：`default.json` SHA-256 `ECBC91B0…` 一致、`runs=1`、`activeId=default`；临时测试图片已删除。

## 6. 限制与差异

- 没有实现 Dify 的启动文件变量、运行前文件上传、文件选择器或 `variable_selector`；当前使用保存于节点配置的本地图片路径。
- 只支持图片，不支持 Dify 的通用文件变量/文档内容块；`FileBlock` 与 file variable 未接入。
- 图片路径是静态配置，不能由上游节点输出或运行输入动态选择；一个 LLM 节点最多 8 张。
- `detail` 仅用于 DSL 兼容，不改变 DSH 的图片请求尺寸；DSH 附件服务/模型适配器决定实际请求版本。
- 路径是 DSH 主机可读的本地路径；不提供远程 URL 下载或文件上传安全沙箱的额外限制（由 DSH 附件服务做图片校验）。
- 对文本模型，DSH 会发送图片占位文本；用户需自行选择支持图片的模型。DSH 模型目录中的 `inputModalities` 未在插件 UI 展示。

## 7. 下一步

- Dify 文件变量/启动时上传与通用文件内容块（需要新的运行入参和文件选择 UI）。
- 相关的工作流级节点：Question Classifier、Parameter Extractor、Tool、Iteration/Loop、Document Extractor、List Operator 等。
