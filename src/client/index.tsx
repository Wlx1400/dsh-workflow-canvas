import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { parse as parseYaml } from 'yaml'
import {
  Background,
  Controls,
  Handle,
  Position,
  ReactFlow,
  ReactFlowProvider,
  addEdge,
  useEdgesState,
  useNodesState,
  useReactFlow,
  useUpdateNodeInternals,
  type Connection,
  type Edge,
  type Node,
  type NodeProps,
} from '@xyflow/react'
import flowCss from '@xyflow/react/dist/style.css'

import studioCss from './studio.css'
import {
  COMPARISON_OPERATORS,
  ERROR_HANDLING_NODE_KINDS,
  HTTP_METHODS,
  LLM_PROMPT_ROLES,
  STUDIO_AGGREGATOR_MAX_GROUPS,
  STUDIO_AGGREGATOR_MAX_VARIABLES,
  STUDIO_AGGREGATOR_VALUE_TYPES,
  STUDIO_DEFAULT_VALUE_TYPES,
  STUDIO_ITERATION_BODY_KINDS,
  STUDIO_ITERATION_ERROR_MODES,
  STUDIO_ITERATION_MAX_PARALLEL,
  STUDIO_HUMAN_INPUT_ACTION_STYLES,
  STUDIO_HUMAN_INPUT_DEFAULT_TIMEOUT,
  STUDIO_HUMAN_INPUT_FIELD_TYPES,
  STUDIO_HUMAN_INPUT_MAX_ACTIONS,
  STUDIO_HUMAN_INPUT_MAX_FIELDS,
  STUDIO_HUMAN_INPUT_MAX_TIMEOUT,
  STUDIO_LOOP_BODY_KINDS,
  STUDIO_LOOP_MAX_COUNT,
  STUDIO_LOOP_VARIABLE_TYPES,
  STUDIO_LIST_FILE_ENUM_KEYS,
  STUDIO_LIST_FILE_KEYS,
  STUDIO_LIST_FILE_STRING_KEYS,
  STUDIO_LIST_ITEM_TYPES,
  STUDIO_LIST_NUMBER_OPERATORS,
  STUDIO_LIST_STRING_OPERATORS,
  STUDIO_NODE_KINDS,
  STUDIO_OUTPUT_VALUE_TYPES,
  STUDIO_PARAMETER_EXTRACTOR_MAX_PARAMETERS,
  STUDIO_PARAMETER_EXTRACTOR_TYPES,
  STUDIO_QUESTION_CLASSIFIER_MAX_CLASSES,
  STUDIO_RETRY_DEFAULTS,
  defaultWorkflow,
  defaultErrorOutputs,
  effectiveLlmPromptMessages,
  isRootNodeKind,
  structuredOutputPropertyNames,
  type ComparisonOperator,
  type IfElseCondition,
  type LlmPromptMessage,
  type LlmPromptRole,
  type StudioDefaultValue,
  type StudioDefaultValueType,
  type StudioAggregatorGroup,
  type StudioAggregatorValueType,
  type StudioEnvironmentVariable,
  type StudioErrorStrategy,
  type StudioHumanInputAction,
  type StudioHumanInputField,
  type StudioHumanInputFieldType,
  type StudioHumanInputPrompt,
  type StudioIterationErrorMode,
  type StudioLoopVariable,
  type StudioListFilterCondition,
  type StudioListItemType,
  type StudioListOperator,
  type StudioModelVariableParams,
  type StudioModelVariableValue,
  type StudioNodeData,
  type StudioNodeKind,
  type StudioOutputVariable,
  type StudioParameterExtractorParameter,
  type StudioQuestionClassifierClass,
  type StudioRetryConfig,
  type StudioRunResult,
  type StudioWorkflow,
  type VariableAssignment,
} from '../shared/workflow'
import {
  STUDIO_SCHEDULE_FREQUENCIES,
  STUDIO_SCHEDULE_WEEKDAYS,
  defaultScheduleSpec,
  effectiveScheduleCron,
  nextCronOccurrences,
  type StudioScheduleMonthlyDay,
  type StudioScheduleSpec,
  type StudioScheduleWeekday,
} from '../shared/schedule'
import {
  integrationOutputFieldNames,
  integrationSamplePayload,
  parseIntegrationOutputSchema,
} from '../shared/integration'
import {
  STUDIO_WEBHOOK_CONTENT_TYPES,
  STUDIO_WEBHOOK_METHODS,
  STUDIO_WEBHOOK_QUERY_TYPES,
  STUDIO_WEBHOOK_STATUS_MAX,
  STUDIO_WEBHOOK_STATUS_MIN,
  STUDIO_WEBHOOK_MAX_BODY_PARAMS,
  STUDIO_WEBHOOK_MAX_HEADERS,
  STUDIO_WEBHOOK_MAX_PARAMS,
  webhookBodyTypesForContentType,
  webhookOutputFieldNames,
  webhookSampleRequest,
  type StudioWebhookBodyParam,
  type StudioWebhookBodyType,
  type StudioWebhookContentType,
  type StudioWebhookHeader,
  type StudioWebhookMethod,
  type StudioWebhookQueryParam,
  type StudioWebhookQueryType,
} from '../shared/webhook'
import type { StudioRunEvent } from '../shared/run-events'
import type { RunHistoryPayload, StudioRunRecord } from '../shared/run-history'
import type { MonitorStats } from '../shared/monitor'
import type { KnowledgeBaseDetail, KnowledgeBaseSummary, KnowledgeQueryResult } from '../shared/knowledge'

const NS = 'workflowCanvas'
const PANEL_ID = 'workflow-canvas'
const MIME_NODE = 'application/workflow-canvas-node'
const DEFAULT_STRUCTURED_OUTPUT_SCHEMA = JSON.stringify({
  type: 'object',
  properties: {
    result: { type: 'string', description: 'Model result' },
  },
  required: ['result'],
  additionalProperties: false,
}, null, 2)
const ERROR_HANDLING_KINDS = ERROR_HANDLING_NODE_KINDS as readonly string[]
const STRUCTURED_DEFAULT_VALUE_TYPES = STUDIO_DEFAULT_VALUE_TYPES.filter((type) => type !== 'array[file]')

function clampIntegerInput(raw: string, min: number, max: number, fallback: number): number {
  const value = Number(raw)
  if (raw.trim() === '' || !Number.isFinite(value)) return fallback
  return Math.min(max, Math.max(min, Math.round(value)))
}

function clampNumberInput(raw: string, min: number, max: number, fallback: number): number {
  const value = Number(raw)
  if (raw.trim() === '' || !Number.isFinite(value)) return fallback
  return Math.min(max, Math.max(min, value))
}

const ENV_VARIABLE_NAME = /^[A-Za-z_][A-Za-z0-9_]*$/

/** Keep environment variable names valid and unique while typing. */
function sanitizeModelVariableName(raw: string, taken: Set<string>, fallback = 'MODEL_VAR'): string {
  let base = raw.replace(/[^A-Za-z0-9_]/g, '_').trim().slice(0, 80)
  if (base === '') base = fallback
  if (/^[0-9]/.test(base)) base = `_${base}`.slice(0, 80)
  if (base === '' || !ENV_VARIABLE_NAME.test(base)) base = fallback
  let candidate = base
  let suffix = 2
  while (taken.has(candidate)) {
    candidate = `${base}_${suffix}`
    suffix += 1
  }
  return candidate
}

/** Local-draft enum editor: commit comma/newline separated options on blur. */
function ParameterOptionsInput({
  value,
  onChange,
  ariaLabel,
  placeholder,
}: {
  value: string[]
  onChange: (next: string[]) => void
  ariaLabel: string
  placeholder?: string
}) {
  const joined = value.join('\n')
  const [draft, setDraft] = useState(joined)
  const committed = useRef(joined)
  useEffect(() => {
    if (joined === committed.current) return
    committed.current = joined
    setDraft(joined)
  }, [joined])
  const commit = () => {
    const parsed = Array.from(new Set(
      draft.split(/[\n,，]/).map((item) => item.trim()).filter((item) => item !== ''),
    )).slice(0, 50)
    const normalized = parsed.join('\n')
    setDraft(normalized)
    if (normalized !== committed.current) {
      committed.current = normalized
      onChange(parsed)
    }
  }
  return (
    <textarea
      value={draft}
      onChange={(event) => setDraft(event.target.value)}
      onBlur={commit}
      rows={2}
      aria-label={ariaLabel}
      placeholder={placeholder}
      spellCheck={false}
    />
  )
}

function listOperatorOptions(itemType: StudioListItemType, key = ''): readonly StudioListOperator[] {
  if (itemType === 'string') return STUDIO_LIST_STRING_OPERATORS
  if (itemType === 'number') return STUDIO_LIST_NUMBER_OPERATORS
  if (itemType === 'boolean') return ['is', 'is not']
  if ((STUDIO_LIST_FILE_ENUM_KEYS as readonly string[]).includes(key)) return ['in', 'not in']
  if (key === 'size') return STUDIO_LIST_NUMBER_OPERATORS
  if ((STUDIO_LIST_FILE_STRING_KEYS as readonly string[]).includes(key) || key === '') {
    return STUDIO_LIST_STRING_OPERATORS
  }
  return STUDIO_LIST_STRING_OPERATORS
}

function defaultListCondition(itemType: StudioListItemType): StudioListFilterCondition {
  const key = itemType === 'file' ? 'name' : ''
  return {
    key,
    operator: listOperatorOptions(itemType, key)[0] as StudioListOperator,
    value: itemType === 'boolean' ? 'false' : '',
  }
}

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

const CONTEXT_TOKEN_RE = /\{\{\s*#\s*context\s*#\s*\}\}/

/** Rename a Jinja2 variable only inside template tags, not in literal prose. */
function renameJinja2TemplateVariable(template: string, oldName: string, newName: string): string {
  const tagPattern = /(\{\{[\s\S]*?\}\}|\{%[\s\S]*?%\}|\{#[\s\S]*?#\})/g
  const namePattern = new RegExp(`\\b${escapeRegExp(oldName)}\\b`, 'g')
  return template.replace(tagPattern, (segment) => segment.replace(namePattern, newName))
}

type RunMark = 'running' | 'done' | 'error' | 'waiting'
const RunMarksContext = createContext<Record<string, RunMark>>({})

const zh = {
  panel: 'DSH Workflow Canvas',
  brand: 'DSH Workflow Canvas',
  brandSub: 'Workflow',
  'toolbar.save': '保存',
  'toolbar.run': '运行',
  'toolbar.stop': '停止',
  'toolbar.monitor': '监控',
  'toolbar.knowledge': '知识库',
  'toolbar.modelVars': '模型变量',
  'toolbar.modelVarsTitle': '工作流环境变量（LLM 类型）',
  'toolbar.reload': '重新加载',
  'toolbar.untitled': '新工作流',
  'toolbar.dirty': '未保存',
  'toolbar.saved': '已保存',
  'toolbar.default': '默认模板',
  'toolbar.apps': '工作流',
  'toolbar.new': '新建',
  'toolbar.duplicate': '复制',
  'toolbar.duplicateConfirm': '有未保存的修改，将复制已保存版本，确定继续？',
  'toolbar.delete': '删除',
  'toolbar.undo': '撤销',
  'toolbar.redo': '重做',
  'toolbar.deleteConfirm': '确定删除当前工作流？此操作不可撤销。',
  'toolbar.switchConfirm': '有未保存的修改，确定切换工作流？',
  'toolbar.import': '导入 DSL',
  'toolbar.export': '导出 DSL',
  'toolbar.importConfirm': '导入 Dify DSL 会替换当前画布内容，确定继续？未保存的修改将丢失。',
  'toolbar.imported': '已导入 Dify DSL（尚未保存）',
  'toolbar.exported': '已导出 Dify DSL',
  'toolbar.loading': '加载中…',
  'palette.title': '节点',
  'palette.start': '开始',
  'palette.llm': 'LLM',
  'palette.agent': 'Agent',
  'palette.tool': '工具',
  'palette.iteration': '迭代',
  'palette.loop': '循环',
  'palette.loopEnd': '跳出循环',
  'palette.humanInput': '人工介入',
  'palette.questionClassifier': '问题分类器',
  'palette.parameterExtractor': '参数提取器',
  'palette.aggregator': '变量聚合器',
  'palette.documentExtractor': '文档提取器',
  'palette.listOperator': '列表操作符',
  'palette.end': '输出',
  'palette.answer': '回答',
  'palette.startDesc': '工作流入口与用户输入',
  'palette.llmDesc': '调用 DSH 模型',
  'palette.questionClassifierDesc': '用 LLM 将输入分到预设类别',
  'palette.parameterExtractorDesc': '从输入中提取结构化参数',
  'palette.aggregatorDesc': '按顺序选择第一个可用变量，合并分支结果',
  'palette.documentExtractorDesc': '从本地文本/PDF/Office 文档提取文本',
  'palette.listOperatorDesc': '过滤、提取、排序或截取数组',
  'palette.endDesc': '将工作流结果返回给调用者',
  'palette.answerDesc': '终端输出回答文本（Chatflow 风格）',
  'palette.hint': '点击或拖拽节点到画布，拖拽圆点连线。选中节点后在右侧编辑。',
  'palette.clickHint': '点击添加或拖拽到画布',
  'inspector.title': '节点属性',
  'inspector.empty': '选择画布上的节点以编辑属性。也可以用 Backspace / Delete 删除选中的节点或连线。',
  'inspector.titleField': '节点名称',
  'inspector.input': '用户输入',
  'inspector.systemPrompt': 'System Prompt（可选）',
  'inspector.prompt': 'Prompt 模板',
  'inspector.promptHint': '使用 {{input}} 引用上游输出的文本。',
  'inspector.promptMessages': '提示消息',
  'inspector.promptMessagesHint': '每条消息都支持 {{input}}、{{#nodes.<id>.<field>#}}、{{#vars.<name>#}}；系统消息通常放在最前面。',
  'inspector.jinja2': 'Jinja2',
  'inspector.jinja2ToggleTitle': '切换此消息的模板模式（普通文本 / Jinja2）',
  'inspector.jinja2ModeHint': 'Jinja2 模板（Nunjucks 方言）使用映射的输入变量；开启后本消息改用 Jinja2 渲染。',
  'inspector.jinja2Placeholder': '例如：{% for item in items %}{{ loop.index }}. {{ item }}{% endfor %}',
  'inspector.jinja2Vars': 'Jinja2 输入变量',
  'inspector.jinja2VarsHint': '把工作流中的值映射为 Jinja2 变量，模板用 {{ name }} 引用。值需是单个引用（如 {{input}} 或 {{#nodes.<id>.<field>#}}）；JSON 数组/对象会自动解析。模板只能看到这些映射变量（不直接提供 input/nodes/vars）；重命名变量会同步替换模板中的变量名。',
  'inspector.jinja2VarName': '变量名',
  'inspector.jinja2VarValue': '引用',
  'inspector.jinja2VarNamePlaceholder': '例如 items',
  'inspector.jinja2VarValuePlaceholder': '例如 {{input}}',
  'inspector.jinja2AddVar': '+ 添加输入变量',
  'inspector.jinja2RemoveVar': '删除',
  'inspector.jinja2NoVars': '尚未映射输入变量；模板只能使用常量。',
  'inspector.context': '上下文',
  'inspector.contextEnabled': '启用上下文变量',
  'inspector.contextVariable': '上下文变量',
  'inspector.contextPlaceholder': '例如 {{#nodes.knowledge_1.result#}}',
  'inspector.contextHint': '选择一个上游变量作为上下文（如知识检索的 result/text）；普通提示消息中的 {{#context#}} 会被替换为该值。Jinja2 消息不会自动替换，请在输入变量中显式映射。',
  'inspector.contextInsert': '在最后一条普通用户消息中插入 {{#context#}}',
  'inspector.contextNotUsed': '已启用上下文，但普通提示消息中没有 {{#context#}}；上下文不会进入提示词，引用来源仍会输出。',
  'inspector.contextPlaceholderDisabled': '提示词包含 {{#context#}}，但上下文未启用；渲染时会替换为空文本。',
  'inspector.contextMissingVariable': '已启用上下文，但未填写变量；将按空上下文渲染。',
  'inspector.contextCitationsHint': '若上下文引用知识检索节点，其 sources 会写入 LLM 的 citations 字段，并在运行结果中显示引用来源。',
  'inspector.vision': '视觉（图片输入）',
  'inspector.visionEnabled': '启用图片输入（视觉）',
  'inspector.visionPaths': '本地图片路径（每行一个）',
  'inspector.visionPlaceholder': '例如 C:\\images\\chart.png',
  'inspector.visionHint': '运行时读取本地图片并作为 DSH 图片内容发送；支持 PNG/JPEG/WebP/GIF，最多 8 张。Dify 文件变量不迁移，这里使用本地路径；文本模型会由 DSH 自动降级为占位文本。',
  'inspector.visionEmpty': '已启用图片输入，但未填写图片路径；本次运行不会发送图片。',
  'inspector.visionDetail': '图片细节',
  'inspector.visionDetailHigh': '高',
  'inspector.visionDetailLow': '低',
  'inspector.visionDetailHint': 'Dify 兼容字段；当前 DSH 由附件服务自动处理请求尺寸，不改变运行时行为。',
  'inspector.messageRole': '消息角色',
  'inspector.roleSystem': '系统',
  'inspector.roleUser': '用户',
  'inspector.roleAssistant': '助手',
  'inspector.addMessage': '+ 添加消息',
  'inspector.addSystem': '+ 系统',
  'inspector.addUser': '+ 用户',
  'inspector.addAssistant': '+ 助手',
  'inspector.moveMessageUp': '上移',
  'inspector.moveMessageDown': '下移',
  'inspector.removeMessage': '删除',
  'inspector.model': '模型',
  'inspector.modelDefault': 'DSH 默认模型',
  'inspector.modelNone': '未检测到可用模型',
  'inspector.endHint': '「输出」节点将配置的变量写入结果 outputs；未配置变量时透传上游文本。',
  'inspector.outputs': '输出变量',
  'inspector.outputsHint': '配置后运行结果的 outputs 会包含这些键；变量名必须在整个工作流内唯一。留空时保持旧版行为，直接透传上游文本。',
  'inspector.outputVariableName': '变量名',
  'inspector.outputVariableValue': '数据来源',
  'inspector.outputVariableType': '类型',
  'inspector.outputAddVariable': '+ 添加输出变量',
  'inspector.outputRemoveVariable': '删除',
  'inspector.outputMoveUp': '上移',
  'inspector.outputMoveDown': '下移',
  'inspector.outputEmpty': '尚未配置输出变量；运行时透传上游文本。',
  'inspector.classifierHint': '运行时调用模型，从下列分类中选择一个并只走该分类的出线。下游输入为 class_name；可用变量：class_name、class_label、class_id、usage。每个分类都要连接一条出线，未连接时命中会报错。',
  'inspector.classifierQuery': '输入变量',
  'inspector.classifierQueryHint': '支持 {{input}}、{{#nodes.<id>.<field>#}}、{{#vars.<name>#}}；默认 {{input}}。',
  'inspector.classifierInstruction': '分类指令（可选）',
  'inspector.classifierInstructionHint': '补充判断规则，可引用变量；会随分类列表一起交给模型。',
  'inspector.classifierClasses': '分类',
  'inspector.classifierClassesHint': '类别描述用于提示模型并作为 class_name 输出；分支标签用于界面和 class_label 输出。每个分类的 id 是一条出线，删除分类会同时删除其连线。',
  'inspector.classifierClassLabel': '分支标签',
  'inspector.classifierClassLabelPlaceholder': '例如：数学',
  'inspector.classifierClassName': '类别描述',
  'inspector.classifierClassNamePlaceholder': '描述该分类适用的输入，例如：数学计算或逻辑问题',
  'inspector.classifierAddClass': '+ 添加分类',
  'inspector.classifierRemoveClass': '删除',
  'inspector.classifierMoveUp': '上移',
  'inspector.classifierMoveDown': '下移',
  'inspector.classifierDefaultLabel': '分类',
  'inspector.classifierModelHint': '留空使用 DSH 默认模型；可设置模型、温度、最大 Token 与推理强度。',
  'inspector.extractorHint': '调用模型从输入中提取参数。每个参数作为输出字段；下游输入为全部参数的 JSON。可用变量：各参数名、__is_success、__reason、__usage；成功时 __is_success 为 1。',
  'inspector.extractorQuery': '输入变量',
  'inspector.extractorQueryHint': '支持 {{input}}、{{#nodes.<id>.<field>#}}、{{#vars.<name>#}}；默认 {{input}}。',
  'inspector.extractorInstruction': '指令（可选）',
  'inspector.extractorInstructionHint': '补充提取规则，可引用变量。',
  'inspector.extractorParameters': '提取参数',
  'inspector.extractorParametersHint': '名称需以字母/下划线开头，最长 30 字符；描述会随 Schema 发给模型；必填用于模型提示与结果校验。',
  'inspector.extractorAddParameter': '+ 添加提取参数',
  'inspector.extractorRemoveParameter': '删除',
  'inspector.extractorMoveUp': '上移',
  'inspector.extractorMoveDown': '下移',
  'inspector.extractorParameterName': '名称',
  'inspector.extractorParameterType': '类型',
  'inspector.extractorParameterDescription': '描述',
  'inspector.extractorParameterRequired': '必填',
  'inspector.extractorParameterOptions': '枚举选项（逗号分隔，可选）',
  'inspector.extractorParameterOptionsHint': '仅字符串类型使用；填写后作为模型枚举约束与结果校验，导出为 select 类型。',
  'inspector.extractorParameterDescriptionPlaceholder': '描述要提取的参数，例如：用户姓名',
  'inspector.extractorParameterDefaultDescription': '请描述要提取的参数',
  'inspector.extractorEmpty': '尚未配置提取参数；至少添加一个后才能保存和运行。',
  'inspector.extractorModelHint': '留空使用 DSH 默认模型；可设置模型、温度、最大 Token 与推理强度。',
  'inspector.aggregatorHint': '按变量列表顺序选择第一个已执行的变量，未执行分支的变量会被跳过。未分组时输出 output；开启聚合分组后输出 <分组名>.output，主输出取第一个命中分组的值。若没有任何候选变量可用，节点成功但输出为空（不写入 output 字段）。',
  'inspector.aggregatorOutputType': '输出类型（提示）',
  'inspector.aggregatorOutputTypeHint': '用于 DSL 与编辑器提示；运行时保留所选变量的值。',
  'inspector.aggregatorVariables': '变量（按优先级排序）',
  'inspector.aggregatorVariablesHint': '每项必须是单个引用；按顺序选择第一个可解析的引用。可用变量会在下方列出。',
  'inspector.aggregatorVariablePlaceholder': '例如：{{#nodes.tpl_a.text#}}',
  'inspector.aggregatorAddVariable': '+ 添加变量',
  'inspector.aggregatorRemoveVariable': '删除',
  'inspector.aggregatorMoveUp': '上移',
  'inspector.aggregatorMoveDown': '下移',
  'inspector.aggregatorEmpty': '尚未添加变量；至少添加一个后才能保存和运行。',
  'inspector.aggregatorGroupEnabled': '启用聚合分组',
  'inspector.aggregatorGroupEnabledHint': '开启后可同时聚合多组变量；每组单独选择第一个可用输入。下游引用 {{#nodes.<id>.<分组名>.output#}}。',
  'inspector.aggregatorGroups': '分组',
  'inspector.aggregatorAddGroup': '+ 添加分组',
  'inspector.aggregatorGroupName': '分组名',
  'inspector.aggregatorGroupRemove': '删除分组',
  'inspector.aggregatorGroupHint': '分组名需以字母/下划线开头，最长 30 字符且唯一；修改分组名不会自动更新下游引用。',
  'inspector.documentHint': '读取本地文件并提取文本。输入可解析为单个路径或 JSON 字符串数组；PDF/DOCX/XLSX/PPTX 由 DSH 本地 Python 辅助提取，文本类格式在 Node 内处理。单文件上限 20 MB；输入为空时节点成功返回空文本。',
  'inspector.documentSource': '输入变量（本地路径或 JSON 数组）',
  'inspector.documentSourceHint': '支持模板，如 {{input}} 或 {{#nodes.start.input#}}。结果可为单个本地路径，或 JSON 字符串数组（例如 ["C:/docs/a.pdf","C:/docs/b.docx"]）；相对路径按 Host 进程工作目录解析。',
  'inspector.documentFormatsHint': '支持 txt/md/html/xml/log/ini/toml/代码文本，以及 json、yaml/yml、csv/tsv；另有 pdf（pypdf）、docx（python-docx）、xlsx（openpyxl）、pptx（python-pptx）。不支持 doc/xls/ppt/图片/音视频。',
  'inspector.listHint': '输入需解析为 JSON 数组文本。按 过滤 → 取第 N 项 → 排序 → 取前 N 项 的顺序处理；空数组会跳过全部操作。元素类型决定严格校验与可用运算符。',
  'inspector.listSource': '输入变量（JSON 数组）',
  'inspector.listSourceHint': '支持模板，如 {{input}} 或 {{#nodes.<id>.result#}}；解析结果必须是 JSON 数组文本。',
  'inspector.listItemType': '元素类型',
  'inspector.listItemTypeHint': '运行时按该类型严格校验数组元素，不匹配返回 LIST_SOURCE_TYPE_MISMATCH。',
  'inspector.listFilter': '过滤条件',
  'inspector.listFilterEnabled': '启用过滤',
  'inspector.listFilterAdd': '+ 添加条件',
  'inspector.listFilterRemove': '删除',
  'inspector.listFilterKey': '文件字段',
  'inspector.listFilterOperator': '运算符',
  'inspector.listFilterValue': '比较值',
  'inspector.listFilterEmpty': '启用过滤但未配置条件时，结果为空数组（与参考实现一致）。',
  'inspector.listConditionValuePlaceholder': '比较值（支持变量）',
  'inspector.listFileListPlaceholder': '列表值，如 ["image"] 或 image,document',
  'inspector.listExtract': '取第 N 项',
  'inspector.listExtractEnabled': '启用取第 N 项',
  'inspector.listExtractSerial': '序号（1 起，支持模板）',
  'inspector.listExtractHint': '在过滤之后、排序/截取之前取单项；越界或非法序号返回 LIST_INVALID_INDEX。',
  'inspector.listOrder': '排序',
  'inspector.listOrderEnabled': '启用排序',
  'inspector.listOrderDirection': '方向',
  'inspector.listOrderAsc': '升序',
  'inspector.listOrderDesc': '降序',
  'inspector.listOrderKey': '文件字段',
  'inspector.listOrderHint': '字符串按 Unicode 码点，数字/布尔按值；文件数组按选定字段。',
  'inspector.listLimit': '取前 N 项',
  'inspector.listLimitEnabled': '启用取前 N 项',
  'inspector.listLimitSize': '数量',
  'inspector.listLimitHint': '0 返回空数组；负值不限制。',
  'inspector.listOutputHint': '输出：result（JSON 数组文本，等于主输出）、first_record、last_record、count。空数组的 first_record/last_record 为空字符串。',
  'inspector.answer': '回答内容',
  'inspector.answerHint': '支持变量（如 {{input}}、{{#nodes.<id>.text#}}）；「回答」是终端节点，没有出线；可同时存在多个回答分支。',
  'inspector.delete': '删除节点',
  'inspector.runTo': '运行到此节点',
  'inspector.runToHint': '从「开始」沿当前有效路径执行到本节点；不执行后续节点，也不写入运行历史。',
  'inspector.runSingle': '仅运行节点',
  'inspector.runSingleHint': '只执行当前节点，不执行上游/下游；手动提供输入，不写入运行历史。',
  'run.title': '运行结果',
  'run.hint': '点击「运行」执行工作流。',
  'run.empty': '（模型返回为空）',
  'run.clear': '清空',
  'run.history': '历史',
  'run.historyTitle': '运行历史',
  'run.historyView': '历史记录',
  'run.historySuccess': '成功',
  'run.historyFailed': '失败',
  'run.historyEmpty': '暂无运行历史',
  'run.historyStream': '流式',
  'run.historySchedule': '定时',
  'run.historyWebhook': 'Webhook',
  'run.historyIntegration': '集成',
  'run.clearHistory': '清空历史',
  'run.clearHistoryConfirm': '确定清空当前工作流的全部运行历史？此操作不可撤销。',
  'run.backToResult': '返回运行结果',
  'run.previewOutput': '运行到此节点',
  'run.previewHint': '仅执行到该节点（未执行后续节点，不记录运行历史）',
  'run.singleOutput': '仅运行节点',
  'run.singleHint': '仅执行当前节点（未执行上游/下游，不记录运行历史）',
  'single.title': '仅运行节点',
  'single.desc': '只执行当前节点；不会运行上游或下游节点。',
  'single.input': '输入（作为该节点的 input）',
  'single.note': '上游节点输出与变量上下文为空；引用上游节点或变量的模板可能报错。',
  'single.run': '运行',
  'single.cancel': '取消',
  'run.stop': '停止运行',
  'run.cancelled': '运行已取消',
  'run.awaitingHuman': '等待人工输入',
  'run.humanTitle': '待处理人工输入',
  'run.humanHint': '请填写表单并选择动作继续；恢复使用暂停时的工作流快照。',
  'run.humanExpires': '有效至',
  'run.humanCancel': '放弃等待',
  'run.humanCancelled': '已放弃等待，本次运行未写入历史',
  'run.humanNoActions': '该节点没有配置动作按钮，无法提交。',
  'run.humanNoFields': '该表单无需填写字段，请选择动作。',
  'run.humanSelectPlaceholder': '请选择…',
  'run.humanFilePlaceholder': '本地文件路径，如 C:\\docs\\a.pdf',
  'run.humanFileListPlaceholder': 'JSON 路径数组，如 ["C:\\\\docs\\\\a.pdf"]',
  'run.humanFieldInvalid': '请检查表单字段后再提交',
  'run.humanPending': '待处理人工输入',
  'run.nodeWaiting': '等待输入',
  'run.humanSnapshot': '暂停快照',
  'run.integrationFired': '集成事件已触发',
  'run.webhookFired': 'Webhook 请求已处理',
  'monitor.title': '运行监控',
  'monitor.subtitle': '基于保留的运行历史',
  'monitor.retention': '每工作流保留最近 20 次运行',
  'monitor.refresh': '刷新',
  'monitor.close': '关闭',
  'monitor.loading': '正在加载监控数据…',
  'monitor.error': '监控数据加载失败',
  'monitor.empty': '暂无运行数据',
  'monitor.totalRuns': '总运行次数',
  'monitor.successRate': '成功率',
  'monitor.avgDuration': '平均耗时',
  'monitor.totalTokens': 'Token 总量',
  'monitor.success': '成功',
  'monitor.failed': '失败',
  'monitor.cancelled': '已取消',
  'monitor.appsWithRuns': '有运行的工作流',
  'monitor.totalDuration': '总耗时',
  'monitor.inputTokens': '输入',
  'monitor.outputTokens': '输出',
  'monitor.byWorkflow': '按工作流',
  'monitor.recentRuns': '最近运行',
  'monitor.appColumn': '工作流',
  'monitor.runs': '运行',
  'monitor.rate': '成功率',
  'monitor.avg': '平均耗时',
  'monitor.tokens': 'Token',
  'monitor.lastRun': '最近运行',
  'kb.title': '知识库',
  'kb.subtitle': '本地文档 · 分块 · BM25 词法检索（v1）',
  'kb.refresh': '刷新',
  'kb.close': '关闭',
  'kb.name': '名称',
  'kb.description': '描述（可选）',
  'kb.create': '新建知识库',
  'kb.empty': '还没有知识库，先创建一个。',
  'kb.selectHint': '选择左侧的知识库查看文档与检索测试。',
  'kb.documents': '文档',
  'kb.addDoc': '添加文档',
  'kb.docTitle': '文档标题（可选）',
  'kb.docText': '文档内容（纯文本）',
  'kb.docTitlePlaceholder': '例如：产品说明',
  'kb.docTextPlaceholder': '粘贴要入库的纯文本内容…',
  'kb.docAdd': '添加文档',
  'kb.docDelete': '删除',
  'kb.docDeleteConfirm': '确定删除该文档？',
  'kb.kbDelete': '删除知识库',
  'kb.kbDeleteConfirm': '确定删除该知识库及其全部文档？此操作不可撤销。',
  'kb.chunks': '块',
  'kb.noDocs': '暂无文档',
  'kb.testTitle': '检索测试',
  'kb.query': '查询',
  'kb.queryPlaceholder': '输入要检索的问题或关键词…',
  'kb.topK': 'Top K',
  'kb.search': '检索',
  'kb.searching': '检索中…',
  'kb.noHits': '没有命中结果',
  'kb.score': '得分',
  'kb.totalChunks': '总块数',
  'kb.loading': '加载中…',
  'kb.nameRequired': '请输入知识库名称',
  'kb.textRequired': '请输入文档内容',
  'kb.queryRequired': '请输入查询内容',
  'kb.pickFile': '读取文本文件',
  'kb.pickFileHint': '支持 .txt / .md / .json / .csv / .log（≤300,000 字符）',
  'kb.fileEmpty': '文件内容为空',
  'kb.fileTooLarge': '文件超过 300,000 字符上限',
  'kb.fileReadFailed': '读取文件失败',
  'run.step': '节点',
  'run.output': '最终输出',
  'run.live': '实时输出',
  'run.liveWaiting': '等待模型输出…',
  'run.reasoning': '推理过程',
  'run.citations': '引用来源',
  'run.classBranch': '分类',
  'run.extractFailed': '提取校验未通过',
  'run.outputs': '输出变量',
  'run.nodeRunning': '执行中…',
  'run.nodeDone': '完成',
  'run.nodeError': '异常',
  'run.retrying': '重试中',
  'run.retries': '重试',
  'run.fallbackDefault': '默认值',
  'run.fallbackFailBranch': '异常分支',
  'run.defaultInput': '请输入要处理的内容',
  'run.confirmReload': '有未保存的修改，确定重新加载？',
  'status.loading': '正在加载工作流…',
  'status.saved': '已保存',
  'status.running': '正在运行…',
  'status.resumingHuman': '正在恢复人工输入…',
  'status.integrationTesting': '正在触发集成事件…',
  'status.webhookTesting': '正在发送 Webhook 请求…',
  'status.runningTo': '正在运行到节点',
  'status.runningSingle': '正在单独运行节点',
  'status.done': '运行完成',
  'status.ranTo': '已运行到节点',
  'status.ranSingle': '已单独运行节点',
  'status.dirty': '有未保存的修改',
  'palette.section.basic': '基础',
  'palette.section.trigger': '触发器',
  'palette.triggerSchedule': '定时触发器',
  'palette.triggerScheduleDesc': '按 Cron 或可视化计划自动运行工作流',
  'palette.triggerIntegration': '集成触发器',
  'palette.triggerIntegrationDesc': '接收本地事件并按输出 Schema 注入工作流',
  'palette.triggerWebhook': 'Webhook 触发器',
  'palette.triggerWebhookDesc': '通过本地 Webhook 入口接收 HTTP 请求',
  'palette.section.model': '模型',
  'palette.section.logic': '逻辑与数据',
  'palette.template': '模板',
  'palette.templateDesc': '拼装文本与变量',
  'palette.ifElse': '条件分支',
  'palette.ifElseDesc': '按条件走 true / false 分支',
  'palette.assigner': '变量赋值',
  'palette.assignerDesc': '写入工作流变量供下游引用',
  'inspector.nodeId': '节点 ID',
  'inspector.template': '模板',
  'inspector.templateHint': '支持 {{input}}、{{#nodes.<id>.text#}}、{{#vars.<name>#}}。',
  'inspector.varHint': '变量写法：{{input}} 为上游输出；{{#nodes.<id>.text#}} 引用节点输出；{{#vars.<name>#}} 引用变量。',
  'inspector.ifElseHint': '条件成立走 true 出口，否则走 false 出口。',
  'inspector.logic': '条件组合',
  'inspector.logicAnd': '全部满足（AND）',
  'inspector.logicOr': '任一满足（OR）',
  'inspector.condition': '条件',
  'inspector.conditionLeft': '左值',
  'inspector.conditionOperator': '比较',
  'inspector.conditionRight': '右值',
  'inspector.addCondition': '+ 添加条件',
  'inspector.remove': '删除',
  'inspector.assignments': '变量赋值',
  'inspector.assignmentName': '变量名',
  'inspector.assignmentValue': '值',
  'inspector.addAssignment': '+ 添加变量',
  'inspector.assignerHint': '按顺序赋值，下游可用 {{#vars.<name>#}} 读取。',
  'operator.equals': '等于',
  'operator.notEquals': '不等于',
  'operator.contains': '包含',
  'operator.notContains': '不包含',
  'operator.startsWith': '开头是',
  'operator.endsWith': '结尾是',
  'operator.isEmpty': '为空',
  'operator.isNotEmpty': '不为空',
  'operator.gt': '大于（数字）',
  'operator.lt': '小于（数字）',
  'operator.gte': '大于等于',
  'operator.lte': '小于等于',
  'run.variables': '变量',
  'run.branchTrue': 'true 分支',
  'run.branchFalse': 'false 分支',
  'run.iterationItem': '迭代',
  'run.loopItem': '循环',
  'palette.section.code': '代码与网络',
  'palette.code': '代码',
  'palette.codeDesc': '运行 Python / JavaScript 片段',
  'palette.http': 'HTTP',
  'palette.httpDesc': '发起受控 HTTP 请求',
  'palette.agentDesc': '运行真实 DSH Agent（带工具循环）',
  'palette.toolDesc': '通过 DSH Agent 工具循环完成工具任务',
  'palette.iterationDesc': '对数组的每个元素执行顺序步骤',
  'palette.loopDesc': '按上限循环执行子步骤，支持循环变量与跳出条件',
  'palette.humanInputDesc': '暂停工作流，等待用户填写表单并选择动作',
  'palette.section.knowledge': '知识库',
  'palette.knowledge': '知识检索',
  'palette.knowledgeDesc': '从本地知识库检索相关文档块',
  'inspector.language': '语言',
  'inspector.code': '代码',
  'inspector.codeHint': '定义 main(inputs) 并返回 JSON 可序列化对象；inputs 含 input（上游文本）、vars（工作流变量）、nodes（已执行节点输出）。',
  'inspector.method': '方法',
  'inspector.url': 'URL',
  'inspector.headers': 'Request Headers',
  'inspector.headerName': 'Header 名',
  'inspector.headerValue': '值',
  'inspector.addHeader': '+ 添加 Header',
  'inspector.body': '请求体',
  'inspector.timeout': '超时（毫秒）',
  'inspector.httpHint': 'URL / Header / Body 支持变量；不跟随重定向；禁止访问本机与内网地址。',
  'inspector.modelDefaultOption': 'DSH 默认模型（跟随设置）',
  'inspector.modelOverrideHint': '留空则使用 DSH 当前默认模型；可选择节点级模型覆盖，并设置温度与推理强度。',
  'inspector.modelVariableMode': '使用工作流环境变量模型（共享）',
  'inspector.modelVariable': '模型变量',
  'inspector.modelVariableMissingOption': '缺少变量',
  'inspector.modelVariableMissingHint': '引用的模型变量不存在，请在「模型变量」面板中创建或重新选择。',
  'inspector.modelVariableBound': '生效模型：',
  'inspector.modelVariableParamsOverride': '参数来自变量',
  'inspector.modelVariableParamsOverrideHint': '该模型变量已配置 completion 参数，节点级温度/最大 Token/推理强度将被忽略。',
  'inspector.modelVariableHint': '模型变量由多个 LLM 节点共享；修改后所有引用节点会一起更新。未配置 completion 参数时，节点的温度/Token/推理强度仍作为回退。',
  'inspector.manageModelVariables': '管理模型变量',
  'inspector.temperature': '温度（可选，0–2）',
  'inspector.reasoningEffort': '推理强度（可选）',
  'inspector.maxTokens': '最大输出 Token（可选）',
  'inspector.separateReasoning': '启用 <think> 推理标签分离',
  'inspector.separateReasoningHint': '开启后，<think>…</think> 内容从 text 移入 reasoning_content；DSH 原生 reasoning 始终单独输出。',
  'inspector.llmParamsHint': 'DSH LLM 服务当前支持 temperature、max_tokens、reasoning_effort；top_p、频率惩罚、存在惩罚、stop 目前不可用。',
  'inspector.structuredOutput': '启用结构化输出',
  'inspector.structuredOutputHint': 'DSH 当前没有原生 response_format：启用后会把 JSON Schema 加入提示词，并对模型输出做 JSON 解析与 Schema 校验；不符合时节点失败。',
  'inspector.schemaFields': '字段',
  'inspector.schemaJson': 'JSON Schema',
  'inspector.schemaAi': 'AI 生成',
  'inspector.schemaAiHint': '用自然语言描述需要输出的字段、类型和必填项，由当前 LLM 节点模型（未指定则使用 DSH 默认模型）生成 JSON Schema；生成结果会替换当前 Schema。',
  'inspector.schemaAiPlaceholder': '例如：提取产品评论的情感（positive/negative/neutral）、置信度 0–1 和简短摘要。',
  'inspector.schemaAiDescription': 'Schema 需求描述',
  'inspector.schemaAiGenerate': '生成 JSON Schema',
  'inspector.schemaAiGenerating': '生成中…',
  'inspector.schemaAiDescriptionRequired': '请先描述想要输出的字段',
  'inspector.schemaAiResultHint': '生成后会自动切换到 JSON Schema 页，可继续修改；也可以切回「字段」页调整顶层字段。',
  'inspector.schemaAddField': '+ 添加字段',
  'inspector.schemaRemoveField': '删除',
  'inspector.schemaFieldName': '字段名',
  'inspector.schemaFieldType': '类型',
  'inspector.schemaFieldDescription': '描述（可选）',
  'inspector.schemaFieldRequired': '必填',
  'inspector.schemaFieldEnumValues': '枚举值（逗号分隔）',
  'inspector.schemaEmpty': '尚未配置 Schema',
  'inspector.schemaInvalidPrefix': 'Schema 不合法：',
  'inspector.schemaMustObject': 'Schema 必须是一个 JSON 对象',
  'inspector.schemaFieldsUnsupported': '当前 Schema 无法用字段编辑器展示（根需为 object 且 properties 为对象），请在 JSON Schema 中编辑。',
  'inspector.structuredOutputResultHint': '运行成功后，校验后的 JSON 作为 text 与 structured_output 字段输出；顶层字段可用 {{#nodes.<id>.structured_output.<field>#}} 引用。',
  'inspector.errorHandling': '异常处理',
  'inspector.errorHandlingHint': '重试耗尽后按策略继续；异常分支需要从节点下方的「异常」出口连接到处理节点。',
  'inspector.retryOnFailure': '失败时重试',
  'inspector.retryMax': '最大重试次数（1–10）',
  'inspector.retryInterval': '重试间隔（毫秒，100–5000）',
  'inspector.retryBackoff': '指数退避',
  'inspector.retryBackoffHint': '开启后每次重试的等待时间按退避乘数递增，并受最大间隔限制；关闭时使用固定间隔。',
  'inspector.retryMultiplier': '退避乘数（1–10）',
  'inspector.retryMaxInterval': '最大退避间隔（毫秒）',
  'inspector.retryHint': '仅网络、模型服务、超时与 5xx 等瞬时失败会自动重试；取消和确定性配置错误不重试。',
  'inspector.errorStrategy': '异常处理策略',
  'inspector.errorStrategyNone': '中断运行（默认）',
  'inspector.errorStrategyDefault': '使用默认值继续',
  'inspector.errorStrategyFailBranch': '走异常分支',
  'inspector.defaultValues': '失败时的默认输出',
  'inspector.defaultValuesHint': '仅策略为「使用默认值继续」时生效；text 作为下一节点的输入，其它字段通过 {{#nodes.<id>.<字段>#}} 引用。',
  'inspector.defaultValueAdd': '+ 添加默认输出',
  'inspector.defaultValueRemove': '删除',
  'inspector.defaultValueKey': '输出字段',
  'inspector.defaultValueType': '类型',
  'inspector.defaultValueValue': '默认值',
  'inspector.defaultValueKeyPlaceholder': '字段名',
  'inspector.failBranchHint': '请把节点下方的「异常」出口连接到处理节点。发生失败时，该节点会输出 error_message（错误信息）和 error_type（错误代码），并沿异常分支继续。',
  'inspector.defaultValueErrorsHint': '失败时还会自动输出 error_message 与 error_type；默认值的类型信息会保留在 Dify DSL 中。',
  'inspector.vars': '可用变量',
  'inspector.varInput': '上游输出',
  'inspector.varPrefix': '变量',
  'inspector.copied': '已复制：',
  'inspector.copyFailed': '复制失败（剪贴板不可用）',
  'inspector.copyVar': '点击复制引用',
  'inspector.agentTask': '任务 / Prompt',
  'inspector.agentTaskHint': '支持变量；会作为用户消息发送给 DSH Agent。',
  'inspector.agentPreset': 'Agent Preset（可选）',
  'inspector.agentPresetHint': '留空使用部署默认（standard）；例如 standard / minimal / ptc / cordis（以本机 preset 为准）。',
  'inspector.agentCwd': '工作目录（可选）',
  'inspector.agentCwdHint': '留空使用 DSH 默认工作目录；Agent 的工具将在此目录执行。',
  'inspector.agentTimeout': '超时（毫秒）',
  'inspector.agentMaxSteps': '最大步数（可选，软上限）',
  'inspector.agentModelNote': 'Agent 节点支持节点级模型与推理强度覆盖；未设置时跟随 DSH 默认模型。',
  'inspector.agentHint': '节点会创建一个真实 DSH Agent 会话（带工具循环）；需要审批的工具调用会挂起等待，在超时前到对应会话中批准。',
  'inspector.toolBridgeHint': 'DSH 不提供按名称直接执行工具的插件 API。工具节点通过 DSH Agent 的工具循环完成任务：调用仍经过权限、审批与沙箱；Dify 的工具市场、provider/tool_name 与参数 Schema 无法迁移。',
  'inspector.toolHints': '工具提示（可选）',
  'inspector.toolHintsHint': '填入希望 Agent 优先尝试的工具名（逗号或换行分隔）。仅作为任务提示，不构成强制限制；实际可用工具由所选 preset 决定。',
  'inspector.toolCatalog': '当前宿主作用域可见工具（只读）',
  'inspector.toolCatalogHint': '这里读取的是插件作用域通过 ctx.tools.getAll() 可列出的条目，可能不含 preset 运行时注入的内置工具；实际可用以所选 preset 为准。点击工具名加入提示，不代表授权或强制限定。',
  'inspector.toolCatalogEmpty': '未读取到宿主工具清单；Agent 仍可使用其 preset 提供的工具。',
  'inspector.toolModelNote': '工具节点支持节点级模型与推理强度覆盖；未设置时跟随 DSH 默认模型。',
  'inspector.toolHint': '工具节点会创建一个真实 DSH Agent 会话，由 Agent 决定是否以及如何调用工具；需要审批的工具调用会挂起，直到在对应会话中批准或在超时前取消。DSH 侧没有 Dify 的 provider/工具参数绑定。',
  'inspector.toolOutputHint': '输出：text（主输出）、sessionId、provider、model、steps、toolCalls、turnEndReason，以及可用时的 inputTokens/outputTokens/totalTokens。',
  'inspector.iterationInput': '迭代输入（JSON 数组）',
  'inspector.iterationInputHint': '支持模板（默认 {{input}}）；解析结果必须是 JSON 数组，空输入按空数组处理，最多 1000 项。',
  'inspector.iterationParallel': '并行执行',
  'inspector.iterationParallelHint': '开启后按最大并发数同时执行多项；输出仍按输入顺序排列。',
  'inspector.iterationParallelNums': '最大并发数（1–100）',
  'inspector.iterationErrorMode': '单项失败处理',
  'inspector.iterationErrorModeHint': '只影响单轮子步骤失败；取消始终终止运行。继续模式以 null 占位，移除模式则省略该轮输出。',
  'inspector.iterationErrorTerminated': '终止整个迭代（terminated）',
  'inspector.iterationErrorContinue': '继续，失败项输出 null（continue-on-error）',
  'inspector.iterationErrorRemove': '继续，移除失败项输出（remove-abnormal-output）',
  'inspector.iterationFlatten': '拍平数组输出',
  'inspector.iterationFlattenHint': '当每一轮输出都是 JSON 数组时，将结果拍平为一维数组；否则保留每轮字符串或 null。',
  'inspector.iterationBody': '迭代体（顺序步骤）',
  'inspector.iterationBodyHint': '子步骤按顺序执行，每一步的输出成为下一步输入。当前仅支持顺序普通节点，不支持条件分支、问题分类器、嵌套迭代或显式子流程连线。',
  'inspector.iterationAddStep': '添加步骤…',
  'inspector.iterationNoBody': '还没有子步骤；请先添加至少一个步骤。',
  'inspector.iterationEditStep': '编辑',
  'inspector.iterationMoveUp': '上移',
  'inspector.iterationMoveDown': '下移',
  'inspector.iterationRemoveStep': '移除',
  'inspector.iterationOutput': '输出配置',
  'inspector.iterationOutputHint': '每轮取所选子节点字段；迭代输出为数组 JSON，步骤字段含 output、iteration_length、failed、succeeded，有模型用量时还含 inputTokens/outputTokens/totalTokens。',
  'inspector.iterationOutputNode': '输出节点',
  'inspector.iterationOutputField': '输出字段',
  'inspector.iterationOutputFieldHint': '默认 text；也可填子节点的其它字段名（如 structured_output）。',
  'inspector.iterationItemHint': '子步骤可用变量：{{#nodes.<迭代ID>.item#}} 当前项、{{#nodes.<迭代ID>.index#}} 0 起始索引；第一步的 {{input}} 也是当前项。',
  'inspector.iterationBack': '返回迭代',
  'inspector.iterationChildHint': '正在编辑迭代子步骤；子步骤随迭代节点一起保存，可引用当前项的 item/index。',
  'inspector.loopBack': '返回循环',
  'inspector.loopChildHint': '正在编辑循环子步骤；子步骤随循环节点一起保存，可引用当前循环变量与 loop_round。',
  'inspector.loopCount': '最大循环次数（1–100）',
  'inspector.loopCountHint': '最多执行的轮数；达到上限时以 loop_completed 结束，可通过终止条件或“跳出循环”步骤提前结束。',
  'inspector.loopVariables': '循环变量',
  'inspector.loopVariablesHint': '变量名需为字母/数字/下划线且唯一。常量按类型校验（数字/布尔/对象/数组请填 JSON 文本）；变量模式初值必须是单个引用（如 {{input}} 或 {{#nodes.<id>.<field>#}}）。',
  'inspector.loopVariableName': '变量名',
  'inspector.loopVariableType': '类型',
  'inspector.loopVariableMode': '取值方式',
  'inspector.loopVariableValue': '初值',
  'inspector.loopVariableValueConstant': '常量',
  'inspector.loopVariableValueVariable': '变量引用',
  'inspector.loopVariableValueHint': '常量：数字/布尔或 JSON；变量引用：如 {{input}}、{{#nodes.start_1.text#}}',
  'inspector.loopVariableAdd': '+ 添加循环变量',
  'inspector.loopVariableRemove': '删除变量',
  'inspector.loopVariableUpdateHint': '循环体内通过 variable-assigner 以同名变量写入新值（如 n = ...）即可更新循环变量；同轮后续步骤立即可见，下一轮继续使用。',
  'inspector.loopBreak': '循环终止条件',
  'inspector.loopBreakHint': '每轮结束后检查；按逻辑关系满足时立即结束循环。可用循环变量、子步骤输出或外层引用；首轮开始前不预检。',
  'inspector.loopBreakAdd': '+ 添加终止条件',
  'inspector.loopBody': '循环体（顺序步骤）',
  'inspector.loopBodyHint': '子步骤每轮按顺序执行；加入“跳出循环”后，会在该步骤结束时退出循环，后续步骤不执行。当前仅支持线性普通节点（含 loop-end），不支持条件分支、嵌套循环/迭代或显式子流程连线。',
  'inspector.loopNoBody': '还没有子步骤；请先添加至少一个步骤。',
  'inspector.loopEndHint': '这是一个“跳出循环”步骤：执行到它时结束当前轮并跳出循环。只有循环体内可以使用；它不产生新输出，后续步骤不会执行。',
  'inspector.loopOutputHint': '循环输出：最终循环变量与 loop_round（1 基）组成 JSON 主输出；步骤字段含各变量、loop_round、loop_count、completed_reason、output，以及可用时的 token 字段。',
  'inspector.loopItemHint': '子步骤变量：{{#nodes.LOOPID.<变量名>#}} 取循环变量，{{#nodes.LOOPID.loop_round#}} 当前轮次（1 基）、{{#nodes.LOOPID.loop_index#}} 当前轮（0 基）。',
  'inspector.humanFormContent': '表单说明',
  'inspector.humanFormContentHint': '支持 {{input}}、{{#nodes.<id>.text#}}、{{#vars.<name>#}} 及 {{#$output.<字段名>#}} 占位符；提交值会替换输出占位符并作为节点主输出。',
  'inspector.humanFields': '表单字段',
  'inspector.humanFieldsHint': '所有字段均为必填；字段名需为标识符（最长 30 字符）。文件字段填写本地路径，文件列表填写 JSON 路径数组。',
  'inspector.humanFieldName': '字段名',
  'inspector.humanFieldType': '类型',
  'inspector.humanFieldTypeParagraph': '段落',
  'inspector.humanFieldTypeSelect': '单选',
  'inspector.humanFieldTypeFile': '文件路径',
  'inspector.humanFieldTypeFileList': '文件路径列表',
  'inspector.humanFieldDefaultSource': '默认值来源',
  'inspector.humanFieldDefaultConstant': '常量',
  'inspector.humanFieldDefaultVariable': '变量引用',
  'inspector.humanFieldDefaultValue': '默认值',
  'inspector.humanFieldDefaultRef': '默认值引用',
  'inspector.humanFieldOptions': '选项（每行一项）',
  'inspector.humanAddField': '+ 添加字段',
  'inspector.humanRemoveField': '删除字段',
  'inspector.humanActions': '动作按钮',
  'inspector.humanActionsHint': '至少一个动作；动作 ID 是出线句柄，标题显示在表单按钮和步骤中；最多 10 个。',
  'inspector.humanActionId': '动作 ID',
  'inspector.humanActionTitle': '按钮标题',
  'inspector.humanDefaultActionTitle': '动作',
  'inspector.humanActionStyle': '样式',
  'inspector.humanActionStyleDefault': '默认',
  'inspector.humanActionStylePrimary': '主要',
  'inspector.humanActionStyleAccent': '强调',
  'inspector.humanActionStyleGhost': '次要',
  'inspector.humanAddAction': '+ 添加动作',
  'inspector.humanRemoveAction': '删除动作',
  'inspector.humanTimeout': '等待超时（1–720）',
  'inspector.humanTimeoutUnit': '单位',
  'inspector.humanTimeoutUnitHour': '小时',
  'inspector.humanTimeoutUnitDay': '天',
  'inspector.humanTimeoutHint': '超时后暂停失效并需要重新运行；超时不会自动沿分支继续。',
  'inspector.humanInputHint': '运行到此节点时暂停并展示本地表单；提交后沿所选动作对应的出线继续。恢复使用暂停时的工作流快照。文件字段只保存本地路径文本，不上传或复制文件。',
  'inspector.scheduleEnabled': '启用定时触发器',
  'inspector.scheduleMode': '计划模式',
  'inspector.scheduleModeVisual': '可视化',
  'inspector.scheduleModeCron': 'Cron 表达式',
  'inspector.scheduleFrequency': '频率',
  'inspector.scheduleFrequencyHourly': '每小时',
  'inspector.scheduleFrequencyDaily': '每天',
  'inspector.scheduleFrequencyWeekly': '每周',
  'inspector.scheduleFrequencyMonthly': '每月',
  'inspector.scheduleOnMinute': '每小时第几分钟（0–59）',
  'inspector.scheduleTime': '执行时间（12 小时制）',
  'inspector.scheduleTimePlaceholder': '例如 12:00 AM 或 2:30 PM',
  'inspector.scheduleWeekdays': '星期',
  'inspector.scheduleWeekdaySun': '周日',
  'inspector.scheduleWeekdayMon': '周一',
  'inspector.scheduleWeekdayTue': '周二',
  'inspector.scheduleWeekdayWed': '周三',
  'inspector.scheduleWeekdayThu': '周四',
  'inspector.scheduleWeekdayFri': '周五',
  'inspector.scheduleWeekdaySat': '周六',
  'inspector.scheduleMonthlyDays': '每月日期（逗号分隔，1–31 或 last）',
  'inspector.scheduleMonthlyDaysPlaceholder': '例如 1,15,last',
  'inspector.scheduleCron': 'Cron 表达式（5 字段或 @ 宏）',
  'inspector.scheduleCronPlaceholder': '例如 0 9 * * 1-5 或 @daily',
  'inspector.scheduleCronHint': '支持 5 字段标准 Cron（分 时 日 月 周）及 @hourly/@daily/@weekly/@monthly/@yearly 等宏；秒级 6 字段不支持。',
  'inspector.scheduleTimezone': '时区（IANA）',
  'inspector.scheduleTimezonePlaceholder': 'UTC；例如 Asia/Shanghai',
  'inspector.scheduleTimezoneHint': '按 IANA 时区名称解析并换算为 UTC；无效时区无法保存。',
  'inspector.scheduleHint': '保存后由后台调度器按计划运行；触发器节点与「开始」节点互斥，一个工作流最多一个定时触发器。计划运行使用空输入，可在下游引用 {{#nodes.<ID>.scheduled_at#}}、triggered_at、trigger_source。',
  'inspector.scheduleNext': '下次运行（按当前配置估算）',
  'inspector.scheduleCompiled': '解析后的 Cron',
  'inspector.scheduleNextNone': '当前配置没有可执行的未来时间',
  'inspector.scheduleInvalid': '当前计划无效',
  'inspector.scheduleEnabledHint': '关闭后保留已保存的配置，但不会自动运行；重新启用并保存后从下一次计划开始。',
  'inspector.integrationEventName': '事件名称',
  'inspector.integrationEventNamePlaceholder': '例如 order.created',
  'inspector.integrationEventLabel': '事件显示名（可选）',
  'inspector.integrationProviderName': '提供方名称（可选）',
  'inspector.integrationOutputSchema': '输出 Schema（JSON）',
  'inspector.integrationOutputSchemaHint': '顶层必须为 object。properties 声明事件字段；留空则接受任意对象并将所有键作为输出字段。',
  'inspector.integrationEventParameters': '事件参数常量（JSON 对象，可选）',
  'inspector.integrationEventParametersHint': '静态值先合并进事件字段，请求负载的同名键覆盖；声明了输出 Schema 时只有 Schema 中的参数会暴露为字段，Schema 为空时所有键都作为字段。',
  'inspector.integrationFields': '输出字段',
  'inspector.integrationNoFields': '未声明字段（接受任意对象负载，全部键作为输出）',
  'inspector.integrationEndpoint': '本地事件入口',
  'inspector.integrationEndpointHint': 'Inspector 的「模拟事件」会以 source:\'integration\' 调用同一入口并写入历史；外部调用受 DSH 本地认证边界保护。',
  'inspector.integrationTest': '模拟事件',
  'inspector.integrationTesting': '正在触发…',
  'inspector.integrationHint': '保存后可通过本地事件入口或「模拟事件」触发。集成触发器与「开始」节点互斥；Dify 插件订阅/provider 回调不迁移，仅保留 provider/订阅元数据用于 DSL 往返。',
  'inspector.integrationMetadataHint': '已保留 Dify 插件订阅/provider 元数据（仅用于 DSL 往返，不会在本地调用 provider）。',
  'inspector.webhookHint': 'Webhook 触发器按请求方法、Content-Type、Header、查询参数和请求体配置校验后运行工作流；入口受 DSH 本地认证边界保护。',
  'inspector.webhookMethod': '请求方法',
  'inspector.webhookContentType': 'Content-Type',
  'inspector.webhookStatusCode': '响应状态码',
  'inspector.webhookStatusCodeHint': '自定义响应的 HTTP 状态码（200–399）。',
  'inspector.webhookResponseBody': '响应体',
  'inspector.webhookResponseBodyHint': '留空返回 {"status":"success",...}；JSON 对象/数组文本原样返回；其他文本包装为 {"message":...}。',
  'inspector.webhookAsyncMode': '异步响应（立即返回）',
  'inspector.webhookAsyncHint': '默认开启：先返回自定义响应，再在后台运行工作流；关闭时等待运行结束再返回（便于本地测试）。',
  'inspector.webhookHeaders': '请求头',
  'inspector.webhookHeadersHint': '必填请求头缺失会返回 400。输出字段名会把 "-" 替换为 "_"（例如 X-Token → X_Token）。',
  'inspector.webhookParams': '查询参数',
  'inspector.webhookParamsHint': '查询参数按字符串传入并转换为 string / number / boolean。',
  'inspector.webhookBody': '请求体参数',
  'inspector.webhookBodyHint': '类型随 Content-Type 变化；文本/二进制文件参数以含 base64 的 JSON 元数据作为输出值。',
  'inspector.webhookName': '名称',
  'inspector.webhookType': '类型',
  'inspector.webhookRequired': '必填',
  'inspector.webhookAddHeader': '添加请求头',
  'inspector.webhookAddParam': '添加查询参数',
  'inspector.webhookAddBody': '添加请求体参数',
  'inspector.webhookRemove': '移除',
  'inspector.webhookOutputFields': '输出字段',
  'inspector.webhookOutputHint': '_webhook_raw 为原始请求 JSON；trigger_* 为保留字段。',
  'inspector.webhookEndpoint': '本地 Webhook 地址',
  'inspector.webhookEndpointHint': '该路径由应用与节点生成，需在 DSH 本地 Web 地址后使用并携带 DSH 认证；没有 Dify 的公网 webhook_url。',
  'inspector.webhookRequestPreview': '模拟请求预览',
  'inspector.webhookTest': '模拟请求',
  'inspector.webhookTesting': '正在请求…',
  'inspector.webhookTestResult': 'Webhook 响应',
  'inspector.webhookNoResult': '尚未发送请求。',
  'env.title': '模型变量（环境变量 LLM 类型）',
  'env.subtitle': '多个 LLM 节点可引用同一个变量；修改变量后引用节点共享新模型。当前仅支持 LLM 类型。',
  'env.empty': '还没有模型变量',
  'env.new': '+ 新建模型变量',
  'env.name': '变量名',
  'env.namePlaceholder': '例如 SHARED_MODEL',
  'env.nameHint': '需以字母/下划线开头，仅含字母、数字、下划线；改名会自动同步引用它的节点。',
  'env.model': '模型（provider / model）',
  'env.modelPlaceholder': '选择 DSH 模型',
  'env.modelMissing': '请选择 provider/model（当前为空）',
  'env.temperature': '温度（可选，0–2）',
  'env.maxTokens': '最大输出 Token（可选）',
  'env.reasoningEffort': '推理强度（可选）',
  'env.completionHint': '任填一个参数即覆盖引用节点的温度/最大 Token/推理强度；全部留空则使用各节点自己的参数。',
  'env.description': '说明（可选）',
  'env.delete': '删除变量',
  'env.deleteHint': '删除会把引用该变量的 LLM 节点切回节点模型（不再引用变量）。',
  'env.close': '关闭',
  'inspector.knowledgeBase': '知识库',
  'inspector.knowledgeNone': '未选择知识库',
  'inspector.knowledgeBaseHint': '选择本地知识库；需先在「知识库」面板创建并添加文档。',
  'inspector.knowledgeManage': '管理知识库',
  'inspector.knowledgeQuery': '查询模板',
  'inspector.knowledgeQueryHint': '支持变量；默认 {{input}}。',
  'inspector.knowledgeTopK': 'Top K（1–10）',
  'inspector.knowledgeThreshold': '得分阈值（可选）',
  'inspector.knowledgeHint': '按 [n] 标题 (chunk, score) 与正文格式化检索结果作为输出文本；无命中时输出为空。也可在下游引用 sources / count 字段。',
}

const en: Record<keyof typeof zh, string> = {
  panel: 'DSH Workflow Canvas',
  brand: 'DSH Workflow Canvas',
  brandSub: 'Workflow',
  'toolbar.save': 'Save',
  'toolbar.run': 'Run',
  'toolbar.stop': 'Stop',
  'toolbar.monitor': 'Monitor',
  'toolbar.knowledge': 'Knowledge',
  'toolbar.modelVars': 'Model variables',
  'toolbar.modelVarsTitle': 'Workflow environment variables (LLM)',
  'toolbar.reload': 'Reload',
  'toolbar.untitled': 'New workflow',
  'toolbar.dirty': 'Unsaved',
  'toolbar.saved': 'Saved',
  'toolbar.default': 'Default template',
  'toolbar.apps': 'Workflows',
  'toolbar.new': 'New',
  'toolbar.duplicate': 'Duplicate',
  'toolbar.duplicateConfirm': 'There are unsaved changes; the saved version will be duplicated. Continue?',
  'toolbar.delete': 'Delete',
  'toolbar.undo': 'Undo',
  'toolbar.redo': 'Redo',
  'toolbar.deleteConfirm': 'Delete the current workflow? This cannot be undone.',
  'toolbar.switchConfirm': 'There are unsaved changes. Switch workflows anyway?',
  'toolbar.import': 'Import DSL',
  'toolbar.export': 'Export DSL',
  'toolbar.importConfirm': 'Importing a Dify DSL replaces the current canvas. Unsaved changes will be lost. Continue?',
  'toolbar.imported': 'Dify DSL imported (not saved yet)',
  'toolbar.exported': 'Dify DSL exported',
  'toolbar.loading': 'Loading…',
  'palette.title': 'Nodes',
  'palette.start': 'Start',
  'palette.llm': 'LLM',
  'palette.agent': 'Agent',
  'palette.tool': 'Tool',
  'palette.iteration': 'Iteration',
  'palette.loop': 'Loop',
  'palette.loopEnd': 'Break loop',
  'palette.humanInput': 'Human Input',
  'palette.questionClassifier': 'Question Classifier',
  'palette.parameterExtractor': 'Parameter Extractor',
  'palette.aggregator': 'Variable Aggregator',
  'palette.documentExtractor': 'Document Extractor',
  'palette.listOperator': 'List Operator',
  'palette.end': 'Output',
  'palette.answer': 'Answer',
  'palette.startDesc': 'Workflow entry and user input',
  'palette.llmDesc': 'Call a DSH model',
  'palette.questionClassifierDesc': 'Classify input into preset categories with an LLM',
  'palette.parameterExtractorDesc': 'Extract structured parameters from input',
  'palette.aggregatorDesc': 'Pick the first available variable to merge branches',
  'palette.documentExtractorDesc': 'Extract text from local text/PDF/Office documents',
  'palette.listOperatorDesc': 'Filter, extract, sort or limit arrays',
  'palette.endDesc': 'Return workflow results to the caller',
  'palette.answerDesc': 'Terminal answer output (Chatflow style)',
  'palette.hint': 'Click or drag a node onto the canvas, then connect handles. Select a node to edit it on the right.',
  'palette.clickHint': 'Click to add or drag onto the canvas',
  'inspector.title': 'Node properties',
  'inspector.empty': 'Select a node to edit its properties. Backspace / Delete removes the selected node or edge.',
  'inspector.titleField': 'Node name',
  'inspector.input': 'User input',
  'inspector.systemPrompt': 'System prompt (optional)',
  'inspector.prompt': 'Prompt template',
  'inspector.promptHint': 'Use {{input}} for the upstream text.',
  'inspector.promptMessages': 'Prompt messages',
  'inspector.promptMessagesHint': 'Each message supports {{input}}, {{#nodes.<id>.<field>#}} and {{#vars.<name>#}}; system messages usually come first.',
  'inspector.jinja2': 'Jinja2',
  'inspector.jinja2ToggleTitle': 'Switch this message between plain text and Jinja2',
  'inspector.jinja2ModeHint': 'Jinja2 templates (Nunjucks dialect) use mapped input variables; when enabled this message is rendered as Jinja2.',
  'inspector.jinja2Placeholder': 'e.g. {% for item in items %}{{ loop.index }}. {{ item }}{% endfor %}',
  'inspector.jinja2Vars': 'Jinja2 input variables',
  'inspector.jinja2VarsHint': 'Map workflow values to Jinja2 variables; use {{ name }} in the template. Each value must be a single reference (like {{input}} or {{#nodes.<id>.<field>#}}); JSON arrays/objects are parsed automatically. The template only sees these mapped variables (input/nodes/vars are not implicitly available); renaming a variable rewrites its name in templates.',
  'inspector.jinja2VarName': 'Variable name',
  'inspector.jinja2VarValue': 'Reference',
  'inspector.jinja2VarNamePlaceholder': 'e.g. items',
  'inspector.jinja2VarValuePlaceholder': 'e.g. {{input}}',
  'inspector.jinja2AddVar': '+ Add input variable',
  'inspector.jinja2RemoveVar': 'Remove',
  'inspector.jinja2NoVars': 'No input variables mapped yet; the template can only use constants.',
  'inspector.context': 'Context',
  'inspector.contextEnabled': 'Enable context variable',
  'inspector.contextVariable': 'Context variable',
  'inspector.contextPlaceholder': 'e.g. {{#nodes.knowledge_1.result#}}',
  'inspector.contextHint': 'Choose one upstream variable as context (such as a knowledge-retrieval result/text). {{#context#}} in normal prompt messages is replaced with its value. Jinja2 messages are not substituted automatically; map it explicitly as an input variable.',
  'inspector.contextInsert': 'Insert {{#context#}} into the last plain user message',
  'inspector.contextNotUsed': 'Context is enabled, but no plain prompt message contains {{#context#}}; it will not enter the prompt, although citations are still emitted.',
  'inspector.contextPlaceholderDisabled': 'The prompt contains {{#context#}}, but context is disabled; it will render as empty text.',
  'inspector.contextMissingVariable': 'Context is enabled but no variable is selected; it will render as empty context.',
  'inspector.contextCitationsHint': 'When context references a knowledge-retrieval node, its sources become the LLM citations field and are shown in the run result.',
  'inspector.vision': 'Vision (image input)',
  'inspector.visionEnabled': 'Enable image input (vision)',
  'inspector.visionPaths': 'Local image paths (one per line)',
  'inspector.visionPlaceholder': 'e.g. C:\\images\\chart.png',
  'inspector.visionHint': 'Local images are read at run time and sent as DSH image content; PNG/JPEG/WebP/GIF, up to 8 images. Dify file variables are not migrated; this uses local paths. Text-only models receive DSH text placeholders.',
  'inspector.visionEmpty': 'Vision is enabled, but no image paths are configured; this run sends no images.',
  'inspector.visionDetail': 'Image detail',
  'inspector.visionDetailHigh': 'High',
  'inspector.visionDetailLow': 'Low',
  'inspector.visionDetailHint': 'Dify-compatible field; DSH currently sizes request images through its attachment service, so this does not change runtime behavior.',
  'inspector.messageRole': 'Message role',
  'inspector.roleSystem': 'System',
  'inspector.roleUser': 'User',
  'inspector.roleAssistant': 'Assistant',
  'inspector.addMessage': '+ Add message',
  'inspector.addSystem': '+ System',
  'inspector.addUser': '+ User',
  'inspector.addAssistant': '+ Assistant',
  'inspector.moveMessageUp': 'Move up',
  'inspector.moveMessageDown': 'Move down',
  'inspector.removeMessage': 'Remove',
  'inspector.model': 'Model',
  'inspector.modelDefault': 'DSH default model',
  'inspector.modelNone': 'No model available',
  'inspector.endHint': 'The Output node writes configured variables into result.outputs; without variables it passes through the upstream text.',
  'inspector.outputs': 'Output variables',
  'inspector.outputsHint': 'Configured variables are exposed in result.outputs; names must be unique across the workflow. Leave empty to keep the legacy pass-through behavior.',
  'inspector.outputVariableName': 'Variable name',
  'inspector.outputVariableValue': 'Source',
  'inspector.outputVariableType': 'Type',
  'inspector.outputAddVariable': '+ Add output variable',
  'inspector.outputRemoveVariable': 'Remove',
  'inspector.outputMoveUp': 'Move up',
  'inspector.outputMoveDown': 'Move down',
  'inspector.outputEmpty': 'No output variables configured; the upstream text is passed through.',
  'inspector.classifierHint': 'Runs the model and follows exactly one selected class branch. Downstream input is class_name; available variables: class_name, class_label, class_id, usage. Connect an outgoing edge for every class; a missing edge fails the run when that class is selected.',
  'inspector.classifierQuery': 'Input variable',
  'inspector.classifierQueryHint': 'Supports {{input}}, {{#nodes.<id>.<field>#}} and {{#vars.<name>#}}; defaults to {{input}}.',
  'inspector.classifierInstruction': 'Classification instruction (optional)',
  'inspector.classifierInstructionHint': 'Additional rules for the model; variable references are supported and included with the class list.',
  'inspector.classifierClasses': 'Classes',
  'inspector.classifierClassesHint': 'Category descriptions are shown to the model and returned as class_name. Branch labels appear in the editor/handles and are returned as class_label. Each class id is an outgoing handle; deleting a class removes its edges.',
  'inspector.classifierClassLabel': 'Branch label',
  'inspector.classifierClassLabelPlaceholder': 'e.g. Math',
  'inspector.classifierClassName': 'Category description',
  'inspector.classifierClassNamePlaceholder': 'Describe the inputs that belong here, e.g. math or logic questions',
  'inspector.classifierAddClass': '+ Add class',
  'inspector.classifierRemoveClass': 'Remove',
  'inspector.classifierMoveUp': 'Move up',
  'inspector.classifierMoveDown': 'Move down',
  'inspector.classifierDefaultLabel': 'Class',
  'inspector.classifierModelHint': 'Leave empty to use the DSH default model; model, temperature, max tokens and reasoning effort can be overridden.',
  'inspector.extractorHint': 'Uses a model to extract parameters from the input. Each parameter becomes an output field; downstream input is the JSON of all parameters. Available variables: each parameter name, __is_success, __reason, __usage; __is_success is 1 on success.',
  'inspector.extractorQuery': 'Input variable',
  'inspector.extractorQueryHint': 'Supports {{input}}, {{#nodes.<id>.<field>#}} and {{#vars.<name>#}}; defaults to {{input}}.',
  'inspector.extractorInstruction': 'Instruction (optional)',
  'inspector.extractorInstructionHint': 'Additional extraction rules; variable references are supported.',
  'inspector.extractorParameters': 'Parameters to extract',
  'inspector.extractorParametersHint': 'Names start with a letter or underscore and are at most 30 characters. Descriptions are sent to the model in the schema; Required is used for prompting and result validation.',
  'inspector.extractorAddParameter': '+ Add parameter',
  'inspector.extractorRemoveParameter': 'Remove',
  'inspector.extractorMoveUp': 'Move up',
  'inspector.extractorMoveDown': 'Move down',
  'inspector.extractorParameterName': 'Name',
  'inspector.extractorParameterType': 'Type',
  'inspector.extractorParameterDescription': 'Description',
  'inspector.extractorParameterRequired': 'Required',
  'inspector.extractorParameterOptions': 'Enum options (comma separated, optional)',
  'inspector.extractorParameterOptionsHint': 'String parameters only; used as an enum constraint for the model and result validation, exported as the select type.',
  'inspector.extractorParameterDescriptionPlaceholder': 'Describe the parameter, e.g. user name',
  'inspector.extractorParameterDefaultDescription': 'Describe the parameter to extract',
  'inspector.extractorEmpty': 'No parameters configured; add at least one before saving or running.',
  'inspector.extractorModelHint': 'Leave empty to use the DSH default model; model, temperature, max tokens and reasoning effort can be overridden.',
  'inspector.aggregatorHint': 'Selects the first executed variable in list order; references to unexecuted branches are skipped. Without grouping the output is output; with grouping enabled the outputs are <group>.output and the primary output is the first matched group. If no candidate is available, the node succeeds with an empty output and no output field.',
  'inspector.aggregatorOutputType': 'Output type (hint)',
  'inspector.aggregatorOutputTypeHint': 'Used for DSL and editor hints; the selected value is preserved at run time.',
  'inspector.aggregatorVariables': 'Variables (in priority order)',
  'inspector.aggregatorVariablesHint': 'Each entry must be a single reference; the first resolvable reference is selected. Available variables are listed below.',
  'inspector.aggregatorVariablePlaceholder': 'e.g. {{#nodes.tpl_a.text#}}',
  'inspector.aggregatorAddVariable': '+ Add variable',
  'inspector.aggregatorRemoveVariable': 'Remove',
  'inspector.aggregatorMoveUp': 'Move up',
  'inspector.aggregatorMoveDown': 'Move down',
  'inspector.aggregatorEmpty': 'No variables configured; add at least one before saving or running.',
  'inspector.aggregatorGroupEnabled': 'Enable grouping',
  'inspector.aggregatorGroupEnabledHint': 'When enabled, multiple groups can be aggregated; each group picks its first available input. Downstream references use {{#nodes.<id>.<group>.output#}}.',
  'inspector.aggregatorGroups': 'Groups',
  'inspector.aggregatorAddGroup': '+ Add group',
  'inspector.aggregatorGroupName': 'Group name',
  'inspector.aggregatorGroupRemove': 'Remove group',
  'inspector.aggregatorGroupHint': 'Group names start with a letter or underscore, are unique and at most 30 characters; renaming a group does not update downstream references.',
  'inspector.documentHint': 'Reads local files and extracts text. The input may resolve to one path or a JSON array of paths. PDF/DOCX/XLSX/PPTX use the DSH-bundled Python helper; text-like formats are handled in Node. Each file is capped at 20 MB; an empty input succeeds with empty text.',
  'inspector.documentSource': 'Input (local path or JSON array)',
  'inspector.documentSourceHint': 'Supports templates such as {{input}} or {{#nodes.start.input#}}. The value may be one local path or a JSON string array (for example ["C:/docs/a.pdf","C:/docs/b.docx"]). Relative paths resolve from the Host process working directory.',
  'inspector.documentFormatsHint': 'Supports txt/md/html/xml/log/ini/toml/code text, json, yaml/yml and csv/tsv; plus pdf (pypdf), docx (python-docx), xlsx (openpyxl) and pptx (python-pptx). doc/xls/ppt, images and audio/video are not supported.',
  'inspector.listHint': 'The input must resolve to JSON array text. Operations run in the order filter → extract Nth → sort → take first N; an empty array skips all operations. The item type controls strict validation and which operators are available.',
  'inspector.listSource': 'Input (JSON array)',
  'inspector.listSourceHint': 'Supports templates such as {{input}} or {{#nodes.<id>.result#}}; the resolved value must be JSON array text.',
  'inspector.listItemType': 'Item type',
  'inspector.listItemTypeHint': 'Elements are strictly validated against this type at run time; mismatches return LIST_SOURCE_TYPE_MISMATCH.',
  'inspector.listFilter': 'Filter conditions',
  'inspector.listFilterEnabled': 'Enable filter',
  'inspector.listFilterAdd': '+ Add condition',
  'inspector.listFilterRemove': 'Remove',
  'inspector.listFilterKey': 'File field',
  'inspector.listFilterOperator': 'Operator',
  'inspector.listFilterValue': 'Value',
  'inspector.listFilterEmpty': 'With filtering enabled and no conditions, the result is empty (same as the reference implementation).',
  'inspector.listConditionValuePlaceholder': 'Value (variables supported)',
  'inspector.listFileListPlaceholder': 'List value, e.g. ["image"] or image,document',
  'inspector.listExtract': 'Extract item',
  'inspector.listExtractEnabled': 'Enable extract Nth',
  'inspector.listExtractSerial': 'Index (1-based, variables supported)',
  'inspector.listExtractHint': 'Runs after filtering and before sorting/limiting; out-of-range or invalid indexes return LIST_INVALID_INDEX.',
  'inspector.listOrder': 'Sort',
  'inspector.listOrderEnabled': 'Enable sort',
  'inspector.listOrderDirection': 'Direction',
  'inspector.listOrderAsc': 'Ascending',
  'inspector.listOrderDesc': 'Descending',
  'inspector.listOrderKey': 'File field',
  'inspector.listOrderHint': 'Strings sort by Unicode code point; numbers and booleans by value; file arrays by the selected field.',
  'inspector.listLimit': 'Take first N',
  'inspector.listLimitEnabled': 'Enable top N',
  'inspector.listLimitSize': 'Count',
  'inspector.listLimitHint': '0 returns an empty array; a negative value disables the limit.',
  'inspector.listOutputHint': 'Outputs: result (JSON array text, same as primary output), first_record, last_record, count. For an empty array first_record/last_record are empty strings.',
  'inspector.answer': 'Answer',
  'inspector.answerHint': 'Supports variables (for example {{input}}, {{#nodes.<id>.text#}}); Answer is a terminal node with no outgoing edge. Multiple answer branches are allowed.',
  'inspector.delete': 'Delete node',
  'inspector.runTo': 'Run to this node',
  'inspector.runToHint': 'Execute from Start along the active path up to this node; later nodes are skipped and no run-history entry is written.',
  'inspector.runSingle': 'Run node only',
  'inspector.runSingleHint': 'Execute only this node (no upstream/downstream); provide input manually and no run-history entry is written.',
  'run.title': 'Run result',
  'run.hint': 'Click Run to execute the workflow.',
  'run.empty': '(empty model response)',
  'run.clear': 'Clear',
  'run.history': 'History',
  'run.historyTitle': 'Run history',
  'run.historyView': 'History',
  'run.historySuccess': 'success',
  'run.historyFailed': 'failed',
  'run.historyEmpty': 'No runs recorded yet',
  'run.historyStream': 'stream',
  'run.historySchedule': 'schedule',
  'run.historyWebhook': 'webhook',
  'run.historyIntegration': 'integration',
  'run.clearHistory': 'Clear history',
  'run.clearHistoryConfirm': 'Clear all run history for this workflow? This cannot be undone.',
  'run.backToResult': 'Back to result',
  'run.previewOutput': 'Stopped at node',
  'run.previewHint': 'Executed only up to this node (later nodes skipped; no run-history entry)',
  'run.singleOutput': 'Node only',
  'run.singleHint': 'Executed only this node (no upstream/downstream; no run-history entry)',
  'single.title': 'Run node only',
  'single.desc': 'Only the selected node runs; upstream and downstream nodes are skipped.',
  'single.input': 'Input (passed as this node\'s input)',
  'single.note': 'Upstream outputs and variables are empty; templates referencing them may fail.',
  'single.run': 'Run',
  'single.cancel': 'Cancel',
  'run.stop': 'Stop run',
  'run.cancelled': 'Run cancelled',
  'run.awaitingHuman': 'Waiting for human input',
  'run.humanTitle': 'Pending human input',
  'run.humanHint': 'Fill in the form and choose an action to continue; resume uses the workflow snapshot captured at pause time.',
  'run.humanExpires': 'Valid until',
  'run.humanCancel': 'Abandon waiting',
  'run.humanCancelled': 'Waiting abandoned; this run was not recorded in history',
  'run.humanNoActions': 'This node has no action buttons; the form cannot be submitted.',
  'run.humanNoFields': 'This form has no fields; choose an action.',
  'run.humanSelectPlaceholder': 'Choose…',
  'run.humanFilePlaceholder': 'Local file path, e.g. C:\\docs\\a.pdf',
  'run.humanFileListPlaceholder': 'JSON array, e.g. ["C:\\\\docs\\\\a.pdf"]',
  'run.humanFieldInvalid': 'Check the form values before submitting',
  'run.humanPending': 'Pending human input',
  'run.nodeWaiting': 'Waiting for input',
  'run.humanSnapshot': 'Paused snapshot',
  'run.integrationFired': 'Integration event fired',
  'run.webhookFired': 'Webhook request processed',
  'monitor.title': 'Run monitoring',
  'monitor.subtitle': 'Based on retained run history',
  'monitor.retention': 'Most recent 20 runs per workflow',
  'monitor.refresh': 'Refresh',
  'monitor.close': 'Close',
  'monitor.loading': 'Loading monitoring data…',
  'monitor.error': 'Failed to load monitoring data',
  'monitor.empty': 'No run data yet',
  'monitor.totalRuns': 'Total runs',
  'monitor.successRate': 'Success rate',
  'monitor.avgDuration': 'Avg duration',
  'monitor.totalTokens': 'Total tokens',
  'monitor.success': 'success',
  'monitor.failed': 'failed',
  'monitor.cancelled': 'cancelled',
  'monitor.appsWithRuns': 'workflows with runs',
  'monitor.totalDuration': 'total time',
  'monitor.inputTokens': 'in',
  'monitor.outputTokens': 'out',
  'monitor.byWorkflow': 'By workflow',
  'monitor.recentRuns': 'Recent runs',
  'monitor.appColumn': 'Workflow',
  'monitor.runs': 'Runs',
  'monitor.rate': 'Success',
  'monitor.avg': 'Avg',
  'monitor.tokens': 'Tokens',
  'monitor.lastRun': 'Last run',
  'kb.title': 'Knowledge base',
  'kb.subtitle': 'Local documents · chunking · BM25 lexical retrieval (v1)',
  'kb.refresh': 'Refresh',
  'kb.close': 'Close',
  'kb.name': 'Name',
  'kb.description': 'Description (optional)',
  'kb.create': 'Create knowledge base',
  'kb.empty': 'No knowledge bases yet. Create one first.',
  'kb.selectHint': 'Select a knowledge base on the left to manage documents and test retrieval.',
  'kb.documents': 'Documents',
  'kb.addDoc': 'Add document',
  'kb.docTitle': 'Document title (optional)',
  'kb.docText': 'Document text (plain text)',
  'kb.docTitlePlaceholder': 'e.g. Product notes',
  'kb.docTextPlaceholder': 'Paste plain text to ingest…',
  'kb.docAdd': 'Add document',
  'kb.docDelete': 'Delete',
  'kb.docDeleteConfirm': 'Delete this document?',
  'kb.kbDelete': 'Delete knowledge base',
  'kb.kbDeleteConfirm': 'Delete this knowledge base and all its documents? This cannot be undone.',
  'kb.chunks': 'chunks',
  'kb.noDocs': 'No documents yet',
  'kb.testTitle': 'Retrieval test',
  'kb.query': 'Query',
  'kb.queryPlaceholder': 'Enter a question or keywords…',
  'kb.topK': 'Top K',
  'kb.search': 'Search',
  'kb.searching': 'Searching…',
  'kb.noHits': 'No hits',
  'kb.score': 'score',
  'kb.totalChunks': 'total chunks',
  'kb.loading': 'Loading…',
  'kb.nameRequired': 'Enter a knowledge base name.',
  'kb.textRequired': 'Enter document text.',
  'kb.queryRequired': 'Enter a query.',
  'kb.pickFile': 'Read text file',
  'kb.pickFileHint': 'Supports .txt / .md / .json / .csv / .log (up to 300,000 chars)',
  'kb.fileEmpty': 'The file is empty.',
  'kb.fileTooLarge': 'The file exceeds the 300,000 character limit.',
  'kb.fileReadFailed': 'Failed to read the file.',
  'run.step': 'Node',
  'run.output': 'Final output',
  'run.live': 'Streaming',
  'run.liveWaiting': 'Waiting for model output…',
  'run.reasoning': 'Reasoning',
  'run.citations': 'Citations',
  'run.classBranch': 'Class',
  'run.extractFailed': 'Extraction validation failed',
  'run.outputs': 'Output variables',
  'run.nodeRunning': 'running…',
  'run.nodeDone': 'done',
  'run.nodeError': 'error',
  'run.retrying': 'retrying',
  'run.retries': 'retries',
  'run.fallbackDefault': 'default value',
  'run.fallbackFailBranch': 'fail branch',
  'run.defaultInput': 'Enter the text to process',
  'run.confirmReload': 'There are unsaved changes. Reload anyway?',
  'status.loading': 'Loading workflow…',
  'status.saved': 'Saved',
  'status.running': 'Running…',
  'status.resumingHuman': 'Resuming human input…',
  'status.integrationTesting': 'Triggering integration event…',
  'status.webhookTesting': 'Sending webhook request…',
  'status.runningTo': 'Running to',
  'status.runningSingle': 'Running node only',
  'status.done': 'Run finished',
  'status.ranTo': 'Stopped at',
  'status.ranSingle': 'Ran node only',
  'status.dirty': 'Unsaved changes',
  'palette.section.basic': 'Basic',
  'palette.section.trigger': 'Triggers',
  'palette.triggerSchedule': 'Schedule Trigger',
  'palette.triggerScheduleDesc': 'Run the workflow automatically on a cron or visual schedule',
  'palette.triggerIntegration': 'Integration Trigger',
  'palette.triggerIntegrationDesc': 'Receive local events and inject them using an output schema',
  'palette.triggerWebhook': 'Webhook Trigger',
  'palette.triggerWebhookDesc': 'Receive HTTP requests through a local webhook endpoint',
  'palette.section.model': 'Model',
  'palette.section.logic': 'Logic & data',
  'palette.template': 'Template',
  'palette.templateDesc': 'Compose text and variables',
  'palette.ifElse': 'If / else',
  'palette.ifElseDesc': 'Route to true / false branches',
  'palette.assigner': 'Variable assigner',
  'palette.assignerDesc': 'Write workflow variables for downstream nodes',
  'inspector.nodeId': 'Node ID',
  'inspector.template': 'Template',
  'inspector.templateHint': 'Supports {{input}}, {{#nodes.<id>.text#}}, {{#vars.<name>#}}.',
  'inspector.varHint': 'Variables: {{input}} is the upstream text; {{#nodes.<id>.text#}} reads a node output; {{#vars.<name>#}} reads a variable.',
  'inspector.ifElseHint': 'When the condition passes, the true outlet is used; otherwise the false outlet.',
  'inspector.logic': 'Combine conditions',
  'inspector.logicAnd': 'All must match (AND)',
  'inspector.logicOr': 'Any may match (OR)',
  'inspector.condition': 'Condition',
  'inspector.conditionLeft': 'Left value',
  'inspector.conditionOperator': 'Operator',
  'inspector.conditionRight': 'Right value',
  'inspector.addCondition': '+ Add condition',
  'inspector.remove': 'Remove',
  'inspector.assignments': 'Variable assignments',
  'inspector.assignmentName': 'Variable name',
  'inspector.assignmentValue': 'Value',
  'inspector.addAssignment': '+ Add variable',
  'inspector.assignerHint': 'Assignments run in order; downstream nodes read them with {{#vars.<name>#}}.',
  'operator.equals': 'equals',
  'operator.notEquals': 'does not equal',
  'operator.contains': 'contains',
  'operator.notContains': 'does not contain',
  'operator.startsWith': 'starts with',
  'operator.endsWith': 'ends with',
  'operator.isEmpty': 'is empty',
  'operator.isNotEmpty': 'is not empty',
  'operator.gt': 'greater than (number)',
  'operator.lt': 'less than (number)',
  'operator.gte': 'greater than or equal',
  'operator.lte': 'less than or equal',
  'run.variables': 'Variables',
  'run.branchTrue': 'true branch',
  'run.branchFalse': 'false branch',
  'run.iterationItem': 'Iteration',
  'run.loopItem': 'Loop',
  'palette.section.code': 'Code & network',
  'palette.code': 'Code',
  'palette.codeDesc': 'Run a Python / JavaScript snippet',
  'palette.http': 'HTTP',
  'palette.httpDesc': 'Make a guarded HTTP request',
  'palette.agentDesc': 'Run a real DSH agent with a tool loop',
  'palette.toolDesc': 'Complete a tool task through a DSH agent tool loop',
  'palette.iterationDesc': 'Run ordered steps for each array item',
  'palette.loopDesc': 'Repeat ordered steps up to a limit with loop variables and break conditions',
  'palette.humanInputDesc': 'Pause the workflow and wait for a form submission and action choice',
  'palette.section.knowledge': 'Knowledge',
  'palette.knowledge': 'Knowledge retrieval',
  'palette.knowledgeDesc': 'Retrieve relevant chunks from a local knowledge base',
  'inspector.language': 'Language',
  'inspector.code': 'Code',
  'inspector.codeHint': 'Define main(inputs) returning a JSON-serializable value; inputs contains input, vars and nodes.',
  'inspector.method': 'Method',
  'inspector.url': 'URL',
  'inspector.headers': 'Request headers',
  'inspector.headerName': 'Header name',
  'inspector.headerValue': 'Value',
  'inspector.addHeader': '+ Add header',
  'inspector.body': 'Request body',
  'inspector.timeout': 'Timeout (ms)',
  'inspector.httpHint': 'Variables work in URL, headers and body; redirects are not followed; private and loopback addresses are blocked.',
  'inspector.modelDefaultOption': 'DSH default model (follow settings)',
  'inspector.modelOverrideHint': 'Leave empty to use the current DSH default. You can override provider/model per node and set temperature and reasoning effort.',
  'inspector.modelVariableMode': 'Use a workflow model variable (shared)',
  'inspector.modelVariable': 'Model variable',
  'inspector.modelVariableMissingOption': 'missing variable',
  'inspector.modelVariableMissingHint': 'The referenced model variable does not exist; create it in the Model variables panel or choose another one.',
  'inspector.modelVariableBound': 'Effective model:',
  'inspector.modelVariableParamsOverride': 'parameters from variable',
  'inspector.modelVariableParamsOverrideHint': 'This model variable sets completion parameters; node temperature, max tokens and reasoning effort are ignored.',
  'inspector.modelVariableHint': 'Model variables are shared by LLM nodes; changing one updates every node that references it. If the variable has no completion parameters, node temperature, max tokens and reasoning effort remain the fallback.',
  'inspector.manageModelVariables': 'Manage model variables',
  'inspector.temperature': 'Temperature (optional, 0–2)',
  'inspector.reasoningEffort': 'Reasoning effort (optional)',
  'inspector.maxTokens': 'Max output tokens (optional)',
  'inspector.separateReasoning': 'Separate <think> reasoning tags',
  'inspector.separateReasoningHint': 'When enabled, <think>…</think> content moves from text into reasoning_content; native DSH reasoning is always streamed separately.',
  'inspector.llmParamsHint': 'The DSH LLM service currently accepts temperature, max_tokens and reasoning_effort; top_p, frequency penalty, presence penalty and stop are not available yet.',
  'inspector.structuredOutput': 'Enable structured output',
  'inspector.structuredOutputHint': 'DSH has no native response_format: when enabled, the JSON Schema is added to the prompt and the model output is parsed and validated. A non-conforming answer fails the node.',
  'inspector.schemaFields': 'Fields',
  'inspector.schemaJson': 'JSON Schema',
  'inspector.schemaAi': 'AI generate',
  'inspector.schemaAiHint': 'Describe the fields, types and required fields in natural language. The current LLM node model (or the DSH default) generates a JSON Schema; the result replaces the current Schema.',
  'inspector.schemaAiPlaceholder': 'e.g. Extract the review sentiment (positive/negative/neutral), a confidence score 0–1, and a short summary.',
  'inspector.schemaAiDescription': 'Schema description',
  'inspector.schemaAiGenerate': 'Generate JSON Schema',
  'inspector.schemaAiGenerating': 'Generating…',
  'inspector.schemaAiDescriptionRequired': 'Describe the fields you want first.',
  'inspector.schemaAiResultHint': 'After generation the editor switches to the JSON Schema tab; you can keep editing there or switch back to Fields for top-level changes.',
  'inspector.schemaAddField': '+ Add field',
  'inspector.schemaRemoveField': 'Remove',
  'inspector.schemaFieldName': 'Field name',
  'inspector.schemaFieldType': 'Type',
  'inspector.schemaFieldDescription': 'Description (optional)',
  'inspector.schemaFieldRequired': 'Required',
  'inspector.schemaFieldEnumValues': 'Enum values (comma-separated)',
  'inspector.schemaEmpty': 'Schema is empty',
  'inspector.schemaInvalidPrefix': 'Invalid schema: ',
  'inspector.schemaMustObject': 'Schema must be a JSON object',
  'inspector.schemaFieldsUnsupported': 'This schema cannot be shown in the field editor (root must be object with object properties); edit it in JSON Schema.',
  'inspector.structuredOutputResultHint': 'On success the validated JSON is output as text and structured_output; top-level fields are available as {{#nodes.<id>.structured_output.<field>#}}.',
  'inspector.errorHandling': 'Error handling',
  'inspector.errorHandlingHint': 'After retries are exhausted, continue with the configured strategy; a fail branch needs an edge from the "error" outlet below the node.',
  'inspector.retryOnFailure': 'Retry on failure',
  'inspector.retryMax': 'Max retries (1–10)',
  'inspector.retryInterval': 'Retry interval (ms, 100–5000)',
  'inspector.retryBackoff': 'Exponential backoff',
  'inspector.retryBackoffHint': 'When enabled, the wait grows by the backoff multiplier and is capped by the max interval; otherwise a fixed interval is used.',
  'inspector.retryMultiplier': 'Backoff multiplier (1–10)',
  'inspector.retryMaxInterval': 'Max backoff interval (ms)',
  'inspector.retryHint': 'Only transient failures such as networks, model services, timeouts and 5xx responses are retried; cancellations and deterministic configuration errors are not.',
  'inspector.errorStrategy': 'Fallback strategy',
  'inspector.errorStrategyNone': 'Stop the run (default)',
  'inspector.errorStrategyDefault': 'Continue with default values',
  'inspector.errorStrategyFailBranch': 'Take the fail branch',
  'inspector.defaultValues': 'Default outputs on failure',
  'inspector.defaultValuesHint': 'Only used with "Continue with default values"; text becomes the next node input, other fields are referenced as {{#nodes.<id>.<field>#}}.',
  'inspector.defaultValueAdd': '+ Add default output',
  'inspector.defaultValueRemove': 'Remove',
  'inspector.defaultValueKey': 'Output field',
  'inspector.defaultValueType': 'Type',
  'inspector.defaultValueValue': 'Default value',
  'inspector.defaultValueKeyPlaceholder': 'Field name',
  'inspector.failBranchHint': 'Connect the "error" outlet below the node to an error handler. On failure the node exposes error_message and error_type, then continues along the fail branch.',
  'inspector.defaultValueErrorsHint': 'On failure error_message and error_type are always added; default value types are preserved in Dify DSL.',
  'inspector.vars': 'Available variables',
  'inspector.varInput': 'upstream output',
  'inspector.varPrefix': 'variable',
  'inspector.copied': 'Copied: ',
  'inspector.copyFailed': 'Copy failed (clipboard unavailable)',
  'inspector.copyVar': 'Click to copy reference',
  'inspector.agentTask': 'Task / prompt',
  'inspector.agentTaskHint': 'Supports variables; sent as the user message to the DSH agent.',
  'inspector.agentPreset': 'Agent preset (optional)',
  'inspector.agentPresetHint': 'Empty uses the deployment default (standard); for example standard / minimal / ptc / cordis, as installed here.',
  'inspector.agentCwd': 'Working directory (optional)',
  'inspector.agentCwdHint': 'Empty uses the DSH default working directory; the agent runs tools there.',
  'inspector.agentTimeout': 'Timeout (ms)',
  'inspector.agentMaxSteps': 'Max steps (optional, soft cap)',
  'inspector.agentModelNote': 'Agent nodes support per-node model and reasoning-effort overrides; otherwise the DSH default model is used.',
  'inspector.agentHint': 'Creates a real DSH agent session with a tool loop. Tool calls that need approval stay paused until approved in that session or the timeout expires.',
  'inspector.toolBridgeHint': 'DSH exposes no plugin API that executes a tool by name. The Tool node completes a task through a DSH agent tool loop: calls still pass through permissions, approval and the sandbox. Dify tool marketplaces, provider/tool_name selections and parameter schemas cannot be migrated.',
  'inspector.toolHints': 'Tool hints (optional)',
  'inspector.toolHintsHint': 'Tool names the agent should try first (comma or newline separated). This is task guidance only, not an enforced limit; the selected preset decides which tools are available.',
  'inspector.toolCatalog': 'Tools visible to the host scope (read-only)',
  'inspector.toolCatalogHint': 'Lists entries returned by ctx.tools.getAll() in the plugin scope; preset-injected built-in tools may be absent. Actual availability follows the selected preset. Clicking adds a hint only; it grants nothing and does not restrict the agent.',
  'inspector.toolCatalogEmpty': 'No host tool catalog was read; the agent can still use the tools provided by its preset.',
  'inspector.toolModelNote': 'Tool nodes support per-node model and reasoning-effort overrides; otherwise the DSH default model is used.',
  'inspector.toolHint': 'Creates a real DSH agent session and lets the agent decide whether and how to call tools. Tool calls that need approval stay paused until approved in that session or the timeout expires. Dify provider/tool parameter bindings have no DSH equivalent.',
  'inspector.toolOutputHint': 'Outputs: text (primary), sessionId, provider, model, steps, toolCalls, turnEndReason, plus inputTokens/outputTokens/totalTokens when available.',
  'inspector.iterationInput': 'Iteration input (JSON array)',
  'inspector.iterationInputHint': 'Template supporting variables (default {{input}}). It must resolve to a JSON array; empty input means an empty array, up to 1000 items.',
  'inspector.iterationParallel': 'Run in parallel',
  'inspector.iterationParallelHint': 'Executes multiple items concurrently up to the limit; outputs stay in input order.',
  'inspector.iterationParallelNums': 'Maximum parallelism (1–100)',
  'inspector.iterationErrorMode': 'Item failure handling',
  'inspector.iterationErrorModeHint': 'Applies only to a single item failure; cancellation always stops the run. Continue modes store null for the failed item; remove mode omits its output.',
  'inspector.iterationErrorTerminated': 'Stop the iteration (terminated)',
  'inspector.iterationErrorContinue': 'Continue with null for the failed item (continue-on-error)',
  'inspector.iterationErrorRemove': 'Continue and omit the failed output (remove-abnormal-output)',
  'inspector.iterationFlatten': 'Flatten array outputs',
  'inspector.iterationFlattenHint': 'When every item output is a JSON array, flatten all elements into one array; otherwise keep per-item strings or null.',
  'inspector.iterationBody': 'Body (ordered steps)',
  'inspector.iterationBodyHint': 'Steps run in order and each step output becomes the next input. Only linear regular nodes are supported; branches, question classifiers, nested iterations and explicit body edges are not supported yet.',
  'inspector.iterationAddStep': 'Add step…',
  'inspector.iterationNoBody': 'No body steps yet; add at least one step.',
  'inspector.iterationEditStep': 'Edit',
  'inspector.iterationMoveUp': 'Up',
  'inspector.iterationMoveDown': 'Down',
  'inspector.iterationRemoveStep': 'Remove',
  'inspector.iterationOutput': 'Output',
  'inspector.iterationOutputHint': 'Each round reads the selected field from the selected child; the iteration output is a JSON array and step fields include output, iteration_length, failed and succeeded, plus inputTokens/outputTokens/totalTokens when model usage is present.',
  'inspector.iterationOutputNode': 'Output node',
  'inspector.iterationOutputField': 'Output field',
  'inspector.iterationOutputFieldHint': 'Defaults to text; other child field names (such as structured_output) are allowed.',
  'inspector.iterationItemHint': 'Child variables: {{#nodes.<iteration-id>.item#}} current item and {{#nodes.<iteration-id>.index#}} 0-based index; the first step also receives the item as {{input}}.',
  'inspector.iterationBack': 'Back to iteration',
  'inspector.iterationChildHint': 'Editing an iteration child step; it is saved with its iteration node and can reference the current item/index.',
  'inspector.loopBack': 'Back to loop',
  'inspector.loopChildHint': 'Editing a loop child step; it is saved with its loop node and can reference the current loop variables and loop_round.',
  'inspector.loopCount': 'Maximum loop count (1–100)',
  'inspector.loopCountHint': 'Maximum rounds to run. Reaching the limit ends with loop_completed; a break condition or a Break loop step can stop it earlier.',
  'inspector.loopVariables': 'Loop variables',
  'inspector.loopVariablesHint': 'Names must be unique identifiers (letters, digits, underscore). Constants are validated by type (number/boolean/object/array use JSON text); variable mode requires a single reference such as {{input}} or {{#nodes.<id>.<field>#}}.',
  'inspector.loopVariableName': 'Name',
  'inspector.loopVariableType': 'Type',
  'inspector.loopVariableMode': 'Mode',
  'inspector.loopVariableValue': 'Initial value',
  'inspector.loopVariableValueConstant': 'Constant',
  'inspector.loopVariableValueVariable': 'Variable reference',
  'inspector.loopVariableValueHint': 'Constant: number/boolean or JSON; variable reference: e.g. {{input}} or {{#nodes.start_1.text#}}',
  'inspector.loopVariableAdd': '+ Add loop variable',
  'inspector.loopVariableRemove': 'Remove variable',
  'inspector.loopVariableUpdateHint': 'Inside the loop, a variable-assigner that targets the same variable name updates the loop variable; later steps in the same round see it immediately and the next round continues with it.',
  'inspector.loopBreak': 'Loop termination conditions',
  'inspector.loopBreakHint': 'Checked after each round; matching the logic stops the loop. Loop variables, child outputs and outer references are available. No pre-round check is performed.',
  'inspector.loopBreakAdd': '+ Add termination condition',
  'inspector.loopBody': 'Loop body (ordered steps)',
  'inspector.loopBodyHint': 'Steps run in order each round. A Break loop step exits the loop when reached; later steps are skipped. Only linear regular nodes (including loop-end) are supported; branches, nested containers and explicit body edges are not.',
  'inspector.loopNoBody': 'No body steps yet; add at least one step.',
  'inspector.loopEndHint': 'A Break loop step ends the current round and exits the loop when reached. It is only valid inside a loop and produces no new output; later steps do not run.',
  'inspector.loopOutputHint': 'The loop output is a JSON object of final loop variables plus loop_round (1-based). Step fields include each variable, loop_round, loop_count, completed_reason and output, plus token fields when available.',
  'inspector.loopItemHint': 'Child variables: {{#nodes.LOOPID.<name>#}} reads a loop variable; {{#nodes.LOOPID.loop_round#}} is the current 1-based round and {{#nodes.LOOPID.loop_index#}} the 0-based round.',
  'inspector.humanFormContent': 'Form content',
  'inspector.humanFormContentHint': 'Supports {{input}}, {{#nodes.<id>.text#}}, {{#vars.<name>#}} and {{#$output.<field>#}} slots; submitted values replace the output slots and become the primary node output.',
  'inspector.humanFields': 'Form fields',
  'inspector.humanFieldsHint': 'Every field is required. Names must be identifiers (max 30 chars). File fields take a local path; file-list fields take a JSON array of paths.',
  'inspector.humanFieldName': 'Name',
  'inspector.humanFieldType': 'Type',
  'inspector.humanFieldTypeParagraph': 'Paragraph',
  'inspector.humanFieldTypeSelect': 'Select',
  'inspector.humanFieldTypeFile': 'File path',
  'inspector.humanFieldTypeFileList': 'File path list',
  'inspector.humanFieldDefaultSource': 'Default source',
  'inspector.humanFieldDefaultConstant': 'Constant',
  'inspector.humanFieldDefaultVariable': 'Variable reference',
  'inspector.humanFieldDefaultValue': 'Default value',
  'inspector.humanFieldDefaultRef': 'Default reference',
  'inspector.humanFieldOptions': 'Options (one per line)',
  'inspector.humanAddField': '+ Add field',
  'inspector.humanRemoveField': 'Remove field',
  'inspector.humanActions': 'Action buttons',
  'inspector.humanActionsHint': 'At least one action. The action id is the outgoing edge handle; the title appears on the button and step. Up to 10 actions.',
  'inspector.humanActionId': 'Action id',
  'inspector.humanActionTitle': 'Button title',
  'inspector.humanDefaultActionTitle': 'Action',
  'inspector.humanActionStyle': 'Style',
  'inspector.humanActionStyleDefault': 'Default',
  'inspector.humanActionStylePrimary': 'Primary',
  'inspector.humanActionStyleAccent': 'Accent',
  'inspector.humanActionStyleGhost': 'Ghost',
  'inspector.humanAddAction': '+ Add action',
  'inspector.humanRemoveAction': 'Remove action',
  'inspector.humanTimeout': 'Wait timeout (1–720)',
  'inspector.humanTimeoutUnit': 'Unit',
  'inspector.humanTimeoutUnitHour': 'Hours',
  'inspector.humanTimeoutUnitDay': 'Days',
  'inspector.humanTimeoutHint': 'After expiry the pause becomes invalid and the workflow must run again; expiry does not automatically continue along a branch.',
  'inspector.humanInputHint': 'The run pauses here and shows a local form; after submission it continues along the selected action edge. Resume uses the workflow snapshot taken when the node paused. File fields store local path text only; files are not uploaded or copied.',
  'inspector.scheduleEnabled': 'Enable schedule trigger',
  'inspector.scheduleMode': 'Schedule mode',
  'inspector.scheduleModeVisual': 'Visual',
  'inspector.scheduleModeCron': 'Cron expression',
  'inspector.scheduleFrequency': 'Frequency',
  'inspector.scheduleFrequencyHourly': 'Hourly',
  'inspector.scheduleFrequencyDaily': 'Daily',
  'inspector.scheduleFrequencyWeekly': 'Weekly',
  'inspector.scheduleFrequencyMonthly': 'Monthly',
  'inspector.scheduleOnMinute': 'Minute of hour (0–59)',
  'inspector.scheduleTime': 'Run time (12-hour clock)',
  'inspector.scheduleTimePlaceholder': 'e.g. 12:00 AM or 2:30 PM',
  'inspector.scheduleWeekdays': 'Weekdays',
  'inspector.scheduleWeekdaySun': 'Sun',
  'inspector.scheduleWeekdayMon': 'Mon',
  'inspector.scheduleWeekdayTue': 'Tue',
  'inspector.scheduleWeekdayWed': 'Wed',
  'inspector.scheduleWeekdayThu': 'Thu',
  'inspector.scheduleWeekdayFri': 'Fri',
  'inspector.scheduleWeekdaySat': 'Sat',
  'inspector.scheduleMonthlyDays': 'Days of month (comma separated, 1–31 or last)',
  'inspector.scheduleMonthlyDaysPlaceholder': 'e.g. 1,15,last',
  'inspector.scheduleCron': 'Cron expression (5 fields or @ macro)',
  'inspector.scheduleCronPlaceholder': 'e.g. 0 9 * * 1-5 or @daily',
  'inspector.scheduleCronHint': 'Supports standard 5-field Cron (minute hour day month weekday) and @hourly/@daily/@weekly/@monthly/@yearly macros; 6-field second-level expressions are not supported.',
  'inspector.scheduleTimezone': 'Timezone (IANA)',
  'inspector.scheduleTimezonePlaceholder': 'UTC; e.g. Asia/Shanghai',
  'inspector.scheduleTimezoneHint': 'Parsed as an IANA timezone name and converted to UTC; invalid timezones cannot be saved.',
  'inspector.scheduleHint': 'Once saved, the background scheduler runs the workflow on this plan. A trigger cannot coexist with a Start node, and one workflow allows at most one schedule trigger. Scheduled runs use empty input; downstream nodes can reference {{#nodes.<ID>.scheduled_at#}}, triggered_at and trigger_source.',
  'inspector.scheduleNext': 'Next run (estimated from current config)',
  'inspector.scheduleCompiled': 'Resolved cron',
  'inspector.scheduleNextNone': 'The current configuration has no executable future time',
  'inspector.scheduleInvalid': 'The current schedule is invalid',
  'inspector.scheduleEnabledHint': 'When off, the saved configuration is kept but does not run; re-enable and save to resume from the next scheduled time.',
  'inspector.integrationEventName': 'Event name',
  'inspector.integrationEventNamePlaceholder': 'e.g. order.created',
  'inspector.integrationEventLabel': 'Event display name (optional)',
  'inspector.integrationProviderName': 'Provider name (optional)',
  'inspector.integrationOutputSchema': 'Output schema (JSON)',
  'inspector.integrationOutputSchemaHint': 'The top-level must be object. Properties declare event fields; leave empty to accept any object and expose every key as an output field.',
  'inspector.integrationEventParameters': 'Event parameter constants (JSON object, optional)',
  'inspector.integrationEventParametersHint': 'Static values are merged into event fields first and overridden by matching payload keys; with an output schema only schema parameters become fields, without one every key becomes a field.',
  'inspector.integrationFields': 'Output fields',
  'inspector.integrationNoFields': 'No declared fields (any object payload; every key becomes an output)',
  'inspector.integrationEndpoint': 'Local event endpoint',
  'inspector.integrationEndpointHint': 'The Inspector Test event action calls this same endpoint with source:\'integration\' and records history; external calls sit behind the DSH local authentication boundary.',
  'inspector.integrationTest': 'Test event',
  'inspector.integrationTesting': 'Triggering…',
  'inspector.integrationHint': 'After saving, trigger through the local event endpoint or Test event. An integration trigger cannot coexist with Start; Dify plugin subscriptions/provider callbacks are not migrated, only provider/subscription metadata is preserved for DSL roundtrip.',
  'inspector.integrationMetadataHint': 'Dify plugin subscription/provider metadata is preserved for DSL roundtrip only; no provider is invoked locally.',
  'inspector.webhookHint': 'The Webhook trigger validates method, Content-Type, headers, query and body parameters before running the workflow. The endpoint is protected by the DSH local auth boundary.',
  'inspector.webhookMethod': 'Request method',
  'inspector.webhookContentType': 'Content-Type',
  'inspector.webhookStatusCode': 'Response status code',
  'inspector.webhookStatusCodeHint': 'HTTP status for the custom response (200–399).',
  'inspector.webhookResponseBody': 'Response body',
  'inspector.webhookResponseBodyHint': 'Empty returns {"status":"success",...}; JSON object/array text is returned as-is; other text is wrapped as {"message":...}.',
  'inspector.webhookAsyncMode': 'Async response (return immediately)',
  'inspector.webhookAsyncHint': 'On by default: respond first and run the workflow in the background. Turn off to wait for completion before responding (useful for local testing).',
  'inspector.webhookHeaders': 'Request headers',
  'inspector.webhookHeadersHint': 'Missing required headers return 400. Output names replace "-" with "_" (for example X-Token → X_Token).',
  'inspector.webhookParams': 'Query parameters',
  'inspector.webhookParamsHint': 'Query values are strings converted to string / number / boolean.',
  'inspector.webhookBody': 'Request body parameters',
  'inspector.webhookBodyHint': 'Types follow Content-Type; text/binary file parameters become JSON metadata with base64 as their output value.',
  'inspector.webhookName': 'Name',
  'inspector.webhookType': 'Type',
  'inspector.webhookRequired': 'Required',
  'inspector.webhookAddHeader': 'Add header',
  'inspector.webhookAddParam': 'Add query parameter',
  'inspector.webhookAddBody': 'Add body parameter',
  'inspector.webhookRemove': 'Remove',
  'inspector.webhookOutputFields': 'Output fields',
  'inspector.webhookOutputHint': '_webhook_raw is the raw request JSON; trigger_* are reserved fields.',
  'inspector.webhookEndpoint': 'Local webhook URL',
  'inspector.webhookEndpointHint': 'This path is generated from the app and node; use it under the DSH local web URL with DSH authentication. Dify public webhook_url is not migrated.',
  'inspector.webhookRequestPreview': 'Sample request preview',
  'inspector.webhookTest': 'Send sample request',
  'inspector.webhookTesting': 'Sending…',
  'inspector.webhookTestResult': 'Webhook response',
  'inspector.webhookNoResult': 'No request sent yet.',
  'env.title': 'Model variables (LLM environment variables)',
  'env.subtitle': 'Several LLM nodes can reference the same variable; editing it updates all referencing nodes. Only the LLM type is supported for now.',
  'env.empty': 'No model variables yet',
  'env.new': '+ New model variable',
  'env.name': 'Variable name',
  'env.namePlaceholder': 'e.g. SHARED_MODEL',
  'env.nameHint': 'Start with a letter or underscore; use letters, digits and underscores only. Renaming updates referencing nodes automatically.',
  'env.model': 'Model (provider / model)',
  'env.modelPlaceholder': 'Choose a DSH model',
  'env.modelMissing': 'Choose a provider/model (currently empty)',
  'env.temperature': 'Temperature (optional, 0–2)',
  'env.maxTokens': 'Max output tokens (optional)',
  'env.reasoningEffort': 'Reasoning effort (optional)',
  'env.completionHint': 'Setting any parameter overrides the referencing nodes’ temperature/max tokens/reasoning effort; leave all empty to use each node’s own parameters.',
  'env.description': 'Description (optional)',
  'env.delete': 'Delete variable',
  'env.deleteHint': 'Deleting switches referencing LLM nodes back to node-level model selection.',
  'env.close': 'Close',
  'inspector.knowledgeBase': 'Knowledge base',
  'inspector.knowledgeNone': 'No knowledge base selected',
  'inspector.knowledgeBaseHint': 'Select a local knowledge base; create one and add documents in the Knowledge panel first.',
  'inspector.knowledgeManage': 'Manage knowledge bases',
  'inspector.knowledgeQuery': 'Query template',
  'inspector.knowledgeQueryHint': 'Supports variables; defaults to {{input}}.',
  'inspector.knowledgeTopK': 'Top K (1–10)',
  'inspector.knowledgeThreshold': 'Score threshold (optional)',
  'inspector.knowledgeHint': 'Formats retrieved chunks as "[n] title (chunk, score)" plus text for the output; empty when nothing matches. Downstream nodes can also reference the sources and count fields.',
}

const ITERATION_KIND_LABEL_KEYS: Record<(typeof STUDIO_ITERATION_BODY_KINDS)[number], keyof typeof zh> = {
  llm: 'palette.llm',
  'template-transform': 'palette.template',
  'variable-assigner': 'palette.assigner',
  code: 'palette.code',
  http: 'palette.http',
  agent: 'palette.agent',
  tool: 'palette.tool',
  'parameter-extractor': 'palette.parameterExtractor',
  'variable-aggregator': 'palette.aggregator',
  'document-extractor': 'palette.documentExtractor',
  'list-operator': 'palette.listOperator',
  'knowledge-retrieval': 'palette.knowledge',
}

const ITERATION_ERROR_MODE_LABEL_KEYS: Record<StudioIterationErrorMode, keyof typeof zh> = {
  terminated: 'inspector.iterationErrorTerminated',
  'continue-on-error': 'inspector.iterationErrorContinue',
  'remove-abnormal-output': 'inspector.iterationErrorRemove',
}

const LOOP_KIND_LABEL_KEYS: Record<(typeof STUDIO_LOOP_BODY_KINDS)[number], keyof typeof zh> = {
  ...ITERATION_KIND_LABEL_KEYS,
  'loop-end': 'palette.loopEnd',
}

interface ModelSelection {
  provider: string
  model: string
  reasoningEffort?: string
}

interface ModelOption {
  provider: string
  model: string
  name?: string
}

interface ToolCatalogEntry {
  name: string
  description?: string
}

interface BootstrapPayload {
  appId?: string
  workflow: StudioWorkflow
  savedAt: string | null
  isDefault: boolean
  warning?: string
  model: ModelSelection | null
  models?: ModelOption[]
  tools?: ToolCatalogEntry[]
  apps?: AppSummary[]
  activeId?: string
}

interface AppSummary {
  id: string
  name: string
  createdAt: string | null
  updatedAt: string | null
}

interface LiveRunNode {
  nodeId: string
  nodeType: StudioNodeKind
  title: string
  index: number
  status: 'running' | 'done' | 'error' | 'waiting'
}

interface LiveRunState {
  startedAt: number
  nodes: LiveRunNode[]
  tokens: Record<string, string>
  reasoning: Record<string, string>
  /** Latest retry attempt per node, shown while that node is running. */
  retries?: Record<string, { attempt: number; maxRetries: number; message: string }>
}

interface SavePayload {
  id: string
  savedAt: string
  apps: AppSummary[]
}

class StudioApiError extends Error {
  readonly code?: string
  constructor(message: string, code?: string) {
    super(message)
    this.name = 'StudioApiError'
    this.code = code
  }
}

function studioPath(endpoint: string): string {
  const fallback = `/workflow-canvas/${endpoint}`
  if (typeof document === 'undefined') return fallback
  try {
    const base = new URL(document.baseURI)
    if (base.protocol !== 'http:' && base.protocol !== 'https:') return fallback
    if (!base.pathname.endsWith('/')) base.pathname += '/'
    base.search = ''
    base.hash = ''
    return new URL(`workflow-canvas/${endpoint}`, base).pathname
  } catch {
    return fallback
  }
}

async function callStudio<T>(endpoint: string, args: Record<string, unknown> = {}, timeoutMs = 120_000): Promise<T> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    let response: Response
    try {
      response = await fetch(studioPath(endpoint), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ args }),
        signal: controller.signal,
        credentials: 'same-origin',
      })
    } catch (error) {
      if (controller.signal.aborted) throw new StudioApiError('请求超时', 'TIMEOUT')
      throw new StudioApiError(`无法连接插件后端：${error instanceof Error ? error.message : String(error)}`, 'CONNECTION')
    }
    let payload: unknown
    try {
      payload = await response.json()
    } catch {
      throw new StudioApiError(`HTTP ${response.status}`, 'PARSE')
    }
    const record = payload !== null && typeof payload === 'object' ? (payload as Record<string, unknown>) : {}
    if (!response.ok || record.ok === false) {
      const error = record.error !== null && typeof record.error === 'object' ? (record.error as Record<string, unknown>) : {}
      const message = typeof error.message === 'string' ? error.message : `HTTP ${response.status}`
      const code = typeof error.code === 'string' ? error.code : undefined
      throw new StudioApiError(message, code)
    }
    if (!('value' in record)) throw new StudioApiError('响应缺少 value', 'PARSE')
    return record.value as T
  } finally {
    clearTimeout(timer)
  }
}

interface WebhookTestResult {
  status: number
  statusText: string
  body: string
}

function isJsonObject(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function base64ToBytes(base64: string): Uint8Array<ArrayBuffer> {
  const binary = atob(base64)
  const bytes = new Uint8Array(new ArrayBuffer(binary.length))
  for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index)
  return bytes
}

/**
 * Send the Inspector's sample request to the real local Webhook endpoint using
 * the browser's authenticated same-origin fetch (never a bypass route).
 */
async function sendWebhookSample(appId: string, nodeId: string, data: StudioNodeData): Promise<WebhookTestResult> {
  const method = (data.webhookMethod ?? 'POST') as StudioWebhookMethod
  const contentType = (data.webhookContentType ?? 'application/json') as StudioWebhookContentType
  const sample = webhookSampleRequest(data)
  const requestPath = studioPath(`webhook/${encodeURIComponent(appId)}/${encodeURIComponent(nodeId)}`)
  const search = new URLSearchParams()
  for (const [name, value] of Object.entries(sample.query)) search.append(name, String(value))
  const requestUrl = search.toString() === '' ? requestPath : `${requestPath}?${search.toString()}`

  const headers = new Headers()
  for (const [name, value] of Object.entries(sample.headers)) {
    if (['content-type', 'content-length', 'host', 'connection'].includes(name.toLowerCase())) continue
    headers.set(name, value)
  }
  const hasBody = method !== 'GET' && method !== 'HEAD'
  let body: BodyInit | undefined
  if (hasBody) {
    if (contentType === 'multipart/form-data') {
      const form = new FormData()
      if (isJsonObject(sample.body)) {
        for (const [name, value] of Object.entries(sample.body)) {
          const param = (data.webhookBody ?? []).find((item) => item.name === name)
          const fileLike = param?.type === 'file'
            || (isJsonObject(value) && typeof value.filename === 'string' && typeof value.base64 === 'string')
          if (fileLike && isJsonObject(value)) {
            const bytes = base64ToBytes(typeof value.base64 === 'string' ? value.base64 : '')
            form.append(
              name,
              new File(
                [bytes],
                typeof value.filename === 'string' ? value.filename : 'sample.bin',
                { type: typeof value.contentType === 'string' ? value.contentType : 'application/octet-stream' },
              ),
            )
          } else {
            form.append(name, typeof value === 'string' ? value : JSON.stringify(value))
          }
        }
      }
      body = form
    } else {
      headers.set('Content-Type', contentType)
      if (contentType === 'application/json') {
        body = JSON.stringify(sample.body)
      } else if (contentType === 'application/x-www-form-urlencoded') {
        const params = new URLSearchParams()
        if (isJsonObject(sample.body)) {
          for (const [name, value] of Object.entries(sample.body)) {
            params.append(name, typeof value === 'string' ? value : JSON.stringify(value))
          }
        }
        body = params
      } else if (contentType === 'text/plain') {
        body = String(sample.body)
      } else if (contentType === 'application/octet-stream') {
        if (isJsonObject(sample.body) && typeof sample.body.base64 === 'string') {
          body = base64ToBytes(sample.body.base64)
          if (typeof sample.body.filename === 'string') headers.set('x-filename', sample.body.filename)
        } else {
          body = String(sample.body)
        }
      } else {
        body = JSON.stringify(sample.body)
      }
    }
  } else if (contentType !== 'multipart/form-data') {
    headers.set('Content-Type', contentType)
  }
  const response = await fetch(requestUrl, {
    method,
    headers,
    body,
    credentials: 'same-origin',
  })
  const text = await response.text()
  return { status: response.status, statusText: response.statusText, body: text }
}

/**
 * Consume the Host NDJSON run stream. Every line is one StudioRunEvent; a
 * run-error event is surfaced as StudioApiError so callers can reuse errorText.
 */
async function callStudioStream(
  endpoint: string,
  args: Record<string, unknown>,
  onEvent: (event: StudioRunEvent) => void,
  timeoutMs = 600_000,
  externalSignal?: AbortSignal,
): Promise<void> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  const onExternalAbort = (): void => controller.abort()
  if (externalSignal) {
    if (externalSignal.aborted) controller.abort()
    else externalSignal.addEventListener('abort', onExternalAbort, { once: true })
  }
  try {
    let response: Response
    try {
      response = await fetch(studioPath(endpoint), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ args }),
        signal: controller.signal,
        credentials: 'same-origin',
      })
    } catch (error) {
      if (externalSignal?.aborted) throw new StudioApiError('运行已取消', 'RUN_CANCELLED')
      if (controller.signal.aborted) throw new StudioApiError('请求超时', 'TIMEOUT')
      throw new StudioApiError(`无法连接插件后端：${error instanceof Error ? error.message : String(error)}`, 'CONNECTION')
    }
    if (!response.ok) {
      let message = `HTTP ${response.status}`
      let code: string | undefined
      try {
        const payload = await response.json() as { error?: { message?: unknown; code?: unknown } }
        if (typeof payload.error?.message === 'string') message = payload.error.message
        if (typeof payload.error?.code === 'string') code = payload.error.code
      } catch { /* keep HTTP fallback */ }
      throw new StudioApiError(message, code)
    }
    const contentType = response.headers.get('content-type') ?? ''
    if (!contentType.includes('ndjson')) {
      let message = '运行接口未返回事件流'
      let code: string | undefined
      try {
        const payload = await response.json() as { error?: { message?: unknown; code?: unknown } }
        if (typeof payload.error?.message === 'string') message = payload.error.message
        if (typeof payload.error?.code === 'string') code = payload.error.code
      } catch { /* keep fallback */ }
      throw new StudioApiError(message, code ?? 'PARSE')
    }
    if (!response.body) throw new StudioApiError('响应没有可读流', 'PARSE')

    const reader = response.body.getReader()
    const decoder = new TextDecoder()
    let buffer = ''
    const handleLine = (line: string): void => {
      const trimmed = line.trim()
      if (trimmed === '') return
      let parsed: unknown
      try {
        parsed = JSON.parse(trimmed)
      } catch {
        throw new StudioApiError('事件流包含非法 JSON', 'PARSE')
      }
      if (parsed !== null && typeof parsed === 'object' && (parsed as { type?: unknown }).type === 'run-error') {
        const failure = (parsed as { error?: { message?: unknown; code?: unknown } }).error
        throw new StudioApiError(
          typeof failure?.message === 'string' ? failure.message : '运行失败',
          typeof failure?.code === 'string' ? failure.code : 'RUN_ERROR',
        )
      }
      onEvent(parsed as StudioRunEvent)
    }

    for (;;) {
      const { value, done } = await reader.read()
      if (done) break
      buffer += decoder.decode(value, { stream: true })
      let newline = buffer.indexOf('\n')
      while (newline >= 0) {
        const line = buffer.slice(0, newline)
        buffer = buffer.slice(newline + 1)
        handleLine(line)
        newline = buffer.indexOf('\n')
      }
    }
    buffer += decoder.decode()
    if (buffer.trim() !== '') handleLine(buffer)
  } catch (error) {
    if (externalSignal?.aborted) throw new StudioApiError('运行已取消', 'RUN_CANCELLED')
    if (controller.signal.aborted) throw new StudioApiError('请求超时', 'TIMEOUT')
    throw error
  } finally {
    clearTimeout(timer)
    externalSignal?.removeEventListener('abort', onExternalAbort)
  }
}

function formatRunTime(value: string): string {
  try {
    const date = new Date(value)
    if (Number.isNaN(date.getTime())) return value
    const sameDay = date.toDateString() === new Date().toDateString()
    return sameDay ? date.toLocaleTimeString() : date.toLocaleString()
  } catch {
    return value
  }
}

function formatDuration(ms: number): string {
  if (!Number.isFinite(ms) || ms < 0) return '—'
  if (ms < 1000) return `${Math.round(ms)} ms`
  return `${(ms / 1000).toFixed(ms < 10_000 ? 2 : 1)} s`
}

function formatRate(rate: number | null): string {
  return rate === null || !Number.isFinite(rate) ? '—' : `${(rate * 100).toFixed(1)}%`
}

function formatTokens(count: number): string {
  return new Intl.NumberFormat().format(Number.isFinite(count) ? count : 0)
}

function runPreview(run: StudioRunRecord): string {
  const raw = run.status === 'success'
    ? (run.result?.output || run.input || '')
    : (run.error?.message ?? '')
  const text = raw.replace(/\s+/g, ' ').trim()
  return text.length > 140 ? `${text.slice(0, 140)}…` : text
}

interface NodeLabels {
  start: string
  triggerSchedule: string
  triggerIntegration: string
  triggerWebhook: string
  llm: string
  end: string
  answer: string
  template: string
  ifElse: string
  assigner: string
  code: string
  http: string
  agent: string
  tool: string
  iteration: string
  loop: string
  loopEnd: string
  humanInput: string
  classifier: string
  extractor: string
  aggregator: string
  documentExtractor: string
  listOperator: string
  classLabel: string
  knowledge: string
  input: string
}

const NODE_ACCENTS: Record<StudioNodeKind, string> = {
  start: 'var(--dsw-alias-state-success-primary, #3aa675)',
  'trigger-schedule': 'var(--dsw-alias-state-warn-primary, #d99a2b)',
    'trigger-integration': 'var(--dsw-alias-button-info-fill, #4d7cff)',
    'trigger-webhook': 'var(--dsw-alias-brand-primary-new-colorprimary-new-color, #7a5cff)',
  end: 'var(--dsw-alias-state-idle-primary, #8b93a7)',
  answer: 'var(--dsw-alias-state-success-primary, #3aa675)',
  llm: 'var(--dsw-alias-button-info-fill, #4d7cff)',
  'template-transform': 'var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)',
  'if-else': 'var(--dsw-alias-state-warn-primary, #d99a2b)',
  'variable-assigner': 'var(--dsw-alias-state-success-primary, #3aa675)',
  code: 'var(--dsw-alias-button-info-fill, #4d7cff)',
  http: 'var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)',
  agent: 'var(--dsw-alias-button-info-fill, #4d7cff)',
  tool: 'var(--dsw-alias-state-warn-primary, #d99a2b)',
  iteration: 'var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)',
  loop: 'var(--dsw-alias-state-warn-primary, #d99a2b)',
  'loop-end': 'var(--dsw-alias-state-error-primary, #e5604d)',
  'human-input': 'var(--dsw-alias-state-warn-primary, #d99a2b)',
  'question-classifier': 'var(--dsw-alias-state-success-primary, #3aa675)',
  'parameter-extractor': 'var(--dsw-alias-state-warn-primary, #d99a2b)',
  'variable-aggregator': 'var(--dsw-alias-state-success-primary, #3aa675)',
  'document-extractor': 'var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)',
  'list-operator': 'var(--dsw-alias-button-info-fill, #4d7cff)',
  'knowledge-retrieval': 'var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d7cff)',
}

const NODE_TAGS: Record<StudioNodeKind, string> = {
  start: 'START',
  'trigger-schedule': 'SCHED',
    'trigger-integration': 'INTEG',
    'trigger-webhook': 'HOOK',
  end: 'OUT',
  answer: 'ANSWER',
  llm: 'LLM',
  'template-transform': 'TPL',
  'if-else': 'IF',
  'variable-assigner': 'VAR',
  code: 'CODE',
  http: 'HTTP',
  agent: 'AGENT',
  tool: 'TOOL',
  iteration: 'ITER',
  loop: 'LOOP',
  'loop-end': 'BREAK',
  'human-input': 'HUMAN',
  'question-classifier': 'QC',
  'parameter-extractor': 'PE',
  'variable-aggregator': 'AGG',
  'document-extractor': 'DOC',
  'list-operator': 'LIST',
  'knowledge-retrieval': 'KB',
}

function makeNode(
  kind: StudioNodeKind,
  position: { x: number; y: number },
  labels: NodeLabels,
  outputName = 'output',
): Node {
  const id = `node_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`
  let data: StudioNodeData
  if (kind === 'start') data = { kind, title: labels.start, input: labels.input }
  else if (kind === 'trigger-schedule') {
    const schedule = defaultScheduleSpec()
    data = {
      kind,
      title: labels.triggerSchedule,
      scheduleMode: schedule.mode,
      scheduleFrequency: schedule.frequency,
      scheduleCronExpression: schedule.cronExpression,
      scheduleVisualConfig: schedule.visualConfig,
      scheduleTimezone: schedule.timezone,
      scheduleEnabled: true,
    }
  }
  else if (kind === 'trigger-integration') {
    data = {
      kind,
      title: labels.triggerIntegration,
      integrationEventName: 'event.received',
      integrationEventLabel: '收到事件',
      integrationProviderName: '本地集成',
      integrationOutputSchema: JSON.stringify({
        type: 'object',
        properties: {
          message: { type: 'string', description: '事件消息' },
        },
      }, null, 2),
      integrationEventParameters: '{}',
      integrationEventConfigurations: '{}',
    }
  }
  else if (kind === 'trigger-webhook') {
    data = {
      kind,
      title: labels.triggerWebhook,
      webhookMethod: 'POST',
      webhookContentType: 'application/json',
      webhookHeaders: [],
      webhookParams: [],
      webhookBody: [],
      webhookAsyncMode: true,
      webhookStatusCode: 200,
      webhookResponseBody: '',
    }
  }
  else if (kind === 'llm') data = { kind, title: labels.llm, promptMessages: [{ role: 'user', text: '{{input}}' }] }
  else if (kind === 'template-transform') data = { kind, title: labels.template, template: '{{input}}' }
  else if (kind === 'if-else') {
    data = {
      kind,
      title: labels.ifElse,
      logic: 'and',
      conditions: [{ left: '{{input}}', operator: 'contains', right: '' }],
    }
  } else if (kind === 'variable-assigner') {
    data = {
      kind,
      title: labels.assigner,
      assignments: [{ name: 'var1', value: '{{input}}' }],
    }
  } else if (kind === 'code') {
    data = {
      kind,
      title: labels.code,
      language: 'python',
      code: 'def main(inputs):\n    return {"text": inputs.get("input", "")}\n',
    }
  } else if (kind === 'http') {
    data = {
      kind,
      title: labels.http,
      method: 'GET',
      url: 'https://example.com',
      headers: [],
      body: '',
      timeoutMs: 30000,
    }
  } else if (kind === 'agent' || kind === 'tool') {
    data = {
      kind,
      title: kind === 'agent' ? labels.agent : labels.tool,
      prompt: '{{input}}',
      systemPrompt: '',
      presetId: '',
      cwd: '',
      timeoutMs: 180000,
      ...(kind === 'tool' ? { allowedTools: [] } : {}),
    }
  } else if (kind === 'iteration') {
    data = {
      kind,
      title: labels.iteration,
      iteratorSource: '{{input}}',
      bodyOrder: [],
      outputNodeId: '',
      outputField: 'text',
      isParallel: false,
      parallelNums: 10,
      errorHandleMode: 'terminated',
      flattenOutput: true,
    }
  } else if (kind === 'loop') {
    data = {
      kind,
      title: labels.loop,
      loopCount: 10,
      loopVariables: [],
      breakConditions: [],
      breakLogic: 'and',
      bodyOrder: [],
    }
  } else if (kind === 'loop-end') {
    data = { kind, title: labels.loopEnd }
  } else if (kind === 'human-input') {
    data = {
      kind,
      title: labels.humanInput,
      formContent: '请填写以下内容：\n\n',
      humanInputs: [],
      humanActions: [{ id: 'submit', title: '提交', buttonStyle: 'primary' }],
      humanTimeout: STUDIO_HUMAN_INPUT_DEFAULT_TIMEOUT,
      humanTimeoutUnit: 'hour',
    }
  } else if (kind === 'question-classifier') {
    const label = labels.classLabel
    data = {
      kind,
      title: labels.classifier,
      query: '{{input}}',
      instruction: '',
      classes: [
        { id: 'class-1', name: `${label} 1`, label: `${label} 1` },
        { id: 'class-2', name: `${label} 2`, label: `${label} 2` },
      ],
    }
  } else if (kind === 'parameter-extractor') {
    data = {
      kind,
      title: labels.extractor,
      query: '{{input}}',
      instruction: '',
      parameters: [],
    }
  } else if (kind === 'variable-aggregator') {
    data = {
      kind,
      title: labels.aggregator,
      outputType: 'any',
      variables: [],
    }
  } else if (kind === 'document-extractor') {
    data = {
      kind,
      title: labels.documentExtractor,
      documentSource: '{{input}}',
    }
  } else if (kind === 'list-operator') {
    data = {
      kind,
      title: labels.listOperator,
      listSource: '{{input}}',
      listItemType: 'string',
      listFilter: { enabled: false, conditions: [] },
      listExtract: { enabled: false, serial: '1' },
      listOrder: { enabled: false, key: '', direction: 'asc' },
      listLimit: { enabled: false, size: 10 },
    }
  } else if (kind === 'answer') {
    data = { kind, title: labels.answer, answer: '{{input}}' }
  } else if (kind === 'knowledge-retrieval') {
    data = {
      kind,
      title: labels.knowledge,
      knowledgeBaseId: '',
      query: '{{input}}',
      topK: 3,
      scoreThreshold: 0,
    }
  } else if (kind === 'end') {
    data = {
      kind,
      title: labels.end,
      outputs: [{ name: outputName, value: '{{input}}', type: 'string' }],
    }
  } else {
    data = { kind, title: labels.end }
  }
  return { id, type: kind, position, data } as unknown as Node
}

function scheduleSpecOf(data: StudioNodeData): StudioScheduleSpec {
  const defaults = defaultScheduleSpec()
  return {
    mode: data.scheduleMode ?? defaults.mode,
    frequency: data.scheduleFrequency ?? defaults.frequency,
    cronExpression: data.scheduleCronExpression ?? defaults.cronExpression,
    visualConfig: data.scheduleVisualConfig ?? defaults.visualConfig,
    timezone: data.scheduleTimezone ?? defaults.timezone,
  }
}

function nodePreview(data: StudioNodeData): string {
  if (data.kind === 'start') return data.input?.trim() || '—'
  if (data.kind === 'trigger-schedule') {
    try {
      const spec = scheduleSpecOf(data)
      const cron = effectiveScheduleCron(spec)
      const next = nextCronOccurrences(cron, spec.timezone, Date.now(), 1)[0]
      let nextLabel = '—'
      if (next) {
        try {
          nextLabel = `下次 ${new Date(next).toLocaleString(undefined, { timeZone: spec.timezone })} (${spec.timezone})`
        } catch {
          nextLabel = `下次 ${next}`
        }
      }
      return `定时 · ${data.scheduleEnabled === false ? '已停用' : '已启用'} · ${cron}\n${nextLabel}`
    } catch {
      return '定时 · 计划无效'
    }
  }
  if (data.kind === 'trigger-integration') {
    const fields = integrationOutputFieldNames(data.integrationOutputSchema)
    return `集成 · ${data.integrationEventName?.trim() || '未命名事件'}\n${fields.length > 0 ? `输出 ${fields.join(' / ')}` : '未声明输出字段'}`
  }
  if (data.kind === 'trigger-webhook') {
    const fields = webhookOutputFieldNames(data)
    return `Webhook · ${data.webhookMethod ?? 'POST'} · ${data.webhookContentType ?? 'application/json'}\n字段 ${fields.join(' / ')}`
  }
  if (data.kind === 'end') {
    const outputs = data.outputs ?? []
    return outputs.length > 0 ? outputs.map((item) => `${item.name} = ${item.value}`).join('\n') : '—'
  }
  if (data.kind === 'answer') return data.answer?.trim() || '{{input}}'
  if (data.kind === 'question-classifier') {
    const classes = data.classes ?? []
    return classes.map((item) => item.label || item.name).join(' / ') || '—'
  }
  if (data.kind === 'parameter-extractor') {
    const parameters = data.parameters ?? []
    return parameters.length > 0 ? parameters.map((item) => `${item.name}: ${item.type}`).join(' · ') : '—'
  }
  if (data.kind === 'variable-aggregator') {
    if (data.advancedSettings?.groupEnabled === true) {
      return data.advancedSettings.groups.map((group) => group.groupName).join(' / ') || '—'
    }
    return (data.variables ?? []).join(' | ') || '—'
  }
  if (data.kind === 'document-extractor') return data.documentSource?.trim() || '{{input}}'
  if (data.kind === 'list-operator') {
    const parts = [data.listSource?.trim() || '{{input}}']
    if (data.listFilter?.enabled) parts.push(`filter ${data.listFilter.conditions.length}`)
    if (data.listExtract?.enabled) parts.push(`#${data.listExtract.serial}`)
    if (data.listOrder?.enabled) parts.push(data.listOrder.direction === 'desc' ? 'sort ↓' : 'sort ↑')
    if (data.listLimit?.enabled) parts.push(`top ${data.listLimit.size}`)
    return parts.join(' · ')
  }
  if (data.kind === 'template-transform') return data.template?.trim() || '{{input}}'
  if (data.kind === 'if-else') {
    const conditions = data.conditions ?? []
    const first = conditions[0]
    const summary = first ? `${first.left} ${first.operator} ${first.right}`.trim() : ''
    return `IF / ELSE · ${data.logic === 'or' ? 'OR' : 'AND'}${conditions.length > 1 ? ` × ${conditions.length}` : ''}${summary ? `\n${summary}` : ''}`
  }
  if (data.kind === 'variable-assigner') {
    const assignments = data.assignments ?? []
    return assignments.length > 0 ? assignments.map((item) => `${item.name} = ${item.value}`).join('\n') : '—'
  }
  if (data.kind === 'code') {
    const language = data.language === 'javascript' ? 'JavaScript' : 'Python'
    const firstLine = (data.code ?? '').split('\n').find((line) => line.trim() !== '') ?? ''
    return firstLine ? `${language} · ${firstLine.trim()}` : language
  }
  if (data.kind === 'http') {
    return `${data.method ?? 'GET'} ${data.url ?? ''}`.trim()
  }
  if (data.kind === 'agent' || data.kind === 'tool') {
    const label = data.kind === 'tool' ? '工具 · Agent 桥接' : 'Agent'
    const hints = data.kind === 'tool' ? (data.allowedTools ?? []) : []
    const hintLine = hints.length > 0
      ? `\n提示工具：${hints.slice(0, 4).join('、')}${hints.length > 4 ? ' 等' : ''}`
      : ''
    return `${label} · ${data.presetId || 'standard'}\n${data.prompt?.trim() || '{{input}}'}${hintLine}`
  }
  if (data.kind === 'iteration') {
    const stepCount = data.bodyOrder?.length ?? 0
    const mode = data.isParallel ? `并行 ${data.parallelNums ?? 10}` : '串行'
    return `迭代 · ${stepCount} 步 · ${mode}\n${data.iteratorSource?.trim() || '{{input}}'}`
  }
  if (data.kind === 'loop') {
    const variables = data.loopVariables ?? []
    const breaks = data.breakConditions ?? []
    return `循环 · 最多 ${data.loopCount ?? 10} 轮 · ${variables.length} 变量 · ${breaks.length} 条件\n${variables.map((item) => `${item.label}=${item.valueType === 'variable' ? item.value : item.value || '—'}`).join(' · ') || '无循环变量'}`
  }
  if (data.kind === 'loop-end') return '跳出当前循环'
  if (data.kind === 'human-input') {
    const fields = data.humanInputs ?? []
    const actions = data.humanActions ?? []
    return `人工介入 · ${fields.length} 字段 · ${actions.length} 动作\n${actions.map((item) => item.title || item.id).join(' / ') || '—'}`
  }
  if (data.kind === 'llm') {
    const messages = effectiveLlmPromptMessages(data)
    const lastUserMessage = [...messages].reverse().find((message) => message.role === 'user')
    const lastUser = lastUserMessage
      ? lastUserMessage.editionType === 'jinja2'
        ? `Jinja2 · ${(lastUserMessage.jinja2Text ?? '').trim() || '—'}`
        : lastUserMessage.text.trim() || '{{input}}'
      : '{{input}}'
    const model = data.provider && data.model ? `${data.provider} / ${data.model}` : ''
    return model ? `${model}\n${lastUser}` : lastUser
  }
  if (data.kind === 'knowledge-retrieval') {
    return `知识检索${data.knowledgeBaseId ? '' : '（未选择知识库）'}\n${data.query?.trim() || '{{input}}'}\nTop K ${data.topK ?? 3}`
  }
  const model = data.provider && data.model ? `${data.provider} / ${data.model}` : ''
  const prompt = data.prompt?.trim() || '{{input}}'
  return model ? `${model}\n${prompt}` : prompt
}

type StructuredFieldType = 'string' | 'number' | 'integer' | 'boolean' | 'object' | 'array' | 'enum'

const STRUCTURED_FIELD_TYPES: readonly StructuredFieldType[] = [
  'string', 'number', 'integer', 'boolean', 'object', 'array', 'enum',
]

interface StructuredSchemaField {
  name: string
  type: StructuredFieldType
  description: string
  required: boolean
  enumText: string
  raw: Record<string, unknown>
}

function isSchemaObject(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function structuredFieldTypeOf(raw: Record<string, unknown>): StructuredFieldType {
  if (Array.isArray(raw.enum)) return 'enum'
  const type = raw.type
  if (type === 'number' || type === 'integer' || type === 'boolean' || type === 'object' || type === 'array') return type
  if (type === 'enum') return 'enum'
  return 'string'
}

function enumTextFor(values: unknown[]): string {
  return values.map((value) => typeof value === 'string' ? value : JSON.stringify(value)).join(', ')
}

function parseEnumText(text: string): unknown[] {
  return text.split(',')
    .map((part) => part.trim())
    .filter((part) => part !== '')
    .map((part) => {
      try {
        return JSON.parse(part)
      } catch {
        return part
      }
    })
}

function readSchemaFields(schemaText: string): {
  root?: Record<string, unknown>
  fields?: StructuredSchemaField[]
  error?: 'empty' | 'invalid'
} {
  if (schemaText.trim() === '') return { error: 'empty' }
  let parsed: unknown
  try {
    parsed = JSON.parse(schemaText)
  } catch {
    return { error: 'invalid' }
  }
  if (!isSchemaObject(parsed) || parsed.type !== 'object') return { error: 'invalid' }
  const properties = parsed.properties === undefined ? {} : parsed.properties
  if (!isSchemaObject(properties)) return { error: 'invalid' }
  const requiredSet = new Set(
    Array.isArray(parsed.required)
      ? parsed.required.filter((item): item is string => typeof item === 'string')
      : [],
  )
  const fields: StructuredSchemaField[] = []
  for (const [name, raw] of Object.entries(properties)) {
    if (!isSchemaObject(raw)) return { error: 'invalid' }
    const type = structuredFieldTypeOf(raw)
    fields.push({
      name,
      type,
      description: typeof raw.description === 'string' ? raw.description : '',
      required: requiredSet.has(name),
      enumText: type === 'enum' && Array.isArray(raw.enum) ? enumTextFor(raw.enum) : '',
      raw,
    })
  }
  return { root: parsed, fields }
}

function writeSchemaFields(root: Record<string, unknown>, fields: StructuredSchemaField[]): string {
  const properties: Record<string, unknown> = {}
  const required: string[] = []
  for (const field of fields) {
    if (field.name === '') continue
    properties[field.name] = field.raw
    if (field.required) required.push(field.name)
  }
  const next = { ...root, type: 'object', properties, required }
  return JSON.stringify(next, null, 2)
}

function schemaRawForType(raw: Record<string, unknown>, type: StructuredFieldType): Record<string, unknown> {
  const next: Record<string, unknown> = { ...raw }
  if (type === 'enum') {
    delete next.type
    delete next.properties
    delete next.items
    next.enum = Array.isArray(next.enum) && next.enum.length > 0 ? next.enum : ['value']
    return next
  }
  delete next.enum
  next.type = type
  if (type === 'object') {
    if (!isSchemaObject(next.properties)) next.properties = {}
    delete next.items
  } else if (type === 'array') {
    if (!isSchemaObject(next.items)) next.items = { type: 'string' }
    delete next.properties
  } else {
    delete next.properties
    delete next.items
  }
  return next
}

interface SchemaFieldRowProps {
  field: StructuredSchemaField
  allNames: string[]
  index: number
  onRename: (index: number, name: string) => void
  onTypeChange: (index: number, type: StructuredFieldType) => void
  onRequiredChange: (index: number, required: boolean) => void
  onDescriptionChange: (index: number, description: string) => void
  onEnumChange: (index: number, values: unknown[]) => void
  onRemove: (index: number) => void
  t: (key: any) => string
}

function SchemaFieldRow({
  field,
  allNames,
  index,
  onRename,
  onTypeChange,
  onRequiredChange,
  onDescriptionChange,
  onEnumChange,
  onRemove,
  t,
}: SchemaFieldRowProps) {
  const [nameDraft, setNameDraft] = useState(field.name)
  const [descriptionDraft, setDescriptionDraft] = useState(field.description)
  const [enumDraft, setEnumDraft] = useState(field.enumText)

  useEffect(() => { setNameDraft(field.name) }, [field.name])
  useEffect(() => { setDescriptionDraft(field.description) }, [field.description])
  useEffect(() => { setEnumDraft(field.enumText) }, [field.enumText])

  const commitName = (): void => {
    const next = nameDraft.trim()
    if (next === field.name) {
      setNameDraft(field.name)
      return
    }
    if (next === '' || allNames.some((name) => name === next)) {
      setNameDraft(field.name)
      return
    }
    onRename(index, next)
  }
  const commitDescription = (): void => {
    const next = descriptionDraft.trim()
    if (next === field.description) return
    onDescriptionChange(index, next)
  }
  const commitEnum = (): void => {
    const values = parseEnumText(enumDraft)
    if (values.length === 0) {
      setEnumDraft(field.enumText)
      return
    }
    if (enumTextFor(values) === field.enumText) return
    onEnumChange(index, values)
  }
  const commitOnEnter = (commit: () => void) => (event: React.KeyboardEvent<HTMLInputElement>): void => {
    if (event.key === 'Enter') {
      event.preventDefault()
      commit()
    }
  }

  return (
    <div className="wfc-schema-row">
      <div className="wfc-schema-row-main">
        <input
          value={nameDraft}
          onChange={(event) => setNameDraft(event.target.value)}
          onBlur={commitName}
          onKeyDown={commitOnEnter(commitName)}
          placeholder={t('inspector.schemaFieldName')}
          aria-label={t('inspector.schemaFieldName')}
          spellCheck={false}
        />
        <select
          value={field.type}
          onChange={(event) => onTypeChange(index, event.target.value as StructuredFieldType)}
          aria-label={t('inspector.schemaFieldType')}
        >
          {STRUCTURED_FIELD_TYPES.map((type) => <option key={type} value={type}>{type}</option>)}
        </select>
        <button
          type="button"
          className="wfc-btn is-ghost wfc-schema-remove"
          onClick={() => onRemove(index)}
          title={t('inspector.schemaRemoveField')}
        >
          {t('inspector.schemaRemoveField')}
        </button>
      </div>
      <div className="wfc-schema-row-sub">
        <label className="wfc-schema-required">
          <input
            type="checkbox"
            checked={field.required}
            onChange={(event) => onRequiredChange(index, event.target.checked)}
          />
          <span>{t('inspector.schemaFieldRequired')}</span>
        </label>
        <input
          className="wfc-schema-desc"
          value={descriptionDraft}
          onChange={(event) => setDescriptionDraft(event.target.value)}
          onBlur={commitDescription}
          onKeyDown={commitOnEnter(commitDescription)}
          placeholder={t('inspector.schemaFieldDescription')}
          aria-label={t('inspector.schemaFieldDescription')}
          spellCheck={false}
        />
      </div>
      {field.type === 'enum' && (
        <input
          className="wfc-schema-enum"
          value={enumDraft}
          onChange={(event) => setEnumDraft(event.target.value)}
          onBlur={commitEnum}
          onKeyDown={commitOnEnter(commitEnum)}
          placeholder={t('inspector.schemaFieldEnumValues')}
          aria-label={t('inspector.schemaFieldEnumValues')}
          spellCheck={false}
        />
      )}
    </div>
  )
}

function SchemaFieldsEditor({
  schemaText,
  onChange,
  t,
}: {
  schemaText: string
  onChange: (next: string) => void
  t: (key: any) => string
}) {
  const parsed = useMemo(() => readSchemaFields(schemaText), [schemaText])
  if (parsed.error === 'empty') return <p className="wfc-schema-unsupported">{t('inspector.schemaEmpty')}</p>
  if (parsed.error !== undefined || !parsed.root || !parsed.fields) {
    return <p className="wfc-schema-unsupported">{t('inspector.schemaFieldsUnsupported')}</p>
  }
  const root = parsed.root
  const fields = parsed.fields
  const allNames = fields.map((field) => field.name)
  const apply = (next: StructuredSchemaField[]): void => { onChange(writeSchemaFields(root, next)) }

  const addField = (): void => {
    let index = fields.length + 1
    let name = `field${index}`
    while (allNames.includes(name)) {
      index += 1
      name = `field${index}`
    }
    apply([...fields, { name, type: 'string', description: '', required: false, enumText: '', raw: { type: 'string' } }])
  }
  const renameField = (index: number, name: string): void => {
    apply(fields.map((field, current) => current === index ? { ...field, name } : field))
  }
  const changeType = (index: number, type: StructuredFieldType): void => {
    apply(fields.map((field, current) => {
      if (current !== index) return field
      const raw = schemaRawForType(field.raw, type)
      return {
        ...field,
        type,
        raw,
        enumText: type === 'enum' ? enumTextFor(Array.isArray(raw.enum) ? raw.enum : []) : '',
      }
    }))
  }
  const changeRequired = (index: number, required: boolean): void => {
    apply(fields.map((field, current) => current === index ? { ...field, required } : field))
  }
  const changeDescription = (index: number, description: string): void => {
    apply(fields.map((field, current) => {
      if (current !== index) return field
      const raw = { ...field.raw }
      if (description === '') delete raw.description
      else raw.description = description
      return { ...field, description, raw }
    }))
  }
  const changeEnum = (index: number, values: unknown[]): void => {
    apply(fields.map((field, current) => {
      if (current !== index) return field
      const raw = { ...field.raw, enum: values }
      return { ...field, raw, enumText: enumTextFor(values) }
    }))
  }
  const removeField = (index: number): void => {
    apply(fields.filter((_, current) => current !== index))
  }

  return (
    <div className="wfc-schema-editor">
      {fields.map((field, index) => (
        <SchemaFieldRow
          key={field.name}
          field={field}
          allNames={allNames}
          index={index}
          onRename={renameField}
          onTypeChange={changeType}
          onRequiredChange={changeRequired}
          onDescriptionChange={changeDescription}
          onEnumChange={changeEnum}
          onRemove={removeField}
          t={t}
        />
      ))}
      <div className="wfc-msg-add">
        <button type="button" className="wfc-btn is-ghost" onClick={addField}>{t('inspector.schemaAddField')}</button>
      </div>
    </div>
  )
}

/** Branch edges get semantic colors; ordinary 'out' edges keep the stylesheet color. */
function edgeStyleFor(sourceHandle?: string | null): React.CSSProperties | undefined {
  if (sourceHandle === 'true') return { stroke: 'var(--dsw-alias-state-success-primary, #3aa675)' }
  if (sourceHandle === 'false') return { stroke: 'var(--dsw-alias-state-error-primary, #e5604d)' }
  if (sourceHandle === 'fail-branch') {
    return { stroke: 'var(--dsw-alias-state-warning-primary, #e59a3a)', strokeDasharray: '6 4' }
  }
  return undefined
}

interface GraphSnapshot {
  name: string
  nodes: any[]
  edges: any[]
  environmentVariables: StudioEnvironmentVariable[]
}

function snapshotOf(
  name: string,
  nodes: any[],
  edges: any[],
  environmentVariables: StudioEnvironmentVariable[],
): GraphSnapshot {
  return {
    name,
    nodes: nodes.map((node) => ({
      id: String(node.id),
      type: (node.data as unknown as StudioNodeData).kind,
      position: { x: node.position?.x ?? 0, y: node.position?.y ?? 0 },
      data: JSON.parse(JSON.stringify(node.data ?? {})),
      ...(node.containerId ? { containerId: String(node.containerId) } : {}),
    })),
    edges: edges.map((edge) => ({
      id: String(edge.id),
      source: String(edge.source),
      target: String(edge.target),
      sourceHandle: typeof edge.sourceHandle === 'string' ? edge.sourceHandle : null,
      targetHandle: typeof edge.targetHandle === 'string' ? edge.targetHandle : null,
    })),
    environmentVariables: JSON.parse(JSON.stringify(environmentVariables ?? [])),
  }
}

function snapshotKey(snapshot: GraphSnapshot): string {
  return JSON.stringify(snapshot)
}

function StudioNodeView({ id, data, selected }: NodeProps) {
  const d = data as unknown as StudioNodeData
  const runMarks = useContext(RunMarksContext)
  const runMark = runMarks[id]
  const updateNodeInternals = useUpdateNodeInternals()
  const branchSignature = d.kind === 'question-classifier'
    ? (d.classes ?? []).map((item) => item.id).join('|')
    : d.kind === 'human-input'
      ? (d.humanActions ?? []).map((item) => item.id).join('|')
      : ''
  useEffect(() => {
    updateNodeInternals(id)
  }, [branchSignature, id, updateNodeInternals])
  const accent = NODE_ACCENTS[d.kind] ?? 'var(--dsw-alias-state-idle-primary, #8b93a7)'
  const tag = NODE_TAGS[d.kind] ?? 'NODE'
  const preview = nodePreview(d)
  return (
    <div
      className={`wfc-node wfc-node-${d.kind}${selected ? ' is-selected' : ''}${runMark ? ` is-${runMark}` : ''}`}
      style={{ ['--node-accent' as string]: accent } as React.CSSProperties}
    >
      {!isRootNodeKind(d.kind) && <Handle type="target" position={Position.Left} id="in" className="wfc-handle" />}
      <div className="wfc-node-head">
        <span className="wfc-node-badge">{tag}</span>
        <span className="wfc-node-title">{d.title}</span>
        {runMark && (
          <span className={`wfc-node-runmark is-${runMark}`} aria-hidden="true">
            {runMark === 'done' ? '✓' : runMark === 'error' ? '!' : runMark === 'waiting' ? '…' : ''}
          </span>
        )}
      </div>
      <div className="wfc-node-body">{preview}</div>
      {d.kind === 'if-else' && (
        <div className="wfc-branch-labels" aria-hidden="true">
          <span className="wfc-branch-label is-true">true</span>
          <span className="wfc-branch-label is-false">false</span>
        </div>
      )}
      {d.kind === 'question-classifier' && (
        <div className="wfc-class-branches">
          {(d.classes ?? []).map((item, index) => (
            <div className="wfc-class-branch" key={item.id}>
              <span className="wfc-branch-label">{item.label || `CLASS ${index + 1}`}</span>
              <Handle type="source" position={Position.Right} id={item.id} className="wfc-handle wfc-handle-class" />
            </div>
          ))}
        </div>
      )}
      {d.kind === 'human-input' && (
        <div className="wfc-class-branches">
          {(d.humanActions ?? []).map((item, index) => (
            <div className="wfc-class-branch" key={item.id}>
              <span className="wfc-branch-label">{item.title || item.id || `ACTION ${index + 1}`}</span>
              <Handle type="source" position={Position.Right} id={item.id} className="wfc-handle wfc-handle-class" />
            </div>
          ))}
        </div>
      )}
      {d.kind === 'if-else' ? (
        <>
          <Handle type="source" position={Position.Right} id="true" className="wfc-handle wfc-handle-true" />
          <Handle type="source" position={Position.Right} id="false" className="wfc-handle wfc-handle-false" />
        </>
      ) : d.kind === 'question-classifier' || d.kind === 'human-input' ? (
        null
      ) : d.kind !== 'end' && d.kind !== 'answer' ? (
        <Handle type="source" position={Position.Right} id="out" className="wfc-handle" />
      ) : null}
      {d.errorStrategy === 'fail-branch' && d.kind !== 'end' && d.kind !== 'answer' && (
        <>
          <Handle type="source" position={Position.Bottom} id="fail-branch" className="wfc-handle wfc-handle-error" />
          <span className="wfc-fail-branch-label" aria-hidden="true">error</span>
        </>
      )}
    </div>
  )
}

const nodeTypes = {
    start: StudioNodeView,
    'trigger-schedule': StudioNodeView,
    'trigger-integration': StudioNodeView,
    'trigger-webhook': StudioNodeView,
    llm: StudioNodeView,
  end: StudioNodeView,
  answer: StudioNodeView,
  'template-transform': StudioNodeView,
  'if-else': StudioNodeView,
  'variable-assigner': StudioNodeView,
  code: StudioNodeView,
  http: StudioNodeView,
  agent: StudioNodeView,
  tool: StudioNodeView,
  iteration: StudioNodeView,
  loop: StudioNodeView,
  'loop-end': StudioNodeView,
  'human-input': StudioNodeView,
  'question-classifier': StudioNodeView,
  'parameter-extractor': StudioNodeView,
  'variable-aggregator': StudioNodeView,
  'document-extractor': StudioNodeView,
  'list-operator': StudioNodeView,
  'knowledge-retrieval': StudioNodeView,
} satisfies Record<StudioNodeKind, typeof StudioNodeView>

function useLocaleTick(locale: { subscribe?: (listener: () => void) => () => void } | undefined): number {
  const [tick, setTick] = useState(0)
  useEffect(() => {
    if (!locale || typeof locale.subscribe !== 'function') return
    return locale.subscribe(() => setTick((value) => value + 1))
  }, [locale])
  return tick
}

interface StudioPageProps {
  locale: {
    bind(ns: string): (key: string) => unknown
    subscribe?: (listener: () => void) => () => void
  }
}

function StudioPage({ locale }: StudioPageProps) {
  const tick = useLocaleTick(locale)
  const t = useCallback((key: keyof typeof zh): string => {
    try {
      const value = locale.bind(NS)(key)
      if (typeof value === 'string') return value
    } catch {
      // fall through to the built-in dictionary
    }
    return key in zh ? zh[key] : key
  }, [locale, tick])

  const [name, setName] = useState('')
  const [apps, setApps] = useState<AppSummary[]>([])
  const [currentId, setCurrentId] = useState('default')
  const [nodes, setNodes, onNodesChange] = useNodesState<any>([])
  const [edges, setEdges, onEdgesChange] = useEdgesState<any>([])
  const [environmentVariables, setEnvironmentVariables] = useState<StudioEnvironmentVariable[]>([])
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [hydrated, setHydrated] = useState(false)
  const [busy, setBusy] = useState<'load' | 'save' | 'run' | null>(null)
  const [dirty, setDirty] = useState(false)
  const [savedAt, setSavedAt] = useState<string | null>(null)
  const [model, setModel] = useState<ModelSelection | null>(null)
  const [modelOptions, setModelOptions] = useState<ModelOption[]>([])
  const [toolOptions, setToolOptions] = useState<ToolCatalogEntry[]>([])
  const [llmSchemaTab, setLlmSchemaTab] = useState<'fields' | 'json' | 'ai'>('fields')
  const [llmAiDescription, setLlmAiDescription] = useState('')
  const [llmAiBusy, setLlmAiBusy] = useState(false)
  const [llmAiError, setLlmAiError] = useState<string | null>(null)
  const selectedIdRef = useRef<string | null>(selectedId)
  const [warning, setWarning] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [runResult, setRunResult] = useState<StudioRunResult | null>(null)
  const [liveRun, setLiveRun] = useState<LiveRunState | null>(null)
  const [humanPause, setHumanPause] = useState<StudioHumanInputPrompt | null>(null)
  const [humanValues, setHumanValues] = useState<Record<string, string>>({})
  const [humanPendingCount, setHumanPendingCount] = useState(0)
  const [humanSubmitting, setHumanSubmitting] = useState(false)
  const [integrationBusy, setIntegrationBusy] = useState(false)
  const [webhookBusy, setWebhookBusy] = useState(false)
  const [webhookTestResult, setWebhookTestResult] = useState<WebhookTestResult | null>(null)
  const [history, setHistory] = useState<StudioRunRecord[]>([])
  const [historyOpen, setHistoryOpen] = useState(false)
  const [historyBusy, setHistoryBusy] = useState(false)
  const [viewingHistoryId, setViewingHistoryId] = useState<string | null>(null)
  const [previewTarget, setPreviewTarget] = useState<{ nodeId: string; title: string; kind: 'to' | 'single' } | null>(null)
  const [runMarks, setRunMarks] = useState<Record<string, RunMark>>({})
  const [singleOpen, setSingleOpen] = useState(false)
  const [singleInput, setSingleInput] = useState('')
  const [envOpen, setEnvOpen] = useState(false)
  const [envEditingId, setEnvEditingId] = useState<string | null>(null)
  const [monitorOpen, setMonitorOpen] = useState(false)
  const [monitor, setMonitor] = useState<MonitorStats | null>(null)
  const [monitorLoading, setMonitorLoading] = useState(false)
  const [monitorError, setMonitorError] = useState<string | null>(null)
  const [kbOpen, setKbOpen] = useState(false)
  const [kbBases, setKbBases] = useState<KnowledgeBaseSummary[]>([])
  const [kbSelectedId, setKbSelectedId] = useState<string | null>(null)
  const [kbDetail, setKbDetail] = useState<KnowledgeBaseDetail | null>(null)
  const [kbLoading, setKbLoading] = useState(false)
  const [kbDetailLoading, setKbDetailLoading] = useState(false)
  const [kbBusy, setKbBusy] = useState<string | null>(null)
  const [kbError, setKbError] = useState<string | null>(null)
  const [kbNewName, setKbNewName] = useState('')
  const [kbNewDesc, setKbNewDesc] = useState('')
  const [kbDocTitle, setKbDocTitle] = useState('')
  const [kbDocText, setKbDocText] = useState('')
  const [kbQuery, setKbQuery] = useState('')
  const [kbTopK, setKbTopK] = useState(3)
  const [kbResult, setKbResult] = useState<KnowledgeQueryResult | null>(null)
  const [kbOptions, setKbOptions] = useState<KnowledgeBaseSummary[]>([])
  const kbResultRef = useRef<HTMLDivElement | null>(null)
  const kbFileInputRef = useRef<HTMLInputElement | null>(null)
  const [status, setStatus] = useState('')
  const { fitView, screenToFlowPosition } = useReactFlow()
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const runAbortRef = useRef<AbortController | null>(null)
  const historyRef = useRef<{ past: GraphSnapshot[]; future: GraphSnapshot[]; current: GraphSnapshot | null }>({
    past: [],
    future: [],
    current: null,
  })
  const historyTimerRef = useRef<number | null>(null)
  const [, setHistoryVersion] = useState(0)

  const applyWorkflow = useCallback((workflow: StudioWorkflow) => {
    const nextName = workflow.app?.name || '新工作流'
    setName(nextName)
    const nextNodes = (workflow.workflow?.graph?.nodes ?? []).map((node) => ({
      id: node.id,
      type: node.type,
      position: node.position,
      data: { ...node.data },
      ...(node.containerId ? { containerId: node.containerId } : {}),
    }))
    const nextEdges = (workflow.workflow?.graph?.edges ?? []).map((edge) => ({
      id: edge.id,
      source: edge.source,
      target: edge.target,
      sourceHandle: edge.sourceHandle ?? 'out',
      targetHandle: edge.targetHandle ?? 'in',
      ...(edgeStyleFor(edge.sourceHandle) ? { style: edgeStyleFor(edge.sourceHandle) } : {}),
    }))
    const nextEnvironmentVariables = JSON.parse(JSON.stringify(workflow.workflow?.environmentVariables ?? [])) as StudioEnvironmentVariable[]
    setNodes(nextNodes)
    setEdges(nextEdges)
    setEnvironmentVariables(nextEnvironmentVariables)
    if (historyTimerRef.current !== null) {
      window.clearTimeout(historyTimerRef.current)
      historyTimerRef.current = null
    }
    historyRef.current = {
      past: [],
      future: [],
      current: snapshotOf(nextName, nextNodes, nextEdges, nextEnvironmentVariables),
    }
    setHistoryVersion((value) => value + 1)
    setSelectedId(null)
    setRunResult(null)
    setLiveRun(null)
    setHumanPause(null)
    setHumanValues({})
    setHumanPendingCount(0)
    setHistoryOpen(false)
    setViewingHistoryId(null)
    setPreviewTarget(null)
    setRunMarks({})
    setError(null)
    window.setTimeout(() => {
      try { fitView({ padding: 0.25, duration: 200 }) } catch { /* node not mounted yet */ }
    }, 80)
  }, [fitView, setEdges, setNodes])

  useEffect(() => {
    let alive = true
    setBusy('load')
    setStatus(t('status.loading'))
    callStudio<BootstrapPayload>('bootstrap', {}, 60_000)
      .then((payload) => {
        if (!alive) return
        applyWorkflow(payload.workflow)
        const payloadApps = payload.apps ?? [{
          id: payload.activeId ?? payload.appId ?? 'default',
          name: payload.workflow.app?.name || '新工作流',
          createdAt: null,
          updatedAt: payload.savedAt,
        }]
        setApps(payloadApps)
        setCurrentId(payload.activeId ?? payload.appId ?? payloadApps[0]?.id ?? 'default')
        setSavedAt(payload.savedAt)
        setModel(payload.model)
        setModelOptions(payload.models ?? [])
        setToolOptions(payload.tools ?? [])
        setWarning(payload.warning ?? null)
        setDirty(false)
        setHydrated(true)
        setStatus('')
      })
      .catch((reason: unknown) => {
        if (!alive) return
        // Keep the editor usable even when the host route is unavailable.
        applyWorkflow(defaultWorkflow())
        setApps([{ id: 'default', name: t('toolbar.untitled'), createdAt: null, updatedAt: null }])
        setCurrentId('default')
        setModelOptions([])
        setHydrated(true)
        setError(reason instanceof Error ? reason.message : String(reason))
        setStatus('')
      })
      .finally(() => {
        if (alive) setBusy(null)
      })
    return () => { alive = false }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const markDirty = useCallback(() => setDirty(true), [])

  const handleNodesChange = useCallback((changes: any[]) => {
    onNodesChange(changes)
    if (changes.some((change) => change?.type === 'position' || change?.type === 'add' || change?.type === 'remove' || change?.type === 'replace')) {
      markDirty()
    }
  }, [markDirty, onNodesChange])

  const handleEdgesChange = useCallback((changes: any[]) => {
    onEdgesChange(changes)
    if (changes.some((change) => change?.type === 'add' || change?.type === 'remove' || change?.type === 'replace')) {
      markDirty()
    }
  }, [markDirty, onEdgesChange])

  const onConnect = useCallback((connection: Connection) => {
    const style = edgeStyleFor(connection.sourceHandle)
    setEdges((eds) => addEdge({
      ...connection,
      id: `edge_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
      sourceHandle: connection.sourceHandle ?? 'out',
      targetHandle: connection.targetHandle ?? 'in',
      ...(style ? { style } : {}),
    }, eds))
    markDirty()
  }, [markDirty, setEdges])

  const addNode = useCallback((kind: StudioNodeKind, position: { x: number; y: number }) => {
    const takenOutputNames = new Set<string>()
    for (const item of nodes) {
      const data = item.data as unknown as StudioNodeData
      for (const output of data.outputs ?? []) takenOutputNames.add(output.name)
    }
    const outputName = sanitizeModelVariableName('output', takenOutputNames, 'output')
    const node = makeNode(kind, position, {
      start: t('palette.start'),
      triggerSchedule: t('palette.triggerSchedule'),
      triggerIntegration: t('palette.triggerIntegration'),
      triggerWebhook: t('palette.triggerWebhook'),
      llm: t('palette.llm'),
      end: t('palette.end'),
      answer: t('palette.answer'),
      template: t('palette.template'),
      ifElse: t('palette.ifElse'),
      assigner: t('palette.assigner'),
      code: t('palette.code'),
      http: t('palette.http'),
      agent: t('palette.agent'),
      tool: t('palette.tool'),
      iteration: t('palette.iteration'),
      loop: t('palette.loop'),
      loopEnd: t('palette.loopEnd'),
      humanInput: t('palette.humanInput'),
      classifier: t('palette.questionClassifier'),
      extractor: t('palette.parameterExtractor'),
      aggregator: t('palette.aggregator'),
      documentExtractor: t('palette.documentExtractor'),
      listOperator: t('palette.listOperator'),
      classLabel: t('inspector.classifierDefaultLabel'),
      knowledge: t('palette.knowledge'),
      input: t('run.defaultInput'),
    }, outputName)
    setNodes((nds) => [...nds, node])
    setSelectedId(node.id)
    markDirty()
  }, [markDirty, nodes, setNodes, t])

  const onDrop = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    const kind = event.dataTransfer.getData(MIME_NODE) as StudioNodeKind
    if (!STUDIO_NODE_KINDS.includes(kind)) return
    const position = screenToFlowPosition({ x: event.clientX, y: event.clientY })
    addNode(kind, { x: position.x - 100, y: position.y - 36 })
  }, [addNode, screenToFlowPosition])

  const addNodeAtCenter = useCallback((kind: StudioNodeKind) => {
    const canvas = document.querySelector('.wfc-canvas') as HTMLElement | null
    const rect = canvas?.getBoundingClientRect()
    const center = rect
      ? screenToFlowPosition({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 })
      : { x: 240, y: 200 }
    addNode(kind, {
      x: center.x - 110 + Math.round((Math.random() - 0.5) * 40),
      y: center.y - 40 + Math.round((Math.random() - 0.5) * 30),
    })
  }, [addNode, screenToFlowPosition])

  const onDragOver = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
  }, [])

  const selectedNode = useMemo(
    () => (selectedId === null ? null : nodes.find((node) => node.id === selectedId) ?? null),
    [nodes, selectedId],
  )
  const selectedData = selectedNode ? (selectedNode.data as unknown as StudioNodeData) : null
  const selectedIterationParent = useMemo(
    () => (selectedNode?.containerId
      ? nodes.find((node) => node.id === selectedNode.containerId) ?? null
      : null),
    [nodes, selectedNode],
  )
  const selectedIterationParentData = selectedIterationParent
    ? (selectedIterationParent.data as unknown as StudioNodeData)
    : null
  // Iteration body children are edited through the iteration Inspector and are
  // intentionally not placed on the top-level React Flow canvas.
  const visibleNodes = useMemo(
    () => nodes.filter((node) => !node.containerId),
    [nodes],
  )
  const selectedLlmEnvVariable = (selectedData?.kind === 'llm' || selectedData?.kind === 'question-classifier' || selectedData?.kind === 'parameter-extractor')
    && selectedData.modelSelector?.[0] === 'env'
    ? environmentVariables.find((item) => item.name === selectedData.modelSelector![1])
    : undefined

  const copyVariable = useCallback(async (ref: string) => {
    try {
      await navigator.clipboard.writeText(ref)
      setStatus(`${t('inspector.copied')}${ref}`)
    } catch {
      setError(t('inspector.copyFailed'))
    }
  }, [t])

  const variableRefs = useMemo(() => {
    if (!selectedData) return []
    const templateKinds: StudioNodeData['kind'][] = ['llm', 'template-transform', 'if-else', 'variable-assigner', 'http', 'agent', 'tool', 'iteration', 'loop', 'human-input', 'question-classifier', 'parameter-extractor', 'variable-aggregator', 'document-extractor', 'list-operator', 'answer', 'end', 'knowledge-retrieval']
    if (!templateKinds.includes(selectedData.kind)) return []
    const selectedContainerId = selectedNode?.containerId
    const refs: Array<{ ref: string; label: string }> = [{ ref: '{{input}}', label: t('inspector.varInput') }]
    if (selectedData.kind === 'llm' && selectedData.context?.enabled) {
      refs.push({ ref: '{{#context#}}', label: t('inspector.context') })
    }
    for (const item of nodes) {
      if (item.id === selectedId) continue
      if (item.containerId) {
        if (!selectedContainerId || item.containerId !== selectedContainerId) continue
      }
      const data = item.data as unknown as StudioNodeData
      if (data.kind === 'end' || data.kind === 'answer') continue
      const title = data.title || String(item.id)
      refs.push({ ref: `{{#nodes.${item.id}.text#}}`, label: `${title} · text` })
      if (data.kind === 'start') refs.push({ ref: `{{#nodes.${item.id}.input#}}`, label: `${title} · input` })
      if (data.kind === 'if-else') refs.push({ ref: `{{#nodes.${item.id}.result#}}`, label: `${title} · result` })
      if (data.kind === 'question-classifier') {
        for (const field of ['class_name', 'class_label', 'class_id', 'usage']) {
          refs.push({ ref: `{{#nodes.${item.id}.${field}#}}`, label: `${title} · ${field}` })
        }
      }
      if (data.kind === 'parameter-extractor') {
        for (const parameter of data.parameters ?? []) {
          refs.push({ ref: `{{#nodes.${item.id}.${parameter.name}#}}`, label: `${title} · ${parameter.name}` })
        }
        for (const field of ['__is_success', '__reason', '__usage']) {
          refs.push({ ref: `{{#nodes.${item.id}.${field}#}}`, label: `${title} · ${field}` })
        }
      }
      if (data.kind === 'variable-aggregator') {
        if (data.advancedSettings?.groupEnabled === true) {
          for (const group of data.advancedSettings.groups) {
            refs.push({ ref: `{{#nodes.${item.id}.${group.groupName}.output#}}`, label: `${title} · ${group.groupName}.output` })
          }
        } else {
          refs.push({ ref: `{{#nodes.${item.id}.output#}}`, label: `${title} · output` })
        }
      }
      if (data.kind === 'document-extractor') {
        for (const field of ['count', 'filenames', 'extractor']) {
          refs.push({ ref: `{{#nodes.${item.id}.${field}#}}`, label: `${title} · ${field}` })
        }
      }
      if (data.kind === 'list-operator') {
        for (const field of ['result', 'first_record', 'last_record', 'count']) {
          refs.push({ ref: `{{#nodes.${item.id}.${field}#}}`, label: `${title} · ${field}` })
        }
      }
      if (data.kind === 'tool') {
        for (const field of [
          'sessionId', 'provider', 'model', 'steps', 'toolCalls', 'turnEndReason',
          'preset', 'inputTokens', 'outputTokens', 'totalTokens',
        ]) {
          refs.push({ ref: `{{#nodes.${item.id}.${field}#}}`, label: `${title} · ${field}` })
        }
      }
      if (data.kind === 'iteration') {
        for (const field of ['output', 'iteration_length', 'failed', 'succeeded']) {
          refs.push({ ref: `{{#nodes.${item.id}.${field}#}}`, label: `${title} · ${field}` })
        }
      }
      if (data.kind === 'loop') {
        for (const variable of data.loopVariables ?? []) {
          refs.push({ ref: `{{#nodes.${item.id}.${variable.label}#}}`, label: `${title} · ${variable.label}` })
        }
        for (const field of ['loop_round', 'loop_count', 'completed_reason', 'output']) {
          refs.push({ ref: `{{#nodes.${item.id}.${field}#}}`, label: `${title} · ${field}` })
        }
      }
      if (data.kind === 'human-input') {
        for (const field of data.humanInputs ?? []) {
          refs.push({ ref: `{{#nodes.${item.id}.${field.name}#}}`, label: `${title} · ${field.name}` })
        }
        for (const field of ['__action_id', '__action_value', '__rendered_content']) {
          refs.push({ ref: `{{#nodes.${item.id}.${field}#}}`, label: `${title} · ${field}` })
        }
      }
      if (data.kind === 'trigger-schedule') {
        for (const field of ['trigger_type', 'trigger_source', 'scheduled_at', 'triggered_at']) {
          refs.push({ ref: `{{#nodes.${item.id}.${field}#}}`, label: `${title} · ${field}` })
        }
      }
      if (data.kind === 'trigger-integration') {
        for (const field of integrationOutputFieldNames(data.integrationOutputSchema)) {
          refs.push({ ref: `{{#nodes.${item.id}.${field}#}}`, label: `${title} · ${field}` })
        }
        for (const field of ['trigger_type', 'trigger_source', 'triggered_at']) {
          refs.push({ ref: `{{#nodes.${item.id}.${field}#}}`, label: `${title} · ${field}` })
        }
      }
      if (data.kind === 'trigger-webhook') {
        for (const field of webhookOutputFieldNames(data)) {
          refs.push({ ref: `{{#nodes.${item.id}.${field}#}}`, label: `${title} · ${field}` })
        }
      }
      if (data.kind === 'http') refs.push({ ref: `{{#nodes.${item.id}.status#}}`, label: `${title} · status` })
      if (data.kind === 'llm') refs.push({ ref: `{{#nodes.${item.id}.reasoning_content#}}`, label: `${title} · reasoning_content` })
      if (data.kind === 'llm' && data.context?.enabled) {
        refs.push({ ref: `{{#nodes.${item.id}.citations#}}`, label: `${title} · citations` })
      }
      if (data.kind === 'llm' && data.structuredOutputEnabled === true) {
        refs.push({ ref: `{{#nodes.${item.id}.structured_output#}}`, label: `${title} · structured_output` })
        for (const key of structuredOutputPropertyNames(data.structuredOutputSchema)) {
          refs.push({ ref: `{{#nodes.${item.id}.structured_output.${key}#}}`, label: `${title} · structured_output.${key}` })
        }
      }
      if (ERROR_HANDLING_KINDS.includes(data.kind) && data.errorStrategy) {
        refs.push({ ref: `{{#nodes.${item.id}.error_type#}}`, label: `${title} · error_type` })
        refs.push({ ref: `{{#nodes.${item.id}.error_message#}}`, label: `${title} · error_message` })
      }
      if (data.kind === 'knowledge-retrieval') {
        refs.push({ ref: `{{#nodes.${item.id}.result#}}`, label: `${title} · result` })
        refs.push({ ref: `{{#nodes.${item.id}.count#}}`, label: `${title} · count` })
        refs.push({ ref: `{{#nodes.${item.id}.sources#}}`, label: `${title} · sources` })
      }
      if (data.kind === 'variable-assigner') {
        for (const assignment of data.assignments ?? []) {
          refs.push({ ref: `{{#vars.${assignment.name}#}}`, label: `${t('inspector.varPrefix')} ${assignment.name}` })
        }
      }
    }
    if (selectedContainerId) {
      const parentTitle = (selectedIterationParentData?.title || selectedContainerId) as string
      if (selectedIterationParentData?.kind === 'loop') {
        for (const variable of selectedIterationParentData.loopVariables ?? []) {
          refs.push({ ref: `{{#nodes.${selectedContainerId}.${variable.label}#}}`, label: `${parentTitle} · ${variable.label}` })
        }
        refs.push({ ref: `{{#nodes.${selectedContainerId}.loop_round#}}`, label: `${parentTitle} · loop_round` })
        refs.push({ ref: `{{#nodes.${selectedContainerId}.loop_index#}}`, label: `${parentTitle} · loop_index` })
      } else {
        refs.push({ ref: `{{#nodes.${selectedContainerId}.item#}}`, label: `${parentTitle} · item` })
        refs.push({ ref: `{{#nodes.${selectedContainerId}.index#}}`, label: `${parentTitle} · index` })
      }
    }
    return refs.filter((item, index, list) => list.findIndex((other) => other.ref === item.ref) === index)
  }, [nodes, selectedData, selectedId, selectedIterationParentData, selectedNode, t])

  const liveActiveNode = liveRun
    ? [...liveRun.nodes].reverse().find((node) => node.status === 'running') ?? null
    : null
  const liveText = liveRun
    ? liveRun.nodes.map((node) => liveRun.tokens[node.nodeId] ?? '').join('')
    : ''
  const liveReasoning = liveRun
    ? liveRun.nodes.map((node) => liveRun.reasoning[node.nodeId] ?? '').join('')
    : ''

  const renderModelOverride = () => {
    if (!selectedData) return null
    const currentKey = selectedData.provider && selectedData.model
      ? `${selectedData.provider}\u0000${selectedData.model}`
      : ''
    const groups = new Map<string, ModelOption[]>()
    for (const option of modelOptions) {
      const list = groups.get(option.provider) ?? []
      list.push(option)
      groups.set(option.provider, list)
    }
    const hasCurrent = modelOptions.some((option) => option.provider === selectedData.provider && option.model === selectedData.model)
    return (
      <label className="wfc-field">
        <span>{t('inspector.model')}</span>
        <select
          value={currentKey}
          onChange={(event) => {
            const value = event.target.value
            if (value === '') {
              updateSelectedData({ provider: undefined, model: undefined })
              return
            }
            const [provider, ...rest] = value.split('\u0000')
            updateSelectedData({ provider, model: rest.join('\u0000') })
          }}
        >
          <option value="">{t('inspector.modelDefaultOption')}</option>
          {selectedData.provider && selectedData.model && !hasCurrent && (
            <option value={currentKey}>{selectedData.provider} / {selectedData.model}</option>
          )}
          {Array.from(groups.entries()).map(([provider, options]) => (
            <optgroup key={provider} label={provider}>
              {options.map((option) => (
                <option key={`${option.provider}\u0000${option.model}`} value={`${option.provider}\u0000${option.model}`}>
                  {option.name && option.name !== option.model ? `${option.name} (${option.model})` : option.model}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
        <small>{t('inspector.modelOverrideHint')}</small>
      </label>
    )
  }

  const updateSelectedData = useCallback((patch: Partial<StudioNodeData>) => {
    if (selectedId === null) return
    setNodes((nds) => nds.map((node) => node.id === selectedId ? { ...node, data: { ...node.data, ...patch } } : node))
    markDirty()
  }, [markDirty, selectedId, setNodes])

  const updateLlmPromptMessages = useCallback((next: LlmPromptMessage[]) => {
    updateSelectedData({ promptMessages: next, systemPrompt: undefined, prompt: undefined })
  }, [updateSelectedData])

  const openModelVariables = useCallback(() => {
    setEnvOpen(true)
    setEnvEditingId((current) => (
      current !== null && environmentVariables.some((item) => item.id === current)
        ? current
        : environmentVariables[0]?.id ?? null
    ))
  }, [environmentVariables])

  const closeModelVariables = useCallback(() => {
    setEnvOpen(false)
    setEnvEditingId(null)
  }, [])

  const patchModelVariable = useCallback((id: string, patch: Partial<StudioEnvironmentVariable>) => {
    setEnvironmentVariables((current) => current.map((item) => item.id === id ? { ...item, ...patch } : item))
    markDirty()
  }, [markDirty])

  const patchModelVariableValue = useCallback((
    id: string,
    updater: (value: StudioModelVariableValue) => StudioModelVariableValue,
  ) => {
    setEnvironmentVariables((current) => current.map((item) => {
      if (item.id !== id) return item
      return { ...item, value: { ...updater(item.value), mode: 'chat' } }
    }))
    markDirty()
  }, [markDirty])

  const updateModelVariableParams = (
    id: string,
    patch: Partial<StudioModelVariableParams>,
  ): void => {
    patchModelVariableValue(id, (value) => {
      const merged: StudioModelVariableParams = { ...(value.completionParams ?? {}), ...patch }
      for (const key of Object.keys(merged) as Array<keyof StudioModelVariableParams>) {
        if (merged[key] === undefined) delete merged[key]
      }
      return {
        ...value,
        completionParams: Object.keys(merged).length > 0 ? merged : undefined,
      }
    })
  }

  const addModelVariable = useCallback(() => {
    const selectedModel = model
      ? { provider: model.provider, model: model.model }
      : modelOptions[0]
        ? { provider: modelOptions[0].provider, model: modelOptions[0].model }
        : { provider: '', model: '' }
    const taken = new Set(environmentVariables.map((item) => item.name))
    const variable: StudioEnvironmentVariable = {
      id: `env-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      name: sanitizeModelVariableName('MODEL_VAR', taken),
      valueType: 'llm',
      value: { provider: selectedModel.provider, model: selectedModel.model, mode: 'chat' },
    }
    setEnvironmentVariables((current) => [...current, variable])
    setEnvEditingId(variable.id)
    markDirty()
  }, [environmentVariables, markDirty, model, modelOptions])

  const removeModelVariable = useCallback((id: string) => {
    const target = environmentVariables.find((item) => item.id === id)
    if (!target) return
    setEnvironmentVariables((current) => current.filter((item) => item.id !== id))
    setNodes((nds) => nds.map((node) => {
      const data = node.data as unknown as StudioNodeData
      if ((data.kind === 'llm' || data.kind === 'question-classifier' || data.kind === 'parameter-extractor')
        && data.modelSelector?.[0] === 'env'
        && data.modelSelector[1] === target.name) {
        return { ...node, data: { ...node.data, modelSelector: undefined } }
      }
      return node
    }))
    setEnvEditingId((current) => (
      current === id ? environmentVariables.find((item) => item.id !== id)?.id ?? null : current
    ))
    markDirty()
  }, [environmentVariables, markDirty, setNodes])

  const renameModelVariable = useCallback((id: string, rawName: string) => {
    const target = environmentVariables.find((item) => item.id === id)
    if (!target) return
    const taken = new Set(environmentVariables.filter((item) => item.id !== id).map((item) => item.name))
    const nextName = sanitizeModelVariableName(rawName, taken, target.name)
    if (nextName === target.name) return
    setEnvironmentVariables((current) => current.map((item) => item.id === id ? { ...item, name: nextName } : item))
    setNodes((nds) => nds.map((node) => {
      const data = node.data as unknown as StudioNodeData
      if ((data.kind === 'llm' || data.kind === 'question-classifier' || data.kind === 'parameter-extractor')
        && data.modelSelector?.[0] === 'env'
        && data.modelSelector[1] === target.name) {
        return { ...node, data: { ...node.data, modelSelector: ['env', nextName] } }
      }
      return node
    }))
    markDirty()
  }, [environmentVariables, markDirty, setNodes])

  const renderLlmModelSourceEditor = () => {
    if (!selectedData || (selectedData.kind !== 'llm' && selectedData.kind !== 'question-classifier' && selectedData.kind !== 'parameter-extractor')) return null
    const envMode = selectedData.modelSelector?.[0] === 'env'
    const envName = selectedData.modelSelector?.[1] ?? ''
    const envVariable = selectedLlmEnvVariable
    return (
      <div className="wfc-model-source">
        <label className="wfc-field wfc-check">
          <input
            type="checkbox"
            checked={envMode}
            onChange={(event) => {
              if (event.target.checked) {
                const first = environmentVariables[0]
                if (!first) {
                  openModelVariables()
                  return
                }
                updateSelectedData({ modelSelector: ['env', first.name] })
              } else {
                updateSelectedData({ modelSelector: undefined })
              }
            }}
          />
          <span>{t('inspector.modelVariableMode')}</span>
        </label>
        {envMode ? (
          <>
            <label className="wfc-field">
              <span>{t('inspector.modelVariable')}</span>
              <select
                value={envName}
                onChange={(event) => {
                  const nextName = event.target.value
                  updateSelectedData({ modelSelector: nextName === '' ? undefined : ['env', nextName] })
                }}
              >
                {envName !== '' && !envVariable && (
                  <option value={envName}>{t('inspector.modelVariableMissingOption')}: {envName}</option>
                )}
                {environmentVariables.map((variable) => (
                  <option key={variable.id} value={variable.name}>
                    {variable.name} · {variable.value.provider} / {variable.value.model}
                  </option>
                ))}
              </select>
            </label>
            {envVariable ? (
              <p className="wfc-inspector-hint">
                {t('inspector.modelVariableBound')} <code>{envVariable.value.provider} / {envVariable.value.model}</code>
                {envVariable.value.completionParams ? ` · ${t('inspector.modelVariableParamsOverride')}` : ''}
              </p>
            ) : (
              <p className="wfc-schema-error">{t('inspector.modelVariableMissingHint')}</p>
            )}
            <p className="wfc-inspector-hint">{t('inspector.modelVariableHint')}</p>
            <div className="wfc-msg-add">
              <button type="button" className="wfc-btn is-ghost" onClick={openModelVariables}>
                {t('inspector.manageModelVariables')}
              </button>
            </div>
          </>
        ) : (
          renderModelOverride()
        )}
      </div>
    )
  }

  const renderLlmContextEditor = () => {
    if (!selectedData || selectedData.kind !== 'llm') return null
    const enabled = selectedData.context?.enabled === true
    const variable = selectedData.context?.variable ?? ''
    const messages = effectiveLlmPromptMessages(selectedData)
    const hasPlaceholder = messages.some((message) => message.editionType !== 'jinja2' && CONTEXT_TOKEN_RE.test(message.text))
    const insertPlaceholder = (): void => {
      if (hasPlaceholder) return
      const next = messages.map((message) => ({ ...message }))
      let index = -1
      for (let i = next.length - 1; i >= 0; i -= 1) {
        if (next[i].role === 'user' && next[i].editionType !== 'jinja2') {
          index = i
          break
        }
      }
      if (index >= 0) {
        const target = next[index]
        next[index] = {
          ...target,
          text: `${target.text}${target.text.trim() === '' ? '' : '\n'}{{#context#}}`,
        }
      } else {
        next.push({ role: 'user', text: '{{#context#}}' })
      }
      updateLlmPromptMessages(next)
    }
    return (
      <div className="wfc-context-editor">
        <label className="wfc-field wfc-check">
          <input
            type="checkbox"
            checked={enabled}
            onChange={(event) => updateSelectedData({
              context: {
                enabled: event.target.checked,
                ...(variable.trim() !== '' ? { variable } : {}),
              },
            })}
          />
          <span>{t('inspector.contextEnabled')}</span>
        </label>
        <label className="wfc-field">
          <span>{t('inspector.contextVariable')}</span>
          <input
            value={variable}
            onChange={(event) => updateSelectedData({
              context: {
                enabled,
                ...(event.target.value !== '' ? { variable: event.target.value } : {}),
              },
            })}
            placeholder={t('inspector.contextPlaceholder')}
            spellCheck={false}
          />
        </label>
        <div className="wfc-msg-add">
          <button
            type="button"
            className="wfc-btn is-ghost"
            onClick={insertPlaceholder}
            disabled={hasPlaceholder}
          >
            {t('inspector.contextInsert')}
          </button>
        </div>
        <small>{t('inspector.contextHint')}</small>
        <small>{t('inspector.contextCitationsHint')}</small>
        {enabled && variable.trim() === '' && <small className="wfc-context-warn">{t('inspector.contextMissingVariable')}</small>}
        {enabled && !hasPlaceholder && <small className="wfc-context-warn">{t('inspector.contextNotUsed')}</small>}
        {!enabled && hasPlaceholder && <small className="wfc-context-warn">{t('inspector.contextPlaceholderDisabled')}</small>}
      </div>
    )
  }

  const renderLlmVisionEditor = () => {
    if (!selectedData || (selectedData.kind !== 'llm' && selectedData.kind !== 'question-classifier' && selectedData.kind !== 'parameter-extractor')) return null
    const enabled = selectedData.vision?.enabled === true
    const paths = selectedData.vision?.imagePaths ?? []
    const detail = selectedData.vision?.detail ?? 'high'
    const setVision = (patch: { enabled?: boolean; imagePaths?: string[]; detail?: 'high' | 'low' }): void => {
      const nextEnabled = patch.enabled ?? enabled
      const nextPaths = patch.imagePaths ?? paths
      const nextDetail = patch.detail ?? detail
      if (!nextEnabled && nextPaths.length === 0) {
        updateSelectedData({ vision: undefined })
        return
      }
      updateSelectedData({
        vision: {
          enabled: nextEnabled,
          ...(nextPaths.length > 0 ? { imagePaths: nextPaths } : {}),
          detail: nextDetail,
        },
      })
    }
    const splitVisionPaths = (value: string): string[] => {
      const seen = new Set<string>()
      const result: string[] = []
      for (const line of value.split(/\r?\n/)) {
        const path = line.trim()
        if (path === '' || seen.has(path)) continue
        seen.add(path)
        result.push(path)
        if (result.length >= 8) break
      }
      return result
    }
    return (
      <div className="wfc-context-editor wfc-vision-editor">
        <label className="wfc-field wfc-check">
          <input
            type="checkbox"
            checked={enabled}
            onChange={(event) => setVision({ enabled: event.target.checked })}
          />
          <span>{t('inspector.visionEnabled')}</span>
        </label>
        <label className="wfc-field">
          <span>{t('inspector.visionPaths')}</span>
          <textarea
            rows={3}
            value={paths.join('\n')}
            onChange={(event) => setVision({ imagePaths: splitVisionPaths(event.target.value) })}
            placeholder={t('inspector.visionPlaceholder')}
            spellCheck={false}
          />
        </label>
        {enabled && (
          <label className="wfc-field">
            <span>{t('inspector.visionDetail')}</span>
            <select
              value={detail}
              onChange={(event) => setVision({ detail: event.target.value === 'low' ? 'low' : 'high' })}
            >
              <option value="high">{t('inspector.visionDetailHigh')}</option>
              <option value="low">{t('inspector.visionDetailLow')}</option>
            </select>
          </label>
        )}
        <small>{t('inspector.visionHint')}</small>
        {enabled && <small>{t('inspector.visionDetailHint')}</small>}
        {enabled && paths.length === 0 && <small className="wfc-context-warn">{t('inspector.visionEmpty')}</small>}
      </div>
    )
  }

  const renderOutputEditor = () => {
    if (!selectedData || selectedData.kind !== 'end') return null
    const outputs = selectedData.outputs ?? []
    const takenOutputNames = (excludeIndex?: number): Set<string> => {
      const taken = new Set<string>()
      for (const item of nodes) {
        if (item.id === selectedId) continue
        const data = item.data as unknown as StudioNodeData
        for (const output of data.outputs ?? []) taken.add(output.name)
      }
      for (const [index, output] of outputs.entries()) {
        if (index !== excludeIndex) taken.add(output.name)
      }
      return taken
    }
    const setOutputs = (next: StudioOutputVariable[]): void => {
      updateSelectedData({ outputs: next.length > 0 ? next : undefined })
    }
    const addOutput = (): void => {
      const name = sanitizeModelVariableName('output', takenOutputNames(), 'output')
      setOutputs([...outputs, { name, value: '{{input}}', type: 'string' }])
    }
    const changeOutput = (index: number, patch: Partial<StudioOutputVariable>): void => {
      setOutputs(outputs.map((item, current) => current === index ? { ...item, ...patch } : item))
    }
    const renameOutput = (index: number, rawName: string): void => {
      const current = outputs[index]
      if (!current) return
      const nextName = sanitizeModelVariableName(rawName, takenOutputNames(index), current.name)
      if (nextName !== current.name) changeOutput(index, { name: nextName })
    }
    const moveOutput = (index: number, delta: number): void => {
      const target = index + delta
      if (target < 0 || target >= outputs.length) return
      const next = [...outputs]
      const [item] = next.splice(index, 1)
      next.splice(target, 0, item)
      setOutputs(next)
    }
    return (
      <div className="wfc-field wfc-output-editor">
        <span>{t('inspector.outputs')}</span>
        {outputs.length === 0 ? (
          <p className="wfc-output-empty">{t('inspector.outputEmpty')}</p>
        ) : (
          <div className="wfc-output-list">
            {outputs.map((output, index) => (
              <div className="wfc-output-item" key={index}>
                <div className="wfc-output-head">
                  <input
                    value={output.name}
                    onChange={(event) => renameOutput(index, event.target.value)}
                    aria-label={t('inspector.outputVariableName')}
                    placeholder={t('inspector.outputVariableName')}
                    spellCheck={false}
                  />
                  <select
                    value={output.type}
                    onChange={(event) => changeOutput(index, { type: event.target.value as StudioOutputVariable['type'] })}
                    aria-label={t('inspector.outputVariableType')}
                  >
                    {STUDIO_OUTPUT_VALUE_TYPES.map((type) => <option key={type} value={type}>{type}</option>)}
                  </select>
                </div>
                <input
                  value={output.value}
                  onChange={(event) => changeOutput(index, { value: event.target.value })}
                  placeholder="{{input}}"
                  aria-label={t('inspector.outputVariableValue')}
                  spellCheck={false}
                />
                <span className="wfc-output-actions">
                  <button
                    type="button"
                    className="wfc-btn is-ghost wfc-msg-action"
                    onClick={() => moveOutput(index, -1)}
                    disabled={index === 0}
                    aria-label={t('inspector.outputMoveUp')}
                    title={t('inspector.outputMoveUp')}
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    className="wfc-btn is-ghost wfc-msg-action"
                    onClick={() => moveOutput(index, 1)}
                    disabled={index === outputs.length - 1}
                    aria-label={t('inspector.outputMoveDown')}
                    title={t('inspector.outputMoveDown')}
                  >
                    ↓
                  </button>
                  <button
                    type="button"
                    className="wfc-btn is-ghost wfc-msg-action"
                    onClick={() => setOutputs(outputs.filter((_, current) => current !== index))}
                    title={t('inspector.outputRemoveVariable')}
                  >
                    {t('inspector.outputRemoveVariable')}
                  </button>
                </span>
              </div>
            ))}
          </div>
        )}
        <div className="wfc-msg-add">
          <button type="button" className="wfc-btn is-ghost" onClick={addOutput}>
            {t('inspector.outputAddVariable')}
          </button>
        </div>
        <small>{t('inspector.outputsHint')}</small>
      </div>
    )
  }

  const renderClassifierEditor = () => {
    if (!selectedData || selectedData.kind !== 'question-classifier') return null
    const classes = selectedData.classes ?? []
    const defaultLabel = (index: number): string => `${t('inspector.classifierDefaultLabel')} ${index}`
    const setClasses = (next: StudioQuestionClassifierClass[]): void => {
      updateSelectedData({ classes: next })
    }
    const changeClass = (index: number, patch: Partial<StudioQuestionClassifierClass>): void => {
      setClasses(classes.map((item, current) => current === index ? { ...item, ...patch } : item))
    }
    const addClass = (): void => {
      if (classes.length >= STUDIO_QUESTION_CLASSIFIER_MAX_CLASSES) return
      const usedIds = new Set(classes.map((item) => item.id))
      let idIndex = classes.length + 1
      while (usedIds.has(`class-${idIndex}`)) idIndex += 1
      const usedLabels = new Set(classes.map((item) => item.label))
      let labelIndex = idIndex
      while (usedLabels.has(defaultLabel(labelIndex))) labelIndex += 1
      const label = defaultLabel(labelIndex)
      setClasses([...classes, { id: `class-${idIndex}`, name: label, label }])
    }
    const removeClass = (index: number): void => {
      if (classes.length <= 1) return
      const removed = classes[index]
      if (!removed) return
      setClasses(classes.filter((_, current) => current !== index))
      if (selectedId !== null) {
        setEdges((edges) => edges.filter((edge) => !(edge.source === selectedId && edge.sourceHandle === removed.id)))
      }
      markDirty()
    }
    const moveClass = (index: number, delta: number): void => {
      const target = index + delta
      if (target < 0 || target >= classes.length) return
      const next = [...classes]
      const [item] = next.splice(index, 1)
      next.splice(target, 0, item)
      setClasses(next)
    }
    return (
      <div className="wfc-classifier-editor">
        <p className="wfc-inspector-hint">{t('inspector.classifierHint')}</p>
        <label className="wfc-field">
          <span>{t('inspector.classifierQuery')}</span>
          <input
            value={selectedData.query ?? '{{input}}'}
            onChange={(event) => updateSelectedData({ query: event.target.value })}
            placeholder="{{input}}"
            spellCheck={false}
          />
          <small>{t('inspector.classifierQueryHint')}</small>
        </label>
        <label className="wfc-field">
          <span>{t('inspector.classifierInstruction')}</span>
          <textarea
            value={selectedData.instruction ?? ''}
            onChange={(event) => updateSelectedData({ instruction: event.target.value })}
            rows={3}
            placeholder={t('inspector.classifierInstructionHint')}
          />
          <small>{t('inspector.classifierInstructionHint')}</small>
        </label>
        <div className="wfc-field wfc-classifier-classes">
          <span>{t('inspector.classifierClasses')}</span>
          <div className="wfc-classifier-list">
            {classes.map((item, index) => (
              <div className="wfc-classifier-item" key={item.id}>
                <div className="wfc-classifier-head">
                  <strong>{t('inspector.classifierDefaultLabel')} {index + 1}</strong>
                  <span className="wfc-classifier-actions">
                    <button
                      type="button"
                      className="wfc-btn is-ghost wfc-msg-action"
                      onClick={() => moveClass(index, -1)}
                      disabled={index === 0}
                      aria-label={t('inspector.classifierMoveUp')}
                      title={t('inspector.classifierMoveUp')}
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      className="wfc-btn is-ghost wfc-msg-action"
                      onClick={() => moveClass(index, 1)}
                      disabled={index === classes.length - 1}
                      aria-label={t('inspector.classifierMoveDown')}
                      title={t('inspector.classifierMoveDown')}
                    >
                      ↓
                    </button>
                    <button
                      type="button"
                      className="wfc-btn is-ghost wfc-msg-action"
                      onClick={() => removeClass(index)}
                      disabled={classes.length <= 1}
                      title={t('inspector.classifierRemoveClass')}
                    >
                      {t('inspector.classifierRemoveClass')}
                    </button>
                  </span>
                </div>
                <label className="wfc-classifier-field">
                  <span>{t('inspector.classifierClassLabel')}</span>
                  <input
                    value={item.label}
                    onChange={(event) => changeClass(index, { label: event.target.value })}
                    placeholder={t('inspector.classifierClassLabelPlaceholder')}
                    spellCheck={false}
                  />
                </label>
                <label className="wfc-classifier-field">
                  <span>{t('inspector.classifierClassName')}</span>
                  <textarea
                    value={item.name}
                    onChange={(event) => changeClass(index, { name: event.target.value })}
                    rows={2}
                    placeholder={t('inspector.classifierClassNamePlaceholder')}
                  />
                </label>
              </div>
            ))}
          </div>
          <div className="wfc-msg-add">
            <button
              type="button"
              className="wfc-btn is-ghost"
              onClick={addClass}
              disabled={classes.length >= STUDIO_QUESTION_CLASSIFIER_MAX_CLASSES}
            >
              {t('inspector.classifierAddClass')}
            </button>
          </div>
          <small>{t('inspector.classifierClassesHint')}</small>
        </div>
        {renderLlmVisionEditor()}
        {renderLlmModelSourceEditor()}
        <label className="wfc-field">
          <span>{t('inspector.temperature')}</span>
          <input
            type="number"
            min={0}
            max={2}
            step={0.1}
            value={selectedData.temperature ?? ''}
            onChange={(event) => updateSelectedData({
              temperature: event.target.value === '' ? undefined : Number(event.target.value),
            })}
            disabled={selectedLlmEnvVariable?.value.completionParams !== undefined}
            placeholder="—"
          />
        </label>
        <label className="wfc-field">
          <span>{t('inspector.reasoningEffort')}</span>
          <input
            value={selectedData.reasoningEffort ?? ''}
            onChange={(event) => updateSelectedData({ reasoningEffort: event.target.value === '' ? undefined : event.target.value })}
            disabled={selectedLlmEnvVariable?.value.completionParams !== undefined}
            placeholder="off / low / high / max"
            spellCheck={false}
          />
        </label>
        <label className="wfc-field">
          <span>{t('inspector.maxTokens')}</span>
          <input
            type="number"
            min={1}
            step={1}
            value={selectedData.maxTokens ?? ''}
            onChange={(event) => {
              const raw = event.target.value
              if (raw === '') {
                updateSelectedData({ maxTokens: undefined })
                return
              }
              const value = Number(raw)
              updateSelectedData({ maxTokens: Number.isFinite(value) ? value : undefined })
            }}
            disabled={selectedLlmEnvVariable?.value.completionParams !== undefined}
            placeholder="—"
          />
        </label>
        {selectedLlmEnvVariable?.value.completionParams !== undefined && (
          <p className="wfc-inspector-hint">{t('inspector.modelVariableParamsOverrideHint')}</p>
        )}
        <p className="wfc-inspector-hint">{t('inspector.classifierModelHint')}</p>
      </div>
    )
  }

  const renderExtractorEditor = () => {
    if (!selectedData || selectedData.kind !== 'parameter-extractor') return null
    const parameters = selectedData.parameters ?? []
    const setParameters = (next: StudioParameterExtractorParameter[]): void => {
      updateSelectedData({ parameters: next })
    }
    const changeParameter = (index: number, patch: Partial<StudioParameterExtractorParameter>): void => {
      setParameters(parameters.map((item, current) => current === index ? { ...item, ...patch } : item))
    }
    const addParameter = (): void => {
      if (parameters.length >= STUDIO_PARAMETER_EXTRACTOR_MAX_PARAMETERS) return
      const taken = new Set(parameters.map((item) => item.name))
      const name = sanitizeModelVariableName('param', taken, 'param')
      setParameters([...parameters, {
        name,
        type: 'string',
        description: t('inspector.extractorParameterDefaultDescription'),
        required: false,
      }])
    }
    const removeParameter = (index: number): void => {
      if (parameters.length <= 1) return
      setParameters(parameters.filter((_, current) => current !== index))
    }
    const moveParameter = (index: number, delta: number): void => {
      const target = index + delta
      if (target < 0 || target >= parameters.length) return
      const next = [...parameters]
      const [item] = next.splice(index, 1)
      next.splice(target, 0, item)
      setParameters(next)
    }
    return (
      <div className="wfc-extractor-editor">
        <p className="wfc-inspector-hint">{t('inspector.extractorHint')}</p>
        <label className="wfc-field">
          <span>{t('inspector.extractorQuery')}</span>
          <input
            value={selectedData.query ?? '{{input}}'}
            onChange={(event) => updateSelectedData({ query: event.target.value })}
            placeholder="{{input}}"
            spellCheck={false}
          />
          <small>{t('inspector.extractorQueryHint')}</small>
        </label>
        <label className="wfc-field">
          <span>{t('inspector.extractorInstruction')}</span>
          <textarea
            value={selectedData.instruction ?? ''}
            onChange={(event) => updateSelectedData({ instruction: event.target.value })}
            rows={3}
            placeholder={t('inspector.extractorInstructionHint')}
          />
          <small>{t('inspector.extractorInstructionHint')}</small>
        </label>
        <div className="wfc-field wfc-extractor-params">
          <span>{t('inspector.extractorParameters')}</span>
          {parameters.length === 0 ? (
            <p className="wfc-output-empty">{t('inspector.extractorEmpty')}</p>
          ) : (
            <div className="wfc-extractor-list">
              {parameters.map((parameter, index) => (
                <div className="wfc-extractor-item" key={index}>
                  <div className="wfc-extractor-head">
                    <strong>{t('inspector.extractorParameters')} {index + 1}</strong>
                    <span className="wfc-extractor-actions">
                      <button
                        type="button"
                        className="wfc-btn is-ghost wfc-msg-action"
                        onClick={() => moveParameter(index, -1)}
                        disabled={index === 0}
                        aria-label={t('inspector.extractorMoveUp')}
                        title={t('inspector.extractorMoveUp')}
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        className="wfc-btn is-ghost wfc-msg-action"
                        onClick={() => moveParameter(index, 1)}
                        disabled={index === parameters.length - 1}
                        aria-label={t('inspector.extractorMoveDown')}
                        title={t('inspector.extractorMoveDown')}
                      >
                        ↓
                      </button>
                      <button
                        type="button"
                        className="wfc-btn is-ghost wfc-msg-action"
                        onClick={() => removeParameter(index)}
                        disabled={parameters.length <= 1}
                        title={t('inspector.extractorRemoveParameter')}
                      >
                        {t('inspector.extractorRemoveParameter')}
                      </button>
                    </span>
                  </div>
                  <div className="wfc-extractor-row">
                    <label className="wfc-extractor-field">
                      <span>{t('inspector.extractorParameterName')}</span>
                      <input
                        value={parameter.name}
                        onChange={(event) => changeParameter(index, { name: event.target.value })}
                        maxLength={30}
                        placeholder="param"
                        spellCheck={false}
                      />
                    </label>
                    <label className="wfc-extractor-field">
                      <span>{t('inspector.extractorParameterType')}</span>
                      <select
                        value={parameter.type}
                        onChange={(event) => {
                          const type = event.target.value as StudioParameterExtractorParameter['type']
                          changeParameter(index, {
                            type,
                            ...(type === 'string' ? {} : { options: undefined }),
                          })
                        }}
                        aria-label={t('inspector.extractorParameterType')}
                      >
                        {STUDIO_PARAMETER_EXTRACTOR_TYPES.map((type) => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                    </label>
                  </div>
                  <label className="wfc-extractor-field">
                    <span>{t('inspector.extractorParameterDescription')}</span>
                    <textarea
                      value={parameter.description}
                      onChange={(event) => changeParameter(index, { description: event.target.value })}
                      rows={2}
                      placeholder={t('inspector.extractorParameterDescriptionPlaceholder')}
                    />
                  </label>
                  <label className="wfc-field wfc-check">
                    <input
                      type="checkbox"
                      checked={parameter.required === true}
                      onChange={(event) => changeParameter(index, { required: event.target.checked })}
                    />
                    <span>{t('inspector.extractorParameterRequired')}</span>
                  </label>
                  {parameter.type === 'string' && (
                    <label className="wfc-extractor-field">
                      <span>{t('inspector.extractorParameterOptions')}</span>
                      <ParameterOptionsInput
                        value={parameter.options ?? []}
                        onChange={(options) => changeParameter(index, { options: options.length > 0 ? options : undefined })}
                        ariaLabel={t('inspector.extractorParameterOptions')}
                        placeholder={t('inspector.extractorParameterOptions')}
                      />
                      <small>{t('inspector.extractorParameterOptionsHint')}</small>
                    </label>
                  )}
                </div>
              ))}
            </div>
          )}
          <div className="wfc-msg-add">
            <button
              type="button"
              className="wfc-btn is-ghost"
              onClick={addParameter}
              disabled={parameters.length >= STUDIO_PARAMETER_EXTRACTOR_MAX_PARAMETERS}
            >
              {t('inspector.extractorAddParameter')}
            </button>
          </div>
          <small>{t('inspector.extractorParametersHint')}</small>
        </div>
        {renderLlmVisionEditor()}
        {renderLlmModelSourceEditor()}
        <label className="wfc-field">
          <span>{t('inspector.temperature')}</span>
          <input
            type="number"
            min={0}
            max={2}
            step={0.1}
            value={selectedData.temperature ?? ''}
            onChange={(event) => updateSelectedData({
              temperature: event.target.value === '' ? undefined : Number(event.target.value),
            })}
            disabled={selectedLlmEnvVariable?.value.completionParams !== undefined}
            placeholder="—"
          />
        </label>
        <label className="wfc-field">
          <span>{t('inspector.reasoningEffort')}</span>
          <input
            value={selectedData.reasoningEffort ?? ''}
            onChange={(event) => updateSelectedData({ reasoningEffort: event.target.value === '' ? undefined : event.target.value })}
            disabled={selectedLlmEnvVariable?.value.completionParams !== undefined}
            placeholder="off / low / high / max"
            spellCheck={false}
          />
        </label>
        <label className="wfc-field">
          <span>{t('inspector.maxTokens')}</span>
          <input
            type="number"
            min={1}
            step={1}
            value={selectedData.maxTokens ?? ''}
            onChange={(event) => {
              const raw = event.target.value
              if (raw === '') {
                updateSelectedData({ maxTokens: undefined })
                return
              }
              const value = Number(raw)
              updateSelectedData({ maxTokens: Number.isFinite(value) ? value : undefined })
            }}
            disabled={selectedLlmEnvVariable?.value.completionParams !== undefined}
            placeholder="—"
          />
        </label>
        {selectedLlmEnvVariable?.value.completionParams !== undefined && (
          <p className="wfc-inspector-hint">{t('inspector.modelVariableParamsOverrideHint')}</p>
        )}
        <p className="wfc-inspector-hint">{t('inspector.extractorModelHint')}</p>
      </div>
    )
  }

  const renderAggregatorEditor = () => {
    if (!selectedData || selectedData.kind !== 'variable-aggregator') return null
    const settings = selectedData.advancedSettings
    const groupEnabled = settings?.groupEnabled === true
    const groups = settings?.groups ?? []
    const variables = selectedData.variables ?? []
    const datalistId = `wfc-agg-refs-${selectedId ?? 'none'}`
    const suggestions = variableRefs

    const setVariables = (next: string[]): void => {
      updateSelectedData({ variables: next })
    }
    const setGroups = (next: StudioAggregatorGroup[]): void => {
      updateSelectedData({
        advancedSettings: { groupEnabled, groups: next },
      })
    }
    const changeGroup = (index: number, patch: Partial<StudioAggregatorGroup>): void => {
      setGroups(groups.map((group, current) => current === index ? { ...group, ...patch } : group))
    }
    const addGroup = (): void => {
      if (groups.length >= STUDIO_AGGREGATOR_MAX_GROUPS) return
      const usedNames = new Set(groups.map((group) => group.groupName))
      let nameIndex = groups.length + 1
      while (usedNames.has(`Group${nameIndex}`)) nameIndex += 1
      const usedIds = new Set(groups.map((group) => group.groupId))
      let groupId = `group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`
      while (usedIds.has(groupId)) groupId = `group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`
      setGroups([...groups, {
        groupId,
        groupName: `Group${nameIndex}`,
        outputType: 'any',
        variables: [],
      }])
    }
    const removeGroup = (index: number): void => {
      if (groups.length <= 1) return
      setGroups(groups.filter((_, current) => current !== index))
    }
    const toggleGroupEnabled = (enabled: boolean): void => {
      if (enabled) {
        let nextGroups = groups
        if (nextGroups.length === 0) {
          nextGroups = [{
            groupId: `group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
            groupName: 'Group1',
            outputType: selectedData.outputType ?? 'any',
            variables: [...variables],
          }]
        }
        updateSelectedData({ advancedSettings: { groupEnabled: true, groups: nextGroups } })
      } else {
        const first = groups[0]
        updateSelectedData({
          advancedSettings: { groupEnabled: false, groups },
          ...(first !== undefined
            ? { variables: [...first.variables], outputType: first.outputType }
            : {}),
        })
      }
    }
    const renderVariables = (
      refs: string[],
      onChange: (next: string[]) => void,
      label: string,
    ) => (
      <div className="wfc-agg-var-list">
        {refs.map((ref, index) => (
          <div className="wfc-agg-var-row" key={index}>
            <input
              list={datalistId}
              value={ref}
              onChange={(event) => onChange(refs.map((item, current) => current === index ? event.target.value : item))}
              placeholder={t('inspector.aggregatorVariablePlaceholder')}
              aria-label={`${label} ${index + 1}`}
              spellCheck={false}
            />
            <span className="wfc-agg-var-actions">
              <button
                type="button"
                className="wfc-btn is-ghost wfc-msg-action"
                onClick={() => {
                  if (index === 0) return
                  const next = [...refs]
                  const [item] = next.splice(index, 1)
                  next.splice(index - 1, 0, item)
                  onChange(next)
                }}
                disabled={index === 0}
                aria-label={t('inspector.aggregatorMoveUp')}
                title={t('inspector.aggregatorMoveUp')}
              >
                ↑
              </button>
              <button
                type="button"
                className="wfc-btn is-ghost wfc-msg-action"
                onClick={() => {
                  if (index >= refs.length - 1) return
                  const next = [...refs]
                  const [item] = next.splice(index, 1)
                  next.splice(index + 1, 0, item)
                  onChange(next)
                }}
                disabled={index === refs.length - 1}
                aria-label={t('inspector.aggregatorMoveDown')}
                title={t('inspector.aggregatorMoveDown')}
              >
                ↓
              </button>
              <button
                type="button"
                className="wfc-btn is-ghost wfc-msg-action"
                onClick={() => onChange(refs.filter((_, current) => current !== index))}
                disabled={refs.length <= 1}
                aria-label={t('inspector.aggregatorRemoveVariable')}
                title={t('inspector.aggregatorRemoveVariable')}
              >
                {t('inspector.aggregatorRemoveVariable')}
              </button>
            </span>
          </div>
        ))}
        <div className="wfc-msg-add">
          <button
            type="button"
            className="wfc-btn is-ghost"
            onClick={() => onChange([...refs, ''])}
            disabled={refs.length >= STUDIO_AGGREGATOR_MAX_VARIABLES}
          >
            {t('inspector.aggregatorAddVariable')}
          </button>
        </div>
      </div>
    )
    return (
      <div className="wfc-aggregator-editor">
        <p className="wfc-inspector-hint">{t('inspector.aggregatorHint')}</p>
        <label className="wfc-field wfc-check">
          <input
            type="checkbox"
            checked={groupEnabled}
            onChange={(event) => toggleGroupEnabled(event.target.checked)}
          />
          <span>{t('inspector.aggregatorGroupEnabled')}</span>
        </label>
        <p className="wfc-inspector-hint">{t('inspector.aggregatorGroupEnabledHint')}</p>
        {!groupEnabled ? (
          <>
            <label className="wfc-field">
              <span>{t('inspector.aggregatorOutputType')}</span>
              <select
                value={selectedData.outputType ?? 'any'}
                onChange={(event) => updateSelectedData({ outputType: event.target.value as StudioAggregatorValueType })}
              >
                {STUDIO_AGGREGATOR_VALUE_TYPES.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
              <small>{t('inspector.aggregatorOutputTypeHint')}</small>
            </label>
            <div className="wfc-field">
              <span>{t('inspector.aggregatorVariables')}</span>
              {variables.length === 0 && <p className="wfc-output-empty">{t('inspector.aggregatorEmpty')}</p>}
              {renderVariables(variables, setVariables, t('inspector.aggregatorVariables'))}
              <small>{t('inspector.aggregatorVariablesHint')}</small>
            </div>
          </>
        ) : (
          <div className="wfc-field wfc-aggregator-groups">
            <span>{t('inspector.aggregatorGroups')}</span>
            {groups.length === 0 && <p className="wfc-output-empty">{t('inspector.aggregatorEmpty')}</p>}
            {groups.map((group, index) => (
              <div className="wfc-aggregator-group" key={group.groupId}>
                <div className="wfc-aggregator-group-head">
                  <span>{t('inspector.aggregatorGroupName')}</span>
                  <button
                    type="button"
                    className="wfc-btn is-ghost wfc-msg-action"
                    onClick={() => removeGroup(index)}
                    disabled={groups.length <= 1}
                  >
                    {t('inspector.aggregatorGroupRemove')}
                  </button>
                </div>
                <input
                  value={group.groupName}
                  onChange={(event) => changeGroup(index, { groupName: event.target.value })}
                  maxLength={30}
                  placeholder="Group1"
                  aria-label={t('inspector.aggregatorGroupName')}
                  spellCheck={false}
                />
                <label className="wfc-field">
                  <span>{t('inspector.aggregatorOutputType')}</span>
                  <select
                    value={group.outputType}
                    onChange={(event) => changeGroup(index, { outputType: event.target.value as StudioAggregatorValueType })}
                  >
                    {STUDIO_AGGREGATOR_VALUE_TYPES.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </label>
                <div className="wfc-field">
                  <span>{t('inspector.aggregatorVariables')}</span>
                  {group.variables.length === 0 && <p className="wfc-output-empty">{t('inspector.aggregatorEmpty')}</p>}
                  {renderVariables(
                    group.variables,
                    (next) => changeGroup(index, { variables: next }),
                    `${t('inspector.aggregatorVariables')} ${group.groupName}`,
                  )}
                </div>
              </div>
            ))}
            <div className="wfc-msg-add">
              <button
                type="button"
                className="wfc-btn is-ghost"
                onClick={addGroup}
                disabled={groups.length >= STUDIO_AGGREGATOR_MAX_GROUPS}
              >
                {t('inspector.aggregatorAddGroup')}
              </button>
            </div>
            <small>{t('inspector.aggregatorGroupHint')}</small>
          </div>
        )}
        <datalist id={datalistId}>
          {suggestions.map((item) => (
            <option key={item.ref} value={item.ref}>{item.label}</option>
          ))}
        </datalist>
      </div>
    )
  }

  const renderDocumentExtractorEditor = () => {
    if (!selectedData || selectedData.kind !== 'document-extractor') return null
    return (
      <div className="wfc-document-editor">
        <p className="wfc-inspector-hint">{t('inspector.documentHint')}</p>
        <label className="wfc-field">
          <span>{t('inspector.documentSource')}</span>
          <textarea
            value={selectedData.documentSource ?? '{{input}}'}
            onChange={(event) => updateSelectedData({ documentSource: event.target.value })}
            rows={4}
            placeholder="{{input}}"
            spellCheck={false}
          />
          <small>{t('inspector.documentSourceHint')}</small>
        </label>
        <p className="wfc-inspector-hint">{t('inspector.documentFormatsHint')}</p>
      </div>
    )
  }

  const renderListOperatorEditor = () => {
    if (!selectedData || selectedData.kind !== 'list-operator') return null
    const itemType = selectedData.listItemType ?? 'string'
    const filter = selectedData.listFilter ?? { enabled: false, conditions: [] }
    const extract = selectedData.listExtract ?? { enabled: false, serial: '1' }
    const order = selectedData.listOrder ?? { enabled: false, key: '', direction: 'asc' as const }
    const limit = selectedData.listLimit ?? { enabled: false, size: 10 }
    const conditions = filter.conditions ?? []
    const setFilter = (next: typeof filter): void => updateSelectedData({ listFilter: next })
    const setOrder = (next: typeof order): void => updateSelectedData({ listOrder: next })
    const changeCondition = (index: number, patch: Partial<StudioListFilterCondition>): void => {
      setFilter({
        ...filter,
        conditions: conditions.map((condition, current) => (
          current === index ? { ...condition, ...patch } : condition
        )),
      })
    }
    const changeFileKey = (index: number, key: string): void => {
      const current = conditions[index]
      if (!current) return
      const allowed = listOperatorOptions('file', key)
      changeCondition(index, {
        key,
        ...(allowed.includes(current.operator) ? {} : { operator: allowed[0] as StudioListOperator }),
      })
    }
    const changeItemType = (nextType: StudioListItemType): void => {
      const nextKey = nextType === 'file'
        ? ((STUDIO_LIST_FILE_KEYS as readonly string[]).includes(order.key) ? order.key : 'name')
        : ''
      updateSelectedData({
        listItemType: nextType,
        listFilter: { enabled: filter.enabled, conditions: [defaultListCondition(nextType)] },
        listOrder: { ...order, key: nextKey },
      })
    }
    const toggleFilter = (enabled: boolean): void => {
      setFilter({
        enabled,
        conditions: enabled && conditions.length === 0 ? [defaultListCondition(itemType)] : conditions,
      })
    }
    const addCondition = (): void => {
      setFilter({ ...filter, conditions: [...conditions, defaultListCondition(itemType)] })
    }
    const removeCondition = (index: number): void => {
      setFilter({ ...filter, conditions: conditions.filter((_, current) => current !== index) })
    }
    const conditionValuePlaceholder = (condition: StudioListFilterCondition): string => {
      if (itemType === 'file' && (STUDIO_LIST_FILE_ENUM_KEYS as readonly string[]).includes(condition.key)) {
        return t('inspector.listFileListPlaceholder')
      }
      if ((itemType === 'number' || (itemType === 'file' && condition.key === 'size'))) return '3'
      return t('inspector.listConditionValuePlaceholder')
    }
    return (
      <div className="wfc-list-editor">
        <p className="wfc-inspector-hint">{t('inspector.listHint')}</p>
        <label className="wfc-field">
          <span>{t('inspector.listSource')}</span>
          <input
            value={selectedData.listSource ?? '{{input}}'}
            onChange={(event) => updateSelectedData({ listSource: event.target.value })}
            placeholder="{{input}}"
            spellCheck={false}
          />
          <small>{t('inspector.listSourceHint')}</small>
        </label>
        <label className="wfc-field">
          <span>{t('inspector.listItemType')}</span>
          <select
            value={itemType}
            onChange={(event) => changeItemType(event.target.value as StudioListItemType)}
          >
            {STUDIO_LIST_ITEM_TYPES.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
          <small>{t('inspector.listItemTypeHint')}</small>
        </label>
        <div className="wfc-list-section">
          <label className="wfc-field wfc-check">
            <input
              type="checkbox"
              checked={filter.enabled === true}
              onChange={(event) => toggleFilter(event.target.checked)}
            />
            <span>{t('inspector.listFilterEnabled')}</span>
          </label>
          {filter.enabled && (
            <>
              {conditions.length === 0 && (
                <p className="wfc-output-empty">{t('inspector.listFilterEmpty')}</p>
              )}
              <div className="wfc-list-conditions">
                {conditions.map((condition, index) => {
                  const operators = listOperatorOptions(itemType, condition.key)
                  return (
                    <div className="wfc-list-condition" key={index}>
                      {itemType === 'file' && (
                        <label className="wfc-field wfc-list-cond-field">
                          <span>{t('inspector.listFilterKey')}</span>
                          <select
                            value={condition.key || 'name'}
                            onChange={(event) => changeFileKey(index, event.target.value)}
                          >
                            {STUDIO_LIST_FILE_KEYS.map((key) => (
                              <option key={key} value={key}>{key}</option>
                            ))}
                          </select>
                        </label>
                      )}
                      <label className="wfc-field wfc-list-cond-field">
                        <span>{t('inspector.listFilterOperator')}</span>
                        <select
                          value={condition.operator}
                          onChange={(event) => changeCondition(index, { operator: event.target.value as StudioListOperator })}
                        >
                          {operators.map((operator) => (
                            <option key={operator} value={operator}>{operator}</option>
                          ))}
                        </select>
                      </label>
                      <label className="wfc-field wfc-list-cond-field">
                        <span>{t('inspector.listFilterValue')}</span>
                        {itemType === 'boolean' ? (
                          <select
                            value={condition.value}
                            onChange={(event) => changeCondition(index, { value: event.target.value })}
                          >
                            <option value="true">true</option>
                            <option value="false">false</option>
                            {condition.value !== 'true' && condition.value !== 'false' && (
                              <option value={condition.value}>{condition.value || '（空）'}</option>
                            )}
                          </select>
                        ) : (
                          <input
                            value={condition.value}
                            onChange={(event) => changeCondition(index, { value: event.target.value })}
                            placeholder={conditionValuePlaceholder(condition)}
                            spellCheck={false}
                          />
                        )}
                      </label>
                      <button
                        type="button"
                        className="wfc-btn is-ghost wfc-msg-action wfc-list-cond-remove"
                        onClick={() => removeCondition(index)}
                        title={t('inspector.listFilterRemove')}
                      >
                        {t('inspector.listFilterRemove')}
                      </button>
                    </div>
                  )
                })}
              </div>
              <div className="wfc-msg-add">
                <button type="button" className="wfc-btn is-ghost" onClick={addCondition}>
                  {t('inspector.listFilterAdd')}
                </button>
              </div>
            </>
          )}
        </div>
        <div className="wfc-list-section">
          <label className="wfc-field wfc-check">
            <input
              type="checkbox"
              checked={extract.enabled === true}
              onChange={(event) => updateSelectedData({
                listExtract: { ...extract, enabled: event.target.checked },
              })}
            />
            <span>{t('inspector.listExtractEnabled')}</span>
          </label>
          {extract.enabled && (
            <label className="wfc-field">
              <span>{t('inspector.listExtractSerial')}</span>
              <input
                value={extract.serial}
                onChange={(event) => updateSelectedData({
                  listExtract: { ...extract, serial: event.target.value },
                })}
                placeholder="1"
                spellCheck={false}
              />
              <small>{t('inspector.listExtractHint')}</small>
            </label>
          )}
        </div>
        <div className="wfc-list-section">
          <label className="wfc-field wfc-check">
            <input
              type="checkbox"
              checked={order.enabled === true}
              onChange={(event) => setOrder({ ...order, enabled: event.target.checked })}
            />
            <span>{t('inspector.listOrderEnabled')}</span>
          </label>
          {order.enabled && (
            <>
              <div className="wfc-list-order-fields">
                {itemType === 'file' && (
                  <label className="wfc-field">
                    <span>{t('inspector.listOrderKey')}</span>
                    <select
                      value={order.key || 'name'}
                      onChange={(event) => setOrder({ ...order, key: event.target.value })}
                    >
                      {STUDIO_LIST_FILE_KEYS.map((key) => (
                        <option key={key} value={key}>{key}</option>
                      ))}
                    </select>
                  </label>
                )}
                <label className="wfc-field">
                  <span>{t('inspector.listOrderDirection')}</span>
                  <select
                    value={order.direction}
                    onChange={(event) => setOrder({
                      ...order,
                      direction: event.target.value === 'desc' ? 'desc' : 'asc',
                    })}
                  >
                    <option value="asc">{t('inspector.listOrderAsc')}</option>
                    <option value="desc">{t('inspector.listOrderDesc')}</option>
                  </select>
                </label>
              </div>
              <small className="wfc-list-hint">{t('inspector.listOrderHint')}</small>
            </>
          )}
        </div>
        <div className="wfc-list-section">
          <label className="wfc-field wfc-check">
            <input
              type="checkbox"
              checked={limit.enabled === true}
              onChange={(event) => updateSelectedData({
                listLimit: { ...limit, enabled: event.target.checked },
              })}
            />
            <span>{t('inspector.listLimitEnabled')}</span>
          </label>
          {limit.enabled && (
            <label className="wfc-field">
              <span>{t('inspector.listLimitSize')}</span>
              <input
                type="number"
                min={-1}
                max={100000}
                step={1}
                value={limit.size}
                onChange={(event) => {
                  const raw = event.target.value
                  const value = raw === '' ? 10 : Number(raw)
                  updateSelectedData({
                    listLimit: { ...limit, size: Number.isFinite(value) ? Math.floor(value) : 10 },
                  })
                }}
              />
              <small>{t('inspector.listLimitHint')}</small>
            </label>
          )}
        </div>
        <p className="wfc-inspector-hint">{t('inspector.listOutputHint')}</p>
      </div>
    )
  }

  const renderIterationEditor = () => {
    if (!selectedData || selectedData.kind !== 'iteration') return null
    const iterationId = selectedNode?.id ?? ''
    const bodyOrder = selectedData.bodyOrder ?? []
    const bodyChildren = bodyOrder.map((id) => nodes.find((node) => node.id === id))
    const errorMode = selectedData.errorHandleMode ?? 'terminated'
    const itemHint = t('inspector.iterationItemHint').replace(/<[^>]+>/g, iterationId)
    return (
      <div className="wfc-iteration-editor">
        <p className="wfc-inspector-hint">{t('inspector.iterationInputHint')}</p>
        <label className="wfc-field">
          <span>{t('inspector.iterationInput')}</span>
          <textarea
            value={selectedData.iteratorSource ?? '{{input}}'}
            onChange={(event) => updateSelectedData({ iteratorSource: event.target.value })}
            rows={2}
            placeholder="{{input}}"
            spellCheck={false}
          />
        </label>
        <label className="wfc-field wfc-check">
          <input
            type="checkbox"
            checked={selectedData.isParallel === true}
            onChange={(event) => updateSelectedData({ isParallel: event.target.checked })}
          />
          <span>{t('inspector.iterationParallel')}</span>
        </label>
        <p className="wfc-inspector-hint">{t('inspector.iterationParallelHint')}</p>
        {selectedData.isParallel === true && (
          <label className="wfc-field">
            <span>{t('inspector.iterationParallelNums')}</span>
            <input
              type="number"
              min={1}
              max={STUDIO_ITERATION_MAX_PARALLEL}
              step={1}
              value={selectedData.parallelNums ?? 10}
              onChange={(event) => updateSelectedData({
                parallelNums: Math.min(
                  STUDIO_ITERATION_MAX_PARALLEL,
                  Math.max(1, Math.floor(Number(event.target.value) || 1)),
                ),
              })}
            />
          </label>
        )}
        <label className="wfc-field">
          <span>{t('inspector.iterationErrorMode')}</span>
          <select
            value={errorMode}
            onChange={(event) => updateSelectedData({
              errorHandleMode: event.target.value as StudioIterationErrorMode,
            })}
          >
            {STUDIO_ITERATION_ERROR_MODES.map((mode) => (
              <option key={mode} value={mode}>{t(ITERATION_ERROR_MODE_LABEL_KEYS[mode])}</option>
            ))}
          </select>
          <small>{t('inspector.iterationErrorModeHint')}</small>
        </label>
        <label className="wfc-field wfc-check">
          <input
            type="checkbox"
            checked={selectedData.flattenOutput !== false}
            onChange={(event) => updateSelectedData({ flattenOutput: event.target.checked })}
          />
          <span>{t('inspector.iterationFlatten')}</span>
        </label>
        <p className="wfc-inspector-hint">{t('inspector.iterationFlattenHint')}</p>
        <div className="wfc-field">
          <span>{t('inspector.iterationBody')}</span>
          <div className="wfc-iteration-body-list">
            {bodyChildren.length === 0 && (
              <p className="wfc-inspector-hint">{t('inspector.iterationNoBody')}</p>
            )}
            {bodyChildren.map((child, index) => {
              if (!child) return null
              const childData = child.data as unknown as StudioNodeData
              return (
                <div className="wfc-iteration-body-row" key={child.id}>
                  <span className="wfc-iteration-step-index">{index + 1}</span>
                  <span className="wfc-iteration-step-tag">{NODE_TAGS[childData.kind]}</span>
                  <span className="wfc-iteration-step-title" title={childData.title}>{childData.title}</span>
                  <span className="wfc-iteration-step-actions">
                    <button
                      type="button"
                      className="wfc-iteration-step-btn"
                      onClick={() => moveContainerChild(iterationId, String(child.id), -1)}
                      disabled={index === 0}
                      title={t('inspector.iterationMoveUp')}
                      aria-label={t('inspector.iterationMoveUp')}
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      className="wfc-iteration-step-btn"
                      onClick={() => moveContainerChild(iterationId, String(child.id), 1)}
                      disabled={index === bodyChildren.length - 1}
                      title={t('inspector.iterationMoveDown')}
                      aria-label={t('inspector.iterationMoveDown')}
                    >
                      ↓
                    </button>
                    <button
                      type="button"
                      className="wfc-iteration-step-btn"
                      onClick={() => setSelectedId(String(child.id))}
                    >
                      {t('inspector.iterationEditStep')}
                    </button>
                    <button
                      type="button"
                      className="wfc-iteration-step-btn is-danger"
                      onClick={() => removeContainerChild(iterationId, String(child.id))}
                    >
                      {t('inspector.iterationRemoveStep')}
                    </button>
                  </span>
                </div>
              )
            })}
          </div>
          <select
            className="wfc-iteration-add"
            value=""
            onChange={(event) => {
              const kind = event.target.value as StudioNodeKind
              if (kind) addContainerChild(iterationId, kind)
            }}
          >
            <option value="">{t('inspector.iterationAddStep')}</option>
            {STUDIO_ITERATION_BODY_KINDS.map((kind) => (
              <option key={kind} value={kind}>{t(ITERATION_KIND_LABEL_KEYS[kind])}</option>
            ))}
          </select>
          <small>{t('inspector.iterationBodyHint')}</small>
        </div>
        <div className="wfc-field">
          <span>{t('inspector.iterationOutput')}</span>
          <div className="wfc-iteration-output-row">
            <label className="wfc-field">
              <span>{t('inspector.iterationOutputNode')}</span>
              <select
                value={selectedData.outputNodeId ?? ''}
                onChange={(event) => updateSelectedData({ outputNodeId: event.target.value })}
                disabled={bodyChildren.length === 0}
              >
                <option value="">—</option>
                {bodyChildren.map((child) => {
                  if (!child) return null
                  const childData = child.data as unknown as StudioNodeData
                  return <option key={child.id} value={String(child.id)}>{childData.title}</option>
                })}
              </select>
            </label>
            <label className="wfc-field">
              <span>{t('inspector.iterationOutputField')}</span>
              <input
                value={selectedData.outputField ?? 'text'}
                onChange={(event) => updateSelectedData({ outputField: event.target.value })}
                placeholder="text"
                spellCheck={false}
              />
            </label>
          </div>
          <small>{t('inspector.iterationOutputFieldHint')}</small>
          <small>{t('inspector.iterationOutputHint')}</small>
        </div>
        <p className="wfc-inspector-hint">{itemHint}</p>
      </div>
    )
  }

  const renderLoopEditor = () => {
    if (!selectedData || selectedData.kind !== 'loop') return null
    const loopId = selectedNode?.id ?? ''
    const loopCount = selectedData.loopCount ?? 10
    const variables = selectedData.loopVariables ?? []
    const breakConditions = selectedData.breakConditions ?? []
    const breakLogic = selectedData.breakLogic ?? 'and'
    const bodyOrder = selectedData.bodyOrder ?? []
    const bodyChildren = bodyOrder.map((id) => nodes.find((node) => node.id === id))
    const updateVariables = (next: StudioLoopVariable[]): void => updateSelectedData({ loopVariables: next })
    const updateBreakConditions = (next: IfElseCondition[]): void => updateSelectedData({ breakConditions: next })
    const changeVariable = (index: number, patch: Partial<StudioLoopVariable>): void => {
      updateVariables(variables.map((item, current) => current === index ? { ...item, ...patch } : item))
    }
    const changeType = (index: number, varType: StudioLoopVariable['varType']): void => {
      const current = variables[index]
      if (!current) return
      let value = current.value
      if (current.valueType === 'constant') {
        if (varType === 'number') value = /^-?(?:\d+\.?\d*|\.\d+)$/.test(value.trim()) ? value : '0'
        else if (varType === 'boolean') value = value.trim().toLowerCase() === 'true' ? 'true' : 'false'
        else if (varType === 'object') value = value.trim().startsWith('{') ? value : '{}'
        else if (varType.startsWith('array[')) value = value.trim().startsWith('[') ? value : '[]'
        else if (varType === 'string' && ['0', 'true', 'false', '{}', '[]'].includes(value.trim())) value = ''
      }
      changeVariable(index, { varType, value })
    }
    const changeMode = (index: number, valueType: StudioLoopVariable['valueType']): void => {
      const current = variables[index]
      if (!current) return
      let value = current.value
      const reference = /^\{\{\s*(?:input|#[^{}]+#)\s*\}\}$/.test(value.trim())
      if (valueType === 'variable' && !reference) value = '{{input}}'
      if (valueType === 'constant' && reference) value = ''
      changeVariable(index, { valueType, value })
    }
    const addVariable = (): void => {
      if (variables.length >= 20) return
      const used = new Set(variables.map((item) => item.label))
      let index = variables.length + 1
      let label = `var${index}`
      while (used.has(label)) {
        index += 1
        label = `var${index}`
      }
      updateVariables([...variables, { label, varType: 'string', valueType: 'constant', value: '' }])
    }
    const changeCondition = (index: number, patch: Partial<IfElseCondition>): void => {
      updateBreakConditions(breakConditions.map((item, current) => current === index ? { ...item, ...patch } : item))
    }
    const addBreakCondition = (): void => {
      if (breakConditions.length >= 20) return
      const firstVariable = variables[0]?.label
      updateBreakConditions([...breakConditions, {
        left: firstVariable ? `{{#nodes.${loopId}.${firstVariable}#}}` : `{{#nodes.${loopId}.loop_round#}}`,
        operator: 'gte',
        right: '2',
      }])
    }
    const itemHint = t('inspector.loopItemHint').split('LOOPID').join(loopId)
    return (
      <div className="wfc-loop-editor">
        <label className="wfc-field">
          <span>{t('inspector.loopCount')}</span>
          <input
            type="number"
            min={1}
            max={STUDIO_LOOP_MAX_COUNT}
            step={1}
            value={loopCount}
            onChange={(event) => updateSelectedData({
              loopCount: Math.min(
                STUDIO_LOOP_MAX_COUNT,
                Math.max(1, Math.floor(Number(event.target.value) || 1)),
              ),
            })}
          />
          <small>{t('inspector.loopCountHint')}</small>
        </label>

        <div className="wfc-field">
          <span>{t('inspector.loopVariables')}</span>
          <div className="wfc-loop-variables">
            {variables.map((variable, index) => (
              <div className="wfc-loop-variable" key={`${index}-${variable.label}`}>
                <div className="wfc-loop-variable-head">
                  <span>#{index + 1}</span>
                  <button
                    className="wfc-link-danger"
                    type="button"
                    onClick={() => updateVariables(variables.filter((_, current) => current !== index))}
                  >
                    {t('inspector.loopVariableRemove')}
                  </button>
                </div>
                <div className="wfc-loop-variable-grid">
                  <label className="wfc-field">
                    <span>{t('inspector.loopVariableName')}</span>
                    <input
                      value={variable.label}
                      onChange={(event) => changeVariable(index, { label: event.target.value })}
                      spellCheck={false}
                    />
                  </label>
                  <label className="wfc-field">
                    <span>{t('inspector.loopVariableType')}</span>
                    <select
                      value={variable.varType}
                      onChange={(event) => changeType(index, event.target.value as StudioLoopVariable['varType'])}
                    >
                      {STUDIO_LOOP_VARIABLE_TYPES.map((type) => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </label>
                  <label className="wfc-field">
                    <span>{t('inspector.loopVariableMode')}</span>
                    <select
                      value={variable.valueType}
                      onChange={(event) => changeMode(index, event.target.value as StudioLoopVariable['valueType'])}
                    >
                      <option value="constant">{t('inspector.loopVariableValueConstant')}</option>
                      <option value="variable">{t('inspector.loopVariableValueVariable')}</option>
                    </select>
                  </label>
                  <label className="wfc-field wfc-loop-variable-value">
                    <span>{t('inspector.loopVariableValue')}</span>
                    <input
                      value={variable.value}
                      onChange={(event) => changeVariable(index, { value: event.target.value })}
                      placeholder={variable.valueType === 'variable' ? '{{input}}' : variable.varType.startsWith('array[') ? '[]' : variable.varType === 'object' ? '{}' : variable.varType === 'boolean' ? 'false' : variable.varType === 'number' ? '0' : ''}
                      spellCheck={false}
                    />
                  </label>
                </div>
              </div>
            ))}
          </div>
          <button className="wfc-btn" type="button" onClick={addVariable} disabled={variables.length >= 20}>
            {t('inspector.loopVariableAdd')}
          </button>
          <small>{t('inspector.loopVariablesHint')}</small>
          <small>{t('inspector.loopVariableUpdateHint')}</small>
        </div>

        <div className="wfc-field">
          <span>{t('inspector.loopBreak')}</span>
          <label className="wfc-field">
            <span>{t('inspector.logic')}</span>
            <select
              value={breakLogic}
              onChange={(event) => updateSelectedData({ breakLogic: event.target.value === 'or' ? 'or' : 'and' })}
            >
              <option value="and">{t('inspector.logicAnd')}</option>
              <option value="or">{t('inspector.logicOr')}</option>
            </select>
          </label>
          {breakConditions.map((condition, index) => (
            <div className="wfc-condition" key={index}>
              <div className="wfc-condition-head">
                <span>{t('inspector.condition')} {index + 1}</span>
                <button
                  className="wfc-link-danger"
                  type="button"
                  onClick={() => updateBreakConditions(breakConditions.filter((_, current) => current !== index))}
                >
                  {t('inspector.remove')}
                </button>
              </div>
              <label className="wfc-field">
                <span>{t('inspector.conditionLeft')}</span>
                <input
                  value={condition.left}
                  onChange={(event) => changeCondition(index, { left: event.target.value })}
                  placeholder="{{#nodes.loop_1.n#}}"
                  spellCheck={false}
                />
              </label>
              <label className="wfc-field">
                <span>{t('inspector.conditionOperator')}</span>
                <select
                  value={condition.operator}
                  onChange={(event) => changeCondition(index, { operator: event.target.value as ComparisonOperator })}
                >
                  {COMPARISON_OPERATORS.map((operator) => (
                    <option key={operator} value={operator}>{t(`operator.${operator}` as keyof typeof zh)}</option>
                  ))}
                </select>
              </label>
              {condition.operator !== 'isEmpty' && condition.operator !== 'isNotEmpty' && (
                <label className="wfc-field">
                  <span>{t('inspector.conditionRight')}</span>
                  <input
                    value={condition.right}
                    onChange={(event) => changeCondition(index, { right: event.target.value })}
                    placeholder="value"
                    spellCheck={false}
                  />
                </label>
              )}
            </div>
          ))}
          <button className="wfc-btn" type="button" onClick={addBreakCondition} disabled={breakConditions.length >= 20}>
            {t('inspector.loopBreakAdd')}
          </button>
          <small>{t('inspector.loopBreakHint')}</small>
        </div>

        <div className="wfc-field">
          <span>{t('inspector.loopBody')}</span>
          <div className="wfc-iteration-body-list">
            {bodyChildren.length === 0 && (
              <p className="wfc-inspector-hint">{t('inspector.loopNoBody')}</p>
            )}
            {bodyChildren.map((child, index) => {
              if (!child) return null
              const childData = child.data as unknown as StudioNodeData
              return (
                <div className="wfc-iteration-body-row" key={child.id}>
                  <span className="wfc-iteration-step-index">{index + 1}</span>
                  <span className="wfc-iteration-step-tag">{NODE_TAGS[childData.kind]}</span>
                  <span className="wfc-iteration-step-title" title={childData.title}>{childData.title}</span>
                  <span className="wfc-iteration-step-actions">
                    <button
                      type="button"
                      className="wfc-iteration-step-btn"
                      onClick={() => moveContainerChild(loopId, String(child.id), -1)}
                      disabled={index === 0}
                      title={t('inspector.iterationMoveUp')}
                      aria-label={t('inspector.iterationMoveUp')}
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      className="wfc-iteration-step-btn"
                      onClick={() => moveContainerChild(loopId, String(child.id), 1)}
                      disabled={index === bodyChildren.length - 1}
                      title={t('inspector.iterationMoveDown')}
                      aria-label={t('inspector.iterationMoveDown')}
                    >
                      ↓
                    </button>
                    {childData.kind !== 'loop-end' && (
                      <button
                        type="button"
                        className="wfc-iteration-step-btn"
                        onClick={() => setSelectedId(String(child.id))}
                      >
                        {t('inspector.iterationEditStep')}
                      </button>
                    )}
                    <button
                      type="button"
                      className="wfc-iteration-step-btn is-danger"
                      onClick={() => removeContainerChild(loopId, String(child.id))}
                    >
                      {t('inspector.iterationRemoveStep')}
                    </button>
                  </span>
                </div>
              )
            })}
          </div>
          <select
            className="wfc-iteration-add"
            value=""
            onChange={(event) => {
              const kind = event.target.value as StudioNodeKind
              if (kind) addContainerChild(loopId, kind)
            }}
          >
            <option value="">{t('inspector.iterationAddStep')}</option>
            {STUDIO_LOOP_BODY_KINDS.map((kind) => (
              <option key={kind} value={kind}>{t(LOOP_KIND_LABEL_KEYS[kind])}</option>
            ))}
          </select>
          <small>{t('inspector.loopBodyHint')}</small>
        </div>

        <p className="wfc-inspector-hint">{t('inspector.loopOutputHint')}</p>
        <p className="wfc-inspector-hint">{itemHint}</p>
      </div>
    )
  }

  const renderIntegrationTriggerEditor = () => {
    if (!selectedData || selectedData.kind !== 'trigger-integration') return null
    let fields: string[] = []
    let schemaError = ''
    try {
      fields = Object.keys(parseIntegrationOutputSchema(selectedData.integrationOutputSchema).properties)
    } catch (error) {
      schemaError = error instanceof Error ? error.message : String(error)
    }
    const hasDifyMetadata = Boolean(
      selectedData.integrationProviderId
      || selectedData.integrationProviderType
      || selectedData.integrationSubscriptionId
      || selectedData.integrationPluginUniqueIdentifier,
    )
    const endpointExample = JSON.stringify({
      args: {
        id: currentId,
        nodeId: selectedId,
        eventName: selectedData.integrationEventName?.trim() || 'event.received',
        payload: integrationSamplePayload(selectedData.integrationOutputSchema, selectedData.integrationEventParameters),
      },
    }, null, 2)
    return (
      <div className="wfc-loop-editor wfc-integration-editor">
        <label className="wfc-field">
          <span>{t('inspector.integrationEventName')}</span>
          <input
            value={selectedData.integrationEventName ?? ''}
            onChange={(event) => updateSelectedData({ integrationEventName: event.target.value })}
            placeholder={t('inspector.integrationEventNamePlaceholder')}
            spellCheck={false}
          />
        </label>
        <label className="wfc-field">
          <span>{t('inspector.integrationEventLabel')}</span>
          <input
            value={selectedData.integrationEventLabel ?? ''}
            onChange={(event) => updateSelectedData({ integrationEventLabel: event.target.value })}
            spellCheck={false}
          />
        </label>
        <label className="wfc-field">
          <span>{t('inspector.integrationProviderName')}</span>
          <input
            value={selectedData.integrationProviderName ?? ''}
            onChange={(event) => updateSelectedData({ integrationProviderName: event.target.value })}
            spellCheck={false}
          />
        </label>
        <label className="wfc-field">
          <span>{t('inspector.integrationOutputSchema')}</span>
          <textarea
            rows={8}
            value={selectedData.integrationOutputSchema ?? ''}
            onChange={(event) => updateSelectedData({ integrationOutputSchema: event.target.value })}
            spellCheck={false}
          />
          <small>{t('inspector.integrationOutputSchemaHint')}</small>
        </label>
        {schemaError !== '' ? (
          <p className="wfc-schedule-error">{t('inspector.scheduleInvalid')}：{schemaError}</p>
        ) : (
          <div className="wfc-integration-fields">
            <span>{t('inspector.integrationFields')}:</span>
            {fields.length > 0
              ? fields.map((field) => <code key={field}>{field}</code>)
              : <small>{t('inspector.integrationNoFields')}</small>}
          </div>
        )}
        <label className="wfc-field">
          <span>{t('inspector.integrationEventParameters')}</span>
          <textarea
            rows={3}
            value={selectedData.integrationEventParameters ?? ''}
            onChange={(event) => updateSelectedData({ integrationEventParameters: event.target.value })}
            placeholder="{}"
            spellCheck={false}
          />
          <small>{t('inspector.integrationEventParametersHint')}</small>
        </label>
        <div className="wfc-field">
          <span>{t('inspector.integrationEndpoint')}</span>
          <code className="wfc-integration-endpoint">POST /workflow-canvas/integration-event</code>
          <pre className="wfc-integration-request">{endpointExample}</pre>
          <small>{t('inspector.integrationEndpointHint')}</small>
        </div>
        <button
          className="wfc-btn wfc-human-action is-primary"
          type="button"
          onClick={() => { void handleIntegrationTest() }}
          disabled={busy !== null || integrationBusy}
        >
          {integrationBusy ? t('inspector.integrationTesting') : `▶ ${t('inspector.integrationTest')}`}
        </button>
        <p className="wfc-inspector-hint">{t('inspector.integrationHint')}</p>
        {hasDifyMetadata && <p className="wfc-inspector-hint">{t('inspector.integrationMetadataHint')}</p>}
      </div>
    )
  }

  const renderWebhookTriggerEditor = () => {
    if (!selectedData || selectedData.kind !== 'trigger-webhook' || !selectedId) return null
    const method = selectedData.webhookMethod ?? 'POST'
    const contentType = selectedData.webhookContentType ?? 'application/json'
    const headers = selectedData.webhookHeaders ?? []
    const params = selectedData.webhookParams ?? []
    const bodyParams = selectedData.webhookBody ?? []
    const allowedBodyTypes = webhookBodyTypesForContentType(contentType)
    const updateHeaders = (next: StudioWebhookHeader[]): void => updateSelectedData({ webhookHeaders: next })
    const updateParams = (next: StudioWebhookQueryParam[]): void => updateSelectedData({ webhookParams: next })
    const updateBodyParams = (next: StudioWebhookBodyParam[]): void => updateSelectedData({ webhookBody: next })
    const uniqueName = (prefix: string, used: Set<string>): string => {
      let index = 1
      while (used.has(`${prefix}${index}`)) index += 1
      return `${prefix}${index}`
    }
    const addHeader = (): void => {
      if (headers.length >= STUDIO_WEBHOOK_MAX_HEADERS) return
      const name = uniqueName('X-Custom-', new Set(headers.map((header) => header.name)))
      updateHeaders([...headers, { name, required: false }])
    }
    const addParam = (): void => {
      if (params.length >= STUDIO_WEBHOOK_MAX_PARAMS) return
      const name = uniqueName('param_', new Set(params.map((param) => param.name)))
      updateParams([...params, { name, type: 'string', required: false }])
    }
    const addBodyParam = (): void => {
      if (bodyParams.length >= STUDIO_WEBHOOK_MAX_BODY_PARAMS) return
      const name = uniqueName('field_', new Set(bodyParams.map((param) => param.name)))
      const type = allowedBodyTypes[0] ?? 'string'
      updateBodyParams([...bodyParams, { name, type, required: false }])
    }
    const changeContentType = (next: StudioWebhookContentType): void => {
      const nextAllowed = webhookBodyTypesForContentType(next)
      updateSelectedData({
        webhookContentType: next,
        webhookBody: bodyParams.map((param) => (
          nextAllowed.includes(param.type) ? param : { ...param, type: nextAllowed[0] ?? 'string' }
        )),
      })
    }
    const outputFields = webhookOutputFieldNames(selectedData)
    const sample = webhookSampleRequest(selectedData)
    const endpointUrl = studioPath(
      `webhook/${encodeURIComponent(currentId)}/${encodeURIComponent(selectedId)}`,
    )
    const preview = JSON.stringify({
      method: sample.method,
      headers: sample.headers,
      query: sample.query,
      body: method === 'GET' || method === 'HEAD' ? null : sample.body,
    }, null, 2)
    return (
      <div className="wfc-loop-editor wfc-webhook-editor">
        <p className="wfc-inspector-hint">{t('inspector.webhookHint')}</p>
        <div className="wfc-loop-variable-grid">
          <label className="wfc-field">
            <span>{t('inspector.webhookMethod')}</span>
            <select
              value={method}
              onChange={(event) => updateSelectedData({ webhookMethod: event.target.value as StudioWebhookMethod })}
            >
              {STUDIO_WEBHOOK_METHODS.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
          <label className="wfc-field">
            <span>{t('inspector.webhookContentType')}</span>
            <select
              value={contentType}
              onChange={(event) => changeContentType(event.target.value as StudioWebhookContentType)}
            >
              {STUDIO_WEBHOOK_CONTENT_TYPES.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
        </div>
        <div className="wfc-loop-variable-grid">
          <label className="wfc-field">
            <span>{t('inspector.webhookStatusCode')}</span>
            <input
              type="number"
              min={STUDIO_WEBHOOK_STATUS_MIN}
              max={STUDIO_WEBHOOK_STATUS_MAX}
              value={selectedData.webhookStatusCode ?? 200}
              onChange={(event) => updateSelectedData({ webhookStatusCode: Number(event.target.value) })}
            />
          </label>
          <label className="wfc-field wfc-check">
            <input
              type="checkbox"
              checked={selectedData.webhookAsyncMode !== false}
              onChange={(event) => updateSelectedData({ webhookAsyncMode: event.target.checked })}
            />
            <span>{t('inspector.webhookAsyncMode')}</span>
          </label>
        </div>
        <small>{t('inspector.webhookStatusCodeHint')} {t('inspector.webhookAsyncHint')}</small>
        <label className="wfc-field">
          <span>{t('inspector.webhookResponseBody')}</span>
          <textarea
            rows={3}
            value={selectedData.webhookResponseBody ?? ''}
            onChange={(event) => updateSelectedData({ webhookResponseBody: event.target.value })}
            placeholder={'{"ok": true}'}
            spellCheck={false}
          />
          <small>{t('inspector.webhookResponseBodyHint')}</small>
        </label>

        <div className="wfc-field">
          <span>{t('inspector.webhookHeaders')}</span>
          <div className="wfc-loop-variables">
            {headers.map((header, index) => (
              <div className="wfc-loop-variable" key={index}>
                <div className="wfc-loop-variable-head">
                  <span>#{index + 1}</span>
                  <button
                    className="wfc-link-danger"
                    type="button"
                    onClick={() => updateHeaders(headers.filter((_, currentIndex) => currentIndex !== index))}
                  >
                    {t('inspector.webhookRemove')}
                  </button>
                </div>
                <div className="wfc-loop-variable-grid">
                  <label className="wfc-field">
                    <span>{t('inspector.webhookName')}</span>
                    <input
                      value={header.name}
                      onChange={(event) => updateHeaders(headers.map((item, currentIndex) => (
                        currentIndex === index ? { ...item, name: event.target.value } : item
                      )))}
                      spellCheck={false}
                    />
                  </label>
                  <label className="wfc-field wfc-check">
                    <input
                      type="checkbox"
                      checked={header.required}
                      onChange={(event) => updateHeaders(headers.map((item, currentIndex) => (
                        currentIndex === index ? { ...item, required: event.target.checked } : item
                      )))}
                    />
                    <span>{t('inspector.webhookRequired')}</span>
                  </label>
                </div>
              </div>
            ))}
          </div>
          <button
            className="wfc-btn"
            type="button"
            onClick={addHeader}
            disabled={headers.length >= STUDIO_WEBHOOK_MAX_HEADERS}
          >
            {t('inspector.webhookAddHeader')}
          </button>
          <small>{t('inspector.webhookHeadersHint')}</small>
        </div>

        <div className="wfc-field">
          <span>{t('inspector.webhookParams')}</span>
          <div className="wfc-loop-variables">
            {params.map((param, index) => (
              <div className="wfc-loop-variable" key={index}>
                <div className="wfc-loop-variable-head">
                  <span>#{index + 1}</span>
                  <button
                    className="wfc-link-danger"
                    type="button"
                    onClick={() => updateParams(params.filter((_, currentIndex) => currentIndex !== index))}
                  >
                    {t('inspector.webhookRemove')}
                  </button>
                </div>
                <div className="wfc-loop-variable-grid">
                  <label className="wfc-field">
                    <span>{t('inspector.webhookName')}</span>
                    <input
                      value={param.name}
                      onChange={(event) => updateParams(params.map((item, currentIndex) => (
                        currentIndex === index ? { ...item, name: event.target.value } : item
                      )))}
                      spellCheck={false}
                    />
                  </label>
                  <label className="wfc-field">
                    <span>{t('inspector.webhookType')}</span>
                    <select
                      value={param.type}
                      onChange={(event) => updateParams(params.map((item, currentIndex) => (
                        currentIndex === index
                          ? { ...item, type: event.target.value as StudioWebhookQueryType }
                          : item
                      )))}
                    >
                      {STUDIO_WEBHOOK_QUERY_TYPES.map((item) => <option key={item} value={item}>{item}</option>)}
                    </select>
                  </label>
                  <label className="wfc-field wfc-check">
                    <input
                      type="checkbox"
                      checked={param.required}
                      onChange={(event) => updateParams(params.map((item, currentIndex) => (
                        currentIndex === index ? { ...item, required: event.target.checked } : item
                      )))}
                    />
                    <span>{t('inspector.webhookRequired')}</span>
                  </label>
                </div>
              </div>
            ))}
          </div>
          <button
            className="wfc-btn"
            type="button"
            onClick={addParam}
            disabled={params.length >= STUDIO_WEBHOOK_MAX_PARAMS}
          >
            {t('inspector.webhookAddParam')}
          </button>
          <small>{t('inspector.webhookParamsHint')}</small>
        </div>

        <div className="wfc-field">
          <span>{t('inspector.webhookBody')}</span>
          <div className="wfc-loop-variables">
            {bodyParams.map((param, index) => {
              const typeOptions = allowedBodyTypes.includes(param.type)
                ? allowedBodyTypes
                : [...allowedBodyTypes, param.type]
              return (
                <div className="wfc-loop-variable" key={index}>
                  <div className="wfc-loop-variable-head">
                    <span>#{index + 1}</span>
                    <button
                      className="wfc-link-danger"
                      type="button"
                      onClick={() => updateBodyParams(bodyParams.filter((_, currentIndex) => currentIndex !== index))}
                    >
                      {t('inspector.webhookRemove')}
                    </button>
                  </div>
                  <div className="wfc-loop-variable-grid">
                    <label className="wfc-field">
                      <span>{t('inspector.webhookName')}</span>
                      <input
                        value={param.name}
                        onChange={(event) => updateBodyParams(bodyParams.map((item, currentIndex) => (
                          currentIndex === index ? { ...item, name: event.target.value } : item
                        )))}
                        spellCheck={false}
                      />
                    </label>
                    <label className="wfc-field">
                      <span>{t('inspector.webhookType')}</span>
                      <select
                        value={param.type}
                        onChange={(event) => updateBodyParams(bodyParams.map((item, currentIndex) => (
                          currentIndex === index
                            ? { ...item, type: event.target.value as StudioWebhookBodyType }
                            : item
                        )))}
                      >
                        {typeOptions.map((item) => <option key={item} value={item}>{item}</option>)}
                      </select>
                    </label>
                    <label className="wfc-field wfc-check">
                      <input
                        type="checkbox"
                        checked={param.required}
                        onChange={(event) => updateBodyParams(bodyParams.map((item, currentIndex) => (
                          currentIndex === index ? { ...item, required: event.target.checked } : item
                        )))}
                      />
                      <span>{t('inspector.webhookRequired')}</span>
                    </label>
                  </div>
                </div>
              )
            })}
          </div>
          <button
            className="wfc-btn"
            type="button"
            onClick={addBodyParam}
            disabled={bodyParams.length >= STUDIO_WEBHOOK_MAX_BODY_PARAMS}
          >
            {t('inspector.webhookAddBody')}
          </button>
          <small>{t('inspector.webhookBodyHint')}</small>
        </div>

        <div className="wfc-field">
          <span>{t('inspector.webhookOutputFields')}</span>
          <div className="wfc-integration-fields">
            {outputFields.map((field) => <code key={field}>{field}</code>)}
          </div>
          <small>{t('inspector.webhookOutputHint')}</small>
        </div>

        <div className="wfc-field">
          <span>{t('inspector.webhookEndpoint')}</span>
          <code className="wfc-integration-endpoint">{endpointUrl}</code>
          <small>{t('inspector.webhookEndpointHint')}</small>
        </div>
        <div className="wfc-field">
          <span>{t('inspector.webhookRequestPreview')}</span>
          <pre className="wfc-integration-request">{preview}</pre>
        </div>
        <button
          className="wfc-btn wfc-human-action is-primary"
          type="button"
          onClick={() => { void handleWebhookTest() }}
          disabled={busy !== null || webhookBusy}
        >
          {webhookBusy ? t('inspector.webhookTesting') : `▶ ${t('inspector.webhookTest')}`}
        </button>
        <div className="wfc-field">
          <span>{t('inspector.webhookTestResult')}</span>
          {webhookTestResult ? (
            <div className="wfc-webhook-response">
              <strong>{`HTTP ${webhookTestResult.status} ${webhookTestResult.statusText}`}</strong>
              <pre>{webhookTestResult.body || '—'}</pre>
            </div>
          ) : <small>{t('inspector.webhookNoResult')}</small>}
        </div>
      </div>
    )
  }

  const renderScheduleTriggerEditor = () => {
    if (!selectedData || selectedData.kind !== 'trigger-schedule') return null
    const defaults = defaultScheduleSpec()
    const mode = selectedData.scheduleMode ?? defaults.mode
    const frequency = selectedData.scheduleFrequency ?? defaults.frequency
    const visual = selectedData.scheduleVisualConfig ?? defaults.visualConfig
    const timezone = selectedData.scheduleTimezone ?? defaults.timezone
    const spec = scheduleSpecOf(selectedData)
    const updateVisual = (patch: Partial<typeof visual>): void => {
      updateSelectedData({ scheduleVisualConfig: { ...visual, ...patch } })
    }
    let compiled = ''
    let upcoming: string[] = []
    let scheduleError = ''
    try {
      compiled = effectiveScheduleCron(spec)
      upcoming = nextCronOccurrences(compiled, spec.timezone, Date.now(), 3)
    } catch (error) {
      scheduleError = error instanceof Error ? error.message : String(error)
    }
    const weekdayLabel = (day: StudioScheduleWeekday): string => t(`inspector.scheduleWeekday${day.charAt(0).toUpperCase()}${day.slice(1)}` as keyof typeof zh)
    const toggleWeekday = (day: StudioScheduleWeekday, checked: boolean): void => {
      const next = checked
        ? [...visual.weekdays, day]
        : visual.weekdays.filter((item) => item !== day)
      updateVisual({ weekdays: STUDIO_SCHEDULE_WEEKDAYS.filter((item) => next.includes(item)) })
    }
    const toggleMonthlyDay = (day: StudioScheduleMonthlyDay, checked: boolean): void => {
      const current = visual.monthlyDays
      const next = checked
        ? [...current, day]
        : current.filter((item) => item !== day)
      const numbers = [...new Set(next.filter((item): item is number => typeof item === 'number'))].sort((a, b) => a - b)
      updateVisual({ monthlyDays: [...numbers, ...(next.includes('last') ? ['last' as const] : [])] })
    }
    const formattedUpcoming = upcoming.map((iso) => {
      try {
        return new Date(iso).toLocaleString(undefined, { timeZone: spec.timezone })
      } catch {
        return iso
      }
    })
    const hint = t('inspector.scheduleHint').replace('<ID>', selectedId ?? '<id>')
    return (
      <div className="wfc-loop-editor wfc-schedule-editor">
        <label className="wfc-schedule-enabled">
          <input
            type="checkbox"
            checked={selectedData.scheduleEnabled !== false}
            onChange={(event) => updateSelectedData({ scheduleEnabled: event.target.checked })}
          />
          <span>{t('inspector.scheduleEnabled')}</span>
        </label>
        <small>{t('inspector.scheduleEnabledHint')}</small>

        <label className="wfc-field">
          <span>{t('inspector.scheduleMode')}</span>
          <select
            value={mode}
            onChange={(event) => updateSelectedData({ scheduleMode: event.target.value === 'cron' ? 'cron' : 'visual' })}
          >
            <option value="visual">{t('inspector.scheduleModeVisual')}</option>
            <option value="cron">{t('inspector.scheduleModeCron')}</option>
          </select>
        </label>

        {mode === 'visual' ? (
          <>
            <label className="wfc-field">
              <span>{t('inspector.scheduleFrequency')}</span>
              <select
                value={frequency}
                onChange={(event) => updateSelectedData({
                  scheduleFrequency: event.target.value as typeof frequency,
                })}
              >
                {STUDIO_SCHEDULE_FREQUENCIES.map((item) => (
                  <option key={item} value={item}>{t(`inspector.scheduleFrequency${item.charAt(0).toUpperCase()}${item.slice(1)}` as keyof typeof zh)}</option>
                ))}
              </select>
            </label>
            {frequency === 'hourly' ? (
              <label className="wfc-field">
                <span>{t('inspector.scheduleOnMinute')}</span>
                <input
                  type="number"
                  min={0}
                  max={59}
                  step={1}
                  value={visual.onMinute}
                  onChange={(event) => updateVisual({
                    onMinute: Math.min(59, Math.max(0, Math.floor(Number(event.target.value) || 0))),
                  })}
                />
              </label>
            ) : (
              <label className="wfc-field">
                <span>{t('inspector.scheduleTime')}</span>
                <input
                  value={visual.time}
                  onChange={(event) => updateVisual({ time: event.target.value })}
                  placeholder={t('inspector.scheduleTimePlaceholder')}
                  spellCheck={false}
                />
              </label>
            )}
            {frequency === 'weekly' && (
              <div className="wfc-field">
                <span>{t('inspector.scheduleWeekdays')}</span>
                <div className="wfc-schedule-checks">
                  {STUDIO_SCHEDULE_WEEKDAYS.map((day) => (
                    <label className="wfc-schedule-check" key={day}>
                      <input
                        type="checkbox"
                        checked={visual.weekdays.includes(day)}
                        onChange={(event) => toggleWeekday(day, event.target.checked)}
                      />
                      <span>{weekdayLabel(day)}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}
            {frequency === 'monthly' && (
              <div className="wfc-field">
                <span>{t('inspector.scheduleMonthlyDays')}</span>
                <div className="wfc-schedule-checks wfc-schedule-month-days">
                  {Array.from({ length: 31 }, (_, index) => index + 1).map((day) => (
                    <label className="wfc-schedule-check" key={day}>
                      <input
                        type="checkbox"
                        checked={visual.monthlyDays.includes(day)}
                        onChange={(event) => toggleMonthlyDay(day, event.target.checked)}
                      />
                      <span>{day}</span>
                    </label>
                  ))}
                  <label className="wfc-schedule-check">
                    <input
                      type="checkbox"
                      checked={visual.monthlyDays.includes('last')}
                      onChange={(event) => toggleMonthlyDay('last', event.target.checked)}
                    />
                    <span>last</span>
                  </label>
                </div>
              </div>
            )}
          </>
        ) : (
          <label className="wfc-field">
            <span>{t('inspector.scheduleCron')}</span>
            <input
              value={selectedData.scheduleCronExpression ?? ''}
              onChange={(event) => updateSelectedData({ scheduleCronExpression: event.target.value })}
              placeholder={t('inspector.scheduleCronPlaceholder')}
              spellCheck={false}
            />
            <small>{t('inspector.scheduleCronHint')}</small>
          </label>
        )}

        <label className="wfc-field">
          <span>{t('inspector.scheduleTimezone')}</span>
          <input
            value={timezone}
            onChange={(event) => updateSelectedData({ scheduleTimezone: event.target.value })}
            placeholder={t('inspector.scheduleTimezonePlaceholder')}
            spellCheck={false}
          />
          <small>{t('inspector.scheduleTimezoneHint')}</small>
        </label>

        {scheduleError !== '' ? (
          <p className="wfc-schedule-error">{t('inspector.scheduleInvalid')}：{scheduleError}</p>
        ) : (
          <>
            <p className="wfc-schedule-preview">
              <span>{t('inspector.scheduleCompiled')}:</span> <code>{compiled}</code>
            </p>
            <p className="wfc-schedule-preview">
              <span>{t('inspector.scheduleNext')}:</span>{' '}
              {formattedUpcoming.length > 0
                ? `${formattedUpcoming.join(' · ')} (${spec.timezone})`
                : t('inspector.scheduleNextNone')}
            </p>
          </>
        )}
        <p className="wfc-inspector-hint">{hint}</p>
      </div>
    )
  }

  const renderHumanInputEditor = () => {
    if (!selectedData || selectedData.kind !== 'human-input') return null
    const fields = selectedData.humanInputs ?? []
    const actions = selectedData.humanActions ?? []
    const updateFields = (next: StudioHumanInputField[]): void => updateSelectedData({ humanInputs: next })
    const updateActions = (next: StudioHumanInputAction[]): void => updateSelectedData({ humanActions: next })
    const fieldTypeLabel = (type: StudioHumanInputFieldType): string => {
      if (type === 'select') return t('inspector.humanFieldTypeSelect')
      if (type === 'file') return t('inspector.humanFieldTypeFile')
      if (type === 'file-list') return t('inspector.humanFieldTypeFileList')
      return t('inspector.humanFieldTypeParagraph')
    }
    const actionStyleLabel = (style: StudioHumanInputAction['buttonStyle']): string => {
      if (style === 'primary') return t('inspector.humanActionStylePrimary')
      if (style === 'accent') return t('inspector.humanActionStyleAccent')
      if (style === 'ghost') return t('inspector.humanActionStyleGhost')
      return t('inspector.humanActionStyleDefault')
    }
    const addField = (): void => {
      if (fields.length >= STUDIO_HUMAN_INPUT_MAX_FIELDS) return
      const used = new Set(fields.map((field) => field.name))
      let index = fields.length + 1
      let name = `field_${index}`
      while (used.has(name)) {
        index += 1
        name = `field_${index}`
      }
      let content = selectedData.formContent ?? ''
      const placeholder = `{{#$output.${name}#}}`
      if (!content.includes(placeholder)) {
        content = `${content}${content !== '' && !content.endsWith('\n') ? '\n' : ''}${placeholder}\n`
      }
      updateSelectedData({
        humanInputs: [...fields, { name, type: 'paragraph', defaultSource: 'constant', defaultValue: '' }],
        formContent: content,
      })
    }
    const changeField = (index: number, patch: Partial<StudioHumanInputField>): void => {
      const current = fields[index]
      if (!current) return
      const oldName = current.name
      const nextName = patch.name
      let content = selectedData.formContent ?? ''
      if (nextName !== undefined && nextName !== oldName && oldName !== '') {
        content = content.split(`{{#$output.${oldName}#}}`).join(`{{#$output.${nextName}#}}`)
      }
      updateSelectedData({
        humanInputs: fields.map((field, currentIndex) => currentIndex === index ? { ...field, ...patch } : field),
        formContent: content,
      })
    }
    const changeFieldType = (index: number, type: StudioHumanInputFieldType): void => {
      updateFields(fields.map((field, currentIndex) => {
        if (currentIndex !== index) return field
        if (type === 'select') {
          return { ...field, type, options: field.options && field.options.length > 0 ? field.options : ['选项 1', '选项 2'] }
        }
        if (type === 'paragraph') {
          return { ...field, type, defaultSource: field.defaultSource ?? 'constant', defaultValue: field.defaultValue ?? '' }
        }
        return { ...field, type }
      }))
    }
    const removeField = (index: number): void => {
      const current = fields[index]
      if (!current) return
      const content = (selectedData.formContent ?? '').split(`{{#$output.${current.name}#}}`).join('')
      updateSelectedData({
        humanInputs: fields.filter((_, currentIndex) => currentIndex !== index),
        formContent: content,
      })
    }
    const addAction = (): void => {
      if (actions.length >= STUDIO_HUMAN_INPUT_MAX_ACTIONS) return
      const used = new Set(actions.map((action) => action.id))
      let index = actions.length + 1
      let id = `action_${index}`
      while (used.has(id)) {
        index += 1
        id = `action_${index}`
      }
      updateActions([...actions, {
        id,
        title: `${t('inspector.humanDefaultActionTitle')} ${index}`,
        buttonStyle: 'default',
      }])
    }
    const changeAction = (index: number, patch: Partial<StudioHumanInputAction>): void => {
      const current = actions[index]
      if (!current) return
      if (patch.id !== undefined && patch.id !== current.id) {
        setEdges((currentEdges) => currentEdges.map((edge) => (
          edge.source === selectedId && edge.sourceHandle === current.id
            ? { ...edge, sourceHandle: patch.id as string }
            : edge
        )))
      }
      updateActions(actions.map((action, currentIndex) => currentIndex === index ? { ...action, ...patch } : action))
    }
    const removeAction = (index: number): void => {
      const current = actions[index]
      if (!current) return
      setEdges((currentEdges) => currentEdges.filter((edge) => !(edge.source === selectedId && edge.sourceHandle === current.id)))
      updateActions(actions.filter((_, currentIndex) => currentIndex !== index))
    }
    const timeout = selectedData.humanTimeout ?? STUDIO_HUMAN_INPUT_DEFAULT_TIMEOUT
    const timeoutUnit = selectedData.humanTimeoutUnit === 'day' ? 'day' : 'hour'
    return (
      <div className="wfc-loop-editor wfc-human-editor">
        <p className="wfc-inspector-hint">{t('inspector.humanInputHint')}</p>
        <label className="wfc-field">
          <span>{t('inspector.humanFormContent')}</span>
          <textarea
            rows={6}
            value={selectedData.formContent ?? ''}
            onChange={(event) => updateSelectedData({ formContent: event.target.value })}
            placeholder={'请填写以下内容：\n\n{{#$output.name#}}'}
            spellCheck={false}
          />
          <small>{t('inspector.humanFormContentHint')}</small>
        </label>

        <div className="wfc-field">
          <span>{t('inspector.humanFields')}</span>
          <div className="wfc-loop-variables">
            {fields.map((field, index) => (
              <div className="wfc-loop-variable" key={index}>
                <div className="wfc-loop-variable-head">
                  <span>#{index + 1}</span>
                  <button className="wfc-link-danger" type="button" onClick={() => removeField(index)}>
                    {t('inspector.humanRemoveField')}
                  </button>
                </div>
                <div className="wfc-loop-variable-grid">
                  <label className="wfc-field">
                    <span>{t('inspector.humanFieldName')}</span>
                    <input
                      value={field.name}
                      onChange={(event) => changeField(index, { name: event.target.value })}
                      spellCheck={false}
                    />
                  </label>
                  <label className="wfc-field">
                    <span>{t('inspector.humanFieldType')}</span>
                    <select
                      value={field.type}
                      onChange={(event) => changeFieldType(index, event.target.value as StudioHumanInputFieldType)}
                    >
                      {STUDIO_HUMAN_INPUT_FIELD_TYPES.map((type) => (
                        <option key={type} value={type}>{fieldTypeLabel(type)}</option>
                      ))}
                    </select>
                  </label>
                  {field.type === 'paragraph' && (
                    <>
                      <label className="wfc-field">
                        <span>{t('inspector.humanFieldDefaultSource')}</span>
                        <select
                          value={field.defaultSource ?? 'constant'}
                          onChange={(event) => changeField(index, {
                            defaultSource: event.target.value === 'variable' ? 'variable' : 'constant',
                            ...(event.target.value === 'variable' && (field.defaultValue ?? '').trim() === ''
                              ? { defaultValue: '{{input}}' }
                              : {}),
                          })}
                        >
                          <option value="constant">{t('inspector.humanFieldDefaultConstant')}</option>
                          <option value="variable">{t('inspector.humanFieldDefaultVariable')}</option>
                        </select>
                      </label>
                      <label className="wfc-field wfc-loop-variable-value">
                        <span>{(field.defaultSource ?? 'constant') === 'variable'
                          ? t('inspector.humanFieldDefaultRef')
                          : t('inspector.humanFieldDefaultValue')}</span>
                        <input
                          value={field.defaultValue ?? ''}
                          onChange={(event) => changeField(index, { defaultValue: event.target.value })}
                          placeholder={(field.defaultSource ?? 'constant') === 'variable' ? '{{input}}' : ''}
                          spellCheck={false}
                        />
                      </label>
                    </>
                  )}
                  {field.type === 'select' && (
                    <label className="wfc-field wfc-loop-variable-value">
                      <span>{t('inspector.humanFieldOptions')}</span>
                      <textarea
                        rows={3}
                        value={(field.options ?? []).join('\n')}
                        onChange={(event) => changeField(index, {
                          options: event.target.value.split(/\r?\n/).map((item) => item.trim()).filter((item) => item !== ''),
                        })}
                        spellCheck={false}
                      />
                    </label>
                  )}
                </div>
              </div>
            ))}
          </div>
          <button
            className="wfc-btn"
            type="button"
            onClick={addField}
            disabled={fields.length >= STUDIO_HUMAN_INPUT_MAX_FIELDS}
          >
            {t('inspector.humanAddField')}
          </button>
          <small>{t('inspector.humanFieldsHint')}</small>
        </div>

        <div className="wfc-field">
          <span>{t('inspector.humanActions')}</span>
          <div className="wfc-loop-variables">
            {actions.map((action, index) => (
              <div className="wfc-loop-variable" key={index}>
                <div className="wfc-loop-variable-head">
                  <span>#{index + 1}</span>
                  <button className="wfc-link-danger" type="button" onClick={() => removeAction(index)}>
                    {t('inspector.humanRemoveAction')}
                  </button>
                </div>
                <div className="wfc-loop-variable-grid">
                  <label className="wfc-field">
                    <span>{t('inspector.humanActionId')}</span>
                    <input
                      value={action.id}
                      onChange={(event) => changeAction(index, { id: event.target.value })}
                      spellCheck={false}
                    />
                  </label>
                  <label className="wfc-field">
                    <span>{t('inspector.humanActionTitle')}</span>
                    <input
                      value={action.title}
                      onChange={(event) => changeAction(index, { title: event.target.value })}
                    />
                  </label>
                  <label className="wfc-field">
                    <span>{t('inspector.humanActionStyle')}</span>
                    <select
                      value={action.buttonStyle ?? 'default'}
                      onChange={(event) => changeAction(index, {
                        buttonStyle: event.target.value as StudioHumanInputAction['buttonStyle'],
                      })}
                    >
                      {STUDIO_HUMAN_INPUT_ACTION_STYLES.map((style) => (
                        <option key={style} value={style}>{actionStyleLabel(style)}</option>
                      ))}
                    </select>
                  </label>
                </div>
              </div>
            ))}
          </div>
          <button
            className="wfc-btn"
            type="button"
            onClick={addAction}
            disabled={actions.length >= STUDIO_HUMAN_INPUT_MAX_ACTIONS}
          >
            {t('inspector.humanAddAction')}
          </button>
          <small>{t('inspector.humanActionsHint')}</small>
        </div>

        <div className="wfc-field">
          <span>{t('inspector.humanTimeout')}</span>
          <div className="wfc-loop-variable-grid">
            <label className="wfc-field">
              <span>{t('inspector.humanTimeout')}</span>
              <input
                type="number"
                min={1}
                max={STUDIO_HUMAN_INPUT_MAX_TIMEOUT}
                step={1}
                value={timeout}
                onChange={(event) => updateSelectedData({
                  humanTimeout: Math.min(
                    STUDIO_HUMAN_INPUT_MAX_TIMEOUT,
                    Math.max(1, Math.floor(Number(event.target.value) || 1)),
                  ),
                })}
              />
            </label>
            <label className="wfc-field">
              <span>{t('inspector.humanTimeoutUnit')}</span>
              <select
                value={timeoutUnit}
                onChange={(event) => updateSelectedData({
                  humanTimeoutUnit: event.target.value === 'day' ? 'day' : 'hour',
                })}
              >
                <option value="hour">{t('inspector.humanTimeoutUnitHour')}</option>
                <option value="day">{t('inspector.humanTimeoutUnitDay')}</option>
              </select>
            </label>
          </div>
          <small>{t('inspector.humanTimeoutHint')}</small>
        </div>
      </div>
    )
  }

  const llmRoleLabel = (role: LlmPromptRole): string => {
    if (role === 'system') return t('inspector.roleSystem')
    if (role === 'assistant') return t('inspector.roleAssistant')
    return t('inspector.roleUser')
  }

  const renderLlmPromptEditor = () => {
    if (!selectedData || selectedData.kind !== 'llm') return null
    const messages = effectiveLlmPromptMessages(selectedData)
    const jinja2Variables = selectedData.jinja2Variables ?? []
    const hasJinja2 = messages.some((message) => message.editionType === 'jinja2')
    const setMessages = (next: LlmPromptMessage[]): void => updateLlmPromptMessages(next)
    const setJinja2Variables = (next: typeof jinja2Variables): void => {
      updateSelectedData({ jinja2Variables: next.length > 0 ? next : undefined })
    }
    const addMessage = (role: LlmPromptRole): void => { setMessages([...messages, { role, text: '' }]) }
    const changeMessage = (index: number, patch: Partial<LlmPromptMessage>): void => {
      setMessages(messages.map((message, i) => i === index ? { ...message, ...patch } : message))
    }
    const removeMessage = (index: number): void => {
      if (messages.length <= 1) return
      setMessages(messages.filter((_, i) => i !== index))
    }
    const moveMessage = (index: number, delta: number): void => {
      const target = index + delta
      if (target < 0 || target >= messages.length) return
      const next = [...messages]
      const [item] = next.splice(index, 1)
      next.splice(target, 0, item)
      setMessages(next)
    }
    const addJinja2Variable = (): void => {
      const taken = new Set(jinja2Variables.map((item) => item.name))
      setJinja2Variables([
        ...jinja2Variables,
        { name: sanitizeModelVariableName('var', taken, 'var'), value: '{{input}}' },
      ])
    }
    const updateJinja2Value = (index: number, value: string): void => {
      setJinja2Variables(jinja2Variables.map((item, i) => i === index ? { ...item, value } : item))
    }
    const removeJinja2Variable = (index: number): void => {
      setJinja2Variables(jinja2Variables.filter((_, i) => i !== index))
    }
    const renameJinja2Variable = (index: number, rawName: string): void => {
      const current = jinja2Variables[index]
      if (!current) return
      const taken = new Set(jinja2Variables.filter((_, i) => i !== index).map((item) => item.name))
      const nextName = sanitizeModelVariableName(rawName, taken, current.name)
      if (nextName === current.name) return
      updateSelectedData({
        promptMessages: messages.map((message) => {
          if (message.editionType !== 'jinja2' || message.jinja2Text === undefined) return message
          return {
            ...message,
            jinja2Text: renameJinja2TemplateVariable(message.jinja2Text, current.name, nextName),
          }
        }),
        jinja2Variables: jinja2Variables.map((item, i) => i === index ? { ...item, name: nextName } : item),
        systemPrompt: undefined,
        prompt: undefined,
      })
    }
    return (
      <div className="wfc-field">
        <span>{t('inspector.promptMessages')}</span>
        <div className="wfc-msg-list">
          {messages.map((message, index) => {
            const isJinja2 = message.editionType === 'jinja2'
            return (
              <div className="wfc-msg" key={index}>
                <div className="wfc-msg-head">
                  <select
                    className="wfc-msg-role"
                    value={message.role}
                    aria-label={t('inspector.messageRole')}
                    onChange={(event) => changeMessage(index, { role: event.target.value as LlmPromptRole })}
                  >
                    {LLM_PROMPT_ROLES.map((role) => <option key={role} value={role}>{llmRoleLabel(role)}</option>)}
                  </select>
                  <button
                    type="button"
                    className={`wfc-btn is-ghost wfc-msg-mode${isJinja2 ? ' is-active' : ''}`}
                    aria-pressed={isJinja2}
                    title={t('inspector.jinja2ToggleTitle')}
                    onClick={() => changeMessage(index, isJinja2
                      ? { editionType: 'text' }
                      : { editionType: 'jinja2', jinja2Text: message.jinja2Text ?? message.text })}
                  >
                    {t('inspector.jinja2')}
                  </button>
                  <span className="wfc-msg-actions">
                    <button
                      type="button"
                      className="wfc-btn is-ghost wfc-msg-action"
                      onClick={() => moveMessage(index, -1)}
                      disabled={index === 0}
                      aria-label={t('inspector.moveMessageUp')}
                      title={t('inspector.moveMessageUp')}
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      className="wfc-btn is-ghost wfc-msg-action"
                      onClick={() => moveMessage(index, 1)}
                      disabled={index === messages.length - 1}
                      aria-label={t('inspector.moveMessageDown')}
                      title={t('inspector.moveMessageDown')}
                    >
                      ↓
                    </button>
                    <button
                      type="button"
                      className="wfc-btn is-ghost wfc-msg-action"
                      onClick={() => removeMessage(index)}
                      disabled={messages.length <= 1}
                      title={t('inspector.removeMessage')}
                    >
                      {t('inspector.removeMessage')}
                    </button>
                  </span>
                </div>
                <textarea
                  value={isJinja2 ? (message.jinja2Text ?? '') : message.text}
                  onChange={(event) => changeMessage(index, isJinja2
                    ? { jinja2Text: event.target.value }
                    : { text: event.target.value })}
                  rows={message.role === 'system' ? 3 : 4}
                  placeholder={isJinja2
                    ? t('inspector.jinja2Placeholder')
                    : (message.role === 'assistant' ? t('inspector.roleAssistant') : '{{input}}')}
                  spellCheck={false}
                />
              </div>
            )
          })}
        </div>
        <div className="wfc-msg-add">
          <button type="button" className="wfc-btn is-ghost" onClick={() => addMessage('system')}>{t('inspector.addSystem')}</button>
          <button type="button" className="wfc-btn is-ghost" onClick={() => addMessage('user')}>{t('inspector.addUser')}</button>
          <button type="button" className="wfc-btn is-ghost" onClick={() => addMessage('assistant')}>{t('inspector.addAssistant')}</button>
        </div>
        <small>{t('inspector.promptMessagesHint')}</small>
        {hasJinja2 && (
          <div className="wfc-jinja2">
            <div className="wfc-jinja2-head">
              <strong>{t('inspector.jinja2Vars')}</strong>
              <button type="button" className="wfc-btn is-ghost" onClick={addJinja2Variable}>{t('inspector.jinja2AddVar')}</button>
            </div>
            <small>{t('inspector.jinja2ModeHint')}</small>
            <small>{t('inspector.jinja2VarsHint')}</small>
            {jinja2Variables.length === 0
              ? <div className="wfc-jinja2-empty">{t('inspector.jinja2NoVars')}</div>
              : jinja2Variables.map((variable, index) => (
                <div className="wfc-jinja2-row" key={index}>
                  <input
                    value={variable.name}
                    onChange={(event) => renameJinja2Variable(index, event.target.value)}
                    placeholder={t('inspector.jinja2VarNamePlaceholder')}
                    aria-label={t('inspector.jinja2VarName')}
                    spellCheck={false}
                  />
                  <input
                    value={variable.value}
                    onChange={(event) => updateJinja2Value(index, event.target.value)}
                    placeholder={t('inspector.jinja2VarValuePlaceholder')}
                    aria-label={t('inspector.jinja2VarValue')}
                    spellCheck={false}
                  />
                  <button
                    type="button"
                    className="wfc-btn is-ghost wfc-jinja2-remove"
                    onClick={() => removeJinja2Variable(index)}
                    title={t('inspector.jinja2RemoveVar')}
                  >
                    {t('inspector.jinja2RemoveVar')}
                  </button>
                </div>
              ))}
          </div>
        )}
      </div>
    )
  }

  const generateSchemaWithAi = async (): Promise<void> => {
    if (!selectedData || selectedData.kind !== 'llm' || selectedId === null) return
    const description = llmAiDescription.trim()
    if (description === '') {
      setLlmAiError(t('inspector.schemaAiDescriptionRequired'))
      return
    }
    const nodeId = selectedId
    const data = selectedData
    const envModelName = data.modelSelector?.[0] === 'env' ? data.modelSelector[1] : undefined
    const envVariable = envModelName
      ? environmentVariables.find((item) => item.name === envModelName)
      : undefined
    if (envModelName && !envVariable) {
      setLlmAiError(t('inspector.modelVariableMissingHint'))
      return
    }
    const envParams = envVariable?.value.completionParams
    const provider = envVariable?.value.provider ?? data.provider
    const modelName = envVariable?.value.model ?? data.model
    const reasoningEffort = envParams ? envParams.reasoningEffort : data.reasoningEffort
    const temperature = envParams ? envParams.temperature : data.temperature
    const maxTokens = envParams ? envParams.maxTokens : data.maxTokens
    setLlmAiBusy(true)
    setLlmAiError(null)
    try {
      const generated = await callStudio<{ schema?: string }>('generate-schema', {
        description,
        ...(provider ? { provider } : {}),
        ...(modelName ? { model: modelName } : {}),
        ...(reasoningEffort ? { reasoningEffort } : {}),
        ...(typeof temperature === 'number' ? { temperature } : {}),
        ...(typeof maxTokens === 'number' ? { maxTokens } : {}),
      }, 180_000)
      if (typeof generated.schema !== 'string' || generated.schema.trim() === '') {
        throw new StudioApiError('AI 未返回 JSON Schema', 'LLM_SCHEMA_GENERATION_FAILED')
      }
      setNodes((nds) => nds.map((node) => node.id === nodeId
        ? { ...node, data: { ...node.data, structuredOutputSchema: generated.schema } }
        : node))
      markDirty()
      if (selectedIdRef.current === nodeId) {
        setLlmSchemaTab('json')
        setLlmAiError(null)
      }
    } catch (reason) {
      if (selectedIdRef.current === nodeId) setLlmAiError(errorText(reason))
    } finally {
      if (selectedIdRef.current === nodeId) setLlmAiBusy(false)
    }
  }

  const renderStructuredOutputEditor = () => {
    if (!selectedData || selectedData.kind !== 'llm') return null
    const enabled = selectedData.structuredOutputEnabled === true
    const schemaText = selectedData.structuredOutputSchema ?? ''
    let schemaError: string | null = null
    if (schemaText.trim() === '') {
      schemaError = t('inspector.schemaEmpty')
    } else {
      try {
        const parsed: unknown = JSON.parse(schemaText)
        if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
          schemaError = t('inspector.schemaMustObject')
        }
      } catch (error) {
        schemaError = `${t('inspector.schemaInvalidPrefix')}${error instanceof Error ? error.message : String(error)}`
      }
    }
    return (
      <>
        <label className="wfc-field wfc-check">
          <input
            type="checkbox"
            checked={enabled}
            onChange={(event) => {
              const checked = event.target.checked
              updateSelectedData({
                structuredOutputEnabled: checked ? true : undefined,
                ...(checked && schemaText.trim() === '' ? { structuredOutputSchema: DEFAULT_STRUCTURED_OUTPUT_SCHEMA } : {}),
              })
              if (checked) setLlmSchemaTab('fields')
            }}
          />
          <span>{t('inspector.structuredOutput')}</span>
        </label>
        <p className="wfc-inspector-hint">{t('inspector.structuredOutputHint')}</p>
        {enabled && (
          <div className="wfc-field">
            <div className="wfc-schema-tabs" role="tablist" aria-label={t('inspector.structuredOutput')}>
              <button
                type="button"
                role="tab"
                aria-selected={llmSchemaTab === 'fields'}
                className={`wfc-btn is-ghost ${llmSchemaTab === 'fields' ? 'is-active' : ''}`}
                onClick={() => setLlmSchemaTab('fields')}
              >
                {t('inspector.schemaFields')}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={llmSchemaTab === 'json'}
                className={`wfc-btn is-ghost ${llmSchemaTab === 'json' ? 'is-active' : ''}`}
                onClick={() => setLlmSchemaTab('json')}
              >
                {t('inspector.schemaJson')}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={llmSchemaTab === 'ai'}
                className={`wfc-btn is-ghost ${llmSchemaTab === 'ai' ? 'is-active' : ''}`}
                onClick={() => setLlmSchemaTab('ai')}
              >
                {t('inspector.schemaAi')}
              </button>
            </div>
            {llmSchemaTab === 'fields' ? (
              <SchemaFieldsEditor
                schemaText={schemaText}
                onChange={(next) => updateSelectedData({ structuredOutputSchema: next })}
                t={t}
              />
            ) : llmSchemaTab === 'json' ? (
              <>
                <textarea
                  className="wfc-code-input"
                  value={schemaText}
                  onChange={(event) => updateSelectedData({ structuredOutputSchema: event.target.value })}
                  rows={12}
                  spellCheck={false}
                  placeholder={DEFAULT_STRUCTURED_OUTPUT_SCHEMA}
                />
                {schemaError !== null && <p className="wfc-schema-error">{schemaError}</p>}
              </>
            ) : (
              <div className="wfc-schema-ai">
                <p className="wfc-inspector-hint">{t('inspector.schemaAiHint')}</p>
                <textarea
                  value={llmAiDescription}
                  onChange={(event) => setLlmAiDescription(event.target.value)}
                  rows={4}
                  placeholder={t('inspector.schemaAiPlaceholder')}
                  aria-label={t('inspector.schemaAiDescription')}
                />
                {llmAiError !== null && <p className="wfc-schema-error">{llmAiError}</p>}
                <div className="wfc-msg-add">
                  <button
                    type="button"
                    className="wfc-btn"
                    disabled={llmAiBusy || llmAiDescription.trim() === ''}
                    onClick={() => { void generateSchemaWithAi() }}
                  >
                    {llmAiBusy ? t('inspector.schemaAiGenerating') : t('inspector.schemaAiGenerate')}
                  </button>
                </div>
                <p className="wfc-inspector-hint">{t('inspector.schemaAiResultHint')}</p>
              </div>
            )}
            <p className="wfc-inspector-hint">{t('inspector.structuredOutputResultHint')}</p>
          </div>
        )}
      </>
    )
  }

  const updateErrorStrategy = (next: StudioErrorStrategy | 'none'): void => {
    if (!selectedData || selectedId === null) return
    const removeFailBranchEdges = (): void => {
      setEdges((eds) => eds.filter((edge) => !(edge.source === selectedId && edge.sourceHandle === 'fail-branch')))
    }
    if (next === 'none') {
      removeFailBranchEdges()
      updateSelectedData({ errorStrategy: undefined, defaultValues: undefined })
      return
    }
    if (next === 'default-value') {
      removeFailBranchEdges()
      const current = selectedData.defaultValues
      const defaults = current && current.length > 0 ? current : defaultErrorOutputs(selectedData.kind)
      updateSelectedData({ errorStrategy: 'default-value', defaultValues: defaults })
      return
    }
    updateSelectedData({ errorStrategy: 'fail-branch', defaultValues: undefined })
  }

  const updateRetryConfig = (patch: Partial<StudioRetryConfig>): void => {
    if (!selectedData) return
    const current: StudioRetryConfig = selectedData.retryConfig ?? {
      enabled: false,
      maxRetries: STUDIO_RETRY_DEFAULTS.maxRetries,
      retryIntervalMs: STUDIO_RETRY_DEFAULTS.retryIntervalMs,
    }
    updateSelectedData({ retryConfig: { ...current, ...patch } })
  }

  const renderErrorHandlingEditor = () => {
    if (!selectedData || !ERROR_HANDLING_KINDS.includes(selectedData.kind)) return null
    const retry = selectedData.retryConfig
    const retryEnabled = retry?.enabled === true
    const backoff = retry?.exponentialBackoff
    const strategy = selectedData.errorStrategy ?? 'none'
    const currentDefaults = selectedData.defaultValues
    const defaults = currentDefaults && currentDefaults.length > 0
      ? currentDefaults
      : strategy === 'default-value' ? defaultErrorOutputs(selectedData.kind) : []
    const setDefaults = (next: StudioDefaultValue[]): void => updateSelectedData({ defaultValues: next })
    const patchDefault = (index: number, patch: Partial<StudioDefaultValue>): void => {
      setDefaults(defaults.map((item, i) => i === index ? { ...item, ...patch } : item))
    }
    const patchBackoff = (patch: Partial<NonNullable<StudioRetryConfig['exponentialBackoff']>>): void => {
      updateRetryConfig({
        exponentialBackoff: {
          enabled: backoff?.enabled ?? true,
          multiplier: backoff?.multiplier ?? STUDIO_RETRY_DEFAULTS.backoffMultiplier,
          maxIntervalMs: backoff?.maxIntervalMs ?? STUDIO_RETRY_DEFAULTS.backoffMaxIntervalMs,
          ...patch,
        },
      })
    }
    return (
      <div className="wfc-error-editor">
        <div className="wfc-error-title">{t('inspector.errorHandling')}</div>
        <p className="wfc-inspector-hint">{t('inspector.retryHint')}</p>
        <label className="wfc-field wfc-check">
          <input
            type="checkbox"
            checked={retryEnabled}
            onChange={(event) => {
              const checked = event.target.checked
              if (checked) {
                updateRetryConfig({
                  enabled: true,
                  maxRetries: retry?.maxRetries ?? STUDIO_RETRY_DEFAULTS.maxRetries,
                  retryIntervalMs: retry?.retryIntervalMs ?? STUDIO_RETRY_DEFAULTS.retryIntervalMs,
                  ...(backoff ? { exponentialBackoff: backoff } : {}),
                })
              } else {
                updateRetryConfig({ enabled: false })
              }
            }}
          />
          <span>{t('inspector.retryOnFailure')}</span>
        </label>
        {retryEnabled && (
          <>
            <div className="wfc-error-grid">
              <label className="wfc-field">
                <span>{t('inspector.retryMax')}</span>
                <input
                  type="number"
                  min={1}
                  max={10}
                  step={1}
                  value={retry?.maxRetries ?? STUDIO_RETRY_DEFAULTS.maxRetries}
                  onChange={(event) => updateRetryConfig({
                    maxRetries: clampIntegerInput(event.target.value, 1, 10, retry?.maxRetries ?? STUDIO_RETRY_DEFAULTS.maxRetries),
                  })}
                />
              </label>
              <label className="wfc-field">
                <span>{t('inspector.retryInterval')}</span>
                <input
                  type="number"
                  min={100}
                  max={5000}
                  step={100}
                  value={retry?.retryIntervalMs ?? STUDIO_RETRY_DEFAULTS.retryIntervalMs}
                  onChange={(event) => updateRetryConfig({
                    retryIntervalMs: clampIntegerInput(event.target.value, 100, 5000, retry?.retryIntervalMs ?? STUDIO_RETRY_DEFAULTS.retryIntervalMs),
                  })}
                />
              </label>
            </div>
            <label className="wfc-field wfc-check">
              <input
                type="checkbox"
                checked={backoff?.enabled === true}
                onChange={(event) => patchBackoff({ enabled: event.target.checked })}
              />
              <span>{t('inspector.retryBackoff')}</span>
            </label>
            <p className="wfc-inspector-hint">{t('inspector.retryBackoffHint')}</p>
            {backoff?.enabled === true && (
              <div className="wfc-error-grid">
                <label className="wfc-field">
                  <span>{t('inspector.retryMultiplier')}</span>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    step={0.1}
                    value={backoff.multiplier}
                    onChange={(event) => patchBackoff({
                      multiplier: clampNumberInput(event.target.value, 1, 10, backoff.multiplier),
                    })}
                  />
                </label>
                <label className="wfc-field">
                  <span>{t('inspector.retryMaxInterval')}</span>
                  <input
                    type="number"
                    min={100}
                    max={600000}
                    step={100}
                    value={backoff.maxIntervalMs}
                    onChange={(event) => patchBackoff({
                      maxIntervalMs: clampIntegerInput(event.target.value, 100, 600000, backoff.maxIntervalMs),
                    })}
                  />
                </label>
              </div>
            )}
          </>
        )}
        <label className="wfc-field">
          <span>{t('inspector.errorStrategy')}</span>
          <select
            value={strategy}
            onChange={(event) => updateErrorStrategy(event.target.value as StudioErrorStrategy | 'none')}
          >
            <option value="none">{t('inspector.errorStrategyNone')}</option>
            <option value="default-value">{t('inspector.errorStrategyDefault')}</option>
            <option value="fail-branch">{t('inspector.errorStrategyFailBranch')}</option>
          </select>
        </label>
        <p className="wfc-inspector-hint">{t('inspector.errorHandlingHint')}</p>
        {strategy === 'fail-branch' && (
          <p className="wfc-inspector-hint">{t('inspector.failBranchHint')}</p>
        )}
        {strategy === 'default-value' && (
          <div className="wfc-error-defaults">
            <div className="wfc-error-subtitle">{t('inspector.defaultValues')}</div>
            <p className="wfc-inspector-hint">{t('inspector.defaultValuesHint')}</p>
            {defaults.map((item, index) => (
              <div className="wfc-error-default-row" key={`${item.key}-${index}`}>
                {selectedData.kind === 'code' ? (
                  <input
                    value={item.key}
                    placeholder={t('inspector.defaultValueKeyPlaceholder')}
                    aria-label={t('inspector.defaultValueKey')}
                    onChange={(event) => patchDefault(index, { key: event.target.value.slice(0, 80) })}
                  />
                ) : (
                  <span className="wfc-error-default-key">{item.key}</span>
                )}
                {selectedData.kind === 'code' ? (
                  <select
                    value={item.type}
                    aria-label={t('inspector.defaultValueType')}
                    onChange={(event) => patchDefault(index, { type: event.target.value as StudioDefaultValueType })}
                  >
                    {STRUCTURED_DEFAULT_VALUE_TYPES.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                ) : (
                  <span className="wfc-error-default-type">{item.type}</span>
                )}
                <input
                  value={item.value}
                  aria-label={`${t('inspector.defaultValueValue')} ${item.key}`}
                  onChange={(event) => patchDefault(index, { value: event.target.value.slice(0, 20_000) })}
                />
                {selectedData.kind === 'code' && (
                  <button
                    type="button"
                    className="wfc-btn is-ghost wfc-error-default-remove"
                    onClick={() => setDefaults(defaults.filter((_, i) => i !== index))}
                  >
                    {t('inspector.defaultValueRemove')}
                  </button>
                )}
              </div>
            ))}
            {selectedData.kind === 'code' && (
              <div className="wfc-msg-add">
                <button
                  type="button"
                  className="wfc-btn is-ghost"
                  onClick={() => setDefaults([...defaults, { key: '', type: 'string', value: '' }])}
                >
                  {t('inspector.defaultValueAdd')}
                </button>
              </div>
            )}
            <p className="wfc-inspector-hint">{t('inspector.defaultValueErrorsHint')}</p>
          </div>
        )}
      </div>
    )
  }

  const renderModelVariablesModal = () => {
    if (!envOpen) return null
    const activeId = envEditingId !== null && environmentVariables.some((item) => item.id === envEditingId)
      ? envEditingId
      : environmentVariables[0]?.id ?? null
    const editing = activeId !== null ? environmentVariables.find((item) => item.id === activeId) ?? null : null
    const currentModelKey = editing && editing.value.provider && editing.value.model
      ? `${editing.value.provider}\u0000${editing.value.model}`
      : ''
    const groups = new Map<string, ModelOption[]>()
    for (const option of modelOptions) {
      const list = groups.get(option.provider) ?? []
      list.push(option)
      groups.set(option.provider, list)
    }
    const hasCurrent = editing
      ? modelOptions.some((option) => option.provider === editing.value.provider && option.model === editing.value.model)
      : false
    return (
      <div className="wfc-monitor-backdrop wfc-env-backdrop" role="presentation" onClick={closeModelVariables}>
        <div
          className="wfc-monitor wfc-env-modal"
          role="dialog"
          aria-modal="true"
          aria-label={t('env.title')}
          onClick={(event) => event.stopPropagation()}
        >
          <div className="wfc-monitor-head">
            <div className="wfc-monitor-titles">
              <strong>{t('env.title')}</strong>
              <span>{t('env.subtitle')}</span>
            </div>
            <span className="wfc-monitor-head-actions">
              <button className="wfc-btn is-ghost" type="button" onClick={closeModelVariables}>{t('env.close')}</button>
            </span>
          </div>
          <div className="wfc-env-body">
            <aside className="wfc-env-list">
              {environmentVariables.length === 0 ? (
                <div className="wfc-run-empty">{t('env.empty')}</div>
              ) : environmentVariables.map((variable) => (
                <button
                  key={variable.id}
                  type="button"
                  className={`wfc-env-item${activeId === variable.id ? ' is-active' : ''}`}
                  onClick={() => setEnvEditingId(variable.id)}
                >
                  <strong>{variable.name}</strong>
                  <small>{variable.value.provider} / {variable.value.model}</small>
                </button>
              ))}
              <button type="button" className="wfc-btn" onClick={addModelVariable}>{t('env.new')}</button>
            </aside>
            <div className="wfc-env-form">
              {editing ? (
                <>
                  <label className="wfc-field">
                    <span>{t('env.name')}</span>
                    <input
                      value={editing.name}
                      onChange={(event) => renameModelVariable(editing.id, event.target.value)}
                      placeholder={t('env.namePlaceholder')}
                      spellCheck={false}
                    />
                    <small>{t('env.nameHint')}</small>
                  </label>
                  <label className="wfc-field">
                    <span>{t('env.model')}</span>
                    <select
                      value={currentModelKey}
                      onChange={(event) => {
                        const value = event.target.value
                        if (value === '') return
                        const [provider, ...rest] = value.split('\u0000')
                        patchModelVariableValue(editing.id, (current) => ({ ...current, provider, model: rest.join('\u0000') }))
                      }}
                    >
                      {currentModelKey === '' && <option value="">{t('env.modelPlaceholder')}</option>}
                      {editing.value.provider && editing.value.model && !hasCurrent && (
                        <option value={currentModelKey}>{editing.value.provider} / {editing.value.model}</option>
                      )}
                      {Array.from(groups.entries()).map(([provider, options]) => (
                        <optgroup key={provider} label={provider}>
                          {options.map((option) => (
                            <option key={`${option.provider}\u0000${option.model}`} value={`${option.provider}\u0000${option.model}`}>
                              {option.name && option.name !== option.model ? `${option.name} (${option.model})` : option.model}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                    {currentModelKey === '' && <small className="wfc-schema-error">{t('env.modelMissing')}</small>}
                  </label>
                  <div className="wfc-error-grid">
                    <label className="wfc-field">
                      <span>{t('env.temperature')}</span>
                      <input
                        type="number"
                        min={0}
                        max={2}
                        step={0.1}
                        value={editing.value.completionParams?.temperature ?? ''}
                        onChange={(event) => {
                          const raw = event.target.value
                          updateModelVariableParams(editing.id, {
                            temperature: raw === '' ? undefined : clampNumberInput(raw, 0, 2, editing.value.completionParams?.temperature ?? 0),
                          })
                        }}
                        placeholder="—"
                      />
                    </label>
                    <label className="wfc-field">
                      <span>{t('env.maxTokens')}</span>
                      <input
                        type="number"
                        min={1}
                        step={1}
                        value={editing.value.completionParams?.maxTokens ?? ''}
                        onChange={(event) => {
                          const raw = event.target.value
                          updateModelVariableParams(editing.id, {
                            maxTokens: raw === '' ? undefined : clampIntegerInput(raw, 1, 1_000_000, editing.value.completionParams?.maxTokens ?? 1),
                          })
                        }}
                        placeholder="—"
                      />
                    </label>
                  </div>
                  <label className="wfc-field">
                    <span>{t('env.reasoningEffort')}</span>
                    <input
                      value={editing.value.completionParams?.reasoningEffort ?? ''}
                      onChange={(event) => {
                        const raw = event.target.value
                        updateModelVariableParams(editing.id, { reasoningEffort: raw.trim() === '' ? undefined : raw.slice(0, 100) })
                      }}
                      placeholder="off / low / high / max"
                      spellCheck={false}
                    />
                  </label>
                  <p className="wfc-inspector-hint">{t('env.completionHint')}</p>
                  <label className="wfc-field">
                    <span>{t('env.description')}</span>
                    <input
                      value={editing.description ?? ''}
                      onChange={(event) => patchModelVariable(editing.id, { description: event.target.value.slice(0, 500) })}
                      maxLength={500}
                    />
                  </label>
                  <div className="wfc-env-danger-row">
                    <p className="wfc-inspector-hint">{t('env.deleteHint')}</p>
                    <button type="button" className="wfc-btn is-danger" onClick={() => removeModelVariable(editing.id)}>
                      {t('env.delete')}
                    </button>
                  </div>
                </>
              ) : (
                <div className="wfc-run-empty">{t('env.empty')}</div>
              )}
            </div>
          </div>
        </div>
      </div>
    )
  }

  const updateConditions = useCallback((updater: (current: IfElseCondition[]) => IfElseCondition[]) => {
    if (selectedId === null) return
    setNodes((nds) => nds.map((node) => {
      if (node.id !== selectedId) return node
      const data = node.data as unknown as StudioNodeData
      return { ...node, data: { ...node.data, conditions: updater([...(data.conditions ?? [])]) } }
    }))
    markDirty()
  }, [markDirty, selectedId, setNodes])

  const updateAssignments = useCallback((updater: (current: VariableAssignment[]) => VariableAssignment[]) => {
    if (selectedId === null) return
    setNodes((nds) => nds.map((node) => {
      if (node.id !== selectedId) return node
      const data = node.data as unknown as StudioNodeData
      return { ...node, data: { ...node.data, assignments: updater([...(data.assignments ?? [])]) } }
    }))
    markDirty()
  }, [markDirty, selectedId, setNodes])

  const updateHeaders = useCallback((updater: (current: VariableAssignment[]) => VariableAssignment[]) => {
    if (selectedId === null) return
    setNodes((nds) => nds.map((node) => {
      if (node.id !== selectedId) return node
      const data = node.data as unknown as StudioNodeData
      return { ...node, data: { ...node.data, headers: updater([...(data.headers ?? [])]) } }
    }))
    markDirty()
  }, [markDirty, selectedId, setNodes])

  const removeNodes = useCallback((ids: string[], nextSelectedId?: string | null) => {
    const removeIds = new Set(ids)
    for (const node of nodes) {
      if (node.containerId && removeIds.has(String(node.containerId))) removeIds.add(String(node.id))
    }
    if (removeIds.size === 0) return
    setNodes((nds) => nds
      .filter((node) => !removeIds.has(String(node.id)))
      .map((node) => {
        const data = node.data as unknown as StudioNodeData
        if (data.kind !== 'iteration' && data.kind !== 'loop') return node
        const bodyOrder = (data.bodyOrder ?? []).filter((id) => !removeIds.has(id))
        if (data.kind === 'loop') return { ...node, data: { ...data, bodyOrder } }
        let outputNodeId = data.outputNodeId ?? ''
        if (removeIds.has(outputNodeId) || !bodyOrder.includes(outputNodeId)) {
          outputNodeId = bodyOrder[bodyOrder.length - 1] ?? ''
        }
        return { ...node, data: { ...data, bodyOrder, outputNodeId } }
      }))
    setEdges((eds) => eds.filter((edge) => !removeIds.has(String(edge.source)) && !removeIds.has(String(edge.target))))
    setSelectedId((current) => (
      current !== null && removeIds.has(current)
        ? (nextSelectedId ?? null)
        : current
    ))
    markDirty()
  }, [markDirty, nodes, setEdges, setNodes])

  const deleteSelected = useCallback(() => {
    if (selectedId === null) return
    removeNodes([selectedId], selectedNode?.containerId ?? null)
  }, [removeNodes, selectedId, selectedNode])

  const addContainerChild = useCallback((iterationId: string, kind: StudioNodeKind) => {
    const parent = nodes.find((node) => node.id === iterationId)
    const parentData = parent ? (parent.data as unknown as StudioNodeData) : null
    if (!parent || !parentData || (parentData.kind !== 'iteration' && parentData.kind !== 'loop')) return
    const allowedKinds: readonly string[] = parentData.kind === 'loop'
      ? STUDIO_LOOP_BODY_KINDS
      : STUDIO_ITERATION_BODY_KINDS
    if (!allowedKinds.includes(kind)) return
    const takenOutputNames = new Set<string>()
    for (const item of nodes) {
      const data = item.data as unknown as StudioNodeData
      for (const output of data.outputs ?? []) takenOutputNames.add(output.name)
    }
    const outputName = sanitizeModelVariableName('output', takenOutputNames, 'output')
    const child = makeNode(kind, { x: 0, y: 0 }, {
      start: t('palette.start'),
      triggerSchedule: t('palette.triggerSchedule'),
      triggerIntegration: t('palette.triggerIntegration'),
      triggerWebhook: t('palette.triggerWebhook'),
      llm: t('palette.llm'),
      end: t('palette.end'),
      answer: t('palette.answer'),
      template: t('palette.template'),
      ifElse: t('palette.ifElse'),
      assigner: t('palette.assigner'),
      code: t('palette.code'),
      http: t('palette.http'),
      agent: t('palette.agent'),
      tool: t('palette.tool'),
      iteration: t('palette.iteration'),
      loop: t('palette.loop'),
      loopEnd: t('palette.loopEnd'),
      humanInput: t('palette.humanInput'),
      classifier: t('palette.questionClassifier'),
      extractor: t('palette.parameterExtractor'),
      aggregator: t('palette.aggregator'),
      documentExtractor: t('palette.documentExtractor'),
      listOperator: t('palette.listOperator'),
      classLabel: t('inspector.classifierDefaultLabel'),
      knowledge: t('palette.knowledge'),
      input: t('run.defaultInput'),
    }, outputName)
    const childNode = { ...child, containerId: iterationId }
    setNodes((nds) => {
      return [
        ...nds.map((node) => {
          if (node.id !== iterationId) return node
          const data = node.data as unknown as StudioNodeData
          if (data.kind !== 'iteration' && data.kind !== 'loop') return node
          const existingOrder = data.bodyOrder ?? []
          const nextData: StudioNodeData = { ...data, bodyOrder: [...existingOrder, childNode.id] }
          if (data.kind === 'iteration') {
            const existingOutput = data.outputNodeId ?? ''
            nextData.outputNodeId = existingOutput !== '' && existingOrder.includes(existingOutput)
              ? existingOutput
              : childNode.id
          }
          return {
            ...node,
            data: nextData,
          }
        }),
        childNode,
      ]
    })
    markDirty()
  }, [markDirty, nodes, setNodes, t])

  const moveContainerChild = useCallback((iterationId: string, childId: string, delta: number) => {
    setNodes((nds) => nds.map((node) => {
      if (node.id !== iterationId) return node
      const data = node.data as unknown as StudioNodeData
      if (data.kind !== 'iteration' && data.kind !== 'loop') return node
      const bodyOrder = [...(data.bodyOrder ?? [])]
      const index = bodyOrder.indexOf(childId)
      const target = index + delta
      if (index < 0 || target < 0 || target >= bodyOrder.length) return node
      const [item] = bodyOrder.splice(index, 1)
      bodyOrder.splice(target, 0, item)
      return { ...node, data: { ...data, bodyOrder } }
    }))
    markDirty()
  }, [markDirty, setNodes])

  const removeContainerChild = useCallback((iterationId: string, childId: string) => {
    removeNodes([childId], iterationId)
  }, [removeNodes])

  const toWorkflow = useCallback((): StudioWorkflow => ({
    version: '0.2.0',
    kind: 'app',
    app: { mode: 'workflow', name: name.trim() || '新工作流' },
    workflow: {
      graph: {
        nodes: nodes.map((node) => ({
          id: String(node.id),
          type: (node.data as unknown as StudioNodeData).kind,
          position: { x: node.position?.x ?? 0, y: node.position?.y ?? 0 },
          data: { ...(node.data as unknown as StudioNodeData) },
          ...(node.containerId ? { containerId: String(node.containerId) } : {}),
        })),
        edges: edges.map((edge) => ({
          id: String(edge.id),
          source: String(edge.source),
          target: String(edge.target),
          sourceHandle: typeof edge.sourceHandle === 'string' ? edge.sourceHandle : null,
          targetHandle: typeof edge.targetHandle === 'string' ? edge.targetHandle : null,
        })),
      },
      environmentVariables: JSON.parse(JSON.stringify(environmentVariables ?? [])) as StudioEnvironmentVariable[],
    },
  }), [edges, environmentVariables, name, nodes])

  const errorText = useCallback((reason: unknown): string => {
    if (reason instanceof StudioApiError) {
      return reason.code ? `${reason.message}（${reason.code}）` : reason.message
    }
    return reason instanceof Error ? reason.message : String(reason)
  }, [])

  const handleSave = useCallback(async () => {
    if (busy !== null) return
    setBusy('save')
    setError(null)
    try {
      const saved = await callStudio<SavePayload>('save', { workflow: toWorkflow(), id: currentId }, 60_000)
      setSavedAt(saved.savedAt)
      setApps(saved.apps)
      setCurrentId(saved.id)
      setDirty(false)
      setStatus(t('status.saved'))
    } catch (reason) {
      setError(errorText(reason))
    } finally {
      setBusy(null)
    }
  }, [busy, currentId, errorText, t, toWorkflow])

  const showHumanPrompt = useCallback((prompt: StudioHumanInputPrompt): void => {
    setHumanPause(prompt)
    setHumanValues({ ...(prompt.defaults ?? {}) })
    setRunMarks((current) => ({ ...current, [prompt.nodeId]: 'waiting' }))
    setStatus(t('run.awaitingHuman'))
  }, [t])

  const refreshPending = useCallback(async (): Promise<void> => {
    try {
      const payload = await callStudio<{ appId: string; pauses: StudioHumanInputPrompt[] }>(
        'human-pending',
        { id: currentId },
        30_000,
      )
      const pending = payload.pauses ?? []
      setHumanPendingCount(pending.length)
      if (pending.length > 0) {
        showHumanPrompt(pending[0])
      } else {
        setHumanPause(null)
        setHumanValues({})
      }
    } catch {
      // Pending forms are auxiliary; a listing failure must not disturb the editor.
    }
  }, [currentId, showHumanPrompt])

  const handleReload = useCallback(async () => {
    if (busy !== null) return
    if (dirty && !window.confirm(t('run.confirmReload'))) return
    setBusy('load')
    setError(null)
    setStatus(t('status.loading'))
    try {
      const payload = await callStudio<BootstrapPayload>('bootstrap', {}, 60_000)
      applyWorkflow(payload.workflow)
      if (payload.apps) setApps(payload.apps)
      if (payload.activeId ?? payload.appId) setCurrentId(payload.activeId ?? payload.appId ?? 'default')
      setSavedAt(payload.savedAt)
      setModel(payload.model)
      setModelOptions(payload.models ?? [])
      setToolOptions(payload.tools ?? [])
      setWarning(payload.warning ?? null)
      setDirty(false)
      setStatus('')
      void refreshPending()
    } catch (reason) {
      setError(errorText(reason))
      setStatus('')
    } finally {
      setBusy(null)
    }
  }, [applyWorkflow, busy, dirty, errorText, refreshPending, t])

  const refreshHistory = useCallback(async (): Promise<void> => {
    try {
      const payload = await callStudio<RunHistoryPayload>('run-history', { id: currentId, limit: 20 }, 30_000)
      const runs = payload.runs ?? []
      setHistory(runs)
      if (runs.length === 0) setHistoryOpen(false)
    } catch {
      // History is auxiliary: a failed listing must not disturb the run panel.
    }
  }, [currentId])

  useEffect(() => {
    if (!hydrated) return
    let alive = true
    callStudio<RunHistoryPayload>('run-history', { id: currentId, limit: 20 }, 30_000)
      .then((payload) => {
        if (!alive) return
        const runs = payload.runs ?? []
        setHistory(runs)
        if (runs.length === 0) setHistoryOpen(false)
      })
      .catch(() => { if (alive) setHistory([]) })
    return () => { alive = false }
  }, [currentId, hydrated])

  useEffect(() => {
    if (!hydrated) return
    void refreshPending()
  }, [currentId, hydrated, refreshPending])

  useEffect(() => {
    selectedIdRef.current = selectedId
    setLlmAiDescription('')
    setLlmAiError(null)
    setLlmAiBusy(false)
    setWebhookTestResult(null)
  }, [selectedId])

  useEffect(() => () => {
    runAbortRef.current?.abort()
  }, [])

  const executeRun = useCallback(async (
    preview?: { nodeId: string; title: string; kind: 'to' | 'single' },
    inputOverride?: string,
    resume?: { pauseId: string; actionId: string; values: Record<string, string> },
  ) => {
    if (busy !== null) return
    const isResume = resume !== undefined
    const controller = new AbortController()
    runAbortRef.current = controller
    setBusy('run')
    setError(null)
    if (!isResume) {
      setRunResult(null)
      setLiveRun(null)
      setRunMarks({})
      setPreviewTarget(preview ?? null)
      setHumanPause(null)
      setHumanValues({})
    } else {
      setPreviewTarget(null)
      setHumanSubmitting(true)
    }
    setHistoryOpen(false)
    setViewingHistoryId(null)
    const previewKey = preview?.kind === 'single' ? 'Single' : 'To'
    setStatus(
      isResume
        ? t('status.resumingHuman')
        : preview
          ? `${t(`status.running${previewKey}`)}「${preview.title}」`
          : t('status.running'),
    )
    try {
      const workflow = toWorkflow()
      const startNode = workflow.workflow.graph.nodes.find((node) => node.type === 'start')
      const final: { result: StudioRunResult | null; pause: StudioHumanInputPrompt | null } = { result: null, pause: null }
      const streamEndpoint = resume ? 'human-resume-stream' : 'run-stream'
      const streamArgs = resume
        ? { pauseId: resume.pauseId, actionId: resume.actionId, values: resume.values }
        : {
            workflow,
            id: currentId,
            input: inputOverride ?? startNode?.data.input ?? '',
            ...(preview ? (preview.kind === 'single' ? { onlyNodeId: preview.nodeId } : { stopAtNodeId: preview.nodeId }) : {}),
          }
      await callStudioStream(streamEndpoint, streamArgs, (event) => {
        if (event.type === 'run-start') {
          if (isResume) {
            setLiveRun((current) => current ?? { startedAt: event.at, nodes: [], tokens: {}, reasoning: {}, retries: {} })
          } else {
            setLiveRun({ startedAt: event.at, nodes: [], tokens: {}, reasoning: {}, retries: {} })
            setRunMarks({})
          }
        } else if (event.type === 'node-start') {
          setRunMarks((current) => ({ ...current, [event.nodeId]: 'running' }))
          setLiveRun((current) => {
            const base = current ?? { startedAt: Date.now(), nodes: [], tokens: {}, reasoning: {}, retries: {} }
            return {
              ...base,
              nodes: [...base.nodes, {
                nodeId: event.nodeId,
                nodeType: event.nodeType,
                title: event.title,
                index: event.index,
                status: 'running',
              }],
            }
          })
        } else if (event.type === 'node-token') {
          setLiveRun((current) => {
            if (!current) return current
            return {
              ...current,
              tokens: { ...current.tokens, [event.nodeId]: (current.tokens[event.nodeId] ?? '') + event.delta },
            }
          })
        } else if (event.type === 'node-reasoning') {
          setLiveRun((current) => {
            if (!current) return current
            return {
              ...current,
              reasoning: { ...current.reasoning, [event.nodeId]: (current.reasoning[event.nodeId] ?? '') + event.delta },
            }
          })
        } else if (event.type === 'node-retry') {
          setRunMarks((current) => ({ ...current, [event.nodeId]: 'running' }))
          setLiveRun((current) => {
            if (!current) return current
            return {
              ...current,
              tokens: { ...current.tokens, [event.nodeId]: '' },
              reasoning: { ...current.reasoning, [event.nodeId]: '' },
              retries: {
                ...(current.retries ?? {}),
                [event.nodeId]: {
                  attempt: event.attempt,
                  maxRetries: event.maxRetries,
                  message: event.error.message,
                },
              },
            }
          })
        } else if (event.type === 'node-end') {
          const failedFallback = event.step.fallback === 'fail-branch'
          setRunMarks((current) => ({ ...current, [event.nodeId]: failedFallback ? 'error' : 'done' }))
          setLiveRun((current) => {
            if (!current) return current
            const tokens = { ...current.tokens }
            if (event.step.fallback === 'fail-branch') tokens[event.nodeId] = ''
            else if (event.step.fallback === 'default-value') tokens[event.nodeId] = event.step.output
            return {
              ...current,
              ...(event.step.fallback ? { reasoning: { ...current.reasoning, [event.nodeId]: '' } } : {}),
              tokens,
              nodes: current.nodes.map((node) => node.nodeId === event.nodeId
                ? { ...node, status: failedFallback ? 'error' : 'done' }
                : node),
            }
          })
        } else if (event.type === 'run-paused') {
          final.pause = event.pause
          showHumanPrompt(event.pause)
          setLiveRun((current) => {
            if (!current) return current
            return {
              ...current,
              nodes: current.nodes.map((node) => node.nodeId === event.pause.nodeId
                ? { ...node, status: 'waiting' }
                : node),
            }
          })
        } else if (event.type === 'run-end') {
          final.result = event.result
          setRunMarks((current) => {
            const next: Record<string, RunMark> = { ...current }
            for (const key of Object.keys(next)) {
              if (next[key] === 'running') next[key] = 'done'
            }
            return next
          })
          setRunResult(event.result)
          setHumanPause(null)
          setHumanValues({})
        }
      }, 600_000, controller.signal)
      if (final.pause) {
        // Paused runs have no run-end and are not written to history yet.
        setStatus(t('run.awaitingHuman'))
      } else {
        if (!final.result) throw new StudioApiError('运行流意外结束（未收到 run-end）', 'STREAM_INCOMPLETE')
        setStatus(preview ? `${t(`status.ran${previewKey}`)}「${preview.title}」` : t('status.done'))
        setHumanPause(null)
        setHumanValues({})
        setLiveRun(null)
      }
    } catch (reason) {
      setError(controller.signal.aborted ? t('run.cancelled') : errorText(reason))
      setStatus('')
      setLiveRun(null)
      if (resume) {
        // The checkpoint may have been consumed before the failure (e.g. a
        // downstream node failed) or may still be waiting for corrected form
        // values. Reconcile with the Host instead of blindly discarding input.
        try {
          const payload = await callStudio<{ pauses: StudioHumanInputPrompt[] }>('human-pending', { id: currentId }, 30_000)
          const stillPending = (payload.pauses ?? []).some((item) => item.pauseId === resume.pauseId)
          if (!stillPending) {
            setHumanPause(null)
            setHumanValues({})
          }
        } catch {
          // Keep the current form if the pending list cannot be read.
        }
      }
      setRunMarks((current) => {
        const next: Record<string, RunMark> = { ...current }
        for (const key of Object.keys(next)) {
          if (next[key] === 'running') next[key] = 'error'
        }
        return next
      })
    } finally {
      if (runAbortRef.current === controller) runAbortRef.current = null
      setBusy(null)
      setHumanSubmitting(false)
      if (!preview) {
        // The Host records a cancelled streaming run while closing the
        // connection; give it a moment before refreshing the history list.
        if (controller.signal.aborted) window.setTimeout(() => { void refreshHistory() }, 800)
        else void refreshHistory()
      }
    }
  }, [busy, currentId, errorText, refreshHistory, showHumanPrompt, t, toWorkflow])

  const handleRun = useCallback(() => {
    void executeRun()
  }, [executeRun])

  const handleHumanSubmit = useCallback((actionId: string) => {
    if (!humanPause || busy !== null || humanSubmitting) return
    if (humanPause.actions.length === 0) {
      setError(t('run.humanNoActions'))
      return
    }
    const values: Record<string, string> = {}
    for (const field of humanPause.inputs) {
      const value = humanValues[field.name] ?? ''
      if (field.type === 'select' && value === '') {
        setError(`${t('run.humanFieldInvalid')}：${field.name}`)
        return
      }
      values[field.name] = value
    }
    setError(null)
    void executeRun(undefined, undefined, {
      pauseId: humanPause.pauseId,
      actionId,
      values,
    })
  }, [busy, executeRun, humanPause, humanSubmitting, humanValues, t])

  const handleHumanCancel = useCallback(async () => {
    if (!humanPause || busy !== null || humanSubmitting) return
    setHumanSubmitting(true)
    setError(null)
    try {
      await callStudio('human-cancel', { pauseId: humanPause.pauseId }, 30_000)
      setHumanPause(null)
      setHumanValues({})
      setLiveRun(null)
      setRunMarks({})
      setHumanPendingCount(0)
      setStatus(t('run.humanCancelled'))
      void refreshPending()
    } catch (reason) {
      setError(errorText(reason))
    } finally {
      setHumanSubmitting(false)
    }
  }, [busy, errorText, humanPause, humanSubmitting, refreshPending, t])

  const handleIntegrationTest = useCallback(async () => {
    if (!selectedId || !selectedData || selectedData.kind !== 'trigger-integration' || busy !== null || integrationBusy) return
    setIntegrationBusy(true)
    setError(null)
    setStatus(t('status.integrationTesting'))
    setHistoryOpen(false)
    setViewingHistoryId(null)
    setPreviewTarget(null)
    setRunMarks({})
    setRunResult(null)
    setLiveRun(null)
    setHumanPause(null)
    setHumanValues({})
    try {
      const payload = await callStudio<{ result: StudioRunResult; runId?: string }>('integration-event', {
        id: currentId,
        nodeId: selectedId,
        eventName: selectedData.integrationEventName?.trim() || undefined,
        payload: integrationSamplePayload(selectedData.integrationOutputSchema, selectedData.integrationEventParameters),
      }, 600_000)
      if (payload.result.paused) {
        showHumanPrompt(payload.result.paused)
        setRunResult(null)
        setLiveRun(null)
      } else {
        setRunResult(payload.result)
        setLiveRun(null)
        setHumanPause(null)
        setHumanValues({})
        setStatus(t('run.integrationFired'))
        void refreshHistory()
      }
    } catch (reason) {
      setError(errorText(reason))
      setStatus('')
    } finally {
      setIntegrationBusy(false)
    }
  }, [busy, currentId, errorText, integrationBusy, refreshHistory, selectedData, selectedId, showHumanPrompt, t])

  const handleWebhookTest = useCallback(async () => {
    if (!selectedId || !selectedData || selectedData.kind !== 'trigger-webhook' || busy !== null || webhookBusy) return
    setWebhookBusy(true)
    setError(null)
    setStatus(t('status.webhookTesting'))
    setWebhookTestResult(null)
    setHistoryOpen(false)
    setViewingHistoryId(null)
    setPreviewTarget(null)
    setRunMarks({})
    setRunResult(null)
    setLiveRun(null)
    setHumanPause(null)
    setHumanValues({})
    try {
      const result = await sendWebhookSample(currentId, selectedId, selectedData)
      setWebhookTestResult(result)
      if (result.status >= 200 && result.status < 400) setStatus(t('run.webhookFired'))
      else setStatus('')
      void refreshHistory()
      void refreshPending()
      if (selectedData.webhookAsyncMode !== false) {
        for (const delay of [400, 1200, 3000, 6000, 12000, 30000]) {
          window.setTimeout(() => {
            void refreshHistory()
            void refreshPending()
          }, delay)
        }
      }
    } catch (reason) {
      setError(errorText(reason))
      setStatus('')
    } finally {
      setWebhookBusy(false)
    }
  }, [busy, currentId, errorText, refreshHistory, refreshPending, selectedData, selectedId, t, webhookBusy])

  const handleRunToSelected = useCallback(() => {
    if (!selectedNode || !selectedData || busy !== null) return
    void executeRun({ nodeId: selectedNode.id, title: selectedData.title || selectedNode.id, kind: 'to' })
  }, [busy, executeRun, selectedData, selectedNode])

  const handleOpenSingle = useCallback(() => {
    if (!selectedNode || !selectedData || busy !== null) return
    const start = nodes.find((node) => (node.data as unknown as StudioNodeData).kind === 'start')
    const startData = start ? start.data as unknown as StudioNodeData : null
    setSingleInput(startData?.input ?? '')
    setSingleOpen(true)
  }, [busy, nodes, selectedData, selectedNode])

  const closeSingle = useCallback(() => setSingleOpen(false), [])

  const confirmSingleRun = useCallback(() => {
    if (!selectedNode || !selectedData) return
    setSingleOpen(false)
    void executeRun(
      { nodeId: selectedNode.id, title: selectedData.title || selectedNode.id, kind: 'single' },
      singleInput,
    )
  }, [executeRun, selectedData, selectedNode, singleInput])

  useEffect(() => {
    if (!singleOpen) return
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') setSingleOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [singleOpen])

  const handleCancelRun = useCallback(() => {
    runAbortRef.current?.abort()
  }, [])

  const refreshMonitor = useCallback(async () => {
    setMonitorLoading(true)
    setMonitorError(null)
    try {
      const stats = await callStudio<MonitorStats>('monitor', { limit: 20 }, 30_000)
      setMonitor(stats)
    } catch (reason) {
      setMonitorError(errorText(reason))
    } finally {
      setMonitorLoading(false)
    }
  }, [errorText])

  const openMonitor = useCallback(() => {
    setMonitorOpen(true)
    void refreshMonitor()
  }, [refreshMonitor])

  const closeMonitor = useCallback(() => {
    setMonitorOpen(false)
  }, [])

  useEffect(() => {
    if (!monitorOpen) return
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') setMonitorOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [monitorOpen])

  const loadKbDetail = useCallback(async (id: string) => {
    setKbDetailLoading(true)
    setKbError(null)
    try {
      const payload = await callStudio<{ base: KnowledgeBaseDetail }>('knowledge-get', { id }, 30_000)
      setKbDetail(payload.base)
    } catch (reason) {
      setKbError(errorText(reason))
      setKbDetail(null)
    } finally {
      setKbDetailLoading(false)
    }
  }, [errorText])

  const loadKbList = useCallback(async (preferredId?: string) => {
    setKbLoading(true)
    setKbError(null)
    try {
      const payload = await callStudio<{ bases: KnowledgeBaseSummary[] }>('knowledge-list', {}, 30_000)
      const bases = payload.bases ?? []
      setKbBases(bases)
      setKbOptions(bases)
      const target = preferredId && bases.some((base) => base.id === preferredId)
        ? preferredId
        : (bases[0]?.id ?? null)
      setKbSelectedId(target)
      setKbResult(null)
      if (target) {
        await loadKbDetail(target)
      } else {
        setKbDetail(null)
        setKbDetailLoading(false)
      }
    } catch (reason) {
      setKbError(errorText(reason))
    } finally {
      setKbLoading(false)
    }
  }, [errorText, loadKbDetail])

  useEffect(() => {
    if (!hydrated || !selectedId || selectedData?.kind !== 'knowledge-retrieval') return
    let alive = true
    callStudio<{ bases: KnowledgeBaseSummary[] }>('knowledge-list', {}, 30_000)
      .then((payload) => { if (alive) setKbOptions(payload.bases ?? []) })
      .catch(() => { /* inspector keeps the previous options */ })
    return () => { alive = false }
  }, [hydrated, selectedId, selectedData?.kind])

  const openKb = useCallback(() => {
    setKbOpen(true)
    setKbError(null)
    setKbResult(null)
    void loadKbList()
  }, [loadKbList])

  const closeKb = useCallback(() => setKbOpen(false), [])

  const selectKb = useCallback((id: string) => {
    setKbSelectedId(id)
    setKbResult(null)
    setKbError(null)
    void loadKbDetail(id)
  }, [loadKbDetail])

  useEffect(() => {
    if (!kbOpen) return
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') setKbOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [kbOpen])

  const handleKbCreate = useCallback(async () => {
    if (kbBusy) return
    const name = kbNewName.trim()
    if (name === '') {
      setKbError(t('kb.nameRequired'))
      return
    }
    setKbBusy('create')
    setKbError(null)
    try {
      const payload = await callStudio<{ base: KnowledgeBaseSummary }>(
        'knowledge-create',
        { name, description: kbNewDesc.trim() },
        30_000,
      )
      setKbNewName('')
      setKbNewDesc('')
      await loadKbList(payload.base.id)
    } catch (reason) {
      setKbError(errorText(reason))
    } finally {
      setKbBusy(null)
    }
  }, [errorText, kbBusy, kbNewDesc, kbNewName, loadKbList, t])

  const handleKbDelete = useCallback(async () => {
    if (!kbDetail || kbBusy) return
    if (!window.confirm(t('kb.kbDeleteConfirm'))) return
    setKbBusy('delete-kb')
    setKbError(null)
    try {
      await callStudio('knowledge-delete', { id: kbDetail.id }, 30_000)
      setKbDetail(null)
      setKbResult(null)
      await loadKbList()
    } catch (reason) {
      setKbError(errorText(reason))
    } finally {
      setKbBusy(null)
    }
  }, [errorText, kbBusy, kbDetail, loadKbList, t])

  const handleKbDocAdd = useCallback(async () => {
    if (!kbDetail || kbBusy) return
    const text = kbDocText.trim()
    if (text === '') {
      setKbError(t('kb.textRequired'))
      return
    }
    setKbBusy('add-doc')
    setKbError(null)
    try {
      await callStudio('knowledge-add-doc', {
        kbId: kbDetail.id,
        title: kbDocTitle.trim(),
        text,
      }, 60_000)
      setKbDocTitle('')
      setKbDocText('')
      await loadKbList(kbDetail.id)
    } catch (reason) {
      setKbError(errorText(reason))
    } finally {
      setKbBusy(null)
    }
  }, [errorText, kbBusy, kbDetail, kbDocText, kbDocTitle, loadKbList, t])

  const handleKbFileChange = useCallback(async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    setKbError(null)
    try {
      const text = await file.text()
      if (text.trim() === '') {
        setKbError(t('kb.fileEmpty'))
        return
      }
      if (text.length > 300_000) {
        setKbError(t('kb.fileTooLarge'))
        return
      }
      setKbDocTitle((current) => current.trim() !== '' ? current : file.name.replace(/\.[^.]+$/, '').slice(0, 120))
      setKbDocText(text)
    } catch {
      setKbError(t('kb.fileReadFailed'))
    }
  }, [t])

  const handleKbDocDelete = useCallback(async (docId: string) => {
    if (!kbDetail || kbBusy) return
    if (!window.confirm(t('kb.docDeleteConfirm'))) return
    setKbBusy('delete-doc')
    setKbError(null)
    try {
      await callStudio('knowledge-delete-doc', { kbId: kbDetail.id, docId }, 30_000)
      await loadKbList(kbDetail.id)
    } catch (reason) {
      setKbError(errorText(reason))
    } finally {
      setKbBusy(null)
    }
  }, [errorText, kbBusy, kbDetail, loadKbList, t])

  const handleKbQuery = useCallback(async () => {
    if (!kbDetail || kbBusy) return
    const query = kbQuery.trim()
    if (query === '') {
      setKbError(t('kb.queryRequired'))
      return
    }
    setKbBusy('query')
    setKbError(null)
    try {
      const topK = Math.min(10, Math.max(1, Math.round(Number(kbTopK) || 3)))
      const payload = await callStudio<{ result: KnowledgeQueryResult }>(
        'knowledge-query',
        { kbId: kbDetail.id, query, topK },
        60_000,
      )
      setKbResult(payload.result)
    } catch (reason) {
      setKbError(errorText(reason))
    } finally {
      setKbBusy(null)
    }
  }, [errorText, kbBusy, kbDetail, kbQuery, kbTopK, t])

  useEffect(() => {
    if (!kbResult) return
    kbResultRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }, [kbResult])

  const viewHistoryRecord = useCallback((record: StudioRunRecord) => {
    setHistoryOpen(false)
    setLiveRun(null)
    setPreviewTarget(null)
    setRunMarks({})
    setViewingHistoryId(record.id)
    setStatus(`${t('run.historyView')} · ${formatRunTime(record.startedAt)}`)
    if (record.status === 'success' && record.result) {
      setRunResult(record.result)
      setError(null)
    } else {
      setRunResult(null)
      const message = record.error?.message ?? t('run.historyFailed')
      setError(record.error?.code ? `${message}（${record.error.code}）` : message)
    }
  }, [t])

  const handleClearHistory = useCallback(async () => {
    if (historyBusy) return
    if (!window.confirm(t('run.clearHistoryConfirm'))) return
    setHistoryBusy(true)
    try {
      const payload = await callStudio<RunHistoryPayload>('run-history', { id: currentId, limit: 20, clear: true }, 30_000)
      setHistory(payload.runs ?? [])
      setHistoryOpen(false)
      setViewingHistoryId(null)
    } catch (reason) {
      setError(errorText(reason))
    } finally {
      setHistoryBusy(false)
    }
  }, [currentId, errorText, historyBusy, t])

  const handleSwitchApp = useCallback(async (event: React.ChangeEvent<HTMLSelectElement>) => {
    const nextId = event.target.value
    if (nextId === currentId || busy !== null) return
    if (dirty && !window.confirm(t('toolbar.switchConfirm'))) return
    setBusy('load')
    setError(null)
    setStatus(t('status.loading'))
    try {
      const payload = await callStudio<BootstrapPayload>('bootstrap', { id: nextId }, 60_000)
      applyWorkflow(payload.workflow)
      setApps(payload.apps ?? apps)
      setCurrentId(payload.activeId ?? nextId)
      setSavedAt(payload.savedAt)
      setModel(payload.model)
      setModelOptions(payload.models ?? [])
      setToolOptions(payload.tools ?? [])
      setWarning(payload.warning ?? null)
      setDirty(false)
      setStatus('')
    } catch (reason) {
      setError(errorText(reason))
      setStatus('')
    } finally {
      setBusy(null)
    }
  }, [apps, applyWorkflow, busy, currentId, dirty, errorText, t])

  const handleNewApp = useCallback(async () => {
    if (busy !== null) return
    if (dirty && !window.confirm(t('toolbar.switchConfirm'))) return
    setBusy('load')
    setError(null)
    try {
      const created = await callStudio<{ id: string; workflow: StudioWorkflow; savedAt: string; apps: AppSummary[] }>(
        'create',
        { name: t('toolbar.untitled') },
        60_000,
      )
      applyWorkflow(created.workflow)
      setApps(created.apps)
      setCurrentId(created.id)
      setSavedAt(created.savedAt)
      setWarning(null)
      setDirty(false)
      setStatus('')
    } catch (reason) {
      setError(errorText(reason))
    } finally {
      setBusy(null)
    }
  }, [applyWorkflow, busy, dirty, errorText, t])

  const handleDuplicateApp = useCallback(async () => {
    if (busy !== null) return
    if (dirty && !window.confirm(t('toolbar.duplicateConfirm'))) return
    setBusy('load')
    setError(null)
    try {
      const created = await callStudio<{ id: string; workflow: StudioWorkflow; savedAt: string; apps: AppSummary[] }>(
        'duplicate',
        { id: currentId },
        60_000,
      )
      applyWorkflow(created.workflow)
      setApps(created.apps)
      setCurrentId(created.id)
      setSavedAt(created.savedAt)
      setWarning(null)
      setDirty(false)
      setStatus('')
    } catch (reason) {
      setError(errorText(reason))
    } finally {
      setBusy(null)
    }
  }, [applyWorkflow, busy, currentId, dirty, errorText, t])

  const handleDeleteApp = useCallback(async () => {
    if (busy !== null) return
    if (!window.confirm(t('toolbar.deleteConfirm'))) return
    setBusy('load')
    setError(null)
    try {
      const deleted = await callStudio<{
        activeId: string
        apps: AppSummary[]
        workflow: StudioWorkflow
        savedAt: string | null
        isDefault: boolean
        warning?: string
      }>('delete', { id: currentId }, 60_000)
      applyWorkflow(deleted.workflow)
      setApps(deleted.apps)
      setCurrentId(deleted.activeId)
      setSavedAt(deleted.savedAt)
      setWarning(deleted.warning ?? null)
      setDirty(false)
      setStatus('')
    } catch (reason) {
      setError(errorText(reason))
    } finally {
      setBusy(null)
    }
  }, [applyWorkflow, busy, currentId, errorText, t])

  const handleImportFile = useCallback(async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file || busy !== null) return
    if (dirty && !window.confirm(t('toolbar.importConfirm'))) return
    setBusy('load')
    setError(null)
    try {
      const text = await file.text()
      let parsed: unknown
      try {
        parsed = parseYaml(text)
      } catch (parseError) {
        throw new Error(`DSL 文件不是合法 YAML/JSON：${parseError instanceof Error ? parseError.message : String(parseError)}`)
      }
      const result = await callStudio<{
        workflow: StudioWorkflow
        warnings?: string[]
        skippedNodes?: Array<{ id: string; type: string; reason: string }>
      }>('import-dsl', { dsl: parsed }, 60_000)
      applyWorkflow(result.workflow)
      setApps((current) => current.map((app) => app.id === currentId ? { ...app, name: result.workflow.app.name } : app))
      setWarning(result.warnings && result.warnings.length > 0 ? result.warnings.join('；') : null)
      setDirty(true)
      setStatus(t('toolbar.imported'))
    } catch (reason) {
      setError(errorText(reason))
      setStatus('')
    } finally {
      setBusy(null)
    }
  }, [applyWorkflow, busy, currentId, dirty, errorText, t])

  const handleExportDsl = useCallback(async () => {
    if (busy !== null) return
    setBusy('save')
    setError(null)
    try {
      const result = await callStudio<{ dsl: Record<string, unknown>; warnings?: string[]; path?: string }>(
        'export-dsl',
        { workflow: toWorkflow(), saveToFile: true },
        60_000,
      )
      setWarning(result.warnings && result.warnings.length > 0 ? result.warnings.join('；') : null)
      setStatus(result.path ? `${t('toolbar.exported')} → ${result.path}` : t('toolbar.exported'))
    } catch (reason) {
      setError(errorText(reason))
      setStatus('')
    } finally {
      setBusy(null)
    }
  }, [busy, errorText, t, toWorkflow])

  useEffect(() => {
    if (!hydrated) return
    const snap = snapshotOf(name, nodes, edges, environmentVariables)
    const hist = historyRef.current
    if (hist.current && snapshotKey(snap) === snapshotKey(hist.current)) return
    if (historyTimerRef.current !== null) window.clearTimeout(historyTimerRef.current)
    historyTimerRef.current = window.setTimeout(() => {
      historyTimerRef.current = null
      const latest = snapshotOf(name, nodes, edges, environmentVariables)
      const currentHistory = historyRef.current
      if (!currentHistory.current) {
        currentHistory.current = latest
        setHistoryVersion((value) => value + 1)
        return
      }
      if (snapshotKey(latest) === snapshotKey(currentHistory.current)) return
      currentHistory.past = [...currentHistory.past.slice(-49), currentHistory.current]
      currentHistory.future = []
      currentHistory.current = latest
      setHistoryVersion((value) => value + 1)
    }, 350)
    return () => {
      if (historyTimerRef.current !== null) {
        window.clearTimeout(historyTimerRef.current)
        historyTimerRef.current = null
      }
    }
  }, [environmentVariables, name, nodes, edges, hydrated])

  const commitHistoryNow = useCallback(() => {
    if (historyTimerRef.current !== null) {
      window.clearTimeout(historyTimerRef.current)
      historyTimerRef.current = null
    }
    const latest = snapshotOf(name, nodes, edges, environmentVariables)
    const hist = historyRef.current
    if (!hist.current) {
      hist.current = latest
      return
    }
    if (snapshotKey(latest) === snapshotKey(hist.current)) return
    hist.past = [...hist.past.slice(-49), hist.current]
    hist.future = []
    hist.current = latest
  }, [environmentVariables, name, nodes, edges])

  const applyHistorySnapshot = useCallback((snapshot: GraphSnapshot) => {
    setName(snapshot.name)
    setNodes(snapshot.nodes.map((node) => ({
      id: node.id,
      type: node.type,
      position: { x: node.position.x, y: node.position.y },
      data: JSON.parse(JSON.stringify(node.data ?? {})),
      ...(node.containerId ? { containerId: node.containerId } : {}),
    })))
    setEdges(snapshot.edges.map((edge) => {
      const style = edgeStyleFor(edge.sourceHandle)
      return { ...edge, ...(style ? { style } : {}) }
    }))
    setEnvironmentVariables(JSON.parse(JSON.stringify(snapshot.environmentVariables ?? [])) as StudioEnvironmentVariable[])
    setSelectedId(null)
    setDirty(true)
    setError(null)
  }, [setEdges, setNodes])

  const undo = useCallback(() => {
    if (busy !== null) return
    commitHistoryNow()
    const hist = historyRef.current
    if (hist.past.length === 0) return
    const previous = hist.past[hist.past.length - 1]
    hist.past = hist.past.slice(0, -1)
    if (hist.current) hist.future = [hist.current, ...hist.future].slice(0, 50)
    hist.current = previous
    applyHistorySnapshot(previous)
    setHistoryVersion((value) => value + 1)
  }, [applyHistorySnapshot, busy, commitHistoryNow])

  const redo = useCallback(() => {
    if (busy !== null) return
    commitHistoryNow()
    const hist = historyRef.current
    if (hist.future.length === 0) return
    const next = hist.future[0]
    hist.future = hist.future.slice(1)
    if (hist.current) hist.past = [...hist.past.slice(-49), hist.current]
    hist.current = next
    applyHistorySnapshot(next)
    setHistoryVersion((value) => value + 1)
  }, [applyHistorySnapshot, busy, commitHistoryNow])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent): void => {
      if (!hydrated || busy !== null) return
      const target = event.target as HTMLElement | null
      const tag = target?.tagName?.toLowerCase()
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || target?.isContentEditable === true) return
      if (!(event.ctrlKey || event.metaKey)) return
      const key = event.key.toLowerCase()
      if (key === 'z' && !event.shiftKey) {
        event.preventDefault()
        undo()
      } else if ((key === 'z' && event.shiftKey) || key === 'y') {
        event.preventDefault()
        redo()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [busy, hydrated, redo, undo])

  const renderHumanInputForm = () => {
    if (!humanPause) return null
    const preview = humanPause.formContent.replace(
      /\{\{\s*#\s*\$output\.([A-Za-z_][A-Za-z0-9_]{0,29})\s*#\s*\}\}/g,
      (_match, name: string) => `〔${name}〕`,
    )
    let expires = humanPause.expiresAt
    try {
      expires = new Date(humanPause.expiresAt).toLocaleString()
    } catch {
      // Keep the ISO timestamp if locale formatting fails.
    }
    const disabled = busy !== null || humanSubmitting
    return (
      <section className="wfc-human-form" aria-label={t('run.humanTitle')}>
        <div className="wfc-human-form-head">
          <div className="wfc-human-form-titles">
            <strong>{t('run.humanTitle')} · {humanPause.nodeTitle}</strong>
            <span className="wfc-human-form-meta">
              {t('run.humanExpires')} {expires}
              {humanPendingCount > 1 ? ` · ${t('run.humanPending')} ${humanPendingCount}` : ''}
            </span>
          </div>
          <span className="wfc-human-form-snapshot">{t('run.humanSnapshot')}</span>
        </div>
        <p className="wfc-human-form-hint">{t('run.humanHint')}</p>
        {preview.trim() !== '' && (
          <pre className="wfc-human-form-content">{preview}</pre>
        )}
        {humanPause.inputs.length === 0 ? (
          <div className="wfc-human-form-empty">{t('run.humanNoFields')}</div>
        ) : (
          <div className="wfc-human-form-fields">
            {humanPause.inputs.map((field) => (
              <label className="wfc-field" key={field.name}>
                <span>{field.name}</span>
                {field.type === 'paragraph' && (
                  <textarea
                    rows={2}
                    value={humanValues[field.name] ?? ''}
                    onChange={(event) => setHumanValues((current) => ({
                      ...current,
                      [field.name]: event.target.value,
                    }))}
                    disabled={humanSubmitting}
                  />
                )}
                {field.type === 'select' && (
                  <select
                    value={humanValues[field.name] ?? ''}
                    onChange={(event) => setHumanValues((current) => ({
                      ...current,
                      [field.name]: event.target.value,
                    }))}
                    disabled={humanSubmitting}
                  >
                    <option value="">{t('run.humanSelectPlaceholder')}</option>
                    {(field.options ?? []).map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                )}
                {field.type === 'file' && (
                  <input
                    value={humanValues[field.name] ?? ''}
                    onChange={(event) => setHumanValues((current) => ({
                      ...current,
                      [field.name]: event.target.value,
                    }))}
                    placeholder={t('run.humanFilePlaceholder')}
                    disabled={humanSubmitting}
                    spellCheck={false}
                  />
                )}
                {field.type === 'file-list' && (
                  <textarea
                    rows={2}
                    value={humanValues[field.name] ?? ''}
                    onChange={(event) => setHumanValues((current) => ({
                      ...current,
                      [field.name]: event.target.value,
                    }))}
                    placeholder={t('run.humanFileListPlaceholder')}
                    disabled={humanSubmitting}
                    spellCheck={false}
                  />
                )}
              </label>
            ))}
          </div>
        )}
        <div className="wfc-human-form-actions">
          {humanPause.actions.length === 0 && (
            <span className="wfc-human-form-noaction">{t('run.humanNoActions')}</span>
          )}
          {humanPause.actions.map((action) => (
            <button
              key={action.id}
              type="button"
              className={`wfc-btn wfc-human-action is-${action.buttonStyle ?? 'default'}`}
              onClick={() => handleHumanSubmit(action.id)}
              disabled={disabled}
            >
              {action.title}
            </button>
          ))}
          <button
            type="button"
            className="wfc-btn is-ghost"
            onClick={() => { void handleHumanCancel() }}
            disabled={disabled}
          >
            {t('run.humanCancel')}
          </button>
        </div>
      </section>
    )
  }

  const savedLabel = savedAt
    ? `${t('toolbar.saved')} ${((): string => {
      try { return new Date(savedAt).toLocaleTimeString() } catch { return '' }
    })()}`
    : ''

  const paletteSections = [
    {
      key: 'trigger',
      title: t('palette.section.trigger'),
      items: [
        { kind: 'trigger-schedule' as const, label: t('palette.triggerSchedule'), desc: t('palette.triggerScheduleDesc'), glyph: 'SCHED' },
        { kind: 'trigger-integration' as const, label: t('palette.triggerIntegration'), desc: t('palette.triggerIntegrationDesc'), glyph: 'INTEG' },
        { kind: 'trigger-webhook' as const, label: t('palette.triggerWebhook'), desc: t('palette.triggerWebhookDesc'), glyph: 'HOOK' },
      ],
    },
    {
      key: 'basic',
      title: t('palette.section.basic'),
      items: [
        { kind: 'start' as const, label: t('palette.start'), desc: t('palette.startDesc'), glyph: '▶' },
        { kind: 'end' as const, label: t('palette.end'), desc: t('palette.endDesc'), glyph: '■' },
        { kind: 'answer' as const, label: t('palette.answer'), desc: t('palette.answerDesc'), glyph: 'ANS' },
      ],
    },
    {
      key: 'model',
      title: t('palette.section.model'),
      items: [
        { kind: 'llm' as const, label: t('palette.llm'), desc: t('palette.llmDesc'), glyph: 'AI' },
        { kind: 'agent' as const, label: t('palette.agent'), desc: t('palette.agentDesc'), glyph: 'AG' },
        { kind: 'tool' as const, label: t('palette.tool'), desc: t('palette.toolDesc'), glyph: 'TOOL' },
        { kind: 'question-classifier' as const, label: t('palette.questionClassifier'), desc: t('palette.questionClassifierDesc'), glyph: 'QC' },
      ],
    },
    {
      key: 'logic',
      title: t('palette.section.logic'),
      items: [
        { kind: 'template-transform' as const, label: t('palette.template'), desc: t('palette.templateDesc'), glyph: '{ }' },
        { kind: 'if-else' as const, label: t('palette.ifElse'), desc: t('palette.ifElseDesc'), glyph: 'IF' },
        { kind: 'iteration' as const, label: t('palette.iteration'), desc: t('palette.iterationDesc'), glyph: 'ITER' },
        { kind: 'loop' as const, label: t('palette.loop'), desc: t('palette.loopDesc'), glyph: 'LOOP' },
        { kind: 'human-input' as const, label: t('palette.humanInput'), desc: t('palette.humanInputDesc'), glyph: 'HUMAN' },
        { kind: 'variable-assigner' as const, label: t('palette.assigner'), desc: t('palette.assignerDesc'), glyph: 'VAR' },
        { kind: 'variable-aggregator' as const, label: t('palette.aggregator'), desc: t('palette.aggregatorDesc'), glyph: 'AGG' },
        { kind: 'document-extractor' as const, label: t('palette.documentExtractor'), desc: t('palette.documentExtractorDesc'), glyph: 'DOC' },
        { kind: 'list-operator' as const, label: t('palette.listOperator'), desc: t('palette.listOperatorDesc'), glyph: 'LIST' },
        { kind: 'parameter-extractor' as const, label: t('palette.parameterExtractor'), desc: t('palette.parameterExtractorDesc'), glyph: 'PE' },
      ],
    },
    {
      key: 'knowledge',
      title: t('palette.section.knowledge'),
      items: [
        { kind: 'knowledge-retrieval' as const, label: t('palette.knowledge'), desc: t('palette.knowledgeDesc'), glyph: 'KB' },
      ],
    },
    {
      key: 'code',
      title: t('palette.section.code'),
      items: [
        { kind: 'code' as const, label: t('palette.code'), desc: t('palette.codeDesc'), glyph: '</>' },
        { kind: 'http' as const, label: t('palette.http'), desc: t('palette.httpDesc'), glyph: 'HTTP' },
      ],
    },
  ]

  return (
    <div className="workflow-canvas">
      <header className="wfc-toolbar">
        <div className="wfc-brand">
          <span className="wfc-brand-mark" aria-hidden="true">W</span>
          <span>{t('brand')}</span>
          <span className="wfc-brand-sub">{t('brandSub')}</span>
        </div>
        <select
          className="wfc-app-select"
          value={currentId}
          onChange={handleSwitchApp}
          disabled={busy !== null || apps.length === 0}
          aria-label={t('toolbar.apps')}
          title={t('toolbar.apps')}
        >
          {apps.length === 0 && <option value={currentId}>{t('toolbar.loading')}</option>}
          {apps.map((app) => (
            <option key={app.id} value={app.id}>{app.name}</option>
          ))}
        </select>
        <input
          className="wfc-name"
          value={name}
          onChange={(event) => { setName(event.target.value); markDirty() }}
          placeholder={t('toolbar.untitled')}
          aria-label={t('toolbar.untitled')}
          spellCheck={false}
        />
        <span className="wfc-toolbar-spacer" />
        <span className="wfc-status" title={savedLabel || undefined}>
          {busy === 'load' ? t('toolbar.loading') : dirty ? t('toolbar.dirty') : savedLabel || t('toolbar.default')}
        </span>
        <input
          ref={fileInputRef}
          type="file"
          accept=".yml,.yaml,.json"
          style={{ display: 'none' }}
          onChange={handleImportFile}
        />
        <div className="wfc-history">
          <button
            className="wfc-btn is-icon"
            type="button"
            onClick={undo}
            disabled={busy !== null || !hydrated || historyRef.current.past.length === 0}
            title={`${t('toolbar.undo')} (Ctrl+Z)`}
            aria-label={t('toolbar.undo')}
          >
            <span aria-hidden="true">↶</span>
          </button>
          <button
            className="wfc-btn is-icon"
            type="button"
            onClick={redo}
            disabled={busy !== null || !hydrated || historyRef.current.future.length === 0}
            title={`${t('toolbar.redo')} (Ctrl+Shift+Z / Ctrl+Y)`}
            aria-label={t('toolbar.redo')}
          >
            <span aria-hidden="true">↷</span>
          </button>
        </div>
        <div className="wfc-toolbar-actions">
          <button className="wfc-btn" type="button" onClick={() => fileInputRef.current?.click()} disabled={busy !== null || !hydrated}>
            {t('toolbar.import')}
          </button>
          <button className="wfc-btn" type="button" onClick={handleExportDsl} disabled={busy !== null || !hydrated}>
            {t('toolbar.export')}
          </button>
          <button className="wfc-btn" type="button" onClick={handleNewApp} disabled={busy !== null || !hydrated}>
            {t('toolbar.new')}
          </button>
          <button className="wfc-btn" type="button" onClick={handleDuplicateApp} disabled={busy !== null || !hydrated}>
            {t('toolbar.duplicate')}
          </button>
          <button className="wfc-btn is-danger" type="button" onClick={handleDeleteApp} disabled={busy !== null || !hydrated}>
            {t('toolbar.delete')}
          </button>
          <button className="wfc-btn" type="button" onClick={handleReload} disabled={busy !== null}>
            {t('toolbar.reload')}
          </button>
          <button className="wfc-btn" type="button" onClick={handleSave} disabled={busy !== null || !hydrated}>
            {t('toolbar.save')}
          </button>
          <button className="wfc-btn" type="button" onClick={openMonitor} disabled={busy !== null || !hydrated}>
            {t('toolbar.monitor')}
          </button>
          <button className="wfc-btn" type="button" onClick={openKb} disabled={busy !== null || !hydrated}>
            {t('toolbar.knowledge')}
          </button>
          <button className="wfc-btn" type="button" onClick={openModelVariables} disabled={busy !== null || !hydrated} title={t('toolbar.modelVarsTitle')}>
            {t('toolbar.modelVars')}
          </button>
          {busy === 'run' ? (
            <button className="wfc-btn is-danger" type="button" onClick={handleCancelRun}>
              {t('toolbar.stop')}
            </button>
          ) : (
            <button className="wfc-btn is-primary" type="button" onClick={handleRun} disabled={busy !== null || !hydrated}>
              {t('toolbar.run')}
            </button>
          )}
        </div>
      </header>

      {warning && <div className="wfc-banner is-warning" role="status">{warning}</div>}

      <div className="wfc-main">
        <aside className="wfc-palette" aria-label={t('palette.title')}>
          <div className="wfc-section-title">{t('palette.title')}</div>
          {paletteSections.map((section) => (
            <React.Fragment key={section.key}>
              <div className="wfc-section-title wfc-palette-section-title">{section.title}</div>
              {section.items.map((item) => (
                <div
                  key={item.kind}
                  className={`wfc-palette-item wfc-palette-${item.kind}`}
                  draggable
                  role="button"
                  tabIndex={0}
                  onDragStart={(event) => {
                    event.dataTransfer.setData(MIME_NODE, item.kind)
                    event.dataTransfer.effectAllowed = 'move'
                  }}
                  onClick={() => addNodeAtCenter(item.kind)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      addNodeAtCenter(item.kind)
                    }
                  }}
                  title={`${item.desc} · ${t('palette.clickHint')}`}
                >
                  <span className="wfc-palette-glyph" aria-hidden="true">{item.glyph}</span>
                  <span className="wfc-palette-text">
                    <strong>{item.label}</strong>
                    <small>{item.desc}</small>
                  </span>
                </div>
              ))}
            </React.Fragment>
          ))}
          <p className="wfc-palette-hint">{t('palette.hint')}</p>
        </aside>

        <div
          className="wfc-canvas"
          onDragOver={onDragOver}
          onDrop={onDrop}
          data-testid="workflow-canvas-canvas"
        >
          <RunMarksContext.Provider value={runMarks}>
            <ReactFlow
            nodes={visibleNodes}
            edges={edges}
            nodeTypes={nodeTypes}
            onNodesChange={handleNodesChange}
            onEdgesChange={handleEdgesChange}
            onConnect={onConnect}
            onNodeClick={(_, node) => setSelectedId(node.id)}
            onPaneClick={() => setSelectedId(null)}
            onNodesDelete={(deleted) => {
              removeNodes(deleted.map((node) => String(node.id)), null)
            }}
            fitView
            fitViewOptions={{ padding: 0.25 }}
            minZoom={0.2}
            maxZoom={1.8}
            deleteKeyCode={['Backspace', 'Delete']}
            defaultEdgeOptions={{ type: 'default' }}
            colorMode="system"
          >
            <Background color="var(--dsw-alias-border-l2)" gap={18} size={1} />
            <Controls showInteractive={false} />
            </ReactFlow>
          </RunMarksContext.Provider>
        </div>

        <aside className="wfc-inspector" aria-label={t('inspector.title')}>
          <div className="wfc-section-title">{t('inspector.title')}</div>
          {selectedNode && selectedData ? (
            <>
              <div className="wfc-inspector-head">
                <span className={`wfc-kind-pill wfc-kind-${selectedData.kind}`}>{selectedData.kind.toUpperCase()}</span>
                <span className="wfc-inspector-head-actions">
              {!selectedNode.containerId && selectedData.kind !== 'human-input' && (
                    <>
                      <button
                        className="wfc-btn wfc-btn-run-to"
                        type="button"
                        onClick={handleRunToSelected}
                        disabled={busy !== null || !hydrated}
                        title={t('inspector.runToHint')}
                      >
                        ▶ {t('inspector.runTo')}
                      </button>
                      <button
                        className="wfc-btn wfc-btn-run-to"
                        type="button"
                        onClick={handleOpenSingle}
                        disabled={busy !== null || !hydrated}
                        title={t('inspector.runSingleHint')}
                      >
                        ▶ {t('inspector.runSingle')}
                      </button>
                    </>
                  )}
                  <button className="wfc-link-danger" type="button" onClick={deleteSelected}>{t('inspector.delete')}</button>
                </span>
              </div>
              {selectedNode.containerId && (
                <div className="wfc-iteration-child-bar">
                  <button
                    className="wfc-btn"
                    type="button"
                    onClick={() => setSelectedId(selectedNode.containerId ?? null)}
                  >
                    ← {t(selectedIterationParentData?.kind === 'loop' ? 'inspector.loopBack' : 'inspector.iterationBack')}
                    {selectedIterationParentData?.title ? `「${selectedIterationParentData.title}」` : ''}
                  </button>
                  <p className="wfc-inspector-hint">
                    {t(selectedIterationParentData?.kind === 'loop' ? 'inspector.loopChildHint' : 'inspector.iterationChildHint')}
                  </p>
                </div>
              )}
              <label className="wfc-field">
                <span>{t('inspector.titleField')}</span>
                <input
                  value={selectedData.title}
                  onChange={(event) => updateSelectedData({ title: event.target.value })}
                  maxLength={200}
                />
              </label>
              <div className="wfc-node-id">{t('inspector.nodeId')}: <code>{selectedNode.id}</code></div>
              {selectedData.kind === 'start' && (
                <label className="wfc-field">
                  <span>{t('inspector.input')}</span>
                  <textarea
                    value={selectedData.input ?? ''}
                    onChange={(event) => updateSelectedData({ input: event.target.value })}
                    rows={5}
                    placeholder={t('run.defaultInput')}
                  />
                </label>
              )}
              {selectedData.kind === 'llm' && (
                <>
                  {renderLlmPromptEditor()}
                  {renderLlmContextEditor()}
                  {renderLlmVisionEditor()}
                  {renderLlmModelSourceEditor()}
                  <label className="wfc-field">
                    <span>{t('inspector.temperature')}</span>
                    <input
                      type="number"
                      min={0}
                      max={2}
                      step={0.1}
                      value={selectedData.temperature ?? ''}
                      onChange={(event) => updateSelectedData({
                        temperature: event.target.value === '' ? undefined : Number(event.target.value),
                      })}
                      disabled={selectedLlmEnvVariable?.value.completionParams !== undefined}
                      placeholder="—"
                    />
                  </label>
                  <label className="wfc-field">
                    <span>{t('inspector.reasoningEffort')}</span>
                    <input
                      value={selectedData.reasoningEffort ?? ''}
                      onChange={(event) => updateSelectedData({ reasoningEffort: event.target.value === '' ? undefined : event.target.value })}
                      disabled={selectedLlmEnvVariable?.value.completionParams !== undefined}
                      placeholder="off / low / high / max"
                      spellCheck={false}
                    />
                  </label>
                  <label className="wfc-field">
                    <span>{t('inspector.maxTokens')}</span>
                    <input
                      type="number"
                      min={1}
                      step={1}
                      value={selectedData.maxTokens ?? ''}
                      onChange={(event) => {
                        const raw = event.target.value
                        if (raw === '') {
                          updateSelectedData({ maxTokens: undefined })
                          return
                        }
                        const value = Number(raw)
                        updateSelectedData({ maxTokens: Number.isFinite(value) ? value : undefined })
                      }}
                      disabled={selectedLlmEnvVariable?.value.completionParams !== undefined}
                      placeholder="—"
                    />
                  </label>
                  {selectedLlmEnvVariable?.value.completionParams !== undefined && (
                    <p className="wfc-inspector-hint">{t('inspector.modelVariableParamsOverrideHint')}</p>
                  )}
                  <label className="wfc-field wfc-check">
                    <input
                      type="checkbox"
                      checked={selectedData.separateReasoning === true}
                      onChange={(event) => updateSelectedData({ separateReasoning: event.target.checked ? true : undefined })}
                    />
                    <span>{t('inspector.separateReasoning')}</span>
                  </label>
                  <p className="wfc-inspector-hint">{t('inspector.separateReasoningHint')}</p>
                  <p className="wfc-inspector-hint">{t('inspector.llmParamsHint')}</p>
                  {renderStructuredOutputEditor()}
                  <div className="wfc-model-note">
                    <span>{t('inspector.model')}</span>
                    <strong>
                      {selectedLlmEnvVariable
                        ? `${selectedLlmEnvVariable.value.provider} / ${selectedLlmEnvVariable.value.model}`
                        : selectedData.provider && selectedData.model
                          ? `${selectedData.provider} / ${selectedData.model}`
                          : model
                            ? `${model.provider} / ${model.model}${model.reasoningEffort ? ` · ${model.reasoningEffort}` : ''}`
                            : t('inspector.modelNone')}
                    </strong>
                    {!selectedLlmEnvVariable && !selectedData.provider && model && <small>{t('inspector.modelDefault')}</small>}
                  </div>
                  <p className="wfc-inspector-hint">{t('inspector.varHint')}</p>
                </>
              )}
              {selectedData.kind === 'question-classifier' && renderClassifierEditor()}
              {selectedData.kind === 'parameter-extractor' && renderExtractorEditor()}
              {selectedData.kind === 'variable-aggregator' && renderAggregatorEditor()}
              {selectedData.kind === 'document-extractor' && renderDocumentExtractorEditor()}
              {selectedData.kind === 'list-operator' && renderListOperatorEditor()}
              {selectedData.kind === 'iteration' && renderIterationEditor()}
              {selectedData.kind === 'loop' && renderLoopEditor()}
              {selectedData.kind === 'human-input' && renderHumanInputEditor()}
              {selectedData.kind === 'trigger-schedule' && renderScheduleTriggerEditor()}
              {selectedData.kind === 'trigger-integration' && renderIntegrationTriggerEditor()}
              {selectedData.kind === 'trigger-webhook' && renderWebhookTriggerEditor()}
              {selectedData.kind === 'loop-end' && (
                <p className="wfc-inspector-hint">{t('inspector.loopEndHint')}</p>
              )}
              {selectedData.kind === 'template-transform' && (
                <label className="wfc-field">
                  <span>{t('inspector.template')}</span>
                  <textarea
                    value={selectedData.template ?? ''}
                    onChange={(event) => updateSelectedData({ template: event.target.value })}
                    rows={8}
                    placeholder="{{input}}"
                  />
                  <small>{t('inspector.templateHint')}</small>
                </label>
              )}
              {selectedData.kind === 'if-else' && (
                <>
                  <p className="wfc-inspector-hint">{t('inspector.ifElseHint')}</p>
                  <label className="wfc-field">
                    <span>{t('inspector.logic')}</span>
                    <select
                      value={selectedData.logic ?? 'and'}
                      onChange={(event) => updateSelectedData({ logic: event.target.value === 'or' ? 'or' : 'and' })}
                    >
                      <option value="and">{t('inspector.logicAnd')}</option>
                      <option value="or">{t('inspector.logicOr')}</option>
                    </select>
                  </label>
                  {(selectedData.conditions ?? []).map((condition, index) => (
                    <div className="wfc-condition" key={index}>
                      <div className="wfc-condition-head">
                        <span>{t('inspector.condition')} {index + 1}</span>
                        <button
                          className="wfc-link-danger"
                          type="button"
                          onClick={() => updateConditions((list) => list.filter((_, itemIndex) => itemIndex !== index))}
                        >
                          {t('inspector.remove')}
                        </button>
                      </div>
                      <label className="wfc-field">
                        <span>{t('inspector.conditionLeft')}</span>
                        <input
                          value={condition.left}
                          onChange={(event) => updateConditions((list) => list.map((item, itemIndex) => itemIndex === index ? { ...item, left: event.target.value } : item))}
                          placeholder="{{input}}"
                        />
                      </label>
                      <label className="wfc-field">
                        <span>{t('inspector.conditionOperator')}</span>
                        <select
                          value={condition.operator}
                          onChange={(event) => updateConditions((list) => list.map((item, itemIndex) => itemIndex === index ? { ...item, operator: event.target.value as ComparisonOperator } : item))}
                        >
                          {COMPARISON_OPERATORS.map((operator) => (
                            <option key={operator} value={operator}>{t(`operator.${operator}` as keyof typeof zh)}</option>
                          ))}
                        </select>
                      </label>
                      {condition.operator !== 'isEmpty' && condition.operator !== 'isNotEmpty' && (
                        <label className="wfc-field">
                          <span>{t('inspector.conditionRight')}</span>
                          <input
                            value={condition.right}
                            onChange={(event) => updateConditions((list) => list.map((item, itemIndex) => itemIndex === index ? { ...item, right: event.target.value } : item))}
                            placeholder="value"
                          />
                        </label>
                      )}
                    </div>
                  ))}
                  <button
                    className="wfc-btn"
                    type="button"
                    onClick={() => updateConditions((list) => [...list, { left: '{{input}}', operator: 'contains', right: '' }])}
                  >
                    {t('inspector.addCondition')}
                  </button>
                  <p className="wfc-inspector-hint">{t('inspector.varHint')}</p>
                </>
              )}
              {selectedData.kind === 'variable-assigner' && (
                <>
                  <p className="wfc-inspector-hint">{t('inspector.assignerHint')}</p>
                  {(selectedData.assignments ?? []).map((assignment, index) => (
                    <div className="wfc-condition" key={index}>
                      <div className="wfc-condition-head">
                        <span>{t('inspector.assignments')} {index + 1}</span>
                        <button
                          className="wfc-link-danger"
                          type="button"
                          onClick={() => updateAssignments((list) => list.filter((_, itemIndex) => itemIndex !== index))}
                        >
                          {t('inspector.remove')}
                        </button>
                      </div>
                      <label className="wfc-field">
                        <span>{t('inspector.assignmentName')}</span>
                        <input
                          value={assignment.name}
                          onChange={(event) => updateAssignments((list) => list.map((item, itemIndex) => itemIndex === index ? { ...item, name: event.target.value } : item))}
                          spellCheck={false}
                        />
                      </label>
                      <label className="wfc-field">
                        <span>{t('inspector.assignmentValue')}</span>
                        <input
                          value={assignment.value}
                          onChange={(event) => updateAssignments((list) => list.map((item, itemIndex) => itemIndex === index ? { ...item, value: event.target.value } : item))}
                          placeholder="{{input}}"
                        />
                      </label>
                    </div>
                  ))}
                  <button
                    className="wfc-btn"
                    type="button"
                    onClick={() => updateAssignments((list) => [...list, { name: `var${list.length + 1}`, value: '{{input}}' }])}
                  >
                    {t('inspector.addAssignment')}
                  </button>
                  <p className="wfc-inspector-hint">{t('inspector.varHint')}</p>
                </>
              )}
              {(selectedData.kind === 'agent' || selectedData.kind === 'tool') && (
                <>
                  {selectedData.kind === 'tool' && (
                    <p className="wfc-inspector-hint">{t('inspector.toolBridgeHint')}</p>
                  )}
                  <label className="wfc-field">
                    <span>{t('inspector.agentTask')}</span>
                    <textarea
                      value={selectedData.prompt ?? ''}
                      onChange={(event) => updateSelectedData({ prompt: event.target.value })}
                      rows={6}
                      placeholder="{{input}}"
                    />
                    <small>{t('inspector.agentTaskHint')}</small>
                  </label>
                  <label className="wfc-field">
                    <span>{t('inspector.systemPrompt')}</span>
                    <textarea
                      value={selectedData.systemPrompt ?? ''}
                      onChange={(event) => updateSelectedData({ systemPrompt: event.target.value })}
                      rows={4}
                      placeholder="You are a helpful coding agent."
                    />
                  </label>
                  <label className="wfc-field">
                    <span>{t('inspector.agentPreset')}</span>
                    <input
                      value={selectedData.presetId ?? ''}
                      onChange={(event) => updateSelectedData({ presetId: event.target.value })}
                      placeholder="standard"
                      spellCheck={false}
                    />
                    <small>{t('inspector.agentPresetHint')}</small>
                  </label>
                  <label className="wfc-field">
                    <span>{t('inspector.agentCwd')}</span>
                    <input
                      value={selectedData.cwd ?? ''}
                      onChange={(event) => updateSelectedData({ cwd: event.target.value })}
                      placeholder="F:\\path\\to\\repo"
                      spellCheck={false}
                    />
                    <small>{t('inspector.agentCwdHint')}</small>
                  </label>
                  <label className="wfc-field">
                    <span>{t('inspector.agentTimeout')}</span>
                    <input
                      type="number"
                      min={1000}
                      max={600000}
                      step={1000}
                      value={selectedData.timeoutMs ?? 180000}
                      onChange={(event) => updateSelectedData({ timeoutMs: Number(event.target.value) || undefined })}
                    />
                  </label>
                  <label className="wfc-field">
                    <span>{t('inspector.agentMaxSteps')}</span>
                    <input
                      type="number"
                      min={1}
                      max={1000}
                      step={1}
                      value={selectedData.maxSteps ?? ''}
                      onChange={(event) => updateSelectedData({ maxSteps: event.target.value === '' ? undefined : Number(event.target.value) })}
                      placeholder="—"
                    />
                  </label>
                  {renderModelOverride()}
                  <label className="wfc-field">
                    <span>{t('inspector.reasoningEffort')}</span>
                    <input
                      value={selectedData.reasoningEffort ?? ''}
                      onChange={(event) => updateSelectedData({ reasoningEffort: event.target.value === '' ? undefined : event.target.value })}
                      placeholder="off / low / high / max"
                      spellCheck={false}
                    />
                  </label>
                  <div className="wfc-model-note">
                    <span>{t('inspector.model')}</span>
                    <strong>
                      {selectedData.provider && selectedData.model
                        ? `${selectedData.provider} / ${selectedData.model}`
                        : model
                          ? `${model.provider} / ${model.model}${model.reasoningEffort ? ` · ${model.reasoningEffort}` : ''}`
                          : t('inspector.modelNone')}
                    </strong>
                    <small>{t(selectedData.kind === 'tool' ? 'inspector.toolModelNote' : 'inspector.agentModelNote')}</small>
                  </div>
                  {selectedData.kind === 'tool' && (
                    <>
                      <label className="wfc-field">
                        <span>{t('inspector.toolHints')}</span>
                        <ParameterOptionsInput
                          value={selectedData.allowedTools ?? []}
                          onChange={(next) => updateSelectedData({ allowedTools: next })}
                          ariaLabel={t('inspector.toolHints')}
                          placeholder="pwsh, read"
                        />
                        <small>{t('inspector.toolHintsHint')}</small>
                      </label>
                      {toolOptions.length > 0 ? (
                        <div className="wfc-tool-catalog">
                          <span>{t('inspector.toolCatalog')}</span>
                          <div className="wfc-tool-chips">
                            {toolOptions.slice(0, 24).map((tool) => {
                              const active = (selectedData.allowedTools ?? []).includes(tool.name)
                              return (
                                <button
                                  key={tool.name}
                                  type="button"
                                  className={`wfc-tool-chip${active ? ' is-active' : ''}`}
                                  aria-pressed={active}
                                  title={tool.description || tool.name}
                                  onClick={() => {
                                    const current = selectedData.allowedTools ?? []
                                    updateSelectedData({
                                      allowedTools: active
                                        ? current.filter((name) => name !== tool.name)
                                        : [...current, tool.name].slice(0, 50),
                                    })
                                  }}
                                >
                                  {active ? '✓ ' : '+ '}{tool.name}
                                </button>
                              )
                            })}
                          </div>
                          {toolOptions.length > 24 && <small>+{toolOptions.length - 24}</small>}
                          <small>{t('inspector.toolCatalogHint')}</small>
                        </div>
                      ) : (
                        <p className="wfc-inspector-hint">{t('inspector.toolCatalogEmpty')}</p>
                      )}
                    </>
                  )}
                  <p className="wfc-inspector-hint">{t(selectedData.kind === 'tool' ? 'inspector.toolHint' : 'inspector.agentHint')}</p>
                  {selectedData.kind === 'tool' && (
                    <p className="wfc-inspector-hint">{t('inspector.toolOutputHint')}</p>
                  )}
                  <p className="wfc-inspector-hint">{t('inspector.varHint')}</p>
                </>
              )}
              {selectedData.kind === 'code' && (
                <>
                  <label className="wfc-field">
                    <span>{t('inspector.language')}</span>
                    <select
                      value={selectedData.language ?? 'python'}
                      onChange={(event) => updateSelectedData({ language: event.target.value === 'javascript' ? 'javascript' : 'python' })}
                    >
                      <option value="python">Python</option>
                      <option value="javascript">JavaScript</option>
                    </select>
                  </label>
                  <label className="wfc-field">
                    <span>{t('inspector.code')}</span>
                    <textarea
                      className="wfc-code-input"
                      value={selectedData.code ?? ''}
                      onChange={(event) => updateSelectedData({ code: event.target.value })}
                      rows={14}
                      spellCheck={false}
                      placeholder={'def main(inputs):\n    return {"text": inputs.get("input", "")}'}
                    />
                  </label>
                  <p className="wfc-inspector-hint">{t('inspector.codeHint')}</p>
                </>
              )}
              {selectedData.kind === 'http' && (
                <>
                  <label className="wfc-field">
                    <span>{t('inspector.method')}</span>
                    <select
                      value={selectedData.method ?? 'GET'}
                      onChange={(event) => updateSelectedData({ method: event.target.value as StudioNodeData['method'] })}
                    >
                      {HTTP_METHODS.map((method) => (
                        <option key={method} value={method}>{method}</option>
                      ))}
                    </select>
                  </label>
                  <label className="wfc-field">
                    <span>{t('inspector.url')}</span>
                    <input
                      value={selectedData.url ?? ''}
                      onChange={(event) => updateSelectedData({ url: event.target.value })}
                      placeholder="https://example.com/api"
                      spellCheck={false}
                    />
                  </label>
                  {(selectedData.headers ?? []).map((header, index) => (
                    <div className="wfc-condition" key={index}>
                      <div className="wfc-condition-head">
                        <span>{t('inspector.headers')} {index + 1}</span>
                        <button
                          className="wfc-link-danger"
                          type="button"
                          onClick={() => updateHeaders((list) => list.filter((_, itemIndex) => itemIndex !== index))}
                        >
                          {t('inspector.remove')}
                        </button>
                      </div>
                      <label className="wfc-field">
                        <span>{t('inspector.headerName')}</span>
                        <input
                          value={header.name}
                          onChange={(event) => updateHeaders((list) => list.map((item, itemIndex) => itemIndex === index ? { ...item, name: event.target.value } : item))}
                          placeholder="Authorization"
                          spellCheck={false}
                        />
                      </label>
                      <label className="wfc-field">
                        <span>{t('inspector.headerValue')}</span>
                        <input
                          value={header.value}
                          onChange={(event) => updateHeaders((list) => list.map((item, itemIndex) => itemIndex === index ? { ...item, value: event.target.value } : item))}
                          placeholder="Bearer {{#vars.token#}}"
                          spellCheck={false}
                        />
                      </label>
                    </div>
                  ))}
                  <button
                    className="wfc-btn"
                    type="button"
                    onClick={() => updateHeaders((list) => [...list, { name: '', value: '' }])}
                  >
                    {t('inspector.addHeader')}
                  </button>
                  {(selectedData.method ?? 'GET') !== 'GET' && (selectedData.method ?? 'GET') !== 'HEAD' && (
                    <label className="wfc-field">
                      <span>{t('inspector.body')}</span>
                      <textarea
                        value={selectedData.body ?? ''}
                        onChange={(event) => updateSelectedData({ body: event.target.value })}
                        rows={5}
                        placeholder={'{"key": "{{input}}"}'}
                        spellCheck={false}
                      />
                    </label>
                  )}
                  <label className="wfc-field">
                    <span>{t('inspector.timeout')}</span>
                    <input
                      type="number"
                      min={1000}
                      max={120000}
                      step={1000}
                      value={selectedData.timeoutMs ?? 30000}
                      onChange={(event) => updateSelectedData({ timeoutMs: Number(event.target.value) || undefined })}
                    />
                  </label>
                  <p className="wfc-inspector-hint">{t('inspector.httpHint')}</p>
                </>
              )}
              {variableRefs.length > 0 && (
                <details className="wfc-vars">
                  <summary>{t('inspector.vars')} ({variableRefs.length})</summary>
                  <div className="wfc-vars-list">
                    {variableRefs.map((item, index) => (
                      <button
                        key={`${item.ref}-${index}`}
                        className="wfc-var-item"
                        type="button"
                        onClick={() => copyVariable(item.ref)}
                        title={t('inspector.copyVar')}
                      >
                        <code>{item.ref}</code>
                        <span>{item.label}</span>
                      </button>
                    ))}
                  </div>
                </details>
              )}
              {selectedData.kind === 'knowledge-retrieval' && (
                <>
                  <label className="wfc-field">
                    <span>{t('inspector.knowledgeBase')}</span>
                    <select
                      value={selectedData.knowledgeBaseId ?? ''}
                      onChange={(event) => updateSelectedData({ knowledgeBaseId: event.target.value === '' ? undefined : event.target.value })}
                    >
                      <option value="">{t('inspector.knowledgeNone')}</option>
                      {selectedData.knowledgeBaseId && !kbOptions.some((kb) => kb.id === selectedData.knowledgeBaseId) && (
                        <option value={selectedData.knowledgeBaseId}>{selectedData.knowledgeBaseId}</option>
                      )}
                      {kbOptions.map((kb) => (
                        <option key={kb.id} value={kb.id}>
                          {kb.name} ({kb.documentCount} docs · {kb.chunkCount} {t('kb.chunks')})
                        </option>
                      ))}
                    </select>
                    <small>{t('inspector.knowledgeBaseHint')}</small>
                  </label>
                  <button className="wfc-btn" type="button" onClick={openKb}>
                    {t('inspector.knowledgeManage')}
                  </button>
                  <label className="wfc-field">
                    <span>{t('inspector.knowledgeQuery')}</span>
                    <textarea
                      value={selectedData.query ?? ''}
                      onChange={(event) => updateSelectedData({ query: event.target.value })}
                      rows={4}
                      placeholder="{{input}}"
                    />
                    <small>{t('inspector.knowledgeQueryHint')}</small>
                  </label>
                  <label className="wfc-field">
                    <span>{t('inspector.knowledgeTopK')}</span>
                    <input
                      type="number"
                      min={1}
                      max={10}
                      step={1}
                      value={selectedData.topK ?? 3}
                      onChange={(event) => updateSelectedData({ topK: event.target.value === '' ? undefined : Number(event.target.value) })}
                    />
                  </label>
                  <label className="wfc-field">
                    <span>{t('inspector.knowledgeThreshold')}</span>
                    <input
                      type="number"
                      min={0}
                      step={0.1}
                      value={selectedData.scoreThreshold ?? 0}
                      onChange={(event) => updateSelectedData({ scoreThreshold: event.target.value === '' ? undefined : Number(event.target.value) })}
                      placeholder="0"
                    />
                  </label>
                  <p className="wfc-inspector-hint">{t('inspector.knowledgeHint')}</p>
                </>
              )}
              {selectedData.kind === 'answer' && (
                <label className="wfc-field">
                  <span>{t('inspector.answer')}</span>
                  <textarea
                    value={selectedData.answer ?? ''}
                    onChange={(event) => updateSelectedData({ answer: event.target.value })}
                    rows={6}
                    placeholder="{{input}}"
                  />
                  <small>{t('inspector.answerHint')}</small>
                </label>
              )}
              {selectedData.kind === 'end' && renderOutputEditor()}
              {renderErrorHandlingEditor()}
            </>
          ) : (
            <p className="wfc-inspector-empty">{t('inspector.empty')}</p>
          )}
        </aside>
      </div>

      <footer className={`wfc-run${humanPause ? ' is-human' : ''}`}>
        <div className="wfc-run-head">
          <span>{historyOpen ? t('run.historyTitle') : t('run.title')}</span>
          <span className="wfc-run-head-actions">
            {status && !historyOpen && <span className="wfc-run-status">{status}</span>}
            {busy === 'run' && !historyOpen && (
              <button className="wfc-btn is-danger" type="button" onClick={handleCancelRun}>
                {t('run.stop')}
              </button>
            )}
            {history.length > 0 && (
              <button
                className="wfc-btn is-ghost"
                type="button"
                onClick={() => {
                  if (!historyOpen) void refreshHistory()
                  setHistoryOpen((value) => !value)
                }}
                disabled={busy !== null}
              >
                {historyOpen ? t('run.backToResult') : `${t('run.history')} (${history.length})`}
              </button>
            )}
            {historyOpen && history.length > 0 && (
              <button
                className="wfc-btn is-ghost"
                type="button"
                onClick={() => { void handleClearHistory() }}
                disabled={historyBusy}
              >
                {t('run.clearHistory')}
              </button>
            )}
            {!historyOpen && runResult && (
              <button
                className="wfc-btn is-ghost"
                type="button"
                onClick={() => { setRunResult(null); setStatus(''); setViewingHistoryId(null); setPreviewTarget(null); setRunMarks({}) }}
              >
                {t('run.clear')}
              </button>
            )}
          </span>
        </div>
        <div className="wfc-run-scroll">
          {error && !historyOpen && <div className="wfc-banner is-error" role="alert">{error}</div>}
          {!historyOpen && renderHumanInputForm()}
          {historyOpen ? (
            history.length > 0 ? (
              <div className="wfc-history-list">
                {history.map((run) => (
                  <button
                    key={run.id}
                    type="button"
                    className={`wfc-history-item${viewingHistoryId === run.id ? ' is-active' : ''}`}
                    onClick={() => viewHistoryRecord(run)}
                    title={runPreview(run)}
                  >
                    <span className={`wfc-history-status is-${run.status}`}>
                      {run.status === 'success' ? t('run.historySuccess') : t('run.historyFailed')}
                    </span>
                    <span className="wfc-history-time">{formatRunTime(run.startedAt)}</span>
                    <span className="wfc-history-ms">
                      {run.ms} ms{run.source === 'stream'
                        ? ` · ${t('run.historyStream')}`
                        : run.source === 'schedule'
                          ? ` · ${t('run.historySchedule')}`
                          : run.source === 'webhook'
                            ? ` · ${t('run.historyWebhook')}`
                            : run.source === 'integration'
                              ? ` · ${t('run.historyIntegration')}`
                              : ''}
                    </span>
                    <span className="wfc-history-preview">{runPreview(run) || t('run.empty')}</span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="wfc-run-empty">{t('run.historyEmpty')}</div>
            )
          ) : runResult ? (
            <>
              <div className="wfc-run-output-label">
                {previewTarget
                  ? `${t(previewTarget.kind === 'single' ? 'run.singleOutput' : 'run.previewOutput')} · ${previewTarget.title}`
                  : t('run.output')}
              </div>
              {previewTarget && (
                <div className="wfc-preview-note">
                  {t(previewTarget.kind === 'single' ? 'run.singleHint' : 'run.previewHint')}
                </div>
              )}
              <div className="wfc-run-output">{runResult.output || t('run.empty')}</div>
              {runResult.outputs && Object.keys(runResult.outputs).length > 0 && (
                <div className="wfc-run-outputs">
                  <div className="wfc-run-output-label">{t('run.outputs')}</div>
                  <pre>{JSON.stringify(runResult.outputs, null, 2)}</pre>
                </div>
              )}
              {(() => {
                const citations = Array.from(new Set(
                  runResult.steps
                    .map((step) => step.fields?.citations?.trim() ?? '')
                    .filter((value) => value !== ''),
                ))
                return citations.length > 0 ? (
                  <div className="wfc-run-citations">
                    <span>{t('run.citations')}</span>
                    <div>{citations.join(' · ')}</div>
                  </div>
                ) : null
              })()}
              <div className="wfc-steps">
                {runResult.steps.map((step, index) => (
                  <details key={`${step.nodeId}-${index}`} className="wfc-step">
                    <summary>
                      <span className={`wfc-step-dot wfc-step-${step.nodeType}`} />
                      <span>{step.title}</span>
                      <span className="wfc-step-meta">
                        {step.branch && (
                          <span className={`wfc-branch-chip is-${step.branch}`}>
                            {step.branch === 'true' ? t('run.branchTrue') : t('run.branchFalse')}
                          </span>
                        )}
                        {step.route && (
                          <span className="wfc-branch-chip is-route" title={t('run.classBranch')}>
                            {step.route}
                          </span>
                        )}
                        {step.iterationId && typeof step.iterationIndex === 'number' && (
                          <span className="wfc-branch-chip is-iteration">
                            {t('run.iterationItem')} {step.iterationIndex + 1}
                            {typeof step.iterationLength === 'number' ? `/${step.iterationLength}` : ''}
                          </span>
                        )}
                        {step.loopId && typeof step.loopIndex === 'number' && (
                          <span className="wfc-branch-chip is-loop">
                            {t('run.loopItem')} {step.loopIndex + 1}
                            {typeof step.loopLength === 'number' ? `/${step.loopLength}` : ''}
                          </span>
                        )}
                        {step.nodeType === 'parameter-extractor' && step.fields?.__is_success === '0' && (
                          <span
                            className="wfc-branch-chip is-fallback-fail"
                            title={step.fields.__reason ?? ''}
                          >
                            {t('run.extractFailed')}
                          </span>
                        )}
                        {step.fallback === 'default-value' && (
                          <span className="wfc-branch-chip is-fallback-default">{t('run.fallbackDefault')}</span>
                        )}
                        {step.fallback === 'fail-branch' && (
                          <span className="wfc-branch-chip is-fallback-fail">{t('run.fallbackFailBranch')}</span>
                        )}
                        {(step.retries ?? 0) > 0 && (
                          <span className="wfc-branch-chip is-retry">{t('run.retries')} {step.retries}</span>
                        )}
                        {step.provider && step.model ? `${step.provider}/${step.model} · ` : ''}
                        {step.ms} ms
                      </span>
                    </summary>
                    <div className="wfc-step-body">
                      <div><span>input</span><pre>{step.input || '—'}</pre></div>
                      <div><span>output</span><pre>{step.output || '—'}</pre></div>
                      {step.fields?.citations && (
                        <div><span>{t('run.citations')}</span><pre>{step.fields.citations}</pre></div>
                      )}
                      {step.fields && Object.entries(step.fields).some(([key, value]) => key !== 'citations' && !(key === 'reasoning_content' && value === '')) && (
                        <div>
                          <span>fields</span>
                          <pre>{Object.entries(step.fields).filter(([key, value]) => key !== 'citations' && !(key === 'reasoning_content' && value === '')).map(([key, value]) => `${key}=${value}`).join('\n')}</pre>
                        </div>
                      )}
                    </div>
                  </details>
                ))}
              </div>
              {runResult.variables && Object.keys(runResult.variables).length > 0 && (
                <div className="wfc-usage">
                  {t('run.variables')}: {Object.entries(runResult.variables).map(([key, value]) => `${key}=${value}`).join(' · ')}
                </div>
              )}
              {runResult.usage && (
                <div className="wfc-usage">
                  tokens: {runResult.usage.inputTokens ?? 0} in / {runResult.usage.outputTokens ?? 0} out
                </div>
              )}
            </>
          ) : liveRun ? (
            <>
              <div className="wfc-run-output-label">
                {t('run.live')}
                {liveActiveNode && <span className="wfc-run-live-node"> · {liveActiveNode.title}</span>}
              </div>
              {liveReasoning && (
                <div className="wfc-run-reasoning" aria-live="polite">
                  <div className="wfc-run-reasoning-label">{t('run.reasoning')}</div>
                  <pre>{liveReasoning}</pre>
                </div>
              )}
              <div className="wfc-run-output wfc-run-live" aria-live="polite">
                {liveText
                  ? <>{liveText}<span className="wfc-caret" aria-hidden="true" /></>
                  : <span className="wfc-run-waiting">{t('run.liveWaiting')}</span>}
              </div>
              <div className="wfc-live-nodes">
                {liveRun.nodes.map((node) => {
                  const retry = liveRun.retries?.[node.nodeId]
                  return (
                    <div
                      key={`${node.nodeId}-${node.index}`}
                      className={`wfc-live-node is-${node.status}`}
                      title={node.status === 'running' && retry ? retry.message : undefined}
                    >
                      <span className={`wfc-step-dot wfc-step-${node.nodeType}`} />
                      <span>{node.title}</span>
                      <span className="wfc-live-state">
                        {node.status === 'running'
                          ? retry
                            ? `${t('run.retrying')} ${retry.attempt}/${retry.maxRetries}`
                            : t('run.nodeRunning')
                          : node.status === 'error'
                            ? t('run.nodeError')
                            : node.status === 'waiting'
                              ? t('run.nodeWaiting')
                              : t('run.nodeDone')}
                      </span>
                    </div>
                  )
                })}
              </div>
            </>
          ) : (
            <div className="wfc-run-empty">{error ? '' : status || t('run.hint')}</div>
          )}
        </div>
      </footer>

      {renderModelVariablesModal()}

      {monitorOpen && (
        <div className="wfc-monitor-backdrop" role="presentation" onClick={closeMonitor}>
          <div
            className="wfc-monitor"
            role="dialog"
            aria-modal="true"
            aria-label={t('monitor.title')}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="wfc-monitor-head">
              <div className="wfc-monitor-titles">
                <strong>{t('monitor.title')}</strong>
                <span>{t('monitor.subtitle')} · {t('monitor.retention')}</span>
              </div>
              <span className="wfc-monitor-head-actions">
                <button className="wfc-btn" type="button" onClick={() => { void refreshMonitor() }} disabled={monitorLoading}>
                  {t('monitor.refresh')}
                </button>
                <button className="wfc-btn is-ghost" type="button" onClick={closeMonitor}>
                  {t('monitor.close')}
                </button>
              </span>
            </div>
            <div className="wfc-monitor-scroll">
              {monitorError && (
                <div className="wfc-banner is-error" role="alert">{`${t('monitor.error')}：${monitorError}`}</div>
              )}
              {monitorLoading && !monitor ? (
                <div className="wfc-run-empty">{t('monitor.loading')}</div>
              ) : monitor ? (
                <>
                  <div className="wfc-monitor-cards">
                    <div className="wfc-monitor-card">
                      <span>{t('monitor.totalRuns')}</span>
                      <strong>{monitor.totals.runs}</strong>
                      <small>
                        {t('monitor.success')} {monitor.totals.success} · {t('monitor.failed')} {monitor.totals.error} · {t('monitor.cancelled')} {monitor.totals.cancelled}
                      </small>
                    </div>
                    <div className="wfc-monitor-card">
                      <span>{t('monitor.successRate')}</span>
                      <strong>{formatRate(monitor.totals.successRate)}</strong>
                      <small>{monitor.totals.appsWithRuns} / {monitor.totals.apps} {t('monitor.appsWithRuns')}</small>
                    </div>
                    <div className="wfc-monitor-card">
                      <span>{t('monitor.avgDuration')}</span>
                      <strong>{monitor.totals.avgMs === null ? '—' : formatDuration(monitor.totals.avgMs)}</strong>
                      <small>{t('monitor.totalDuration')} {formatDuration(monitor.totals.totalMs)}</small>
                    </div>
                    <div className="wfc-monitor-card">
                      <span>{t('monitor.totalTokens')}</span>
                      <strong>{formatTokens(monitor.totals.totalTokens)}</strong>
                      <small>
                        {t('monitor.inputTokens')} {formatTokens(monitor.totals.inputTokens)} · {t('monitor.outputTokens')} {formatTokens(monitor.totals.outputTokens)}
                      </small>
                    </div>
                  </div>

                  <div className="wfc-monitor-section-title">{t('monitor.byWorkflow')} ({monitor.apps.length})</div>
                  <div className="wfc-monitor-apps">
                    <div className="wfc-monitor-app-row is-head">
                      <span>{t('monitor.appColumn')}</span>
                      <span>{t('monitor.runs')}</span>
                      <span>{t('monitor.rate')}</span>
                      <span>{t('monitor.avg')}</span>
                      <span>{t('monitor.tokens')}</span>
                      <span>{t('monitor.lastRun')}</span>
                    </div>
                    {monitor.apps.map((app) => (
                      <div key={app.appId} className="wfc-monitor-app-row" title={app.appId}>
                        <span className="wfc-monitor-app-name">{app.appName}</span>
                        <span>{app.runs}</span>
                        <span>{formatRate(app.successRate)}</span>
                        <span>{app.avgMs === null ? '—' : formatDuration(app.avgMs)}</span>
                        <span>{formatTokens(app.totalTokens)}</span>
                        <span>{app.lastRunAt ? formatRunTime(app.lastRunAt) : '—'}</span>
                      </div>
                    ))}
                  </div>

                  <div className="wfc-monitor-section-title">{t('monitor.recentRuns')} ({monitor.recent.length})</div>
                  {monitor.recent.length === 0 ? (
                    <div className="wfc-run-empty">{t('monitor.empty')}</div>
                  ) : (
                    <div className="wfc-monitor-recent">
                      {monitor.recent.map((run) => (
                        <div key={`${run.appId}-${run.id}`} className="wfc-monitor-recent-row">
                          <span className={`wfc-history-status is-${run.status}`}>
                            {run.status === 'success' ? t('monitor.success') : run.cancelled ? t('monitor.cancelled') : t('monitor.failed')}
                          </span>
                          <span className="wfc-monitor-recent-app">{run.appName}</span>
                          <span className="wfc-monitor-recent-time">
                            {formatRunTime(run.startedAt)} · {formatDuration(run.ms)}
                          </span>
                          <span className="wfc-monitor-recent-preview" title={run.preview || undefined}>
                            {run.preview || t('monitor.empty')}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <div className="wfc-run-empty">{t('monitor.empty')}</div>
              )}
            </div>
          </div>
        </div>
      )}

      {kbOpen && (
        <div className="wfc-monitor-backdrop" role="presentation" onClick={closeKb}>
          <div
            className="wfc-kb"
            role="dialog"
            aria-modal="true"
            aria-label={t('kb.title')}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="wfc-monitor-head">
              <div className="wfc-monitor-titles">
                <strong>{t('kb.title')}</strong>
                <span>{t('kb.subtitle')}</span>
              </div>
              <span className="wfc-monitor-head-actions">
                <button
                  className="wfc-btn"
                  type="button"
                  onClick={() => { void loadKbList(kbSelectedId ?? undefined) }}
                  disabled={kbLoading || kbBusy !== null}
                >
                  {t('kb.refresh')}
                </button>
                <button className="wfc-btn is-ghost" type="button" onClick={closeKb}>
                  {t('kb.close')}
                </button>
              </span>
            </div>
            <div className="wfc-kb-body">
              {kbError && <div className="wfc-banner is-error" role="alert">{kbError}</div>}
              <div className="wfc-kb-layout">
                <aside className="wfc-kb-side">
                  <div className="wfc-kb-section-title">{t('kb.title')} ({kbBases.length})</div>
                  <div className="wfc-kb-create">
                    <input
                      value={kbNewName}
                      onChange={(event) => setKbNewName(event.target.value)}
                      placeholder={t('kb.name')}
                      aria-label={t('kb.name')}
                    />
                    <input
                      value={kbNewDesc}
                      onChange={(event) => setKbNewDesc(event.target.value)}
                      placeholder={t('kb.description')}
                      aria-label={t('kb.description')}
                    />
                    <button
                      className="wfc-btn is-primary"
                      type="button"
                      onClick={() => { void handleKbCreate() }}
                      disabled={kbBusy !== null}
                    >
                      {t('kb.create')}
                    </button>
                  </div>
                  <div className="wfc-kb-list">
                    {kbLoading && kbBases.length === 0 ? (
                      <div className="wfc-run-empty">{t('kb.loading')}</div>
                    ) : kbBases.length === 0 ? (
                      <div className="wfc-run-empty">{t('kb.empty')}</div>
                    ) : (
                      kbBases.map((base) => (
                        <button
                          key={base.id}
                          type="button"
                          className={`wfc-kb-item${base.id === kbSelectedId ? ' is-active' : ''}`}
                          onClick={() => selectKb(base.id)}
                          title={base.description || base.name}
                        >
                          <span className="wfc-kb-item-name">{base.name}</span>
                          <span className="wfc-kb-item-meta">
                            {base.documentCount} docs · {base.chunkCount} {t('kb.chunks')}
                          </span>
                        </button>
                      ))
                    )}
                  </div>
                </aside>

                <section className="wfc-kb-main">
                  {kbDetailLoading && !kbDetail ? (
                    <div className="wfc-run-empty">{t('kb.loading')}</div>
                  ) : kbDetail ? (
                    <>
                      <div className="wfc-kb-detail-head">
                        <div className="wfc-kb-detail-titles">
                          <strong>{kbDetail.name}</strong>
                          {kbDetail.description && <span>{kbDetail.description}</span>}
                          <small>{kbDetail.documentCount} docs · {kbDetail.chunkCount} {t('kb.chunks')}</small>
                        </div>
                        <button
                          className="wfc-btn is-danger"
                          type="button"
                          onClick={() => { void handleKbDelete() }}
                          disabled={kbBusy !== null}
                        >
                          {t('kb.kbDelete')}
                        </button>
                      </div>

                      <div className="wfc-kb-section-title">{t('kb.documents')} ({kbDetail.documents.length})</div>
                      <div className="wfc-kb-docs">
                        {kbDetail.documents.length === 0 ? (
                          <div className="wfc-run-empty">{t('kb.noDocs')}</div>
                        ) : (
                          kbDetail.documents.map((doc) => (
                            <div key={doc.id} className="wfc-kb-doc">
                              <div className="wfc-kb-doc-info">
                                <strong>{doc.title}</strong>
                                <small>{doc.chars} chars · {doc.chunks} {t('kb.chunks')}</small>
                              </div>
                              <button
                                className="wfc-btn is-ghost"
                                type="button"
                                onClick={() => { void handleKbDocDelete(doc.id) }}
                                disabled={kbBusy !== null}
                              >
                                {t('kb.docDelete')}
                              </button>
                            </div>
                          ))
                        )}
                      </div>

                      <div className="wfc-kb-section-title">{t('kb.addDoc')}</div>
                      <div className="wfc-kb-form">
                        <div className="wfc-kb-form-tools">
                          <input
                            ref={kbFileInputRef}
                            type="file"
                            accept=".txt,.md,.markdown,.json,.csv,.log"
                            style={{ display: 'none' }}
                            onChange={(event) => { void handleKbFileChange(event) }}
                          />
                          <button
                            className="wfc-btn"
                            type="button"
                            onClick={() => kbFileInputRef.current?.click()}
                            disabled={kbBusy !== null}
                          >
                            {t('kb.pickFile')}
                          </button>
                          <span>{t('kb.pickFileHint')}</span>
                        </div>
                        <input
                          value={kbDocTitle}
                          onChange={(event) => setKbDocTitle(event.target.value)}
                          placeholder={t('kb.docTitlePlaceholder')}
                          aria-label={t('kb.docTitle')}
                        />
                        <textarea
                          value={kbDocText}
                          onChange={(event) => setKbDocText(event.target.value)}
                          placeholder={t('kb.docTextPlaceholder')}
                          aria-label={t('kb.docText')}
                          rows={5}
                        />
                        <button
                          className="wfc-btn is-primary"
                          type="button"
                          onClick={() => { void handleKbDocAdd() }}
                          disabled={kbBusy !== null}
                        >
                          {t('kb.docAdd')}
                        </button>
                      </div>

                      <div className="wfc-kb-section-title">{t('kb.testTitle')}</div>
                      <div className="wfc-kb-query">
                        <input
                          value={kbQuery}
                          onChange={(event) => setKbQuery(event.target.value)}
                          placeholder={t('kb.queryPlaceholder')}
                          aria-label={t('kb.query')}
                        />
                        <label className="wfc-kb-topk">
                          <span>{t('kb.topK')}</span>
                          <input
                            type="number"
                            min={1}
                            max={10}
                            value={kbTopK}
                            onChange={(event) => setKbTopK(Number(event.target.value) || 3)}
                            aria-label={t('kb.topK')}
                          />
                        </label>
                        <button
                          className="wfc-btn is-primary"
                          type="button"
                          onClick={() => { void handleKbQuery() }}
                          disabled={kbBusy !== null}
                        >
                          {kbBusy === 'query' ? t('kb.searching') : t('kb.search')}
                        </button>
                      </div>
                      {kbResult && (
                        <div className="wfc-kb-results" ref={kbResultRef}>
                          <div className="wfc-kb-result-meta">
                            {kbResult.totalChunks} {t('kb.totalChunks')} · Top {kbResult.topK} · {kbResult.tookMs} ms
                          </div>
                          {kbResult.hits.length === 0 ? (
                            <div className="wfc-run-empty">{t('kb.noHits')}</div>
                          ) : (
                            kbResult.hits.map((hit, index) => (
                              <div key={`${hit.documentId}-${hit.chunkIndex}-${index}`} className="wfc-kb-hit">
                                <div className="wfc-kb-hit-head">
                                  <span className="wfc-kb-hit-rank">#{index + 1}</span>
                                  <strong>{hit.title}</strong>
                                  <span className="wfc-kb-hit-meta">
                                    chunk {hit.chunkIndex + 1} · {t('kb.score')} {hit.score.toFixed(3)}
                                  </span>
                                </div>
                                <div className="wfc-kb-hit-text">{hit.text}</div>
                              </div>
                            ))
                          )}
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="wfc-run-empty">{t('kb.selectHint')}</div>
                  )}
                </section>
              </div>
            </div>
          </div>
        </div>
      )}

      {singleOpen && selectedNode && selectedData && (
        <div className="wfc-monitor-backdrop" role="presentation" onClick={closeSingle}>
          <div
            className="wfc-single"
            role="dialog"
            aria-modal="true"
            aria-label={t('single.title')}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="wfc-monitor-head">
              <div className="wfc-monitor-titles">
                <strong>{t('single.title')} · {selectedData.title}</strong>
                <span>{t('single.desc')}</span>
              </div>
              <span className="wfc-monitor-head-actions">
                <button className="wfc-btn is-ghost" type="button" onClick={closeSingle}>
                  {t('single.cancel')}
                </button>
              </span>
            </div>
            <div className="wfc-single-body">
              <label className="wfc-field">
                <span>{t('single.input')}</span>
                <textarea
                  value={singleInput}
                  onChange={(event) => setSingleInput(event.target.value)}
                  rows={5}
                  placeholder="{{input}}"
                />
              </label>
              <p className="wfc-inspector-hint">{t('single.note')}</p>
              <div className="wfc-single-actions">
                <button className="wfc-btn is-primary" type="button" onClick={confirmSingleRun} disabled={busy !== null}>
                  {t('single.run')}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function StudioIcon() {
  return (
    <svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <rect x="2.2" y="7.2" width="5.6" height="5.6" rx="1.6" />
      <rect x="12.2" y="2.6" width="5.6" height="5.6" rx="1.6" />
      <rect x="12.2" y="11.8" width="5.6" height="5.6" rx="1.6" />
      <path d="M7.8 10h1.6c1.1 0 1.6-.5 1.6-1.6V5.4h1.2M9.4 10h1.6c1.1 0 1.6.5 1.6 1.6v2.9h-0.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export const inject = ['slots', 'locale']

/**
 * DSH Client half: registers a full-width main panel and a sidebar entry.
 * Styles are registered as an effect and removed on disposal; the module
 * factory itself stays free of side effects.
 */
export function apply(ctx: any): void {
  const locale = ctx.locale
  ctx.effect(() => locale.register(NS, { zh, en }), 'workflow-canvas: locale dictionaries')
  ctx.effect(() => {
    const style = document.createElement('style')
    style.dataset.plugin = 'dsh-workflow-canvas'
    style.textContent = `${flowCss}\n${studioCss}`
    document.head.appendChild(style)
    return () => { style.remove() }
  }, 'workflow-canvas: styles')

  const t = locale.bind(NS)
  const StudioPanel = () => (
    <ReactFlowProvider>
      <StudioPage locale={locale} />
    </ReactFlowProvider>
  )
  ctx.slots.inject('main', () => ctx.slots.register({
    name: 'main',
    key: PANEL_ID,
    locale: NS,
  }, StudioPanel))
  ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
    name: 'sidebar.panellist',
    id: PANEL_ID,
    order: 20,
    locale: NS,
    label: () => t('panel'),
  }, StudioIcon))
}

export { StudioPage, StudioIcon, StudioNodeView, nodeTypes, PANEL_ID }
