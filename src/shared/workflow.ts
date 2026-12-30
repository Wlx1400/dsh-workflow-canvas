/**
 * Dify-compatible workflow vocabulary for dsh-workflow-canvas.
 *
 * v0.2 adds graph-branching nodes (if-else), templates and variable assignment
 * on top of P0's Start -> LLM -> End. The field names follow Dify's workflow
 * DSL where practical (`app.mode`, `workflow.graph.nodes/edges`, node `data`)
 * so later phases can add more nodes and a DSL adapter without changing the
 * editor's storage model. P0's version 0.1.0 files load unchanged.
 */

import {
  STUDIO_SCHEDULE_FREQUENCIES,
  STUDIO_SCHEDULE_MODES,
  STUDIO_SCHEDULE_WEEKDAYS,
  ScheduleConfigError,
  canonicalScheduleTime,
  defaultScheduleVisualConfig,
  isValidTimezone,
  validateScheduleSpec,
  type StudioScheduleFrequency,
  type StudioScheduleMode,
  type StudioScheduleMonthlyDay,
  type StudioScheduleSpec,
  type StudioScheduleVisualConfig,
  type StudioScheduleWeekday,
} from './schedule'
import {
  IntegrationSchemaError,
  parseIntegrationEventParameters,
  parseIntegrationOutputSchema,
} from './integration'
import {
  WebhookSchemaError,
  normalizeWebhookAsyncMode,
  normalizeWebhookBodyParams,
  normalizeWebhookContentType,
  normalizeWebhookHeaders,
  normalizeWebhookMethod,
  normalizeWebhookQueryParams,
  normalizeWebhookStatusCode,
  type StudioWebhookBodyParam,
  type StudioWebhookContentType,
  type StudioWebhookHeader,
  type StudioWebhookMethod,
  type StudioWebhookQueryParam,
} from './webhook'

export type StudioNodeKind =
  | 'start'
  | 'trigger-schedule'
  | 'trigger-integration'
  | 'trigger-webhook'
  | 'end'
  | 'answer'
  | 'llm'
  | 'template-transform'
  | 'if-else'
  | 'variable-assigner'
  | 'code'
  | 'http'
  | 'agent'
  | 'tool'
  | 'iteration'
  | 'loop'
  | 'loop-end'
  | 'human-input'
  | 'question-classifier'
  | 'parameter-extractor'
  | 'variable-aggregator'
  | 'document-extractor'
  | 'list-operator'
  | 'knowledge-retrieval'

export const STUDIO_NODE_KINDS: readonly StudioNodeKind[] = [
  'start',
  'trigger-schedule',
  'trigger-integration',
  'trigger-webhook',
  'end',
  'answer',
  'llm',
  'template-transform',
  'if-else',
  'variable-assigner',
  'code',
  'http',
  'agent',
  'tool',
  'iteration',
  'loop',
  'loop-end',
  'human-input',
  'question-classifier',
  'parameter-extractor',
  'variable-aggregator',
  'document-extractor',
  'list-operator',
  'knowledge-retrieval',
]

/** Trigger root nodes. They replace a Start node in trigger-driven workflows. */
export const STUDIO_TRIGGER_NODE_KINDS = ['trigger-schedule', 'trigger-integration', 'trigger-webhook'] as const
export type StudioTriggerNodeKind = (typeof STUDIO_TRIGGER_NODE_KINDS)[number]

export function isTriggerNodeKind(kind: StudioNodeKind | string): kind is StudioTriggerNodeKind {
  return (STUDIO_TRIGGER_NODE_KINDS as readonly string[]).includes(kind)
}

export function isRootNodeKind(kind: StudioNodeKind | string): boolean {
  return kind === 'start' || isTriggerNodeKind(kind)
}

export function triggerTypeOfKind(kind: StudioNodeKind | string): 'schedule' | 'webhook' | 'integration' | undefined {
  if (kind === 'trigger-schedule') return 'schedule'
  if (kind === 'trigger-webhook') return 'webhook'
  if (kind === 'trigger-integration') return 'integration'
  return undefined
}

export type ComparisonOperator =
  | 'equals'
  | 'notEquals'
  | 'contains'
  | 'notContains'
  | 'startsWith'
  | 'endsWith'
  | 'isEmpty'
  | 'isNotEmpty'
  | 'gt'
  | 'lt'
  | 'gte'
  | 'lte'

export const COMPARISON_OPERATORS: readonly ComparisonOperator[] = [
  'equals',
  'notEquals',
  'contains',
  'notContains',
  'startsWith',
  'endsWith',
  'isEmpty',
  'isNotEmpty',
  'gt',
  'lt',
  'gte',
  'lte',
]

export interface IfElseCondition {
  left: string
  operator: ComparisonOperator
  right: string
}

export interface VariableAssignment {
  name: string
  value: string
}

/** Roles supported by the LLM node's chat prompt messages (Dify-style). */
export type LlmPromptRole = 'system' | 'user' | 'assistant'

export const LLM_PROMPT_ROLES: readonly LlmPromptRole[] = ['system', 'user', 'assistant']

/** One ordered chat message in the LLM node's prompt. */
export interface LlmPromptMessage {
  role: LlmPromptRole
  text: string
  /** Dify `edition_type`; absent/text = normal template, jinja2 = render jinja2Text. */
  editionType?: 'text' | 'jinja2'
  /** Dify `jinja2_text`: template source used when editionType is jinja2. */
  jinja2Text?: string
}

/** One Dify-style Jinja2 input variable mapping: template name -> Studio template reference. */
export interface LlmJinja2Variable {
  name: string
  value: string
}

/** LLM node context input (Dify `context`): one Studio template reference injected at `{{#context#}}`. */
export interface LlmContextConfig {
  enabled: boolean
  variable?: string
}

/** LLM node vision input (DSH adaptation of Dify `vision`): local image paths sent as DSH image blocks. */
export interface LlmVisionConfig {
  enabled: boolean
  imagePaths?: string[]
  detail?: 'high' | 'low'
}

/** Question classifier branch configuration. `id` is the edge source handle. */
export interface StudioQuestionClassifierClass {
  id: string
  /** Classifier-facing category description; returned as `class_name`. */
  name: string
  /** User-facing branch label; returned as `class_label`. */
  label: string
}

export const STUDIO_QUESTION_CLASSIFIER_MAX_CLASSES = 20

export const STUDIO_PARAMETER_EXTRACTOR_TYPES = [
  'string',
  'number',
  'boolean',
  'array[string]',
  'array[number]',
  'array[object]',
  'array[boolean]',
] as const

export type StudioParameterExtractorType = (typeof STUDIO_PARAMETER_EXTRACTOR_TYPES)[number]

export interface StudioParameterExtractorParameter {
  name: string
  type: StudioParameterExtractorType
  description: string
  required: boolean
  /** Optional enum for string parameters (Dify legacy `select`). */
  options?: string[]
}

export const STUDIO_PARAMETER_EXTRACTOR_MAX_PARAMETERS = 30

export const STUDIO_LIST_ITEM_TYPES = ['string', 'number', 'boolean', 'file'] as const
export type StudioListItemType = (typeof STUDIO_LIST_ITEM_TYPES)[number]

export const STUDIO_LIST_STRING_OPERATORS = [
  'contains', 'not contains', 'start with', 'end with', 'is', 'is not',
  'empty', 'not empty', 'in', 'not in',
] as const
export const STUDIO_LIST_NUMBER_OPERATORS = ['=', '≠', '<', '>', '≥', '≤'] as const
export const STUDIO_LIST_OPERATORS = [
  ...STUDIO_LIST_STRING_OPERATORS,
  ...STUDIO_LIST_NUMBER_OPERATORS,
] as const
export type StudioListOperator = (typeof STUDIO_LIST_OPERATORS)[number]
export const STUDIO_LIST_FILE_KEYS = [
  'name', 'type', 'extension', 'mime_type', 'url', 'related_id', 'transfer_method', 'size',
] as const
export const STUDIO_LIST_FILE_STRING_KEYS = [
  'name', 'extension', 'mime_type', 'url', 'related_id',
] as const
export const STUDIO_LIST_FILE_ENUM_KEYS = ['type', 'transfer_method'] as const

export interface StudioListFilterCondition {
  key: string
  operator: StudioListOperator
  value: string
}

export interface StudioListFilter {
  enabled: boolean
  conditions: StudioListFilterCondition[]
}

export interface StudioListExtract {
  enabled: boolean
  serial: string
}

export interface StudioListOrder {
  enabled: boolean
  key: string
  direction: 'asc' | 'desc'
}

export interface StudioListLimit {
  enabled: boolean
  size: number
}

export const STUDIO_AGGREGATOR_VALUE_TYPES = [
  'any',
  'string',
  'number',
  'integer',
  'secret',
  'boolean',
  'object',
  'file',
  'array',
  'array[string]',
  'array[number]',
  'array[object]',
  'array[boolean]',
  'array[file]',
  'array[any]',
] as const

export type StudioAggregatorValueType = (typeof STUDIO_AGGREGATOR_VALUE_TYPES)[number]

export const STUDIO_AGGREGATOR_MAX_VARIABLES = 50
export const STUDIO_AGGREGATOR_MAX_GROUPS = 20

export interface StudioAggregatorGroup {
  groupId: string
  groupName: string
  outputType: StudioAggregatorValueType
  variables: string[]
}

export interface StudioVariableAggregatorAdvancedSettings {
  groupEnabled: boolean
  groups: StudioAggregatorGroup[]
}

/** Node kinds that expose Dify-style error handling in the editor. */
export const ERROR_HANDLING_NODE_KINDS: readonly StudioNodeKind[] = ['llm', 'http', 'code', 'agent', 'tool']

/**
 * Child node kinds accepted inside an Iteration body. The current body model
 * is a linear sequence, so branching nodes, terminals, start nodes and nested
 * containers are intentionally excluded.
 */
export const STUDIO_ITERATION_BODY_KINDS = [
  'llm',
  'template-transform',
  'variable-assigner',
  'code',
  'http',
  'agent',
  'tool',
  'parameter-extractor',
  'variable-aggregator',
  'document-extractor',
  'list-operator',
  'knowledge-retrieval',
] as const satisfies readonly StudioNodeKind[]

/** Loop bodies additionally accept the internal `loop-end` (break) step. */
export const STUDIO_LOOP_BODY_KINDS = [
  ...STUDIO_ITERATION_BODY_KINDS,
  'loop-end',
] as const satisfies readonly StudioNodeKind[]

export const STUDIO_LOOP_VARIABLE_TYPES = [
  'string',
  'number',
  'boolean',
  'object',
  'array[string]',
  'array[number]',
  'array[object]',
  'array[boolean]',
] as const
export type StudioLoopVariableType = (typeof STUDIO_LOOP_VARIABLE_TYPES)[number]
export type StudioLoopVariableValueType = 'constant' | 'variable'

export interface StudioLoopVariable {
  label: string
  varType: StudioLoopVariableType
  valueType: StudioLoopVariableValueType
  /** Constant: canonical string/typed JSON text. Variable: a single reference template. */
  value: string
}

/** Upper bound for loop_count protection. */
export const STUDIO_LOOP_MAX_COUNT = 100

/**
 * Human Input node form fields. Dify distinguishes paragraph/select text
 * inputs and file/file-list uploads; Studio keeps files as local path text
 * because its runs are local and files are not uploaded to a remote service.
 */
export const STUDIO_HUMAN_INPUT_FIELD_TYPES = ['paragraph', 'select', 'file', 'file-list'] as const
export type StudioHumanInputFieldType = (typeof STUDIO_HUMAN_INPUT_FIELD_TYPES)[number]
export const STUDIO_HUMAN_INPUT_MAX_FIELDS = 20
export const STUDIO_HUMAN_INPUT_MAX_ACTIONS = 10
export const STUDIO_HUMAN_INPUT_MAX_TIMEOUT = 720
export const STUDIO_HUMAN_INPUT_DEFAULT_TIMEOUT = 24
export const STUDIO_HUMAN_INPUT_ACTION_STYLES = ['default', 'primary', 'accent', 'ghost'] as const
export type StudioHumanInputActionStyle = (typeof STUDIO_HUMAN_INPUT_ACTION_STYLES)[number]

export interface StudioHumanInputField {
  /** Output variable name exposed after submission (Dify output_variable_name). */
  name: string
  type: StudioHumanInputFieldType
  /** Paragraph only: constant value or a single template reference. */
  defaultSource?: 'constant' | 'variable'
  defaultValue?: string
  /** Select only: literal option list (Dify option_source.type=constant). */
  options?: string[]
}

export interface StudioHumanInputAction {
  /** Stable action id, also used as the source handle of the matching out edge. */
  id: string
  title: string
  buttonStyle?: StudioHumanInputActionStyle
}

/**
 * Public description of a paused Human Input node. It is returned by runs and
 * by /human-pending and contains no execution checkpoint internals.
 */
export interface StudioHumanInputPrompt {
  pauseId: string
  appId: string
  appName: string
  nodeId: string
  nodeTitle: string
  formContent: string
  inputs: StudioHumanInputField[]
  actions: StudioHumanInputAction[]
  /** Paragraph variable defaults resolved when the node paused. */
  defaults: Record<string, string>
  createdAt: string
  expiresAt: string
  /** Steps completed before this pause (for context/display only). */
  steps: StudioRunStep[]
}

/** Serializable engine state captured immediately before the paused node. */
export interface StudioHumanResumeCheckpoint {
  nodeId: string
  input: string
  outputs: Record<string, Record<string, string>>
  resultOutputs: Record<string, unknown>
  variables: Record<string, string>
  steps: StudioRunStep[]
  /** Visited top-level node ids before the paused node. */
  visited: string[]
  order: number
  usage: {
    inputTokens: number
    outputTokens: number
    totalTokens: number
    hasUsage: boolean
  }
}

/** Runtime context supplied to a trigger root node for one triggered run. */
export interface StudioTriggerContext {
  nodeId: string
  type: 'schedule' | 'webhook' | 'integration'
  source: 'manual' | 'schedule' | 'webhook' | 'integration'
  firedAt: string
  scheduledAt?: string
  payload?: Record<string, string>
}

export const STUDIO_ITERATION_ERROR_MODES = [
  'terminated',
  'continue-on-error',
  'remove-abnormal-output',
] as const
export type StudioIterationErrorMode = (typeof STUDIO_ITERATION_ERROR_MODES)[number]

/** Hard upper bound on one iteration run (input array length). */
export const STUDIO_ITERATION_MAX_ITEMS = 1000
/** Upper bound for parallel mode's maximum concurrency. */
export const STUDIO_ITERATION_MAX_PARALLEL = 100

export type StudioErrorStrategy = 'default-value' | 'fail-branch'

export type StudioDefaultValueType =
  | 'string'
  | 'number'
  | 'boolean'
  | 'object'
  | 'array[string]'
  | 'array[number]'
  | 'array[boolean]'
  | 'array[object]'
  | 'array[file]'

export const STUDIO_DEFAULT_VALUE_TYPES: readonly StudioDefaultValueType[] = [
  'string', 'number', 'boolean', 'object',
  'array[string]', 'array[number]', 'array[boolean]', 'array[object]',
  'array[file]',
]

/**
 * Error fallback output (Dify `default_value` entries). Values are kept as
 * strings internally because Studio workflow variables are text-only; the
 * original Dify type is preserved for DSL round-tripping and typed conversion
 * on export.
 */
export interface StudioDefaultValue {
  key: string
  type: StudioDefaultValueType
  value: string
}

/** Dify's optional exponential retry backoff (fixture/DSL field names). */
export interface StudioExponentialBackoff {
  enabled: boolean
  multiplier: number
  maxIntervalMs: number
}

export interface StudioRetryConfig {
  enabled: boolean
  maxRetries: number
  retryIntervalMs: number
  exponentialBackoff?: StudioExponentialBackoff
}

export const STUDIO_RETRY_DEFAULTS = {
  maxRetries: 3,
  retryIntervalMs: 1000,
  backoffMultiplier: 2,
  backoffMaxIntervalMs: 10_000,
} as const

export interface StudioModelVariableParams {
  temperature?: number
  maxTokens?: number
  reasoningEffort?: string
}

/** Dify LLM environment variable value (`name` is called `model` internally). */
export interface StudioModelVariableValue {
  provider: string
  model: string
  mode: 'chat'
  completionParams?: StudioModelVariableParams
}

export interface StudioEnvironmentVariable {
  id: string
  name: string
  valueType: 'llm'
  value: StudioModelVariableValue
  description?: string
}

export type StudioModelSelector = ['env', string]

export const STUDIO_OUTPUT_VALUE_TYPES = [
  'string',
  'number',
  'integer',
  'boolean',
  'object',
  'file',
  'array[string]',
  'array[number]',
  'array[object]',
  'array[boolean]',
  'array[file]',
] as const

export type StudioOutputValueType = (typeof STUDIO_OUTPUT_VALUE_TYPES)[number]

export interface StudioOutputVariable {
  name: string
  value: string
  type: StudioOutputValueType
}

export interface StudioNodeData {
  kind: StudioNodeKind
  title: string
  /** Start node: default user input when the run request omits one. */
  input?: string
  /** trigger-schedule: visual (Dify-style fields) or raw 5-field cron / @ macro. */
  scheduleMode?: StudioScheduleMode
  /** trigger-schedule: visual-mode frequency. */
  scheduleFrequency?: StudioScheduleFrequency
  /** trigger-schedule: cron-mode expression (5 fields or a supported @ macro). */
  scheduleCronExpression?: string
  /** trigger-schedule: visual-mode configuration. */
  scheduleVisualConfig?: StudioScheduleVisualConfig
  /** trigger-schedule: IANA timezone; defaults to UTC. */
  scheduleTimezone?: string
  /** trigger-schedule: Studio live-scheduler switch (default true on save). */
  scheduleEnabled?: boolean
  /** trigger-integration: Dify event name (e.g. "order.created"). */
  integrationEventName?: string
  /** trigger-integration: optional human-readable event label. */
  integrationEventLabel?: string
  /** trigger-integration: provider metadata preserved for Dify DSL roundtrip. */
  integrationProviderId?: string
  integrationProviderType?: string
  integrationProviderName?: string
  /** trigger-integration: Dify subscription / plugin identifiers (metadata only locally). */
  integrationSubscriptionId?: string
  integrationPluginUniqueIdentifier?: string
  integrationPluginId?: string
  integrationVersion?: string
  integrationEventNodeVersion?: string
  /** trigger-integration: JSON Schema text for the event output fields. */
  integrationOutputSchema?: string
  /** trigger-integration: static event parameters as a JSON object text. */
  integrationEventParameters?: string
  /** trigger-integration: provider event configuration as a JSON object text. */
  integrationEventConfigurations?: string
  /** trigger-webhook: HTTP method; Dify default POST. */
  webhookMethod?: StudioWebhookMethod
  /** trigger-webhook: expected request Content-Type (media type only). */
  webhookContentType?: StudioWebhookContentType
  /** trigger-webhook: required/optional request header names (output names use "_" for "-"). */
  webhookHeaders?: StudioWebhookHeader[]
  /** trigger-webhook: query string parameters with scalar types. */
  webhookParams?: StudioWebhookQueryParam[]
  /** trigger-webhook: request body parameters for the configured content type. */
  webhookBody?: StudioWebhookBodyParam[]
  /** trigger-webhook: true (Dify default) responds before the workflow; false waits locally. */
  webhookAsyncMode?: boolean
  /** trigger-webhook: custom JSON response status (200–399). */
  webhookStatusCode?: number
  /** trigger-webhook: custom response body (JSON object/array text or a plain message). */
  webhookResponseBody?: string
  /** Answer node: reply template; `{{input}}` / `{{#nodes.<id>.text#}}` / `{{#vars.<name>#}}`. Defaults to `'{{input}}'`. */
  answer?: string
  /**
   * Output node (stored as kind `end`): named result variables. When empty the
   * legacy End behavior (pass through the upstream text) is preserved.
   */
  outputs?: StudioOutputVariable[]
  /** LLM node: optional system prompt template. */
  systemPrompt?: string
  /** LLM node: prompt template; `{{input}}` / `{{#nodes.<id>.text#}}` / `{{#vars.<name>#}}`. */
  prompt?: string
  /** LLM node: ordered chat messages (system/user/assistant). When present this wins over the legacy systemPrompt/prompt pair. */
  promptMessages?: LlmPromptMessage[]
  /** LLM node: Dify `prompt_config.jinja2_variables` mappings for Jinja2 prompt messages. */
  jinja2Variables?: LlmJinja2Variable[]
  /** LLM node: Dify `context` input selector; normal messages replace `{{#context#}}` with its text. */
  context?: LlmContextConfig
  /** LLM node: local image inputs sent through DSH's attachment-aware LLM messages. */
  vision?: LlmVisionConfig
  /** Question classifier / parameter extractor: optional extra instructions. */
  instruction?: string
  /** Question classifier: at least one ordered class; each class id is a branch handle. */
  classes?: StudioQuestionClassifierClass[]
  /** Parameter extractor: ordered parameters to extract from the input. */
  parameters?: StudioParameterExtractorParameter[]
  /** Variable aggregator: output type hint (Dify VarType) and ordered candidate references. */
  outputType?: StudioAggregatorValueType
  variables?: string[]
  /** Variable aggregator: optional grouped outputs. */
  advancedSettings?: StudioVariableAggregatorAdvancedSettings
  /** Document extractor: template resolving to one local path or a JSON array of paths. */
  documentSource?: string
  /** List operator: source template resolving to JSON array text and per-operation settings. */
  listSource?: string
  listItemType?: StudioListItemType
  listFilter?: StudioListFilter
  listExtract?: StudioListExtract
  listOrder?: StudioListOrder
  listLimit?: StudioListLimit
  /** LLM node: optional explicit route override; otherwise the DSH default model is used. */
  provider?: string
  model?: string
  /** LLM node: Dify-style model variable mode (`['env', variableName]`). Overrides provider/model and possibly node parameters. */
  modelSelector?: StudioModelSelector
  reasoningEffort?: string
  temperature?: number
  /** LLM node: optional output token cap (DSH GenerateOptions.maxTokens). */
  maxTokens?: number
  /** LLM node: split `<think>…</think>` tags out of the answer into reasoning_content. Native DSH reasoning is always kept separate. */
  separateReasoning?: boolean
  /** LLM node: enforce a JSON Schema on the model answer (prompt fallback + validation). */
  structuredOutputEnabled?: boolean
  /** LLM node: JSON Schema text used when structured output is enabled. */
  structuredOutputSchema?: string
  /** template-transform node: output template. */
  template?: string
  /** if-else node: combine conditions with and/or. */
  logic?: 'and' | 'or'
  /** if-else node: ordered conditions. */
  conditions?: IfElseCondition[]
  /** variable-assigner node: ordered workflow variable writes. */
  assignments?: VariableAssignment[]
  /** code node: python or javascript snippet defining main(inputs). */
  language?: 'python' | 'javascript'
  code?: string
  /** http node: method, URL, headers, body and timeout (ms). */
  method?: HttpMethod
  url?: string
  headers?: VariableAssignment[]
  body?: string
  timeoutMs?: number
  /** agent node: DSH agent preset id (empty = deployment default). */
  presetId?: string
  /** agent node: optional working directory. */
  cwd?: string
  /** agent node: optional soft step cap. */
  maxSteps?: number
  /**
   * tool node: optional tool names appended to the task as guidance. DSH has
   * no per-agent allow-list here, so this is a prompt hint, not an enforced
   * restriction; the selected Agent preset decides which tools are available.
   */
  allowedTools?: string[]
  /** iteration node: template resolving to a JSON array (defaults to `{{input}}`). */
  iteratorSource?: string
  /** iteration node: ordered child ids/body steps. */
  bodyOrder?: string[]
  /** iteration node: child node whose output is collected for each item. */
  outputNodeId?: string
  /** iteration node: field of the output node (defaults to `text`). */
  outputField?: string
  /** iteration node: whether items execute in a bounded concurrency pool. */
  isParallel?: boolean
  /** iteration node: maximum concurrent items in parallel mode (1..100). */
  parallelNums?: number
  /** iteration node: failure handling for a single item. */
  errorHandleMode?: StudioIterationErrorMode
  /** iteration node: flatten per-item array outputs when every output is an array. */
  flattenOutput?: boolean
  /** iteration node: Dify type metadata preserved for DSL round-tripping. */
  iteratorInputType?: string
  /** iteration node: Dify output-array type metadata preserved for DSL round-tripping. */
  iteratorOutputType?: string
  /** loop node: maximum number of rounds (1..100). */
  loopCount?: number
  /** loop node: initialized loop variables; updated by name by body variable-assigners. */
  loopVariables?: StudioLoopVariable[]
  /** loop node: conditions evaluated after each round; any/all per breakLogic. */
  breakConditions?: IfElseCondition[]
  /** loop node: whether breakConditions are combined with AND or OR. */
  breakLogic?: 'and' | 'or'
  /** human-input node: Markdown/plain-text form body; `{{#$output.<name>#}}` marks input positions. */
  formContent?: string
  /** human-input node: ordered form fields; submitted values become node fields and `$output` slots. */
  humanInputs?: StudioHumanInputField[]
  /** human-input node: ordered action buttons; each action id is an outgoing branch handle. */
  humanActions?: StudioHumanInputAction[]
  /** human-input node: pause expiry amount (1..720). */
  humanTimeout?: number
  /** human-input node: pause expiry unit. */
  humanTimeoutUnit?: 'hour' | 'day'
  /** knowledge-retrieval node: local knowledge base id (required at run time). */
  knowledgeBaseId?: string
  /** knowledge-retrieval / question-classifier / parameter-extractor: query template; defaults to `'{{input}}'`. */
  query?: string
  /** knowledge-retrieval node: max hits (1..10); defaults to 3. */
  topK?: number
  /** knowledge-retrieval node: minimum BM25 score (>= 0); defaults to 0. */
  scoreThreshold?: number
  /** Retry policy for eligible nodes (Dify `retry_config`). */
  retryConfig?: StudioRetryConfig
  /** Error fallback strategy; absent means fail the whole run (Dify `error_strategy`). */
  errorStrategy?: StudioErrorStrategy
  /** Fallback outputs used when errorStrategy is `default-value` (Dify `default_value`). */
  defaultValues?: StudioDefaultValue[]
}

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | 'HEAD'

export const HTTP_METHODS: readonly HttpMethod[] = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD']

export interface StudioNode {
  id: string
  type: StudioNodeKind
  position: { x: number; y: number }
  data: StudioNodeData
  /** Iteration container that owns this node as a body step. */
  containerId?: string
}

export interface StudioEdge {
  id: string
  source: string
  target: string
  /** `out` for ordinary nodes; `true` / `false` for if-else; a class id for question-classifier. */
  sourceHandle?: string | null
  targetHandle?: string | null
}

export interface StudioGraph {
  nodes: StudioNode[]
  edges: StudioEdge[]
}

export interface StudioWorkflow {
  version: '0.2.0'
  kind: 'app'
  app: {
    mode: 'workflow'
    name: string
  }
  workflow: {
    graph: StudioGraph
    /** App-level LLM environment variables (Dify `workflow.environment_variables`). */
    environmentVariables?: StudioEnvironmentVariable[]
  }
}

export interface StudioRunStep {
  nodeId: string
  nodeType: StudioNodeKind
  title: string
  input: string
  output: string
  ms: number
  /** if-else only: which branch was taken. */
  branch?: 'true' | 'false'
  /** question-classifier only: label of the selected class branch. */
  route?: string
  /** Extra output fields produced by the node (e.g. HTTP status, code result keys). */
  fields?: Record<string, string>
  provider?: string
  model?: string
  /** Number of automatic retries performed before this step finished or fell back. */
  retries?: number
  /** Set when the step finished through error handling rather than a successful attempt. */
  fallback?: StudioErrorStrategy
  /** Iteration node that produced this child step. */
  iterationId?: string
  /** 0-based item index for an iteration child step. */
  iterationIndex?: number
  /** Number of input items in the iteration run. */
  iterationLength?: number
  /** Loop node that produced this child step. */
  loopId?: string
  /** 0-based round index for a loop child step. */
  loopIndex?: number
  /** Configured loopCount for this loop run. */
  loopLength?: number
}

export interface StudioRunResult {
  output: string
  steps: StudioRunStep[]
  /** Named output variables collected from executed Output nodes. */
  outputs?: Record<string, unknown>
  variables?: Record<string, string>
  usage?: {
    inputTokens?: number
    outputTokens?: number
    totalTokens?: number
  }
  /** Only present for preview/debug runs ("run to this node"): the node id where the run stopped early. */
  stoppedAt?: string
  /** Present when execution paused at a Human Input node; resume with /human-resume. */
  paused?: StudioHumanInputPrompt
}

export const STUDIO_WORKFLOW_VERSION = '0.2.0'

/**
 * Effective LLM prompt messages for editing, execution and DSL export.
 * New workflows store `promptMessages`; legacy workflows keep a single
 * optional system prompt plus one user prompt and are folded into the same
 * ordered message list here.
 */
export function effectiveLlmPromptMessages(
  data: Pick<StudioNodeData, 'promptMessages' | 'systemPrompt' | 'prompt'>,
): LlmPromptMessage[] {
  if (Array.isArray(data.promptMessages) && data.promptMessages.length > 0) {
    return data.promptMessages.map((message) => ({
      role: message.role,
      text: message.text,
      ...(message.editionType ? { editionType: message.editionType } : {}),
      ...(message.jinja2Text !== undefined ? { jinja2Text: message.jinja2Text } : {}),
    }))
  }
  const messages: LlmPromptMessage[] = []
  if (typeof data.systemPrompt === 'string' && data.systemPrompt.trim() !== '') {
    messages.push({ role: 'system', text: data.systemPrompt })
  }
  const prompt = typeof data.prompt === 'string' && data.prompt.trim() !== '' ? data.prompt : '{{input}}'
  messages.push({ role: 'user', text: prompt })
  return messages
}

/**
 * Best-effort top-level property names from a JSON Schema text. Used for the
 * LLM variable helper; invalid schemas simply yield no names.
 */
export function structuredOutputPropertyNames(schemaText: unknown): string[] {
  if (typeof schemaText !== 'string' || schemaText.trim() === '') return []
  try {
    const parsed: unknown = JSON.parse(schemaText)
    if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) return []
    const properties = (parsed as Record<string, unknown>).properties
    if (properties === null || typeof properties !== 'object' || Array.isArray(properties)) return []
    return Object.keys(properties as Record<string, unknown>).slice(0, 50)
  } catch {
    return []
  }
}

const NODE_TITLE_FALLBACK: Record<StudioNodeKind, string> = {
  start: '开始',
  'trigger-schedule': '定时触发器',
  'trigger-integration': '集成触发器',
  'trigger-webhook': 'Webhook 触发器',
  end: '结束',
  answer: '回答',
  llm: 'LLM',
  'template-transform': '模板',
  'if-else': '条件分支',
  'variable-assigner': '变量赋值',
  code: '代码',
  http: 'HTTP',
  agent: 'Agent',
  tool: '工具',
  iteration: '迭代',
  loop: '循环',
  'loop-end': '跳出循环',
  'human-input': '人工介入',
  'question-classifier': '问题分类器',
  'parameter-extractor': '参数提取器',
  'variable-aggregator': '变量聚合器',
  'document-extractor': '文档提取器',
  'list-operator': '列表操作符',
  'knowledge-retrieval': '知识检索',
}

/** A small, editable workflow used on first load (unchanged from P0). */
export function defaultWorkflow(): StudioWorkflow {
  return {
    version: STUDIO_WORKFLOW_VERSION,
    kind: 'app',
    app: { mode: 'workflow', name: '新工作流' },
    workflow: {
      graph: {
        nodes: [
          {
            id: 'start_1',
            type: 'start',
            position: { x: 70, y: 190 },
            data: {
              kind: 'start',
              title: '开始',
              input: '用一句话说明 Dify 与 DSH 的关系。',
            },
          },
          {
            id: 'llm_1',
            type: 'llm',
            position: { x: 390, y: 170 },
            data: {
              kind: 'llm',
              title: 'LLM',
              systemPrompt: '你是一名严谨、简洁的技术助手。',
              prompt: '请回答：{{input}}',
            },
          },
          {
            id: 'end_1',
            type: 'end',
            position: { x: 720, y: 190 },
      data: { kind: 'end', title: '输出' },
          },
        ],
        edges: [
          { id: 'edge-start-llm', source: 'start_1', target: 'llm_1', sourceHandle: 'out', targetHandle: 'in' },
          { id: 'edge-llm-end', source: 'llm_1', target: 'end_1', sourceHandle: 'out', targetHandle: 'in' },
        ],
      },
    },
  }
}

export class StudioValidationError extends Error {
  readonly code: string
  constructor(message: string, code = 'INVALID_WORKFLOW') {
    super(message)
    this.name = 'StudioValidationError'
    this.code = code
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function boundedString(value: unknown, max: number): string | undefined {
  if (typeof value !== 'string') return undefined
  return value.length > max ? value.slice(0, max) : value
}

function finiteNumber(value: unknown): number | undefined {
  return typeof value === 'number' && Number.isFinite(value) ? value : undefined
}

function clampNumber(value: unknown, min: number, max: number, fallback: number): number {
  const parsed = finiteNumber(value)
  if (parsed === undefined) return fallback
  return Math.min(max, Math.max(min, parsed))
}

function defaultText(value: unknown): string {
  if (value === null || value === undefined) return ''
  if (typeof value === 'string') return value.slice(0, 20_000)
  if (typeof value === 'number' || typeof value === 'boolean') return String(value)
  try {
    return JSON.stringify(value).slice(0, 20_000)
  } catch {
    return ''
  }
}

/** Normalize retry settings from Studio camelCase or Dify/Graphon snake_case. */
export function normalizeRetryConfig(raw: unknown): StudioRetryConfig | undefined {
  if (!isRecord(raw)) return undefined
  const enabled = typeof raw.retry_enabled === 'boolean' ? raw.retry_enabled : raw.enabled === true
  const maxRetries = Math.floor(clampNumber(raw.maxRetries ?? raw.max_retries, 1, 10, STUDIO_RETRY_DEFAULTS.maxRetries))
  const retryIntervalMs = Math.round(clampNumber(
    raw.retryIntervalMs ?? raw.retry_interval ?? raw.retryInterval,
    100,
    5000,
    STUDIO_RETRY_DEFAULTS.retryIntervalMs,
  ))
  const rawBackoff = isRecord(raw.exponentialBackoff)
    ? raw.exponentialBackoff
    : isRecord(raw.exponential_backoff)
      ? raw.exponential_backoff
      : undefined
  let exponentialBackoff: StudioExponentialBackoff | undefined
  if (rawBackoff) {
    exponentialBackoff = {
      enabled: rawBackoff.enabled === true,
      multiplier: clampNumber(rawBackoff.multiplier, 1, 10, STUDIO_RETRY_DEFAULTS.backoffMultiplier),
      maxIntervalMs: Math.round(clampNumber(
        rawBackoff.maxIntervalMs ?? rawBackoff.max_interval,
        100,
        600_000,
        STUDIO_RETRY_DEFAULTS.backoffMaxIntervalMs,
      )),
    }
  }
  return {
    enabled,
    maxRetries,
    retryIntervalMs,
    ...(exponentialBackoff ? { exponentialBackoff } : {}),
  }
}

/** Normalize default fallback outputs; values are stringified for Studio variables. */
export function normalizeDefaultValues(raw: unknown): StudioDefaultValue[] {
  if (!Array.isArray(raw)) return []
  const out: StudioDefaultValue[] = []
  const keys = new Set<string>()
  for (const item of raw.slice(0, 32)) {
    if (!isRecord(item)) continue
    const key = (boundedString(item.key, 80) ?? '').trim()
    if (key === '' || keys.has(key)) continue
    keys.add(key)
    const type = typeof item.type === 'string' && (STUDIO_DEFAULT_VALUE_TYPES as readonly string[]).includes(item.type)
      ? item.type as StudioDefaultValueType
      : 'string'
    out.push({ key, type, value: defaultText(item.value) })
  }
  return out
}

export function normalizeErrorStrategy(raw: unknown): StudioErrorStrategy | undefined {
  return raw === 'default-value' || raw === 'fail-branch' ? raw : undefined
}

/**
 * Dify's default-value form is auto-populated from a node's output fields.
 * Studio has no declared Code outputs, so Code gets an empty list and the UI
 * lets users add keys manually; other eligible kinds start with their primary
 * outputs (HTTP maps Dify body/status_code to Studio text/status).
 */
export function defaultErrorOutputs(kind: StudioNodeKind): StudioDefaultValue[] {
  if (kind === 'llm' || kind === 'agent' || kind === 'tool') {
    return [{ key: 'text', type: 'string', value: '' }]
  }
  if (kind === 'http') {
    return [
      { key: 'text', type: 'string', value: '' },
      { key: 'status', type: 'number', value: '0' },
      { key: 'headers', type: 'object', value: '{}' },
    ]
  }
  return []
}

function safePosition(value: unknown): { x: number; y: number } {
  if (!isRecord(value)) return { x: 0, y: 0 }
  return { x: finiteNumber(value.x) ?? 0, y: finiteNumber(value.y) ?? 0 }
}

const VARIABLE_NAME = /^[A-Za-z_][A-Za-z0-9_]*$/

export function normalizeModelVariableParams(raw: unknown): StudioModelVariableParams | undefined {
  if (!isRecord(raw)) return undefined
  const params: StudioModelVariableParams = {}
  const temperature = finiteNumber(raw.temperature)
  if (temperature !== undefined && temperature >= 0 && temperature <= 2) params.temperature = temperature
  const maxTokens = finiteNumber(raw.maxTokens ?? raw.max_tokens)
  if (maxTokens !== undefined && maxTokens >= 1 && maxTokens <= 1_000_000) params.maxTokens = Math.floor(maxTokens)
  const effortRaw = raw.reasoningEffort ?? raw.reasoning_effort
  if (typeof effortRaw === 'string' && effortRaw.trim() !== '') params.reasoningEffort = effortRaw.trim().slice(0, 100)
  return Object.keys(params).length > 0 ? params : undefined
}

/**
 * Normalize app-level LLM environment variables. Only Dify's `llm` value type
 * is supported in this block; string/number/secret environment variables are
 * rejected by the workflow normalizer (DSL import skips them with a warning).
 */
export function normalizeEnvironmentVariables(raw: unknown): StudioEnvironmentVariable[] {
  if (!Array.isArray(raw)) return []
  const out: StudioEnvironmentVariable[] = []
  const names = new Set<string>()
  const ids = new Set<string>()
  for (const item of raw.slice(0, 50)) {
    if (!isRecord(item)) throw new StudioValidationError('环境变量必须是对象')
    const valueType = item.valueType ?? item.value_type
    if (valueType !== 'llm') throw new StudioValidationError('目前仅支持 LLM 类型的流程环境变量')
    const name = (boundedString(item.name, 80) ?? '').trim()
    if (!VARIABLE_NAME.test(name)) {
      throw new StudioValidationError(`环境变量名不合法：${name || '（空）'}（需以字母/下划线开头，仅含字母、数字、下划线）`)
    }
    if (names.has(name)) throw new StudioValidationError(`环境变量名重复：${name}`)
    names.add(name)
    const value = isRecord(item.value) ? item.value : undefined
    if (!value) throw new StudioValidationError(`环境变量「${name}」缺少 value 对象`)
    const provider = (boundedString(value.provider, 200) ?? '').trim()
    const model = (boundedString(value.model ?? value.name, 200) ?? '').trim()
    if (provider === '' || model === '') {
      throw new StudioValidationError(`环境变量「${name}」缺少 provider/model`)
    }
    const mode = value.mode ?? 'chat'
    if (mode !== 'chat') throw new StudioValidationError(`环境变量「${name}」仅支持 chat 模式（当前 ${String(mode)}）`)
    const completionParams = normalizeModelVariableParams(value.completionParams ?? value.completion_params)
    let id = (boundedString(item.id, 160) ?? '').trim()
    if (id === '') id = `env-${name}`
    let uniqueId = id
    let suffix = 2
    while (ids.has(uniqueId)) {
      uniqueId = `${id}-${suffix}`
      suffix += 1
    }
    ids.add(uniqueId)
    const description = boundedString(item.description, 500)
    out.push({
      id: uniqueId,
      name,
      valueType: 'llm',
      value: {
        provider,
        model,
        mode: 'chat',
        ...(completionParams ? { completionParams } : {}),
      },
      ...(description !== undefined && description !== '' ? { description } : {}),
    })
  }
  return out
}

/** Normalize Dify-style Jinja2 input variable mappings. */
export function normalizeJinja2Variables(raw: unknown): LlmJinja2Variable[] {
  if (!Array.isArray(raw)) return []
  const out: LlmJinja2Variable[] = []
  const names = new Set<string>()
  for (const item of raw.slice(0, 32)) {
    if (!isRecord(item)) continue
    const name = (boundedString(item.name, 80) ?? '').trim()
    if (!VARIABLE_NAME.test(name)) {
      throw new StudioValidationError(`Jinja2 变量名不合法：${name || '（空）'}（需以字母/下划线开头，仅含字母、数字、下划线）`)
    }
    if (names.has(name)) throw new StudioValidationError(`Jinja2 变量名重复：${name}`)
    names.add(name)
    out.push({ name, value: boundedString(item.value, 4000) ?? '' })
  }
  return out
}

function normalizeConditions(value: unknown): IfElseCondition[] {
  if (!Array.isArray(value)) return []
  const out: IfElseCondition[] = []
  for (const raw of value.slice(0, 20)) {
    if (!isRecord(raw)) continue
    const operatorRaw = raw.operator
    const operator = typeof operatorRaw === 'string' && (COMPARISON_OPERATORS as readonly string[]).includes(operatorRaw)
      ? (operatorRaw as ComparisonOperator)
      : 'equals'
    out.push({
      left: boundedString(raw.left, 4000) ?? '',
      operator,
      right: boundedString(raw.right, 4000) ?? '',
    })
  }
  return out
}

function normalizeAssignments(value: unknown): VariableAssignment[] {
  if (!Array.isArray(value)) return []
  const out: VariableAssignment[] = []
  const names = new Set<string>()
  for (const raw of value.slice(0, 20)) {
    if (!isRecord(raw)) continue
    const name = (boundedString(raw.name, 80) ?? '').trim()
    if (!VARIABLE_NAME.test(name)) {
      throw new StudioValidationError(`变量名不合法：${name || '（空）'}（需以字母/下划线开头，仅含字母、数字、下划线）`)
    }
    if (names.has(name)) throw new StudioValidationError(`变量名重复：${name}`)
    names.add(name)
    out.push({ name, value: boundedString(raw.value, 20_000) ?? '' })
  }
  return out
}

/** Normalize named Output variables (stored on `end` nodes for compatibility). */
export function normalizeOutputVariables(value: unknown): StudioOutputVariable[] {
  if (!Array.isArray(value)) return []
  const out: StudioOutputVariable[] = []
  const names = new Set<string>()
  for (const raw of value.slice(0, 32)) {
    if (!isRecord(raw)) continue
    const name = (boundedString(raw.name, 80) ?? '').trim()
    if (!VARIABLE_NAME.test(name)) {
      throw new StudioValidationError(`输出变量名不合法：${name || '（空）'}（需以字母/下划线开头，仅含字母、数字、下划线）`)
    }
    if (names.has(name)) throw new StudioValidationError(`输出变量名重复：${name}`)
    names.add(name)
    const rawValue = boundedString(raw.value, 32_000)?.trim() ?? ''
    if (rawValue === '') throw new StudioValidationError(`输出变量「${name}」缺少数据来源`)
    const typeRaw = boundedString(raw.type, 40) ?? 'string'
    const type = (STUDIO_OUTPUT_VALUE_TYPES as readonly string[]).includes(typeRaw)
      ? typeRaw as StudioOutputValueType
      : 'string'
    out.push({ name, value: rawValue, type })
  }
  return out
}

const CLASSIFIER_CLASS_ID = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/

/** Normalize question classifier classes; ids are stable branch handles. */
export function normalizeClassifierClasses(value: unknown): StudioQuestionClassifierClass[] {
  if (!Array.isArray(value)) throw new StudioValidationError('问题分类器至少需要一个分类')
  if (value.length === 0) throw new StudioValidationError('问题分类器至少需要一个分类')
  if (value.length > STUDIO_QUESTION_CLASSIFIER_MAX_CLASSES) {
    throw new StudioValidationError(`问题分类器分类过多（上限 ${STUDIO_QUESTION_CLASSIFIER_MAX_CLASSES}）`)
  }
  const out: StudioQuestionClassifierClass[] = []
  const ids = new Set<string>()
  for (const [index, raw] of value.entries()) {
    if (!isRecord(raw)) throw new StudioValidationError(`问题分类器第 ${index + 1} 个分类必须是对象`)
    const id = (boundedString(raw.id, 64) ?? '').trim()
    if (!CLASSIFIER_CLASS_ID.test(id)) {
      throw new StudioValidationError(`问题分类器分类 id 不合法：${id || '（空）'}（需为字母/数字/下划线/连字符，长度 1–64）`)
    }
    if (ids.has(id)) throw new StudioValidationError(`问题分类器分类 id 重复：${id}`)
    ids.add(id)
    const name = (boundedString(raw.name, 4000) ?? '').trim()
    if (name === '') throw new StudioValidationError(`问题分类器分类「${id}」缺少描述`)
    const label = (boundedString(raw.label, 200) ?? '').trim() || `CLASS ${index + 1}`
    out.push({ id, name, label })
  }
  return out
}

const EXTRACTOR_LEGACY_TYPE_MAP: Readonly<Record<string, StudioParameterExtractorType>> = {
  bool: 'boolean',
  select: 'string',
}

/** Normalize parameter extractor parameters; legacy bool/select types are canonicalized. */
export function normalizeExtractorParameters(value: unknown): StudioParameterExtractorParameter[] {
  if (!Array.isArray(value) || value.length === 0) {
    throw new StudioValidationError('参数提取器至少需要一个提取参数')
  }
  if (value.length > STUDIO_PARAMETER_EXTRACTOR_MAX_PARAMETERS) {
    throw new StudioValidationError(`参数提取器参数过多（上限 ${STUDIO_PARAMETER_EXTRACTOR_MAX_PARAMETERS}）`)
  }
  const out: StudioParameterExtractorParameter[] = []
  const names = new Set<string>()
  for (const [index, raw] of value.entries()) {
    if (!isRecord(raw)) throw new StudioValidationError(`参数提取器第 ${index + 1} 个参数必须是对象`)
    const name = (boundedString(raw.name, 80) ?? '').trim()
    if (name.length > 30 || !VARIABLE_NAME.test(name)) {
      throw new StudioValidationError(`提取参数名不合法：${name || '（空）'}（需以字母/下划线开头，仅含字母、数字、下划线，最长 30 字符）`)
    }
    if (name.startsWith('__')) {
      throw new StudioValidationError(`提取参数名「${name}」为保留名称（不能以 __ 开头）`)
    }
    if (names.has(name)) throw new StudioValidationError(`提取参数名重复：${name}`)
    names.add(name)
    const typeRaw = (boundedString(raw.type, 40) ?? 'string').trim()
    const canonical = (STUDIO_PARAMETER_EXTRACTOR_TYPES as readonly string[]).includes(typeRaw)
      ? typeRaw as StudioParameterExtractorType
      : EXTRACTOR_LEGACY_TYPE_MAP[typeRaw]
    if (!canonical) throw new StudioValidationError(`提取参数「${name}」类型不支持：${typeRaw || '（空）'}`)
    const description = (boundedString(raw.description, 4000) ?? '').trim()
    if (description === '') throw new StudioValidationError(`提取参数「${name}」缺少描述`)
    const options: string[] = []
    if (canonical === 'string' && Array.isArray(raw.options)) {
      for (const rawOption of raw.options.slice(0, 50)) {
        const option = (boundedString(rawOption, 500) ?? '').trim()
        if (option !== '' && !options.includes(option)) options.push(option)
      }
    }
    out.push({
      name,
      type: canonical,
      description,
      required: raw.required === true,
      ...(options.length > 0 ? { options } : {}),
    })
  }
  return out
}

const AGGREGATOR_REF = /^\{\{\s*(?:input|#[^{}]+#)\s*\}\}$/

function normalizeAggregatorType(value: unknown): StudioAggregatorValueType {
  const raw = typeof value === 'string' ? value.trim() : ''
  return (STUDIO_AGGREGATOR_VALUE_TYPES as readonly string[]).includes(raw)
    ? raw as StudioAggregatorValueType
    : 'any'
}

function normalizeAggregatorVariables(
  value: unknown,
  label: string,
  allowEmpty: boolean,
): string[] {
  if (value === undefined || value === null) {
    if (allowEmpty) return []
    throw new StudioValidationError(`${label}至少需要一个变量`)
  }
  if (!Array.isArray(value)) throw new StudioValidationError(`${label}的变量必须是数组`)
  if (value.length > STUDIO_AGGREGATOR_MAX_VARIABLES) {
    throw new StudioValidationError(`${label}变量过多（上限 ${STUDIO_AGGREGATOR_MAX_VARIABLES}）`)
  }
  const out: string[] = []
  for (const raw of value) {
    const ref = (boundedString(raw, 32_000) ?? '').trim()
    if (ref === '') throw new StudioValidationError(`${label}存在空变量`)
    if (!AGGREGATOR_REF.test(ref)) {
      throw new StudioValidationError(`${label}的变量必须是单个引用：${ref}（例如 {{input}} 或 {{#nodes.<id>.<field>#}}）`)
    }
    out.push(ref)
  }
  if (!allowEmpty && out.length === 0) throw new StudioValidationError(`${label}至少需要一个变量`)
  return out
}

function normalizeAggregatorGroups(
  value: unknown,
  groupEnabled: boolean,
): StudioAggregatorGroup[] {
  if (value === undefined || value === null) {
    if (groupEnabled) throw new StudioValidationError('变量聚合器启用了聚合分组，但至少需要一个分组')
    return []
  }
  if (!Array.isArray(value)) throw new StudioValidationError('变量聚合器的聚合分组必须是数组')
  if (groupEnabled && value.length === 0) {
    throw new StudioValidationError('变量聚合器启用了聚合分组，但至少需要一个分组')
  }
  if (value.length > STUDIO_AGGREGATOR_MAX_GROUPS) {
    throw new StudioValidationError(`变量聚合器分组过多（上限 ${STUDIO_AGGREGATOR_MAX_GROUPS}）`)
  }
  const out: StudioAggregatorGroup[] = []
  const names = new Set<string>()
  const ids = new Set<string>()
  for (const [index, raw] of value.entries()) {
    if (!isRecord(raw)) throw new StudioValidationError(`变量聚合器第 ${index + 1} 个分组必须是对象`)
    const name = (boundedString(raw.groupName ?? raw.group_name, 200) ?? '').trim()
    if (name.length > 30 || !VARIABLE_NAME.test(name)) {
      throw new StudioValidationError(`变量聚合器分组名不合法：${name || '（空）'}（需以字母/下划线开头，仅含字母、数字、下划线，最长 30 字符）`)
    }
    if (names.has(name)) throw new StudioValidationError(`变量聚合器分组名重复：${name}`)
    names.add(name)
    let groupId = (boundedString(raw.groupId ?? raw.group_id, 100) ?? '').trim()
    if (groupId === '' || ids.has(groupId)) {
      let suffix = index + 1
      while (ids.has(`group_${suffix}`)) suffix += 1
      groupId = `group_${suffix}`
    }
    ids.add(groupId)
    const variables = normalizeAggregatorVariables(raw.variables, `变量聚合器分组「${name}」`, false)
    out.push({
      groupId,
      groupName: name,
      outputType: normalizeAggregatorType(raw.outputType ?? raw.output_type),
      variables,
    })
  }
  return out
}

function normalizeListConditionValue(value: unknown): string {
  if (typeof value === 'string') return value.slice(0, 4000)
  if (typeof value === 'number' || typeof value === 'boolean') return String(value).slice(0, 4000)
  if (Array.isArray(value)) {
    return JSON.stringify(value.slice(0, 100).map((item) => (
      typeof item === 'string' ? item : String(item)
    ))).slice(0, 4000)
  }
  return ''
}

function normalizeListFilter(value: unknown): StudioListFilter {
  if (!isRecord(value)) return { enabled: false, conditions: [] }
  const conditions: StudioListFilterCondition[] = []
  if (Array.isArray(value.conditions)) {
    if (value.conditions.length > 20) {
      throw new StudioValidationError('列表操作符过滤条件过多（上限 20）')
    }
    for (const raw of value.conditions) {
      if (!isRecord(raw)) throw new StudioValidationError('列表操作符过滤条件必须是对象')
      const operatorRaw = (boundedString(raw.operator ?? raw.comparison_operator, 40) ?? 'contains').trim()
      if (!(STUDIO_LIST_OPERATORS as readonly string[]).includes(operatorRaw)) {
        throw new StudioValidationError(`列表操作符不支持的比较运算符：${operatorRaw || '（空）'}`)
      }
      conditions.push({
        key: (boundedString(raw.key, 100) ?? '').trim(),
        operator: operatorRaw as StudioListOperator,
        value: normalizeListConditionValue(raw.value),
      })
    }
  }
  return { enabled: value.enabled === true, conditions }
}

const HEADER_NAME = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/

const LOOP_VARIABLE_REF = /^\{\{\s*(?:input|#[^{}]+#)\s*\}\}$/
const LOOP_VAR_TYPE_ALIASES: Readonly<Record<string, StudioLoopVariableType>> = {
  string: 'string',
  number: 'number',
  boolean: 'boolean',
  object: 'object',
  'array[string]': 'array[string]',
  'array[number]': 'array[number]',
  'array[object]': 'array[object]',
  'array[boolean]': 'array[boolean]',
  array_string: 'array[string]',
  array_number: 'array[number]',
  array_object: 'array[object]',
  array_boolean: 'array[boolean]',
}

function canonicalizeLoopConstant(label: string, type: StudioLoopVariableType, raw: unknown): string {
  const text = typeof raw === 'string'
    ? raw
    : raw === undefined || raw === null
      ? ''
      : typeof raw === 'object'
        ? JSON.stringify(raw)
        : String(raw)
  if (type === 'string') return text
  if (type === 'number') {
    const parsed = typeof raw === 'number' ? raw : Number(text.trim())
    if (text.trim() === '' || !Number.isFinite(parsed)) {
      throw new StudioValidationError(`循环变量「${label}」的常量不是合法数字`)
    }
    return String(parsed)
  }
  if (type === 'boolean') {
    if (typeof raw === 'boolean') return raw ? 'true' : 'false'
    const normalized = text.trim().toLowerCase()
    if (normalized === 'true' || normalized === 'false') return normalized
    throw new StudioValidationError(`循环变量「${label}」的常量不是合法布尔值（true/false）`)
  }
  let parsed: unknown
  try {
    parsed = typeof raw === 'object' && raw !== null ? raw : JSON.parse(text)
  } catch {
    throw new StudioValidationError(`循环变量「${label}」的常量不是合法 JSON（${type}）`)
  }
  if (type === 'object') {
    if (!isRecord(parsed)) throw new StudioValidationError(`循环变量「${label}」的常量必须是 JSON 对象`)
    return JSON.stringify(parsed)
  }
  if (!Array.isArray(parsed)) throw new StudioValidationError(`循环变量「${label}」的常量必须是 JSON 数组（${type}）`)
  if (type === 'array[string]' && !parsed.every((item) => typeof item === 'string')) {
    throw new StudioValidationError(`循环变量「${label}」的数组元素必须都是字符串`)
  }
  if (type === 'array[number]' && !parsed.every((item) => typeof item === 'number' && Number.isFinite(item))) {
    throw new StudioValidationError(`循环变量「${label}」的数组元素必须都是数字`)
  }
  if (type === 'array[boolean]' && !parsed.every((item) => typeof item === 'boolean')) {
    throw new StudioValidationError(`循环变量「${label}」的数组元素必须都是布尔值`)
  }
  if (type === 'array[object]' && !parsed.every((item) => isRecord(item))) {
    throw new StudioValidationError(`循环变量「${label}」的数组元素必须都是对象`)
  }
  return JSON.stringify(parsed)
}

function normalizeLoopVariables(raw: unknown): StudioLoopVariable[] {
  if (raw === undefined || raw === null) return []
  if (!Array.isArray(raw)) throw new StudioValidationError('循环变量必须是数组')
  if (raw.length > 20) throw new StudioValidationError('循环变量过多（上限 20）')
  const out: StudioLoopVariable[] = []
  const labels = new Set<string>()
  for (const item of raw) {
    if (!isRecord(item)) throw new StudioValidationError('循环变量必须是对象')
    const label = (boundedString(item.label ?? item.name, 80) ?? '').trim()
    if (!VARIABLE_NAME.test(label)) {
      throw new StudioValidationError(`循环变量名不合法：${label || '（空）'}（需以字母/下划线开头，仅含字母、数字、下划线）`)
    }
    if (labels.has(label)) throw new StudioValidationError(`循环变量名重复：${label}`)
    labels.add(label)
    const typeRaw = boundedString(item.varType ?? item.var_type ?? 'string', 30)?.trim().toLowerCase() ?? 'string'
    const varType = LOOP_VAR_TYPE_ALIASES[typeRaw]
    if (!varType) throw new StudioValidationError(`循环变量「${label}」的类型不受支持：${typeRaw || '（空）'}`)
    const valueTypeRaw = boundedString(item.valueType ?? item.value_type ?? 'constant', 20)?.trim().toLowerCase() ?? 'constant'
    if (valueTypeRaw !== 'constant' && valueTypeRaw !== 'variable') {
      throw new StudioValidationError(`循环变量「${label}」的取值方式必须是 constant 或 variable`)
    }
    let value: string
    if (valueTypeRaw === 'variable') {
      value = (boundedString(item.value, 4000) ?? '').trim()
      if (!LOOP_VARIABLE_REF.test(value)) {
        throw new StudioValidationError(`循环变量「${label}」使用变量模式时，初值必须是单个变量引用（如 {{input}} 或 {{#nodes.<id>.<field>#}}）`)
      }
    } else {
      value = canonicalizeLoopConstant(label, varType, item.value)
    }
    out.push({ label, varType, valueType: valueTypeRaw, value })
  }
  return out
}

function normalizeLoopBreakConditions(raw: unknown): IfElseCondition[] {
  if (raw === undefined || raw === null) return []
  if (!Array.isArray(raw)) throw new StudioValidationError('循环终止条件必须是数组')
  if (raw.length > 20) throw new StudioValidationError('循环终止条件过多（上限 20）')
  const out: IfElseCondition[] = []
  for (const item of raw) {
    if (!isRecord(item)) throw new StudioValidationError('循环终止条件必须是对象')
    const left = (boundedString(item.left, 4000) ?? '').trim()
    if (left === '') throw new StudioValidationError('循环终止条件缺少左值变量引用')
    const operatorRaw = boundedString(item.operator, 40)?.trim() ?? ''
    if (!(COMPARISON_OPERATORS as readonly string[]).includes(operatorRaw)) {
      throw new StudioValidationError(`循环终止条件的不支持运算符：${operatorRaw || '（空）'}`)
    }
    const rightRaw = item.right
    const right = typeof rightRaw === 'string'
      ? rightRaw
      : rightRaw === undefined || rightRaw === null
        ? ''
        : String(rightRaw)
    out.push({ left, operator: operatorRaw as ComparisonOperator, right })
  }
  return out
}

const HUMAN_INPUT_REF = /^\{\{\s*(?:input|#[^{}]+#)\s*\}\}$/
const HUMAN_ACTION_ID = /^[A-Za-z_][A-Za-z0-9_]*$/

function normalizeHumanInputFields(raw: unknown): StudioHumanInputField[] {
  if (raw === undefined || raw === null) return []
  if (!Array.isArray(raw)) throw new StudioValidationError('人工介入的表单字段必须是数组')
  if (raw.length > STUDIO_HUMAN_INPUT_MAX_FIELDS) {
    throw new StudioValidationError(`人工介入的表单字段过多（上限 ${STUDIO_HUMAN_INPUT_MAX_FIELDS}）`)
  }
  const out: StudioHumanInputField[] = []
  const names = new Set<string>()
  for (const [index, item] of raw.entries()) {
    if (!isRecord(item)) throw new StudioValidationError(`人工介入第 ${index + 1} 个表单字段必须是对象`)
    const name = (boundedString(item.name, 60) ?? '').trim()
    if (name.length > 30 || !VARIABLE_NAME.test(name)) {
      throw new StudioValidationError(`人工介入字段名不合法：${name || '（空）'}（需以字母/下划线开头，仅含字母、数字、下划线，最长 30 字符）`)
    }
    if (names.has(name)) throw new StudioValidationError(`人工介入字段名重复：${name}`)
    names.add(name)
    const typeRaw = (boundedString(item.type, 30) ?? '').trim()
    if (!(STUDIO_HUMAN_INPUT_FIELD_TYPES as readonly string[]).includes(typeRaw)) {
      throw new StudioValidationError(`人工介入字段「${name}」的类型不支持：${typeRaw || '（空）'}`)
    }
    const type = typeRaw as StudioHumanInputFieldType
    const field: StudioHumanInputField = { name, type }
    if (type === 'paragraph') {
      const source = item.defaultSource === 'variable' ? 'variable' : 'constant'
      const value = boundedString(item.defaultValue, 20_000) ?? ''
      if (source === 'variable' && !HUMAN_INPUT_REF.test(value.trim())) {
        throw new StudioValidationError(`人工介入字段「${name}」的变量默认值必须是单个引用（如 {{input}} 或 {{#nodes.<id>.<field>#}}）`)
      }
      field.defaultSource = source
      field.defaultValue = source === 'variable' ? value.trim() : value
    }
    if (type === 'select') {
      const options: string[] = []
      if (Array.isArray(item.options)) {
        for (const rawOption of item.options.slice(0, 50)) {
          const option = boundedString(rawOption, 500) ?? ''
          if (option.trim() === '' || options.includes(option)) continue
          options.push(option)
        }
      }
      field.options = options
    }
    out.push(field)
  }
  return out
}

function normalizeHumanInputActions(raw: unknown): StudioHumanInputAction[] {
  if (raw === undefined || raw === null) return []
  if (!Array.isArray(raw)) throw new StudioValidationError('人工介入的动作必须是数组')
  if (raw.length > STUDIO_HUMAN_INPUT_MAX_ACTIONS) {
    throw new StudioValidationError(`人工介入的动作过多（上限 ${STUDIO_HUMAN_INPUT_MAX_ACTIONS}）`)
  }
  const out: StudioHumanInputAction[] = []
  const ids = new Set<string>()
  for (const [index, item] of raw.entries()) {
    if (!isRecord(item)) throw new StudioValidationError(`人工介入第 ${index + 1} 个动作必须是对象`)
    const id = (boundedString(item.id, 40) ?? '').trim()
    if (id.length > 20 || !HUMAN_ACTION_ID.test(id)) {
      throw new StudioValidationError(`人工介入动作 id 不合法：${id || '（空）'}（需以字母/下划线开头，仅含字母、数字、下划线，最长 20 字符）`)
    }
    if (id === '__timeout') {
      throw new StudioValidationError('人工介入动作 id 不能使用保留值 __timeout')
    }
    if (ids.has(id)) throw new StudioValidationError(`人工介入动作 id 重复：${id}`)
    ids.add(id)
    const title = (boundedString(item.title, 100) ?? '').trim()
    if (title === '') throw new StudioValidationError(`人工介入动作「${id}」缺少按钮标题`)
    const styleRaw = boundedString(item.buttonStyle, 20) ?? 'default'
    if (!(STUDIO_HUMAN_INPUT_ACTION_STYLES as readonly string[]).includes(styleRaw)) {
      throw new StudioValidationError(`人工介入动作「${id}」的按钮样式不支持：${styleRaw}`)
    }
    out.push({ id, title, buttonStyle: styleRaw as StudioHumanInputActionStyle })
  }
  return out
}

function normalizeHumanInputTimeout(
  raw: unknown,
  unitRaw: unknown,
): { timeout: number; unit: 'hour' | 'day' } {
  let timeout = STUDIO_HUMAN_INPUT_DEFAULT_TIMEOUT
  if (raw !== undefined) {
    if (
      typeof raw !== 'number'
      || !Number.isFinite(raw)
      || !Number.isInteger(raw)
      || raw < 1
      || raw > STUDIO_HUMAN_INPUT_MAX_TIMEOUT
    ) {
      throw new StudioValidationError(`人工介入超时时间必须为 1–${STUDIO_HUMAN_INPUT_MAX_TIMEOUT} 的整数`)
    }
    timeout = raw
  }
  const unitText = typeof unitRaw === 'string' ? unitRaw.trim() : ''
  if (unitText !== '' && unitText !== 'hour' && unitText !== 'day') {
    throw new StudioValidationError(`人工介入超时单位不支持：${unitText}`)
  }
  return { timeout, unit: unitText === 'day' ? 'day' : 'hour' }
}

function normalizeScheduleWeekdays(raw: unknown): StudioScheduleWeekday[] {
  if (raw === undefined) return ['sun']
  if (!Array.isArray(raw)) throw new StudioValidationError('定时触发器的星期配置必须是数组')
  const out: StudioScheduleWeekday[] = []
  for (const item of raw) {
    if (typeof item !== 'string' || !(STUDIO_SCHEDULE_WEEKDAYS as readonly string[]).includes(item)) {
      throw new StudioValidationError(`定时触发器的星期不合法：${String(item)}`)
    }
    const weekday = item as StudioScheduleWeekday
    if (!out.includes(weekday)) out.push(weekday)
  }
  return out
}

function normalizeScheduleMonthlyDays(raw: unknown): StudioScheduleMonthlyDay[] {
  if (raw === undefined) return [1]
  if (!Array.isArray(raw)) throw new StudioValidationError('定时触发器的每月日期配置必须是数组')
  const out: StudioScheduleMonthlyDay[] = []
  for (const item of raw) {
    if (item === 'last') {
      if (!out.includes('last')) out.push('last')
      continue
    }
    if (
      typeof item !== 'number'
      || !Number.isFinite(item)
      || !Number.isInteger(item)
      || item < 1
      || item > 31
    ) {
      throw new StudioValidationError(`定时触发器的每月日期不合法：${String(item)}（需为 1–31 或 last）`)
    }
    if (!out.includes(item)) out.push(item)
  }
  return out
}

function normalizeScheduleVisualConfig(
  raw: unknown,
  frequency: StudioScheduleFrequency,
): StudioScheduleVisualConfig {
  const source = isRecord(raw) ? raw : {}
  const defaults = defaultScheduleVisualConfig()
  const time = source.time === undefined
    ? defaults.time
    : canonicalScheduleTime(source.time)
  if (time === null) {
    throw new StudioValidationError(`定时触发器的执行时间不合法：${String(source.time)}（需为 12 小时制，如 12:00 AM 或 2:30 PM）`)
  }
  const rawWeekdays = normalizeScheduleWeekdays(source.weekdays)
  const weekdays: StudioScheduleWeekday[] = rawWeekdays.length > 0 ? rawWeekdays : ['sun']
  if (frequency === 'weekly' && rawWeekdays.length === 0) {
    throw new StudioValidationError('每周定时触发器至少需要选择一个星期')
  }
  const onMinuteRaw = source.onMinute
  let onMinute = defaults.onMinute
  if (onMinuteRaw !== undefined) {
    if (
      typeof onMinuteRaw !== 'number'
      || !Number.isFinite(onMinuteRaw)
      || !Number.isInteger(onMinuteRaw)
      || onMinuteRaw < 0
      || onMinuteRaw > 59
    ) {
      throw new StudioValidationError('定时触发器的分钟数必须为 0–59 的整数')
    }
    onMinute = onMinuteRaw
  }
  const rawMonthlyDays = normalizeScheduleMonthlyDays(source.monthlyDays)
  const monthlyDays = rawMonthlyDays.length > 0 ? rawMonthlyDays : [1]
  if (frequency === 'monthly' && rawMonthlyDays.length === 0) {
    throw new StudioValidationError('每月定时触发器至少需要选择一个日期')
  }
  return { time, weekdays, onMinute, monthlyDays }
}

function normalizeTriggerJsonObjectText(raw: unknown, label: string, max = 100_000): string {
  if (raw === undefined || raw === null) return ''
  let parsed: unknown
  if (typeof raw === 'string') {
    if (raw.trim() === '') return ''
    try {
      parsed = JSON.parse(raw)
    } catch (error) {
      throw new StudioValidationError(`${label}不是合法 JSON：${error instanceof Error ? error.message : String(error)}`)
    }
  } else {
    parsed = raw
  }
  if (!isRecord(parsed)) throw new StudioValidationError(`${label}必须是 JSON 对象`)
  const text = JSON.stringify(parsed, null, 2)
  if (text.length > max) throw new StudioValidationError(`${label}过长（上限 ${max} 字符）`)
  return text
}

function normalizeHeaders(value: unknown): VariableAssignment[] {
  if (!Array.isArray(value)) return []
  const out: VariableAssignment[] = []
  for (const raw of value.slice(0, 30)) {
    if (!isRecord(raw)) continue
    const name = (boundedString(raw.name, 120) ?? '').trim()
    if (name === '') continue
    if (!HEADER_NAME.test(name)) {
      throw new StudioValidationError(`HTTP Header 名不合法：${name}`)
    }
    out.push({ name, value: boundedString(raw.value, 4000) ?? '' })
  }
  return out
}

/**
 * Validate and copy an untrusted workflow object into a bounded StudioWorkflow.
 * `version` 0.1.0 (P0) and 0.2.0 are accepted; output is always 0.2.0.
 * Unknown node types are rejected rather than silently dropped.
 */
export function normalizeWorkflow(raw: unknown, appNameFallback = '新工作流'): StudioWorkflow {
  if (!isRecord(raw)) throw new StudioValidationError('工作流必须是一个 JSON 对象')
  if (raw.kind !== undefined && raw.kind !== 'app') throw new StudioValidationError('工作流 kind 必须为 app')
  if (raw.version !== undefined && raw.version !== '0.1.0' && raw.version !== '0.2.0') {
    throw new StudioValidationError(`不支持的工作流版本：${String(raw.version)}`)
  }
  const workflow = isRecord(raw.workflow) ? raw.workflow : undefined
  const graph = workflow && isRecord(workflow.graph) ? workflow.graph : isRecord(raw.graph) ? raw.graph : undefined
  if (!graph) throw new StudioValidationError('工作流缺少 workflow.graph')
  const rawNodes = graph.nodes
  const rawEdges = graph.edges
  if (!Array.isArray(rawNodes) || !Array.isArray(rawEdges)) {
    throw new StudioValidationError('workflow.graph.nodes 和 edges 必须是数组')
  }
  if (rawNodes.length === 0) throw new StudioValidationError('工作流至少需要一个节点')
  if (rawNodes.length > 200) throw new StudioValidationError('工作流节点过多（上限 200）')
  if (rawEdges.length > 400) throw new StudioValidationError('工作流连线过多（上限 400）')

  const nodes: StudioNode[] = []
  const ids = new Set<string>()
  for (const rawNode of rawNodes) {
    if (!isRecord(rawNode)) throw new StudioValidationError('节点必须是对象')
    const id = boundedString(rawNode.id, 160)
    if (!id) throw new StudioValidationError('节点缺少 id')
    if (ids.has(id)) throw new StudioValidationError(`节点 id 重复：${id}`)
    ids.add(id)
    const kind = rawNode.type
    if (typeof kind !== 'string' || !(STUDIO_NODE_KINDS as readonly string[]).includes(kind)) {
      throw new StudioValidationError(`不支持的节点类型：${String(kind)}`)
    }
    const nodeKind = kind as StudioNodeKind
    const data = isRecord(rawNode.data) ? rawNode.data : {}
    const rawContainer = rawNode.containerId
      ?? rawNode.container_id
      ?? rawNode.parentId
      ?? data.containerId
      ?? data.container_id
      ?? data.iteration_id
      ?? data.loop_id
    const containerId = boundedString(rawContainer, 160)?.trim() || undefined
    const title = boundedString(data.title, 200) || NODE_TITLE_FALLBACK[nodeKind]
    const nodeData: StudioNodeData = { kind: nodeKind, title }
    if (nodeKind === 'start') {
      const input = boundedString(data.input, 20_000)
      if (input !== undefined) nodeData.input = input
    }
    if (nodeKind === 'trigger-schedule') {
      const modeRaw = data.scheduleMode === undefined ? 'visual' : data.scheduleMode
      if (typeof modeRaw !== 'string' || !(STUDIO_SCHEDULE_MODES as readonly string[]).includes(modeRaw)) {
        throw new StudioValidationError(`定时触发器的模式不支持：${String(modeRaw)}`)
      }
      const mode = modeRaw as StudioScheduleMode
      const frequencyRaw = data.scheduleFrequency === undefined ? 'daily' : data.scheduleFrequency
      if (
        typeof frequencyRaw !== 'string'
        || !(STUDIO_SCHEDULE_FREQUENCIES as readonly string[]).includes(frequencyRaw)
      ) {
        throw new StudioValidationError(`定时触发器的频率不支持：${String(frequencyRaw)}`)
      }
      const frequency = frequencyRaw as StudioScheduleFrequency
      const timezone = (boundedString(data.scheduleTimezone, 100) ?? 'UTC').trim() || 'UTC'
      if (!isValidTimezone(timezone)) {
        throw new StudioValidationError(`定时触发器的时区不合法：${timezone}`)
      }
      const cronExpression = boundedString(data.scheduleCronExpression, 200)?.trim() ?? ''
      if (mode === 'cron' && cronExpression === '') {
        throw new StudioValidationError('Cron 模式需要填写 cron_expression（5 字段表达式或 @ 宏）')
      }
      const visualConfig = normalizeScheduleVisualConfig(
        data.scheduleVisualConfig ?? data.visual_config,
        frequency,
      )
      const spec: StudioScheduleSpec = { mode, frequency, cronExpression, visualConfig, timezone }
      try {
        validateScheduleSpec(spec)
      } catch (error) {
        if (error instanceof ScheduleConfigError) throw new StudioValidationError(error.message)
        throw error
      }
      nodeData.scheduleMode = mode
      nodeData.scheduleFrequency = frequency
      nodeData.scheduleCronExpression = cronExpression
      nodeData.scheduleVisualConfig = visualConfig
      nodeData.scheduleTimezone = timezone
      nodeData.scheduleEnabled = data.scheduleEnabled !== false
    }
    if (nodeKind === 'trigger-integration') {
      nodeData.integrationEventName = (boundedString(data.integrationEventName, 200) ?? '').trim()
      const eventLabel = boundedString(data.integrationEventLabel, 200)
      if (eventLabel !== undefined) nodeData.integrationEventLabel = eventLabel.trim()
      const providerId = boundedString(data.integrationProviderId, 200)
      if (providerId !== undefined) nodeData.integrationProviderId = providerId.trim()
      const providerType = boundedString(data.integrationProviderType, 100)
      if (providerType !== undefined) nodeData.integrationProviderType = providerType.trim()
      const providerName = boundedString(data.integrationProviderName, 200)
      if (providerName !== undefined) nodeData.integrationProviderName = providerName.trim()
      const subscriptionId = boundedString(data.integrationSubscriptionId, 200)
      if (subscriptionId !== undefined) nodeData.integrationSubscriptionId = subscriptionId.trim()
      const pluginUniqueIdentifier = boundedString(data.integrationPluginUniqueIdentifier, 300)
      if (pluginUniqueIdentifier !== undefined) nodeData.integrationPluginUniqueIdentifier = pluginUniqueIdentifier.trim()
      const pluginId = boundedString(data.integrationPluginId, 200)
      if (pluginId !== undefined) nodeData.integrationPluginId = pluginId.trim()
      const version = boundedString(data.integrationVersion, 100)
      if (version !== undefined) nodeData.integrationVersion = version.trim()
      const eventNodeVersion = boundedString(data.integrationEventNodeVersion, 100)
      if (eventNodeVersion !== undefined) nodeData.integrationEventNodeVersion = eventNodeVersion.trim()

      const rawSchema = data.integrationOutputSchema
      const schemaEmpty = rawSchema === undefined || rawSchema === null
        || (typeof rawSchema === 'string' && rawSchema.trim() === '')
      if (schemaEmpty) {
        nodeData.integrationOutputSchema = ''
      } else {
        try {
          const parsed = parseIntegrationOutputSchema(rawSchema)
          nodeData.integrationOutputSchema = JSON.stringify(parsed.schema, null, 2)
        } catch (error) {
          if (error instanceof IntegrationSchemaError) throw new StudioValidationError(error.message)
          throw error
        }
      }

      const rawParameters = data.integrationEventParameters
      const parametersEmpty = rawParameters === undefined || rawParameters === null
        || (typeof rawParameters === 'string' && rawParameters.trim() === '')
      if (parametersEmpty) {
        nodeData.integrationEventParameters = ''
      } else {
        try {
          const parsed = parseIntegrationEventParameters(rawParameters)
          nodeData.integrationEventParameters = JSON.stringify(parsed, null, 2)
        } catch (error) {
          if (error instanceof IntegrationSchemaError) throw new StudioValidationError(error.message)
          throw error
        }
      }

      nodeData.integrationEventConfigurations = normalizeTriggerJsonObjectText(
        data.integrationEventConfigurations,
        '集成触发器的事件配置',
      )
    }
    if (nodeKind === 'trigger-webhook') {
      try {
        nodeData.webhookMethod = normalizeWebhookMethod(data.webhookMethod ?? 'POST')
        nodeData.webhookContentType = normalizeWebhookContentType(data.webhookContentType ?? 'application/json')
        nodeData.webhookHeaders = normalizeWebhookHeaders(data.webhookHeaders)
        nodeData.webhookParams = normalizeWebhookQueryParams(data.webhookParams)
        nodeData.webhookBody = normalizeWebhookBodyParams(data.webhookBody)
        nodeData.webhookAsyncMode = normalizeWebhookAsyncMode(data.webhookAsyncMode)
        nodeData.webhookStatusCode = normalizeWebhookStatusCode(data.webhookStatusCode)
        nodeData.webhookResponseBody = boundedString(data.webhookResponseBody, 32_000) ?? ''
      } catch (error) {
        if (error instanceof WebhookSchemaError) throw new StudioValidationError(error.message)
        throw error
      }
    }
    if (nodeKind === 'answer') {
      const answer = boundedString(data.answer, 32_000)
      nodeData.answer = answer !== undefined && answer.trim() !== '' ? answer : '{{input}}'
    }
    if (nodeKind === 'end') {
      const outputVariables = normalizeOutputVariables(data.outputs)
      if (outputVariables.length > 0) nodeData.outputs = outputVariables
    }
    if (nodeKind === 'llm' || nodeKind === 'agent' || nodeKind === 'tool') {
      const systemPrompt = boundedString(data.systemPrompt, 20_000)
      const prompt = boundedString(data.prompt, 32_000)
      if (systemPrompt !== undefined) nodeData.systemPrompt = systemPrompt
      if (prompt !== undefined) nodeData.prompt = prompt
      const provider = boundedString(data.provider, 200)
      const model = boundedString(data.model, 200)
      const reasoningEffort = boundedString(data.reasoningEffort, 100)
      if (provider !== undefined) nodeData.provider = provider
      if (model !== undefined) nodeData.model = model
      if (reasoningEffort !== undefined) nodeData.reasoningEffort = reasoningEffort
      if (nodeKind === 'llm') {
        const rawSelector = data.modelSelector ?? data.model_selector
        if (rawSelector !== undefined && rawSelector !== null) {
          if (
            !Array.isArray(rawSelector)
            || rawSelector.length !== 2
            || rawSelector[0] !== 'env'
            || typeof rawSelector[1] !== 'string'
            || !VARIABLE_NAME.test(rawSelector[1].trim())
          ) {
            throw new StudioValidationError('LLM 节点 modelSelector 必须为 ["env", 变量名]')
          }
          nodeData.modelSelector = ['env', rawSelector[1].trim()]
        }
        const rawMessages = data.promptMessages
        if (Array.isArray(rawMessages)) {
          const messages: LlmPromptMessage[] = []
          for (const rawMessage of rawMessages.slice(0, 64)) {
            if (!isRecord(rawMessage)) continue
            const role = rawMessage.role === 'system' || rawMessage.role === 'user' || rawMessage.role === 'assistant'
              ? rawMessage.role
              : undefined
            if (!role) continue
            const editionRaw = rawMessage.editionType ?? rawMessage.edition_type
            const editionType = editionRaw === 'jinja2' ? 'jinja2' : editionRaw === 'text' ? 'text' : undefined
            const jinja2Text = boundedString(rawMessage.jinja2Text ?? rawMessage.jinja2_text, 32_000)
            messages.push({
              role,
              text: boundedString(rawMessage.text, 32_000) ?? '',
              ...(editionType ? { editionType } : {}),
              ...(jinja2Text !== undefined ? { jinja2Text } : {}),
            })
          }
          if (messages.length > 0) nodeData.promptMessages = messages
        }
        const jinja2Variables = normalizeJinja2Variables(data.jinja2Variables)
        if (jinja2Variables.length > 0) nodeData.jinja2Variables = jinja2Variables
        if (isRecord(data.context)) {
          const contextVariable = boundedString(data.context.variable, 4000)?.trim() ?? ''
          const contextEnabled = data.context.enabled === true
          if (contextEnabled || contextVariable !== '') {
            nodeData.context = {
              enabled: contextEnabled,
              ...(contextVariable !== '' ? { variable: contextVariable } : {}),
            }
          }
        }
        if (isRecord(data.vision)) {
          const rawPaths = Array.isArray(data.vision.imagePaths) ? data.vision.imagePaths : []
          const imagePaths: string[] = []
          for (const rawPath of rawPaths.slice(0, 32)) {
            const path = boundedString(rawPath, 2000)?.trim() ?? ''
            if (path !== '' && !imagePaths.includes(path)) imagePaths.push(path)
            if (imagePaths.length >= 8) break
          }
          const detail = data.vision.detail === 'low' ? 'low' : data.vision.detail === 'high' ? 'high' : undefined
          if (data.vision.enabled === true || imagePaths.length > 0) {
            nodeData.vision = {
              enabled: data.vision.enabled === true,
              ...(imagePaths.length > 0 ? { imagePaths } : {}),
              ...(detail ? { detail } : {}),
            }
          }
        }
        const temperature = finiteNumber(data.temperature)
        if (temperature !== undefined && temperature >= 0 && temperature <= 2) nodeData.temperature = temperature
        const maxTokens = finiteNumber(data.maxTokens)
        if (maxTokens !== undefined && maxTokens >= 1 && maxTokens <= 1_000_000) nodeData.maxTokens = Math.floor(maxTokens)
        if (data.separateReasoning === true) nodeData.separateReasoning = true
        if (data.structuredOutputEnabled === true) nodeData.structuredOutputEnabled = true
        const structuredOutputSchema = boundedString(data.structuredOutputSchema, 100_000)
        if (structuredOutputSchema !== undefined) nodeData.structuredOutputSchema = structuredOutputSchema
      }
    }
    if (nodeKind === 'template-transform') {
      const template = boundedString(data.template, 32_000)
      if (template !== undefined) nodeData.template = template
    }
    if (nodeKind === 'if-else') {
      nodeData.logic = data.logic === 'or' ? 'or' : 'and'
      nodeData.conditions = normalizeConditions(data.conditions)
    }
    if (nodeKind === 'variable-assigner') {
      nodeData.assignments = normalizeAssignments(data.assignments)
    }
    if (nodeKind === 'code') {
      nodeData.language = data.language === 'javascript' ? 'javascript' : 'python'
      nodeData.code = boundedString(data.code, 32_000) ?? ''
    }
    if (nodeKind === 'http') {
      const methodRaw = typeof data.method === 'string' ? data.method.toUpperCase() : 'GET'
      nodeData.method = (HTTP_METHODS as readonly string[]).includes(methodRaw) ? (methodRaw as HttpMethod) : 'GET'
      nodeData.url = boundedString(data.url, 4000) ?? ''
      nodeData.headers = normalizeHeaders(data.headers)
      nodeData.body = boundedString(data.body, 100_000) ?? ''
      const timeout = finiteNumber(data.timeoutMs)
      if (timeout !== undefined && timeout >= 1000 && timeout <= 120_000) nodeData.timeoutMs = Math.floor(timeout)
    }
    if (nodeKind === 'agent' || nodeKind === 'tool') {
      const presetId = boundedString(data.presetId, 100)
      if (presetId !== undefined) nodeData.presetId = presetId
      const cwd = boundedString(data.cwd, 1000)
      if (cwd !== undefined) nodeData.cwd = cwd
      const timeout = finiteNumber(data.timeoutMs)
      if (timeout !== undefined && timeout >= 1000 && timeout <= 600_000) nodeData.timeoutMs = Math.floor(timeout)
      const maxSteps = finiteNumber(data.maxSteps)
      if (maxSteps !== undefined && maxSteps >= 1 && maxSteps <= 1000) nodeData.maxSteps = Math.floor(maxSteps)
      if (nodeKind === 'tool' && Array.isArray(data.allowedTools)) {
        const tools: string[] = []
        const seen = new Set<string>()
        for (const raw of data.allowedTools.slice(0, 100)) {
          const name = boundedString(raw, 100)
          if (name === undefined) continue
          const trimmed = name.trim()
          if (trimmed === '' || seen.has(trimmed)) continue
          seen.add(trimmed)
          tools.push(trimmed)
          if (tools.length >= 50) break
        }
        if (tools.length > 0) nodeData.allowedTools = tools
      }
    }
    if (nodeKind === 'iteration') {
      const source = boundedString(data.iteratorSource ?? data.iterator_source, 32_000)
      nodeData.iteratorSource = source !== undefined && source.trim() !== '' ? source : '{{input}}'
      const outputNodeId = boundedString(data.outputNodeId ?? data.output_node_id, 160)
      if (outputNodeId !== undefined) nodeData.outputNodeId = outputNodeId.trim()
      const outputField = boundedString(data.outputField ?? data.output_field, 100)
      nodeData.outputField = outputField !== undefined && outputField.trim() !== ''
        ? outputField.trim()
        : 'text'
      nodeData.isParallel = (data.isParallel ?? data.is_parallel) === true
      const rawParallel = data.parallelNums ?? data.parallel_nums
      let parallelNums = 10
      if (rawParallel !== undefined) {
        const parsed = finiteNumber(rawParallel)
        if (parsed !== undefined && (parsed < 1 || parsed > STUDIO_ITERATION_MAX_PARALLEL)) {
          throw new StudioValidationError(`迭代最大并发数必须为 1–${STUDIO_ITERATION_MAX_PARALLEL}`)
        }
        if (parsed !== undefined) parallelNums = Math.floor(parsed)
      }
      nodeData.parallelNums = parallelNums
      const modeRaw = data.errorHandleMode ?? data.error_handle_mode
      nodeData.errorHandleMode = typeof modeRaw === 'string'
        && (STUDIO_ITERATION_ERROR_MODES as readonly string[]).includes(modeRaw)
        ? modeRaw as StudioIterationErrorMode
        : 'terminated'
      nodeData.flattenOutput = (data.flattenOutput ?? data.flatten_output) !== false
      const orderRaw = data.bodyOrder ?? data.body_order
      if (Array.isArray(orderRaw)) {
        const order: string[] = []
        const seen = new Set<string>()
        for (const rawId of orderRaw.slice(0, 200)) {
          const id = boundedString(rawId, 160)?.trim() ?? ''
          if (id === '' || seen.has(id)) continue
          seen.add(id)
          order.push(id)
        }
        nodeData.bodyOrder = order
      }
      const iteratorInputType = boundedString(data.iteratorInputType ?? data.iterator_input_type, 60)
      if (iteratorInputType !== undefined && iteratorInputType.trim() !== '') {
        nodeData.iteratorInputType = iteratorInputType.trim()
      }
      const iteratorOutputType = boundedString(data.iteratorOutputType ?? data.output_type, 60)
      if (iteratorOutputType !== undefined && iteratorOutputType.trim() !== '') {
        nodeData.iteratorOutputType = iteratorOutputType.trim()
      }
    }
    if (nodeKind === 'loop') {
      const rawCount = data.loopCount ?? data.loop_count
      let loopCount = 10
      if (rawCount !== undefined) {
        if (
          typeof rawCount !== 'number'
          || !Number.isFinite(rawCount)
          || !Number.isInteger(rawCount)
          || rawCount < 1
          || rawCount > STUDIO_LOOP_MAX_COUNT
        ) {
          throw new StudioValidationError(`循环次数必须为 1–${STUDIO_LOOP_MAX_COUNT} 的整数`)
        }
        loopCount = rawCount
      }
      nodeData.loopCount = loopCount
      nodeData.loopVariables = normalizeLoopVariables(data.loopVariables ?? data.loop_variables)
      nodeData.breakConditions = normalizeLoopBreakConditions(data.breakConditions ?? data.break_conditions)
      const logicRaw = data.breakLogic ?? data.break_logic ?? data.logical_operator ?? data.logicalOperator
      nodeData.breakLogic = logicRaw === 'or' ? 'or' : 'and'
      const orderRaw = data.bodyOrder ?? data.body_order
      if (Array.isArray(orderRaw)) {
        const order: string[] = []
        const seen = new Set<string>()
        for (const rawId of orderRaw.slice(0, 200)) {
          const id = boundedString(rawId, 160)?.trim() ?? ''
          if (id === '' || seen.has(id)) continue
          seen.add(id)
          order.push(id)
        }
        nodeData.bodyOrder = order
      }
    }
    if (nodeKind === 'human-input') {
      nodeData.formContent = boundedString(data.formContent, 20_000) ?? ''
      nodeData.humanInputs = normalizeHumanInputFields(data.humanInputs)
      nodeData.humanActions = normalizeHumanInputActions(data.humanActions)
      const { timeout, unit } = normalizeHumanInputTimeout(
        data.humanTimeout,
        data.humanTimeoutUnit,
      )
      nodeData.humanTimeout = timeout
      nodeData.humanTimeoutUnit = unit
    }
    if (nodeKind === 'knowledge-retrieval') {
      // Empty string is kept (the executor reports KNOWLEDGE_BASE_REQUIRED);
      // a missing value stays absent.
      const knowledgeBaseId = boundedString(data.knowledgeBaseId, 100)
      if (knowledgeBaseId !== undefined) nodeData.knowledgeBaseId = knowledgeBaseId
      const query = boundedString(data.query, 32_000)
      nodeData.query = query !== undefined && query.trim() !== '' ? query : '{{input}}'
      const topK = finiteNumber(data.topK)
      if (topK !== undefined) nodeData.topK = Math.min(10, Math.max(1, Math.floor(topK)))
      const scoreThreshold = finiteNumber(data.scoreThreshold)
      if (scoreThreshold !== undefined && scoreThreshold >= 0) {
        nodeData.scoreThreshold = Math.min(scoreThreshold, 1_000_000)
      }
    }
    if (nodeKind === 'question-classifier') {
      const query = boundedString(data.query, 32_000)
      nodeData.query = query !== undefined && query.trim() !== '' ? query : '{{input}}'
      const instruction = boundedString(data.instruction, 32_000)
      if (instruction !== undefined) nodeData.instruction = instruction
      nodeData.classes = normalizeClassifierClasses(data.classes)
      const provider = boundedString(data.provider, 200)
      const model = boundedString(data.model, 200)
      const reasoningEffort = boundedString(data.reasoningEffort, 100)
      if (provider !== undefined) nodeData.provider = provider
      if (model !== undefined) nodeData.model = model
      if (reasoningEffort !== undefined) nodeData.reasoningEffort = reasoningEffort
      const rawSelector = data.modelSelector ?? data.model_selector
      if (rawSelector !== undefined && rawSelector !== null) {
        if (
          !Array.isArray(rawSelector)
          || rawSelector.length !== 2
          || rawSelector[0] !== 'env'
          || typeof rawSelector[1] !== 'string'
          || !VARIABLE_NAME.test(rawSelector[1].trim())
        ) {
          throw new StudioValidationError('问题分类器 modelSelector 必须为 ["env", 变量名]')
        }
        nodeData.modelSelector = ['env', rawSelector[1].trim()]
      }
      const temperature = finiteNumber(data.temperature)
      if (temperature !== undefined && temperature >= 0 && temperature <= 2) nodeData.temperature = temperature
      const maxTokens = finiteNumber(data.maxTokens)
      if (maxTokens !== undefined && maxTokens >= 1 && maxTokens <= 1_000_000) nodeData.maxTokens = Math.floor(maxTokens)
      if (isRecord(data.vision)) {
        const rawPaths = Array.isArray(data.vision.imagePaths) ? data.vision.imagePaths : []
        const imagePaths: string[] = []
        for (const rawPath of rawPaths.slice(0, 32)) {
          const path = boundedString(rawPath, 2000)?.trim() ?? ''
          if (path !== '' && !imagePaths.includes(path)) imagePaths.push(path)
          if (imagePaths.length >= 8) break
        }
        const detail = data.vision.detail === 'low' ? 'low' : data.vision.detail === 'high' ? 'high' : undefined
        if (data.vision.enabled === true || imagePaths.length > 0) {
          nodeData.vision = {
            enabled: data.vision.enabled === true,
            ...(imagePaths.length > 0 ? { imagePaths } : {}),
            ...(detail ? { detail } : {}),
          }
        }
      }
    }
    if (nodeKind === 'parameter-extractor') {
      const query = boundedString(data.query, 32_000)
      nodeData.query = query !== undefined && query.trim() !== '' ? query : '{{input}}'
      const instruction = boundedString(data.instruction, 32_000)
      if (instruction !== undefined) nodeData.instruction = instruction
      nodeData.parameters = normalizeExtractorParameters(data.parameters)
      const provider = boundedString(data.provider, 200)
      const model = boundedString(data.model, 200)
      const reasoningEffort = boundedString(data.reasoningEffort, 100)
      if (provider !== undefined) nodeData.provider = provider
      if (model !== undefined) nodeData.model = model
      if (reasoningEffort !== undefined) nodeData.reasoningEffort = reasoningEffort
      const rawSelector = data.modelSelector ?? data.model_selector
      if (rawSelector !== undefined && rawSelector !== null) {
        if (
          !Array.isArray(rawSelector)
          || rawSelector.length !== 2
          || rawSelector[0] !== 'env'
          || typeof rawSelector[1] !== 'string'
          || !VARIABLE_NAME.test(rawSelector[1].trim())
        ) {
          throw new StudioValidationError('参数提取器 modelSelector 必须为 ["env", 变量名]')
        }
        nodeData.modelSelector = ['env', rawSelector[1].trim()]
      }
      const temperature = finiteNumber(data.temperature)
      if (temperature !== undefined && temperature >= 0 && temperature <= 2) nodeData.temperature = temperature
      const maxTokens = finiteNumber(data.maxTokens)
      if (maxTokens !== undefined && maxTokens >= 1 && maxTokens <= 1_000_000) nodeData.maxTokens = Math.floor(maxTokens)
      if (isRecord(data.vision)) {
        const rawPaths = Array.isArray(data.vision.imagePaths) ? data.vision.imagePaths : []
        const imagePaths: string[] = []
        for (const rawPath of rawPaths.slice(0, 32)) {
          const path = boundedString(rawPath, 2000)?.trim() ?? ''
          if (path !== '' && !imagePaths.includes(path)) imagePaths.push(path)
          if (imagePaths.length >= 8) break
        }
        const detail = data.vision.detail === 'low' ? 'low' : data.vision.detail === 'high' ? 'high' : undefined
        if (data.vision.enabled === true || imagePaths.length > 0) {
          nodeData.vision = {
            enabled: data.vision.enabled === true,
            ...(imagePaths.length > 0 ? { imagePaths } : {}),
            ...(detail ? { detail } : {}),
          }
        }
      }
    }
    if (nodeKind === 'variable-aggregator') {
      const rawAdvanced = isRecord(data.advancedSettings)
        ? data.advancedSettings
        : isRecord(data.advanced_settings)
          ? data.advanced_settings
          : undefined
      const groupEnabled = rawAdvanced?.groupEnabled === true || rawAdvanced?.group_enabled === true
      nodeData.outputType = normalizeAggregatorType(data.outputType ?? data.output_type)
      nodeData.variables = normalizeAggregatorVariables(data.variables, '变量聚合器', groupEnabled)
      // Disabled groups are kept only when well-formed; they do not participate
      // in execution and must not block saving an otherwise valid ungrouped node.
      const groups = groupEnabled
        ? normalizeAggregatorGroups(rawAdvanced?.groups, true)
        : (() => {
            try {
              return normalizeAggregatorGroups(rawAdvanced?.groups, false)
            } catch {
              return []
            }
          })()
      if (rawAdvanced !== undefined || groupEnabled || groups.length > 0) {
        nodeData.advancedSettings = { groupEnabled, groups }
      }
    }
    if (nodeKind === 'document-extractor') {
      const source = boundedString(data.documentSource, 32_000)
      nodeData.documentSource = source !== undefined ? source : '{{input}}'
    }
    if (nodeKind === 'list-operator') {
      const source = boundedString(data.listSource, 32_000)
      nodeData.listSource = source !== undefined && source.trim() !== '' ? source : '{{input}}'
      const typeRaw = boundedString(data.listItemType, 20) ?? 'string'
      nodeData.listItemType = (STUDIO_LIST_ITEM_TYPES as readonly string[]).includes(typeRaw)
        ? typeRaw as StudioListItemType
        : 'string'
      nodeData.listFilter = normalizeListFilter(data.listFilter)
      const extractRaw = isRecord(data.listExtract) ? data.listExtract : {}
      const serialRaw = extractRaw.serial
      let serial = '1'
      if (typeof serialRaw === 'string') {
        if (serialRaw.trim() !== '') serial = serialRaw.slice(0, 200)
      } else if (typeof serialRaw === 'number' && Number.isFinite(serialRaw)) {
        serial = String(serialRaw)
      }
      nodeData.listExtract = { enabled: extractRaw.enabled === true, serial }
      const orderRaw = isRecord(data.listOrder) ? data.listOrder : {}
      let orderKey = ''
      if (Array.isArray(orderRaw.key)) {
        orderKey = orderRaw.key.filter((part): part is string => typeof part === 'string').slice(-1)[0] ?? ''
      } else {
        orderKey = (boundedString(orderRaw.key, 100) ?? '').trim()
      }
      nodeData.listOrder = {
        enabled: orderRaw.enabled === true,
        key: orderKey,
        direction: orderRaw.direction === 'desc' ? 'desc' : 'asc',
      }
      const limitRaw = isRecord(data.listLimit) ? data.listLimit : {}
      let size = 10
      const rawSize = finiteNumber(limitRaw.size)
      if (rawSize !== undefined) size = Math.floor(rawSize)
      size = Math.min(100_000, Math.max(-1, size))
      nodeData.listLimit = { enabled: limitRaw.enabled === true, size }
    }
    if ((ERROR_HANDLING_NODE_KINDS as readonly string[]).includes(nodeKind)) {
      const retryConfig = normalizeRetryConfig(data.retryConfig ?? data.retry_config)
      if (retryConfig) nodeData.retryConfig = retryConfig
      const errorStrategy = normalizeErrorStrategy(data.errorStrategy ?? data.error_strategy)
      const defaultValues = normalizeDefaultValues(data.defaultValues ?? data.default_value)
      if (errorStrategy === 'default-value') {
        nodeData.errorStrategy = 'default-value'
        const seeded = defaultValues.length > 0 ? defaultValues : defaultErrorOutputs(nodeKind)
        if (seeded.length > 0) nodeData.defaultValues = seeded
      } else if (errorStrategy === 'fail-branch') {
        nodeData.errorStrategy = 'fail-branch'
      }
    }
    nodes.push({
      id,
      type: nodeKind,
      position: safePosition(rawNode.position),
      data: nodeData,
      ...(containerId ? { containerId } : {}),
    })
  }

  // Dify trigger rules: a trigger root cannot coexist with a Start node, and
  // a schedule trigger is limited to one per workflow.
  const startRoots = nodes.filter((node) => node.type === 'start')
  const triggerRoots = nodes.filter((node) => isTriggerNodeKind(node.type))
  if (startRoots.length > 0 && triggerRoots.length > 0) {
    throw new StudioValidationError('触发器节点不能与「开始」节点共存')
  }
  const scheduleTriggers = triggerRoots.filter((node) => node.type === 'trigger-schedule')
  if (scheduleTriggers.length > 1) {
    throw new StudioValidationError('同一个工作流最多只能有一个定时触发器')
  }
  const integrationTriggers = triggerRoots.filter((node) => node.type === 'trigger-integration')
  if (integrationTriggers.length > 5) {
    throw new StudioValidationError('同一个工作流最多只能有 5 个集成触发器')
  }

  // Iteration/Loop bodies: body nodes live in the same node list, owned by one
  // top-level container. The current body model is a linear sequence
  // (bodyOrder); branching children and nested containers are rejected.
  const nodeById = new Map(nodes.map((node) => [node.id, node]))
  const containerChildren = new Map<string, StudioNode[]>()
  for (const node of nodes) {
    if (!node.containerId) continue
    const container = nodeById.get(node.containerId)
    if (!container) {
      throw new StudioValidationError(`子节点「${node.id}」属于不存在的容器「${node.containerId}」`)
    }
    if (container.type !== 'iteration' && container.type !== 'loop') {
      throw new StudioValidationError(`子节点「${node.id}」只能属于迭代或循环节点`)
    }
    if (container.containerId) {
      throw new StudioValidationError('暂不支持嵌套容器（迭代/循环节点不能作为其它容器的子节点）')
    }
    const allowedBodyKinds: readonly string[] = container.type === 'loop'
      ? STUDIO_LOOP_BODY_KINDS
      : STUDIO_ITERATION_BODY_KINDS
    if (!allowedBodyKinds.includes(node.type)) {
      throw new StudioValidationError(`${container.type === 'loop' ? '循环体' : '迭代体'}暂不支持「${node.data.title}」节点（${node.type}）；仅支持线性步骤`)
    }
    if (node.data.errorStrategy === 'fail-branch') {
      throw new StudioValidationError(`容器子节点「${node.data.title}」暂不支持异常分支；请改用默认值或移除异常处理`)
    }
    const children = containerChildren.get(container.id) ?? []
    children.push(node)
    containerChildren.set(container.id, children)
  }
  for (const node of nodes) {
    if (node.type === 'loop-end') {
      if (!node.containerId) {
        throw new StudioValidationError('「跳出循环」节点只能作为循环节点的子步骤')
      }
      continue
    }
    if (node.type !== 'iteration' && node.type !== 'loop') continue
    const children = containerChildren.get(node.id) ?? []
    const childIds = new Set(children.map((child) => child.id))
    const order: string[] = []
    const seen = new Set<string>()
    for (const id of node.data.bodyOrder ?? []) {
      if (childIds.has(id) && !seen.has(id)) {
        seen.add(id)
        order.push(id)
      }
    }
    for (const child of children) {
      if (!seen.has(child.id)) {
        seen.add(child.id)
        order.push(child.id)
      }
    }
    node.data.bodyOrder = order
    if (
      node.type === 'iteration'
      && order.length > 0
      && (node.data.outputNodeId === undefined || node.data.outputNodeId === '')
    ) {
      node.data.outputNodeId = order[order.length - 1]
    }
  }

  const outputOwners = new Map<string, string>()
  for (const node of nodes) {
    for (const output of node.data.outputs ?? []) {
      const owner = outputOwners.get(output.name)
      if (owner !== undefined) {
        throw new StudioValidationError(`输出变量名重复：「${output.name}」同时出现在节点「${owner}」与「${node.id}」`)
      }
      outputOwners.set(output.name, node.id)
    }
  }

  const edges: StudioEdge[] = []
  const edgeIds = new Set<string>()
  for (const rawEdge of rawEdges) {
    if (!isRecord(rawEdge)) throw new StudioValidationError('连线必须是对象')
    const id = boundedString(rawEdge.id, 160)
    const source = boundedString(rawEdge.source, 160)
    const target = boundedString(rawEdge.target, 160)
    if (!id || !source || !target) throw new StudioValidationError('连线缺少 id/source/target')
    if (edgeIds.has(id)) throw new StudioValidationError(`连线 id 重复：${id}`)
    edgeIds.add(id)
    if (!ids.has(source) || !ids.has(target)) throw new StudioValidationError(`连线引用了不存在的节点：${source} → ${target}`)
    if (source === target) throw new StudioValidationError('不允许自环连线')
    edges.push({
      id,
      source,
      target,
      sourceHandle: typeof rawEdge.sourceHandle === 'string' ? rawEdge.sourceHandle : null,
      targetHandle: typeof rawEdge.targetHandle === 'string' ? rawEdge.targetHandle : null,
    })
  }

  const app = isRecord(raw.app) ? raw.app : undefined
  const name = boundedString(app?.name, 120) || appNameFallback
  const envSource = workflow ?? raw
  const environmentVariables = normalizeEnvironmentVariables(
    envSource.environmentVariables ?? envSource.environment_variables,
  )
  return {
    version: STUDIO_WORKFLOW_VERSION,
    kind: 'app',
    app: { mode: 'workflow', name },
    workflow: {
      graph: { nodes, edges },
      ...(environmentVariables.length > 0 ? { environmentVariables } : {}),
    },
  }
}
