// ../分区2/dsh-plugins/dsh-dify-studio/src/host/errors.ts
var StudioError = class extends Error {
  status;
  code;
  constructor(message, code = "STUDIO_ERROR", status = 500) {
    super(message);
    this.name = "StudioError";
    this.code = code;
    this.status = status;
  }
};

// ../分区2/dsh-plugins/dsh-dify-studio/src/host/llm.ts
function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function stringField(value) {
  return typeof value === "string" && value !== "" ? value : void 0;
}
function getLlm(ctx) {
  const llm = ctx.get("llm");
  if (!isRecord(llm) && typeof llm !== "object") return void 0;
  return isRecord(llm) || typeof llm === "object" ? llm : void 0;
}
function isObjectService(value) {
  return value !== null && typeof value === "object";
}
async function resolveModelSelection(ctx, config, overrides = {}) {
  if (overrides.provider && overrides.model) {
    return {
      provider: overrides.provider,
      model: overrides.model,
      ...overrides.reasoningEffort ? { reasoningEffort: overrides.reasoningEffort } : {}
    };
  }
  const defaultServiceRaw = ctx.get("agentDefaultModel");
  const defaultService = isObjectService(defaultServiceRaw) ? defaultServiceRaw : void 0;
  let selection;
  try {
    selection = defaultService?.currentSelection?.();
  } catch {
    selection = void 0;
  }
  if (isRecord(selection)) {
    const provider = stringField(selection.provider);
    const model = stringField(selection.model);
    if (provider && model) {
      const effort = stringField(selection.reasoningEffort) ?? overrides.reasoningEffort;
      return { provider, model, ...effort ? { reasoningEffort: effort } : {} };
    }
  }
  if (config.provider && config.model) {
    const effort = overrides.reasoningEffort ?? config.reasoningEffort;
    return { provider: config.provider, model: config.model, ...effort ? { reasoningEffort: effort } : {} };
  }
  const options = await listModelOptions(ctx);
  const first = options[0];
  if (first) {
    const effort = overrides.reasoningEffort ?? config.reasoningEffort;
    return { provider: first.provider, model: first.model, ...effort ? { reasoningEffort: effort } : {} };
  }
  throw new StudioError("\u672A\u627E\u5230\u53EF\u7528\u7684 DSH \u6A21\u578B\uFF1A\u8BF7\u5148\u5728 DSH \u4E2D\u914D\u7F6E\u6A21\u578B\uFF0C\u6216\u4E3A LLM \u8282\u70B9\u6307\u5B9A provider/model\u3002", "NO_MODEL", 503);
}
async function listModelOptions(ctx) {
  const llm = getLlm(ctx);
  if (!llm || typeof llm.listProviders !== "function" || typeof llm.listModels !== "function") return [];
  const out = [];
  let providers;
  try {
    providers = llm.listProviders();
  } catch {
    return [];
  }
  if (!Array.isArray(providers)) return [];
  for (const entry of providers.slice(0, 24)) {
    const provider = typeof entry === "string" ? entry : isRecord(entry) ? stringField(entry.id) ?? stringField(entry.name) : void 0;
    if (!provider) continue;
    try {
      const models = await llm.listModels(provider);
      if (!Array.isArray(models)) continue;
      for (const rawModel of models.slice(0, 80)) {
        const model = typeof rawModel === "string" ? rawModel : isRecord(rawModel) ? stringField(rawModel.id) ?? stringField(rawModel.name) : void 0;
        if (!model) continue;
        const name2 = isRecord(rawModel) ? stringField(rawModel.name) : void 0;
        out.push({ provider, model, ...name2 && name2 !== model ? { name: name2 } : {} });
      }
    } catch {
    }
  }
  return out;
}
async function modelSummary(ctx, config) {
  let selection = null;
  try {
    selection = await resolveModelSelection(ctx, config);
  } catch {
    selection = null;
  }
  let models = [];
  try {
    models = await listModelOptions(ctx);
  } catch {
    models = [];
  }
  return { selection, models: models.slice(0, 100) };
}
function timeoutError() {
  return new StudioError("LLM \u8C03\u7528\u8D85\u65F6", "LLM_TIMEOUT", 504);
}
async function callModel(ctx, config, request) {
  const llmRaw = ctx.get("llm");
  const llm = isObjectService(llmRaw) ? llmRaw : void 0;
  if (!llm || typeof llm.stream !== "function") {
    throw new StudioError("DSH LLM \u670D\u52A1\u4E0D\u53EF\u7528\uFF08ctx.llm\uFF09", "LLM_UNAVAILABLE", 503);
  }
  const selection = await resolveModelSelection(ctx, config, {
    ...request.provider ? { provider: request.provider } : {},
    ...request.model ? { model: request.model } : {},
    ...request.reasoningEffort ? { reasoningEffort: request.reasoningEffort } : {}
  });
  const userText = request.userText;
  const options = {
    provider: selection.provider,
    model: selection.model,
    messages: [{ role: "user", content: [{ type: "text", text: userText }] }]
  };
  if (request.systemPrompt && request.systemPrompt.trim() !== "") options.system = request.systemPrompt;
  if (selection.reasoningEffort) options.reasoningEffort = selection.reasoningEffort;
  if (typeof request.temperature === "number") options.temperature = request.temperature;
  const timeoutMs = typeof config.requestTimeoutMs === "number" && config.requestTimeoutMs > 0 ? config.requestTimeoutMs : 18e4;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  options.signal = controller.signal;
  let text = "";
  const blockTexts = [];
  let usage;
  let finishFailure;
  let sawFinish = false;
  try {
    for await (const rawChunk of llm.stream(options)) {
      if (!isRecord(rawChunk)) continue;
      const type = rawChunk.type;
      if (type === "text-delta" && typeof rawChunk.text === "string") {
        text += rawChunk.text;
      } else if (type === "block-end" && isRecord(rawChunk.block) && rawChunk.block.type === "text" && typeof rawChunk.block.text === "string") {
        blockTexts.push(rawChunk.block.text);
      } else if (type === "usage" && isRecord(rawChunk.usage)) {
        const u = rawChunk.usage;
        usage = {
          ...typeof u.inputTokens === "number" ? { inputTokens: u.inputTokens } : {},
          ...typeof u.outputTokens === "number" ? { outputTokens: u.outputTokens } : {},
          ...typeof u.totalTokens === "number" ? { totalTokens: u.totalTokens } : {},
          ...typeof u.cacheReadTokens === "number" ? { cacheReadTokens: u.cacheReadTokens } : {},
          ...typeof u.cacheWriteTokens === "number" ? { cacheWriteTokens: u.cacheWriteTokens } : {},
          ...typeof u.reasoningTokens === "number" ? { reasoningTokens: u.reasoningTokens } : {}
        };
      } else if (type === "finish") {
        sawFinish = true;
        const reason = isRecord(rawChunk.reason) ? rawChunk.reason : void 0;
        if (reason && (reason.kind === "error" || reason.kind === "aborted")) {
          const failure = isRecord(reason.failure) ? reason.failure : void 0;
          finishFailure = {
            ...typeof failure?.message === "string" ? { message: failure.message } : {},
            ...typeof failure?.code === "string" ? { code: failure.code } : {}
          };
        } else if (reason && reason.kind === "tool-calls") {
          finishFailure = { message: "\u6A21\u578B\u8BF7\u6C42\u4E86\u5DE5\u5177\u8C03\u7528\uFF0CP0 \u7684 LLM \u8282\u70B9\u4E0D\u652F\u6301\u5DE5\u5177", code: "TOOL_CALLS_UNSUPPORTED" };
        }
      }
    }
  } catch (error) {
    if (controller.signal.aborted) throw timeoutError();
    const message = error instanceof Error ? error.message : String(error);
    const code = error?.code;
    throw new StudioError(`LLM \u8C03\u7528\u5931\u8D25\uFF1A${message}`, typeof code === "string" ? code : "LLM_FAILED", 502);
  } finally {
    clearTimeout(timer);
  }
  if (controller.signal.aborted) throw timeoutError();
  if (finishFailure) {
    throw new StudioError(`LLM \u8C03\u7528\u5931\u8D25\uFF1A${finishFailure.message ?? finishFailure.code ?? "\u672A\u77E5\u9519\u8BEF"}`, finishFailure.code ?? "LLM_FAILED", 502);
  }
  if (!sawFinish) throw new StudioError("LLM \u6D41\u6CA1\u6709\u6B63\u5E38\u7ED3\u675F", "LLM_INCOMPLETE", 502);
  if (text === "" && blockTexts.length > 0) text = blockTexts.join("");
  return { text, provider: selection.provider, model: selection.model, ...usage ? { usage } : {} };
}

// ../分区2/dsh-plugins/dsh-dify-studio/src/host/code-node.ts
import { promises as fs2 } from "node:fs";
import os2 from "node:os";
import path2 from "node:path";

// ../分区2/dsh-plugins/dsh-dify-studio/src/host/storage.ts
import { promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";

// ../分区2/dsh-plugins/dsh-dify-studio/src/shared/workflow.ts
var STUDIO_NODE_KINDS = [
  "start",
  "end",
  "llm",
  "template-transform",
  "if-else",
  "variable-assigner",
  "code",
  "http"
];
var COMPARISON_OPERATORS = [
  "equals",
  "notEquals",
  "contains",
  "notContains",
  "startsWith",
  "endsWith",
  "isEmpty",
  "isNotEmpty",
  "gt",
  "lt",
  "gte",
  "lte"
];
var HTTP_METHODS = ["GET", "POST", "PUT", "PATCH", "DELETE", "HEAD"];
var STUDIO_WORKFLOW_VERSION = "0.2.0";
var NODE_TITLE_FALLBACK = {
  start: "\u5F00\u59CB",
  end: "\u7ED3\u675F",
  llm: "LLM",
  "template-transform": "\u6A21\u677F",
  "if-else": "\u6761\u4EF6\u5206\u652F",
  "variable-assigner": "\u53D8\u91CF\u8D4B\u503C",
  code: "\u4EE3\u7801",
  http: "HTTP"
};
function defaultWorkflow() {
  return {
    version: STUDIO_WORKFLOW_VERSION,
    kind: "app",
    app: { mode: "workflow", name: "\u65B0\u5DE5\u4F5C\u6D41" },
    workflow: {
      graph: {
        nodes: [
          {
            id: "start_1",
            type: "start",
            position: { x: 70, y: 190 },
            data: {
              kind: "start",
              title: "\u5F00\u59CB",
              input: "\u7528\u4E00\u53E5\u8BDD\u8BF4\u660E Dify \u4E0E DSH \u7684\u5173\u7CFB\u3002"
            }
          },
          {
            id: "llm_1",
            type: "llm",
            position: { x: 390, y: 170 },
            data: {
              kind: "llm",
              title: "LLM",
              systemPrompt: "\u4F60\u662F\u4E00\u540D\u4E25\u8C28\u3001\u7B80\u6D01\u7684\u6280\u672F\u52A9\u624B\u3002",
              prompt: "\u8BF7\u56DE\u7B54\uFF1A{{input}}"
            }
          },
          {
            id: "end_1",
            type: "end",
            position: { x: 720, y: 190 },
            data: { kind: "end", title: "\u7ED3\u675F" }
          }
        ],
        edges: [
          { id: "edge-start-llm", source: "start_1", target: "llm_1", sourceHandle: "out", targetHandle: "in" },
          { id: "edge-llm-end", source: "llm_1", target: "end_1", sourceHandle: "out", targetHandle: "in" }
        ]
      }
    }
  };
}
var StudioValidationError = class extends Error {
  code;
  constructor(message, code = "INVALID_WORKFLOW") {
    super(message);
    this.name = "StudioValidationError";
    this.code = code;
  }
};
function isRecord2(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function boundedString(value, max) {
  if (typeof value !== "string") return void 0;
  return value.length > max ? value.slice(0, max) : value;
}
function finiteNumber(value) {
  return typeof value === "number" && Number.isFinite(value) ? value : void 0;
}
function safePosition(value) {
  if (!isRecord2(value)) return { x: 0, y: 0 };
  return { x: finiteNumber(value.x) ?? 0, y: finiteNumber(value.y) ?? 0 };
}
var VARIABLE_NAME = /^[A-Za-z_][A-Za-z0-9_]*$/;
function normalizeConditions(value) {
  if (!Array.isArray(value)) return [];
  const out = [];
  for (const raw of value.slice(0, 20)) {
    if (!isRecord2(raw)) continue;
    const operatorRaw = raw.operator;
    const operator = typeof operatorRaw === "string" && COMPARISON_OPERATORS.includes(operatorRaw) ? operatorRaw : "equals";
    out.push({
      left: boundedString(raw.left, 4e3) ?? "",
      operator,
      right: boundedString(raw.right, 4e3) ?? ""
    });
  }
  return out;
}
function normalizeAssignments(value) {
  if (!Array.isArray(value)) return [];
  const out = [];
  const names = /* @__PURE__ */ new Set();
  for (const raw of value.slice(0, 20)) {
    if (!isRecord2(raw)) continue;
    const name2 = (boundedString(raw.name, 80) ?? "").trim();
    if (!VARIABLE_NAME.test(name2)) {
      throw new StudioValidationError(`\u53D8\u91CF\u540D\u4E0D\u5408\u6CD5\uFF1A${name2 || "\uFF08\u7A7A\uFF09"}\uFF08\u9700\u4EE5\u5B57\u6BCD/\u4E0B\u5212\u7EBF\u5F00\u5934\uFF0C\u4EC5\u542B\u5B57\u6BCD\u3001\u6570\u5B57\u3001\u4E0B\u5212\u7EBF\uFF09`);
    }
    if (names.has(name2)) throw new StudioValidationError(`\u53D8\u91CF\u540D\u91CD\u590D\uFF1A${name2}`);
    names.add(name2);
    out.push({ name: name2, value: boundedString(raw.value, 2e4) ?? "" });
  }
  return out;
}
var HEADER_NAME = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
function normalizeHeaders(value) {
  if (!Array.isArray(value)) return [];
  const out = [];
  for (const raw of value.slice(0, 30)) {
    if (!isRecord2(raw)) continue;
    const name2 = (boundedString(raw.name, 120) ?? "").trim();
    if (name2 === "") continue;
    if (!HEADER_NAME.test(name2)) {
      throw new StudioValidationError(`HTTP Header \u540D\u4E0D\u5408\u6CD5\uFF1A${name2}`);
    }
    out.push({ name: name2, value: boundedString(raw.value, 4e3) ?? "" });
  }
  return out;
}
function normalizeWorkflow(raw, appNameFallback = "\u65B0\u5DE5\u4F5C\u6D41") {
  if (!isRecord2(raw)) throw new StudioValidationError("\u5DE5\u4F5C\u6D41\u5FC5\u987B\u662F\u4E00\u4E2A JSON \u5BF9\u8C61");
  if (raw.kind !== void 0 && raw.kind !== "app") throw new StudioValidationError("\u5DE5\u4F5C\u6D41 kind \u5FC5\u987B\u4E3A app");
  if (raw.version !== void 0 && raw.version !== "0.1.0" && raw.version !== "0.2.0") {
    throw new StudioValidationError(`\u4E0D\u652F\u6301\u7684\u5DE5\u4F5C\u6D41\u7248\u672C\uFF1A${String(raw.version)}`);
  }
  const workflow = isRecord2(raw.workflow) ? raw.workflow : void 0;
  const graph = workflow && isRecord2(workflow.graph) ? workflow.graph : isRecord2(raw.graph) ? raw.graph : void 0;
  if (!graph) throw new StudioValidationError("\u5DE5\u4F5C\u6D41\u7F3A\u5C11 workflow.graph");
  const rawNodes = graph.nodes;
  const rawEdges = graph.edges;
  if (!Array.isArray(rawNodes) || !Array.isArray(rawEdges)) {
    throw new StudioValidationError("workflow.graph.nodes \u548C edges \u5FC5\u987B\u662F\u6570\u7EC4");
  }
  if (rawNodes.length === 0) throw new StudioValidationError("\u5DE5\u4F5C\u6D41\u81F3\u5C11\u9700\u8981\u4E00\u4E2A\u8282\u70B9");
  if (rawNodes.length > 200) throw new StudioValidationError("\u5DE5\u4F5C\u6D41\u8282\u70B9\u8FC7\u591A\uFF08\u4E0A\u9650 200\uFF09");
  if (rawEdges.length > 400) throw new StudioValidationError("\u5DE5\u4F5C\u6D41\u8FDE\u7EBF\u8FC7\u591A\uFF08\u4E0A\u9650 400\uFF09");
  const nodes = [];
  const ids = /* @__PURE__ */ new Set();
  for (const rawNode of rawNodes) {
    if (!isRecord2(rawNode)) throw new StudioValidationError("\u8282\u70B9\u5FC5\u987B\u662F\u5BF9\u8C61");
    const id = boundedString(rawNode.id, 160);
    if (!id) throw new StudioValidationError("\u8282\u70B9\u7F3A\u5C11 id");
    if (ids.has(id)) throw new StudioValidationError(`\u8282\u70B9 id \u91CD\u590D\uFF1A${id}`);
    ids.add(id);
    const kind = rawNode.type;
    if (typeof kind !== "string" || !STUDIO_NODE_KINDS.includes(kind)) {
      throw new StudioValidationError(`\u4E0D\u652F\u6301\u7684\u8282\u70B9\u7C7B\u578B\uFF1A${String(kind)}`);
    }
    const nodeKind = kind;
    const data = isRecord2(rawNode.data) ? rawNode.data : {};
    const title = boundedString(data.title, 200) || NODE_TITLE_FALLBACK[nodeKind];
    const nodeData = { kind: nodeKind, title };
    if (nodeKind === "start") {
      const input = boundedString(data.input, 2e4);
      if (input !== void 0) nodeData.input = input;
    }
    if (nodeKind === "llm") {
      const systemPrompt = boundedString(data.systemPrompt, 2e4);
      const prompt = boundedString(data.prompt, 32e3);
      if (systemPrompt !== void 0) nodeData.systemPrompt = systemPrompt;
      if (prompt !== void 0) nodeData.prompt = prompt;
      const provider = boundedString(data.provider, 200);
      const model = boundedString(data.model, 200);
      const reasoningEffort = boundedString(data.reasoningEffort, 100);
      if (provider !== void 0) nodeData.provider = provider;
      if (model !== void 0) nodeData.model = model;
      if (reasoningEffort !== void 0) nodeData.reasoningEffort = reasoningEffort;
      const temperature = finiteNumber(data.temperature);
      if (temperature !== void 0 && temperature >= 0 && temperature <= 2) nodeData.temperature = temperature;
    }
    if (nodeKind === "template-transform") {
      const template = boundedString(data.template, 32e3);
      if (template !== void 0) nodeData.template = template;
    }
    if (nodeKind === "if-else") {
      nodeData.logic = data.logic === "or" ? "or" : "and";
      nodeData.conditions = normalizeConditions(data.conditions);
    }
    if (nodeKind === "variable-assigner") {
      nodeData.assignments = normalizeAssignments(data.assignments);
    }
    if (nodeKind === "code") {
      nodeData.language = data.language === "javascript" ? "javascript" : "python";
      nodeData.code = boundedString(data.code, 32e3) ?? "";
    }
    if (nodeKind === "http") {
      const methodRaw = typeof data.method === "string" ? data.method.toUpperCase() : "GET";
      nodeData.method = HTTP_METHODS.includes(methodRaw) ? methodRaw : "GET";
      nodeData.url = boundedString(data.url, 4e3) ?? "";
      nodeData.headers = normalizeHeaders(data.headers);
      nodeData.body = boundedString(data.body, 1e5) ?? "";
      const timeout = finiteNumber(data.timeoutMs);
      if (timeout !== void 0 && timeout >= 1e3 && timeout <= 12e4) nodeData.timeoutMs = Math.floor(timeout);
    }
    nodes.push({ id, type: nodeKind, position: safePosition(rawNode.position), data: nodeData });
  }
  const edges = [];
  const edgeIds = /* @__PURE__ */ new Set();
  for (const rawEdge of rawEdges) {
    if (!isRecord2(rawEdge)) throw new StudioValidationError("\u8FDE\u7EBF\u5FC5\u987B\u662F\u5BF9\u8C61");
    const id = boundedString(rawEdge.id, 160);
    const source = boundedString(rawEdge.source, 160);
    const target = boundedString(rawEdge.target, 160);
    if (!id || !source || !target) throw new StudioValidationError("\u8FDE\u7EBF\u7F3A\u5C11 id/source/target");
    if (edgeIds.has(id)) throw new StudioValidationError(`\u8FDE\u7EBF id \u91CD\u590D\uFF1A${id}`);
    edgeIds.add(id);
    if (!ids.has(source) || !ids.has(target)) throw new StudioValidationError(`\u8FDE\u7EBF\u5F15\u7528\u4E86\u4E0D\u5B58\u5728\u7684\u8282\u70B9\uFF1A${source} \u2192 ${target}`);
    if (source === target) throw new StudioValidationError("\u4E0D\u5141\u8BB8\u81EA\u73AF\u8FDE\u7EBF");
    edges.push({
      id,
      source,
      target,
      sourceHandle: typeof rawEdge.sourceHandle === "string" ? rawEdge.sourceHandle : null,
      targetHandle: typeof rawEdge.targetHandle === "string" ? rawEdge.targetHandle : null
    });
  }
  const app = isRecord2(raw.app) ? raw.app : void 0;
  const name2 = boundedString(app?.name, 120) || appNameFallback;
  return {
    version: STUDIO_WORKFLOW_VERSION,
    kind: "app",
    app: { mode: "workflow", name: name2 },
    workflow: { graph: { nodes, edges } }
  };
}

// ../分区2/dsh-plugins/dsh-dify-studio/src/host/storage.ts
function resolveDataDir(config) {
  if (typeof config.dataDir === "string" && config.dataDir.trim() !== "") {
    return path.resolve(config.dataDir);
  }
  const home = process.env.DSH_HOME || path.join(os.homedir(), ".dsh");
  return path.join(home, "dify-studio");
}
function createStore(dataDir) {
  const workflowPath = path.join(dataDir, "workflow.json");
  return {
    dataDir,
    workflowPath,
    async load() {
      try {
        const text = (await fs.readFile(workflowPath, "utf8")).replace(/^\uFEFF/, "");
        const parsed = JSON.parse(text);
        const workflow = normalizeWorkflow(parsed);
        const stat = await fs.stat(workflowPath);
        return { workflow, savedAt: stat.mtime.toISOString(), isDefault: false };
      } catch (error) {
        if (error?.code === "ENOENT") {
          return { workflow: defaultWorkflow(), savedAt: null, isDefault: true };
        }
        try {
          const stamp = (/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-");
          await fs.rename(workflowPath, path.join(dataDir, `workflow.invalid-${stamp}.json`));
        } catch {
        }
        const reason = error instanceof StudioValidationError ? error.message : error instanceof Error ? error.message : String(error);
        return {
          workflow: defaultWorkflow(),
          savedAt: null,
          isDefault: true,
          warning: `\u5DF2\u4FDD\u5B58\u7684\u5DE5\u4F5C\u6D41\u65E0\u6CD5\u8BFB\u53D6\uFF0C\u5DF2\u56DE\u9000\u5230\u9ED8\u8BA4\u6A21\u677F\uFF1A${reason}`
        };
      }
    },
    async save(rawWorkflow) {
      const workflow = normalizeWorkflow(rawWorkflow);
      await fs.mkdir(dataDir, { recursive: true });
      const savedAt = (/* @__PURE__ */ new Date()).toISOString();
      const tmpPath = path.join(dataDir, `workflow.${process.pid}.${Date.now()}.tmp`);
      const text = JSON.stringify(workflow, null, 2);
      await fs.writeFile(tmpPath, text, "utf8");
      await fs.rename(tmpPath, workflowPath);
      return { savedAt };
    }
  };
}

// ../分区2/dsh-plugins/dsh-dify-studio/src/host/code-node.ts
var RESULT_MARKER = "\n__DIFY_STUDIO_RESULT__";
var MAX_STDOUT_BYTES = 2 * 1024 * 1024;
var MAX_STDERR_BYTES = 512 * 1024;
var MAX_CODE_TIMEOUT_MS = 6e4;
var DEFAULT_CODE_TIMEOUT_MS = 15e3;
function objectService(value) {
  return value !== null && typeof value === "object" ? value : void 0;
}
function clampTimeout(value, fallback) {
  if (typeof value !== "number" || !Number.isFinite(value)) return fallback;
  return Math.min(MAX_CODE_TIMEOUT_MS, Math.max(1e3, Math.floor(value)));
}
async function exists(file) {
  try {
    await fs2.access(file);
    return true;
  } catch {
    return false;
  }
}
async function runtimeCandidates() {
  const home = os2.homedir();
  const dshHome = process.env.DSH_HOME || path2.join(home, ".dsh");
  const runtimesRoot = path2.join(dshHome, "dsh-runtimes");
  const python = [];
  const node = [];
  try {
    for (const runtime of await fs2.readdir(runtimesRoot)) {
      const deps = path2.join(runtimesRoot, runtime, "dependencies");
      if (process.platform === "win32") {
        python.push(path2.join(deps, "python", "python.exe"));
        node.push(path2.join(deps, "node", "bin", "node.exe"));
      } else {
        python.push(path2.join(deps, "python", "bin", "python3"), path2.join(deps, "python", "bin", "python"));
        node.push(path2.join(deps, "node", "bin", "node"));
      }
    }
  } catch {
  }
  return { python, node };
}
async function resolveRuntime(ctx, kind, config) {
  const subprocess = objectService(ctx.get("subprocess"));
  const candidates = [];
  if (kind === "python") {
    if (config.pythonPath) candidates.push(config.pythonPath);
    if (process.env.DIFY_STUDIO_PYTHON) candidates.push(process.env.DIFY_STUDIO_PYTHON);
    candidates.push(...(await runtimeCandidates()).python);
  } else {
    if (config.nodePath) candidates.push(config.nodePath);
    if (process.env.DIFY_STUDIO_NODE) candidates.push(process.env.DIFY_STUDIO_NODE);
    candidates.push(...(await runtimeCandidates()).node);
  }
  for (const candidate of candidates) {
    if (candidate && await exists(candidate)) return { executable: path2.resolve(candidate), env: {} };
  }
  const bareNames = kind === "python" ? process.platform === "win32" ? ["python", "python3"] : ["python3", "python"] : ["node"];
  for (const name2 of bareNames) {
    try {
      const resolved = await subprocess?.resolveExecutable?.(name2);
      if (resolved) return { executable: resolved, env: {} };
    } catch {
    }
  }
  if (kind === "javascript" && process.versions.electron && process.execPath) {
    return { executable: process.execPath, env: { ELECTRON_RUN_AS_NODE: "1" } };
  }
  throw new StudioError(
    kind === "python" ? "\u672A\u627E\u5230\u53EF\u7528\u7684 Python \u8FD0\u884C\u65F6\uFF08\u53EF\u914D\u7F6E pythonPath\uFF0C\u6216\u4F7F\u7528 DSH \u81EA\u5E26 runtime\uFF09" : "\u672A\u627E\u5230\u53EF\u7528\u7684 Node.js \u8FD0\u884C\u65F6\uFF08\u53EF\u914D\u7F6E nodePath\uFF09",
    "CODE_RUNTIME_UNAVAILABLE",
    503
  );
}
function childEnvironment(extra = {}) {
  const allowed = /* @__PURE__ */ new Set([
    "PATH",
    "SYSTEMROOT",
    "SYSTEMDRIVE",
    "COMSPEC",
    "PATHEXT",
    "TEMP",
    "TMP",
    "HOME",
    "USERPROFILE",
    "APPDATA",
    "LOCALAPPDATA",
    "LANG",
    "LC_ALL",
    "LC_CTYPE",
    "PROGRAMDATA",
    "WINDIR",
    "OS"
  ]);
  const env = {};
  for (const [key, value] of Object.entries(process.env)) {
    if (typeof value === "string" && allowed.has(key.toUpperCase())) env[key] = value;
  }
  return {
    ...env,
    PYTHONIOENCODING: "utf-8",
    PYTHONUTF8: "1",
    PYTHONDONTWRITEBYTECODE: "1",
    PYTHONNOUSERSITE: "1",
    ...extra
  };
}
function pythonScript(code) {
  return [
    "import json, sys",
    "",
    code,
    "",
    "def __dify_studio_main__():",
    "    raw = sys.stdin.read()",
    "    payload = json.loads(raw) if raw.strip() else {}",
    "    result = main(payload)",
    '    sys.stdout.write("\\n__DIFY_STUDIO_RESULT__" + json.dumps(result, ensure_ascii=False) + "\\n")',
    "",
    'if __name__ == "__main__":',
    "    __dify_studio_main__()",
    ""
  ].join("\n");
}
function javascriptScript(code) {
  return [
    code,
    "",
    ";(async () => {",
    '  const fs = require("node:fs");',
    '  const raw = fs.readFileSync(0, "utf8");',
    "  const inputs = raw.trim() ? JSON.parse(raw) : {};",
    "  const result = await main(inputs);",
    '  process.stdout.write("\\n__DIFY_STUDIO_RESULT__" + JSON.stringify(result) + "\\n");',
    "})().catch((error) => {",
    "  console.error(error && error.stack ? error.stack : String(error));",
    "  process.exit(1);",
    "});",
    ""
  ].join("\n");
}
function tail(text, max = 3e3) {
  return text.length > max ? text.slice(text.length - max) : text;
}
function normalizeResult(raw) {
  if (raw === null || raw === void 0) return { text: "", fields: {} };
  if (typeof raw === "string") return { text: raw, fields: {} };
  if (typeof raw === "number" || typeof raw === "boolean") return { text: String(raw), fields: {} };
  if (Array.isArray(raw)) {
    const json = JSON.stringify(raw);
    return { text: json, fields: { value: json } };
  }
  if (typeof raw === "object") {
    const record = raw;
    const fields = {};
    for (const [key, value] of Object.entries(record)) {
      if (typeof value === "string") fields[key] = value;
      else if (value === null || value === void 0) fields[key] = "";
      else if (typeof value === "object") fields[key] = JSON.stringify(value);
      else fields[key] = String(value);
    }
    let text = "";
    for (const key of ["text", "output", "result"]) {
      const value = record[key];
      if (typeof value === "string") {
        text = value;
        break;
      }
    }
    if (text === "") text = fields.text ?? JSON.stringify(record);
    return { text, fields };
  }
  return { text: String(raw), fields: {} };
}
async function executeCode(options) {
  const sandbox = objectService(options.ctx.get("sandbox"));
  const subprocess = objectService(options.ctx.get("subprocess"));
  if (!sandbox || typeof sandbox.confine !== "function") {
    throw new StudioError("DSH \u6C99\u7BB1\u670D\u52A1\u4E0D\u53EF\u7528\uFF0C\u4EE3\u7801\u8282\u70B9\u5DF2\u62D2\u7EDD\u6267\u884C\uFF08\u4E0D\u4F1A\u65E0\u6C99\u7BB1\u8FD0\u884C\uFF09", "CODE_SANDBOX_UNAVAILABLE", 503);
  }
  if (!subprocess || typeof subprocess.spawn !== "function") {
    throw new StudioError("DSH \u5B50\u8FDB\u7A0B\u670D\u52A1\u4E0D\u53EF\u7528\uFF0C\u4EE3\u7801\u8282\u70B9\u65E0\u6CD5\u6267\u884C", "CODE_SUBPROCESS_UNAVAILABLE", 503);
  }
  const code = typeof options.code === "string" ? options.code : "";
  if (code.trim() === "") throw new StudioError("\u4EE3\u7801\u8282\u70B9\u7F3A\u5C11\u4EE3\u7801", "CODE_EMPTY", 400);
  const runtime = await resolveRuntime(options.ctx, options.language, options.config);
  const dataDir = resolveDataDir(options.config);
  const runDir = path2.join(dataDir, "code-runs", `run-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`);
  const scriptPath = path2.join(runDir, options.language === "python" ? "main.py" : "main.cjs");
  const timeoutMs = clampTimeout(options.config.codeTimeoutMs, DEFAULT_CODE_TIMEOUT_MS);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  let handle;
  try {
    await fs2.mkdir(runDir, { recursive: true });
    const script = options.language === "python" ? pythonScript(code) : javascriptScript(code);
    await fs2.writeFile(scriptPath, script, "utf8");
    const inputJson = JSON.stringify({ input: options.input, vars: options.variables, nodes: options.outputs });
    let workspaceRoot = dataDir;
    try {
      const policyService = objectService(options.ctx.get("sandboxPolicy"));
      const resolved = policyService?.resolve?.();
      if (resolved && typeof resolved.workspaceRoot === "string" && resolved.workspaceRoot !== "") workspaceRoot = resolved.workspaceRoot;
    } catch {
    }
    await fs2.mkdir(workspaceRoot, { recursive: true }).catch(() => {
    });
    let confinedArgv;
    try {
      const confined = await sandbox.confine([runtime.executable, scriptPath], { mode: "read-only", workspaceRoot }, controller.signal);
      confinedArgv = confined.argv;
    } catch (error) {
      if (controller.signal.aborted) throw new StudioError("\u4EE3\u7801\u6267\u884C\u8D85\u65F6", "CODE_TIMEOUT", 504);
      const message = error instanceof Error ? error.message : String(error);
      throw new StudioError(`\u4EE3\u7801\u6C99\u7BB1\u4E0D\u53EF\u7528\u6216\u62D2\u7EDD\u6267\u884C\uFF1A${message}`, "CODE_SANDBOX_UNAVAILABLE", 503);
    }
    try {
      handle = subprocess.spawn({
        argv: confinedArgv,
        cwd: runDir,
        stdio: {
          stdin: { data: inputJson },
          stdout: { maxBytes: MAX_STDOUT_BYTES, spill: { maxBytes: MAX_STDOUT_BYTES * 2 } },
          stderr: { maxBytes: MAX_STDERR_BYTES, spill: { maxBytes: MAX_STDERR_BYTES * 2 } }
        },
        graceMs: 1e3,
        signal: controller.signal,
        env: childEnvironment(runtime.env)
      });
    } catch (error) {
      if (controller.signal.aborted) throw new StudioError("\u4EE3\u7801\u6267\u884C\u8D85\u65F6", "CODE_TIMEOUT", 504);
      const message = error instanceof Error ? error.message : String(error);
      throw new StudioError(`\u4EE3\u7801\u8FDB\u7A0B\u542F\u52A8\u5931\u8D25\uFF1A${message}`, "CODE_SPAWN_FAILED", 503);
    }
    let outcome;
    try {
      outcome = await handle.done;
    } catch (error) {
      if (controller.signal.aborted) throw new StudioError("\u4EE3\u7801\u6267\u884C\u8D85\u65F6", "CODE_TIMEOUT", 504);
      const message = error instanceof Error ? error.message : String(error);
      throw new StudioError(`\u4EE3\u7801\u8FDB\u7A0B\u6267\u884C\u5931\u8D25\uFF1A${message}`, "CODE_EXECUTION_FAILED", 502);
    }
    if (controller.signal.aborted) throw new StudioError("\u4EE3\u7801\u6267\u884C\u8D85\u65F6", "CODE_TIMEOUT", 504);
    const stdout = handle.collected?.stdout?.readFrom(0)?.text ?? "";
    const stderr = handle.collected?.stderr?.readFrom(0)?.text ?? "";
    if (outcome.exitCode !== 0 || outcome.signal !== null) {
      const detail = tail(stderr.trim() || stdout.trim() || "\u65E0\u8F93\u51FA");
      throw new StudioError(`\u4EE3\u7801\u6267\u884C\u5931\u8D25\uFF08exit=${String(outcome.exitCode)}\uFF09\uFF1A${detail}`, "CODE_EXECUTION_FAILED", 400);
    }
    const markerIndex = stdout.lastIndexOf(RESULT_MARKER);
    if (markerIndex === -1) {
      const detail = tail(stderr.trim() || stdout.trim() || "\u65E0\u8F93\u51FA");
      throw new StudioError(`\u4EE3\u7801\u6CA1\u6709\u8FD4\u56DE\u7ED3\u679C\uFF08\u9700\u5B9A\u4E49 main(inputs) \u5E76\u8FD4\u56DE\u53EF JSON \u5E8F\u5217\u5316\u7684\u503C\uFF09\uFF1A${detail}`, "CODE_NO_RESULT", 400);
    }
    const resultText = stdout.slice(markerIndex + RESULT_MARKER.length).trim();
    let parsed;
    try {
      parsed = JSON.parse(resultText);
    } catch {
      throw new StudioError(`\u4EE3\u7801\u8FD4\u56DE\u7684\u7ED3\u679C\u4E0D\u662F\u5408\u6CD5 JSON\uFF1A${tail(resultText, 500)}`, "CODE_INVALID_RESULT", 400);
    }
    return normalizeResult(parsed);
  } finally {
    clearTimeout(timer);
    if (handle && controller.signal.aborted) {
      try {
        handle.terminate?.();
      } catch {
      }
    }
    try {
      await fs2.rm(runDir, { recursive: true, force: true });
    } catch {
    }
  }
}

// ../分区2/dsh-plugins/dsh-dify-studio/src/host/http-node.ts
import { lookup } from "node:dns/promises";
import { isIP } from "node:net";

// ../分区2/dsh-plugins/dsh-dify-studio/src/host/template.ts
function resolveTemplate(template, context) {
  if (typeof template !== "string" || template === "") return "";
  return template.replace(/\{\{\s*([^{}]+?)\s*\}\}/g, (match, rawToken) => {
    const token = rawToken.trim();
    if (token === "input") return context.input;
    if (token.length >= 2 && token.startsWith("#") && token.endsWith("#")) {
      return resolveReference(token.slice(1, -1).trim(), context);
    }
    return match;
  });
}
function resolveReference(reference, context) {
  const parts = reference.split(".").map((part) => part.trim()).filter((part) => part !== "");
  if (parts.length === 0) throw new StudioError("\u7A7A\u7684\u53D8\u91CF\u5F15\u7528\uFF1A{{##}}", "VARIABLE_NOT_FOUND", 400);
  if (parts[0] === "vars") {
    const name2 = parts.slice(1).join(".");
    if (name2 === "") throw new StudioError("\u53D8\u91CF\u5F15\u7528\u7F3A\u5C11\u540D\u79F0\uFF1A{{#vars.#}}", "VARIABLE_NOT_FOUND", 400);
    if (Object.prototype.hasOwnProperty.call(context.variables, name2)) return context.variables[name2];
    throw new StudioError(`\u53D8\u91CF\u672A\u5B9A\u4E49\u6216\u5C1A\u672A\u8D4B\u503C\uFF1A{{#vars.${name2}#}}`, "VARIABLE_NOT_FOUND", 400);
  }
  let nodeId;
  let field;
  if (parts[0] === "nodes") {
    nodeId = parts[1] ?? "";
    field = parts.slice(2).join(".") || "text";
  } else {
    nodeId = parts[0] ?? "";
    field = parts.slice(1).join(".") || "text";
  }
  if (!nodeId) throw new StudioError(`\u8282\u70B9\u5F15\u7528\u7F3A\u5C11 id\uFF1A{{#${reference}#}}`, "VARIABLE_NOT_FOUND", 400);
  const output = context.outputs[nodeId];
  if (!output) {
    throw new StudioError(`\u5F15\u7528\u7684\u8282\u70B9\u5C1A\u672A\u6267\u884C\u6216\u4E0D\u5B58\u5728\uFF1A{{#${reference}#}}`, "VARIABLE_NOT_FOUND", 400);
  }
  if (!Object.prototype.hasOwnProperty.call(output, field)) {
    throw new StudioError(`\u8282\u70B9 ${nodeId} \u6CA1\u6709\u8F93\u51FA\u5B57\u6BB5 ${field}\uFF1A{{#${reference}#}}`, "VARIABLE_NOT_FOUND", 400);
  }
  return output[field];
}
function compareValues(left, operator, right) {
  switch (operator) {
    case "equals":
      return left === right;
    case "notEquals":
      return left !== right;
    case "contains":
      return left.includes(right);
    case "notContains":
      return !left.includes(right);
    case "startsWith":
      return left.startsWith(right);
    case "endsWith":
      return left.endsWith(right);
    case "isEmpty":
      return left.trim() === "";
    case "isNotEmpty":
      return left.trim() !== "";
    case "gt":
    case "lt":
    case "gte":
    case "lte": {
      const a = Number(left);
      const b = Number(right);
      if (!Number.isFinite(a) || !Number.isFinite(b) || left.trim() === "" || right.trim() === "") return false;
      if (operator === "gt") return a > b;
      if (operator === "lt") return a < b;
      if (operator === "gte") return a >= b;
      return a <= b;
    }
    default:
      return false;
  }
}

// ../分区2/dsh-plugins/dsh-dify-studio/src/host/http-node.ts
var MAX_RESPONSE_CHARS = 2e5;
var DEFAULT_HTTP_TIMEOUT_MS = 3e4;
var MAX_HTTP_TIMEOUT_MS = 12e4;
var FORBIDDEN_HEADERS = /* @__PURE__ */ new Set([
  "host",
  "content-length",
  "connection",
  "transfer-encoding",
  "upgrade",
  "keep-alive",
  "proxy-authenticate",
  "proxy-authorization",
  "proxy-connection",
  "te",
  "trailer"
]);
var HEADER_NAME2 = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
function isPrivateV4(ip) {
  const parts = ip.split(".").map((part) => Number(part));
  if (parts.length !== 4 || parts.some((part) => !Number.isInteger(part) || part < 0 || part > 255)) return true;
  const [a, b, c] = parts;
  if (a === 0 || a === 10 || a === 127) return true;
  if (a === 100 && b >= 64 && b <= 127) return true;
  if (a === 169 && b === 254) return true;
  if (a === 172 && b >= 16 && b <= 31) return true;
  if (a === 192 && b === 168) return true;
  if (a === 192 && b === 0 && c === 0) return true;
  if (a === 192 && b === 0 && c === 2) return true;
  if (a === 198 && (b === 18 || b === 19)) return true;
  if (a === 198 && b === 51 && c === 100) return true;
  if (a === 203 && b === 0 && c === 113) return true;
  if (a >= 224) return true;
  return false;
}
function isPrivateAddress(ip) {
  const family = isIP(ip);
  if (family === 4) return isPrivateV4(ip);
  if (family !== 6) return true;
  const lower = ip.toLowerCase();
  if (lower === "::" || lower === "::1") return true;
  if (lower.startsWith("::ffff:")) {
    const rest = lower.slice(7);
    if (isIP(rest) === 4) return isPrivateV4(rest);
    const groups2 = lower.split(":");
    const lastTwo = groups2.slice(-2);
    if (lastTwo.length === 2 && /^[0-9a-f]{1,4}$/.test(lastTwo[0]) && /^[0-9a-f]{1,4}$/.test(lastTwo[1])) {
      const hi = parseInt(lastTwo[0], 16);
      const lo = parseInt(lastTwo[1], 16);
      return isPrivateV4(`${hi >> 8}.${hi & 255}.${lo >> 8}.${lo & 255}`);
    }
    return true;
  }
  const groups = lower.split(":");
  const first = parseInt(groups[0] || "0", 16);
  if (Number.isNaN(first)) return true;
  if ((first & 65024) === 64512) return true;
  if ((first & 65472) === 65152) return true;
  if ((first & 65280) === 65280) return true;
  if (lower.startsWith("2001:db8:")) return true;
  if (lower.startsWith("64:ff9b:")) return true;
  if (lower.startsWith("100::")) return true;
  return false;
}
async function assertPublicUrl(rawUrl) {
  let url;
  try {
    url = new URL(rawUrl);
  } catch {
    throw new StudioError(`HTTP URL \u4E0D\u5408\u6CD5\uFF1A${rawUrl}`, "HTTP_INVALID_URL", 400);
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new StudioError(`HTTP \u8282\u70B9\u4EC5\u652F\u6301 http/https\uFF1A${url.protocol}`, "HTTP_INVALID_URL", 400);
  }
  if (url.username !== "" || url.password !== "") {
    throw new StudioError("HTTP URL \u4E0D\u5141\u8BB8\u5305\u542B\u7528\u6237\u540D/\u5BC6\u7801\uFF0C\u8BF7\u6539\u7528 Authorization Header", "HTTP_INVALID_URL", 400);
  }
  const host = url.hostname.replace(/^\[|\]$/g, "");
  if (host === "") throw new StudioError("HTTP URL \u7F3A\u5C11\u4E3B\u673A\u540D", "HTTP_INVALID_URL", 400);
  const lowerHost = host.toLowerCase();
  if (lowerHost === "localhost" || lowerHost.endsWith(".localhost") || lowerHost.endsWith(".local") || lowerHost.endsWith(".internal")) {
    throw new StudioError(`HTTP \u8282\u70B9\u7981\u6B62\u8BBF\u95EE\u672C\u673A/\u5185\u7F51\u5730\u5740\uFF1A${host}`, "HTTP_BLOCKED_PRIVATE_NETWORK", 400);
  }
  let addresses;
  if (isIP(host) !== 0) {
    addresses = [host];
  } else {
    try {
      const resolved = await lookup(host, { all: true, verbatim: true });
      addresses = resolved.map((entry) => entry.address);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      throw new StudioError(`HTTP DNS \u89E3\u6790\u5931\u8D25\uFF1A${host}\uFF08${message}\uFF09`, "HTTP_DNS_FAILED", 502);
    }
  }
  if (addresses.length === 0) throw new StudioError(`HTTP DNS \u672A\u8FD4\u56DE\u5730\u5740\uFF1A${host}`, "HTTP_DNS_FAILED", 502);
  for (const address of addresses) {
    if (isPrivateAddress(address)) {
      throw new StudioError(`HTTP \u8282\u70B9\u7981\u6B62\u8BBF\u95EE\u672C\u673A/\u5185\u7F51\u5730\u5740\uFF1A${host} (${address})`, "HTTP_BLOCKED_PRIVATE_NETWORK", 400);
    }
  }
  return url;
}
function clampHttpTimeout(value, configValue) {
  const raw = typeof value === "number" && Number.isFinite(value) ? value : configValue;
  if (typeof raw !== "number" || !Number.isFinite(raw)) return DEFAULT_HTTP_TIMEOUT_MS;
  return Math.min(MAX_HTTP_TIMEOUT_MS, Math.max(1e3, Math.floor(raw)));
}
function headerText(headers, context) {
  const out = {};
  let total = 0;
  for (const header of headers) {
    const name2 = (header.name ?? "").trim();
    if (!name2) continue;
    if (!HEADER_NAME2.test(name2)) throw new StudioError(`HTTP Header \u540D\u4E0D\u5408\u6CD5\uFF1A${name2}`, "HTTP_INVALID_HEADER", 400);
    if (FORBIDDEN_HEADERS.has(name2.toLowerCase())) continue;
    const value = resolveTemplate(header.value ?? "", context);
    total += name2.length + value.length;
    if (total > 32e3) throw new StudioError("HTTP Header \u603B\u957F\u5EA6\u8FC7\u5927", "HTTP_INVALID_HEADER", 400);
    out[name2] = value;
  }
  return out;
}
async function executeHttp(options) {
  const context = { input: options.input, variables: options.variables, outputs: options.outputs };
  const renderedUrl = resolveTemplate(options.url ?? "", context).trim();
  if (renderedUrl === "") throw new StudioError("HTTP \u8282\u70B9\u7F3A\u5C11 URL", "HTTP_INVALID_URL", 400);
  const methodRaw = String(options.method ?? "GET").toUpperCase();
  if (!HTTP_METHODS.includes(methodRaw)) {
    throw new StudioError(`\u4E0D\u652F\u6301\u7684 HTTP \u65B9\u6CD5\uFF1A${methodRaw}`, "HTTP_INVALID_METHOD", 400);
  }
  const method = methodRaw;
  const url = await assertPublicUrl(renderedUrl);
  const headers = headerText(Array.isArray(options.headers) ? options.headers : [], context);
  const hasHeader = (name2) => Object.keys(headers).some((key) => key.toLowerCase() === name2.toLowerCase());
  let body;
  if (method !== "GET" && method !== "HEAD") {
    body = resolveTemplate(options.body ?? "", context);
    if (body.trim() === "") body = void 0;
    if (body !== void 0 && !hasHeader("content-type")) {
      headers["Content-Type"] = body.trim().startsWith("{") || body.trim().startsWith("[") ? "application/json" : "text/plain; charset=utf-8";
    }
  }
  const timeoutMs = clampHttpTimeout(options.timeoutMs, options.config.httpTimeoutMs);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  let response;
  try {
    response = await fetch(url, {
      method,
      headers,
      ...body !== void 0 ? { body } : {},
      redirect: "manual",
      signal: controller.signal
    });
  } catch (error) {
    if (controller.signal.aborted) throw new StudioError("HTTP \u8BF7\u6C42\u8D85\u65F6", "HTTP_TIMEOUT", 504);
    const cause = error?.cause;
    const message = cause?.message || (error instanceof Error ? error.message : String(error));
    throw new StudioError(`HTTP \u8BF7\u6C42\u5931\u8D25\uFF1A${message}`, "HTTP_REQUEST_FAILED", 502);
  } finally {
    clearTimeout(timer);
  }
  let text = "";
  try {
    text = await response.text();
  } catch {
    text = "";
  }
  const truncated = text.length > MAX_RESPONSE_CHARS;
  if (truncated) text = text.slice(0, MAX_RESPONSE_CHARS);
  const fields = {
    status: String(response.status),
    ok: String(response.ok)
  };
  const contentType = response.headers.get("content-type");
  if (contentType) fields.contentType = contentType;
  const location = response.headers.get("location");
  if (location) fields.location = location;
  if (truncated) fields.truncated = "true";
  return { text, fields };
}

// ../分区2/dsh-plugins/dsh-dify-studio/src/host/nodes.ts
function templateContext(exec) {
  return { input: exec.input, variables: exec.variables, outputs: exec.outputs };
}
var executors = {
  async start(exec) {
    return { text: exec.input, fields: { input: exec.input } };
  },
  async end(exec) {
    return { text: exec.input };
  },
  async llm(exec) {
    const data = exec.node.data;
    const context = templateContext(exec);
    const promptSource = typeof data.prompt === "string" && data.prompt.trim() !== "" ? data.prompt : "{{input}}";
    const promptText = resolveTemplate(promptSource, context);
    const systemPrompt = typeof data.systemPrompt === "string" && data.systemPrompt.trim() !== "" ? resolveTemplate(data.systemPrompt, context) : void 0;
    const result = await callModel(exec.ctx, exec.config, {
      ...systemPrompt !== void 0 ? { systemPrompt } : {},
      userText: promptText,
      ...data.provider ? { provider: data.provider } : {},
      ...data.model ? { model: data.model } : {},
      ...data.reasoningEffort ? { reasoningEffort: data.reasoningEffort } : {},
      ...typeof data.temperature === "number" ? { temperature: data.temperature } : {}
    });
    return {
      text: result.text,
      ...result.usage ? { usage: result.usage } : {},
      provider: result.provider,
      model: result.model
    };
  },
  async "template-transform"(exec) {
    const source = typeof exec.node.data.template === "string" ? exec.node.data.template : "{{input}}";
    return { text: resolveTemplate(source, templateContext(exec)) };
  },
  async "if-else"(exec) {
    const data = exec.node.data;
    const conditions = Array.isArray(data.conditions) ? data.conditions : [];
    if (conditions.length === 0) {
      throw new StudioError("\u6761\u4EF6\u5206\u652F\u81F3\u5C11\u9700\u8981\u4E00\u4E2A\u6761\u4EF6", "INVALID_CONDITION", 400);
    }
    const context = templateContext(exec);
    const results = conditions.map((condition) => {
      const left = resolveTemplate(condition.left ?? "", context);
      const right = resolveTemplate(condition.right ?? "", context);
      return compareValues(left, condition.operator, right);
    });
    const passed = data.logic === "or" ? results.some(Boolean) : results.every(Boolean);
    return { text: exec.input, branch: passed, fields: { result: passed ? "true" : "false" } };
  },
  async "variable-assigner"(exec) {
    const assignments = Array.isArray(exec.node.data.assignments) ? exec.node.data.assignments : [];
    for (const assignment of assignments) {
      const value = resolveTemplate(assignment.value ?? "", templateContext(exec));
      exec.variables[assignment.name] = value;
    }
    return { text: exec.input };
  },
  async code(exec) {
    const data = exec.node.data;
    const result = await executeCode({
      ctx: exec.ctx,
      config: exec.config,
      code: data.code ?? "",
      language: data.language === "javascript" ? "javascript" : "python",
      input: exec.input,
      variables: exec.variables,
      outputs: exec.outputs
    });
    return { text: result.text, fields: result.fields };
  },
  async http(exec) {
    const data = exec.node.data;
    const result = await executeHttp({
      method: data.method ?? "GET",
      url: data.url ?? "",
      headers: data.headers ?? [],
      body: data.body ?? "",
      ...typeof data.timeoutMs === "number" ? { timeoutMs: data.timeoutMs } : {},
      input: exec.input,
      variables: exec.variables,
      outputs: exec.outputs,
      config: exec.config
    });
    return { text: result.text, fields: result.fields };
  }
};
async function executeNode(kind, exec) {
  const executor = executors[kind];
  if (!executor) throw new StudioError(`\u4E0D\u652F\u6301\u7684\u8282\u70B9\u7C7B\u578B\uFF1A${String(kind)}`, "UNSUPPORTED_NODE", 400);
  return executor(exec);
}

// ../分区2/dsh-plugins/dsh-dify-studio/src/host/engine.ts
function invalid(message) {
  return new StudioError(message, "INVALID_GRAPH", 400);
}
function edgeHandle(edge) {
  return typeof edge.sourceHandle === "string" && edge.sourceHandle !== "" ? edge.sourceHandle : "out";
}
function requireOutgoing(index, node, handle) {
  const edges = (index.outgoing.get(node.id) ?? []).filter((edge) => edgeHandle(edge) === handle);
  if (edges.length !== 1) {
    throw invalid(`\u8282\u70B9\u300C${node.data.title}\u300D\u9700\u8981\u6070\u597D\u4E00\u6761\u300C${handle}\u300D\u51FA\u7EBF\uFF0C\u5F53\u524D ${edges.length} \u6761`);
  }
  return edges[0];
}
function buildIndex(workflow) {
  const nodes = workflow.workflow.graph.nodes;
  const edges = workflow.workflow.graph.edges;
  const byId = /* @__PURE__ */ new Map();
  for (const node of nodes) {
    if (byId.has(node.id)) throw invalid(`\u8282\u70B9 id \u91CD\u590D\uFF1A${node.id}`);
    byId.set(node.id, node);
  }
  const starts = nodes.filter((node) => node.type === "start");
  const ends = nodes.filter((node) => node.type === "end");
  if (starts.length !== 1) throw invalid("\u5DE5\u4F5C\u6D41\u5FC5\u987B\u6070\u597D\u6709\u4E00\u4E2A\u300C\u5F00\u59CB\u300D\u8282\u70B9");
  if (ends.length !== 1) throw invalid("\u5DE5\u4F5C\u6D41\u5FC5\u987B\u6070\u597D\u6709\u4E00\u4E2A\u300C\u7ED3\u675F\u300D\u8282\u70B9");
  const start = starts[0];
  const end = ends[0];
  const outgoing = /* @__PURE__ */ new Map();
  const incoming = /* @__PURE__ */ new Map();
  for (const edge of edges) {
    const source = byId.get(edge.source);
    const target = byId.get(edge.target);
    if (!source || !target) throw invalid(`\u8FDE\u7EBF\u5F15\u7528\u4E86\u4E0D\u5B58\u5728\u7684\u8282\u70B9\uFF1A${edge.source} \u2192 ${edge.target}`);
    if (edge.source === edge.target) throw invalid("\u4E0D\u5141\u8BB8\u81EA\u73AF\u8FDE\u7EBF");
    if (source.type === "end") throw invalid("\u300C\u7ED3\u675F\u300D\u8282\u70B9\u4E0D\u80FD\u6709\u51FA\u7EBF");
    const validTargetHandle = edge.targetHandle === null || edge.targetHandle === void 0 || edge.targetHandle === "" || edge.targetHandle === "in";
    if (!validTargetHandle) throw invalid(`\u4E0D\u652F\u6301\u7684\u5165\u7EBF\u53E5\u67C4\uFF1A${String(edge.targetHandle)}`);
    if (source.type === "if-else") {
      if (edge.sourceHandle !== "true" && edge.sourceHandle !== "false") {
        throw invalid(`\u6761\u4EF6\u5206\u652F\u300C${source.data.title}\u300D\u7684\u51FA\u7EBF\u5FC5\u987B\u6765\u81EA true \u6216 false \u51FA\u53E3`);
      }
    } else {
      const handle = edgeHandle(edge);
      if (handle !== "out") throw invalid(`\u8282\u70B9\u300C${source.data.title}\u300D\u4E0D\u652F\u6301\u540D\u4E3A\u300C${handle}\u300D\u7684\u51FA\u7EBF`);
    }
    outgoing.set(edge.source, [...outgoing.get(edge.source) ?? [], edge]);
    incoming.set(edge.target, [...incoming.get(edge.target) ?? [], edge]);
  }
  for (const node of nodes) {
    const inEdges = incoming.get(node.id) ?? [];
    if (node.type === "start") {
      if (inEdges.length !== 0) throw invalid("\u300C\u5F00\u59CB\u300D\u8282\u70B9\u4E0D\u80FD\u6709\u5165\u7EBF");
      requireOutgoing({ byId, outgoing, incoming, start, end }, node, "out");
    } else if (node.type === "end") {
      if (inEdges.length === 0) throw invalid("\u300C\u7ED3\u675F\u300D\u8282\u70B9\u81F3\u5C11\u9700\u8981\u4E00\u6761\u5165\u7EBF");
    } else if (node.type === "if-else") {
      if (inEdges.length === 0) throw invalid(`\u8282\u70B9\u300C${node.data.title}\u300D\u7F3A\u5C11\u5165\u7EBF`);
      requireOutgoing({ byId, outgoing, incoming, start, end }, node, "true");
      requireOutgoing({ byId, outgoing, incoming, start, end }, node, "false");
    } else {
      if (inEdges.length === 0) throw invalid(`\u8282\u70B9\u300C${node.data.title}\u300D\u7F3A\u5C11\u5165\u7EBF`);
      requireOutgoing({ byId, outgoing, incoming, start, end }, node, "out");
    }
  }
  const reachable = /* @__PURE__ */ new Set();
  const queue = [start.id];
  while (queue.length > 0) {
    const id = queue.shift();
    if (reachable.has(id)) continue;
    reachable.add(id);
    for (const edge of outgoing.get(id) ?? []) queue.push(edge.target);
  }
  for (const node of nodes) {
    if (!reachable.has(node.id)) throw invalid(`\u8282\u70B9\u300C${node.data.title}\u300D\u4ECE\u300C\u5F00\u59CB\u300D\u4E0D\u53EF\u8FBE`);
  }
  const color = /* @__PURE__ */ new Map();
  const visit = (id) => {
    color.set(id, 1);
    for (const edge of outgoing.get(id) ?? []) {
      const state = color.get(edge.target) ?? 0;
      if (state === 1) throw invalid("\u5DE5\u4F5C\u6D41\u5B58\u5728\u73AF");
      if (state === 0) visit(edge.target);
    }
    color.set(id, 2);
  };
  visit(start.id);
  return { byId, outgoing, incoming, start, end };
}
async function runWorkflow(ctx, config, workflow, requestedInput) {
  let index;
  try {
    index = buildIndex(workflow);
  } catch (error) {
    if (error instanceof StudioError) throw error;
    throw invalid(error instanceof Error ? error.message : String(error));
  }
  let current = index.start;
  let input = typeof requestedInput === "string" ? requestedInput : index.start.data.input ?? "";
  const outputs = {};
  const variables = {};
  const steps = [];
  const visited = /* @__PURE__ */ new Set();
  let inputTokens = 0;
  let outputTokens = 0;
  let totalTokens = 0;
  let hasUsage = false;
  while (current) {
    if (visited.has(current.id)) throw invalid("\u5DE5\u4F5C\u6D41\u5B58\u5728\u73AF");
    visited.add(current.id);
    const node = current;
    const startedAt = Date.now();
    let outcome;
    try {
      outcome = await executeNode(node.type, { node, input, variables, outputs, config, ctx });
    } catch (error) {
      if (error instanceof StudioError) {
        throw new StudioError(`\u8282\u70B9\u300C${node.data.title}\u300D\u5931\u8D25\uFF1A${error.message}`, error.code, error.status);
      }
      const message = error instanceof Error ? error.message : String(error);
      throw new StudioError(`\u8282\u70B9\u300C${node.data.title}\u300D\u5931\u8D25\uFF1A${message}`, "NODE_ERROR", 500);
    }
    const ms = Date.now() - startedAt;
    outputs[node.id] = { text: outcome.text, ...outcome.fields ?? {} };
    const step = {
      nodeId: node.id,
      nodeType: node.type,
      title: node.data.title,
      input,
      output: outcome.text,
      ms
    };
    if (typeof outcome.branch === "boolean") step.branch = outcome.branch ? "true" : "false";
    if (outcome.fields && Object.keys(outcome.fields).length > 0) step.fields = { ...outcome.fields };
    if (outcome.provider) step.provider = outcome.provider;
    if (outcome.model) step.model = outcome.model;
    steps.push(step);
    if (outcome.usage) {
      hasUsage = true;
      inputTokens += outcome.usage.inputTokens ?? 0;
      outputTokens += outcome.usage.outputTokens ?? 0;
      totalTokens += outcome.usage.totalTokens ?? (outcome.usage.inputTokens ?? 0) + (outcome.usage.outputTokens ?? 0);
    }
    if (node.type === "end") {
      return {
        output: outcome.text,
        steps,
        variables,
        ...hasUsage ? { usage: { inputTokens, outputTokens, totalTokens } } : {}
      };
    }
    const handle = node.type === "if-else" ? typeof outcome.branch === "boolean" ? outcome.branch ? "true" : "false" : void 0 : "out";
    if (!handle) throw invalid(`\u6761\u4EF6\u5206\u652F\u300C${node.data.title}\u300D\u6CA1\u6709\u8FD4\u56DE\u5206\u652F\u7ED3\u679C`);
    const edges = (index.outgoing.get(node.id) ?? []).filter((edge) => edgeHandle(edge) === handle);
    if (edges.length !== 1) throw invalid(`\u8282\u70B9\u300C${node.data.title}\u300D\u6CA1\u6709\u53EF\u7528\u7684\u300C${handle}\u300D\u51FA\u7EBF`);
    const nextNode = index.byId.get(edges[0].target);
    if (!nextNode) throw invalid(`\u8FDE\u7EBF\u6307\u5411\u4E0D\u5B58\u5728\u7684\u8282\u70B9\uFF1A${edges[0].target}`);
    input = outcome.text;
    current = nextNode;
  }
  throw invalid("\u5DE5\u4F5C\u6D41\u672A\u80FD\u5230\u8FBE\u300C\u7ED3\u675F\u300D\u8282\u70B9");
}

// ../分区2/dsh-plugins/dsh-dify-studio/src/host/http.ts
var BODY_LIMIT = 2 * 1024 * 1024;
var LOOPBACK_HOSTS = /* @__PURE__ */ new Set(["127.0.0.1", "localhost", "[::1]", "::1"]);
function headerOf(headers, name2) {
  if (!headers) return "";
  const key = Object.keys(headers).find((item) => item.toLowerCase() === name2);
  if (key === void 0) return "";
  const value = headers[key];
  return Array.isArray(value) ? String(value[0] ?? "") : String(value ?? "");
}
function requestTrusted(headers) {
  const site = headerOf(headers, "sec-fetch-site").toLowerCase();
  if (site !== "" && site !== "same-origin" && site !== "none") {
    return { ok: false, reason: `cross-site request rejected (Sec-Fetch-Site: ${site})` };
  }
  const origin = headerOf(headers, "origin");
  if (origin === "") return { ok: true };
  let host;
  try {
    host = new URL(origin).host;
  } catch {
    return { ok: false, reason: "cross-site request rejected (invalid Origin)" };
  }
  const requestHost = headerOf(headers, "host");
  if (requestHost !== "" && host === requestHost) return { ok: true };
  const hostname = host.replace(/:\d+$/, "");
  if (LOOPBACK_HOSTS.has(hostname) || LOOPBACK_HOSTS.has(host)) return { ok: true };
  return { ok: false, reason: `cross-site request rejected (Origin: ${origin})` };
}
function readBody(req, limit) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    let settled = false;
    const fail = (error) => {
      if (settled) return;
      settled = true;
      reject(error);
    };
    req.on("data", (chunk) => {
      if (settled) return;
      const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk ?? ""));
      size += buffer.length;
      if (size > limit) {
        fail(new StudioError("\u8BF7\u6C42\u4F53\u8FC7\u5927", "BODY_TOO_LARGE", 413));
        req.destroy?.();
        return;
      }
      chunks.push(buffer);
    });
    req.on("end", () => {
      if (settled) return;
      settled = true;
      resolve(Buffer.concat(chunks).toString("utf8"));
    });
    req.on("error", (error) => {
      fail(error instanceof Error ? error : new Error(String(error)));
    });
    req.on("aborted", () => fail(new StudioError("\u8BF7\u6C42\u5728\u8BFB\u53D6\u5B8C\u6210\u524D\u4E2D\u65AD", "REQUEST_ABORTED", 400)));
  });
}
function sendJson(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  res.end(body);
}
function webServerOf(ctx) {
  const service = ctx.get("webServer");
  if (service === null || typeof service !== "object") return null;
  return typeof service.register === "function" ? service : null;
}
function registerStudioRoutes(ctx, config, store) {
  const webServer = webServerOf(ctx);
  if (!webServer) {
    ctx.logger?.warn?.("[dify-studio] webServer \u670D\u52A1\u4E0D\u53EF\u7528\uFF0C\u672C\u5730 API \u672A\u6302\u8F7D");
    return () => {
    };
  }
  return webServer.register({
    kind: "prefix",
    path: "/dify-studio",
    async handler(rawReq, rawRes) {
      const req = rawReq;
      const res = rawRes;
      try {
        if (req.method !== "POST") {
          sendJson(res, 405, { ok: false, error: { message: "\u4EC5\u652F\u6301 POST", code: "METHOD_NOT_ALLOWED" } });
          return;
        }
        const trust = requestTrusted(req.headers);
        if (!trust.ok) throw new StudioError(trust.reason, "CROSS_SITE_REJECTED", 403);
        const url = new URL(String(req.url ?? "/"), "http://localhost");
        const segments = url.pathname.split("/").filter(Boolean);
        const endpoint = segments[segments.length - 1] ?? "";
        const rawBody = await readBody(req, BODY_LIMIT);
        let args = {};
        if (rawBody.trim() !== "") {
          let parsed;
          try {
            parsed = JSON.parse(rawBody);
          } catch {
            throw new StudioError("\u8BF7\u6C42\u4F53\u4E0D\u662F\u5408\u6CD5 JSON", "INVALID_JSON", 400);
          }
          if (parsed !== null && typeof parsed === "object" && !Array.isArray(parsed)) {
            const candidate = parsed.args;
            if (candidate !== null && typeof candidate === "object" && !Array.isArray(candidate)) {
              args = candidate;
            }
          }
        }
        if (endpoint === "bootstrap") {
          const loaded = await store.load();
          const summary = await modelSummary(ctx, config);
          sendJson(res, 200, {
            ok: true,
            value: { ...loaded, model: summary.selection, models: summary.models }
          });
          return;
        }
        if (endpoint === "save") {
          if (args.workflow === void 0) throw new StudioError("\u7F3A\u5C11 args.workflow", "INVALID_REQUEST", 400);
          const saved = await store.save(args.workflow);
          sendJson(res, 200, { ok: true, value: saved });
          return;
        }
        if (endpoint === "run") {
          let workflow;
          if (args.workflow !== void 0) {
            try {
              workflow = normalizeWorkflow(args.workflow);
            } catch (error) {
              if (error instanceof StudioValidationError) throw new StudioError(error.message, error.code, 400);
              throw error;
            }
          } else {
            const loaded = await store.load();
            workflow = loaded.workflow;
          }
          const input = typeof args.input === "string" ? args.input : void 0;
          const result = await runWorkflow(ctx, config, workflow, input);
          sendJson(res, 200, { ok: true, value: result });
          return;
        }
        throw new StudioError(`\u672A\u77E5\u7AEF\u70B9\uFF1A${endpoint}`, "UNKNOWN_ENDPOINT", 404);
      } catch (error) {
        const status = error instanceof StudioError ? error.status : 500;
        const code = error instanceof StudioError ? error.code : "INTERNAL_ERROR";
        const message = error instanceof Error ? error.message : String(error);
        sendJson(res, status, { ok: false, error: { message, code } });
      }
    }
  });
}

// ../分区2/dsh-plugins/dsh-dify-studio/src/host/index.ts
var name = "dify-studio";
function apply(ctx, config = {}) {
  const dataDir = resolveDataDir(config);
  const store = createStore(dataDir);
  ctx.effect(() => registerStudioRoutes(ctx, config, store), "dify-studio: local api");
}
export {
  apply,
  assertPublicUrl,
  isPrivateAddress,
  name
};
