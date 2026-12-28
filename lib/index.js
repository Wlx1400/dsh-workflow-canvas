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

// ../分区2/dsh-plugins/dsh-dify-studio/src/shared/workflow.ts
var STUDIO_WORKFLOW_VERSION = "0.1.0";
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
function normalizeWorkflow(raw, appNameFallback = "\u65B0\u5DE5\u4F5C\u6D41") {
  if (!isRecord2(raw)) throw new StudioValidationError("\u5DE5\u4F5C\u6D41\u5FC5\u987B\u662F\u4E00\u4E2A JSON \u5BF9\u8C61");
  if (raw.kind !== void 0 && raw.kind !== "app") throw new StudioValidationError("\u5DE5\u4F5C\u6D41 kind \u5FC5\u987B\u4E3A app");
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
    if (kind !== "start" && kind !== "llm" && kind !== "end") {
      throw new StudioValidationError(`P0 \u4E0D\u652F\u6301\u8282\u70B9\u7C7B\u578B\uFF1A${String(kind)}`);
    }
    const data = isRecord2(rawNode.data) ? rawNode.data : {};
    const title = boundedString(data.title, 200) || (kind === "start" ? "\u5F00\u59CB" : kind === "end" ? "\u7ED3\u675F" : "LLM");
    const nodeData = { kind, title };
    if (kind === "start") {
      const input = boundedString(data.input, 2e4);
      if (input !== void 0) nodeData.input = input;
    }
    if (kind === "llm") {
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
    nodes.push({ id, type: kind, position: safePosition(rawNode.position), data: nodeData });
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
function linearOrder(workflow) {
  const { nodes, edges } = workflow.workflow.graph;
  const byId = new Map(nodes.map((node) => [node.id, node]));
  const starts = nodes.filter((node) => node.type === "start");
  const ends = nodes.filter((node) => node.type === "end");
  if (starts.length !== 1) throw new StudioValidationError("P0 \u8981\u6C42\u6070\u597D\u4E00\u4E2A\u300C\u5F00\u59CB\u300D\u8282\u70B9");
  if (ends.length !== 1) throw new StudioValidationError("P0 \u8981\u6C42\u6070\u597D\u4E00\u4E2A\u300C\u7ED3\u675F\u300D\u8282\u70B9");
  const incoming = /* @__PURE__ */ new Map();
  const outgoing = /* @__PURE__ */ new Map();
  for (const edge of edges) {
    incoming.set(edge.target, [...incoming.get(edge.target) ?? [], edge]);
    outgoing.set(edge.source, [...outgoing.get(edge.source) ?? [], edge]);
  }
  for (const node of nodes) {
    const inCount = incoming.get(node.id)?.length ?? 0;
    const outCount = outgoing.get(node.id)?.length ?? 0;
    if (node.type === "start" && inCount !== 0) throw new StudioValidationError("\u300C\u5F00\u59CB\u300D\u8282\u70B9\u4E0D\u80FD\u6709\u5165\u7EBF");
    if (node.type === "end" && outCount !== 0) throw new StudioValidationError("\u300C\u7ED3\u675F\u300D\u8282\u70B9\u4E0D\u80FD\u6709\u51FA\u7EBF");
    if (node.type !== "start" && inCount !== 1) {
      throw new StudioValidationError(`P0 \u4EC5\u652F\u6301\u5355\u94FE\u8DEF\uFF1A\u8282\u70B9 ${node.data.title} \u9700\u8981\u6070\u597D\u4E00\u6761\u5165\u7EBF`);
    }
    if (node.type !== "end" && outCount !== 1) {
      throw new StudioValidationError(`P0 \u4EC5\u652F\u6301\u5355\u94FE\u8DEF\uFF1A\u8282\u70B9 ${node.data.title} \u9700\u8981\u6070\u597D\u4E00\u6761\u51FA\u7EBF`);
    }
  }
  const order = [];
  const seen = /* @__PURE__ */ new Set();
  let current = starts[0];
  while (current) {
    if (seen.has(current.id)) throw new StudioValidationError("\u5DE5\u4F5C\u6D41\u5B58\u5728\u73AF");
    seen.add(current.id);
    order.push(current);
    if (current.type === "end") break;
    const nextEdge = outgoing.get(current.id)?.[0];
    if (!nextEdge) throw new StudioValidationError("\u5DE5\u4F5C\u6D41\u6CA1\u6709\u8FDE\u5230\u300C\u7ED3\u675F\u300D\u8282\u70B9");
    const nextNode = byId.get(nextEdge.target);
    if (!nextNode) throw new StudioValidationError("\u8FDE\u7EBF\u6307\u5411\u4E0D\u5B58\u5728\u7684\u8282\u70B9");
    current = nextNode;
  }
  if (order[order.length - 1]?.type !== "end") throw new StudioValidationError("\u5DE5\u4F5C\u6D41\u6CA1\u6709\u5230\u8FBE\u300C\u7ED3\u675F\u300D\u8282\u70B9");
  if (seen.size !== nodes.length) throw new StudioValidationError("\u5DE5\u4F5C\u6D41\u5305\u542B\u672A\u8FDE\u63A5\u5230\u4E3B\u94FE\u8DEF\u7684\u8282\u70B9");
  return order;
}
function renderPrompt(template, input) {
  return template.replace(/\{\{\s*input\s*\}\}/g, () => input);
}

// ../分区2/dsh-plugins/dsh-dify-studio/src/host/engine.ts
async function runWorkflow(ctx, config, workflow, requestedInput) {
  let order;
  try {
    order = linearOrder(workflow);
  } catch (error) {
    if (error instanceof StudioValidationError) throw new StudioError(error.message, error.code, 400);
    throw error;
  }
  const start = order[0];
  if (!start || start.type !== "start") throw new StudioError("\u5DE5\u4F5C\u6D41\u5FC5\u987B\u4EE5\u300C\u5F00\u59CB\u300D\u8282\u70B9\u5F00\u5934", "INVALID_WORKFLOW", 400);
  let currentInput = typeof requestedInput === "string" ? requestedInput : start.data.input ?? "";
  const steps = [];
  let inputTokens = 0;
  let outputTokens = 0;
  let totalTokens = 0;
  let hasUsage = false;
  for (const node of order) {
    const startedAt = Date.now();
    if (node.type === "start") {
      steps.push({
        nodeId: node.id,
        nodeType: "start",
        title: node.data.title,
        input: currentInput,
        output: currentInput,
        ms: Date.now() - startedAt
      });
      continue;
    }
    if (node.type === "end") {
      steps.push({
        nodeId: node.id,
        nodeType: "end",
        title: node.data.title,
        input: currentInput,
        output: currentInput,
        ms: Date.now() - startedAt
      });
      continue;
    }
    if (node.type !== "llm") {
      throw new StudioError(`P0 \u4E0D\u652F\u6301\u8282\u70B9\u7C7B\u578B\uFF1A${String(node.type)}`, "UNSUPPORTED_NODE", 400);
    }
    const template = typeof node.data.prompt === "string" && node.data.prompt.trim() !== "" ? node.data.prompt : "{{input}}";
    const promptText = renderPrompt(template, currentInput);
    const result = await callModel(ctx, config, {
      ...node.data.systemPrompt ? { systemPrompt: node.data.systemPrompt } : {},
      userText: promptText,
      ...node.data.provider ? { provider: node.data.provider } : {},
      ...node.data.model ? { model: node.data.model } : {},
      ...node.data.reasoningEffort ? { reasoningEffort: node.data.reasoningEffort } : {},
      ...typeof node.data.temperature === "number" ? { temperature: node.data.temperature } : {}
    });
    if (result.usage) {
      hasUsage = true;
      inputTokens += result.usage.inputTokens ?? 0;
      outputTokens += result.usage.outputTokens ?? 0;
      totalTokens += result.usage.totalTokens ?? (result.usage.inputTokens ?? 0) + (result.usage.outputTokens ?? 0);
    }
    steps.push({
      nodeId: node.id,
      nodeType: "llm",
      title: node.data.title,
      input: promptText,
      output: result.text,
      ms: Date.now() - startedAt,
      provider: result.provider,
      model: result.model
    });
    currentInput = result.text;
  }
  return {
    output: currentInput,
    steps,
    ...hasUsage ? { usage: { inputTokens, outputTokens, totalTokens } } : {}
  };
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

// ../分区2/dsh-plugins/dsh-dify-studio/src/host/storage.ts
import { promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";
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
        const text = await fs.readFile(workflowPath, "utf8");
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

// ../分区2/dsh-plugins/dsh-dify-studio/src/host/index.ts
var name = "dify-studio";
function apply(ctx, config = {}) {
  const dataDir = resolveDataDir(config);
  const store = createStore(dataDir);
  ctx.effect(() => registerStudioRoutes(ctx, config, store), "dify-studio: local api");
}
export {
  apply,
  name
};
