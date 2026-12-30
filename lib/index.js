// src/host/http.ts
import { promises as fs5 } from "node:fs";
import path5 from "node:path";
import { stringify as stringifyYaml2 } from "yaml";

// src/host/errors.ts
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

// src/host/error-handling.ts
function normalizeNodeFailure(error) {
  if (error instanceof StudioError) return error;
  return new StudioError(error instanceof Error ? error.message : String(error), "NODE_ERROR", 500);
}
function isCancellationError(error) {
  return error.status === 499 || error.code === "RUN_CANCELLED" || error.code.endsWith("_CANCELLED");
}
function isRetryableNodeError(error) {
  if (isCancellationError(error)) return false;
  return error.status === 408 || error.status === 429 || error.status >= 500;
}
function retryDelayMs(config, retryNumber) {
  const base = Math.max(0, config.retryIntervalMs);
  const backoff = config.exponentialBackoff;
  if (!backoff?.enabled) return Math.round(base);
  const multiplier = Math.max(1, backoff.multiplier);
  const factor = Math.pow(multiplier, Math.max(0, retryNumber - 1));
  const delay2 = Math.min(base * factor, Math.max(1, backoff.maxIntervalMs));
  return Math.round(Number.isFinite(delay2) ? delay2 : backoff.maxIntervalMs);
}
function defaultFallbackOutcome(node, error) {
  let text = "";
  const fields = {};
  for (const item of node.data.defaultValues ?? []) {
    if (item.key === "text") {
      text = item.value;
    } else if (item.key !== "error_message" && item.key !== "error_type") {
      fields[item.key] = item.value;
    }
  }
  fields.error_message = error.message;
  fields.error_type = error.code;
  return { text, fields };
}
function failBranchOutcome(error) {
  return {
    text: error.message,
    fields: {
      error_message: error.message,
      error_type: error.code
    }
  };
}
function delayWithAbort(ms, signal) {
  if (!Number.isFinite(ms) || ms <= 0) return Promise.resolve();
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new StudioError("\u8FD0\u884C\u5DF2\u53D6\u6D88", "RUN_CANCELLED", 499));
      return;
    }
    const timer = setTimeout(() => {
      signal?.removeEventListener("abort", onAbort);
      resolve();
    }, ms);
    const onAbort = () => {
      clearTimeout(timer);
      reject(new StudioError("\u8FD0\u884C\u5DF2\u53D6\u6D88", "RUN_CANCELLED", 499));
    };
    signal?.addEventListener("abort", onAbort, { once: true });
  });
}

// src/host/llm.ts
import { randomUUID } from "node:crypto";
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
function cancelledError() {
  return new StudioError("LLM \u8C03\u7528\u5DF2\u53D6\u6D88", "LLM_CANCELLED", 499);
}
function buildDshPromptMessages(messages, selection) {
  const out = [];
  for (const message of messages) {
    if (message.text.trim() === "") continue;
    const base = {
      id: randomUUID(),
      role: message.role,
      content: [{ type: "text", text: message.text }]
    };
    if (message.role === "system") {
      base.source = { kind: "system-prompt" };
    } else if (message.role === "assistant") {
      base.source = { kind: "model", provider: selection.provider, model: selection.model };
    } else {
      base.source = { kind: "user" };
    }
    out.push(base);
  }
  return out;
}
function attachImagesToMessages(messages, images) {
  const blocks = (images ?? []).filter((image) => isRecord(image)).map((image) => ({ type: "image", attachment: image }));
  if (blocks.length === 0) return messages;
  let index = -1;
  for (let i = messages.length - 1; i >= 0; i -= 1) {
    if (messages[i].role === "user") {
      index = i;
      break;
    }
  }
  if (index >= 0) {
    return messages.map((message, current) => {
      if (current !== index) return message;
      const content = Array.isArray(message.content) ? [...message.content] : [];
      content.push(...blocks);
      return { ...message, content };
    });
  }
  return [
    ...messages,
    {
      id: randomUUID(),
      role: "user",
      content: blocks,
      source: { kind: "user" }
    }
  ];
}
function longestTagPrefixSuffix(value, tag) {
  const max = Math.min(value.length, tag.length - 1);
  for (let length = max; length > 0; length--) {
    if (tag.startsWith(value.slice(value.length - length))) return length;
  }
  return 0;
}
function createThinkTagSplitter(emitText, emitReasoning) {
  const open = "<think>";
  const close = "</think>";
  let inThink = false;
  let pending = "";
  const drain = (final) => {
    for (; ; ) {
      if (!inThink) {
        const openAt = pending.indexOf(open);
        if (openAt === -1) {
          const keep = final ? 0 : longestTagPrefixSuffix(pending, open);
          const emit = pending.slice(0, pending.length - keep);
          if (emit !== "") emitText(emit);
          pending = pending.slice(pending.length - keep);
          return;
        }
        if (openAt > 0) emitText(pending.slice(0, openAt));
        pending = pending.slice(openAt + open.length);
        inThink = true;
      } else {
        const closeAt = pending.indexOf(close);
        if (closeAt === -1) {
          const keep = final ? 0 : longestTagPrefixSuffix(pending, close);
          const emit = pending.slice(0, pending.length - keep);
          if (emit !== "") emitReasoning(emit);
          pending = pending.slice(pending.length - keep);
          return;
        }
        if (closeAt > 0) emitReasoning(pending.slice(0, closeAt));
        pending = pending.slice(closeAt + close.length);
        inThink = false;
      }
    }
  };
  return {
    feed(delta) {
      pending += delta;
      drain(false);
    },
    flush() {
      drain(true);
    }
  };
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
  const explicitMessages = Array.isArray(request.messages) && request.messages.length > 0;
  let dshMessages = explicitMessages ? buildDshPromptMessages(request.messages, selection) : [{ role: "user", content: [{ type: "text", text: request.userText ?? "" }] }];
  const imageAttachments = Array.isArray(request.images) ? request.images.filter((image) => isRecord(image)) : [];
  if (explicitMessages && dshMessages.length === 0 && imageAttachments.length === 0) {
    throw new StudioError("LLM \u63D0\u793A\u8BCD\u4E3A\u7A7A\uFF1A\u81F3\u5C11\u9700\u8981\u4E00\u6761\u975E\u7A7A\u6D88\u606F", "LLM_PROMPT_EMPTY", 400);
  }
  dshMessages = attachImagesToMessages(dshMessages, imageAttachments);
  const options = {
    provider: selection.provider,
    model: selection.model,
    messages: dshMessages
  };
  if (!explicitMessages && request.systemPrompt && request.systemPrompt.trim() !== "") options.system = request.systemPrompt;
  if (selection.reasoningEffort) options.reasoningEffort = selection.reasoningEffort;
  if (typeof request.temperature === "number") options.temperature = request.temperature;
  if (typeof request.maxTokens === "number" && Number.isFinite(request.maxTokens) && request.maxTokens >= 1) {
    options.maxTokens = Math.floor(request.maxTokens);
  }
  const timeoutMs = typeof config.requestTimeoutMs === "number" && config.requestTimeoutMs > 0 ? config.requestTimeoutMs : 18e4;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  const externalSignal = request.signal;
  const onExternalAbort = () => {
    controller.abort();
  };
  if (externalSignal) {
    if (externalSignal.aborted) controller.abort();
    else externalSignal.addEventListener("abort", onExternalAbort, { once: true });
  }
  options.signal = controller.signal;
  let text = "";
  let reasoning = "";
  const blockTexts = [];
  const blockReasonings = [];
  let sawTextDelta = false;
  let sawReasoningDelta = false;
  let usage;
  let finishFailure;
  let sawFinish = false;
  const emitText = (delta) => {
    if (delta === "") return;
    text += delta;
    if (request.onTextDelta) {
      try {
        request.onTextDelta(delta);
      } catch {
      }
    }
  };
  const emitReasoning = (delta) => {
    if (delta === "") return;
    reasoning += delta;
    if (request.onReasoningDelta) {
      try {
        request.onReasoningDelta(delta);
      } catch {
      }
    }
  };
  const splitter = request.separateReasoning ? createThinkTagSplitter(emitText, emitReasoning) : void 0;
  const acceptText = (delta) => {
    if (splitter) splitter.feed(delta);
    else emitText(delta);
  };
  try {
    for await (const rawChunk of llm.stream(options)) {
      if (!isRecord(rawChunk)) continue;
      const type = rawChunk.type;
      if (type === "text-delta" && typeof rawChunk.text === "string") {
        sawTextDelta = true;
        acceptText(rawChunk.text);
      } else if (type === "reasoning-delta" && typeof rawChunk.text === "string") {
        sawReasoningDelta = true;
        emitReasoning(rawChunk.text);
      } else if (type === "block-end" && isRecord(rawChunk.block)) {
        if (rawChunk.block.type === "text" && typeof rawChunk.block.text === "string") {
          blockTexts.push(rawChunk.block.text);
        } else if (rawChunk.block.type === "reasoning" && typeof rawChunk.block.text === "string") {
          blockReasonings.push(rawChunk.block.text);
        }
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
    if (controller.signal.aborted) throw externalSignal?.aborted ? cancelledError() : timeoutError();
    const message = error instanceof Error ? error.message : String(error);
    const code = error?.code;
    throw new StudioError(`LLM \u8C03\u7528\u5931\u8D25\uFF1A${message}`, typeof code === "string" ? code : "LLM_FAILED", 502);
  } finally {
    clearTimeout(timer);
    externalSignal?.removeEventListener("abort", onExternalAbort);
  }
  if (controller.signal.aborted) throw externalSignal?.aborted ? cancelledError() : timeoutError();
  if (finishFailure) {
    throw new StudioError(`LLM \u8C03\u7528\u5931\u8D25\uFF1A${finishFailure.message ?? finishFailure.code ?? "\u672A\u77E5\u9519\u8BEF"}`, finishFailure.code ?? "LLM_FAILED", 502);
  }
  if (!sawFinish) throw new StudioError("LLM \u6D41\u6CA1\u6709\u6B63\u5E38\u7ED3\u675F", "LLM_INCOMPLETE", 502);
  if (!sawTextDelta && blockTexts.length > 0) acceptText(blockTexts.join(""));
  splitter?.flush();
  if (!sawReasoningDelta && blockReasonings.length > 0) emitReasoning(blockReasonings.join(""));
  const finalReasoning = reasoning.trim();
  return {
    text,
    ...finalReasoning !== "" ? { reasoning: finalReasoning } : {},
    provider: selection.provider,
    model: selection.model,
    ...usage ? { usage } : {}
  };
}

// src/host/nodes.ts
import { readFile as readFile2 } from "node:fs/promises";
import { basename as basename2, extname as extname2 } from "node:path";

// src/host/code-node.ts
import { promises as fs2 } from "node:fs";
import os2 from "node:os";
import path2 from "node:path";

// src/host/storage.ts
import { promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";

// src/shared/schedule.ts
var STUDIO_SCHEDULE_MODES = ["visual", "cron"];
var STUDIO_SCHEDULE_FREQUENCIES = ["hourly", "daily", "weekly", "monthly"];
var STUDIO_SCHEDULE_WEEKDAYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
var ScheduleConfigError = class extends Error {
  constructor(message) {
    super(message);
    this.name = "ScheduleConfigError";
  }
};
var STUDIO_SCHEDULE_DEFAULT_TIME = "12:00 AM";
var STUDIO_SCHEDULE_DEFAULT_TIMEZONE = "UTC";
function defaultScheduleVisualConfig() {
  return {
    time: STUDIO_SCHEDULE_DEFAULT_TIME,
    weekdays: ["sun"],
    onMinute: 0,
    monthlyDays: [1]
  };
}
function defaultScheduleSpec() {
  return {
    mode: "visual",
    frequency: "daily",
    cronExpression: "",
    visualConfig: defaultScheduleVisualConfig(),
    timezone: STUDIO_SCHEDULE_DEFAULT_TIMEZONE
  };
}
var TIME_RE = /^(?:0?\d|1[0-2]):([0-5]\d) (AM|PM)$/;
function canonicalScheduleTime(value) {
  if (typeof value !== "string") return null;
  const match = value.trim().match(TIME_RE);
  if (!match) return null;
  const hour = Number.parseInt(value.trim().split(":")[0] ?? "", 10);
  if (hour < 1 || hour > 12) return null;
  return `${hour}:${match[1]} ${match[2]}`;
}
function isValidTimezone(value) {
  if (typeof value !== "string" || value.trim() === "") return false;
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: value.trim() });
    return true;
  } catch {
    return false;
  }
}
function visualTimeParts(time) {
  const canonical = canonicalScheduleTime(time);
  if (!canonical) throw new ScheduleConfigError(`\u65F6\u95F4\u683C\u5F0F\u4E0D\u5408\u6CD5\uFF1A${time || "\uFF08\u7A7A\uFF09"}\uFF08\u9700\u4E3A 12 \u5C0F\u65F6\u5236\uFF0C\u5982 12:00 AM \u6216 2:30 PM\uFF09`);
  const [hourRaw, minuteRaw, period] = canonical.match(/^(\d{1,2}):(\d{2}) (AM|PM)$/).slice(1);
  let hour = Number.parseInt(hourRaw, 10);
  if (period === "AM" && hour === 12) hour = 0;
  if (period === "PM" && hour !== 12) hour += 12;
  return { hour, minute: Number.parseInt(minuteRaw, 10) };
}
function weekdayNumber(day) {
  return STUDIO_SCHEDULE_WEEKDAYS.indexOf(day);
}
function compileVisualSchedule(frequency, config) {
  if (!STUDIO_SCHEDULE_FREQUENCIES.includes(frequency)) {
    throw new ScheduleConfigError(`\u4E0D\u652F\u6301\u7684\u8C03\u5EA6\u9891\u7387\uFF1A${String(frequency)}`);
  }
  if (frequency === "hourly") {
    const minute2 = config.onMinute;
    if (!Number.isInteger(minute2) || minute2 < 0 || minute2 > 59) {
      throw new ScheduleConfigError("\u6BCF\u5C0F\u65F6\u8C03\u5EA6\u7684\u5206\u949F\u6570\u5FC5\u987B\u4E3A 0\u201359 \u7684\u6574\u6570");
    }
    return `${minute2} * * * *`;
  }
  const { hour, minute } = visualTimeParts(config.time);
  if (frequency === "daily") return `${minute} ${hour} * * *`;
  if (frequency === "weekly") {
    const days2 = [...new Set(config.weekdays.map(weekdayNumber))].filter((day) => day >= 0).sort((a, b) => a - b);
    if (days2.length === 0) throw new ScheduleConfigError("\u6BCF\u5468\u8C03\u5EA6\u81F3\u5C11\u9700\u8981\u9009\u62E9\u4E00\u4E2A\u661F\u671F");
    return `${minute} ${hour} * * ${days2.join(",")}`;
  }
  const days = [];
  let last = false;
  for (const day of config.monthlyDays) {
    if (day === "last") {
      last = true;
      continue;
    }
    if (!Number.isInteger(day) || day < 1 || day > 31) {
      throw new ScheduleConfigError("\u6BCF\u6708\u8C03\u5EA6\u7684\u65E5\u671F\u5FC5\u987B\u4E3A 1\u201331 \u6216 last");
    }
    if (!days.includes(day)) days.push(day);
  }
  days.sort((a, b) => a - b);
  if (days.length === 0 && !last) throw new ScheduleConfigError("\u6BCF\u6708\u8C03\u5EA6\u81F3\u5C11\u9700\u8981\u9009\u62E9\u4E00\u4E2A\u65E5\u671F");
  const dayText = [...days.map(String), ...last ? ["L"] : []].join(",");
  return `${minute} ${hour} ${dayText} * *`;
}
var CRON_MACROS = {
  "@yearly": "0 0 1 1 *",
  "@annually": "0 0 1 1 *",
  "@monthly": "0 0 1 * *",
  "@weekly": "0 0 * * 0",
  "@daily": "0 0 * * *",
  "@midnight": "0 0 * * *",
  "@hourly": "0 * * * *"
};
function expandCronMacro(expression) {
  const trimmed = expression.trim().toLowerCase();
  if (trimmed.startsWith("@")) {
    const expanded = CRON_MACROS[trimmed];
    if (!expanded) throw new ScheduleConfigError(`\u4E0D\u652F\u6301\u7684 Cron \u5B8F\uFF1A${expression}`);
    return expanded;
  }
  return expression.trim();
}
function effectiveScheduleCron(spec) {
  const cron = spec.mode === "cron" ? expandCronMacro(spec.cronExpression) : compileVisualSchedule(spec.frequency, spec.visualConfig);
  parseCron(cron);
  return cron;
}
var MONTH_NAMES = {
  jan: 1,
  feb: 2,
  mar: 3,
  apr: 4,
  may: 5,
  jun: 6,
  jul: 7,
  aug: 8,
  sep: 9,
  oct: 10,
  nov: 11,
  dec: 12
};
var WEEKDAY_NAMES = {
  sun: 0,
  mon: 1,
  tue: 2,
  wed: 3,
  thu: 4,
  fri: 5,
  sat: 6
};
function parseCronValue(token, min, max, names, normalize) {
  const lower = token.trim().toLowerCase();
  let value;
  if (names && Object.prototype.hasOwnProperty.call(names, lower)) {
    value = names[lower];
  } else {
    if (!/^\d+$/.test(lower)) throw new ScheduleConfigError(`Cron \u503C\u4E0D\u5408\u6CD5\uFF1A${token || "\uFF08\u7A7A\uFF09"}`);
    value = Number.parseInt(lower, 10);
  }
  if (normalize) value = normalize(value);
  if (!Number.isFinite(value) || value < min || value > max) {
    throw new ScheduleConfigError(`Cron \u503C\u8D85\u51FA\u8303\u56F4\uFF1A${token}`);
  }
  return value;
}
function parseCronField(field, min, max, names, normalize, allowLast = false) {
  const trimmed = field.trim();
  if (trimmed === "") throw new ScheduleConfigError("Cron \u5B57\u6BB5\u4E0D\u80FD\u4E3A\u7A7A");
  const values = /* @__PURE__ */ new Set();
  let any = false;
  let last = false;
  for (const part of trimmed.split(",")) {
    const item = part.trim();
    if (item === "") throw new ScheduleConfigError("Cron \u5217\u8868\u5305\u542B\u7A7A\u9879");
    if (item.toLowerCase() === "l") {
      if (!allowLast) throw new ScheduleConfigError("L \u53EA\u80FD\u7528\u4E8E\u6BCF\u6708\u7684\u65E5\u671F\u5B57\u6BB5");
      last = true;
      continue;
    }
    const [rangeRaw, stepRaw, extra] = item.split("/");
    if (extra !== void 0) throw new ScheduleConfigError(`Cron \u9879\u4E0D\u5408\u6CD5\uFF1A${item}`);
    let step = 1;
    if (stepRaw !== void 0) {
      if (!/^\d+$/.test(stepRaw) || Number.parseInt(stepRaw, 10) < 1) {
        throw new ScheduleConfigError(`Cron \u6B65\u957F\u4E0D\u5408\u6CD5\uFF1A${item}`);
      }
      step = Number.parseInt(stepRaw, 10);
    }
    const range = rangeRaw.trim();
    if (range === "*") {
      if (stepRaw === void 0) any = true;
      for (let value = min; value <= max; value += step) values.add(normalize ? normalize(value) : value);
      continue;
    }
    if (range.includes("-")) {
      const [startRaw, endRaw, extraRange] = range.split("-");
      if (extraRange !== void 0) throw new ScheduleConfigError(`Cron \u8303\u56F4\u4E0D\u5408\u6CD5\uFF1A${item}`);
      const start2 = parseCronValue(startRaw, min, max, names);
      const end = parseCronValue(endRaw, min, max, names);
      if (start2 > end) throw new ScheduleConfigError(`Cron \u8303\u56F4\u8D77\u70B9\u5927\u4E8E\u7EC8\u70B9\uFF1A${item}`);
      for (let value = start2; value <= end; value += step) values.add(normalize ? normalize(value) : value);
      continue;
    }
    const start = parseCronValue(range, min, max, names);
    if (stepRaw !== void 0) {
      for (let value = start; value <= max; value += step) values.add(normalize ? normalize(value) : value);
    } else {
      values.add(normalize ? normalize(start) : start);
    }
  }
  return { values, any, last };
}
function normalizeWeekday(value) {
  return value === 7 ? 0 : value;
}
function parseCron(expression) {
  const fields = expression.trim().split(/\s+/);
  if (fields.length !== 5) {
    throw new ScheduleConfigError("Cron \u8868\u8FBE\u5F0F\u5FC5\u987B\u4E3A 5 \u4E2A\u5B57\u6BB5\uFF08\u5206 \u65F6 \u65E5 \u6708 \u5468\uFF09");
  }
  const minute = parseCronField(fields[0], 0, 59);
  const hour = parseCronField(fields[1], 0, 23);
  const day = parseCronField(fields[2], 1, 31, void 0, void 0, true);
  const month = parseCronField(fields[3], 1, 12, MONTH_NAMES);
  const weekday = parseCronField(fields[4], 0, 7, WEEKDAY_NAMES, normalizeWeekday);
  return {
    minute: minute.values,
    hour: hour.values,
    day: day.values,
    dayLast: day.last,
    dayAny: day.any,
    month: month.values,
    weekday: weekday.values,
    weekdayAny: weekday.any
  };
}
var formatterCache = /* @__PURE__ */ new Map();
function formatterFor(timeZone) {
  const cached = formatterCache.get(timeZone);
  if (cached) return cached;
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone,
    calendar: "gregory",
    numberingSystem: "latn",
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });
  formatterCache.set(timeZone, formatter);
  return formatter;
}
function localParts(epochMs, timeZone) {
  const parts = formatterFor(timeZone).formatToParts(new Date(epochMs));
  const value = (type) => {
    const found = parts.find((part) => part.type === type);
    return found ? Number.parseInt(found.value, 10) : 0;
  };
  const hour = value("hour");
  return {
    year: value("year"),
    month: value("month"),
    day: value("day"),
    hour: hour === 24 ? 0 : hour,
    minute: value("minute"),
    second: value("second")
  };
}
function localAsUtc(parts) {
  return Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute, parts.second);
}
function zonedTimeToUtc(year, month, day, hour, minute, timeZone) {
  const target = localAsUtc({ year, month, day, hour, minute, second: 0 });
  let guess = target;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const localized = localParts(guess, timeZone);
    const offset = localAsUtc(localized) - guess;
    const next = target - offset;
    if (next === guess) break;
    guess = next;
  }
  const check = localParts(guess, timeZone);
  if (check.year !== year || check.month !== month || check.day !== day || check.hour !== hour || check.minute !== minute) {
    return null;
  }
  return guess;
}
function dateMatches(parsed, year, month, day) {
  if (!parsed.month.has(month)) return false;
  const weekday = new Date(Date.UTC(year, month - 1, day)).getUTCDay();
  const lastDay = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const dayMatch = parsed.day.has(day) || parsed.dayLast && day === lastDay;
  const weekdayMatch = parsed.weekday.has(weekday);
  if (parsed.dayAny && parsed.weekdayAny) return true;
  if (parsed.dayAny) return weekdayMatch;
  if (parsed.weekdayAny) return dayMatch;
  return dayMatch || weekdayMatch;
}
function addCivilDays(year, month, day, amount) {
  const date = new Date(Date.UTC(year, month - 1, day + amount));
  return { year: date.getUTCFullYear(), month: date.getUTCMonth() + 1, day: date.getUTCDate() };
}
var MAX_SEARCH_DAYS = 366 * 8 + 2;
function nextCronOccurrences(cronExpression, timezone, fromMs, count = 1) {
  if (!isValidTimezone(timezone)) throw new ScheduleConfigError(`\u65F6\u533A\u4E0D\u5408\u6CD5\uFF1A${timezone || "\uFF08\u7A7A\uFF09"}`);
  const zone = timezone.trim();
  const parsed = parseCron(expandCronMacro(cronExpression));
  const hours = [...parsed.hour].sort((a, b) => a - b);
  const minutes = [...parsed.minute].sort((a, b) => a - b);
  const fromLocal = localParts(fromMs, zone);
  const base = { year: fromLocal.year, month: fromLocal.month, day: fromLocal.day };
  const results = [];
  for (let offset = 0; offset <= MAX_SEARCH_DAYS && results.length < count; offset += 1) {
    const current = addCivilDays(base.year, base.month, base.day, offset);
    if (dateMatches(parsed, current.year, current.month, current.day)) {
      const candidates = [];
      for (const hour of hours) {
        for (const minute of minutes) {
          if (offset === 0) {
            const key = hour * 60 + minute;
            const fromKey = fromLocal.hour * 60 + fromLocal.minute;
            if (key < fromKey) continue;
          }
          const utc = zonedTimeToUtc(current.year, current.month, current.day, hour, minute, zone);
          if (utc !== null && utc > fromMs) candidates.push(utc);
        }
      }
      candidates.sort((a, b) => a - b);
      for (const candidate of candidates) {
        if (results.length >= count) break;
        const iso = new Date(candidate).toISOString();
        if (!results.includes(iso)) results.push(iso);
      }
    }
  }
  return results;
}
function nextCronOccurrence(cronExpression, timezone, fromMs) {
  return nextCronOccurrences(cronExpression, timezone, fromMs, 1)[0] ?? null;
}
function scheduleSpecFingerprint(cronExpression, timezone) {
  return `${effectiveCronValue(cronExpression)}|${timezone.trim()}`;
}
function effectiveCronValue(cronExpression) {
  return expandCronMacro(cronExpression);
}
function nextScheduleOccurrences(spec, fromMs, count = 1) {
  return nextCronOccurrences(effectiveScheduleCron(spec), spec.timezone, fromMs, count);
}
function nextScheduleOccurrence(spec, fromMs) {
  return nextScheduleOccurrences(spec, fromMs, 1)[0] ?? null;
}
function validateScheduleSpec(spec) {
  if (!STUDIO_SCHEDULE_MODES.includes(spec.mode)) {
    throw new ScheduleConfigError(`\u4E0D\u652F\u6301\u7684\u8C03\u5EA6\u6A21\u5F0F\uFF1A${String(spec.mode)}`);
  }
  if (!isValidTimezone(spec.timezone)) throw new ScheduleConfigError(`\u65F6\u533A\u4E0D\u5408\u6CD5\uFF1A${spec.timezone || "\uFF08\u7A7A\uFF09"}`);
  const cron = effectiveScheduleCron(spec);
  if (nextCronOccurrence(cron, spec.timezone, Date.now()) === null) {
    throw new ScheduleConfigError("\u8BE5\u8BA1\u5212\u5728\u672A\u6765\u516B\u5E74\u5185\u6CA1\u6709\u53EF\u6267\u884C\u65F6\u95F4");
  }
  return cron;
}

// src/shared/integration.ts
var FIELD_NAME = /^[A-Za-z_][A-Za-z0-9_]*$/;
var IntegrationSchemaError = class extends Error {
  constructor(message) {
    super(message);
    this.name = "IntegrationSchemaError";
  }
};
function isRecord2(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function parseIntegrationOutputSchema(raw) {
  let parsed;
  if (raw === void 0 || raw === null || typeof raw === "string" && raw.trim() === "") {
    return { schema: {}, properties: {}, required: [] };
  }
  if (typeof raw === "string") {
    try {
      parsed = JSON.parse(raw);
    } catch (error) {
      throw new IntegrationSchemaError(`\u8F93\u51FA Schema \u4E0D\u662F\u5408\u6CD5 JSON\uFF1A${error instanceof Error ? error.message : String(error)}`);
    }
  } else {
    parsed = raw;
  }
  if (!isRecord2(parsed)) throw new IntegrationSchemaError("\u8F93\u51FA Schema \u5FC5\u987B\u662F JSON \u5BF9\u8C61");
  if (parsed.type !== void 0 && parsed.type !== "object") {
    throw new IntegrationSchemaError("\u8F93\u51FA Schema \u7684\u9876\u5C42 type \u5FC5\u987B\u4E3A object");
  }
  const rawProperties = parsed.properties;
  if (rawProperties !== void 0 && !isRecord2(rawProperties)) {
    throw new IntegrationSchemaError("\u8F93\u51FA Schema \u7684 properties \u5FC5\u987B\u662F\u5BF9\u8C61");
  }
  const properties = {};
  if (isRecord2(rawProperties)) {
    const entries = Object.entries(rawProperties);
    if (entries.length > 100) throw new IntegrationSchemaError("\u8F93\u51FA Schema \u5B57\u6BB5\u8FC7\u591A\uFF08\u4E0A\u9650 100\uFF09");
    for (const [name2, value] of entries) {
      if (name2.length > 80 || !FIELD_NAME.test(name2)) {
        throw new IntegrationSchemaError(`\u8F93\u51FA Schema \u5B57\u6BB5\u540D\u4E0D\u5408\u6CD5\uFF1A${name2 || "\uFF08\u7A7A\uFF09"}`);
      }
      if (!isRecord2(value)) throw new IntegrationSchemaError(`\u8F93\u51FA Schema \u5B57\u6BB5\u300C${name2}\u300D\u5FC5\u987B\u662F JSON Schema \u5BF9\u8C61`);
      properties[name2] = value;
    }
  }
  let required = [];
  if (parsed.required !== void 0) {
    if (!Array.isArray(parsed.required) || parsed.required.some((item) => typeof item !== "string")) {
      throw new IntegrationSchemaError("\u8F93\u51FA Schema \u7684 required \u5FC5\u987B\u662F\u5B57\u7B26\u4E32\u6570\u7EC4");
    }
    required = [...new Set(parsed.required)];
    for (const name2 of required) {
      if (!Object.prototype.hasOwnProperty.call(properties, name2)) {
        throw new IntegrationSchemaError(`\u8F93\u51FA Schema \u7684 required \u5B57\u6BB5\u300C${name2}\u300D\u4E0D\u5728 properties \u4E2D`);
      }
    }
  }
  return { schema: parsed, properties, required };
}
function matchesSchemaType(value, type) {
  const types = Array.isArray(type) ? type : type === void 0 ? [] : [type];
  if (types.length === 0) return true;
  return types.some((item) => {
    if (item === "null") return value === null;
    if (item === "string" || item === "file") return typeof value === "string";
    if (item === "number") return typeof value === "number" && Number.isFinite(value);
    if (item === "integer") return typeof value === "number" && Number.isInteger(value);
    if (item === "boolean") return typeof value === "boolean";
    if (item === "object") return isRecord2(value);
    if (item === "array") return Array.isArray(value);
    return true;
  });
}
function serializeValue(value) {
  if (typeof value === "string") return value;
  if (value === void 0) return "";
  return JSON.stringify(value);
}
function parseIntegrationEventParameters(raw) {
  if (raw === void 0 || raw === null || typeof raw === "string" && raw.trim() === "") return {};
  let parsed;
  if (typeof raw === "string") {
    try {
      parsed = JSON.parse(raw);
    } catch (error) {
      throw new IntegrationSchemaError(`\u4E8B\u4EF6\u53C2\u6570\u4E0D\u662F\u5408\u6CD5 JSON\uFF1A${error instanceof Error ? error.message : String(error)}`);
    }
  } else {
    parsed = raw;
  }
  if (!isRecord2(parsed)) throw new IntegrationSchemaError("\u4E8B\u4EF6\u53C2\u6570\u5FC5\u987B\u662F JSON \u5BF9\u8C61");
  const out = {};
  for (const [name2, value] of Object.entries(parsed)) {
    if (name2.length > 80 || !FIELD_NAME.test(name2)) {
      throw new IntegrationSchemaError(`\u4E8B\u4EF6\u53C2\u6570\u540D\u4E0D\u5408\u6CD5\uFF1A${name2 || "\uFF08\u7A7A\uFF09"}`);
    }
    out[name2] = value;
  }
  return out;
}
function buildIntegrationEventFields(schemaText, parametersText, rawPayload) {
  let payload = rawPayload;
  if (typeof payload === "string") {
    try {
      payload = payload.trim() === "" ? {} : JSON.parse(payload);
    } catch (error) {
      throw new IntegrationSchemaError(`\u4E8B\u4EF6\u8D1F\u8F7D\u4E0D\u662F\u5408\u6CD5 JSON\uFF1A${error instanceof Error ? error.message : String(error)}`);
    }
  }
  if (!isRecord2(payload)) throw new IntegrationSchemaError("\u4E8B\u4EF6\u8D1F\u8F7D\u5FC5\u987B\u662F JSON \u5BF9\u8C61");
  const parameters = parseIntegrationEventParameters(parametersText);
  const merged = { ...parameters, ...payload };
  const parsedSchema = parseIntegrationOutputSchema(schemaText);
  const fields = {};
  const propertyNames = Object.keys(parsedSchema.properties);
  if (propertyNames.length === 0) {
    for (const [name2, value] of Object.entries(merged)) fields[name2] = serializeValue(value);
    return fields;
  }
  for (const name2 of propertyNames) {
    const propertySchema = parsedSchema.properties[name2];
    const hasValue = Object.prototype.hasOwnProperty.call(merged, name2);
    if (!hasValue) {
      if (parsedSchema.required.includes(name2)) {
        throw new IntegrationSchemaError(`\u7F3A\u5C11\u5FC5\u586B\u4E8B\u4EF6\u5B57\u6BB5\uFF1A${name2}`);
      }
      fields[name2] = "";
      continue;
    }
    const value = merged[name2];
    if (!matchesSchemaType(value, propertySchema.type)) {
      throw new IntegrationSchemaError(`\u4E8B\u4EF6\u5B57\u6BB5\u300C${name2}\u300D\u7C7B\u578B\u4E0D\u7B26\u5408 Schema\uFF08\u671F\u671B ${String(propertySchema.type)}\uFF09`);
    }
    fields[name2] = serializeValue(value);
  }
  return fields;
}
function buildIntegrationManualFields(schemaText, parametersText) {
  const parameters = parseIntegrationEventParameters(parametersText);
  const parsedSchema = parseIntegrationOutputSchema(schemaText);
  const fields = {};
  const propertyNames = Object.keys(parsedSchema.properties);
  if (propertyNames.length === 0) {
    for (const [name2, value] of Object.entries(parameters)) fields[name2] = serializeValue(value);
    return fields;
  }
  for (const name2 of propertyNames) {
    fields[name2] = Object.prototype.hasOwnProperty.call(parameters, name2) ? serializeValue(parameters[name2]) : "";
  }
  return fields;
}
function sampleForProperty(schema) {
  if (schema.default !== void 0) return schema.default;
  if (Array.isArray(schema.enum) && schema.enum.length > 0) return schema.enum[0];
  const type = Array.isArray(schema.type) ? schema.type.find((item) => item !== "null") ?? schema.type[0] : schema.type;
  if (type === "number" || type === "integer") return 1;
  if (type === "boolean") return true;
  if (type === "object") {
    if (isRecord2(schema.properties)) {
      const out = {};
      for (const [name2, value] of Object.entries(schema.properties)) {
        if (isRecord2(value)) out[name2] = sampleForProperty(value);
      }
      return out;
    }
    return {};
  }
  if (type === "array") return [];
  if (type === "null") return null;
  return "\u793A\u4F8B\u503C";
}
function integrationSamplePayload(raw, parametersRaw) {
  let parsed;
  let parameters = {};
  try {
    parsed = parseIntegrationOutputSchema(raw);
  } catch {
    return { message: "\u793A\u4F8B\u4E8B\u4EF6" };
  }
  try {
    parameters = parseIntegrationEventParameters(parametersRaw);
  } catch {
    parameters = {};
  }
  const names = Object.keys(parsed.properties);
  if (names.length === 0) return { message: "\u793A\u4F8B\u4E8B\u4EF6" };
  const payload = {};
  for (const name2 of names) {
    payload[name2] = Object.prototype.hasOwnProperty.call(parameters, name2) ? parameters[name2] : sampleForProperty(parsed.properties[name2]);
  }
  return payload;
}

// src/shared/webhook.ts
var FIELD_NAME2 = /^[A-Za-z_][A-Za-z0-9_]*$/;
var RESERVED_FIELD_NAMES = /* @__PURE__ */ new Set(["_webhook_raw", "trigger_type", "trigger_source", "triggered_at"]);
var WebhookSchemaError = class extends Error {
  constructor(message) {
    super(message);
    this.name = "WebhookSchemaError";
  }
};
var STUDIO_WEBHOOK_METHODS = ["GET", "POST", "PUT", "PATCH", "DELETE", "HEAD"];
var STUDIO_WEBHOOK_CONTENT_TYPES = [
  "application/json",
  "application/x-www-form-urlencoded",
  "multipart/form-data",
  "text/plain",
  "application/octet-stream"
];
var STUDIO_WEBHOOK_QUERY_TYPES = ["string", "number", "boolean"];
var STUDIO_WEBHOOK_BODY_TYPES = [
  "string",
  "number",
  "boolean",
  "object",
  "array[string]",
  "array[number]",
  "array[boolean]",
  "array[object]",
  "file"
];
var STUDIO_WEBHOOK_MAX_HEADERS = 30;
var STUDIO_WEBHOOK_MAX_PARAMS = 50;
var STUDIO_WEBHOOK_MAX_BODY_PARAMS = 50;
var STUDIO_WEBHOOK_STATUS_MIN = 200;
var STUDIO_WEBHOOK_STATUS_MAX = 399;
var STUDIO_WEBHOOK_DEFAULT_STATUS = 200;
function isRecord3(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function requireArray(raw, label) {
  if (raw === void 0 || raw === null) return [];
  if (!Array.isArray(raw)) throw new WebhookSchemaError(`${label}\u5FC5\u987B\u662F\u6570\u7EC4`);
  return raw;
}
function requireBoolean(raw, label) {
  if (raw === void 0) return false;
  if (typeof raw !== "boolean") throw new WebhookSchemaError(`${label}\u5FC5\u987B\u662F\u5E03\u5C14\u503C`);
  return raw;
}
function webhookHeaderFieldName(name2) {
  return name2.replace(/-/g, "_");
}
function validateFieldName(name2, label) {
  const trimmed = name2.trim();
  if (trimmed === "") throw new WebhookSchemaError(`${label}\u4E0D\u80FD\u4E3A\u7A7A`);
  if (!FIELD_NAME2.test(trimmed)) {
    throw new WebhookSchemaError(`${label}\u300C${trimmed}\u300D\u4E0D\u5408\u6CD5\uFF08\u9700\u4E3A\u5B57\u6BCD/\u4E0B\u5212\u7EBF\u5F00\u5934\uFF0C\u4EC5\u542B\u5B57\u6BCD\u3001\u6570\u5B57\u3001\u4E0B\u5212\u7EBF\uFF09`);
  }
  if (RESERVED_FIELD_NAMES.has(trimmed)) {
    throw new WebhookSchemaError(`${label}\u300C${trimmed}\u300D\u662F\u4FDD\u7559\u5B57\u6BB5\u540D\uFF0C\u8BF7\u66F4\u6362`);
  }
  return trimmed;
}
function validateHeaderName(raw) {
  const trimmed = raw.trim();
  if (trimmed === "") throw new WebhookSchemaError("Webhook \u8BF7\u6C42\u5934\u540D\u79F0\u4E0D\u80FD\u4E3A\u7A7A");
  const sanitized = webhookHeaderFieldName(trimmed);
  if (!FIELD_NAME2.test(sanitized)) {
    throw new WebhookSchemaError(`Webhook \u8BF7\u6C42\u5934\u540D\u79F0\u300C${trimmed}\u300D\u4E0D\u5408\u6CD5\uFF08\u4EC5\u652F\u6301\u5B57\u6BCD\u3001\u6570\u5B57\u3001\u8FDE\u5B57\u7B26/\u4E0B\u5212\u7EBF\uFF09`);
  }
  if (RESERVED_FIELD_NAMES.has(sanitized)) {
    throw new WebhookSchemaError(`Webhook \u8BF7\u6C42\u5934\u8F93\u51FA\u5B57\u6BB5\u300C${sanitized}\u300D\u662F\u4FDD\u7559\u5B57\u6BB5\u540D\uFF0C\u8BF7\u66F4\u6362`);
  }
  return trimmed;
}
function normalizeWebhookMethod(raw) {
  const value = typeof raw === "string" ? raw.trim().toUpperCase() : "";
  if (STUDIO_WEBHOOK_METHODS.includes(value)) return value;
  throw new WebhookSchemaError(`Webhook \u8BF7\u6C42\u65B9\u6CD5\u4E0D\u5408\u6CD5\uFF1A${value || "\uFF08\u7A7A\uFF09"}`);
}
function normalizeWebhookContentType(raw) {
  const value = typeof raw === "string" ? raw.trim().toLowerCase() : "";
  if (STUDIO_WEBHOOK_CONTENT_TYPES.includes(value)) return value;
  throw new WebhookSchemaError(`Webhook Content-Type \u4E0D\u5408\u6CD5\uFF1A${value || "\uFF08\u7A7A\uFF09"}`);
}
function normalizeWebhookAsyncMode(raw) {
  if (raw === void 0 || raw === null) return true;
  if (typeof raw !== "boolean") throw new WebhookSchemaError("Webhook \u5F02\u6B65\u54CD\u5E94\u8BBE\u7F6E\u5FC5\u987B\u662F\u5E03\u5C14\u503C");
  return raw;
}
function normalizeWebhookStatusCode(raw) {
  if (raw === void 0 || raw === null) return STUDIO_WEBHOOK_DEFAULT_STATUS;
  const value = typeof raw === "string" && raw.trim() !== "" ? Number(raw) : raw;
  if (typeof value !== "number" || !Number.isInteger(value) || value < STUDIO_WEBHOOK_STATUS_MIN || value > STUDIO_WEBHOOK_STATUS_MAX) {
    throw new WebhookSchemaError(
      `Webhook \u54CD\u5E94\u72B6\u6001\u7801\u5FC5\u987B\u4E3A ${STUDIO_WEBHOOK_STATUS_MIN}\u2013${STUDIO_WEBHOOK_STATUS_MAX} \u7684\u6574\u6570`
    );
  }
  return value;
}
function normalizeWebhookHeaders(raw) {
  const items = requireArray(raw, "Webhook \u8BF7\u6C42\u5934\u914D\u7F6E");
  if (items.length > STUDIO_WEBHOOK_MAX_HEADERS) {
    throw new WebhookSchemaError(`Webhook \u8BF7\u6C42\u5934\u8FC7\u591A\uFF08\u4E0A\u9650 ${STUDIO_WEBHOOK_MAX_HEADERS}\uFF09`);
  }
  const out = [];
  const names = /* @__PURE__ */ new Set();
  for (const item of items) {
    if (!isRecord3(item)) throw new WebhookSchemaError("Webhook \u8BF7\u6C42\u5934\u9879\u5FC5\u987B\u662F\u5BF9\u8C61");
    const name2 = validateHeaderName(typeof item.name === "string" ? item.name : "");
    const fieldName = webhookHeaderFieldName(name2);
    if (names.has(fieldName)) throw new WebhookSchemaError(`Webhook \u8BF7\u6C42\u5934\u91CD\u590D\uFF1A${fieldName}`);
    names.add(fieldName);
    out.push({ name: name2, required: requireBoolean(item.required, `Webhook \u8BF7\u6C42\u5934\u300C${name2}\u300D\u7684 required`) });
  }
  return out;
}
function normalizeWebhookQueryParams(raw) {
  const items = requireArray(raw, "Webhook \u67E5\u8BE2\u53C2\u6570\u914D\u7F6E");
  if (items.length > STUDIO_WEBHOOK_MAX_PARAMS) {
    throw new WebhookSchemaError(`Webhook \u67E5\u8BE2\u53C2\u6570\u8FC7\u591A\uFF08\u4E0A\u9650 ${STUDIO_WEBHOOK_MAX_PARAMS}\uFF09`);
  }
  const out = [];
  const names = /* @__PURE__ */ new Set();
  for (const item of items) {
    if (!isRecord3(item)) throw new WebhookSchemaError("Webhook \u67E5\u8BE2\u53C2\u6570\u9879\u5FC5\u987B\u662F\u5BF9\u8C61");
    const name2 = validateFieldName(typeof item.name === "string" ? item.name : "", "Webhook \u67E5\u8BE2\u53C2\u6570\u540D\u79F0");
    if (names.has(name2)) throw new WebhookSchemaError(`Webhook \u67E5\u8BE2\u53C2\u6570\u91CD\u590D\uFF1A${name2}`);
    names.add(name2);
    const rawType = typeof item.type === "string" ? item.type.trim().toLowerCase() : "string";
    if (!STUDIO_WEBHOOK_QUERY_TYPES.includes(rawType)) {
      throw new WebhookSchemaError(`Webhook \u67E5\u8BE2\u53C2\u6570\u300C${name2}\u300D\u7C7B\u578B\u4E0D\u5408\u6CD5\uFF1A${rawType || "\uFF08\u7A7A\uFF09"}`);
    }
    out.push({
      name: name2,
      type: rawType,
      required: requireBoolean(item.required, `Webhook \u67E5\u8BE2\u53C2\u6570\u300C${name2}\u300D\u7684 required`)
    });
  }
  return out;
}
function normalizeWebhookBodyParams(raw) {
  const items = requireArray(raw, "Webhook \u8BF7\u6C42\u4F53\u53C2\u6570\u914D\u7F6E");
  if (items.length > STUDIO_WEBHOOK_MAX_BODY_PARAMS) {
    throw new WebhookSchemaError(`Webhook \u8BF7\u6C42\u4F53\u53C2\u6570\u8FC7\u591A\uFF08\u4E0A\u9650 ${STUDIO_WEBHOOK_MAX_BODY_PARAMS}\uFF09`);
  }
  const out = [];
  const names = /* @__PURE__ */ new Set();
  for (const item of items) {
    if (!isRecord3(item)) throw new WebhookSchemaError("Webhook \u8BF7\u6C42\u4F53\u53C2\u6570\u9879\u5FC5\u987B\u662F\u5BF9\u8C61");
    const name2 = validateFieldName(typeof item.name === "string" ? item.name : "", "Webhook \u8BF7\u6C42\u4F53\u53C2\u6570\u540D\u79F0");
    if (names.has(name2)) throw new WebhookSchemaError(`Webhook \u8BF7\u6C42\u4F53\u53C2\u6570\u91CD\u590D\uFF1A${name2}`);
    names.add(name2);
    let rawType = typeof item.type === "string" ? item.type.trim().toLowerCase() : "string";
    if (rawType === "array") rawType = "array[string]";
    if (!STUDIO_WEBHOOK_BODY_TYPES.includes(rawType)) {
      throw new WebhookSchemaError(`Webhook \u8BF7\u6C42\u4F53\u53C2\u6570\u300C${name2}\u300D\u7C7B\u578B\u4E0D\u5408\u6CD5\uFF1A${rawType || "\uFF08\u7A7A\uFF09"}`);
    }
    out.push({
      name: name2,
      type: rawType,
      required: requireBoolean(item.required, `Webhook \u8BF7\u6C42\u4F53\u53C2\u6570\u300C${name2}\u300D\u7684 required`)
    });
  }
  return out;
}
function webhookOutputFieldNames(config) {
  const names = [];
  const add = (name2) => {
    if (!names.includes(name2)) names.push(name2);
  };
  for (const header of config.webhookHeaders ?? []) add(webhookHeaderFieldName(header.name));
  for (const param of config.webhookParams ?? []) add(param.name);
  for (const param of config.webhookBody ?? []) add(param.name);
  for (const name2 of ["_webhook_raw", "trigger_type", "trigger_source", "triggered_at"]) add(name2);
  return names;
}
function webhookSampleValue(type) {
  switch (type) {
    case "string":
      return "\u793A\u4F8B\u503C";
    case "number":
      return 1;
    case "boolean":
      return true;
    case "object":
      return { key: "value" };
    case "array[string]":
      return ["\u793A\u4F8B\u503C"];
    case "array[number]":
      return [1];
    case "array[boolean]":
      return [true];
    case "array[object]":
      return [{ key: "value" }];
    case "file":
      return {
        filename: "sample.txt",
        contentType: "text/plain",
        size: 16,
        base64: "56S65L6L5paH5pys"
      };
    default:
      return "\u793A\u4F8B\u503C";
  }
}
function webhookSampleRequest(config) {
  const method = config.webhookMethod ?? "POST";
  const contentType = config.webhookContentType ?? "application/json";
  const headers = {};
  for (const header of config.webhookHeaders ?? []) {
    const lower = header.name.toLowerCase();
    headers[header.name] = lower === "content-type" ? contentType : lower === "content-length" ? "0" : "sample-value";
  }
  const query = {};
  for (const param of config.webhookParams ?? []) query[param.name] = webhookSampleValue(param.type);
  const bodyParams = config.webhookBody ?? [];
  let body;
  if (contentType === "text/plain") {
    body = "\u793A\u4F8B\u6587\u672C";
  } else if (contentType === "application/octet-stream") {
    const fileParam = bodyParams.find((param) => param.type === "file");
    body = fileParam ? webhookSampleValue("file") : "\u793A\u4F8B\u5B57\u8282";
  } else {
    const object = {};
    for (const param of bodyParams) object[param.name] = webhookSampleValue(param.type);
    if (Object.keys(object).length === 0) object.message = "\u793A\u4F8B\u4E8B\u4EF6";
    body = object;
  }
  return { method, headers, query, body };
}
function buildWebhookManualFields(config) {
  const fields = {};
  for (const header of config.webhookHeaders ?? []) fields[webhookHeaderFieldName(header.name)] = "";
  for (const param of config.webhookParams ?? []) fields[param.name] = "";
  for (const param of config.webhookBody ?? []) fields[param.name] = "";
  fields._webhook_raw = JSON.stringify({
    method: config.webhookMethod ?? "POST",
    headers: {},
    query_params: {},
    body: {},
    files: {}
  });
  return fields;
}

// src/shared/workflow.ts
var STUDIO_NODE_KINDS = [
  "start",
  "trigger-schedule",
  "trigger-integration",
  "trigger-webhook",
  "end",
  "answer",
  "llm",
  "template-transform",
  "if-else",
  "variable-assigner",
  "code",
  "http",
  "agent",
  "tool",
  "iteration",
  "loop",
  "loop-end",
  "human-input",
  "question-classifier",
  "parameter-extractor",
  "variable-aggregator",
  "document-extractor",
  "list-operator",
  "knowledge-retrieval"
];
var STUDIO_TRIGGER_NODE_KINDS = ["trigger-schedule", "trigger-integration", "trigger-webhook"];
function isTriggerNodeKind(kind) {
  return STUDIO_TRIGGER_NODE_KINDS.includes(kind);
}
function isRootNodeKind(kind) {
  return kind === "start" || isTriggerNodeKind(kind);
}
function triggerTypeOfKind(kind) {
  if (kind === "trigger-schedule") return "schedule";
  if (kind === "trigger-webhook") return "webhook";
  if (kind === "trigger-integration") return "integration";
  return void 0;
}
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
var STUDIO_QUESTION_CLASSIFIER_MAX_CLASSES = 20;
var STUDIO_PARAMETER_EXTRACTOR_TYPES = [
  "string",
  "number",
  "boolean",
  "array[string]",
  "array[number]",
  "array[object]",
  "array[boolean]"
];
var STUDIO_PARAMETER_EXTRACTOR_MAX_PARAMETERS = 30;
var STUDIO_LIST_ITEM_TYPES = ["string", "number", "boolean", "file"];
var STUDIO_LIST_STRING_OPERATORS = [
  "contains",
  "not contains",
  "start with",
  "end with",
  "is",
  "is not",
  "empty",
  "not empty",
  "in",
  "not in"
];
var STUDIO_LIST_NUMBER_OPERATORS = ["=", "\u2260", "<", ">", "\u2265", "\u2264"];
var STUDIO_LIST_OPERATORS = [
  ...STUDIO_LIST_STRING_OPERATORS,
  ...STUDIO_LIST_NUMBER_OPERATORS
];
var STUDIO_LIST_FILE_KEYS = [
  "name",
  "type",
  "extension",
  "mime_type",
  "url",
  "related_id",
  "transfer_method",
  "size"
];
var STUDIO_LIST_FILE_ENUM_KEYS = ["type", "transfer_method"];
var STUDIO_AGGREGATOR_VALUE_TYPES = [
  "any",
  "string",
  "number",
  "integer",
  "secret",
  "boolean",
  "object",
  "file",
  "array",
  "array[string]",
  "array[number]",
  "array[object]",
  "array[boolean]",
  "array[file]",
  "array[any]"
];
var STUDIO_AGGREGATOR_MAX_VARIABLES = 50;
var STUDIO_AGGREGATOR_MAX_GROUPS = 20;
var ERROR_HANDLING_NODE_KINDS = ["llm", "http", "code", "agent", "tool"];
var STUDIO_ITERATION_BODY_KINDS = [
  "llm",
  "template-transform",
  "variable-assigner",
  "code",
  "http",
  "agent",
  "tool",
  "parameter-extractor",
  "variable-aggregator",
  "document-extractor",
  "list-operator",
  "knowledge-retrieval"
];
var STUDIO_LOOP_BODY_KINDS = [
  ...STUDIO_ITERATION_BODY_KINDS,
  "loop-end"
];
var STUDIO_LOOP_MAX_COUNT = 100;
var STUDIO_HUMAN_INPUT_FIELD_TYPES = ["paragraph", "select", "file", "file-list"];
var STUDIO_HUMAN_INPUT_MAX_FIELDS = 20;
var STUDIO_HUMAN_INPUT_MAX_ACTIONS = 10;
var STUDIO_HUMAN_INPUT_MAX_TIMEOUT = 720;
var STUDIO_HUMAN_INPUT_DEFAULT_TIMEOUT = 24;
var STUDIO_HUMAN_INPUT_ACTION_STYLES = ["default", "primary", "accent", "ghost"];
var STUDIO_ITERATION_ERROR_MODES = [
  "terminated",
  "continue-on-error",
  "remove-abnormal-output"
];
var STUDIO_ITERATION_MAX_ITEMS = 1e3;
var STUDIO_ITERATION_MAX_PARALLEL = 100;
var STUDIO_DEFAULT_VALUE_TYPES = [
  "string",
  "number",
  "boolean",
  "object",
  "array[string]",
  "array[number]",
  "array[boolean]",
  "array[object]",
  "array[file]"
];
var STUDIO_RETRY_DEFAULTS = {
  maxRetries: 3,
  retryIntervalMs: 1e3,
  backoffMultiplier: 2,
  backoffMaxIntervalMs: 1e4
};
var STUDIO_OUTPUT_VALUE_TYPES = [
  "string",
  "number",
  "integer",
  "boolean",
  "object",
  "file",
  "array[string]",
  "array[number]",
  "array[object]",
  "array[boolean]",
  "array[file]"
];
var HTTP_METHODS = ["GET", "POST", "PUT", "PATCH", "DELETE", "HEAD"];
var STUDIO_WORKFLOW_VERSION = "0.2.0";
function effectiveLlmPromptMessages(data) {
  if (Array.isArray(data.promptMessages) && data.promptMessages.length > 0) {
    return data.promptMessages.map((message) => ({
      role: message.role,
      text: message.text,
      ...message.editionType ? { editionType: message.editionType } : {},
      ...message.jinja2Text !== void 0 ? { jinja2Text: message.jinja2Text } : {}
    }));
  }
  const messages = [];
  if (typeof data.systemPrompt === "string" && data.systemPrompt.trim() !== "") {
    messages.push({ role: "system", text: data.systemPrompt });
  }
  const prompt = typeof data.prompt === "string" && data.prompt.trim() !== "" ? data.prompt : "{{input}}";
  messages.push({ role: "user", text: prompt });
  return messages;
}
var NODE_TITLE_FALLBACK = {
  start: "\u5F00\u59CB",
  "trigger-schedule": "\u5B9A\u65F6\u89E6\u53D1\u5668",
  "trigger-integration": "\u96C6\u6210\u89E6\u53D1\u5668",
  "trigger-webhook": "Webhook \u89E6\u53D1\u5668",
  end: "\u7ED3\u675F",
  answer: "\u56DE\u7B54",
  llm: "LLM",
  "template-transform": "\u6A21\u677F",
  "if-else": "\u6761\u4EF6\u5206\u652F",
  "variable-assigner": "\u53D8\u91CF\u8D4B\u503C",
  code: "\u4EE3\u7801",
  http: "HTTP",
  agent: "Agent",
  tool: "\u5DE5\u5177",
  iteration: "\u8FED\u4EE3",
  loop: "\u5FAA\u73AF",
  "loop-end": "\u8DF3\u51FA\u5FAA\u73AF",
  "human-input": "\u4EBA\u5DE5\u4ECB\u5165",
  "question-classifier": "\u95EE\u9898\u5206\u7C7B\u5668",
  "parameter-extractor": "\u53C2\u6570\u63D0\u53D6\u5668",
  "variable-aggregator": "\u53D8\u91CF\u805A\u5408\u5668",
  "document-extractor": "\u6587\u6863\u63D0\u53D6\u5668",
  "list-operator": "\u5217\u8868\u64CD\u4F5C\u7B26",
  "knowledge-retrieval": "\u77E5\u8BC6\u68C0\u7D22"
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
            data: { kind: "end", title: "\u8F93\u51FA" }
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
function isRecord4(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function boundedString(value, max) {
  if (typeof value !== "string") return void 0;
  return value.length > max ? value.slice(0, max) : value;
}
function finiteNumber(value) {
  return typeof value === "number" && Number.isFinite(value) ? value : void 0;
}
function clampNumber(value, min, max, fallback) {
  const parsed = finiteNumber(value);
  if (parsed === void 0) return fallback;
  return Math.min(max, Math.max(min, parsed));
}
function defaultText(value) {
  if (value === null || value === void 0) return "";
  if (typeof value === "string") return value.slice(0, 2e4);
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  try {
    return JSON.stringify(value).slice(0, 2e4);
  } catch {
    return "";
  }
}
function normalizeRetryConfig(raw) {
  if (!isRecord4(raw)) return void 0;
  const enabled = typeof raw.retry_enabled === "boolean" ? raw.retry_enabled : raw.enabled === true;
  const maxRetries = Math.floor(clampNumber(raw.maxRetries ?? raw.max_retries, 1, 10, STUDIO_RETRY_DEFAULTS.maxRetries));
  const retryIntervalMs = Math.round(clampNumber(
    raw.retryIntervalMs ?? raw.retry_interval ?? raw.retryInterval,
    100,
    5e3,
    STUDIO_RETRY_DEFAULTS.retryIntervalMs
  ));
  const rawBackoff = isRecord4(raw.exponentialBackoff) ? raw.exponentialBackoff : isRecord4(raw.exponential_backoff) ? raw.exponential_backoff : void 0;
  let exponentialBackoff;
  if (rawBackoff) {
    exponentialBackoff = {
      enabled: rawBackoff.enabled === true,
      multiplier: clampNumber(rawBackoff.multiplier, 1, 10, STUDIO_RETRY_DEFAULTS.backoffMultiplier),
      maxIntervalMs: Math.round(clampNumber(
        rawBackoff.maxIntervalMs ?? rawBackoff.max_interval,
        100,
        6e5,
        STUDIO_RETRY_DEFAULTS.backoffMaxIntervalMs
      ))
    };
  }
  return {
    enabled,
    maxRetries,
    retryIntervalMs,
    ...exponentialBackoff ? { exponentialBackoff } : {}
  };
}
function normalizeDefaultValues(raw) {
  if (!Array.isArray(raw)) return [];
  const out = [];
  const keys = /* @__PURE__ */ new Set();
  for (const item of raw.slice(0, 32)) {
    if (!isRecord4(item)) continue;
    const key = (boundedString(item.key, 80) ?? "").trim();
    if (key === "" || keys.has(key)) continue;
    keys.add(key);
    const type = typeof item.type === "string" && STUDIO_DEFAULT_VALUE_TYPES.includes(item.type) ? item.type : "string";
    out.push({ key, type, value: defaultText(item.value) });
  }
  return out;
}
function normalizeErrorStrategy(raw) {
  return raw === "default-value" || raw === "fail-branch" ? raw : void 0;
}
function defaultErrorOutputs(kind) {
  if (kind === "llm" || kind === "agent" || kind === "tool") {
    return [{ key: "text", type: "string", value: "" }];
  }
  if (kind === "http") {
    return [
      { key: "text", type: "string", value: "" },
      { key: "status", type: "number", value: "0" },
      { key: "headers", type: "object", value: "{}" }
    ];
  }
  return [];
}
function safePosition(value) {
  if (!isRecord4(value)) return { x: 0, y: 0 };
  return { x: finiteNumber(value.x) ?? 0, y: finiteNumber(value.y) ?? 0 };
}
var VARIABLE_NAME = /^[A-Za-z_][A-Za-z0-9_]*$/;
function normalizeModelVariableParams(raw) {
  if (!isRecord4(raw)) return void 0;
  const params = {};
  const temperature = finiteNumber(raw.temperature);
  if (temperature !== void 0 && temperature >= 0 && temperature <= 2) params.temperature = temperature;
  const maxTokens = finiteNumber(raw.maxTokens ?? raw.max_tokens);
  if (maxTokens !== void 0 && maxTokens >= 1 && maxTokens <= 1e6) params.maxTokens = Math.floor(maxTokens);
  const effortRaw = raw.reasoningEffort ?? raw.reasoning_effort;
  if (typeof effortRaw === "string" && effortRaw.trim() !== "") params.reasoningEffort = effortRaw.trim().slice(0, 100);
  return Object.keys(params).length > 0 ? params : void 0;
}
function normalizeEnvironmentVariables(raw) {
  if (!Array.isArray(raw)) return [];
  const out = [];
  const names = /* @__PURE__ */ new Set();
  const ids = /* @__PURE__ */ new Set();
  for (const item of raw.slice(0, 50)) {
    if (!isRecord4(item)) throw new StudioValidationError("\u73AF\u5883\u53D8\u91CF\u5FC5\u987B\u662F\u5BF9\u8C61");
    const valueType = item.valueType ?? item.value_type;
    if (valueType !== "llm") throw new StudioValidationError("\u76EE\u524D\u4EC5\u652F\u6301 LLM \u7C7B\u578B\u7684\u6D41\u7A0B\u73AF\u5883\u53D8\u91CF");
    const name2 = (boundedString(item.name, 80) ?? "").trim();
    if (!VARIABLE_NAME.test(name2)) {
      throw new StudioValidationError(`\u73AF\u5883\u53D8\u91CF\u540D\u4E0D\u5408\u6CD5\uFF1A${name2 || "\uFF08\u7A7A\uFF09"}\uFF08\u9700\u4EE5\u5B57\u6BCD/\u4E0B\u5212\u7EBF\u5F00\u5934\uFF0C\u4EC5\u542B\u5B57\u6BCD\u3001\u6570\u5B57\u3001\u4E0B\u5212\u7EBF\uFF09`);
    }
    if (names.has(name2)) throw new StudioValidationError(`\u73AF\u5883\u53D8\u91CF\u540D\u91CD\u590D\uFF1A${name2}`);
    names.add(name2);
    const value = isRecord4(item.value) ? item.value : void 0;
    if (!value) throw new StudioValidationError(`\u73AF\u5883\u53D8\u91CF\u300C${name2}\u300D\u7F3A\u5C11 value \u5BF9\u8C61`);
    const provider = (boundedString(value.provider, 200) ?? "").trim();
    const model = (boundedString(value.model ?? value.name, 200) ?? "").trim();
    if (provider === "" || model === "") {
      throw new StudioValidationError(`\u73AF\u5883\u53D8\u91CF\u300C${name2}\u300D\u7F3A\u5C11 provider/model`);
    }
    const mode = value.mode ?? "chat";
    if (mode !== "chat") throw new StudioValidationError(`\u73AF\u5883\u53D8\u91CF\u300C${name2}\u300D\u4EC5\u652F\u6301 chat \u6A21\u5F0F\uFF08\u5F53\u524D ${String(mode)}\uFF09`);
    const completionParams = normalizeModelVariableParams(value.completionParams ?? value.completion_params);
    let id = (boundedString(item.id, 160) ?? "").trim();
    if (id === "") id = `env-${name2}`;
    let uniqueId = id;
    let suffix = 2;
    while (ids.has(uniqueId)) {
      uniqueId = `${id}-${suffix}`;
      suffix += 1;
    }
    ids.add(uniqueId);
    const description = boundedString(item.description, 500);
    out.push({
      id: uniqueId,
      name: name2,
      valueType: "llm",
      value: {
        provider,
        model,
        mode: "chat",
        ...completionParams ? { completionParams } : {}
      },
      ...description !== void 0 && description !== "" ? { description } : {}
    });
  }
  return out;
}
function normalizeJinja2Variables(raw) {
  if (!Array.isArray(raw)) return [];
  const out = [];
  const names = /* @__PURE__ */ new Set();
  for (const item of raw.slice(0, 32)) {
    if (!isRecord4(item)) continue;
    const name2 = (boundedString(item.name, 80) ?? "").trim();
    if (!VARIABLE_NAME.test(name2)) {
      throw new StudioValidationError(`Jinja2 \u53D8\u91CF\u540D\u4E0D\u5408\u6CD5\uFF1A${name2 || "\uFF08\u7A7A\uFF09"}\uFF08\u9700\u4EE5\u5B57\u6BCD/\u4E0B\u5212\u7EBF\u5F00\u5934\uFF0C\u4EC5\u542B\u5B57\u6BCD\u3001\u6570\u5B57\u3001\u4E0B\u5212\u7EBF\uFF09`);
    }
    if (names.has(name2)) throw new StudioValidationError(`Jinja2 \u53D8\u91CF\u540D\u91CD\u590D\uFF1A${name2}`);
    names.add(name2);
    out.push({ name: name2, value: boundedString(item.value, 4e3) ?? "" });
  }
  return out;
}
function normalizeConditions(value) {
  if (!Array.isArray(value)) return [];
  const out = [];
  for (const raw of value.slice(0, 20)) {
    if (!isRecord4(raw)) continue;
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
    if (!isRecord4(raw)) continue;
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
function normalizeOutputVariables(value) {
  if (!Array.isArray(value)) return [];
  const out = [];
  const names = /* @__PURE__ */ new Set();
  for (const raw of value.slice(0, 32)) {
    if (!isRecord4(raw)) continue;
    const name2 = (boundedString(raw.name, 80) ?? "").trim();
    if (!VARIABLE_NAME.test(name2)) {
      throw new StudioValidationError(`\u8F93\u51FA\u53D8\u91CF\u540D\u4E0D\u5408\u6CD5\uFF1A${name2 || "\uFF08\u7A7A\uFF09"}\uFF08\u9700\u4EE5\u5B57\u6BCD/\u4E0B\u5212\u7EBF\u5F00\u5934\uFF0C\u4EC5\u542B\u5B57\u6BCD\u3001\u6570\u5B57\u3001\u4E0B\u5212\u7EBF\uFF09`);
    }
    if (names.has(name2)) throw new StudioValidationError(`\u8F93\u51FA\u53D8\u91CF\u540D\u91CD\u590D\uFF1A${name2}`);
    names.add(name2);
    const rawValue = boundedString(raw.value, 32e3)?.trim() ?? "";
    if (rawValue === "") throw new StudioValidationError(`\u8F93\u51FA\u53D8\u91CF\u300C${name2}\u300D\u7F3A\u5C11\u6570\u636E\u6765\u6E90`);
    const typeRaw = boundedString(raw.type, 40) ?? "string";
    const type = STUDIO_OUTPUT_VALUE_TYPES.includes(typeRaw) ? typeRaw : "string";
    out.push({ name: name2, value: rawValue, type });
  }
  return out;
}
var CLASSIFIER_CLASS_ID = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/;
function normalizeClassifierClasses(value) {
  if (!Array.isArray(value)) throw new StudioValidationError("\u95EE\u9898\u5206\u7C7B\u5668\u81F3\u5C11\u9700\u8981\u4E00\u4E2A\u5206\u7C7B");
  if (value.length === 0) throw new StudioValidationError("\u95EE\u9898\u5206\u7C7B\u5668\u81F3\u5C11\u9700\u8981\u4E00\u4E2A\u5206\u7C7B");
  if (value.length > STUDIO_QUESTION_CLASSIFIER_MAX_CLASSES) {
    throw new StudioValidationError(`\u95EE\u9898\u5206\u7C7B\u5668\u5206\u7C7B\u8FC7\u591A\uFF08\u4E0A\u9650 ${STUDIO_QUESTION_CLASSIFIER_MAX_CLASSES}\uFF09`);
  }
  const out = [];
  const ids = /* @__PURE__ */ new Set();
  for (const [index, raw] of value.entries()) {
    if (!isRecord4(raw)) throw new StudioValidationError(`\u95EE\u9898\u5206\u7C7B\u5668\u7B2C ${index + 1} \u4E2A\u5206\u7C7B\u5FC5\u987B\u662F\u5BF9\u8C61`);
    const id = (boundedString(raw.id, 64) ?? "").trim();
    if (!CLASSIFIER_CLASS_ID.test(id)) {
      throw new StudioValidationError(`\u95EE\u9898\u5206\u7C7B\u5668\u5206\u7C7B id \u4E0D\u5408\u6CD5\uFF1A${id || "\uFF08\u7A7A\uFF09"}\uFF08\u9700\u4E3A\u5B57\u6BCD/\u6570\u5B57/\u4E0B\u5212\u7EBF/\u8FDE\u5B57\u7B26\uFF0C\u957F\u5EA6 1\u201364\uFF09`);
    }
    if (ids.has(id)) throw new StudioValidationError(`\u95EE\u9898\u5206\u7C7B\u5668\u5206\u7C7B id \u91CD\u590D\uFF1A${id}`);
    ids.add(id);
    const name2 = (boundedString(raw.name, 4e3) ?? "").trim();
    if (name2 === "") throw new StudioValidationError(`\u95EE\u9898\u5206\u7C7B\u5668\u5206\u7C7B\u300C${id}\u300D\u7F3A\u5C11\u63CF\u8FF0`);
    const label = (boundedString(raw.label, 200) ?? "").trim() || `CLASS ${index + 1}`;
    out.push({ id, name: name2, label });
  }
  return out;
}
var EXTRACTOR_LEGACY_TYPE_MAP = {
  bool: "boolean",
  select: "string"
};
function normalizeExtractorParameters(value) {
  if (!Array.isArray(value) || value.length === 0) {
    throw new StudioValidationError("\u53C2\u6570\u63D0\u53D6\u5668\u81F3\u5C11\u9700\u8981\u4E00\u4E2A\u63D0\u53D6\u53C2\u6570");
  }
  if (value.length > STUDIO_PARAMETER_EXTRACTOR_MAX_PARAMETERS) {
    throw new StudioValidationError(`\u53C2\u6570\u63D0\u53D6\u5668\u53C2\u6570\u8FC7\u591A\uFF08\u4E0A\u9650 ${STUDIO_PARAMETER_EXTRACTOR_MAX_PARAMETERS}\uFF09`);
  }
  const out = [];
  const names = /* @__PURE__ */ new Set();
  for (const [index, raw] of value.entries()) {
    if (!isRecord4(raw)) throw new StudioValidationError(`\u53C2\u6570\u63D0\u53D6\u5668\u7B2C ${index + 1} \u4E2A\u53C2\u6570\u5FC5\u987B\u662F\u5BF9\u8C61`);
    const name2 = (boundedString(raw.name, 80) ?? "").trim();
    if (name2.length > 30 || !VARIABLE_NAME.test(name2)) {
      throw new StudioValidationError(`\u63D0\u53D6\u53C2\u6570\u540D\u4E0D\u5408\u6CD5\uFF1A${name2 || "\uFF08\u7A7A\uFF09"}\uFF08\u9700\u4EE5\u5B57\u6BCD/\u4E0B\u5212\u7EBF\u5F00\u5934\uFF0C\u4EC5\u542B\u5B57\u6BCD\u3001\u6570\u5B57\u3001\u4E0B\u5212\u7EBF\uFF0C\u6700\u957F 30 \u5B57\u7B26\uFF09`);
    }
    if (name2.startsWith("__")) {
      throw new StudioValidationError(`\u63D0\u53D6\u53C2\u6570\u540D\u300C${name2}\u300D\u4E3A\u4FDD\u7559\u540D\u79F0\uFF08\u4E0D\u80FD\u4EE5 __ \u5F00\u5934\uFF09`);
    }
    if (names.has(name2)) throw new StudioValidationError(`\u63D0\u53D6\u53C2\u6570\u540D\u91CD\u590D\uFF1A${name2}`);
    names.add(name2);
    const typeRaw = (boundedString(raw.type, 40) ?? "string").trim();
    const canonical = STUDIO_PARAMETER_EXTRACTOR_TYPES.includes(typeRaw) ? typeRaw : EXTRACTOR_LEGACY_TYPE_MAP[typeRaw];
    if (!canonical) throw new StudioValidationError(`\u63D0\u53D6\u53C2\u6570\u300C${name2}\u300D\u7C7B\u578B\u4E0D\u652F\u6301\uFF1A${typeRaw || "\uFF08\u7A7A\uFF09"}`);
    const description = (boundedString(raw.description, 4e3) ?? "").trim();
    if (description === "") throw new StudioValidationError(`\u63D0\u53D6\u53C2\u6570\u300C${name2}\u300D\u7F3A\u5C11\u63CF\u8FF0`);
    const options = [];
    if (canonical === "string" && Array.isArray(raw.options)) {
      for (const rawOption of raw.options.slice(0, 50)) {
        const option = (boundedString(rawOption, 500) ?? "").trim();
        if (option !== "" && !options.includes(option)) options.push(option);
      }
    }
    out.push({
      name: name2,
      type: canonical,
      description,
      required: raw.required === true,
      ...options.length > 0 ? { options } : {}
    });
  }
  return out;
}
var AGGREGATOR_REF = /^\{\{\s*(?:input|#[^{}]+#)\s*\}\}$/;
function normalizeAggregatorType(value) {
  const raw = typeof value === "string" ? value.trim() : "";
  return STUDIO_AGGREGATOR_VALUE_TYPES.includes(raw) ? raw : "any";
}
function normalizeAggregatorVariables(value, label, allowEmpty) {
  if (value === void 0 || value === null) {
    if (allowEmpty) return [];
    throw new StudioValidationError(`${label}\u81F3\u5C11\u9700\u8981\u4E00\u4E2A\u53D8\u91CF`);
  }
  if (!Array.isArray(value)) throw new StudioValidationError(`${label}\u7684\u53D8\u91CF\u5FC5\u987B\u662F\u6570\u7EC4`);
  if (value.length > STUDIO_AGGREGATOR_MAX_VARIABLES) {
    throw new StudioValidationError(`${label}\u53D8\u91CF\u8FC7\u591A\uFF08\u4E0A\u9650 ${STUDIO_AGGREGATOR_MAX_VARIABLES}\uFF09`);
  }
  const out = [];
  for (const raw of value) {
    const ref = (boundedString(raw, 32e3) ?? "").trim();
    if (ref === "") throw new StudioValidationError(`${label}\u5B58\u5728\u7A7A\u53D8\u91CF`);
    if (!AGGREGATOR_REF.test(ref)) {
      throw new StudioValidationError(`${label}\u7684\u53D8\u91CF\u5FC5\u987B\u662F\u5355\u4E2A\u5F15\u7528\uFF1A${ref}\uFF08\u4F8B\u5982 {{input}} \u6216 {{#nodes.<id>.<field>#}}\uFF09`);
    }
    out.push(ref);
  }
  if (!allowEmpty && out.length === 0) throw new StudioValidationError(`${label}\u81F3\u5C11\u9700\u8981\u4E00\u4E2A\u53D8\u91CF`);
  return out;
}
function normalizeAggregatorGroups(value, groupEnabled) {
  if (value === void 0 || value === null) {
    if (groupEnabled) throw new StudioValidationError("\u53D8\u91CF\u805A\u5408\u5668\u542F\u7528\u4E86\u805A\u5408\u5206\u7EC4\uFF0C\u4F46\u81F3\u5C11\u9700\u8981\u4E00\u4E2A\u5206\u7EC4");
    return [];
  }
  if (!Array.isArray(value)) throw new StudioValidationError("\u53D8\u91CF\u805A\u5408\u5668\u7684\u805A\u5408\u5206\u7EC4\u5FC5\u987B\u662F\u6570\u7EC4");
  if (groupEnabled && value.length === 0) {
    throw new StudioValidationError("\u53D8\u91CF\u805A\u5408\u5668\u542F\u7528\u4E86\u805A\u5408\u5206\u7EC4\uFF0C\u4F46\u81F3\u5C11\u9700\u8981\u4E00\u4E2A\u5206\u7EC4");
  }
  if (value.length > STUDIO_AGGREGATOR_MAX_GROUPS) {
    throw new StudioValidationError(`\u53D8\u91CF\u805A\u5408\u5668\u5206\u7EC4\u8FC7\u591A\uFF08\u4E0A\u9650 ${STUDIO_AGGREGATOR_MAX_GROUPS}\uFF09`);
  }
  const out = [];
  const names = /* @__PURE__ */ new Set();
  const ids = /* @__PURE__ */ new Set();
  for (const [index, raw] of value.entries()) {
    if (!isRecord4(raw)) throw new StudioValidationError(`\u53D8\u91CF\u805A\u5408\u5668\u7B2C ${index + 1} \u4E2A\u5206\u7EC4\u5FC5\u987B\u662F\u5BF9\u8C61`);
    const name2 = (boundedString(raw.groupName ?? raw.group_name, 200) ?? "").trim();
    if (name2.length > 30 || !VARIABLE_NAME.test(name2)) {
      throw new StudioValidationError(`\u53D8\u91CF\u805A\u5408\u5668\u5206\u7EC4\u540D\u4E0D\u5408\u6CD5\uFF1A${name2 || "\uFF08\u7A7A\uFF09"}\uFF08\u9700\u4EE5\u5B57\u6BCD/\u4E0B\u5212\u7EBF\u5F00\u5934\uFF0C\u4EC5\u542B\u5B57\u6BCD\u3001\u6570\u5B57\u3001\u4E0B\u5212\u7EBF\uFF0C\u6700\u957F 30 \u5B57\u7B26\uFF09`);
    }
    if (names.has(name2)) throw new StudioValidationError(`\u53D8\u91CF\u805A\u5408\u5668\u5206\u7EC4\u540D\u91CD\u590D\uFF1A${name2}`);
    names.add(name2);
    let groupId = (boundedString(raw.groupId ?? raw.group_id, 100) ?? "").trim();
    if (groupId === "" || ids.has(groupId)) {
      let suffix = index + 1;
      while (ids.has(`group_${suffix}`)) suffix += 1;
      groupId = `group_${suffix}`;
    }
    ids.add(groupId);
    const variables = normalizeAggregatorVariables(raw.variables, `\u53D8\u91CF\u805A\u5408\u5668\u5206\u7EC4\u300C${name2}\u300D`, false);
    out.push({
      groupId,
      groupName: name2,
      outputType: normalizeAggregatorType(raw.outputType ?? raw.output_type),
      variables
    });
  }
  return out;
}
function normalizeListConditionValue(value) {
  if (typeof value === "string") return value.slice(0, 4e3);
  if (typeof value === "number" || typeof value === "boolean") return String(value).slice(0, 4e3);
  if (Array.isArray(value)) {
    return JSON.stringify(value.slice(0, 100).map((item) => typeof item === "string" ? item : String(item))).slice(0, 4e3);
  }
  return "";
}
function normalizeListFilter(value) {
  if (!isRecord4(value)) return { enabled: false, conditions: [] };
  const conditions = [];
  if (Array.isArray(value.conditions)) {
    if (value.conditions.length > 20) {
      throw new StudioValidationError("\u5217\u8868\u64CD\u4F5C\u7B26\u8FC7\u6EE4\u6761\u4EF6\u8FC7\u591A\uFF08\u4E0A\u9650 20\uFF09");
    }
    for (const raw of value.conditions) {
      if (!isRecord4(raw)) throw new StudioValidationError("\u5217\u8868\u64CD\u4F5C\u7B26\u8FC7\u6EE4\u6761\u4EF6\u5FC5\u987B\u662F\u5BF9\u8C61");
      const operatorRaw = (boundedString(raw.operator ?? raw.comparison_operator, 40) ?? "contains").trim();
      if (!STUDIO_LIST_OPERATORS.includes(operatorRaw)) {
        throw new StudioValidationError(`\u5217\u8868\u64CD\u4F5C\u7B26\u4E0D\u652F\u6301\u7684\u6BD4\u8F83\u8FD0\u7B97\u7B26\uFF1A${operatorRaw || "\uFF08\u7A7A\uFF09"}`);
      }
      conditions.push({
        key: (boundedString(raw.key, 100) ?? "").trim(),
        operator: operatorRaw,
        value: normalizeListConditionValue(raw.value)
      });
    }
  }
  return { enabled: value.enabled === true, conditions };
}
var HEADER_NAME = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
var LOOP_VARIABLE_REF = /^\{\{\s*(?:input|#[^{}]+#)\s*\}\}$/;
var LOOP_VAR_TYPE_ALIASES = {
  string: "string",
  number: "number",
  boolean: "boolean",
  object: "object",
  "array[string]": "array[string]",
  "array[number]": "array[number]",
  "array[object]": "array[object]",
  "array[boolean]": "array[boolean]",
  array_string: "array[string]",
  array_number: "array[number]",
  array_object: "array[object]",
  array_boolean: "array[boolean]"
};
function canonicalizeLoopConstant(label, type, raw) {
  const text = typeof raw === "string" ? raw : raw === void 0 || raw === null ? "" : typeof raw === "object" ? JSON.stringify(raw) : String(raw);
  if (type === "string") return text;
  if (type === "number") {
    const parsed2 = typeof raw === "number" ? raw : Number(text.trim());
    if (text.trim() === "" || !Number.isFinite(parsed2)) {
      throw new StudioValidationError(`\u5FAA\u73AF\u53D8\u91CF\u300C${label}\u300D\u7684\u5E38\u91CF\u4E0D\u662F\u5408\u6CD5\u6570\u5B57`);
    }
    return String(parsed2);
  }
  if (type === "boolean") {
    if (typeof raw === "boolean") return raw ? "true" : "false";
    const normalized = text.trim().toLowerCase();
    if (normalized === "true" || normalized === "false") return normalized;
    throw new StudioValidationError(`\u5FAA\u73AF\u53D8\u91CF\u300C${label}\u300D\u7684\u5E38\u91CF\u4E0D\u662F\u5408\u6CD5\u5E03\u5C14\u503C\uFF08true/false\uFF09`);
  }
  let parsed;
  try {
    parsed = typeof raw === "object" && raw !== null ? raw : JSON.parse(text);
  } catch {
    throw new StudioValidationError(`\u5FAA\u73AF\u53D8\u91CF\u300C${label}\u300D\u7684\u5E38\u91CF\u4E0D\u662F\u5408\u6CD5 JSON\uFF08${type}\uFF09`);
  }
  if (type === "object") {
    if (!isRecord4(parsed)) throw new StudioValidationError(`\u5FAA\u73AF\u53D8\u91CF\u300C${label}\u300D\u7684\u5E38\u91CF\u5FC5\u987B\u662F JSON \u5BF9\u8C61`);
    return JSON.stringify(parsed);
  }
  if (!Array.isArray(parsed)) throw new StudioValidationError(`\u5FAA\u73AF\u53D8\u91CF\u300C${label}\u300D\u7684\u5E38\u91CF\u5FC5\u987B\u662F JSON \u6570\u7EC4\uFF08${type}\uFF09`);
  if (type === "array[string]" && !parsed.every((item) => typeof item === "string")) {
    throw new StudioValidationError(`\u5FAA\u73AF\u53D8\u91CF\u300C${label}\u300D\u7684\u6570\u7EC4\u5143\u7D20\u5FC5\u987B\u90FD\u662F\u5B57\u7B26\u4E32`);
  }
  if (type === "array[number]" && !parsed.every((item) => typeof item === "number" && Number.isFinite(item))) {
    throw new StudioValidationError(`\u5FAA\u73AF\u53D8\u91CF\u300C${label}\u300D\u7684\u6570\u7EC4\u5143\u7D20\u5FC5\u987B\u90FD\u662F\u6570\u5B57`);
  }
  if (type === "array[boolean]" && !parsed.every((item) => typeof item === "boolean")) {
    throw new StudioValidationError(`\u5FAA\u73AF\u53D8\u91CF\u300C${label}\u300D\u7684\u6570\u7EC4\u5143\u7D20\u5FC5\u987B\u90FD\u662F\u5E03\u5C14\u503C`);
  }
  if (type === "array[object]" && !parsed.every((item) => isRecord4(item))) {
    throw new StudioValidationError(`\u5FAA\u73AF\u53D8\u91CF\u300C${label}\u300D\u7684\u6570\u7EC4\u5143\u7D20\u5FC5\u987B\u90FD\u662F\u5BF9\u8C61`);
  }
  return JSON.stringify(parsed);
}
function normalizeLoopVariables(raw) {
  if (raw === void 0 || raw === null) return [];
  if (!Array.isArray(raw)) throw new StudioValidationError("\u5FAA\u73AF\u53D8\u91CF\u5FC5\u987B\u662F\u6570\u7EC4");
  if (raw.length > 20) throw new StudioValidationError("\u5FAA\u73AF\u53D8\u91CF\u8FC7\u591A\uFF08\u4E0A\u9650 20\uFF09");
  const out = [];
  const labels = /* @__PURE__ */ new Set();
  for (const item of raw) {
    if (!isRecord4(item)) throw new StudioValidationError("\u5FAA\u73AF\u53D8\u91CF\u5FC5\u987B\u662F\u5BF9\u8C61");
    const label = (boundedString(item.label ?? item.name, 80) ?? "").trim();
    if (!VARIABLE_NAME.test(label)) {
      throw new StudioValidationError(`\u5FAA\u73AF\u53D8\u91CF\u540D\u4E0D\u5408\u6CD5\uFF1A${label || "\uFF08\u7A7A\uFF09"}\uFF08\u9700\u4EE5\u5B57\u6BCD/\u4E0B\u5212\u7EBF\u5F00\u5934\uFF0C\u4EC5\u542B\u5B57\u6BCD\u3001\u6570\u5B57\u3001\u4E0B\u5212\u7EBF\uFF09`);
    }
    if (labels.has(label)) throw new StudioValidationError(`\u5FAA\u73AF\u53D8\u91CF\u540D\u91CD\u590D\uFF1A${label}`);
    labels.add(label);
    const typeRaw = boundedString(item.varType ?? item.var_type ?? "string", 30)?.trim().toLowerCase() ?? "string";
    const varType = LOOP_VAR_TYPE_ALIASES[typeRaw];
    if (!varType) throw new StudioValidationError(`\u5FAA\u73AF\u53D8\u91CF\u300C${label}\u300D\u7684\u7C7B\u578B\u4E0D\u53D7\u652F\u6301\uFF1A${typeRaw || "\uFF08\u7A7A\uFF09"}`);
    const valueTypeRaw = boundedString(item.valueType ?? item.value_type ?? "constant", 20)?.trim().toLowerCase() ?? "constant";
    if (valueTypeRaw !== "constant" && valueTypeRaw !== "variable") {
      throw new StudioValidationError(`\u5FAA\u73AF\u53D8\u91CF\u300C${label}\u300D\u7684\u53D6\u503C\u65B9\u5F0F\u5FC5\u987B\u662F constant \u6216 variable`);
    }
    let value;
    if (valueTypeRaw === "variable") {
      value = (boundedString(item.value, 4e3) ?? "").trim();
      if (!LOOP_VARIABLE_REF.test(value)) {
        throw new StudioValidationError(`\u5FAA\u73AF\u53D8\u91CF\u300C${label}\u300D\u4F7F\u7528\u53D8\u91CF\u6A21\u5F0F\u65F6\uFF0C\u521D\u503C\u5FC5\u987B\u662F\u5355\u4E2A\u53D8\u91CF\u5F15\u7528\uFF08\u5982 {{input}} \u6216 {{#nodes.<id>.<field>#}}\uFF09`);
      }
    } else {
      value = canonicalizeLoopConstant(label, varType, item.value);
    }
    out.push({ label, varType, valueType: valueTypeRaw, value });
  }
  return out;
}
function normalizeLoopBreakConditions(raw) {
  if (raw === void 0 || raw === null) return [];
  if (!Array.isArray(raw)) throw new StudioValidationError("\u5FAA\u73AF\u7EC8\u6B62\u6761\u4EF6\u5FC5\u987B\u662F\u6570\u7EC4");
  if (raw.length > 20) throw new StudioValidationError("\u5FAA\u73AF\u7EC8\u6B62\u6761\u4EF6\u8FC7\u591A\uFF08\u4E0A\u9650 20\uFF09");
  const out = [];
  for (const item of raw) {
    if (!isRecord4(item)) throw new StudioValidationError("\u5FAA\u73AF\u7EC8\u6B62\u6761\u4EF6\u5FC5\u987B\u662F\u5BF9\u8C61");
    const left = (boundedString(item.left, 4e3) ?? "").trim();
    if (left === "") throw new StudioValidationError("\u5FAA\u73AF\u7EC8\u6B62\u6761\u4EF6\u7F3A\u5C11\u5DE6\u503C\u53D8\u91CF\u5F15\u7528");
    const operatorRaw = boundedString(item.operator, 40)?.trim() ?? "";
    if (!COMPARISON_OPERATORS.includes(operatorRaw)) {
      throw new StudioValidationError(`\u5FAA\u73AF\u7EC8\u6B62\u6761\u4EF6\u7684\u4E0D\u652F\u6301\u8FD0\u7B97\u7B26\uFF1A${operatorRaw || "\uFF08\u7A7A\uFF09"}`);
    }
    const rightRaw = item.right;
    const right = typeof rightRaw === "string" ? rightRaw : rightRaw === void 0 || rightRaw === null ? "" : String(rightRaw);
    out.push({ left, operator: operatorRaw, right });
  }
  return out;
}
var HUMAN_INPUT_REF = /^\{\{\s*(?:input|#[^{}]+#)\s*\}\}$/;
var HUMAN_ACTION_ID = /^[A-Za-z_][A-Za-z0-9_]*$/;
function normalizeHumanInputFields(raw) {
  if (raw === void 0 || raw === null) return [];
  if (!Array.isArray(raw)) throw new StudioValidationError("\u4EBA\u5DE5\u4ECB\u5165\u7684\u8868\u5355\u5B57\u6BB5\u5FC5\u987B\u662F\u6570\u7EC4");
  if (raw.length > STUDIO_HUMAN_INPUT_MAX_FIELDS) {
    throw new StudioValidationError(`\u4EBA\u5DE5\u4ECB\u5165\u7684\u8868\u5355\u5B57\u6BB5\u8FC7\u591A\uFF08\u4E0A\u9650 ${STUDIO_HUMAN_INPUT_MAX_FIELDS}\uFF09`);
  }
  const out = [];
  const names = /* @__PURE__ */ new Set();
  for (const [index, item] of raw.entries()) {
    if (!isRecord4(item)) throw new StudioValidationError(`\u4EBA\u5DE5\u4ECB\u5165\u7B2C ${index + 1} \u4E2A\u8868\u5355\u5B57\u6BB5\u5FC5\u987B\u662F\u5BF9\u8C61`);
    const name2 = (boundedString(item.name, 60) ?? "").trim();
    if (name2.length > 30 || !VARIABLE_NAME.test(name2)) {
      throw new StudioValidationError(`\u4EBA\u5DE5\u4ECB\u5165\u5B57\u6BB5\u540D\u4E0D\u5408\u6CD5\uFF1A${name2 || "\uFF08\u7A7A\uFF09"}\uFF08\u9700\u4EE5\u5B57\u6BCD/\u4E0B\u5212\u7EBF\u5F00\u5934\uFF0C\u4EC5\u542B\u5B57\u6BCD\u3001\u6570\u5B57\u3001\u4E0B\u5212\u7EBF\uFF0C\u6700\u957F 30 \u5B57\u7B26\uFF09`);
    }
    if (names.has(name2)) throw new StudioValidationError(`\u4EBA\u5DE5\u4ECB\u5165\u5B57\u6BB5\u540D\u91CD\u590D\uFF1A${name2}`);
    names.add(name2);
    const typeRaw = (boundedString(item.type, 30) ?? "").trim();
    if (!STUDIO_HUMAN_INPUT_FIELD_TYPES.includes(typeRaw)) {
      throw new StudioValidationError(`\u4EBA\u5DE5\u4ECB\u5165\u5B57\u6BB5\u300C${name2}\u300D\u7684\u7C7B\u578B\u4E0D\u652F\u6301\uFF1A${typeRaw || "\uFF08\u7A7A\uFF09"}`);
    }
    const type = typeRaw;
    const field = { name: name2, type };
    if (type === "paragraph") {
      const source = item.defaultSource === "variable" ? "variable" : "constant";
      const value = boundedString(item.defaultValue, 2e4) ?? "";
      if (source === "variable" && !HUMAN_INPUT_REF.test(value.trim())) {
        throw new StudioValidationError(`\u4EBA\u5DE5\u4ECB\u5165\u5B57\u6BB5\u300C${name2}\u300D\u7684\u53D8\u91CF\u9ED8\u8BA4\u503C\u5FC5\u987B\u662F\u5355\u4E2A\u5F15\u7528\uFF08\u5982 {{input}} \u6216 {{#nodes.<id>.<field>#}}\uFF09`);
      }
      field.defaultSource = source;
      field.defaultValue = source === "variable" ? value.trim() : value;
    }
    if (type === "select") {
      const options = [];
      if (Array.isArray(item.options)) {
        for (const rawOption of item.options.slice(0, 50)) {
          const option = boundedString(rawOption, 500) ?? "";
          if (option.trim() === "" || options.includes(option)) continue;
          options.push(option);
        }
      }
      field.options = options;
    }
    out.push(field);
  }
  return out;
}
function normalizeHumanInputActions(raw) {
  if (raw === void 0 || raw === null) return [];
  if (!Array.isArray(raw)) throw new StudioValidationError("\u4EBA\u5DE5\u4ECB\u5165\u7684\u52A8\u4F5C\u5FC5\u987B\u662F\u6570\u7EC4");
  if (raw.length > STUDIO_HUMAN_INPUT_MAX_ACTIONS) {
    throw new StudioValidationError(`\u4EBA\u5DE5\u4ECB\u5165\u7684\u52A8\u4F5C\u8FC7\u591A\uFF08\u4E0A\u9650 ${STUDIO_HUMAN_INPUT_MAX_ACTIONS}\uFF09`);
  }
  const out = [];
  const ids = /* @__PURE__ */ new Set();
  for (const [index, item] of raw.entries()) {
    if (!isRecord4(item)) throw new StudioValidationError(`\u4EBA\u5DE5\u4ECB\u5165\u7B2C ${index + 1} \u4E2A\u52A8\u4F5C\u5FC5\u987B\u662F\u5BF9\u8C61`);
    const id = (boundedString(item.id, 40) ?? "").trim();
    if (id.length > 20 || !HUMAN_ACTION_ID.test(id)) {
      throw new StudioValidationError(`\u4EBA\u5DE5\u4ECB\u5165\u52A8\u4F5C id \u4E0D\u5408\u6CD5\uFF1A${id || "\uFF08\u7A7A\uFF09"}\uFF08\u9700\u4EE5\u5B57\u6BCD/\u4E0B\u5212\u7EBF\u5F00\u5934\uFF0C\u4EC5\u542B\u5B57\u6BCD\u3001\u6570\u5B57\u3001\u4E0B\u5212\u7EBF\uFF0C\u6700\u957F 20 \u5B57\u7B26\uFF09`);
    }
    if (id === "__timeout") {
      throw new StudioValidationError("\u4EBA\u5DE5\u4ECB\u5165\u52A8\u4F5C id \u4E0D\u80FD\u4F7F\u7528\u4FDD\u7559\u503C __timeout");
    }
    if (ids.has(id)) throw new StudioValidationError(`\u4EBA\u5DE5\u4ECB\u5165\u52A8\u4F5C id \u91CD\u590D\uFF1A${id}`);
    ids.add(id);
    const title = (boundedString(item.title, 100) ?? "").trim();
    if (title === "") throw new StudioValidationError(`\u4EBA\u5DE5\u4ECB\u5165\u52A8\u4F5C\u300C${id}\u300D\u7F3A\u5C11\u6309\u94AE\u6807\u9898`);
    const styleRaw = boundedString(item.buttonStyle, 20) ?? "default";
    if (!STUDIO_HUMAN_INPUT_ACTION_STYLES.includes(styleRaw)) {
      throw new StudioValidationError(`\u4EBA\u5DE5\u4ECB\u5165\u52A8\u4F5C\u300C${id}\u300D\u7684\u6309\u94AE\u6837\u5F0F\u4E0D\u652F\u6301\uFF1A${styleRaw}`);
    }
    out.push({ id, title, buttonStyle: styleRaw });
  }
  return out;
}
function normalizeHumanInputTimeout(raw, unitRaw) {
  let timeout = STUDIO_HUMAN_INPUT_DEFAULT_TIMEOUT;
  if (raw !== void 0) {
    if (typeof raw !== "number" || !Number.isFinite(raw) || !Number.isInteger(raw) || raw < 1 || raw > STUDIO_HUMAN_INPUT_MAX_TIMEOUT) {
      throw new StudioValidationError(`\u4EBA\u5DE5\u4ECB\u5165\u8D85\u65F6\u65F6\u95F4\u5FC5\u987B\u4E3A 1\u2013${STUDIO_HUMAN_INPUT_MAX_TIMEOUT} \u7684\u6574\u6570`);
    }
    timeout = raw;
  }
  const unitText = typeof unitRaw === "string" ? unitRaw.trim() : "";
  if (unitText !== "" && unitText !== "hour" && unitText !== "day") {
    throw new StudioValidationError(`\u4EBA\u5DE5\u4ECB\u5165\u8D85\u65F6\u5355\u4F4D\u4E0D\u652F\u6301\uFF1A${unitText}`);
  }
  return { timeout, unit: unitText === "day" ? "day" : "hour" };
}
function normalizeScheduleWeekdays(raw) {
  if (raw === void 0) return ["sun"];
  if (!Array.isArray(raw)) throw new StudioValidationError("\u5B9A\u65F6\u89E6\u53D1\u5668\u7684\u661F\u671F\u914D\u7F6E\u5FC5\u987B\u662F\u6570\u7EC4");
  const out = [];
  for (const item of raw) {
    if (typeof item !== "string" || !STUDIO_SCHEDULE_WEEKDAYS.includes(item)) {
      throw new StudioValidationError(`\u5B9A\u65F6\u89E6\u53D1\u5668\u7684\u661F\u671F\u4E0D\u5408\u6CD5\uFF1A${String(item)}`);
    }
    const weekday = item;
    if (!out.includes(weekday)) out.push(weekday);
  }
  return out;
}
function normalizeScheduleMonthlyDays(raw) {
  if (raw === void 0) return [1];
  if (!Array.isArray(raw)) throw new StudioValidationError("\u5B9A\u65F6\u89E6\u53D1\u5668\u7684\u6BCF\u6708\u65E5\u671F\u914D\u7F6E\u5FC5\u987B\u662F\u6570\u7EC4");
  const out = [];
  for (const item of raw) {
    if (item === "last") {
      if (!out.includes("last")) out.push("last");
      continue;
    }
    if (typeof item !== "number" || !Number.isFinite(item) || !Number.isInteger(item) || item < 1 || item > 31) {
      throw new StudioValidationError(`\u5B9A\u65F6\u89E6\u53D1\u5668\u7684\u6BCF\u6708\u65E5\u671F\u4E0D\u5408\u6CD5\uFF1A${String(item)}\uFF08\u9700\u4E3A 1\u201331 \u6216 last\uFF09`);
    }
    if (!out.includes(item)) out.push(item);
  }
  return out;
}
function normalizeScheduleVisualConfig(raw, frequency) {
  const source = isRecord4(raw) ? raw : {};
  const defaults = defaultScheduleVisualConfig();
  const time = source.time === void 0 ? defaults.time : canonicalScheduleTime(source.time);
  if (time === null) {
    throw new StudioValidationError(`\u5B9A\u65F6\u89E6\u53D1\u5668\u7684\u6267\u884C\u65F6\u95F4\u4E0D\u5408\u6CD5\uFF1A${String(source.time)}\uFF08\u9700\u4E3A 12 \u5C0F\u65F6\u5236\uFF0C\u5982 12:00 AM \u6216 2:30 PM\uFF09`);
  }
  const rawWeekdays = normalizeScheduleWeekdays(source.weekdays);
  const weekdays = rawWeekdays.length > 0 ? rawWeekdays : ["sun"];
  if (frequency === "weekly" && rawWeekdays.length === 0) {
    throw new StudioValidationError("\u6BCF\u5468\u5B9A\u65F6\u89E6\u53D1\u5668\u81F3\u5C11\u9700\u8981\u9009\u62E9\u4E00\u4E2A\u661F\u671F");
  }
  const onMinuteRaw = source.onMinute;
  let onMinute = defaults.onMinute;
  if (onMinuteRaw !== void 0) {
    if (typeof onMinuteRaw !== "number" || !Number.isFinite(onMinuteRaw) || !Number.isInteger(onMinuteRaw) || onMinuteRaw < 0 || onMinuteRaw > 59) {
      throw new StudioValidationError("\u5B9A\u65F6\u89E6\u53D1\u5668\u7684\u5206\u949F\u6570\u5FC5\u987B\u4E3A 0\u201359 \u7684\u6574\u6570");
    }
    onMinute = onMinuteRaw;
  }
  const rawMonthlyDays = normalizeScheduleMonthlyDays(source.monthlyDays);
  const monthlyDays = rawMonthlyDays.length > 0 ? rawMonthlyDays : [1];
  if (frequency === "monthly" && rawMonthlyDays.length === 0) {
    throw new StudioValidationError("\u6BCF\u6708\u5B9A\u65F6\u89E6\u53D1\u5668\u81F3\u5C11\u9700\u8981\u9009\u62E9\u4E00\u4E2A\u65E5\u671F");
  }
  return { time, weekdays, onMinute, monthlyDays };
}
function normalizeTriggerJsonObjectText(raw, label, max = 1e5) {
  if (raw === void 0 || raw === null) return "";
  let parsed;
  if (typeof raw === "string") {
    if (raw.trim() === "") return "";
    try {
      parsed = JSON.parse(raw);
    } catch (error) {
      throw new StudioValidationError(`${label}\u4E0D\u662F\u5408\u6CD5 JSON\uFF1A${error instanceof Error ? error.message : String(error)}`);
    }
  } else {
    parsed = raw;
  }
  if (!isRecord4(parsed)) throw new StudioValidationError(`${label}\u5FC5\u987B\u662F JSON \u5BF9\u8C61`);
  const text = JSON.stringify(parsed, null, 2);
  if (text.length > max) throw new StudioValidationError(`${label}\u8FC7\u957F\uFF08\u4E0A\u9650 ${max} \u5B57\u7B26\uFF09`);
  return text;
}
function normalizeHeaders(value) {
  if (!Array.isArray(value)) return [];
  const out = [];
  for (const raw of value.slice(0, 30)) {
    if (!isRecord4(raw)) continue;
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
  if (!isRecord4(raw)) throw new StudioValidationError("\u5DE5\u4F5C\u6D41\u5FC5\u987B\u662F\u4E00\u4E2A JSON \u5BF9\u8C61");
  if (raw.kind !== void 0 && raw.kind !== "app") throw new StudioValidationError("\u5DE5\u4F5C\u6D41 kind \u5FC5\u987B\u4E3A app");
  if (raw.version !== void 0 && raw.version !== "0.1.0" && raw.version !== "0.2.0") {
    throw new StudioValidationError(`\u4E0D\u652F\u6301\u7684\u5DE5\u4F5C\u6D41\u7248\u672C\uFF1A${String(raw.version)}`);
  }
  const workflow = isRecord4(raw.workflow) ? raw.workflow : void 0;
  const graph = workflow && isRecord4(workflow.graph) ? workflow.graph : isRecord4(raw.graph) ? raw.graph : void 0;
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
    if (!isRecord4(rawNode)) throw new StudioValidationError("\u8282\u70B9\u5FC5\u987B\u662F\u5BF9\u8C61");
    const id = boundedString(rawNode.id, 160);
    if (!id) throw new StudioValidationError("\u8282\u70B9\u7F3A\u5C11 id");
    if (ids.has(id)) throw new StudioValidationError(`\u8282\u70B9 id \u91CD\u590D\uFF1A${id}`);
    ids.add(id);
    const kind = rawNode.type;
    if (typeof kind !== "string" || !STUDIO_NODE_KINDS.includes(kind)) {
      throw new StudioValidationError(`\u4E0D\u652F\u6301\u7684\u8282\u70B9\u7C7B\u578B\uFF1A${String(kind)}`);
    }
    const nodeKind = kind;
    const data = isRecord4(rawNode.data) ? rawNode.data : {};
    const rawContainer = rawNode.containerId ?? rawNode.container_id ?? rawNode.parentId ?? data.containerId ?? data.container_id ?? data.iteration_id ?? data.loop_id;
    const containerId = boundedString(rawContainer, 160)?.trim() || void 0;
    const title = boundedString(data.title, 200) || NODE_TITLE_FALLBACK[nodeKind];
    const nodeData = { kind: nodeKind, title };
    if (nodeKind === "start") {
      const input = boundedString(data.input, 2e4);
      if (input !== void 0) nodeData.input = input;
    }
    if (nodeKind === "trigger-schedule") {
      const modeRaw = data.scheduleMode === void 0 ? "visual" : data.scheduleMode;
      if (typeof modeRaw !== "string" || !STUDIO_SCHEDULE_MODES.includes(modeRaw)) {
        throw new StudioValidationError(`\u5B9A\u65F6\u89E6\u53D1\u5668\u7684\u6A21\u5F0F\u4E0D\u652F\u6301\uFF1A${String(modeRaw)}`);
      }
      const mode = modeRaw;
      const frequencyRaw = data.scheduleFrequency === void 0 ? "daily" : data.scheduleFrequency;
      if (typeof frequencyRaw !== "string" || !STUDIO_SCHEDULE_FREQUENCIES.includes(frequencyRaw)) {
        throw new StudioValidationError(`\u5B9A\u65F6\u89E6\u53D1\u5668\u7684\u9891\u7387\u4E0D\u652F\u6301\uFF1A${String(frequencyRaw)}`);
      }
      const frequency = frequencyRaw;
      const timezone = (boundedString(data.scheduleTimezone, 100) ?? "UTC").trim() || "UTC";
      if (!isValidTimezone(timezone)) {
        throw new StudioValidationError(`\u5B9A\u65F6\u89E6\u53D1\u5668\u7684\u65F6\u533A\u4E0D\u5408\u6CD5\uFF1A${timezone}`);
      }
      const cronExpression = boundedString(data.scheduleCronExpression, 200)?.trim() ?? "";
      if (mode === "cron" && cronExpression === "") {
        throw new StudioValidationError("Cron \u6A21\u5F0F\u9700\u8981\u586B\u5199 cron_expression\uFF085 \u5B57\u6BB5\u8868\u8FBE\u5F0F\u6216 @ \u5B8F\uFF09");
      }
      const visualConfig = normalizeScheduleVisualConfig(
        data.scheduleVisualConfig ?? data.visual_config,
        frequency
      );
      const spec = { mode, frequency, cronExpression, visualConfig, timezone };
      try {
        validateScheduleSpec(spec);
      } catch (error) {
        if (error instanceof ScheduleConfigError) throw new StudioValidationError(error.message);
        throw error;
      }
      nodeData.scheduleMode = mode;
      nodeData.scheduleFrequency = frequency;
      nodeData.scheduleCronExpression = cronExpression;
      nodeData.scheduleVisualConfig = visualConfig;
      nodeData.scheduleTimezone = timezone;
      nodeData.scheduleEnabled = data.scheduleEnabled !== false;
    }
    if (nodeKind === "trigger-integration") {
      nodeData.integrationEventName = (boundedString(data.integrationEventName, 200) ?? "").trim();
      const eventLabel = boundedString(data.integrationEventLabel, 200);
      if (eventLabel !== void 0) nodeData.integrationEventLabel = eventLabel.trim();
      const providerId = boundedString(data.integrationProviderId, 200);
      if (providerId !== void 0) nodeData.integrationProviderId = providerId.trim();
      const providerType = boundedString(data.integrationProviderType, 100);
      if (providerType !== void 0) nodeData.integrationProviderType = providerType.trim();
      const providerName = boundedString(data.integrationProviderName, 200);
      if (providerName !== void 0) nodeData.integrationProviderName = providerName.trim();
      const subscriptionId = boundedString(data.integrationSubscriptionId, 200);
      if (subscriptionId !== void 0) nodeData.integrationSubscriptionId = subscriptionId.trim();
      const pluginUniqueIdentifier = boundedString(data.integrationPluginUniqueIdentifier, 300);
      if (pluginUniqueIdentifier !== void 0) nodeData.integrationPluginUniqueIdentifier = pluginUniqueIdentifier.trim();
      const pluginId = boundedString(data.integrationPluginId, 200);
      if (pluginId !== void 0) nodeData.integrationPluginId = pluginId.trim();
      const version = boundedString(data.integrationVersion, 100);
      if (version !== void 0) nodeData.integrationVersion = version.trim();
      const eventNodeVersion = boundedString(data.integrationEventNodeVersion, 100);
      if (eventNodeVersion !== void 0) nodeData.integrationEventNodeVersion = eventNodeVersion.trim();
      const rawSchema = data.integrationOutputSchema;
      const schemaEmpty = rawSchema === void 0 || rawSchema === null || typeof rawSchema === "string" && rawSchema.trim() === "";
      if (schemaEmpty) {
        nodeData.integrationOutputSchema = "";
      } else {
        try {
          const parsed = parseIntegrationOutputSchema(rawSchema);
          nodeData.integrationOutputSchema = JSON.stringify(parsed.schema, null, 2);
        } catch (error) {
          if (error instanceof IntegrationSchemaError) throw new StudioValidationError(error.message);
          throw error;
        }
      }
      const rawParameters = data.integrationEventParameters;
      const parametersEmpty = rawParameters === void 0 || rawParameters === null || typeof rawParameters === "string" && rawParameters.trim() === "";
      if (parametersEmpty) {
        nodeData.integrationEventParameters = "";
      } else {
        try {
          const parsed = parseIntegrationEventParameters(rawParameters);
          nodeData.integrationEventParameters = JSON.stringify(parsed, null, 2);
        } catch (error) {
          if (error instanceof IntegrationSchemaError) throw new StudioValidationError(error.message);
          throw error;
        }
      }
      nodeData.integrationEventConfigurations = normalizeTriggerJsonObjectText(
        data.integrationEventConfigurations,
        "\u96C6\u6210\u89E6\u53D1\u5668\u7684\u4E8B\u4EF6\u914D\u7F6E"
      );
    }
    if (nodeKind === "trigger-webhook") {
      try {
        nodeData.webhookMethod = normalizeWebhookMethod(data.webhookMethod ?? "POST");
        nodeData.webhookContentType = normalizeWebhookContentType(data.webhookContentType ?? "application/json");
        nodeData.webhookHeaders = normalizeWebhookHeaders(data.webhookHeaders);
        nodeData.webhookParams = normalizeWebhookQueryParams(data.webhookParams);
        nodeData.webhookBody = normalizeWebhookBodyParams(data.webhookBody);
        nodeData.webhookAsyncMode = normalizeWebhookAsyncMode(data.webhookAsyncMode);
        nodeData.webhookStatusCode = normalizeWebhookStatusCode(data.webhookStatusCode);
        nodeData.webhookResponseBody = boundedString(data.webhookResponseBody, 32e3) ?? "";
      } catch (error) {
        if (error instanceof WebhookSchemaError) throw new StudioValidationError(error.message);
        throw error;
      }
    }
    if (nodeKind === "answer") {
      const answer = boundedString(data.answer, 32e3);
      nodeData.answer = answer !== void 0 && answer.trim() !== "" ? answer : "{{input}}";
    }
    if (nodeKind === "end") {
      const outputVariables = normalizeOutputVariables(data.outputs);
      if (outputVariables.length > 0) nodeData.outputs = outputVariables;
    }
    if (nodeKind === "llm" || nodeKind === "agent" || nodeKind === "tool") {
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
      if (nodeKind === "llm") {
        const rawSelector = data.modelSelector ?? data.model_selector;
        if (rawSelector !== void 0 && rawSelector !== null) {
          if (!Array.isArray(rawSelector) || rawSelector.length !== 2 || rawSelector[0] !== "env" || typeof rawSelector[1] !== "string" || !VARIABLE_NAME.test(rawSelector[1].trim())) {
            throw new StudioValidationError('LLM \u8282\u70B9 modelSelector \u5FC5\u987B\u4E3A ["env", \u53D8\u91CF\u540D]');
          }
          nodeData.modelSelector = ["env", rawSelector[1].trim()];
        }
        const rawMessages = data.promptMessages;
        if (Array.isArray(rawMessages)) {
          const messages = [];
          for (const rawMessage of rawMessages.slice(0, 64)) {
            if (!isRecord4(rawMessage)) continue;
            const role = rawMessage.role === "system" || rawMessage.role === "user" || rawMessage.role === "assistant" ? rawMessage.role : void 0;
            if (!role) continue;
            const editionRaw = rawMessage.editionType ?? rawMessage.edition_type;
            const editionType = editionRaw === "jinja2" ? "jinja2" : editionRaw === "text" ? "text" : void 0;
            const jinja2Text = boundedString(rawMessage.jinja2Text ?? rawMessage.jinja2_text, 32e3);
            messages.push({
              role,
              text: boundedString(rawMessage.text, 32e3) ?? "",
              ...editionType ? { editionType } : {},
              ...jinja2Text !== void 0 ? { jinja2Text } : {}
            });
          }
          if (messages.length > 0) nodeData.promptMessages = messages;
        }
        const jinja2Variables = normalizeJinja2Variables(data.jinja2Variables);
        if (jinja2Variables.length > 0) nodeData.jinja2Variables = jinja2Variables;
        if (isRecord4(data.context)) {
          const contextVariable = boundedString(data.context.variable, 4e3)?.trim() ?? "";
          const contextEnabled = data.context.enabled === true;
          if (contextEnabled || contextVariable !== "") {
            nodeData.context = {
              enabled: contextEnabled,
              ...contextVariable !== "" ? { variable: contextVariable } : {}
            };
          }
        }
        if (isRecord4(data.vision)) {
          const rawPaths = Array.isArray(data.vision.imagePaths) ? data.vision.imagePaths : [];
          const imagePaths = [];
          for (const rawPath of rawPaths.slice(0, 32)) {
            const path7 = boundedString(rawPath, 2e3)?.trim() ?? "";
            if (path7 !== "" && !imagePaths.includes(path7)) imagePaths.push(path7);
            if (imagePaths.length >= 8) break;
          }
          const detail = data.vision.detail === "low" ? "low" : data.vision.detail === "high" ? "high" : void 0;
          if (data.vision.enabled === true || imagePaths.length > 0) {
            nodeData.vision = {
              enabled: data.vision.enabled === true,
              ...imagePaths.length > 0 ? { imagePaths } : {},
              ...detail ? { detail } : {}
            };
          }
        }
        const temperature = finiteNumber(data.temperature);
        if (temperature !== void 0 && temperature >= 0 && temperature <= 2) nodeData.temperature = temperature;
        const maxTokens = finiteNumber(data.maxTokens);
        if (maxTokens !== void 0 && maxTokens >= 1 && maxTokens <= 1e6) nodeData.maxTokens = Math.floor(maxTokens);
        if (data.separateReasoning === true) nodeData.separateReasoning = true;
        if (data.structuredOutputEnabled === true) nodeData.structuredOutputEnabled = true;
        const structuredOutputSchema = boundedString(data.structuredOutputSchema, 1e5);
        if (structuredOutputSchema !== void 0) nodeData.structuredOutputSchema = structuredOutputSchema;
      }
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
    if (nodeKind === "agent" || nodeKind === "tool") {
      const presetId = boundedString(data.presetId, 100);
      if (presetId !== void 0) nodeData.presetId = presetId;
      const cwd = boundedString(data.cwd, 1e3);
      if (cwd !== void 0) nodeData.cwd = cwd;
      const timeout = finiteNumber(data.timeoutMs);
      if (timeout !== void 0 && timeout >= 1e3 && timeout <= 6e5) nodeData.timeoutMs = Math.floor(timeout);
      const maxSteps = finiteNumber(data.maxSteps);
      if (maxSteps !== void 0 && maxSteps >= 1 && maxSteps <= 1e3) nodeData.maxSteps = Math.floor(maxSteps);
      if (nodeKind === "tool" && Array.isArray(data.allowedTools)) {
        const tools = [];
        const seen = /* @__PURE__ */ new Set();
        for (const raw2 of data.allowedTools.slice(0, 100)) {
          const name3 = boundedString(raw2, 100);
          if (name3 === void 0) continue;
          const trimmed = name3.trim();
          if (trimmed === "" || seen.has(trimmed)) continue;
          seen.add(trimmed);
          tools.push(trimmed);
          if (tools.length >= 50) break;
        }
        if (tools.length > 0) nodeData.allowedTools = tools;
      }
    }
    if (nodeKind === "iteration") {
      const source = boundedString(data.iteratorSource ?? data.iterator_source, 32e3);
      nodeData.iteratorSource = source !== void 0 && source.trim() !== "" ? source : "{{input}}";
      const outputNodeId = boundedString(data.outputNodeId ?? data.output_node_id, 160);
      if (outputNodeId !== void 0) nodeData.outputNodeId = outputNodeId.trim();
      const outputField = boundedString(data.outputField ?? data.output_field, 100);
      nodeData.outputField = outputField !== void 0 && outputField.trim() !== "" ? outputField.trim() : "text";
      nodeData.isParallel = (data.isParallel ?? data.is_parallel) === true;
      const rawParallel = data.parallelNums ?? data.parallel_nums;
      let parallelNums = 10;
      if (rawParallel !== void 0) {
        const parsed = finiteNumber(rawParallel);
        if (parsed !== void 0 && (parsed < 1 || parsed > STUDIO_ITERATION_MAX_PARALLEL)) {
          throw new StudioValidationError(`\u8FED\u4EE3\u6700\u5927\u5E76\u53D1\u6570\u5FC5\u987B\u4E3A 1\u2013${STUDIO_ITERATION_MAX_PARALLEL}`);
        }
        if (parsed !== void 0) parallelNums = Math.floor(parsed);
      }
      nodeData.parallelNums = parallelNums;
      const modeRaw = data.errorHandleMode ?? data.error_handle_mode;
      nodeData.errorHandleMode = typeof modeRaw === "string" && STUDIO_ITERATION_ERROR_MODES.includes(modeRaw) ? modeRaw : "terminated";
      nodeData.flattenOutput = (data.flattenOutput ?? data.flatten_output) !== false;
      const orderRaw = data.bodyOrder ?? data.body_order;
      if (Array.isArray(orderRaw)) {
        const order = [];
        const seen = /* @__PURE__ */ new Set();
        for (const rawId of orderRaw.slice(0, 200)) {
          const id2 = boundedString(rawId, 160)?.trim() ?? "";
          if (id2 === "" || seen.has(id2)) continue;
          seen.add(id2);
          order.push(id2);
        }
        nodeData.bodyOrder = order;
      }
      const iteratorInputType = boundedString(data.iteratorInputType ?? data.iterator_input_type, 60);
      if (iteratorInputType !== void 0 && iteratorInputType.trim() !== "") {
        nodeData.iteratorInputType = iteratorInputType.trim();
      }
      const iteratorOutputType = boundedString(data.iteratorOutputType ?? data.output_type, 60);
      if (iteratorOutputType !== void 0 && iteratorOutputType.trim() !== "") {
        nodeData.iteratorOutputType = iteratorOutputType.trim();
      }
    }
    if (nodeKind === "loop") {
      const rawCount = data.loopCount ?? data.loop_count;
      let loopCount = 10;
      if (rawCount !== void 0) {
        if (typeof rawCount !== "number" || !Number.isFinite(rawCount) || !Number.isInteger(rawCount) || rawCount < 1 || rawCount > STUDIO_LOOP_MAX_COUNT) {
          throw new StudioValidationError(`\u5FAA\u73AF\u6B21\u6570\u5FC5\u987B\u4E3A 1\u2013${STUDIO_LOOP_MAX_COUNT} \u7684\u6574\u6570`);
        }
        loopCount = rawCount;
      }
      nodeData.loopCount = loopCount;
      nodeData.loopVariables = normalizeLoopVariables(data.loopVariables ?? data.loop_variables);
      nodeData.breakConditions = normalizeLoopBreakConditions(data.breakConditions ?? data.break_conditions);
      const logicRaw = data.breakLogic ?? data.break_logic ?? data.logical_operator ?? data.logicalOperator;
      nodeData.breakLogic = logicRaw === "or" ? "or" : "and";
      const orderRaw = data.bodyOrder ?? data.body_order;
      if (Array.isArray(orderRaw)) {
        const order = [];
        const seen = /* @__PURE__ */ new Set();
        for (const rawId of orderRaw.slice(0, 200)) {
          const id2 = boundedString(rawId, 160)?.trim() ?? "";
          if (id2 === "" || seen.has(id2)) continue;
          seen.add(id2);
          order.push(id2);
        }
        nodeData.bodyOrder = order;
      }
    }
    if (nodeKind === "human-input") {
      nodeData.formContent = boundedString(data.formContent, 2e4) ?? "";
      nodeData.humanInputs = normalizeHumanInputFields(data.humanInputs);
      nodeData.humanActions = normalizeHumanInputActions(data.humanActions);
      const { timeout, unit } = normalizeHumanInputTimeout(
        data.humanTimeout,
        data.humanTimeoutUnit
      );
      nodeData.humanTimeout = timeout;
      nodeData.humanTimeoutUnit = unit;
    }
    if (nodeKind === "knowledge-retrieval") {
      const knowledgeBaseId = boundedString(data.knowledgeBaseId, 100);
      if (knowledgeBaseId !== void 0) nodeData.knowledgeBaseId = knowledgeBaseId;
      const query = boundedString(data.query, 32e3);
      nodeData.query = query !== void 0 && query.trim() !== "" ? query : "{{input}}";
      const topK = finiteNumber(data.topK);
      if (topK !== void 0) nodeData.topK = Math.min(10, Math.max(1, Math.floor(topK)));
      const scoreThreshold = finiteNumber(data.scoreThreshold);
      if (scoreThreshold !== void 0 && scoreThreshold >= 0) {
        nodeData.scoreThreshold = Math.min(scoreThreshold, 1e6);
      }
    }
    if (nodeKind === "question-classifier") {
      const query = boundedString(data.query, 32e3);
      nodeData.query = query !== void 0 && query.trim() !== "" ? query : "{{input}}";
      const instruction = boundedString(data.instruction, 32e3);
      if (instruction !== void 0) nodeData.instruction = instruction;
      nodeData.classes = normalizeClassifierClasses(data.classes);
      const provider = boundedString(data.provider, 200);
      const model = boundedString(data.model, 200);
      const reasoningEffort = boundedString(data.reasoningEffort, 100);
      if (provider !== void 0) nodeData.provider = provider;
      if (model !== void 0) nodeData.model = model;
      if (reasoningEffort !== void 0) nodeData.reasoningEffort = reasoningEffort;
      const rawSelector = data.modelSelector ?? data.model_selector;
      if (rawSelector !== void 0 && rawSelector !== null) {
        if (!Array.isArray(rawSelector) || rawSelector.length !== 2 || rawSelector[0] !== "env" || typeof rawSelector[1] !== "string" || !VARIABLE_NAME.test(rawSelector[1].trim())) {
          throw new StudioValidationError('\u95EE\u9898\u5206\u7C7B\u5668 modelSelector \u5FC5\u987B\u4E3A ["env", \u53D8\u91CF\u540D]');
        }
        nodeData.modelSelector = ["env", rawSelector[1].trim()];
      }
      const temperature = finiteNumber(data.temperature);
      if (temperature !== void 0 && temperature >= 0 && temperature <= 2) nodeData.temperature = temperature;
      const maxTokens = finiteNumber(data.maxTokens);
      if (maxTokens !== void 0 && maxTokens >= 1 && maxTokens <= 1e6) nodeData.maxTokens = Math.floor(maxTokens);
      if (isRecord4(data.vision)) {
        const rawPaths = Array.isArray(data.vision.imagePaths) ? data.vision.imagePaths : [];
        const imagePaths = [];
        for (const rawPath of rawPaths.slice(0, 32)) {
          const path7 = boundedString(rawPath, 2e3)?.trim() ?? "";
          if (path7 !== "" && !imagePaths.includes(path7)) imagePaths.push(path7);
          if (imagePaths.length >= 8) break;
        }
        const detail = data.vision.detail === "low" ? "low" : data.vision.detail === "high" ? "high" : void 0;
        if (data.vision.enabled === true || imagePaths.length > 0) {
          nodeData.vision = {
            enabled: data.vision.enabled === true,
            ...imagePaths.length > 0 ? { imagePaths } : {},
            ...detail ? { detail } : {}
          };
        }
      }
    }
    if (nodeKind === "parameter-extractor") {
      const query = boundedString(data.query, 32e3);
      nodeData.query = query !== void 0 && query.trim() !== "" ? query : "{{input}}";
      const instruction = boundedString(data.instruction, 32e3);
      if (instruction !== void 0) nodeData.instruction = instruction;
      nodeData.parameters = normalizeExtractorParameters(data.parameters);
      const provider = boundedString(data.provider, 200);
      const model = boundedString(data.model, 200);
      const reasoningEffort = boundedString(data.reasoningEffort, 100);
      if (provider !== void 0) nodeData.provider = provider;
      if (model !== void 0) nodeData.model = model;
      if (reasoningEffort !== void 0) nodeData.reasoningEffort = reasoningEffort;
      const rawSelector = data.modelSelector ?? data.model_selector;
      if (rawSelector !== void 0 && rawSelector !== null) {
        if (!Array.isArray(rawSelector) || rawSelector.length !== 2 || rawSelector[0] !== "env" || typeof rawSelector[1] !== "string" || !VARIABLE_NAME.test(rawSelector[1].trim())) {
          throw new StudioValidationError('\u53C2\u6570\u63D0\u53D6\u5668 modelSelector \u5FC5\u987B\u4E3A ["env", \u53D8\u91CF\u540D]');
        }
        nodeData.modelSelector = ["env", rawSelector[1].trim()];
      }
      const temperature = finiteNumber(data.temperature);
      if (temperature !== void 0 && temperature >= 0 && temperature <= 2) nodeData.temperature = temperature;
      const maxTokens = finiteNumber(data.maxTokens);
      if (maxTokens !== void 0 && maxTokens >= 1 && maxTokens <= 1e6) nodeData.maxTokens = Math.floor(maxTokens);
      if (isRecord4(data.vision)) {
        const rawPaths = Array.isArray(data.vision.imagePaths) ? data.vision.imagePaths : [];
        const imagePaths = [];
        for (const rawPath of rawPaths.slice(0, 32)) {
          const path7 = boundedString(rawPath, 2e3)?.trim() ?? "";
          if (path7 !== "" && !imagePaths.includes(path7)) imagePaths.push(path7);
          if (imagePaths.length >= 8) break;
        }
        const detail = data.vision.detail === "low" ? "low" : data.vision.detail === "high" ? "high" : void 0;
        if (data.vision.enabled === true || imagePaths.length > 0) {
          nodeData.vision = {
            enabled: data.vision.enabled === true,
            ...imagePaths.length > 0 ? { imagePaths } : {},
            ...detail ? { detail } : {}
          };
        }
      }
    }
    if (nodeKind === "variable-aggregator") {
      const rawAdvanced = isRecord4(data.advancedSettings) ? data.advancedSettings : isRecord4(data.advanced_settings) ? data.advanced_settings : void 0;
      const groupEnabled = rawAdvanced?.groupEnabled === true || rawAdvanced?.group_enabled === true;
      nodeData.outputType = normalizeAggregatorType(data.outputType ?? data.output_type);
      nodeData.variables = normalizeAggregatorVariables(data.variables, "\u53D8\u91CF\u805A\u5408\u5668", groupEnabled);
      const groups = groupEnabled ? normalizeAggregatorGroups(rawAdvanced?.groups, true) : (() => {
        try {
          return normalizeAggregatorGroups(rawAdvanced?.groups, false);
        } catch {
          return [];
        }
      })();
      if (rawAdvanced !== void 0 || groupEnabled || groups.length > 0) {
        nodeData.advancedSettings = { groupEnabled, groups };
      }
    }
    if (nodeKind === "document-extractor") {
      const source = boundedString(data.documentSource, 32e3);
      nodeData.documentSource = source !== void 0 ? source : "{{input}}";
    }
    if (nodeKind === "list-operator") {
      const source = boundedString(data.listSource, 32e3);
      nodeData.listSource = source !== void 0 && source.trim() !== "" ? source : "{{input}}";
      const typeRaw = boundedString(data.listItemType, 20) ?? "string";
      nodeData.listItemType = STUDIO_LIST_ITEM_TYPES.includes(typeRaw) ? typeRaw : "string";
      nodeData.listFilter = normalizeListFilter(data.listFilter);
      const extractRaw = isRecord4(data.listExtract) ? data.listExtract : {};
      const serialRaw = extractRaw.serial;
      let serial = "1";
      if (typeof serialRaw === "string") {
        if (serialRaw.trim() !== "") serial = serialRaw.slice(0, 200);
      } else if (typeof serialRaw === "number" && Number.isFinite(serialRaw)) {
        serial = String(serialRaw);
      }
      nodeData.listExtract = { enabled: extractRaw.enabled === true, serial };
      const orderRaw = isRecord4(data.listOrder) ? data.listOrder : {};
      let orderKey = "";
      if (Array.isArray(orderRaw.key)) {
        orderKey = orderRaw.key.filter((part) => typeof part === "string").slice(-1)[0] ?? "";
      } else {
        orderKey = (boundedString(orderRaw.key, 100) ?? "").trim();
      }
      nodeData.listOrder = {
        enabled: orderRaw.enabled === true,
        key: orderKey,
        direction: orderRaw.direction === "desc" ? "desc" : "asc"
      };
      const limitRaw = isRecord4(data.listLimit) ? data.listLimit : {};
      let size = 10;
      const rawSize = finiteNumber(limitRaw.size);
      if (rawSize !== void 0) size = Math.floor(rawSize);
      size = Math.min(1e5, Math.max(-1, size));
      nodeData.listLimit = { enabled: limitRaw.enabled === true, size };
    }
    if (ERROR_HANDLING_NODE_KINDS.includes(nodeKind)) {
      const retryConfig = normalizeRetryConfig(data.retryConfig ?? data.retry_config);
      if (retryConfig) nodeData.retryConfig = retryConfig;
      const errorStrategy = normalizeErrorStrategy(data.errorStrategy ?? data.error_strategy);
      const defaultValues = normalizeDefaultValues(data.defaultValues ?? data.default_value);
      if (errorStrategy === "default-value") {
        nodeData.errorStrategy = "default-value";
        const seeded = defaultValues.length > 0 ? defaultValues : defaultErrorOutputs(nodeKind);
        if (seeded.length > 0) nodeData.defaultValues = seeded;
      } else if (errorStrategy === "fail-branch") {
        nodeData.errorStrategy = "fail-branch";
      }
    }
    nodes.push({
      id,
      type: nodeKind,
      position: safePosition(rawNode.position),
      data: nodeData,
      ...containerId ? { containerId } : {}
    });
  }
  const startRoots = nodes.filter((node) => node.type === "start");
  const triggerRoots = nodes.filter((node) => isTriggerNodeKind(node.type));
  if (startRoots.length > 0 && triggerRoots.length > 0) {
    throw new StudioValidationError("\u89E6\u53D1\u5668\u8282\u70B9\u4E0D\u80FD\u4E0E\u300C\u5F00\u59CB\u300D\u8282\u70B9\u5171\u5B58");
  }
  const scheduleTriggers = triggerRoots.filter((node) => node.type === "trigger-schedule");
  if (scheduleTriggers.length > 1) {
    throw new StudioValidationError("\u540C\u4E00\u4E2A\u5DE5\u4F5C\u6D41\u6700\u591A\u53EA\u80FD\u6709\u4E00\u4E2A\u5B9A\u65F6\u89E6\u53D1\u5668");
  }
  const integrationTriggers = triggerRoots.filter((node) => node.type === "trigger-integration");
  if (integrationTriggers.length > 5) {
    throw new StudioValidationError("\u540C\u4E00\u4E2A\u5DE5\u4F5C\u6D41\u6700\u591A\u53EA\u80FD\u6709 5 \u4E2A\u96C6\u6210\u89E6\u53D1\u5668");
  }
  const nodeById = new Map(nodes.map((node) => [node.id, node]));
  const containerChildren = /* @__PURE__ */ new Map();
  for (const node of nodes) {
    if (!node.containerId) continue;
    const container = nodeById.get(node.containerId);
    if (!container) {
      throw new StudioValidationError(`\u5B50\u8282\u70B9\u300C${node.id}\u300D\u5C5E\u4E8E\u4E0D\u5B58\u5728\u7684\u5BB9\u5668\u300C${node.containerId}\u300D`);
    }
    if (container.type !== "iteration" && container.type !== "loop") {
      throw new StudioValidationError(`\u5B50\u8282\u70B9\u300C${node.id}\u300D\u53EA\u80FD\u5C5E\u4E8E\u8FED\u4EE3\u6216\u5FAA\u73AF\u8282\u70B9`);
    }
    if (container.containerId) {
      throw new StudioValidationError("\u6682\u4E0D\u652F\u6301\u5D4C\u5957\u5BB9\u5668\uFF08\u8FED\u4EE3/\u5FAA\u73AF\u8282\u70B9\u4E0D\u80FD\u4F5C\u4E3A\u5176\u5B83\u5BB9\u5668\u7684\u5B50\u8282\u70B9\uFF09");
    }
    const allowedBodyKinds = container.type === "loop" ? STUDIO_LOOP_BODY_KINDS : STUDIO_ITERATION_BODY_KINDS;
    if (!allowedBodyKinds.includes(node.type)) {
      throw new StudioValidationError(`${container.type === "loop" ? "\u5FAA\u73AF\u4F53" : "\u8FED\u4EE3\u4F53"}\u6682\u4E0D\u652F\u6301\u300C${node.data.title}\u300D\u8282\u70B9\uFF08${node.type}\uFF09\uFF1B\u4EC5\u652F\u6301\u7EBF\u6027\u6B65\u9AA4`);
    }
    if (node.data.errorStrategy === "fail-branch") {
      throw new StudioValidationError(`\u5BB9\u5668\u5B50\u8282\u70B9\u300C${node.data.title}\u300D\u6682\u4E0D\u652F\u6301\u5F02\u5E38\u5206\u652F\uFF1B\u8BF7\u6539\u7528\u9ED8\u8BA4\u503C\u6216\u79FB\u9664\u5F02\u5E38\u5904\u7406`);
    }
    const children = containerChildren.get(container.id) ?? [];
    children.push(node);
    containerChildren.set(container.id, children);
  }
  for (const node of nodes) {
    if (node.type === "loop-end") {
      if (!node.containerId) {
        throw new StudioValidationError("\u300C\u8DF3\u51FA\u5FAA\u73AF\u300D\u8282\u70B9\u53EA\u80FD\u4F5C\u4E3A\u5FAA\u73AF\u8282\u70B9\u7684\u5B50\u6B65\u9AA4");
      }
      continue;
    }
    if (node.type !== "iteration" && node.type !== "loop") continue;
    const children = containerChildren.get(node.id) ?? [];
    const childIds = new Set(children.map((child) => child.id));
    const order = [];
    const seen = /* @__PURE__ */ new Set();
    for (const id of node.data.bodyOrder ?? []) {
      if (childIds.has(id) && !seen.has(id)) {
        seen.add(id);
        order.push(id);
      }
    }
    for (const child of children) {
      if (!seen.has(child.id)) {
        seen.add(child.id);
        order.push(child.id);
      }
    }
    node.data.bodyOrder = order;
    if (node.type === "iteration" && order.length > 0 && (node.data.outputNodeId === void 0 || node.data.outputNodeId === "")) {
      node.data.outputNodeId = order[order.length - 1];
    }
  }
  const outputOwners = /* @__PURE__ */ new Map();
  for (const node of nodes) {
    for (const output of node.data.outputs ?? []) {
      const owner = outputOwners.get(output.name);
      if (owner !== void 0) {
        throw new StudioValidationError(`\u8F93\u51FA\u53D8\u91CF\u540D\u91CD\u590D\uFF1A\u300C${output.name}\u300D\u540C\u65F6\u51FA\u73B0\u5728\u8282\u70B9\u300C${owner}\u300D\u4E0E\u300C${node.id}\u300D`);
      }
      outputOwners.set(output.name, node.id);
    }
  }
  const edges = [];
  const edgeIds = /* @__PURE__ */ new Set();
  for (const rawEdge of rawEdges) {
    if (!isRecord4(rawEdge)) throw new StudioValidationError("\u8FDE\u7EBF\u5FC5\u987B\u662F\u5BF9\u8C61");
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
  const app = isRecord4(raw.app) ? raw.app : void 0;
  const name2 = boundedString(app?.name, 120) || appNameFallback;
  const envSource = workflow ?? raw;
  const environmentVariables = normalizeEnvironmentVariables(
    envSource.environmentVariables ?? envSource.environment_variables
  );
  return {
    version: STUDIO_WORKFLOW_VERSION,
    kind: "app",
    app: { mode: "workflow", name: name2 },
    workflow: {
      graph: { nodes, edges },
      ...environmentVariables.length > 0 ? { environmentVariables } : {}
    }
  };
}

// src/host/storage.ts
var APP_ID = /^[A-Za-z0-9_-]{1,80}$/;
var DEFAULT_APP_ID = "default";
var DEFAULT_NEW_APP_NAME = "\u672A\u547D\u540D\u5DE5\u4F5C\u6D41";
var DUPLICATE_NAME_SUFFIX = " \u526F\u672C";
var APP_NAME_MAX = 120;
var MAX_RUN_HISTORY = 20;
var DEFAULT_RUN_HISTORY_LIMIT = 20;
var MAX_RUN_HISTORY_LIMIT = 50;
var TRUNCATE_INPUT = 4e3;
var TRUNCATE_RESULT_TEXT = 32e3;
var TRUNCATE_ERROR_MESSAGE = 2e3;
var TRUNCATE_VARIABLE = 4e3;
var TRUNCATION_SUFFIX = "\n\u2026\uFF08\u5DF2\u622A\u65AD\uFF09";
var ERROR_TRUNCATION_SUFFIX = "\u2026\uFF08\u5DF2\u622A\u65AD\uFF09";
function isValidAppId(value) {
  return typeof value === "string" && APP_ID.test(value);
}
function resolveDataDir(config) {
  if (typeof config.dataDir === "string" && config.dataDir.trim() !== "") {
    return path.resolve(config.dataDir);
  }
  const home = process.env.DSH_HOME || path.join(os.homedir(), ".dsh");
  return path.join(home, "workflow-canvas");
}
function isRecord5(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function cleanName(value, fallback) {
  const text = typeof value === "string" ? value.trim() : "";
  return text === "" ? fallback : text.slice(0, 120);
}
function cleanAppSummary(value) {
  if (!isRecord5(value) || !isValidAppId(value.id)) return null;
  const name2 = cleanName(value.name, DEFAULT_NEW_APP_NAME);
  const createdAt = typeof value.createdAt === "string" ? value.createdAt : null;
  const updatedAt = typeof value.updatedAt === "string" ? value.updatedAt : null;
  return { id: value.id, name: name2, createdAt, updatedAt };
}
function appTimestamp() {
  return (/* @__PURE__ */ new Date()).toISOString();
}
async function writeAtomic(file, text) {
  await fs.mkdir(path.dirname(file), { recursive: true });
  const tmp = `${file}.${process.pid}.${Date.now()}.${Math.random().toString(36).slice(2, 8)}.tmp`;
  await fs.writeFile(tmp, text, "utf8");
  await fs.rename(tmp, file);
}
function createStore(dataDir) {
  const legacyWorkflowPath = path.join(dataDir, "workflow.json");
  const workflowsDir = path.join(dataDir, "workflows");
  const runsDir = path.join(dataDir, "runs");
  const indexPath2 = path.join(dataDir, "index.json");
  const appPath = (id) => path.join(workflowsDir, `${id}.json`);
  const runsPath = (id) => path.join(runsDir, `${id}.json`);
  async function readIndex() {
    try {
      const text = (await fs.readFile(indexPath2, "utf8")).replace(/^\uFEFF/, "");
      const parsed = JSON.parse(text);
      if (!isRecord5(parsed) || parsed.version !== 1 || !Array.isArray(parsed.apps)) return null;
      const apps = parsed.apps.map(cleanAppSummary).filter((entry) => entry !== null);
      const activeId = isValidAppId(parsed.activeId) && apps.some((entry) => entry.id === parsed.activeId) ? parsed.activeId : apps[0]?.id ?? null;
      return { version: 1, activeId, apps };
    } catch (error) {
      if (error?.code === "ENOENT") return null;
      try {
        const stamp = (/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-");
        await fs.rename(indexPath2, path.join(dataDir, `index.invalid-${stamp}.json`));
      } catch {
      }
      return null;
    }
  }
  async function writeIndex(index) {
    await writeAtomic(indexPath2, JSON.stringify(index, null, 2));
  }
  async function readRunsRaw(appId) {
    const file = runsPath(appId);
    let text;
    try {
      text = (await fs.readFile(file, "utf8")).replace(/^\uFEFF/, "");
    } catch {
      return [];
    }
    try {
      const parsed = JSON.parse(text);
      if (!isRecord5(parsed) || !Array.isArray(parsed.runs)) throw new Error("bad history shape");
      return parsed.runs.filter(isValidRunRecord);
    } catch {
      try {
        const stamp = (/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-");
        await fs.rename(file, path.join(runsDir, `${appId}.invalid-${stamp}.json`));
      } catch {
      }
      return [];
    }
  }
  async function readAppFile(id) {
    const file = appPath(id);
    const text = (await fs.readFile(file, "utf8")).replace(/^\uFEFF/, "");
    const workflow = normalizeWorkflow(JSON.parse(text));
    const stat2 = await fs.stat(file);
    return { workflow, savedAt: stat2.mtime.toISOString() };
  }
  async function rebuildFromFiles() {
    const apps = [];
    let names = [];
    try {
      names = await fs.readdir(workflowsDir);
    } catch {
      names = [];
    }
    for (const file of names) {
      if (!file.endsWith(".json")) continue;
      const id = file.slice(0, -5);
      if (!isValidAppId(id)) continue;
      try {
        const { workflow, savedAt } = await readAppFile(id);
        apps.push({ id, name: workflow.app.name, createdAt: savedAt, updatedAt: savedAt });
      } catch {
      }
    }
    const index = { version: 1, activeId: apps[0]?.id ?? null, apps };
    if (apps.length > 0) await writeIndex(index);
    return index;
  }
  async function ensureIndex() {
    await fs.mkdir(dataDir, { recursive: true });
    const existing = await readIndex();
    if (existing) return existing;
    try {
      const legacyText = (await fs.readFile(legacyWorkflowPath, "utf8")).replace(/^\uFEFF/, "");
      const workflow = normalizeWorkflow(JSON.parse(legacyText));
      const savedAt = (await fs.stat(legacyWorkflowPath)).mtime.toISOString();
      await writeAtomic(appPath(DEFAULT_APP_ID), JSON.stringify(workflow, null, 2));
      const index = {
        version: 1,
        activeId: DEFAULT_APP_ID,
        apps: [{ id: DEFAULT_APP_ID, name: workflow.app.name, createdAt: savedAt, updatedAt: savedAt }]
      };
      await writeIndex(index);
      return index;
    } catch (error) {
      if (error?.code !== "ENOENT") {
        try {
          const stamp = (/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-");
          await fs.rename(legacyWorkflowPath, path.join(dataDir, `workflow.invalid-${stamp}.json`));
        } catch {
        }
      }
    }
    return rebuildFromFiles();
  }
  function virtualDefault(warning) {
    const workflow = defaultWorkflow();
    const apps = [{ id: DEFAULT_APP_ID, name: workflow.app.name, createdAt: null, updatedAt: null }];
    return {
      appId: DEFAULT_APP_ID,
      workflow,
      savedAt: null,
      isDefault: true,
      apps,
      activeId: DEFAULT_APP_ID,
      ...warning ? { warning } : {}
    };
  }
  async function loadApp(requestedId) {
    if (requestedId !== void 0 && !isValidAppId(requestedId)) {
      throw new StudioError("\u5DE5\u4F5C\u6D41 id \u4E0D\u5408\u6CD5", "INVALID_APP_ID", 400);
    }
    let index = await ensureIndex();
    if (index.apps.length === 0) return virtualDefault();
    if (requestedId !== void 0 && !index.apps.some((app) => app.id === requestedId)) {
      throw new StudioError(`\u5DE5\u4F5C\u6D41\u4E0D\u5B58\u5728\uFF1A${requestedId}`, "APP_NOT_FOUND", 404);
    }
    let targetId = requestedId ?? (index.activeId && index.apps.some((app) => app.id === index.activeId) ? index.activeId : index.apps[0].id);
    let warning;
    for (; ; ) {
      const app = index.apps.find((entry) => entry.id === targetId);
      if (!app) return virtualDefault(warning);
      try {
        const { workflow, savedAt } = await readAppFile(app.id);
        if (index.activeId !== app.id) {
          index = { ...index, activeId: app.id };
          await writeIndex(index);
        }
        const apps = index.apps.map((entry) => entry.id === app.id ? { ...entry, name: workflow.app.name } : entry);
        if (apps.some((entry, i) => entry.name !== index.apps[i].name)) {
          index = { ...index, apps };
          await writeIndex(index);
        }
        return {
          appId: app.id,
          workflow,
          savedAt,
          isDefault: false,
          apps,
          activeId: app.id,
          ...warning ? { warning } : {}
        };
      } catch (error) {
        const reason = error instanceof Error ? error.message : String(error);
        try {
          const stamp = (/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-");
          await fs.rename(appPath(app.id), path.join(workflowsDir, `${app.id}.invalid-${stamp}.json`));
        } catch {
        }
        const remaining = index.apps.filter((entry) => entry.id !== app.id);
        const activeId = remaining.some((entry) => entry.id === index.activeId) ? index.activeId : remaining[0]?.id ?? null;
        index = { version: 1, activeId, apps: remaining };
        await writeIndex(index);
        warning = `\u5DE5\u4F5C\u6D41\u300C${app.name}\u300D\u65E0\u6CD5\u8BFB\u53D6\uFF0C\u5DF2\u9694\u79BB\u5E76\u56DE\u9000\uFF1A${reason}`;
        if (remaining.length === 0) return virtualDefault(warning);
        targetId = activeId ?? remaining[0].id;
      }
    }
  }
  async function saveApp(rawWorkflow, requestedId) {
    if (requestedId !== void 0 && !isValidAppId(requestedId)) {
      throw new StudioError("\u5DE5\u4F5C\u6D41 id \u4E0D\u5408\u6CD5", "INVALID_APP_ID", 400);
    }
    const workflow = normalizeWorkflow(rawWorkflow);
    const index = await ensureIndex();
    let id = requestedId;
    if (id === void 0) {
      id = index.activeId && index.apps.some((app) => app.id === index.activeId) ? index.activeId : index.apps[0]?.id ?? DEFAULT_APP_ID;
    }
    const savedAt = appTimestamp();
    await writeAtomic(appPath(id), JSON.stringify(workflow, null, 2));
    const apps = [...index.apps];
    const existing = apps.findIndex((app) => app.id === id);
    if (existing === -1) {
      apps.push({ id, name: workflow.app.name, createdAt: savedAt, updatedAt: savedAt });
    } else {
      apps[existing] = { ...apps[existing], name: workflow.app.name, updatedAt: savedAt };
    }
    await writeIndex({ version: 1, activeId: id, apps });
    return { id, savedAt, apps };
  }
  async function createApp(name2) {
    const index = await ensureIndex();
    let id;
    do {
      id = `wf-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
    } while (index.apps.some((app) => app.id === id));
    const workflow = defaultWorkflow();
    workflow.app.name = cleanName(name2, DEFAULT_NEW_APP_NAME);
    const savedAt = appTimestamp();
    await writeAtomic(appPath(id), JSON.stringify(workflow, null, 2));
    const apps = [...index.apps, { id, name: workflow.app.name, createdAt: savedAt, updatedAt: savedAt }];
    await writeIndex({ version: 1, activeId: id, apps });
    return { id, workflow, savedAt, apps };
  }
  async function duplicateApp(id) {
    if (!isValidAppId(id)) throw new StudioError("\u5DE5\u4F5C\u6D41 id \u4E0D\u5408\u6CD5", "INVALID_APP_ID", 400);
    const index = await ensureIndex();
    let source;
    if (index.apps.length === 0) {
      if (id !== DEFAULT_APP_ID) throw new StudioError(`\u5DE5\u4F5C\u6D41\u4E0D\u5B58\u5728\uFF1A${id}`, "APP_NOT_FOUND", 404);
      source = defaultWorkflow();
    } else {
      if (!index.apps.some((app) => app.id === id)) {
        throw new StudioError(`\u5DE5\u4F5C\u6D41\u4E0D\u5B58\u5728\uFF1A${id}`, "APP_NOT_FOUND", 404);
      }
      source = (await readAppFile(id)).workflow;
    }
    const copy = JSON.parse(JSON.stringify(source));
    const baseName = copy.app.name.length + DUPLICATE_NAME_SUFFIX.length > APP_NAME_MAX ? copy.app.name.slice(0, APP_NAME_MAX - DUPLICATE_NAME_SUFFIX.length) : copy.app.name;
    copy.app.name = cleanName(`${baseName}${DUPLICATE_NAME_SUFFIX}`, DEFAULT_NEW_APP_NAME);
    let newId;
    do {
      newId = `wf-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
    } while (index.apps.some((app) => app.id === newId));
    const savedAt = appTimestamp();
    await writeAtomic(appPath(newId), JSON.stringify(copy, null, 2));
    const apps = [...index.apps, { id: newId, name: copy.app.name, createdAt: savedAt, updatedAt: savedAt }];
    await writeIndex({ version: 1, activeId: newId, apps });
    return { id: newId, workflow: copy, savedAt, apps };
  }
  async function deleteApp(id) {
    if (!isValidAppId(id)) throw new StudioError("\u5DE5\u4F5C\u6D41 id \u4E0D\u5408\u6CD5", "INVALID_APP_ID", 400);
    const index = await ensureIndex();
    if (!index.apps.some((app) => app.id === id)) {
      throw new StudioError(`\u5DE5\u4F5C\u6D41\u4E0D\u5B58\u5728\uFF1A${id}`, "APP_NOT_FOUND", 404);
    }
    try {
      await fs.unlink(appPath(id));
    } catch (error) {
      if (error?.code !== "ENOENT") throw error;
    }
    try {
      await fs.unlink(runsPath(id));
    } catch {
    }
    const apps = index.apps.filter((app) => app.id !== id);
    const activeId = index.activeId === id ? apps[0]?.id ?? null : index.activeId && apps.some((app) => app.id === index.activeId) ? index.activeId : apps[0]?.id ?? null;
    await writeIndex({ version: 1, activeId, apps });
    const next = await loadApp(activeId ?? void 0);
    return {
      activeId: next.activeId,
      apps: next.apps,
      workflow: next.workflow,
      savedAt: next.savedAt,
      isDefault: next.isDefault,
      ...next.warning ? { warning: next.warning } : {}
    };
  }
  async function recordRun(input) {
    if (!isValidAppId(input.appId)) throw new StudioError("\u5DE5\u4F5C\u6D41 id \u4E0D\u5408\u6CD5", "INVALID_APP_ID", 400);
    const startedAt = Number.isFinite(input.startedAt) ? input.startedAt : Date.now();
    const finishedAt = Number.isFinite(input.finishedAt) ? input.finishedAt : startedAt;
    const record = {
      id: `run-${startedAt.toString(36)}-${randomSuffix(6)}`,
      appId: input.appId,
      appName: cleanName(input.appName, DEFAULT_NEW_APP_NAME),
      input: truncateText(typeof input.input === "string" ? input.input : "", TRUNCATE_INPUT),
      status: input.result !== void 0 ? "success" : "error",
      source: input.source === "stream" || input.source === "schedule" || input.source === "webhook" || input.source === "integration" ? input.source : "run",
      startedAt: new Date(startedAt).toISOString(),
      finishedAt: new Date(finishedAt).toISOString(),
      ms: finishedAt - startedAt
    };
    if (input.result !== void 0) record.result = truncateRunResult(input.result);
    if (input.error !== void 0) {
      record.error = {
        message: truncateText(typeof input.error.message === "string" ? input.error.message : "", TRUNCATE_ERROR_MESSAGE, ERROR_TRUNCATION_SUFFIX),
        code: typeof input.error.code === "string" && input.error.code !== "" ? input.error.code : "RUN_FAILED"
      };
    }
    const existing = await readRunsRaw(input.appId);
    const runs = [record, ...existing].slice(0, MAX_RUN_HISTORY);
    await writeAtomic(runsPath(input.appId), JSON.stringify({ version: 1, runs }, null, 2));
    return record;
  }
  async function listRuns(appId, limit) {
    if (!isValidAppId(appId)) throw new StudioError("\u5DE5\u4F5C\u6D41 id \u4E0D\u5408\u6CD5", "INVALID_APP_ID", 400);
    const effective = clampRunHistoryLimit(limit);
    const all = (await readRunsRaw(appId)).slice(0, MAX_RUN_HISTORY);
    return { runs: all.slice(0, effective), total: all.length, limit: effective };
  }
  async function clearRuns(appId) {
    if (!isValidAppId(appId)) throw new StudioError("\u5DE5\u4F5C\u6D41 id \u4E0D\u5408\u6CD5", "INVALID_APP_ID", 400);
    await writeAtomic(runsPath(appId), JSON.stringify({ version: 1, runs: [] }, null, 2));
  }
  async function readIndexReadOnly() {
    try {
      const text = (await fs.readFile(indexPath2, "utf8")).replace(/^\uFEFF/, "");
      const parsed = JSON.parse(text);
      if (!isRecord5(parsed) || parsed.version !== 1 || !Array.isArray(parsed.apps)) {
        return { version: 1, activeId: null, apps: [] };
      }
      const apps = parsed.apps.map(cleanAppSummary).filter((entry) => entry !== null);
      const activeId = isValidAppId(parsed.activeId) && apps.some((entry) => entry.id === parsed.activeId) ? parsed.activeId : apps[0]?.id ?? null;
      return { version: 1, activeId, apps };
    } catch {
      return { version: 1, activeId: null, apps: [] };
    }
  }
  async function listRunsAppIdsReadOnly() {
    try {
      const names = await fs.readdir(runsDir);
      const ids = [];
      for (const name2 of names) {
        if (!name2.endsWith(".json")) continue;
        const id = name2.slice(0, -5);
        if (isValidAppId(id)) ids.push(id);
      }
      return ids;
    } catch {
      return [];
    }
  }
  async function readRunsReadOnly(appId) {
    try {
      const text = (await fs.readFile(runsPath(appId), "utf8")).replace(/^\uFEFF/, "");
      const parsed = JSON.parse(text);
      if (!isRecord5(parsed) || !Array.isArray(parsed.runs)) return [];
      return parsed.runs.filter(isValidRunRecord);
    } catch {
      return [];
    }
  }
  async function monitorStats(limit) {
    const recentLimit = clampRunHistoryLimit(limit);
    const index = await readIndexReadOnly();
    const runsOnlyIds = (await listRunsAppIdsReadOnly()).filter((id) => !index.apps.some((app) => app.id === id));
    const appIds = [...index.apps.map((app) => app.id), ...runsOnlyIds];
    if (index.apps.length === 0 && !appIds.includes(DEFAULT_APP_ID)) appIds.push(DEFAULT_APP_ID);
    const indexIdSet = new Set(index.apps.map((app) => app.id));
    const apps = [];
    const recentAll = [];
    for (const appId of appIds) {
      const records = await readRunsReadOnly(appId);
      if (!indexIdSet.has(appId) && appId !== DEFAULT_APP_ID && records.length === 0) continue;
      let success = 0;
      let error = 0;
      let cancelled5 = 0;
      let totalMs2 = 0;
      let inputTokens = 0;
      let outputTokens = 0;
      let totalTokens = 0;
      let lastRunAt = null;
      let latest;
      for (const record of records) {
        if (record.status === "success") success += 1;
        else {
          error += 1;
          if (isCancelledRun(record)) cancelled5 += 1;
        }
        totalMs2 += record.ms;
        if (lastRunAt === null || record.startedAt > lastRunAt) lastRunAt = record.startedAt;
        if (latest === void 0 || record.startedAt >= latest.startedAt) latest = record;
        const tokens = recordTokens(record);
        inputTokens += tokens.input;
        outputTokens += tokens.output;
        totalTokens += tokens.total;
        recentAll.push({
          id: record.id,
          appId: record.appId,
          appName: record.appName,
          status: record.status,
          cancelled: isCancelledRun(record),
          startedAt: record.startedAt,
          ms: record.ms,
          preview: previewOf(record),
          ...record.status === "error" && typeof record.error?.code === "string" && record.error.code !== "" ? { errorCode: record.error.code } : {}
        });
      }
      const runs = records.length;
      const indexName = index.apps.find((app) => app.id === appId)?.name;
      const appName = indexName ?? (latest !== void 0 && latest.appName !== "" ? latest.appName : void 0) ?? (appId === DEFAULT_APP_ID ? defaultWorkflow().app.name : appId);
      apps.push({
        appId,
        appName,
        runs,
        success,
        error,
        cancelled: cancelled5,
        successRate: runs > 0 ? success / runs : null,
        totalMs: totalMs2,
        avgMs: runs > 0 ? totalMs2 / runs : null,
        lastRunAt,
        inputTokens,
        outputTokens,
        totalTokens
      });
    }
    apps.sort((a, b) => b.runs - a.runs || (a.appName < b.appName ? -1 : a.appName > b.appName ? 1 : 0) || (a.appId < b.appId ? -1 : a.appId > b.appId ? 1 : 0));
    recentAll.sort((a, b) => (a.startedAt < b.startedAt ? 1 : a.startedAt > b.startedAt ? -1 : 0) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
    const totalRuns = apps.reduce((sum, app) => sum + app.runs, 0);
    const totalSuccess = apps.reduce((sum, app) => sum + app.success, 0);
    const totalMs = apps.reduce((sum, app) => sum + app.totalMs, 0);
    const totals = {
      apps: apps.length,
      appsWithRuns: apps.filter((app) => app.runs > 0).length,
      runs: totalRuns,
      success: totalSuccess,
      error: apps.reduce((sum, app) => sum + app.error, 0),
      cancelled: apps.reduce((sum, app) => sum + app.cancelled, 0),
      successRate: totalRuns > 0 ? totalSuccess / totalRuns : null,
      totalMs,
      avgMs: totalRuns > 0 ? totalMs / totalRuns : null,
      inputTokens: apps.reduce((sum, app) => sum + app.inputTokens, 0),
      outputTokens: apps.reduce((sum, app) => sum + app.outputTokens, 0),
      totalTokens: apps.reduce((sum, app) => sum + app.totalTokens, 0)
    };
    return {
      generatedAt: (/* @__PURE__ */ new Date()).toISOString(),
      totals,
      apps,
      recent: recentAll.slice(0, recentLimit),
      retention: { perAppLimit: MAX_RUN_HISTORY }
    };
  }
  async function rebuildIndexFromFilesReadOnly() {
    let names = [];
    try {
      names = await fs.readdir(workflowsDir);
    } catch {
      names = [];
    }
    const apps = [];
    for (const file of names.sort()) {
      if (!file.endsWith(".json")) continue;
      const id = file.slice(0, -5);
      if (!isValidAppId(id)) continue;
      try {
        const { workflow, savedAt } = await readAppFile(id);
        apps.push({ id, name: workflow.app.name, createdAt: savedAt, updatedAt: savedAt });
      } catch {
        apps.push({ id, name: "", createdAt: null, updatedAt: null });
      }
    }
    return { version: 1, activeId: apps[0]?.id ?? null, apps };
  }
  async function resolveOne(app) {
    try {
      const { workflow } = await readAppFile(app.id);
      return { appId: app.id, appName: workflow.app.name, workflow };
    } catch (error) {
      const reason = error instanceof Error ? error.message : String(error);
      throw new StudioError(`\u5DE5\u4F5C\u6D41\u6587\u4EF6\u635F\u574F\uFF0C\u65E0\u6CD5\u8FD0\u884C\u300C${app.name || app.id}\u300D\uFF1A${reason}`, "WORKFLOW_FILE_CORRUPT", 500);
    }
  }
  async function resolveSavedApp(reference) {
    let index = await readIndexReadOnly();
    if (index.apps.length === 0) index = await rebuildIndexFromFilesReadOnly();
    if (reference === void 0 || reference === null) {
      const targetId = index.activeId && index.apps.some((app2) => app2.id === index.activeId) ? index.activeId : index.apps[0]?.id ?? null;
      if (targetId === null) {
        const workflow = defaultWorkflow();
        return { appId: DEFAULT_APP_ID, appName: workflow.app.name, workflow };
      }
      return resolveOne(index.apps.find((app2) => app2.id === targetId));
    }
    if (typeof reference !== "string") {
      throw new StudioError("\u5DE5\u4F5C\u6D41\u5F15\u7528\u5FC5\u987B\u662F\u975E\u7A7A\u5B57\u7B26\u4E32", "INVALID_REQUEST", 400);
    }
    const ref = reference.trim();
    if (ref === "") throw new StudioError("\u5DE5\u4F5C\u6D41\u5F15\u7528\u5FC5\u987B\u662F\u975E\u7A7A\u5B57\u7B26\u4E32", "INVALID_REQUEST", 400);
    const app = index.apps.find((entry) => entry.id === ref) ?? index.apps.find((entry) => entry.name === ref && entry.name !== "");
    if (!app) throw new StudioError(`\u5DE5\u4F5C\u6D41\u4E0D\u5B58\u5728\uFF1A${ref}`, "APP_NOT_FOUND", 404);
    return resolveOne(app);
  }
  return { dataDir, legacyWorkflowPath, workflowsDir, loadApp, saveApp, createApp, duplicateApp, deleteApp, recordRun, listRuns, clearRuns, monitorStats, resolveSavedApp };
}
function clampRunHistoryLimit(limit) {
  if (typeof limit !== "number" || !Number.isFinite(limit)) return DEFAULT_RUN_HISTORY_LIMIT;
  return Math.min(MAX_RUN_HISTORY_LIMIT, Math.max(1, Math.floor(limit)));
}
function randomSuffix(length) {
  let out = "";
  while (out.length < length) out += Math.random().toString(36).slice(2);
  return out.slice(0, length);
}
function truncateText(value, max, suffix = TRUNCATION_SUFFIX) {
  return value.length > max ? value.slice(0, max) + suffix : value;
}
function truncateRunResult(result) {
  const out = { ...result };
  if (typeof out.output === "string") out.output = truncateText(out.output, TRUNCATE_RESULT_TEXT);
  if (Array.isArray(out.steps)) {
    out.steps = out.steps.map((step) => {
      const copy = { ...step };
      if (typeof copy.input === "string") copy.input = truncateText(copy.input, TRUNCATE_RESULT_TEXT);
      if (typeof copy.output === "string") copy.output = truncateText(copy.output, TRUNCATE_RESULT_TEXT);
      if (isRecord5(copy.fields)) {
        const fields = {};
        for (const [key, value] of Object.entries(copy.fields)) {
          fields[key] = typeof value === "string" ? truncateText(value, TRUNCATE_RESULT_TEXT) : value;
        }
        copy.fields = fields;
      }
      return copy;
    });
  }
  if (isRecord5(out.variables)) {
    const variables = {};
    for (const [key, value] of Object.entries(out.variables)) {
      variables[key] = typeof value === "string" ? truncateText(value, TRUNCATE_VARIABLE) : value;
    }
    out.variables = variables;
  }
  if (isRecord5(out.outputs)) {
    const outputs = {};
    for (const [key, value] of Object.entries(out.outputs)) {
      if (typeof value === "string") {
        outputs[key] = truncateText(value, TRUNCATE_RESULT_TEXT);
      } else {
        const json = JSON.stringify(value) ?? "";
        outputs[key] = json.length > TRUNCATE_RESULT_TEXT ? truncateText(json, TRUNCATE_RESULT_TEXT) : value;
      }
    }
    out.outputs = outputs;
  }
  return out;
}
function isValidRunRecord(value) {
  if (!isRecord5(value)) return false;
  if (typeof value.id !== "string" || value.id === "") return false;
  if (!isValidAppId(value.appId)) return false;
  if (typeof value.appName !== "string") return false;
  if (typeof value.input !== "string") return false;
  if (value.status !== "success" && value.status !== "error") return false;
  if (value.source !== "run" && value.source !== "stream" && value.source !== "schedule" && value.source !== "webhook" && value.source !== "integration") return false;
  if (typeof value.startedAt !== "string" || typeof value.finishedAt !== "string") return false;
  if (typeof value.ms !== "number" || !Number.isFinite(value.ms)) return false;
  return true;
}
function finiteNumber2(value) {
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
}
function recordTokens(record) {
  const usage = isRecord5(record.result?.usage) ? record.result?.usage : void 0;
  if (!usage) return { input: 0, output: 0, total: 0 };
  const input = finiteNumber2(usage.inputTokens);
  const output = finiteNumber2(usage.outputTokens);
  const total = typeof usage.totalTokens === "number" && Number.isFinite(usage.totalTokens) ? usage.totalTokens : input + output;
  return { input, output, total };
}
var PREVIEW_MAX = 140;
function previewOf(record) {
  const raw = record.status === "success" ? typeof record.result?.output === "string" ? record.result.output : "" : typeof record.error?.message === "string" ? record.error.message : "";
  const flat = raw.replace(/\s+/g, " ").trim();
  return flat.length > PREVIEW_MAX ? `${flat.slice(0, PREVIEW_MAX)}\u2026` : flat;
}
function isCancelledRun(record) {
  return record.status === "error" && record.error?.code === "RUN_CANCELLED";
}

// src/host/code-node.ts
var RESULT_MARKER = "\n__WORKFLOW_CANVAS_RESULT__";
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
    if (process.env.WORKFLOW_CANVAS_PYTHON) candidates.push(process.env.WORKFLOW_CANVAS_PYTHON);
    candidates.push(...(await runtimeCandidates()).python);
  } else {
    if (config.nodePath) candidates.push(config.nodePath);
    if (process.env.WORKFLOW_CANVAS_NODE) candidates.push(process.env.WORKFLOW_CANVAS_NODE);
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
    "def __workflow_canvas_main__():",
    "    raw = sys.stdin.read()",
    "    payload = json.loads(raw) if raw.strip() else {}",
    "    result = main(payload)",
    '    sys.stdout.write("\\n__WORKFLOW_CANVAS_RESULT__" + json.dumps(result, ensure_ascii=False) + "\\n")',
    "",
    'if __name__ == "__main__":',
    "    __workflow_canvas_main__()",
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
    '  process.stdout.write("\\n__WORKFLOW_CANVAS_RESULT__" + JSON.stringify(result) + "\\n");',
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
  if (options.signal?.aborted) throw new StudioError("\u4EE3\u7801\u6267\u884C\u5DF2\u53D6\u6D88", "CODE_CANCELLED", 499);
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
  const externalSignal = options.signal;
  const abortError = () => externalSignal?.aborted ? new StudioError("\u4EE3\u7801\u6267\u884C\u5DF2\u53D6\u6D88", "CODE_CANCELLED", 499) : new StudioError("\u4EE3\u7801\u6267\u884C\u8D85\u65F6", "CODE_TIMEOUT", 504);
  const onExternalAbort = () => {
    controller.abort();
  };
  if (externalSignal) {
    if (externalSignal.aborted) controller.abort();
    else externalSignal.addEventListener("abort", onExternalAbort, { once: true });
  }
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
      if (controller.signal.aborted) throw abortError();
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
      if (controller.signal.aborted) throw abortError();
      const message = error instanceof Error ? error.message : String(error);
      throw new StudioError(`\u4EE3\u7801\u8FDB\u7A0B\u542F\u52A8\u5931\u8D25\uFF1A${message}`, "CODE_SPAWN_FAILED", 503);
    }
    let outcome;
    try {
      outcome = await handle.done;
    } catch (error) {
      if (controller.signal.aborted) throw abortError();
      const message = error instanceof Error ? error.message : String(error);
      throw new StudioError(`\u4EE3\u7801\u8FDB\u7A0B\u6267\u884C\u5931\u8D25\uFF1A${message}`, "CODE_EXECUTION_FAILED", 502);
    }
    if (controller.signal.aborted) throw abortError();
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
    externalSignal?.removeEventListener("abort", onExternalAbort);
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

// src/host/http-node.ts
import { lookup } from "node:dns/promises";
import { isIP } from "node:net";

// src/host/template.ts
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

// src/host/http-node.ts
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
  if (options.signal?.aborted) throw new StudioError("HTTP \u8BF7\u6C42\u5DF2\u53D6\u6D88", "HTTP_CANCELLED", 499);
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
  const externalSignal = options.signal;
  const onExternalAbort = () => {
    controller.abort();
  };
  if (externalSignal) {
    if (externalSignal.aborted) controller.abort();
    else externalSignal.addEventListener("abort", onExternalAbort, { once: true });
  }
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
    if (externalSignal?.aborted) throw new StudioError("HTTP \u8BF7\u6C42\u5DF2\u53D6\u6D88", "HTTP_CANCELLED", 499);
    if (controller.signal.aborted) throw new StudioError("HTTP \u8BF7\u6C42\u8D85\u65F6", "HTTP_TIMEOUT", 504);
    const cause = error?.cause;
    const message = cause?.message || (error instanceof Error ? error.message : String(error));
    throw new StudioError(`HTTP \u8BF7\u6C42\u5931\u8D25\uFF1A${message}`, "HTTP_REQUEST_FAILED", 502);
  } finally {
    clearTimeout(timer);
    externalSignal?.removeEventListener("abort", onExternalAbort);
  }
  let text = "";
  try {
    text = await response.text();
  } catch {
    text = "";
  }
  if (externalSignal?.aborted) throw new StudioError("HTTP \u8BF7\u6C42\u5DF2\u53D6\u6D88", "HTTP_CANCELLED", 499);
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

// src/host/agent-node.ts
import { randomUUID as randomUUID2 } from "node:crypto";
import { mkdir } from "node:fs/promises";
var DEFAULT_AGENT_TIMEOUT_MS = 18e4;
var MIN_AGENT_TIMEOUT_MS = 1e3;
var MAX_AGENT_TIMEOUT_MS = 6e5;
var STEP_WATCHER_INTERVAL_MS = 500;
var CUSTOM_SYSTEM_PROMPT_ORDER = 10300;
var CUSTOM_SYSTEM_PROMPT_SECTION = "workflow-canvas-agent-node";
function isRecord6(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function objectService2(value) {
  return value !== null && typeof value === "object" ? value : void 0;
}
function clampTimeout2(value, fallback) {
  if (typeof value !== "number" || !Number.isFinite(value)) return fallback;
  return Math.min(MAX_AGENT_TIMEOUT_MS, Math.max(MIN_AGENT_TIMEOUT_MS, Math.floor(value)));
}
function clampSteps(value) {
  if (typeof value !== "number" || !Number.isFinite(value)) return void 0;
  const steps = Math.floor(value);
  return steps >= 1 ? steps : void 0;
}
function errorMessage(error) {
  return error instanceof Error ? error.message : String(error);
}
function remoteCodeOf(error) {
  const code = error?.code;
  return typeof code === "string" ? code : void 0;
}
function mapPresetError(error, requested) {
  const code = remoteCodeOf(error);
  if (code === "agent-preset/not-found") {
    return new StudioError(`Agent preset \u4E0D\u5B58\u5728\uFF1A${requested ?? "(default)"}\uFF08${errorMessage(error)}\uFF09`, "AGENT_PRESET_NOT_FOUND", 404);
  }
  return new StudioError(`Agent preset \u4E0D\u53EF\u7528\uFF1A${errorMessage(error)}`, "AGENT_PRESET_UNAVAILABLE", 503);
}
function mapCreateError(error) {
  const message = errorMessage(error);
  if (message.includes("no agent factory registered")) {
    return new StudioError("DSH \u6CA1\u6709\u53EF\u7528\u7684 Agent \u5DE5\u5382\uFF08\u8BF7\u786E\u8BA4 agent-loop \u5DF2\u52A0\u8F7D\uFF09", "AGENT_FACTORY_UNAVAILABLE", 503);
  }
  const code = remoteCodeOf(error);
  if (code === "agent-preset/not-found") return new StudioError(message, "AGENT_PRESET_NOT_FOUND", 404);
  if (code === "agent-preset/no-default" || code === "agent-preset/invalid") {
    return new StudioError(message, "AGENT_PRESET_UNAVAILABLE", 503);
  }
  return new StudioError(`Agent \u521B\u5EFA\u5931\u8D25\uFF1A${message}`, "AGENT_CREATE_FAILED", 502);
}
function sumUsage(events) {
  const sums = {};
  let reported = false;
  for (const event of events) {
    if (event.type !== "assistant/message") continue;
    const usage = isRecord6(event.data.usage) ? event.data.usage : void 0;
    if (!usage) continue;
    reported = true;
    for (const key of ["inputTokens", "outputTokens", "totalTokens", "cacheReadTokens", "cacheWriteTokens", "reasoningTokens"]) {
      const value = usage[key];
      if (typeof value === "number" && Number.isFinite(value)) sums[key] = (sums[key] ?? 0) + value;
    }
  }
  return reported ? sums : void 0;
}
function textOfAssistantEvent(event) {
  const message = isRecord6(event.data.message) ? event.data.message : void 0;
  const content = message?.content;
  if (!Array.isArray(content)) return "";
  return content.filter((block) => isRecord6(block) && block.type === "text").map((block) => typeof block.text === "string" ? block.text : "").join("\n").trim();
}
var delay = (ms) => new Promise((resolve) => {
  setTimeout(resolve, ms);
});
async function executeAgentNode(options) {
  const task = typeof options.task === "string" ? options.task : "";
  if (task.trim() === "") throw new StudioError("Agent \u8282\u70B9\u7F3A\u5C11\u4EFB\u52A1\u6587\u672C", "AGENT_NODE_TASK_EMPTY", 400);
  const agents = objectService2(options.ctx.get("agents"));
  if (!agents || typeof agents.create !== "function") {
    throw new StudioError("DSH Agent \u670D\u52A1\u4E0D\u53EF\u7528\uFF08ctx.agents\uFF09", "AGENT_SERVICE_UNAVAILABLE", 503);
  }
  const selection = await resolveModelSelection(options.ctx, options.config ?? {}, {
    ...options.provider ? { provider: options.provider } : {},
    ...options.model ? { model: options.model } : {},
    ...options.reasoningEffort ? { reasoningEffort: options.reasoningEffort } : {}
  });
  const presets = objectService2(options.ctx.get("agentPresets"));
  let presetId;
  if (presets && typeof presets.resolve === "function") {
    try {
      const resolved = await presets.resolve(options.agentPreset);
      const broken = resolved && typeof resolved.broken === "string" ? resolved.broken : void 0;
      if (broken) throw new StudioError(`Agent preset \u4E0D\u53EF\u7528\uFF1A${broken}`, "AGENT_PRESET_UNAVAILABLE", 503);
      presetId = resolved && typeof resolved.id === "string" && resolved.id !== "" ? resolved.id : void 0;
    } catch (error) {
      if (error instanceof StudioError) throw error;
      throw mapPresetError(error, options.agentPreset);
    }
  }
  let cwd;
  if (typeof options.cwd === "string" && options.cwd.trim() !== "") {
    cwd = options.cwd;
    try {
      await mkdir(cwd, { recursive: true });
    } catch (error) {
      throw new StudioError(`\u65E0\u6CD5\u51C6\u5907\u5DE5\u4F5C\u76EE\u5F55\uFF1A${errorMessage(error)}`, "AGENT_CWD_FAILED", 400);
    }
  }
  const externalSignal = options.signal;
  if (externalSignal?.aborted) throw new StudioError("Agent \u8282\u70B9\u5DF2\u53D6\u6D88", "AGENT_CANCELLED", 500);
  const timeoutMs = clampTimeout2(options.timeoutMs, DEFAULT_AGENT_TIMEOUT_MS);
  const maxSteps = clampSteps(options.maxSteps);
  const systemPromptText = typeof options.systemPrompt === "string" ? options.systemPrompt.trim() : "";
  let handle;
  let timer;
  let stepWatcher;
  let watcherStopped = false;
  let timedOut = false;
  let externallyCancelled = false;
  let stepLimitHit = false;
  const onExternal = () => {
    externallyCancelled = true;
  };
  if (externalSignal) externalSignal.addEventListener("abort", onExternal, { once: true });
  try {
    const creationAbort = new AbortController();
    const onCreationAbort = () => {
      creationAbort.abort();
    };
    externalSignal?.addEventListener("abort", onCreationAbort, { once: true });
    try {
      handle = await agents.create({
        agentOptions: {
          provider: selection.provider,
          model: selection.model,
          ...selection.reasoningEffort ? { reasoningEffort: selection.reasoningEffort } : {}
        },
        meta: {
          ...cwd ? { cwd } : {},
          ...presetId ? { agentPreset: presetId } : {}
        },
        signal: creationAbort.signal,
        // Official composition pattern (dsh-api-session-controller composeAgent):
        // agent-scoped contributions are registered while the Agent is unpublished.
        setup: async (agentCtx) => {
          if (systemPromptText !== "") {
            const scopeCtx = objectService2(agentCtx);
            const systemPrompt = scopeCtx ? objectService2(scopeCtx.get("systemPrompt")) : void 0;
            if (!systemPrompt || typeof systemPrompt.section !== "function") {
              throw new StudioError("DSH systemPrompt \u670D\u52A1\u4E0D\u53EF\u7528\uFF0C\u65E0\u6CD5\u6CE8\u5165\u81EA\u5B9A\u4E49\u7CFB\u7EDF\u63D0\u793A\u8BCD", "AGENT_SERVICE_UNAVAILABLE", 503);
            }
            systemPrompt.section({ name: CUSTOM_SYSTEM_PROMPT_SECTION, order: CUSTOM_SYSTEM_PROMPT_ORDER, text: systemPromptText, interpolate: false });
          }
          if (presets && typeof presets.mount === "function" && presetId) {
            await presets.mount(agentCtx, presetId);
          }
        }
      });
    } catch (error) {
      if (creationAbort.signal.aborted) throw new StudioError("Agent \u8282\u70B9\u5DF2\u53D6\u6D88", "AGENT_CANCELLED", 500);
      throw mapCreateError(error);
    } finally {
      externalSignal?.removeEventListener("abort", onCreationAbort);
    }
    const agent = handle.agent;
    const session = agent.session;
    if (!session || typeof session.readEvents !== "function" || typeof agent.followup !== "function" || typeof agent.whenIdle !== "function") {
      throw new StudioError("DSH Agent \u8FD0\u884C\u65F6\u63A5\u53E3\u4E0D\u5B8C\u6574\uFF08session/followup/whenIdle \u7F3A\u5931\uFF09", "AGENT_SERVICE_UNAVAILABLE", 503);
    }
    const startSeq = Number(session.seq);
    agent.followup({
      id: randomUUID2(),
      role: "user",
      content: [{ type: "text", text: task }],
      source: { kind: "user" }
    });
    const cancelAgent = (reason2) => {
      try {
        agent.cancel({ kind: "hook", reason: reason2 });
      } catch {
      }
    };
    timer = setTimeout(() => {
      timedOut = true;
      cancelAgent("workflow-canvas agent node timeout");
    }, timeoutMs);
    const onAbort = () => {
      cancelAgent("workflow-canvas workflow cancelled");
    };
    externalSignal?.addEventListener("abort", onAbort, { once: true });
    if (maxSteps !== void 0) {
      stepWatcher = (async () => {
        while (!watcherStopped) {
          await delay(STEP_WATCHER_INTERVAL_MS);
          if (watcherStopped) return;
          try {
            const events2 = await session.readEvents(startSeq);
            const steps2 = events2.filter((event) => event.type === "step/start").length;
            if (steps2 > maxSteps) {
              stepLimitHit = true;
              cancelAgent(`workflow-canvas agent node step limit (${String(maxSteps)})`);
              return;
            }
          } catch {
          }
        }
      })();
    }
    try {
      await agent.whenIdle();
    } finally {
      watcherStopped = true;
      if (timer !== void 0) clearTimeout(timer);
      externalSignal?.removeEventListener("abort", onAbort);
      await stepWatcher?.catch(() => void 0);
    }
    if (timedOut) throw new StudioError("Agent \u6267\u884C\u8D85\u65F6", "AGENT_TIMEOUT", 504);
    if (externallyCancelled || externalSignal?.aborted) throw new StudioError("Agent \u8282\u70B9\u5DF2\u53D6\u6D88", "AGENT_CANCELLED", 500);
    if (stepLimitHit) throw new StudioError(`Agent \u8D85\u8FC7\u6700\u5927\u6B65\u6570\uFF08${String(maxSteps)}\uFF09`, "AGENT_STEP_LIMIT", 500);
    const events = await session.readEvents(startSeq);
    const turnEnd = [...events].reverse().find((event) => event.type === "turn/end");
    if (!turnEnd) throw new StudioError("Agent \u56DE\u5408\u6CA1\u6709\u6B63\u5E38\u7ED3\u675F\uFF08\u672A\u89C2\u5BDF\u5230 turn/end\uFF09", "AGENT_NO_TURN", 502);
    const reason = isRecord6(turnEnd.data.reason) ? turnEnd.data.reason : void 0;
    const kind = typeof reason?.kind === "string" ? reason.kind : "unknown";
    const turnNumber = typeof turnEnd.data.turn === "number" ? turnEnd.data.turn : -1;
    const turnEvents = events.filter((event) => event.data.turn === turnNumber);
    if (kind === "error") {
      const failure = isRecord6(reason?.error) ? reason.error : void 0;
      const message = typeof failure?.message === "string" && failure.message !== "" ? failure.message : "\u672A\u77E5\u9519\u8BEF";
      const code = typeof failure?.code === "string" && failure.code !== "" ? failure.code : "AGENT_TURN_FAILED";
      throw new StudioError(`Agent \u6267\u884C\u5931\u8D25\uFF1A${message}`, code, 502);
    }
    if (kind === "aborted") throw new StudioError("Agent \u56DE\u5408\u88AB\u4E2D\u6B62", "AGENT_TURN_ABORTED", 500);
    if (kind === "blocked") throw new StudioError("Agent \u56DE\u5408\u88AB\u62D2\u7EDD\uFF08pre-step blocked\uFF09", "AGENT_TURN_BLOCKED", 500);
    let text = "";
    for (const event of turnEvents) {
      if (event.type !== "assistant/message") continue;
      const candidate = textOfAssistantEvent(event);
      if (candidate !== "") text = candidate;
    }
    const steps = turnEvents.filter((event) => event.type === "step/start").length;
    const toolCalls = turnEvents.filter((event) => event.type === "tool/call").length;
    const usage = sumUsage(turnEvents);
    return {
      text,
      sessionId: agent.id,
      provider: selection.provider,
      model: selection.model,
      ...selection.reasoningEffort ? { reasoningEffort: selection.reasoningEffort } : {},
      ...presetId ? { preset: presetId } : {},
      ...usage ? { usage } : {},
      steps,
      toolCalls,
      turnEndReason: kind
    };
  } finally {
    watcherStopped = true;
    if (timer !== void 0) clearTimeout(timer);
    externalSignal?.removeEventListener("abort", onExternal);
    if (handle) {
      try {
        await handle.dispose();
      } catch {
      }
    }
  }
}

// src/host/document-extractor.ts
import { execFile } from "node:child_process";
import { readFile, stat } from "node:fs/promises";
import { basename, extname } from "node:path";
import { promisify } from "node:util";
import { parseAllDocuments, stringify as stringifyYaml } from "yaml";
var MAX_DOCUMENT_BYTES = 20 * 1024 * 1024;
var PYTHON_TIMEOUT_MS = 6e4;
var PYTHON_MAX_BUFFER = 24 * 1024 * 1024;
var TEXT_EXTENSIONS = /* @__PURE__ */ new Set([
  ".txt",
  ".md",
  ".markdown",
  ".mdx",
  ".html",
  ".htm",
  ".xml",
  ".log",
  ".ini",
  ".cfg",
  ".conf",
  ".toml",
  ".env",
  ".vtt",
  ".properties",
  ".c",
  ".h",
  ".cpp",
  ".hpp",
  ".cc",
  ".cxx",
  ".c++",
  ".py",
  ".js",
  ".ts",
  ".jsx",
  ".tsx",
  ".java",
  ".php",
  ".rb",
  ".go",
  ".rs",
  ".swift",
  ".kt",
  ".scala",
  ".sh",
  ".bash",
  ".bat",
  ".ps1",
  ".sql",
  ".r",
  ".m",
  ".pl",
  ".lua",
  ".vim",
  ".asm",
  ".s",
  ".css",
  ".scss",
  ".less",
  ".sass"
]);
var JSON_EXTENSIONS = /* @__PURE__ */ new Set([".json"]);
var YAML_EXTENSIONS = /* @__PURE__ */ new Set([".yaml", ".yml"]);
var CSV_EXTENSIONS = /* @__PURE__ */ new Set([".csv", ".tsv"]);
var PYTHON_EXTENSIONS = /* @__PURE__ */ new Set([".pdf", ".docx", ".xlsx", ".pptx"]);
var execFileAsync = promisify(execFile);
var PYTHON_DOCUMENT_SCRIPT = [
  "import json, sys",
  "",
  "def esc(value):",
  "    if value is None:",
  '        return ""',
  '    text = str(value).replace("\\r", "").replace("\\n", "<br>").replace("|", chr(92) + "|").strip()',
  "    return text",
  "",
  "def md_table(rows):",
  "    if not rows:",
  '        return ""',
  "    width = max(len(row) for row in rows)",
  "    lines = []",
  "    for index, row in enumerate(rows):",
  '        cells = [esc(cell) for cell in row] + [""] * (width - len(row))',
  '        lines.append("| " + " | ".join(cells) + " |")',
  "        if index == 0:",
  '            lines.append("| " + " | ".join(["---"] * width) + " |")',
  '    return "\\n".join(lines)',
  "",
  "def extract_pdf(path):",
  "    from pypdf import PdfReader",
  "    reader = PdfReader(path)",
  "    parts = []",
  "    for page in reader.pages:",
  "        try:",
  '            parts.append(page.extract_text() or "")',
  "        except Exception:",
  '            parts.append("")',
  '    return "\\n".join(parts)',
  "",
  "def extract_docx(path):",
  "    from docx import Document",
  "    from docx.table import Table",
  "    from docx.text.paragraph import Paragraph",
  "    document = Document(path)",
  "    parts = []",
  "    for block in document.iter_inner_content():",
  "        if isinstance(block, Paragraph):",
  "            parts.append(block.text)",
  "        elif isinstance(block, Table):",
  "            rows = [[cell.text for cell in row.cells] for row in block.rows]",
  "            if rows:",
  "                parts.append(md_table(rows))",
  '    return "\\n".join(parts)',
  "",
  "def cell_text(value):",
  "    if value is None:",
  '        return ""',
  "    if isinstance(value, bool):",
  '        return "TRUE" if value else "FALSE"',
  "    return str(value)",
  "",
  "def extract_xlsx(path):",
  "    from openpyxl import load_workbook",
  "    workbook = load_workbook(path, read_only=True, data_only=True)",
  "    parts = []",
  "    try:",
  "        for sheet in workbook.worksheets:",
  "            rows = []",
  "            for row in sheet.iter_rows(values_only=True):",
  "                values = [cell_text(cell) for cell in row]",
  '                if any(value != "" for value in values):',
  "                    rows.append(values)",
  "            if rows:",
  '                parts.append("## " + sheet.title + "\\n\\n" + md_table(rows))',
  "    finally:",
  "        workbook.close()",
  '    return "\\n\\n".join(parts)',
  "",
  "def extract_pptx(path):",
  "    from pptx import Presentation",
  "    prs = Presentation(path)",
  "    parts = []",
  "    for index, slide in enumerate(prs.slides, 1):",
  "        blocks = []",
  "        for shape in slide.shapes:",
  '            if getattr(shape, "has_text_frame", False):',
  "                text = shape.text_frame.text",
  "                if text.strip():",
  "                    blocks.append(text)",
  '            if getattr(shape, "has_table", False):',
  "                rows = [[cell.text for cell in row.cells] for row in shape.table.rows]",
  "                if rows:",
  "                    blocks.append(md_table(rows))",
  "        if blocks:",
  '            parts.append("## Slide " + str(index) + "\\n\\n" + "\\n\\n".join(blocks))',
  '    return "\\n\\n".join(parts)',
  "",
  "def extract(path, extension):",
  '    if extension == ".pdf":',
  "        return extract_pdf(path)",
  '    if extension == ".docx":',
  "        return extract_docx(path)",
  '    if extension == ".xlsx":',
  "        return extract_xlsx(path)",
  '    if extension == ".pptx":',
  "        return extract_pptx(path)",
  '    raise ValueError("Unsupported Python document type: " + extension)',
  "",
  'if __name__ == "__main__":',
  "    path = sys.argv[1]",
  "    extension = sys.argv[2].lower()",
  "    try:",
  "        text = extract(path, extension)",
  '        sys.stdout.write(json.dumps({"text": text}, ensure_ascii=False))',
  "    except Exception as exc:",
  '        sys.stderr.write(type(exc).__name__ + ": " + str(exc))',
  "        sys.exit(1)"
].join("\n");
function parseSource(source) {
  const trimmed = source.trim();
  if (trimmed === "") return { paths: [], isArray: false };
  if (trimmed.startsWith("[")) {
    let parsed;
    try {
      parsed = JSON.parse(trimmed);
    } catch {
      throw new StudioError("\u6587\u6863\u63D0\u53D6\u5668\u8F93\u5165\u4E0D\u662F\u5408\u6CD5\u7684 JSON \u8DEF\u5F84\u6570\u7EC4", "DOCUMENT_INVALID_SOURCE", 400);
    }
    if (!Array.isArray(parsed) || !parsed.every((item) => typeof item === "string")) {
      throw new StudioError("\u6587\u6863\u63D0\u53D6\u5668\u8F93\u5165\u5FC5\u987B\u662F\u6587\u4EF6\u8DEF\u5F84\u5B57\u7B26\u4E32\uFF0C\u6216 JSON \u5B57\u7B26\u4E32\u6570\u7EC4", "DOCUMENT_INVALID_SOURCE", 400);
    }
    return {
      paths: parsed.map((item) => item.trim()).filter((item) => item !== ""),
      isArray: true
    };
  }
  return { paths: [trimmed], isArray: false };
}
function decodeText(bytes) {
  if (bytes.length >= 3 && bytes[0] === 239 && bytes[1] === 187 && bytes[2] === 191) {
    return new TextDecoder("utf-8", { fatal: false }).decode(bytes.subarray(3));
  }
  if (bytes.length >= 2 && bytes[0] === 255 && bytes[1] === 254) {
    return new TextDecoder("utf-16le", { fatal: false }).decode(bytes.subarray(2));
  }
  if (bytes.length >= 2 && bytes[0] === 254 && bytes[1] === 255) {
    return new TextDecoder("utf-16be", { fatal: false }).decode(bytes.subarray(2));
  }
  for (const encoding of ["utf-8", "gb18030", "windows-1252"]) {
    try {
      return new TextDecoder(encoding, { fatal: true }).decode(bytes);
    } catch {
    }
  }
  return new TextDecoder("utf-8", { fatal: false }).decode(bytes);
}
function markdownTable(rows) {
  if (rows.length === 0) return "";
  const width = Math.max(...rows.map((row) => row.length));
  const escapeCell = (cell) => cell.replace(/\r/g, "").replace(/\n/g, "<br>").replace(/\|/g, "\\|").trim();
  const lines = [];
  for (const [index, row] of rows.entries()) {
    const cells = [...row.map(escapeCell), ...Array.from({ length: width - row.length }, () => "")];
    lines.push(`| ${cells.join(" | ")} |`);
    if (index === 0) lines.push(`| ${Array.from({ length: width }, () => "---").join(" | ")} |`);
  }
  return lines.join("\n");
}
function parseDelimited(text, delimiter) {
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;
  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    if (inQuotes) {
      if (char === '"') {
        if (text[index + 1] === '"') {
          field += '"';
          index += 1;
        } else {
          inQuotes = false;
        }
      } else {
        field += char;
      }
      continue;
    }
    if (char === '"' && field === "") {
      inQuotes = true;
    } else if (char === delimiter) {
      row.push(field);
      field = "";
    } else if (char === "\n" || char === "\r") {
      if (char === "\r" && text[index + 1] === "\n") index += 1;
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else {
      field += char;
    }
  }
  if (field !== "" || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows.filter((item) => item.some((cell) => cell.trim() !== ""));
}
function extractJson(text, path7) {
  try {
    return JSON.stringify(JSON.parse(text), null, 2);
  } catch (error) {
    throw new StudioError(
      `\u6587\u6863\u63D0\u53D6\u5931\u8D25\uFF08${basename(path7)}\uFF09\uFF1AJSON \u89E3\u6790\u5931\u8D25\uFF1A${error instanceof Error ? error.message : String(error)}`,
      "DOCUMENT_EXTRACTION_FAILED",
      400
    );
  }
}
function extractYaml(text) {
  const documents = parseAllDocuments(text);
  const errors = documents.flatMap((document) => document.errors);
  if (errors.length > 0) throw errors[0];
  return documents.map((document) => {
    const value = document.toJS();
    return value === void 0 || value === null ? "" : stringifyYaml(value);
  }).join("---\n");
}
function extractProperties(text) {
  return text.split(/\r?\n/).map((line) => {
    if (line.trim() === "" || line.trimStart().startsWith("#") || line.trimStart().startsWith("!")) {
      return line;
    }
    const match = line.match(/^(\s*[^=:\s][^=:]*?)\s*[=:]\s*(.*)$/);
    return match ? `${match[1]}: ${match[2]}` : line;
  }).join("\n");
}
function extractTextLike(extension, bytes, path7) {
  const text = decodeText(bytes);
  if (JSON_EXTENSIONS.has(extension)) return extractJson(text, path7);
  if (YAML_EXTENSIONS.has(extension)) {
    try {
      return extractYaml(text);
    } catch (error) {
      throw new StudioError(
        `\u6587\u6863\u63D0\u53D6\u5931\u8D25\uFF08${basename(path7)}\uFF09\uFF1AYAML \u89E3\u6790\u5931\u8D25\uFF1A${error instanceof Error ? error.message : String(error)}`,
        "DOCUMENT_EXTRACTION_FAILED",
        400
      );
    }
  }
  if (CSV_EXTENSIONS.has(extension)) {
    const rows = parseDelimited(text, extension === ".tsv" ? "	" : ",");
    return markdownTable(rows);
  }
  if (extension === ".properties") return extractProperties(text);
  return text;
}
async function extractWithPython(options, path7, extension) {
  let runtime;
  try {
    runtime = await resolveRuntime(options.ctx, "python", options.config);
  } catch (error) {
    throw new StudioError(
      `PDF/Office \u6587\u6863\u63D0\u53D6\u9700\u8981 DSH \u672C\u5730 Python \u8FD0\u884C\u65F6\uFF1A${error instanceof Error ? error.message : String(error)}`,
      "DOCUMENT_RUNTIME_UNAVAILABLE",
      503
    );
  }
  try {
    const { stdout } = await execFileAsync(runtime.executable, ["-c", PYTHON_DOCUMENT_SCRIPT, path7, extension], {
      encoding: "utf8",
      timeout: PYTHON_TIMEOUT_MS,
      maxBuffer: PYTHON_MAX_BUFFER,
      windowsHide: true,
      env: {
        ...process.env,
        ...runtime.env,
        PYTHONIOENCODING: "utf-8",
        PYTHONUTF8: "1",
        PYTHONDONTWRITEBYTECODE: "1"
      },
      ...options.signal ? { signal: options.signal } : {}
    });
    const parsed = JSON.parse(stdout);
    if (parsed === null || typeof parsed !== "object" || typeof parsed.text !== "string") {
      throw new Error("\u8F85\u52A9\u811A\u672C\u6CA1\u6709\u8FD4\u56DE\u6587\u672C");
    }
    return parsed.text;
  } catch (error) {
    if (options.signal?.aborted) {
      throw new StudioError("\u6587\u6863\u63D0\u53D6\u5DF2\u53D6\u6D88", "DOCUMENT_EXTRACTION_CANCELLED", 499);
    }
    if (error instanceof StudioError) throw error;
    const failure = error;
    if (failure.code === "ABORT_ERR") {
      throw new StudioError("\u6587\u6863\u63D0\u53D6\u5DF2\u53D6\u6D88", "DOCUMENT_EXTRACTION_CANCELLED", 499);
    }
    if (failure.killed === true) {
      throw new StudioError(`\u6587\u6863\u63D0\u53D6\u8D85\u65F6\uFF08${basename(path7)}\uFF09`, "DOCUMENT_EXTRACTION_TIMEOUT", 504);
    }
    const stderr = typeof failure.stderr === "string" ? failure.stderr.trim() : "";
    const detail = stderr !== "" ? stderr.split(/\r?\n/).slice(-1)[0] : typeof failure.message === "string" ? failure.message : String(error);
    throw new StudioError(
      `\u6587\u6863\u63D0\u53D6\u5931\u8D25\uFF08${basename(path7)}\uFF09\uFF1A${detail || "\u65E0\u6CD5\u89E3\u6790\u8BE5 ${extension} \u6587\u4EF6"}`,
      "DOCUMENT_EXTRACTION_FAILED",
      400
    );
  }
}
function unsupportedType(extension) {
  const hints = {
    ".doc": "\u8BF7\u5148\u53E6\u5B58\u4E3A .docx",
    ".xls": "\u8BF7\u5148\u53E6\u5B58\u4E3A .xlsx",
    ".ppt": "\u8BF7\u5148\u53E6\u5B58\u4E3A .pptx",
    ".odt": "\u8BF7\u5148\u53E6\u5B58\u4E3A .docx \u6216 .txt",
    ".epub": "\u8BF7\u5148\u8F6C\u6362\u4E3A .txt \u6216 .pdf",
    ".eml": "\u8BF7\u5148\u8F6C\u6362\u4E3A .txt",
    ".msg": "\u8BF7\u5148\u8F6C\u6362\u4E3A .txt"
  };
  const hint = hints[extension] ?? "\u8BF7\u5148\u8F6C\u6362\u4E3A .txt/.md/.docx/.pdf \u7B49\u53D7\u652F\u6301\u683C\u5F0F";
  return new StudioError(
    `\u4E0D\u652F\u6301\u7684\u6587\u6863\u7C7B\u578B\uFF1A${extension || "\uFF08\u65E0\u6269\u5C55\u540D\uFF09"}\uFF1B${hint}`,
    "DOCUMENT_UNSUPPORTED_TYPE",
    400
  );
}
async function executeDocumentExtractor(options) {
  const parsed = parseSource(options.source);
  if (parsed.paths.length === 0) {
    return { text: "", fields: { count: "0", filenames: "[]", extractor: "[]" } };
  }
  const filenames = [];
  const extractors = [];
  const texts = [];
  for (const filePath of parsed.paths) {
    let info;
    try {
      info = await stat(filePath);
    } catch (error) {
      const code = error?.code;
      if (code === "ENOENT") {
        throw new StudioError(`\u6587\u6863\u6587\u4EF6\u4E0D\u5B58\u5728\uFF1A${filePath}`, "DOCUMENT_FILE_NOT_FOUND", 400);
      }
      throw new StudioError(
        `\u65E0\u6CD5\u8BFB\u53D6\u6587\u6863\u6587\u4EF6\uFF1A${filePath}\uFF08${error instanceof Error ? error.message : String(error)}\uFF09`,
        "DOCUMENT_READ_FAILED",
        400
      );
    }
    if (!info.isFile()) {
      throw new StudioError(`\u6587\u6863\u8DEF\u5F84\u4E0D\u662F\u666E\u901A\u6587\u4EF6\uFF1A${filePath}`, "DOCUMENT_NOT_A_FILE", 400);
    }
    if (info.size > MAX_DOCUMENT_BYTES) {
      throw new StudioError(
        `\u6587\u6863\u8FC7\u5927\uFF08${Math.round(info.size / 1024 / 1024)} MB\uFF0C\u4E0A\u9650 ${MAX_DOCUMENT_BYTES / 1024 / 1024} MB\uFF09\uFF1A${filePath}`,
        "DOCUMENT_TOO_LARGE",
        400
      );
    }
    const extension = extname(filePath).toLowerCase();
    filenames.push(basename(filePath));
    extractors.push(extension.startsWith(".") ? extension.slice(1) : extension || "unknown");
    if (TEXT_EXTENSIONS.has(extension) || JSON_EXTENSIONS.has(extension) || YAML_EXTENSIONS.has(extension) || CSV_EXTENSIONS.has(extension)) {
      let bytes;
      try {
        bytes = await readFile(filePath);
      } catch (error) {
        throw new StudioError(
          `\u65E0\u6CD5\u8BFB\u53D6\u6587\u6863\u6587\u4EF6\uFF1A${filePath}\uFF08${error instanceof Error ? error.message : String(error)}\uFF09`,
          "DOCUMENT_READ_FAILED",
          400
        );
      }
      texts.push(extractTextLike(extension, bytes, filePath));
    } else if (PYTHON_EXTENSIONS.has(extension)) {
      texts.push(await extractWithPython(options, filePath, extension));
    } else {
      throw unsupportedType(extension);
    }
  }
  return {
    text: parsed.isArray ? JSON.stringify(texts) : texts[0] ?? "",
    fields: {
      count: String(parsed.paths.length),
      filenames: JSON.stringify(filenames),
      extractor: JSON.stringify(extractors)
    }
  };
}

// src/host/list-operator.ts
function isPlainRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function compareCodePoints(left, right) {
  const a = left[Symbol.iterator]();
  const b = right[Symbol.iterator]();
  for (; ; ) {
    const nextA = a.next();
    const nextB = b.next();
    if (nextA.done === true && nextB.done === true) return 0;
    if (nextA.done === true) return -1;
    if (nextB.done === true) return 1;
    const codeA = nextA.value.codePointAt(0);
    const codeB = nextB.value.codePointAt(0);
    if (codeA !== codeB) return codeA - codeB;
  }
}
function invalid(message, code) {
  return new StudioError(message, code, 400);
}
function fileField(item, key) {
  const record = isPlainRecord(item) ? item : {};
  switch (key) {
    case "name":
      return typeof record.name === "string" ? record.name : typeof record.filename === "string" ? record.filename : "";
    case "type":
      return typeof record.type === "string" ? record.type : "";
    case "extension":
      return typeof record.extension === "string" ? record.extension : "";
    case "mime_type":
      return typeof record.mime_type === "string" ? record.mime_type : typeof record.mimeType === "string" ? record.mimeType : "";
    case "url":
      return typeof record.url === "string" ? record.url : typeof record.remote_url === "string" ? record.remote_url : "";
    case "related_id":
      return typeof record.related_id === "string" ? record.related_id : typeof record.relatedId === "string" ? record.relatedId : "";
    case "transfer_method":
      return typeof record.transfer_method === "string" ? record.transfer_method : typeof record.transferMethod === "string" ? record.transferMethod : "";
    case "size":
      return typeof record.size === "number" && Number.isFinite(record.size) ? record.size : -1;
    default:
      return "";
  }
}
function stringPredicate(operator, value) {
  switch (operator) {
    case "contains":
      return (item) => item.includes(value);
    case "not contains":
      return (item) => !item.includes(value);
    case "start with":
      return (item) => item.startsWith(value);
    case "end with":
      return (item) => item.endsWith(value);
    case "is":
      return (item) => item === value;
    case "is not":
      return (item) => item !== value;
    case "empty":
      return (item) => item.length === 0;
    case "not empty":
      return (item) => item.length > 0;
    case "in":
      return (item) => value.includes(item);
    case "not in":
      return (item) => !value.includes(item);
    default:
      return void 0;
  }
}
function numberPredicate(operator, value) {
  switch (operator) {
    case "=":
      return (item) => item === value;
    case "\u2260":
      return (item) => item !== value;
    case "<":
      return (item) => item < value;
    case ">":
      return (item) => item > value;
    case "\u2265":
      return (item) => item >= value;
    case "\u2264":
      return (item) => item <= value;
    default:
      return void 0;
  }
}
function parseFileValueList(raw) {
  const trimmed = raw.trim();
  if (trimmed === "") return [];
  if (trimmed.startsWith("[")) {
    let parsed;
    try {
      parsed = JSON.parse(trimmed);
    } catch {
      throw invalid(`\u6587\u4EF6\u8FC7\u6EE4\u7684\u5217\u8868\u503C\u4E0D\u662F\u5408\u6CD5 JSON\uFF1A${raw}`, "LIST_INVALID_FILTER_VALUE");
    }
    if (!Array.isArray(parsed) || !parsed.every((item) => typeof item === "string")) {
      throw invalid("\u6587\u4EF6\u8FC7\u6EE4\u7684\u5217\u8868\u503C\u5FC5\u987B\u662F\u5B57\u7B26\u4E32\u6570\u7EC4", "LIST_INVALID_FILTER_VALUE");
    }
    return parsed;
  }
  return trimmed.split(",").map((item) => item.trim()).filter((item) => item !== "");
}
function parseNumber(raw) {
  if (raw.trim() === "") return void 0;
  const value = Number(raw);
  return Number.isFinite(value) ? value : void 0;
}
function makePredicate(itemType, condition, rawValue) {
  if (itemType === "string") {
    const predicate2 = stringPredicate(condition.operator, rawValue);
    if (!predicate2) throw invalid(`\u5B57\u7B26\u4E32\u6570\u7EC4\u4E0D\u652F\u6301\u8FD0\u7B97\u7B26\u300C${condition.operator}\u300D`, "LIST_INVALID_CONDITION");
    return (item) => predicate2(String(item));
  }
  if (itemType === "number") {
    const value = parseNumber(rawValue);
    if (value === void 0) throw invalid(`\u6570\u5B57\u8FC7\u6EE4\u503C\u4E0D\u5408\u6CD5\uFF1A${rawValue || "\uFF08\u7A7A\uFF09"}`, "LIST_INVALID_FILTER_VALUE");
    const predicate2 = numberPredicate(condition.operator, value);
    if (!predicate2) throw invalid(`\u6570\u5B57\u6570\u7EC4\u4E0D\u652F\u6301\u8FD0\u7B97\u7B26\u300C${condition.operator}\u300D`, "LIST_INVALID_CONDITION");
    return (item) => predicate2(Number(item));
  }
  if (itemType === "boolean") {
    const lowered = rawValue.trim().toLowerCase();
    if (lowered !== "true" && lowered !== "false") {
      throw invalid(`\u5E03\u5C14\u8FC7\u6EE4\u503C\u5FC5\u987B\u4E3A true/false\uFF1A${rawValue || "\uFF08\u7A7A\uFF09"}`, "LIST_INVALID_FILTER_VALUE");
    }
    const expected = lowered === "true";
    if (condition.operator === "is") return (item) => item === expected;
    if (condition.operator === "is not") return (item) => item !== expected;
    throw invalid(`\u5E03\u5C14\u6570\u7EC4\u4E0D\u652F\u6301\u8FD0\u7B97\u7B26\u300C${condition.operator}\u300D`, "LIST_INVALID_CONDITION");
  }
  const key = condition.key.trim();
  if (!STUDIO_LIST_FILE_KEYS.includes(key)) {
    throw invalid(`\u6587\u4EF6\u6570\u7EC4\u8FC7\u6EE4\u7684 Key \u4E0D\u5408\u6CD5\uFF1A${key || "\uFF08\u7A7A\uFF09"}`, "LIST_INVALID_KEY");
  }
  if (STUDIO_LIST_FILE_ENUM_KEYS.includes(key)) {
    if (condition.operator !== "in" && condition.operator !== "not in") {
      throw invalid(`\u6587\u4EF6\u5B57\u6BB5\u300C${key}\u300D\u53EA\u652F\u6301 in / not in`, "LIST_INVALID_CONDITION");
    }
    const values = parseFileValueList(rawValue);
    return (item) => {
      const field = String(fileField(item, key));
      const matched = values.includes(field);
      return condition.operator === "in" ? matched : !matched;
    };
  }
  if (key === "size") {
    const value = parseNumber(rawValue);
    if (value === void 0) throw invalid(`\u6587\u4EF6\u5927\u5C0F\u8FC7\u6EE4\u503C\u4E0D\u5408\u6CD5\uFF1A${rawValue || "\uFF08\u7A7A\uFF09"}`, "LIST_INVALID_FILTER_VALUE");
    const predicate2 = numberPredicate(condition.operator, value);
    if (!predicate2) throw invalid(`\u6587\u4EF6\u5927\u5C0F\u4E0D\u652F\u6301\u8FD0\u7B97\u7B26\u300C${condition.operator}\u300D`, "LIST_INVALID_CONDITION");
    return (item) => predicate2(Number(fileField(item, "size")));
  }
  const predicate = stringPredicate(condition.operator, rawValue);
  if (!predicate) throw invalid(`\u6587\u4EF6\u5B57\u6BB5\u300C${key}\u300D\u4E0D\u652F\u6301\u8FD0\u7B97\u7B26\u300C${condition.operator}\u300D`, "LIST_INVALID_CONDITION");
  return (item) => predicate(String(fileField(item, key)));
}
function applyFilter(items, conditions, itemType, context) {
  let current = items;
  for (const condition of conditions) {
    const rawValue = resolveTemplate(condition.value ?? "", context);
    const predicate = makePredicate(itemType, condition, rawValue);
    current = current.filter((item) => predicate(item));
  }
  return conditions.length === 0 ? [] : current;
}
function applyExtract(items, extract, context) {
  const serial = resolveTemplate(extract.serial || "1", context).trim();
  if (!/^[+-]?\d+$/.test(serial)) {
    throw invalid(`\u53D6\u7B2C N \u9879\u7684\u5E8F\u53F7\u4E0D\u5408\u6CD5\uFF1A${serial || "\uFF08\u7A7A\uFF09"}`, "LIST_INVALID_INDEX");
  }
  const index = Number(serial);
  if (!Number.isSafeInteger(index) || index < 1) {
    throw invalid(`\u53D6\u7B2C N \u9879\u7684\u5E8F\u53F7\u5FC5\u987B\u5927\u4E8E\u7B49\u4E8E 1\uFF1A${serial}`, "LIST_INVALID_INDEX");
  }
  if (index > items.length) {
    throw invalid(`\u53D6\u7B2C N \u9879\u7684\u5E8F\u53F7\u8D85\u51FA\u8303\u56F4\uFF1A\u6700\u5927 ${items.length}\uFF0C\u5F53\u524D ${index}`, "LIST_INVALID_INDEX");
  }
  return [items[index - 1]];
}
function applyOrder(items, order, itemType) {
  const descending = order.direction === "desc";
  let comparator;
  if (itemType === "string") {
    comparator = (left, right) => compareCodePoints(String(left), String(right));
  } else if (itemType === "number") {
    comparator = (left, right) => Number(left) - Number(right);
  } else if (itemType === "boolean") {
    comparator = (left, right) => Number(left) - Number(right);
  } else {
    const key = order.key.trim();
    if (!STUDIO_LIST_FILE_KEYS.includes(key)) {
      throw invalid(`\u6587\u4EF6\u6570\u7EC4\u6392\u5E8F\u7684 Key \u4E0D\u5408\u6CD5\uFF1A${key || "\uFF08\u7A7A\uFF09"}`, "LIST_INVALID_KEY");
    }
    if (key === "size") {
      comparator = (left, right) => Number(fileField(left, "size")) - Number(fileField(right, "size"));
    } else {
      comparator = (left, right) => compareCodePoints(String(fileField(left, key)), String(fileField(right, key)));
    }
  }
  const sorted = [...items].sort(comparator);
  return descending ? sorted.reverse() : sorted;
}
function serializeItem(item, itemType) {
  if (itemType === "string") return String(item);
  if (itemType === "number") return String(item);
  if (itemType === "boolean") return item === true ? "true" : "false";
  return JSON.stringify(item) ?? "";
}
function buildResult(items, itemType) {
  const result = JSON.stringify(items);
  return {
    text: result,
    fields: {
      result,
      first_record: items.length > 0 ? serializeItem(items[0], itemType) : "",
      last_record: items.length > 0 ? serializeItem(items[items.length - 1], itemType) : "",
      count: String(items.length)
    }
  };
}
function executeListOperator(options) {
  const itemType = options.itemType;
  if (!["string", "number", "boolean", "file"].includes(itemType)) {
    throw invalid(`\u5217\u8868\u64CD\u4F5C\u7B26\u4E0D\u652F\u6301\u7684\u5143\u7D20\u7C7B\u578B\uFF1A${String(itemType)}`, "LIST_ITEM_TYPE_INVALID");
  }
  const source = options.source.trim();
  if (source === "") {
    throw invalid("\u5217\u8868\u64CD\u4F5C\u7B26\u7684\u8F93\u5165\u4E3A\u7A7A\uFF1A\u9700\u8981 JSON \u6570\u7EC4\u6587\u672C", "LIST_SOURCE_EMPTY");
  }
  let parsed;
  try {
    parsed = JSON.parse(source);
  } catch {
    throw invalid("\u5217\u8868\u64CD\u4F5C\u7B26\u7684\u8F93\u5165\u4E0D\u662F\u5408\u6CD5 JSON \u6570\u7EC4", "LIST_SOURCE_INVALID_JSON");
  }
  if (!Array.isArray(parsed)) {
    throw invalid("\u5217\u8868\u64CD\u4F5C\u7B26\u7684\u8F93\u5165\u5FC5\u987B\u662F JSON \u6570\u7EC4", "LIST_SOURCE_NOT_ARRAY");
  }
  const matchesType2 = (item) => {
    if (itemType === "string") return typeof item === "string";
    if (itemType === "number") return typeof item === "number" && Number.isFinite(item);
    if (itemType === "boolean") return typeof item === "boolean";
    return isPlainRecord(item);
  };
  if (!parsed.every(matchesType2)) {
    throw invalid(`\u5217\u8868\u64CD\u4F5C\u7B26\u7684\u6570\u7EC4\u5143\u7D20\u4E0D\u7B26\u5408 ${itemType} \u7C7B\u578B`, "LIST_SOURCE_TYPE_MISMATCH");
  }
  if (parsed.length === 0) return buildResult([], itemType);
  let items = parsed;
  if (options.filter.enabled) {
    items = applyFilter(items, options.filter.conditions, itemType, options.context);
  }
  if (options.extract.enabled) {
    items = applyExtract(items, options.extract, options.context);
  }
  if (options.order.enabled) {
    items = applyOrder(items, options.order, itemType);
  }
  if (options.limit.enabled && options.limit.size >= 0) {
    items = items.slice(0, options.limit.size);
  }
  return buildResult(items, itemType);
}

// src/host/iteration.ts
function cancelled() {
  return new StudioError("\u8FD0\u884C\u5DF2\u53D6\u6D88", "RUN_CANCELLED", 499);
}
function itemText(item) {
  if (typeof item === "string") return item;
  if (item === null || item === void 0) return item === null ? "null" : "";
  if (typeof item === "number" || typeof item === "boolean") return String(item);
  try {
    return JSON.stringify(item) ?? "";
  } catch {
    return String(item);
  }
}
function parseItems(raw) {
  const text = raw.trim();
  if (text === "") return [];
  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new StudioError("\u8FED\u4EE3\u8F93\u5165\u5FC5\u987B\u89E3\u6790\u4E3A JSON \u6570\u7EC4", "ITERATION_INPUT_NOT_ARRAY", 400);
  }
  if (!Array.isArray(parsed)) {
    throw new StudioError("\u8FED\u4EE3\u8F93\u5165\u5FC5\u987B\u89E3\u6790\u4E3A JSON \u6570\u7EC4", "ITERATION_INPUT_NOT_ARRAY", 400);
  }
  if (parsed.length > STUDIO_ITERATION_MAX_ITEMS) {
    throw new StudioError(
      `\u8FED\u4EE3\u8F93\u5165\u9879\u8FC7\u591A\uFF08${parsed.length}\uFF0C\u4E0A\u9650 ${STUDIO_ITERATION_MAX_ITEMS}\uFF09`,
      "ITERATION_TOO_MANY_ITEMS",
      400
    );
  }
  return parsed;
}
function addUsage(total, next) {
  if (!next) return;
  if (next.inputTokens === void 0 && next.outputTokens === void 0 && next.totalTokens === void 0) return;
  total.inputTokens = (total.inputTokens ?? 0) + (next.inputTokens ?? 0);
  total.outputTokens = (total.outputTokens ?? 0) + (next.outputTokens ?? 0);
  total.totalTokens = (total.totalTokens ?? 0) + (next.totalTokens ?? (next.inputTokens ?? 0) + (next.outputTokens ?? 0));
}
function hasUsage(usage) {
  return usage.inputTokens !== void 0 || usage.outputTokens !== void 0 || usage.totalTokens !== void 0;
}
function wrapRoundFailure(error, index, childTitle) {
  const normalized = normalizeNodeFailure(error);
  const where = childTitle ? `\u5B50\u8282\u70B9\u300C${childTitle}\u300D` : "\u5B50\u8282\u70B9";
  return new StudioError(
    `\u8FED\u4EE3\u7B2C ${index + 1} \u9879${where}\u5931\u8D25\uFF1A${normalized.message}`,
    normalized.code,
    normalized.status
  );
}
function flattenRoundOutputs(outputs) {
  const nonNull = outputs.filter((value) => value !== null);
  if (nonNull.length === 0) return void 0;
  const flattened = [];
  for (const value of nonNull) {
    if (typeof value !== "string") return void 0;
    const text = value.trim();
    if (!text.startsWith("[")) return void 0;
    try {
      const parsed = JSON.parse(text);
      if (!Array.isArray(parsed)) return void 0;
      flattened.push(...parsed);
    } catch {
      return void 0;
    }
  }
  return flattened;
}
async function executeIterationNode(exec) {
  const data = exec.node.data;
  const iterationId = exec.node.id;
  const bodyOrder = data.bodyOrder ?? [];
  if (bodyOrder.length === 0) {
    throw new StudioError("\u8FED\u4EE3\u8282\u70B9\u7F3A\u5C11\u5B50\u6B65\u9AA4", "ITERATION_BODY_EMPTY", 400);
  }
  const childIds = new Set(bodyOrder);
  const children = [];
  for (const childId of bodyOrder) {
    const child = exec.nodes.find((node) => node.id === childId);
    if (!child || child.containerId !== iterationId) {
      throw new StudioError(`\u8FED\u4EE3\u4F53\u5B50\u8282\u70B9\u4E0D\u5B58\u5728\u6216\u5F52\u5C5E\u9519\u8BEF\uFF1A${childId}`, "ITERATION_BODY_INVALID", 400);
    }
    if (!STUDIO_ITERATION_BODY_KINDS.includes(child.type)) {
      throw new StudioError(
        `\u8FED\u4EE3\u4F53\u6682\u4E0D\u652F\u6301\u300C${child.data.title}\u300D\u8282\u70B9\uFF08${child.type}\uFF09\uFF1B\u4EC5\u652F\u6301\u987A\u5E8F\u6267\u884C\u7684\u666E\u901A\u8282\u70B9`,
        "ITERATION_BODY_UNSUPPORTED",
        400
      );
    }
    if (child.data.errorStrategy === "fail-branch") {
      throw new StudioError(
        `\u8FED\u4EE3\u4F53\u5B50\u8282\u70B9\u300C${child.data.title}\u300D\u6682\u4E0D\u652F\u6301\u5F02\u5E38\u5206\u652F\uFF1B\u8BF7\u6539\u7528\u9ED8\u8BA4\u503C\u6216\u79FB\u9664\u5F02\u5E38\u5904\u7406`,
        "ITERATION_BODY_UNSUPPORTED",
        400
      );
    }
    children.push(child);
  }
  const outputNodeId = typeof data.outputNodeId === "string" ? data.outputNodeId.trim() : "";
  if (outputNodeId === "") {
    throw new StudioError("\u8FED\u4EE3\u8282\u70B9\u672A\u914D\u7F6E\u8F93\u51FA\u53D8\u91CF", "ITERATION_OUTPUT_REQUIRED", 400);
  }
  if (!childIds.has(outputNodeId)) {
    throw new StudioError(
      `\u8FED\u4EE3\u8F93\u51FA\u8282\u70B9\u4E0D\u5C5E\u4E8E\u5F53\u524D\u8FED\u4EE3\u4F53\uFF1A${outputNodeId}`,
      "ITERATION_OUTPUT_NOT_FOUND",
      400
    );
  }
  const outputField = typeof data.outputField === "string" && data.outputField.trim() !== "" ? data.outputField.trim() : "text";
  const sourceTemplate = typeof data.iteratorSource === "string" && data.iteratorSource.trim() !== "" ? data.iteratorSource : "{{input}}";
  const source = resolveTemplate(sourceTemplate, {
    input: exec.input,
    variables: exec.variables,
    outputs: exec.outputs
  });
  const items = parseItems(source);
  const total = items.length;
  const runRound = async (index) => {
    if (exec.signal?.aborted) throw cancelled();
    const item = items[index];
    const itemString = itemText(item);
    const roundVariables = { ...exec.variables };
    const roundOutputs2 = {
      ...exec.outputs,
      [iterationId]: { text: itemString, item: itemString, index: String(index) }
    };
    let childInput = itemString;
    const steps = [];
    const usage2 = {};
    for (const child of children) {
      if (exec.signal?.aborted) throw cancelled();
      const startedAt = Date.now();
      let attempt;
      try {
        attempt = await runNodeAttempts({
          node: child,
          input: childInput,
          variables: roundVariables,
          outputs: roundOutputs2,
          nodes: exec.nodes,
          config: exec.config,
          ctx: exec.ctx,
          environmentVariables: exec.environmentVariables ?? [],
          ...exec.signal ? { signal: exec.signal } : {}
        });
      } catch (error) {
        if (exec.signal?.aborted) throw cancelled();
        const normalized = normalizeNodeFailure(error);
        if (isCancellationError(normalized)) throw normalized;
        throw wrapRoundFailure(normalized, index, child.data.title);
      }
      if (exec.signal?.aborted) throw cancelled();
      let outcome;
      let fallback;
      if (attempt.outcome) {
        outcome = attempt.outcome;
      } else {
        const error = attempt.error ?? new StudioError("\u5B50\u8282\u70B9\u6267\u884C\u5931\u8D25", "NODE_ERROR", 500);
        if (isCancellationError(error)) throw error;
        if (child.data.errorStrategy === "default-value") {
          const fallbackOutcome = defaultFallbackOutcome(child, error);
          outcome = { text: fallbackOutcome.text, fields: fallbackOutcome.fields };
          fallback = "default-value";
        } else {
          throw wrapRoundFailure(error, index, child.data.title);
        }
      }
      const ms = Date.now() - startedAt;
      roundOutputs2[child.id] = { text: outcome.text, ...outcome.fields ?? {} };
      const step = {
        nodeId: child.id,
        nodeType: child.type,
        title: child.data.title,
        input: childInput,
        output: outcome.text,
        ms,
        iterationId,
        iterationIndex: index,
        iterationLength: total
      };
      if (outcome.fields && Object.keys(outcome.fields).length > 0) step.fields = { ...outcome.fields };
      if (outcome.provider) step.provider = outcome.provider;
      if (outcome.model) step.model = outcome.model;
      if (attempt.retries > 0) step.retries = attempt.retries;
      if (fallback) step.fallback = fallback;
      steps.push(step);
      addUsage(usage2, outcome.usage);
      childInput = outcome.text;
    }
    const selected = roundOutputs2[outputNodeId];
    let output2 = null;
    if (selected) {
      const value = selected[outputField];
      output2 = typeof value === "string" ? value : null;
    }
    return {
      ok: true,
      index,
      output: output2,
      steps,
      variables: roundVariables,
      ...hasUsage(usage2) ? { usage: usage2 } : {}
    };
  };
  const parallel = data.isParallel === true;
  const requestedParallel = typeof data.parallelNums === "number" && Number.isFinite(data.parallelNums) ? Math.floor(data.parallelNums) : 10;
  const concurrency = parallel ? Math.max(1, Math.min(STUDIO_ITERATION_MAX_PARALLEL, requestedParallel)) : 1;
  const results = new Array(total);
  const failedIndexes = /* @__PURE__ */ new Set();
  if (!parallel) {
    for (let index = 0; index < total; index += 1) {
      if (exec.signal?.aborted) throw cancelled();
      try {
        const result = await runRound(index);
        results[index] = result;
        for (const [name2, value] of Object.entries(result.variables)) {
          exec.variables[name2] = value;
        }
      } catch (error) {
        if (exec.signal?.aborted) throw cancelled();
        const normalized = normalizeNodeFailure(error);
        if (isCancellationError(normalized)) throw normalized;
        failedIndexes.add(index);
        if ((data.errorHandleMode ?? "terminated") === "terminated") throw normalized;
      }
    }
  } else {
    let nextIndex = 0;
    let terminatedStop = false;
    let firstFailure;
    const worker = async () => {
      while (true) {
        if (exec.signal?.aborted) return;
        if (terminatedStop) return;
        const index = nextIndex;
        nextIndex += 1;
        if (index >= total) return;
        try {
          const result = await runRound(index);
          results[index] = result;
        } catch (error) {
          if (exec.signal?.aborted) return;
          const normalized = normalizeNodeFailure(error);
          if (isCancellationError(normalized)) return;
          failedIndexes.add(index);
          if ((data.errorHandleMode ?? "terminated") === "terminated") {
            if (!firstFailure) firstFailure = normalized;
            terminatedStop = true;
            return;
          }
        }
      }
    };
    await Promise.all(Array.from({ length: Math.min(concurrency, total) }, () => worker()));
    if (exec.signal?.aborted) throw cancelled();
    if (firstFailure) throw firstFailure;
    for (let index = 0; index < total; index += 1) {
      const result = results[index];
      if (result?.ok) {
        for (const [name2, value] of Object.entries(result.variables)) {
          exec.variables[name2] = value;
        }
      }
    }
  }
  const mode = data.errorHandleMode ?? "terminated";
  const roundOutputs = [];
  const childSteps = [];
  const usage = {};
  for (let index = 0; index < total; index += 1) {
    const result = results[index];
    if (result?.ok) {
      roundOutputs.push(result.output);
      childSteps.push(...result.steps);
      addUsage(usage, result.usage);
      continue;
    }
    if (mode === "continue-on-error") roundOutputs.push(null);
  }
  const flattened = data.flattenOutput !== false ? flattenRoundOutputs(roundOutputs) : void 0;
  const output = flattened ?? roundOutputs;
  const text = JSON.stringify(output);
  return {
    text,
    fields: {
      output: text,
      iteration_length: String(total),
      failed: String(failedIndexes.size),
      succeeded: String(total - failedIndexes.size),
      ...hasUsage(usage) ? {
        inputTokens: String(usage.inputTokens ?? 0),
        outputTokens: String(usage.outputTokens ?? 0),
        ...typeof usage.totalTokens === "number" ? { totalTokens: String(usage.totalTokens) } : {}
      } : {}
    },
    ...childSteps.length > 0 ? { childSteps } : {},
    ...hasUsage(usage) ? { usage } : {}
  };
}

// src/host/loop.ts
function cancelled2() {
  return new StudioError("\u8FD0\u884C\u5DF2\u53D6\u6D88", "RUN_CANCELLED", 499);
}
function addUsage2(total, next) {
  if (!next) return;
  if (next.inputTokens === void 0 && next.outputTokens === void 0 && next.totalTokens === void 0) return;
  total.inputTokens = (total.inputTokens ?? 0) + (next.inputTokens ?? 0);
  total.outputTokens = (total.outputTokens ?? 0) + (next.outputTokens ?? 0);
  total.totalTokens = (total.totalTokens ?? 0) + (next.totalTokens ?? (next.inputTokens ?? 0) + (next.outputTokens ?? 0));
}
function hasUsage2(usage) {
  return usage.inputTokens !== void 0 || usage.outputTokens !== void 0 || usage.totalTokens !== void 0;
}
function wrapRoundFailure2(error, round, childTitle) {
  const normalized = normalizeNodeFailure(error);
  return new StudioError(
    `\u5FAA\u73AF\u7B2C ${round + 1} \u8F6E\u5B50\u8282\u70B9\u300C${childTitle}\u300D\u5931\u8D25\uFF1A${normalized.message}`,
    normalized.code,
    normalized.status
  );
}
async function executeLoopNode(exec) {
  const data = exec.node.data;
  const loopId = exec.node.id;
  const bodyOrder = data.bodyOrder ?? [];
  if (bodyOrder.length === 0) {
    throw new StudioError("\u5FAA\u73AF\u8282\u70B9\u7F3A\u5C11\u5B50\u6B65\u9AA4", "LOOP_BODY_EMPTY", 400);
  }
  const children = [];
  for (const childId of bodyOrder) {
    const child = exec.nodes.find((node) => node.id === childId);
    if (!child || child.containerId !== loopId) {
      throw new StudioError(`\u5FAA\u73AF\u4F53\u5B50\u8282\u70B9\u4E0D\u5B58\u5728\u6216\u5F52\u5C5E\u9519\u8BEF\uFF1A${childId}`, "LOOP_BODY_INVALID", 400);
    }
    if (!STUDIO_LOOP_BODY_KINDS.includes(child.type)) {
      throw new StudioError(
        `\u5FAA\u73AF\u4F53\u6682\u4E0D\u652F\u6301\u300C${child.data.title}\u300D\u8282\u70B9\uFF08${child.type}\uFF09\uFF1B\u4EC5\u652F\u6301\u7EBF\u6027\u6B65\u9AA4`,
        "LOOP_BODY_UNSUPPORTED",
        400
      );
    }
    if (child.data.errorStrategy === "fail-branch") {
      throw new StudioError(
        `\u5FAA\u73AF\u4F53\u5B50\u8282\u70B9\u300C${child.data.title}\u300D\u6682\u4E0D\u652F\u6301\u5F02\u5E38\u5206\u652F\uFF1B\u8BF7\u6539\u7528\u9ED8\u8BA4\u503C\u6216\u79FB\u9664\u5F02\u5E38\u5904\u7406`,
        "LOOP_BODY_UNSUPPORTED",
        400
      );
    }
    children.push(child);
  }
  const loopCount = typeof data.loopCount === "number" && Number.isFinite(data.loopCount) ? Math.floor(data.loopCount) : 10;
  if (loopCount < 1 || loopCount > STUDIO_LOOP_MAX_COUNT) {
    throw new StudioError(`\u5FAA\u73AF\u6B21\u6570\u5FC5\u987B\u4E3A 1\u2013${STUDIO_LOOP_MAX_COUNT}`, "LOOP_COUNT_INVALID", 400);
  }
  const loopVars = {};
  for (const variable of data.loopVariables ?? []) {
    if (variable.valueType === "variable") {
      const value = resolveTemplate(variable.value, {
        input: exec.input,
        variables: { ...exec.variables, ...loopVars },
        outputs: {
          ...exec.outputs,
          [loopId]: { ...loopVars }
        }
      });
      loopVars[variable.label] = value;
    } else {
      loopVars[variable.label] = variable.value;
    }
  }
  const loopLabels = new Set(Object.keys(loopVars));
  const breakConditions = data.breakConditions ?? [];
  const breakLogic = data.breakLogic === "or" ? "or" : "and";
  const childSteps = [];
  const totalUsage = {};
  let roundsCompleted = 0;
  let completedReason = "loop_completed";
  for (let round = 0; round < loopCount; round += 1) {
    if (exec.signal?.aborted) throw cancelled2();
    const roundVariables = { ...exec.variables, ...loopVars };
    const roundOutputs = {
      ...exec.outputs,
      [loopId]: { ...loopVars, loop_round: String(round + 1), loop_index: String(round) }
    };
    let childInput = exec.input;
    let reachedBreak = false;
    const roundSteps = [];
    const roundUsage = {};
    for (const child of children) {
      if (exec.signal?.aborted) throw cancelled2();
      const startedAt = Date.now();
      let attempt;
      try {
        attempt = await runNodeAttempts({
          node: child,
          input: childInput,
          variables: roundVariables,
          outputs: roundOutputs,
          nodes: exec.nodes,
          config: exec.config,
          ctx: exec.ctx,
          environmentVariables: exec.environmentVariables ?? [],
          ...exec.signal ? { signal: exec.signal } : {}
        });
      } catch (error) {
        if (exec.signal?.aborted) throw cancelled2();
        const normalized = normalizeNodeFailure(error);
        if (isCancellationError(normalized)) throw normalized;
        throw wrapRoundFailure2(normalized, round, child.data.title);
      }
      if (exec.signal?.aborted) throw cancelled2();
      let outcome;
      let fallback;
      if (attempt.outcome) {
        outcome = attempt.outcome;
      } else {
        const error = attempt.error ?? new StudioError("\u5B50\u8282\u70B9\u6267\u884C\u5931\u8D25", "NODE_ERROR", 500);
        if (isCancellationError(error)) throw error;
        if (child.data.errorStrategy === "default-value") {
          const fallbackOutcome = defaultFallbackOutcome(child, error);
          outcome = { text: fallbackOutcome.text, fields: fallbackOutcome.fields };
          fallback = "default-value";
        } else {
          throw wrapRoundFailure2(error, round, child.data.title);
        }
      }
      const ms = Date.now() - startedAt;
      roundOutputs[child.id] = { text: outcome.text, ...outcome.fields ?? {} };
      const step = {
        nodeId: child.id,
        nodeType: child.type,
        title: child.data.title,
        input: childInput,
        output: outcome.text,
        ms,
        loopId,
        loopIndex: round,
        loopLength: loopCount
      };
      if (outcome.fields && Object.keys(outcome.fields).length > 0) step.fields = { ...outcome.fields };
      if (outcome.provider) step.provider = outcome.provider;
      if (outcome.model) step.model = outcome.model;
      if (attempt.retries > 0) step.retries = attempt.retries;
      if (fallback) step.fallback = fallback;
      roundSteps.push(step);
      addUsage2(roundUsage, outcome.usage);
      childInput = outcome.text;
      const loopOutput2 = roundOutputs[loopId];
      if (loopOutput2) {
        for (const label of loopLabels) {
          if (typeof roundVariables[label] === "string") loopOutput2[label] = roundVariables[label];
        }
      }
      if (child.type === "loop-end") {
        reachedBreak = true;
        break;
      }
    }
    for (const label of loopLabels) {
      if (typeof roundVariables[label] === "string") loopVars[label] = roundVariables[label];
    }
    for (const [name2, value] of Object.entries(roundVariables)) {
      if (!loopLabels.has(name2)) exec.variables[name2] = value;
    }
    const loopOutput = roundOutputs[loopId];
    if (loopOutput) {
      for (const label of loopLabels) loopOutput[label] = loopVars[label] ?? "";
      loopOutput.loop_round = String(round + 1);
      loopOutput.loop_index = String(round);
    }
    childSteps.push(...roundSteps);
    addUsage2(totalUsage, roundUsage);
    roundsCompleted = round + 1;
    let conditionBreak = false;
    if (!reachedBreak && breakConditions.length > 0) {
      const context = {
        input: exec.input,
        variables: { ...exec.variables, ...loopVars },
        outputs: roundOutputs
      };
      const results = breakConditions.map((condition) => {
        const left = resolveTemplate(condition.left ?? "", context);
        const right = resolveTemplate(condition.right ?? "", context);
        return compareValues(left, condition.operator, right);
      });
      conditionBreak = breakLogic === "or" ? results.some(Boolean) : results.every(Boolean);
    }
    if (reachedBreak || conditionBreak) {
      completedReason = "loop_break";
      break;
    }
    if (roundsCompleted >= loopCount) {
      completedReason = "loop_completed";
      break;
    }
  }
  const outputObject = { ...loopVars, loop_round: String(roundsCompleted) };
  const text = JSON.stringify(outputObject);
  return {
    text,
    fields: {
      ...outputObject,
      loop_count: String(loopCount),
      completed_reason: completedReason,
      output: text,
      ...hasUsage2(totalUsage) ? {
        inputTokens: String(totalUsage.inputTokens ?? 0),
        outputTokens: String(totalUsage.outputTokens ?? 0),
        ...typeof totalUsage.totalTokens === "number" ? { totalTokens: String(totalUsage.totalTokens) } : {}
      } : {}
    },
    ...childSteps.length > 0 ? { childSteps } : {},
    ...hasUsage2(totalUsage) ? { usage: totalUsage } : {}
  };
}

// src/host/knowledge.ts
import { promises as fs3 } from "node:fs";
import path3 from "node:path";
var ID_RE = /^[A-Za-z0-9_-]{1,80}$/;
var KB_NAME_MAX = 120;
var KB_DESC_MAX = 500;
var DOC_TITLE_MAX = 200;
var DOC_TEXT_MAX = 3e5;
var DEFAULT_DOC_TITLE = "\u672A\u547D\u540D\u6587\u6863";
var TITLE_FROM_FIRST_LINE = 60;
var CHUNK_TARGET = 450;
var CHUNK_OVERLAP = 80;
var BM25_K1 = 1.5;
var BM25_B = 0.75;
var DEFAULT_TOPK = 3;
var TOPK_MIN = 1;
var TOPK_MAX = 10;
var HIT_TEXT_MAX = 1200;
function isRecord7(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function nowIso() {
  return (/* @__PURE__ */ new Date()).toISOString();
}
function randSuffix(length) {
  let out = "";
  while (out.length < length) out += Math.random().toString(36).slice(2);
  return out.slice(0, length);
}
async function writeAtomic2(file, text) {
  await fs3.mkdir(path3.dirname(file), { recursive: true });
  const tmp = `${file}.${process.pid}.${Date.now()}.${randSuffix(6)}.tmp`;
  await fs3.writeFile(tmp, text, "utf8");
  await fs3.rename(tmp, file);
}
function requireId(value, label) {
  if (typeof value !== "string" || !ID_RE.test(value)) {
    throw new StudioError(`${label}\u4E0D\u5408\u6CD5\uFF08\u987B\u5339\u914D ^[A-Za-z0-9_-]{1,80}$\uFF09`, "INVALID_REQUEST", 400);
  }
  return value;
}
function cleanSummary(value) {
  if (!isRecord7(value) || !ID_RE.test(String(value.id ?? ""))) return null;
  if (typeof value.name !== "string") return null;
  const documentCount = typeof value.documentCount === "number" && Number.isFinite(value.documentCount) ? value.documentCount : 0;
  const chunkCount = typeof value.chunkCount === "number" && Number.isFinite(value.chunkCount) ? value.chunkCount : 0;
  return {
    id: String(value.id),
    name: value.name,
    description: typeof value.description === "string" ? value.description : "",
    createdAt: typeof value.createdAt === "string" ? value.createdAt : "",
    updatedAt: typeof value.updatedAt === "string" ? value.updatedAt : "",
    documentCount,
    chunkCount
  };
}
function sortSummaries(bases) {
  return [...bases].sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : a.updatedAt > b.updatedAt ? -1 : 0) || (a.name < b.name ? -1 : a.name > b.name ? 1 : 0) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
}
function chunkText(text) {
  const SENTENCE_ENDS = /* @__PURE__ */ new Set(["\u3002", "\uFF01", "\uFF1F", "!", "?", "\u2026", "\uFF1B", ";", "."]);
  const chunks = [];
  const len = text.length;
  let start = 0;
  while (start < len) {
    const end = Math.min(start + CHUNK_TARGET, len);
    let split = end - 1;
    if (end < len) {
      for (let i = end - 1; i > start; i--) {
        const ch = text[i];
        if (ch === "\n" || SENTENCE_ENDS.has(ch)) {
          split = i;
          break;
        }
      }
    }
    const trimmed = text.slice(start, split + 1).trim();
    if (trimmed !== "") chunks.push({ index: chunks.length, text: trimmed });
    if (end >= len) break;
    let next = split + 1 - CHUNK_OVERLAP;
    if (next <= start) next = start + 1;
    start = next;
  }
  return chunks;
}
var LATIN_WORD_RE = /[a-z0-9]{2,}/g;
var CJK_RUN_RE = /[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]+/g;
function tokenize(text) {
  const lower = text.toLowerCase();
  const tokens = [];
  for (const match of lower.matchAll(LATIN_WORD_RE)) tokens.push(match[0]);
  for (const match of lower.matchAll(CJK_RUN_RE)) {
    const run = match[0];
    if (run.length === 1) {
      tokens.push(run);
      continue;
    }
    for (let i = 0; i + 1 < run.length; i++) tokens.push(run.slice(i, i + 2));
  }
  return tokens;
}
function clampTopK(value) {
  if (typeof value !== "number" || !Number.isFinite(value)) return DEFAULT_TOPK;
  return Math.min(TOPK_MAX, Math.max(TOPK_MIN, Math.floor(value)));
}
function validateThreshold(value) {
  if (value === void 0 || value === null) return 0;
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0) {
    throw new StudioError("scoreThreshold \u5FC5\u987B\u662F >= 0 \u7684\u6570\u5B57", "INVALID_REQUEST", 400);
  }
  return value;
}
function truncateHitText(text) {
  return text.length > HIT_TEXT_MAX ? `${text.slice(0, HIT_TEXT_MAX)}\u2026` : text;
}
function bm25Search(documents, chunksByDoc, queryTokens, topK, threshold) {
  const corpus = [];
  documents.forEach((doc, docOrder) => {
    for (const chunk of chunksByDoc[docOrder] ?? []) {
      const tokens = tokenize(chunk.text);
      const tf = /* @__PURE__ */ new Map();
      for (const token of tokens) tf.set(token, (tf.get(token) ?? 0) + 1);
      corpus.push({ order: corpus.length, docOrder, docId: doc.id, title: doc.title, chunkIndex: chunk.index, text: chunk.text, tf, length: tokens.length });
    }
  });
  const total = corpus.length;
  if (total === 0 || queryTokens.length === 0) return [];
  const totalTokens = corpus.reduce((sum, entry) => sum + entry.length, 0);
  const avgdl = totalTokens > 0 ? totalTokens / total : 1;
  const df = /* @__PURE__ */ new Map();
  for (const token of queryTokens) df.set(token, 0);
  for (const entry of corpus) {
    for (const token of queryTokens) {
      if (entry.tf.has(token)) df.set(token, (df.get(token) ?? 0) + 1);
    }
  }
  const scored = [];
  for (const entry of corpus) {
    let score = 0;
    for (const token of queryTokens) {
      const tf = entry.tf.get(token);
      if (tf === void 0) continue;
      const docFreq = df.get(token) ?? 0;
      const idf = Math.log(1 + (total - docFreq + 0.5) / (docFreq + 0.5));
      const denominator = tf + BM25_K1 * (1 - BM25_B + BM25_B * (entry.length / avgdl));
      score += idf * (tf * (BM25_K1 + 1)) / denominator;
    }
    if (score <= 0 || score < threshold) continue;
    scored.push({
      order: entry.order,
      hit: { documentId: entry.docId, title: entry.title, chunkIndex: entry.chunkIndex, text: truncateHitText(entry.text), score }
    });
  }
  scored.sort((a, b) => b.hit.score - a.hit.score || a.order - b.order);
  return scored.slice(0, topK).map((entry) => entry.hit);
}
function cjkFallbackSearch(documents, chunksByDoc, query, topK, threshold) {
  const queryChars = Array.from(query.trim());
  if (queryChars.length !== 1 || !/[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/.test(queryChars[0])) return [];
  const chars = queryChars;
  const scored = [];
  let order = 0;
  documents.forEach((doc, docOrder) => {
    for (const chunk of chunksByDoc[docOrder] ?? []) {
      let score = 0;
      for (const ch of chars) {
        score += chunk.text.split(ch).length - 1;
      }
      if (score > 0 && score >= threshold) {
        scored.push({
          order,
          hit: { documentId: doc.id, title: doc.title, chunkIndex: chunk.index, text: truncateHitText(chunk.text), score }
        });
      }
      order += 1;
    }
  });
  scored.sort((a, b) => b.hit.score - a.hit.score || a.order - b.order);
  return scored.slice(0, topK).map((entry) => entry.hit);
}
function createKnowledgeStore(dataDir) {
  const knowledgeDir = path3.join(dataDir, "knowledge");
  const indexPath2 = path3.join(knowledgeDir, "index.json");
  const kbPath = (id) => path3.join(knowledgeDir, `${id}.json`);
  async function quarantine(file) {
    try {
      const stamp = nowIso().replace(/[:.]/g, "-");
      const ext = path3.extname(file);
      const base = file.slice(0, file.length - ext.length);
      await fs3.rename(file, `${base}.invalid-${stamp}${ext}`);
    } catch {
    }
  }
  async function readIndex() {
    let text;
    try {
      text = (await fs3.readFile(indexPath2, "utf8")).replace(/^\uFEFF/, "");
    } catch {
      return [];
    }
    try {
      const parsed = JSON.parse(text);
      if (!isRecord7(parsed) || parsed.version !== 1 || !Array.isArray(parsed.bases)) throw new Error("bad index shape");
      return parsed.bases.map(cleanSummary).filter((entry) => entry !== null);
    } catch {
      await quarantine(indexPath2);
      return [];
    }
  }
  async function writeIndex(bases) {
    const index = { version: 1, bases };
    await writeAtomic2(indexPath2, JSON.stringify(index, null, 2));
  }
  function isStoredDocument(value) {
    if (!isRecord7(value)) return false;
    if (typeof value.id !== "string" || value.id === "") return false;
    if (typeof value.title !== "string" || typeof value.text !== "string") return false;
    if (typeof value.chars !== "number" || !Number.isFinite(value.chars)) return false;
    if (!Array.isArray(value.chunks)) return false;
    return value.chunks.every((chunk) => isRecord7(chunk) && typeof chunk.index === "number" && typeof chunk.text === "string");
  }
  async function loadBase(id) {
    let text;
    try {
      text = (await fs3.readFile(kbPath(id), "utf8")).replace(/^\uFEFF/, "");
    } catch (error) {
      if (error?.code === "ENOENT") {
        throw new StudioError(`\u77E5\u8BC6\u5E93\u4E0D\u5B58\u5728\uFF1A${id}`, "KB_NOT_FOUND", 404);
      }
      throw error;
    }
    let parsed;
    try {
      const candidate = JSON.parse(text);
      if (!isRecord7(candidate) || candidate.version !== 1 || typeof candidate.id !== "string" || typeof candidate.name !== "string" || !Array.isArray(candidate.documents) || !candidate.documents.every(isStoredDocument)) {
        throw new Error("bad knowledge base shape");
      }
      parsed = candidate;
    } catch (error) {
      await quarantine(kbPath(id));
      await dropFromIndex(id);
      const reason = error instanceof Error ? error.message : String(error);
      throw new StudioError(`\u77E5\u8BC6\u5E93\u6587\u4EF6\u635F\u574F\uFF0C\u5DF2\u9694\u79BB\uFF1A${reason}`, "KB_CORRUPT", 404);
    }
    return parsed;
  }
  async function dropFromIndex(id) {
    try {
      const bases = await readIndex();
      const remaining = bases.filter((entry) => entry.id !== id);
      if (remaining.length !== bases.length) await writeIndex(remaining);
    } catch {
    }
  }
  function summarize(base) {
    return {
      id: base.id,
      name: base.name,
      description: base.description,
      createdAt: base.createdAt,
      updatedAt: base.updatedAt,
      documentCount: base.documents.length,
      chunkCount: base.documents.reduce((sum, doc) => sum + doc.chunks.length, 0)
    };
  }
  function toDetail(base) {
    return {
      ...summarize(base),
      documents: base.documents.map((doc) => ({
        id: doc.id,
        title: doc.title,
        chars: doc.chars,
        chunks: doc.chunks.length,
        createdAt: doc.createdAt
      }))
    };
  }
  async function persistBase(base) {
    await writeAtomic2(kbPath(base.id), JSON.stringify(base, null, 2));
    const bases = await readIndex();
    const summary = summarize(base);
    const existing = bases.findIndex((entry) => entry.id === base.id);
    if (existing === -1) bases.push(summary);
    else bases[existing] = summary;
    await writeIndex(bases);
  }
  async function uniqueId(prefix, taken) {
    for (; ; ) {
      const id = `${prefix}-${Date.now().toString(36)}-${randSuffix(4)}`;
      if (taken.has(id)) continue;
      try {
        await fs3.access(kbPath(id));
        taken.add(id);
        continue;
      } catch {
        return id;
      }
    }
  }
  return {
    async listBases() {
      return sortSummaries(await readIndex());
    },
    async createBase({ name: name2, description }) {
      if (typeof name2 !== "string" || name2.trim() === "") {
        throw new StudioError("\u77E5\u8BC6\u5E93\u540D\u79F0\u4E0D\u80FD\u4E3A\u7A7A", "INVALID_REQUEST", 400);
      }
      const cleanDescription = description === void 0 || description === null ? "" : typeof description === "string" ? description.trim() : (() => {
        throw new StudioError("description \u5FC5\u987B\u662F\u5B57\u7B26\u4E32", "INVALID_REQUEST", 400);
      })();
      const bases = await readIndex();
      const taken = new Set(bases.map((entry) => entry.id));
      const id = await uniqueId("kb", taken);
      const createdAt = nowIso();
      const base = {
        version: 1,
        id,
        name: name2.trim().slice(0, KB_NAME_MAX),
        description: cleanDescription.slice(0, KB_DESC_MAX),
        createdAt,
        updatedAt: createdAt,
        documents: []
      };
      await writeAtomic2(kbPath(id), JSON.stringify(base, null, 2));
      const next = [...bases, summarize(base)];
      await writeIndex(next);
      return { base: summarize(base), bases: sortSummaries(next) };
    },
    async getBase(id) {
      requireId(id, "\u77E5\u8BC6\u5E93 id");
      return toDetail(await loadBase(id));
    },
    async deleteBase(id) {
      requireId(id, "\u77E5\u8BC6\u5E93 id");
      const bases = await readIndex();
      const known = bases.some((entry) => entry.id === id);
      let fileExists = true;
      try {
        await fs3.access(kbPath(id));
      } catch {
        fileExists = false;
      }
      if (!known && !fileExists) throw new StudioError(`\u77E5\u8BC6\u5E93\u4E0D\u5B58\u5728\uFF1A${id}`, "KB_NOT_FOUND", 404);
      try {
        await fs3.unlink(kbPath(id));
      } catch (error) {
        if (error?.code !== "ENOENT") throw error;
      }
      const remaining = bases.filter((entry) => entry.id !== id);
      await writeIndex(remaining);
      return { bases: sortSummaries(remaining) };
    },
    async addDocument({ kbId, title, text }) {
      requireId(kbId, "\u77E5\u8BC6\u5E93 id");
      if (typeof text !== "string") throw new StudioError("\u7F3A\u5C11 args.text", "INVALID_REQUEST", 400);
      if (text.length > DOC_TEXT_MAX) {
        throw new StudioError(`\u6587\u6863\u6B63\u6587\u8D85\u51FA\u4E0A\u9650\uFF08\u6700\u591A ${DOC_TEXT_MAX} \u5B57\u7B26\uFF0C\u5F53\u524D ${text.length}\uFF09`, "KNOWLEDGE_TEXT_TOO_LARGE", 400);
      }
      const body = text.trim();
      if (body === "") throw new StudioError("\u6587\u6863\u6B63\u6587\u4E0D\u80FD\u4E3A\u7A7A", "INVALID_REQUEST", 400);
      const base = await loadBase(kbId);
      let cleanTitle;
      if (typeof title === "string" && title.trim() !== "") {
        cleanTitle = title.trim().slice(0, DOC_TITLE_MAX);
      } else {
        if (title !== void 0 && title !== null && typeof title !== "string") {
          throw new StudioError("title \u5FC5\u987B\u662F\u5B57\u7B26\u4E32", "INVALID_REQUEST", 400);
        }
        const firstLine = (body.split("\n")[0] ?? "").trim();
        cleanTitle = (firstLine === "" ? DEFAULT_DOC_TITLE : firstLine.slice(0, TITLE_FROM_FIRST_LINE)).slice(0, DOC_TITLE_MAX);
      }
      const taken = new Set(base.documents.map((doc) => doc.id));
      const docId = await uniqueId("doc", taken);
      const document = {
        id: docId,
        title: cleanTitle,
        text: body,
        chars: body.length,
        chunks: chunkText(body),
        createdAt: nowIso()
      };
      base.documents.push(document);
      base.updatedAt = nowIso();
      await persistBase(base);
      return { base: toDetail(base) };
    },
    async deleteDocument({ kbId, docId }) {
      requireId(kbId, "\u77E5\u8BC6\u5E93 id");
      requireId(docId, "\u6587\u6863 id");
      const base = await loadBase(kbId);
      const index = base.documents.findIndex((doc) => doc.id === docId);
      if (index === -1) throw new StudioError(`\u6587\u6863\u4E0D\u5B58\u5728\uFF1A${docId}`, "KNOWLEDGE_DOC_NOT_FOUND", 404);
      base.documents.splice(index, 1);
      base.updatedAt = nowIso();
      await persistBase(base);
      return { base: toDetail(base) };
    },
    async query({ kbId, query, topK, scoreThreshold }) {
      requireId(kbId, "\u77E5\u8BC6\u5E93 id");
      if (typeof query !== "string") throw new StudioError("\u7F3A\u5C11 args.query", "INVALID_REQUEST", 400);
      const cleanQuery = query.trim();
      if (cleanQuery === "") throw new StudioError("\u67E5\u8BE2\u4E0D\u80FD\u4E3A\u7A7A", "INVALID_REQUEST", 400);
      const effectiveTopK = clampTopK(topK);
      const threshold = validateThreshold(scoreThreshold);
      const startedAt = Date.now();
      const base = await loadBase(kbId);
      const queryTokens = [...new Set(tokenize(cleanQuery))];
      let hits = bm25Search(
        base.documents.map((doc) => ({ id: doc.id, title: doc.title })),
        base.documents.map((doc) => doc.chunks),
        queryTokens,
        effectiveTopK,
        threshold
      );
      if (hits.length === 0) {
        hits = cjkFallbackSearch(
          base.documents.map((doc) => ({ id: doc.id, title: doc.title })),
          base.documents.map((doc) => doc.chunks),
          cleanQuery,
          effectiveTopK,
          threshold
        );
      }
      return {
        kbId: base.id,
        kbName: base.name,
        query: cleanQuery,
        topK: effectiveTopK,
        totalChunks: base.documents.reduce((sum, doc) => sum + doc.chunks.length, 0),
        hits,
        tookMs: Date.now() - startedAt
      };
    }
  };
}

// src/host/jinja2.ts
import nunjucks from "nunjucks";
var environment = new nunjucks.Environment(null, {
  autoescape: false,
  throwOnUndefined: true
});
environment.addFilter("tojson", (value) => JSON.stringify(value));
environment.addFilter("fromjson", (value) => {
  try {
    return JSON.parse(String(value));
  } catch {
    return value;
  }
});
environment.addFilter("items", (value) => value !== null && typeof value === "object" && !Array.isArray(value) ? Object.entries(value) : []);
function isJsonContainer(text) {
  const trimmed = text.trim();
  return trimmed.startsWith("[") && trimmed.endsWith("]") || trimmed.startsWith("{") && trimmed.endsWith("}");
}
function buildJinja2Values(mappings, context) {
  const values = {};
  for (const mapping of mappings ?? []) {
    const raw = resolveTemplate(mapping.value ?? "", context);
    if (isJsonContainer(raw)) {
      try {
        values[mapping.name] = JSON.parse(raw);
        continue;
      } catch {
      }
    }
    values[mapping.name] = raw;
  }
  return values;
}
function renderJinja2Template(template, values) {
  if (typeof template !== "string" || template === "") return "";
  try {
    return environment.renderString(template, values);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    throw new StudioError(`Jinja2 \u6A21\u677F\u6E32\u67D3\u5931\u8D25\uFF1A${message}`, "LLM_JINJA2_RENDER_ERROR", 400);
  }
}

// src/host/structured-output.ts
var JSON_TYPE_NAMES = /* @__PURE__ */ new Set(["object", "array", "string", "number", "integer", "boolean", "null"]);
var MAX_SCHEMA_DEPTH = 48;
function isRecord8(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function isSchemaType(value) {
  return typeof value === "string" && JSON_TYPE_NAMES.has(value);
}
function childPath(path7, key) {
  return /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(key) ? `${path7}.${key}` : `${path7}[${JSON.stringify(key)}]`;
}
function indexPath(path7, index) {
  return `${path7}[${index}]`;
}
function jsonEqual(a, b) {
  if (Object.is(a, b)) return true;
  if (Array.isArray(a) && Array.isArray(b)) {
    return a.length === b.length && a.every((item, index) => jsonEqual(item, b[index]));
  }
  if (isRecord8(a) && isRecord8(b)) {
    const aKeys = Object.keys(a);
    const bKeys = Object.keys(b);
    return aKeys.length === bKeys.length && aKeys.every((key) => Object.prototype.hasOwnProperty.call(b, key) && jsonEqual(a[key], b[key]));
  }
  return false;
}
function validateSchemaDefinition(schema, path7, depth) {
  if (depth > MAX_SCHEMA_DEPTH) return [`${path7}: Schema \u5D4C\u5957\u8FC7\u6DF1`];
  if (typeof schema === "boolean") return [];
  if (!isRecord8(schema)) return [`${path7}: Schema \u5FC5\u987B\u662F\u5BF9\u8C61\u6216\u5E03\u5C14\u503C`];
  const errors = [];
  if (schema.type !== void 0) {
    if (typeof schema.type === "string") {
      if (!isSchemaType(schema.type)) errors.push(`${path7}.type: \u4E0D\u652F\u6301\u7684\u7C7B\u578B ${JSON.stringify(schema.type)}`);
    } else if (Array.isArray(schema.type)) {
      if (schema.type.length === 0 || !schema.type.every(isSchemaType)) {
        errors.push(`${path7}.type: \u5FC5\u987B\u662F JSON \u7C7B\u578B\u540D\u6216\u7C7B\u578B\u540D\u6570\u7EC4`);
      }
    } else {
      errors.push(`${path7}.type: \u5FC5\u987B\u662F\u5B57\u7B26\u4E32\u6216\u5B57\u7B26\u4E32\u6570\u7EC4`);
    }
  }
  if (schema.properties !== void 0) {
    if (!isRecord8(schema.properties)) {
      errors.push(`${path7}.properties: \u5FC5\u987B\u662F\u5BF9\u8C61`);
    } else {
      for (const [key, subSchema] of Object.entries(schema.properties)) {
        errors.push(...validateSchemaDefinition(subSchema, childPath(`${path7}.properties`, key), depth + 1));
      }
    }
  }
  if (schema.required !== void 0) {
    if (!Array.isArray(schema.required) || !schema.required.every((item) => typeof item === "string")) {
      errors.push(`${path7}.required: \u5FC5\u987B\u662F\u5B57\u7B26\u4E32\u6570\u7EC4`);
    }
  }
  if (schema.items !== void 0) {
    if (Array.isArray(schema.items)) {
      for (const [index, subSchema] of schema.items.entries()) {
        errors.push(...validateSchemaDefinition(subSchema, indexPath(`${path7}.items`, index), depth + 1));
      }
    } else {
      errors.push(...validateSchemaDefinition(schema.items, `${path7}.items`, depth + 1));
    }
  }
  if (schema.additionalProperties !== void 0) {
    errors.push(...validateSchemaDefinition(schema.additionalProperties, `${path7}.additionalProperties`, depth + 1));
  }
  for (const keyword of ["allOf", "anyOf", "oneOf"]) {
    const value = schema[keyword];
    if (value === void 0) continue;
    if (!Array.isArray(value) || value.length === 0) {
      errors.push(`${path7}.${keyword}: \u5FC5\u987B\u662F\u975E\u7A7A Schema \u6570\u7EC4`);
    } else {
      for (const [index, subSchema] of value.entries()) {
        errors.push(...validateSchemaDefinition(subSchema, indexPath(`${path7}.${keyword}`, index), depth + 1));
      }
    }
  }
  if (schema.not !== void 0) {
    errors.push(...validateSchemaDefinition(schema.not, `${path7}.not`, depth + 1));
  }
  if (schema.enum !== void 0 && !Array.isArray(schema.enum)) errors.push(`${path7}.enum: \u5FC5\u987B\u662F\u6570\u7EC4`);
  if (schema.pattern !== void 0) {
    if (typeof schema.pattern !== "string") {
      errors.push(`${path7}.pattern: \u5FC5\u987B\u662F\u5B57\u7B26\u4E32`);
    } else {
      try {
        new RegExp(schema.pattern);
      } catch {
        errors.push(`${path7}.pattern: \u4E0D\u662F\u5408\u6CD5\u7684\u6B63\u5219\u8868\u8FBE\u5F0F`);
      }
    }
  }
  if (schema.required !== void 0 && isRecord8(schema.properties)) {
  }
  return errors;
}
function parseStructuredOutputSchema(raw) {
  if (typeof raw !== "string" || raw.trim() === "") {
    throw new StudioError("\u7ED3\u6784\u5316\u8F93\u51FA\u5DF2\u542F\u7528\uFF0C\u4F46\u672A\u914D\u7F6E JSON Schema", "LLM_STRUCTURED_OUTPUT_SCHEMA_INVALID", 400);
  }
  if (raw.length > 2e5) {
    throw new StudioError("\u7ED3\u6784\u5316\u8F93\u51FA Schema \u8D85\u8FC7 200,000 \u5B57\u7B26\u4E0A\u9650", "LLM_STRUCTURED_OUTPUT_SCHEMA_INVALID", 400);
  }
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    throw new StudioError(`\u7ED3\u6784\u5316\u8F93\u51FA Schema \u4E0D\u662F\u5408\u6CD5 JSON\uFF1A${message}`, "LLM_STRUCTURED_OUTPUT_SCHEMA_INVALID", 400);
  }
  if (!isRecord8(parsed)) {
    throw new StudioError("\u7ED3\u6784\u5316\u8F93\u51FA Schema \u5FC5\u987B\u662F\u4E00\u4E2A JSON \u5BF9\u8C61", "LLM_STRUCTURED_OUTPUT_SCHEMA_INVALID", 400);
  }
  const errors = validateSchemaDefinition(parsed, "$", 0);
  if (errors.length > 0) {
    const detail = errors.slice(0, 3).join("\uFF1B") + (errors.length > 3 ? `\uFF1B\u53E6\u6709 ${errors.length - 3} \u5904` : "");
    throw new StudioError(`\u7ED3\u6784\u5316\u8F93\u51FA Schema \u5B9A\u4E49\u65E0\u6548\uFF1A${detail}`, "LLM_STRUCTURED_OUTPUT_SCHEMA_INVALID", 400);
  }
  return parsed;
}
function structuredOutputInstruction(schema) {
  return [
    "You must respond with a single JSON value that strictly conforms to the JSON Schema below.",
    "Return only the JSON value: no markdown code fences, no explanations, no extra text.",
    "JSON Schema:",
    JSON.stringify(schema, null, 2)
  ].join("\n");
}
function actualTypeOf(value) {
  if (value === null) return "null";
  if (Array.isArray(value)) return "array";
  if (typeof value === "number") return Number.isInteger(value) ? "integer" : "number";
  if (typeof value === "object") return "object";
  return typeof value;
}
function matchesType(value, type) {
  switch (type) {
    case "null":
      return value === null;
    case "boolean":
      return typeof value === "boolean";
    case "number":
      return typeof value === "number";
    case "integer":
      return typeof value === "number" && Number.isInteger(value);
    case "string":
      return typeof value === "string";
    case "array":
      return Array.isArray(value);
    case "object":
      return isRecord8(value);
    default:
      return false;
  }
}
function addError(errors, message) {
  if (errors.length < 100) errors.push(message);
}
function validateValue(value, schema, path7, depth, errors) {
  if (depth > MAX_SCHEMA_DEPTH) {
    addError(errors, `${path7}: \u5D4C\u5957\u5C42\u7EA7\u8FC7\u6DF1`);
    return;
  }
  if (typeof schema === "boolean") {
    if (!schema) addError(errors, `${path7}: \u4E0D\u5141\u8BB8\u4EFB\u4F55\u503C`);
    return;
  }
  if (!isRecord8(schema)) return;
  const declaredTypes = typeof schema.type === "string" ? [schema.type] : Array.isArray(schema.type) ? schema.type.filter(isSchemaType) : [];
  if (declaredTypes.length > 0 && !declaredTypes.some((type) => matchesType(value, type))) {
    addError(errors, `${path7}: \u5E94\u4E3A ${declaredTypes.join(" | ")}\uFF0C\u5B9E\u9645\u4E3A ${actualTypeOf(value)}`);
    return;
  }
  if (Array.isArray(schema.enum) && !schema.enum.some((item) => jsonEqual(item, value))) {
    const options = schema.enum.slice(0, 10).map((item) => JSON.stringify(item)).join("\u3001");
    addError(errors, `${path7}: \u503C\u5FC5\u987B\u662F ${options}${schema.enum.length > 10 ? " \u7B49" : ""} \u4E4B\u4E00`);
  }
  if (Object.prototype.hasOwnProperty.call(schema, "const") && !jsonEqual(schema.const, value)) {
    addError(errors, `${path7}: \u503C\u5FC5\u987B\u7B49\u4E8E ${JSON.stringify(schema.const)}`);
  }
  if (Array.isArray(schema.allOf)) {
    for (const subSchema of schema.allOf) validateValue(value, subSchema, path7, depth + 1, errors);
  }
  if (Array.isArray(schema.anyOf)) {
    const valid = schema.anyOf.some((subSchema) => {
      const subErrors = [];
      validateValue(value, subSchema, path7, depth + 1, subErrors);
      return subErrors.length === 0;
    });
    if (!valid) addError(errors, `${path7}: \u5FC5\u987B\u6EE1\u8DB3 anyOf \u4E2D\u81F3\u5C11\u4E00\u4E2A Schema`);
  }
  if (Array.isArray(schema.oneOf)) {
    let count = 0;
    for (const subSchema of schema.oneOf) {
      const subErrors = [];
      validateValue(value, subSchema, path7, depth + 1, subErrors);
      if (subErrors.length === 0) count += 1;
    }
    if (count !== 1) addError(errors, `${path7}: \u5FC5\u987B\u6070\u597D\u6EE1\u8DB3 oneOf \u4E2D\u7684\u4E00\u4E2A Schema\uFF08\u5F53\u524D ${count} \u4E2A\uFF09`);
  }
  if (schema.not !== void 0) {
    const subErrors = [];
    validateValue(value, schema.not, path7, depth + 1, subErrors);
    if (subErrors.length === 0) addError(errors, `${path7}: \u4E0D\u5141\u8BB8\u5339\u914D not Schema`);
  }
  if (isRecord8(value)) {
    if (Array.isArray(schema.required)) {
      for (const key of schema.required) {
        if (typeof key === "string" && !Object.prototype.hasOwnProperty.call(value, key)) {
          addError(errors, `${childPath(path7, key)}: \u7F3A\u5C11\u5FC5\u586B\u5B57\u6BB5`);
        }
      }
    }
    const properties = isRecord8(schema.properties) ? schema.properties : void 0;
    if (properties) {
      for (const [key, subSchema] of Object.entries(properties)) {
        if (Object.prototype.hasOwnProperty.call(value, key)) {
          validateValue(value[key], subSchema, childPath(path7, key), depth + 1, errors);
        }
      }
    }
    if (schema.additionalProperties === false) {
      for (const key of Object.keys(value)) {
        if (!properties || !Object.prototype.hasOwnProperty.call(properties, key)) {
          addError(errors, `${childPath(path7, key)}: \u4E0D\u5141\u8BB8\u7684\u9644\u52A0\u5B57\u6BB5`);
        }
      }
    } else if (isRecord8(schema.additionalProperties)) {
      for (const key of Object.keys(value)) {
        if (!properties || !Object.prototype.hasOwnProperty.call(properties, key)) {
          validateValue(value[key], schema.additionalProperties, childPath(path7, key), depth + 1, errors);
        }
      }
    }
    const size = Object.keys(value).length;
    if (typeof schema.minProperties === "number" && size < schema.minProperties) {
      addError(errors, `${path7}: \u5B57\u6BB5\u6570\u4E0D\u80FD\u5C11\u4E8E ${schema.minProperties}`);
    }
    if (typeof schema.maxProperties === "number" && size > schema.maxProperties) {
      addError(errors, `${path7}: \u5B57\u6BB5\u6570\u4E0D\u80FD\u591A\u4E8E ${schema.maxProperties}`);
    }
  } else if (Array.isArray(value)) {
    const items = schema.items;
    if (Array.isArray(items)) {
      const tupleLength = Math.min(value.length, items.length);
      for (let index = 0; index < tupleLength; index++) {
        validateValue(value[index], items[index], indexPath(path7, index), depth + 1, errors);
      }
      if (schema.additionalItems === false && value.length > items.length) {
        addError(errors, `${path7}: \u5143\u7EC4\u540E\u4E0D\u5141\u8BB8\u989D\u5916\u5143\u7D20`);
      }
    } else if (items !== void 0) {
      for (const [index, item] of value.entries()) {
        validateValue(item, items, indexPath(path7, index), depth + 1, errors);
      }
    }
    if (typeof schema.minItems === "number" && value.length < schema.minItems) {
      addError(errors, `${path7}: \u5143\u7D20\u6570\u4E0D\u80FD\u5C11\u4E8E ${schema.minItems}`);
    }
    if (typeof schema.maxItems === "number" && value.length > schema.maxItems) {
      addError(errors, `${path7}: \u5143\u7D20\u6570\u4E0D\u80FD\u591A\u4E8E ${schema.maxItems}`);
    }
    if (schema.uniqueItems === true) {
      const seen = /* @__PURE__ */ new Set();
      for (const item of value) {
        const key = JSON.stringify(item);
        if (seen.has(key)) {
          addError(errors, `${path7}: \u6570\u7EC4\u5143\u7D20\u5FC5\u987B\u552F\u4E00`);
          break;
        }
        seen.add(key);
      }
    }
  } else if (typeof value === "string") {
    if (typeof schema.minLength === "number" && value.length < schema.minLength) {
      addError(errors, `${path7}: \u5B57\u7B26\u4E32\u957F\u5EA6\u4E0D\u80FD\u5C11\u4E8E ${schema.minLength}`);
    }
    if (typeof schema.maxLength === "number" && value.length > schema.maxLength) {
      addError(errors, `${path7}: \u5B57\u7B26\u4E32\u957F\u5EA6\u4E0D\u80FD\u591A\u4E8E ${schema.maxLength}`);
    }
    if (typeof schema.pattern === "string") {
      try {
        if (!new RegExp(schema.pattern).test(value)) addError(errors, `${path7}: \u5B57\u7B26\u4E32\u4E0D\u5339\u914D\u6A21\u5F0F ${JSON.stringify(schema.pattern)}`);
      } catch {
      }
    }
  } else if (typeof value === "number") {
    if (typeof schema.minimum === "number" && value < schema.minimum) addError(errors, `${path7}: \u5FC5\u987B >= ${schema.minimum}`);
    if (typeof schema.maximum === "number" && value > schema.maximum) addError(errors, `${path7}: \u5FC5\u987B <= ${schema.maximum}`);
    if (typeof schema.exclusiveMinimum === "number" && value <= schema.exclusiveMinimum) {
      addError(errors, `${path7}: \u5FC5\u987B > ${schema.exclusiveMinimum}`);
    }
    if (typeof schema.exclusiveMaximum === "number" && value >= schema.exclusiveMaximum) {
      addError(errors, `${path7}: \u5FC5\u987B < ${schema.exclusiveMaximum}`);
    }
    if (typeof schema.multipleOf === "number" && schema.multipleOf > 0) {
      const quotient = value / schema.multipleOf;
      if (Math.abs(quotient - Math.round(quotient)) > 1e-9) addError(errors, `${path7}: \u5FC5\u987B\u662F ${schema.multipleOf} \u7684\u500D\u6570`);
    }
  }
}
function balancedJsonSlice(text, start) {
  const opening = text[start];
  const closing = opening === "{" ? "}" : opening === "[" ? "]" : void 0;
  if (!closing) return void 0;
  const stack = [closing];
  let inString = false;
  let escaped = false;
  for (let index = start + 1; index < text.length; index++) {
    const char = text[index];
    if (inString) {
      if (escaped) escaped = false;
      else if (char === "\\") escaped = true;
      else if (char === '"') inString = false;
      continue;
    }
    if (char === '"') {
      inString = true;
      continue;
    }
    if (char === "{") stack.push("}");
    else if (char === "[") stack.push("]");
    else if (char === "}" || char === "]") {
      if (stack.pop() !== char) return void 0;
      if (stack.length === 0) return text.slice(start, index + 1);
    }
  }
  return void 0;
}
function parseCandidates(rawText) {
  const candidates = [];
  const seen = /* @__PURE__ */ new Set();
  const add = (value) => {
    const trimmed = value.trim();
    if (trimmed !== "" && !seen.has(trimmed)) {
      seen.add(trimmed);
      candidates.push(trimmed);
    }
  };
  add(rawText);
  for (const match of rawText.matchAll(/```(?:json)?[ \t]*\r?\n?([\s\S]*?)```/gi)) {
    add(match[1] ?? "");
  }
  let firstParseError;
  for (const candidate of [...candidates]) {
    try {
      JSON.parse(candidate);
    } catch (error) {
      if (firstParseError === void 0) firstParseError = error instanceof Error ? error.message : String(error);
    }
  }
  if (candidates.every((candidate) => {
    try {
      JSON.parse(candidate);
      return false;
    } catch {
      return true;
    }
  })) {
    for (let start = 0; start < rawText.length; start++) {
      const char = rawText[start];
      if (char !== "{" && char !== "[") continue;
      const slice = balancedJsonSlice(rawText, start);
      if (slice === void 0) continue;
      try {
        JSON.parse(slice);
        add(slice);
        break;
      } catch {
      }
    }
  }
  return { candidates, ...firstParseError !== void 0 ? { firstParseError } : {} };
}
function structuredFields(value, canonical) {
  const fields = { structured_output: canonical };
  if (isRecord8(value)) {
    for (const [key, item] of Object.entries(value)) {
      if (key === "") continue;
      fields[`structured_output.${key}`] = typeof item === "string" ? item : JSON.stringify(item) ?? "null";
    }
  }
  return fields;
}
function parseStructuredOutput(rawText, schema) {
  const { candidates, firstParseError } = parseCandidates(rawText);
  let mismatchErrors;
  for (const candidate of candidates) {
    let value;
    try {
      value = JSON.parse(candidate);
    } catch {
      continue;
    }
    const errors = [];
    validateValue(value, schema, "$", 0, errors);
    if (errors.length === 0) {
      const canonical = JSON.stringify(value);
      return { value, canonical, fields: structuredFields(value, canonical) };
    }
    if (mismatchErrors === void 0) mismatchErrors = errors;
  }
  if (mismatchErrors !== void 0) {
    const detail = mismatchErrors.slice(0, 5).join("\uFF1B") + (mismatchErrors.length > 5 ? `\uFF1B\u53E6\u6709 ${mismatchErrors.length - 5} \u5904` : "");
    throw new StudioError(`\u7ED3\u6784\u5316\u8F93\u51FA\u4E0D\u7B26\u5408 JSON Schema\uFF1A${detail}`, "LLM_STRUCTURED_OUTPUT_MISMATCH", 502);
  }
  throw new StudioError(
    `\u7ED3\u6784\u5316\u8F93\u51FA\u4E0D\u662F\u5408\u6CD5 JSON\uFF1A${firstParseError ?? "\u65E0\u6CD5\u89E3\u6790\u6A21\u578B\u8F93\u51FA"}`,
    "LLM_STRUCTURED_OUTPUT_INVALID",
    502
  );
}

// src/host/nodes.ts
function templateContext(exec) {
  return { input: exec.input, variables: exec.variables, outputs: exec.outputs };
}
var CONTEXT_PLACEHOLDER = /\{\{\s*#\s*context\s*#\s*\}\}/;
var NODE_REFERENCE = /^\{\{\s*#\s*(?:nodes\.)?([A-Za-z0-9_-]+)\.[^{}]+#\s*\}\}$/;
var VISION_MEDIA_TYPES = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif"
};
function resolveTemplateWithContext(text, context, contextText) {
  if (!CONTEXT_PLACEHOLDER.test(text)) return resolveTemplate(text, context);
  return text.split(CONTEXT_PLACEHOLDER).map((part) => resolveTemplate(part, context)).join(contextText);
}
function resolveContextSources(reference, outputs) {
  const match = reference.trim().match(NODE_REFERENCE);
  if (!match) return "";
  return outputs[match[1]]?.sources ?? "";
}
async function resolveVisionImages(exec, imagePaths) {
  const paths = (imagePaths ?? []).map((path7) => path7.trim()).filter((path7) => path7 !== "");
  if (paths.length === 0) return [];
  const rawAttachments = exec.ctx.get("attachments");
  if (!rawAttachments || typeof rawAttachments !== "object" || Array.isArray(rawAttachments)) {
    throw new StudioError("DSH \u9644\u4EF6\u670D\u52A1\u4E0D\u53EF\u7528\uFF08ctx.attachments\uFF09\uFF0C\u65E0\u6CD5\u53D1\u9001\u56FE\u7247", "LLM_VISION_UNAVAILABLE", 503);
  }
  const attachments = rawAttachments;
  if (typeof attachments.saveImage !== "function") {
    throw new StudioError("DSH \u9644\u4EF6\u670D\u52A1\u4E0D\u652F\u6301\u56FE\u7247\u4FDD\u5B58\uFF08saveImage\uFF09\uFF0C\u65E0\u6CD5\u53D1\u9001\u56FE\u7247", "LLM_VISION_UNAVAILABLE", 503);
  }
  const images = [];
  for (const path7 of paths) {
    const extension = extname2(path7).toLowerCase();
    const mediaType = VISION_MEDIA_TYPES[extension];
    if (!mediaType) {
      throw new StudioError(`\u4E0D\u652F\u6301\u7684\u56FE\u7247\u683C\u5F0F\uFF1A${extension || path7}\uFF08\u652F\u6301 png/jpeg/webp/gif\uFF09`, "LLM_VISION_UNSUPPORTED_TYPE", 400);
    }
    let bytes;
    try {
      bytes = await readFile2(path7);
    } catch {
      throw new StudioError(`\u65E0\u6CD5\u8BFB\u53D6\u56FE\u7247\u6587\u4EF6\uFF1A${path7}`, "LLM_VISION_FILE_NOT_FOUND", 400);
    }
    try {
      const ref = await attachments.saveImage({ data: new Uint8Array(bytes), mediaType, name: basename2(path7) });
      if (!ref || typeof ref !== "object" || Array.isArray(ref)) throw new Error("\u9644\u4EF6\u670D\u52A1\u672A\u8FD4\u56DE\u56FE\u7247\u5F15\u7528");
      images.push(ref);
    } catch (error) {
      throw new StudioError(
        `\u56FE\u7247\u9644\u4EF6\u4FDD\u5B58\u5931\u8D25\uFF1A${error instanceof Error ? error.message : String(error)}`,
        "LLM_VISION_ATTACHMENT_FAILED",
        400
      );
    }
  }
  return images;
}
function resolveNodeModelSettings(exec, label) {
  const data = exec.node.data;
  let provider = data.provider;
  let model = data.model;
  let temperature = typeof data.temperature === "number" ? data.temperature : void 0;
  let maxTokens = typeof data.maxTokens === "number" ? data.maxTokens : void 0;
  let reasoningEffort = data.reasoningEffort;
  if (data.modelSelector && data.modelSelector[0] === "env") {
    const variableName = data.modelSelector[1];
    const variable = (exec.environmentVariables ?? []).find((item) => item.name === variableName);
    if (!variable) {
      throw new StudioError(`${label}\u5F15\u7528\u7684\u73AF\u5883\u53D8\u91CF\u6A21\u578B\u4E0D\u5B58\u5728\uFF1A${variableName}`, "LLM_ENV_MODEL_NOT_FOUND", 400);
    }
    if (variable.value.mode !== "chat") {
      throw new StudioError(`\u73AF\u5883\u53D8\u91CF\u6A21\u578B\u300C${variableName}\u300D\u4E0D\u662F chat \u6A21\u5F0F`, "LLM_ENV_MODEL_MODE_INVALID", 400);
    }
    provider = variable.value.provider;
    model = variable.value.model;
    if (variable.value.completionParams) {
      temperature = variable.value.completionParams.temperature;
      maxTokens = variable.value.completionParams.maxTokens;
      reasoningEffort = variable.value.completionParams.reasoningEffort;
    }
  }
  return { provider, model, temperature, maxTokens, reasoningEffort };
}
var CLASSIFIER_SYSTEM_PROMPT = [
  "You are a text classification engine.",
  "Analyze the input text and assign exactly one category from the categories provided.",
  "Return only a JSON object, without markdown fences or extra text, with exactly these fields:",
  '"keywords" (an array of the key words related to the classification),',
  '"category_id" (the id of the selected category), and',
  '"category_name" (the name of the selected category).',
  "Choose exactly one category and never invent a category.",
  "If classification instructions are provided, follow them."
].join(" ");
function isPlainRecord2(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function parseModelJson(raw) {
  const cleaned = String(raw ?? "").replace(/<think[^>]*>[\s\S]*?<\/think>/gi, "").trim();
  if (cleaned === "") return void 0;
  const candidates = [cleaned];
  const fenced = cleaned.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenced?.[1]) candidates.push(fenced[1].trim());
  const objectStart = cleaned.indexOf("{");
  const objectEnd = cleaned.lastIndexOf("}");
  if (objectStart >= 0 && objectEnd > objectStart) candidates.push(cleaned.slice(objectStart, objectEnd + 1));
  const arrayStart = cleaned.indexOf("[");
  const arrayEnd = cleaned.lastIndexOf("]");
  if (arrayStart >= 0 && arrayEnd > arrayStart) candidates.push(cleaned.slice(arrayStart, arrayEnd + 1));
  for (const candidate of candidates) {
    try {
      const parsed = JSON.parse(candidate);
      return parsed;
    } catch {
    }
  }
  return void 0;
}
function parseClassifierJson(raw) {
  const parsed = parseModelJson(raw);
  if (isPlainRecord2(parsed)) return parsed;
  if (Array.isArray(parsed) && isPlainRecord2(parsed[0])) return parsed[0];
  return void 0;
}
function selectClassifierClass(classes, responseText) {
  const parsed = parseClassifierJson(responseText);
  if (!parsed) return classes[0];
  const categoryId = typeof parsed.category_id === "string" ? parsed.category_id.trim() : "";
  if (categoryId !== "") {
    const byId = classes.find((item) => item.id === categoryId);
    if (byId) return byId;
  }
  const categoryName = typeof parsed.category_name === "string" ? parsed.category_name.trim() : "";
  if (categoryName !== "") {
    const byName = classes.find((item) => item.name === categoryName);
    if (byName) return byName;
  }
  return classes[0];
}
function buildExtractorSchema(parameters) {
  const properties = {};
  const required = [];
  const arrayItemType = {
    "array[string]": "string",
    "array[number]": "number",
    "array[object]": "object",
    "array[boolean]": "boolean"
  };
  for (const parameter of parameters) {
    const itemType = arrayItemType[parameter.type];
    const schema = {
      type: itemType ? "array" : parameter.type,
      description: parameter.description,
      ...itemType ? { items: { type: itemType } } : {},
      ...parameter.type === "string" && parameter.options && parameter.options.length > 0 ? { enum: parameter.options } : {}
    };
    properties[parameter.name] = schema;
    if (parameter.required) required.push(parameter.name);
  }
  return { type: "object", properties, required };
}
function isValidExtractorValue(parameter, value) {
  if (parameter.type === "string") return typeof value === "string";
  if (parameter.type === "number") return typeof value === "number" && Number.isFinite(value);
  if (parameter.type === "boolean") return typeof value === "boolean";
  if (!Array.isArray(value)) return false;
  if (parameter.type === "array[string]") return value.every((item) => typeof item === "string");
  if (parameter.type === "array[number]") {
    return value.every((item) => typeof item === "number" && Number.isFinite(item));
  }
  if (parameter.type === "array[boolean]") return value.every((item) => typeof item === "boolean");
  if (parameter.type === "array[object]") return value.every((item) => isPlainRecord2(item));
  return false;
}
function validateExtractorResult(parameters, result) {
  if (Object.keys(result).length !== parameters.length) {
    return `\u53C2\u6570\u6570\u91CF\u4E0D\u5339\u914D\uFF1A\u671F\u671B ${parameters.length} \u4E2A\uFF0C\u6A21\u578B\u8FD4\u56DE ${Object.keys(result).length} \u4E2A`;
  }
  for (const parameter of parameters) {
    const hasValue = Object.prototype.hasOwnProperty.call(result, parameter.name);
    if (parameter.required && !hasValue) return `\u7F3A\u5C11\u5FC5\u586B\u53C2\u6570\u300C${parameter.name}\u300D`;
    const value = result[parameter.name];
    if (!isValidExtractorValue(parameter, value)) {
      return `\u53C2\u6570\u300C${parameter.name}\u300D\u7684\u503C\u7C7B\u578B\u4E0D\u7B26\u5408 ${parameter.type}`;
    }
    if (parameter.options && parameter.options.length > 0 && typeof value === "string" && !parameter.options.includes(value)) {
      return `\u53C2\u6570\u300C${parameter.name}\u300D\u7684\u503C\u4E0D\u5728\u679A\u4E3E\u8303\u56F4\u5185`;
    }
  }
  return void 0;
}
function transformExtractorNumber(value) {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "boolean") return value ? 1 : 0;
  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) return parsed;
  }
  return void 0;
}
function transformExtractorValue(parameter, value) {
  if (parameter.type === "string") return typeof value === "string" ? value : "";
  if (parameter.type === "number") return transformExtractorNumber(value) ?? 0;
  if (parameter.type === "boolean") {
    if (typeof value === "boolean") return value;
    if (typeof value === "number" && Number.isInteger(value)) return value !== 0;
    return false;
  }
  if (!Array.isArray(value)) return [];
  if (parameter.type === "array[string]") return value.filter((item) => typeof item === "string");
  if (parameter.type === "array[number]") {
    const out = [];
    for (const item of value) {
      const transformed = transformExtractorNumber(item);
      if (transformed !== void 0) out.push(transformed);
    }
    return out;
  }
  if (parameter.type === "array[boolean]") return value.filter((item) => typeof item === "boolean");
  if (parameter.type === "array[object]") return value.filter((item) => isPlainRecord2(item));
  return [];
}
function serializeExtractorValue(value) {
  return typeof value === "string" ? value : JSON.stringify(value) ?? "";
}
function coerceOutputValue(name2, raw, type) {
  const fail = (detail) => {
    throw new StudioError(`\u8F93\u51FA\u53D8\u91CF\u300C${name2}\u300D\u7C7B\u578B\u4E3A ${type}\uFF0C\u4F46\u503C${detail}`, "OUTPUT_TYPE_MISMATCH", 400);
  };
  const parseJson = () => {
    try {
      return JSON.parse(raw);
    } catch {
      return fail("\u4E0D\u662F\u5408\u6CD5 JSON");
    }
  };
  switch (type) {
    case "string":
      return raw;
    case "number": {
      const value = raw.trim() === "" ? Number.NaN : Number(raw);
      return Number.isFinite(value) ? value : fail("\u4E0D\u662F\u5408\u6CD5\u6570\u5B57");
    }
    case "integer": {
      const value = raw.trim() === "" ? Number.NaN : Number(raw);
      return Number.isInteger(value) ? value : fail("\u4E0D\u662F\u5408\u6CD5\u6574\u6570");
    }
    case "boolean": {
      const lowered = raw.trim().toLowerCase();
      if (lowered === "true") return true;
      if (lowered === "false") return false;
      return fail("\u4E0D\u662F true/false");
    }
    case "object": {
      const value = parseJson();
      return value !== null && typeof value === "object" && !Array.isArray(value) ? value : fail("\u4E0D\u662F JSON \u5BF9\u8C61");
    }
    case "file":
      return raw;
    case "array[string]":
    case "array[number]":
    case "array[object]":
    case "array[boolean]":
    case "array[file]": {
      const value = parseJson();
      if (!Array.isArray(value)) return fail("\u4E0D\u662F JSON \u6570\u7EC4");
      if (type === "array[number]" && !value.every((item) => typeof item === "number" && Number.isFinite(item))) {
        return fail("\u5305\u542B\u975E\u6570\u5B57\u5143\u7D20");
      }
      if (type === "array[boolean]" && !value.every((item) => typeof item === "boolean")) {
        return fail("\u5305\u542B\u975E\u5E03\u5C14\u5143\u7D20");
      }
      if (type === "array[object]" && !value.every((item) => item !== null && typeof item === "object" && !Array.isArray(item))) {
        return fail("\u5305\u542B\u975E\u5BF9\u8C61\u5143\u7D20");
      }
      if (type === "array[string]" && !value.every((item) => typeof item === "string")) {
        return fail("\u5305\u542B\u975E\u5B57\u7B26\u4E32\u5143\u7D20");
      }
      return value;
    }
    default:
      return raw;
  }
}
function withToolHints(task, hints) {
  const names = [];
  const seen = /* @__PURE__ */ new Set();
  for (const raw of hints) {
    const name2 = raw.trim();
    if (name2 === "" || seen.has(name2)) continue;
    seen.add(name2);
    names.push(name2);
    if (names.length >= 50) break;
  }
  if (names.length === 0 || task.trim() === "") return task;
  return `${task}

[DSH \u5DE5\u5177\u63D0\u793A] \u672C\u4EFB\u52A1\u5EFA\u8BAE\u4F18\u5148\u5C1D\u8BD5\u4EE5\u4E0B\u5DE5\u5177\uFF1A${names.join("\u3001")}\u3002\u8FD9\u53EA\u662F\u63D0\u793A\uFF0C\u4E0D\u6784\u6210\u5F3A\u5236\u9650\u5236\uFF1B\u5B9E\u9645\u53EF\u7528\u5DE5\u5177\u8303\u56F4\u7531\u6240\u9009 DSH Agent preset \u51B3\u5B9A\u3002`;
}
async function executeAgentBridge(exec, mode) {
  const data = exec.node.data;
  const context = templateContext(exec);
  const taskTemplate = typeof data.prompt === "string" && data.prompt.trim() !== "" ? data.prompt : "{{input}}";
  const baseTask = resolveTemplate(taskTemplate, context);
  const task = mode === "tool" ? withToolHints(baseTask, data.allowedTools ?? []) : baseTask;
  const systemPrompt = typeof data.systemPrompt === "string" && data.systemPrompt.trim() !== "" ? resolveTemplate(data.systemPrompt, context) : void 0;
  const result = await executeAgentNode({
    ctx: exec.ctx,
    config: exec.config,
    task,
    ...systemPrompt !== void 0 ? { systemPrompt } : {},
    ...data.presetId ? { agentPreset: data.presetId } : {},
    ...data.provider ? { provider: data.provider } : {},
    ...data.model ? { model: data.model } : {},
    ...data.reasoningEffort ? { reasoningEffort: data.reasoningEffort } : {},
    ...data.cwd ? { cwd: data.cwd } : {},
    ...typeof data.timeoutMs === "number" ? { timeoutMs: data.timeoutMs } : {},
    ...typeof data.maxSteps === "number" ? { maxSteps: data.maxSteps } : {},
    ...exec.signal ? { signal: exec.signal } : {}
  });
  const fields = {
    sessionId: result.sessionId,
    provider: result.provider,
    model: result.model,
    steps: String(result.steps),
    toolCalls: String(result.toolCalls),
    turnEndReason: result.turnEndReason,
    ...result.preset ? { preset: result.preset } : {},
    ...result.usage ? {
      inputTokens: String(result.usage.inputTokens ?? 0),
      outputTokens: String(result.usage.outputTokens ?? 0),
      ...typeof result.usage.totalTokens === "number" ? { totalTokens: String(result.usage.totalTokens) } : {}
    } : {}
  };
  return {
    text: result.text,
    fields,
    ...result.usage ? { usage: result.usage } : {},
    provider: result.provider,
    model: result.model
  };
}
var executors = {
  async start(exec) {
    return { text: exec.input, fields: { input: exec.input } };
  },
  async "trigger-schedule"(exec) {
    const trigger = exec.trigger;
    return {
      text: "",
      fields: {
        trigger_type: "schedule",
        trigger_source: trigger?.source ?? "manual",
        scheduled_at: trigger?.scheduledAt ?? "",
        triggered_at: trigger?.firedAt ?? (/* @__PURE__ */ new Date()).toISOString(),
        ...trigger?.payload ?? {}
      }
    };
  },
  async "trigger-integration"(exec) {
    const trigger = exec.trigger;
    const payload = trigger?.source === "manual" ? buildIntegrationManualFields(
      exec.node.data.integrationOutputSchema,
      exec.node.data.integrationEventParameters
    ) : trigger?.payload ?? {};
    return {
      text: JSON.stringify(payload),
      fields: {
        ...payload,
        trigger_type: "integration",
        trigger_source: trigger?.source ?? "manual",
        triggered_at: trigger?.firedAt ?? (/* @__PURE__ */ new Date()).toISOString()
      }
    };
  },
  async "trigger-webhook"(exec) {
    const trigger = exec.trigger;
    const payload = trigger?.source === "manual" ? buildWebhookManualFields(exec.node.data) : trigger?.payload ?? {};
    return {
      text: JSON.stringify(payload),
      fields: {
        ...payload,
        trigger_type: "webhook",
        trigger_source: trigger?.source ?? "manual",
        triggered_at: trigger?.firedAt ?? (/* @__PURE__ */ new Date()).toISOString()
      }
    };
  },
  async end(exec) {
    const outputVariables = exec.node.data.outputs ?? [];
    if (outputVariables.length === 0) return { text: exec.input };
    const context = templateContext(exec);
    const outputs = {};
    const fields = {};
    for (const output of outputVariables) {
      const raw = resolveTemplate(output.value, context);
      const value = coerceOutputValue(output.name, raw, output.type);
      outputs[output.name] = value;
      fields[output.name] = typeof value === "string" ? value : JSON.stringify(value);
    }
    return { text: exec.input, fields, outputs };
  },
  async answer(exec) {
    const source = typeof exec.node.data.answer === "string" && exec.node.data.answer.trim() !== "" ? exec.node.data.answer : "{{input}}";
    return { text: resolveTemplate(source, templateContext(exec)) };
  },
  async llm(exec) {
    const data = exec.node.data;
    const context = templateContext(exec);
    const modelConfig = resolveNodeModelSettings(exec, "LLM \u8282\u70B9");
    const structuredSchema = data.structuredOutputEnabled === true ? parseStructuredOutputSchema(data.structuredOutputSchema) : void 0;
    const contextEnabled = data.context?.enabled === true;
    const contextVariable = contextEnabled ? (data.context?.variable ?? "").trim() : "";
    let contextText = "";
    let citations = "";
    if (contextVariable !== "") {
      contextText = resolveTemplate(contextVariable, context);
      citations = resolveContextSources(contextVariable, context.outputs);
    }
    const visionImages = data.vision?.enabled === true ? await resolveVisionImages(exec, data.vision.imagePaths) : [];
    const promptMessageList = Array.isArray(data.promptMessages) ? data.promptMessages : [];
    const useMessages = promptMessageList.length > 0;
    const hasJinja2 = useMessages && promptMessageList.some((message) => message.editionType === "jinja2");
    const jinja2Values = hasJinja2 ? buildJinja2Values(data.jinja2Variables, context) : {};
    let promptMessages = useMessages ? promptMessageList.map((message) => message.editionType === "jinja2" ? { role: message.role, text: renderJinja2Template(message.jinja2Text ?? "", jinja2Values) } : { role: message.role, text: resolveTemplateWithContext(message.text, context, contextText) }) : void 0;
    let resolvedPrompt;
    let systemPrompt;
    if (!useMessages) {
      const promptSource = typeof data.prompt === "string" && data.prompt.trim() !== "" ? data.prompt : "{{input}}";
      resolvedPrompt = resolveTemplateWithContext(promptSource, context, contextText);
      systemPrompt = typeof data.systemPrompt === "string" && data.systemPrompt.trim() !== "" ? resolveTemplateWithContext(data.systemPrompt, context, contextText) : void 0;
    }
    if (structuredSchema) {
      const instruction = structuredOutputInstruction(structuredSchema);
      if (promptMessages) {
        promptMessages = [{ role: "system", text: instruction }, ...promptMessages];
      } else {
        systemPrompt = systemPrompt !== void 0 ? `${instruction}

${systemPrompt}` : instruction;
      }
    }
    const result = await callModel(exec.ctx, exec.config, {
      ...promptMessages ? { messages: promptMessages } : {
        ...systemPrompt !== void 0 ? { systemPrompt } : {},
        userText: resolvedPrompt
      },
      ...modelConfig.provider ? { provider: modelConfig.provider } : {},
      ...modelConfig.model ? { model: modelConfig.model } : {},
      ...modelConfig.reasoningEffort ? { reasoningEffort: modelConfig.reasoningEffort } : {},
      ...typeof modelConfig.temperature === "number" ? { temperature: modelConfig.temperature } : {},
      ...typeof modelConfig.maxTokens === "number" ? { maxTokens: modelConfig.maxTokens } : {},
      ...visionImages.length > 0 ? { images: visionImages } : {},
      ...data.separateReasoning === true ? { separateReasoning: true } : {},
      ...exec.signal ? { signal: exec.signal } : {},
      ...exec.emit ? {
        onTextDelta: (delta) => {
          exec.emit?.({ type: "node-token", at: Date.now(), nodeId: exec.node.id, delta });
        },
        onReasoningDelta: (delta) => {
          exec.emit?.({ type: "node-reasoning", at: Date.now(), nodeId: exec.node.id, delta });
        }
      } : {}
    });
    let text = result.text;
    const fields = { reasoning_content: result.reasoning ?? "" };
    if (contextEnabled) fields.citations = citations;
    if (structuredSchema) {
      const structured = parseStructuredOutput(result.text, structuredSchema);
      text = structured.canonical;
      Object.assign(fields, structured.fields);
    }
    return {
      text,
      fields,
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
      outputs: exec.outputs,
      ...exec.signal ? { signal: exec.signal } : {}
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
      config: exec.config,
      ...exec.signal ? { signal: exec.signal } : {}
    });
    return { text: result.text, fields: result.fields };
  },
  async agent(exec) {
    return executeAgentBridge(exec, "agent");
  },
  async tool(exec) {
    return executeAgentBridge(exec, "tool");
  },
  async iteration(exec) {
    return executeIterationNode(exec);
  },
  async loop(exec) {
    return executeLoopNode(exec);
  },
  async "loop-end"(exec) {
    return { text: exec.input, fields: { loop_break: "1" } };
  },
  async "human-input"() {
    throw new StudioError("\u4EBA\u5DE5\u4ECB\u5165\u8282\u70B9\u9700\u8981\u5728\u5DE5\u4F5C\u6D41\u8FD0\u884C\u4E2D\u6682\u505C\u5E76\u7B49\u5F85\u63D0\u4EA4\uFF0C\u4E0D\u80FD\u5355\u72EC\u6267\u884C", "HUMAN_INPUT_UNAVAILABLE", 400);
  },
  async "question-classifier"(exec) {
    const data = exec.node.data;
    const context = templateContext(exec);
    const classes = data.classes ?? [];
    if (classes.length === 0) {
      throw new StudioError("\u95EE\u9898\u5206\u7C7B\u5668\u81F3\u5C11\u9700\u8981\u4E00\u4E2A\u5206\u7C7B", "CLASSIFIER_CLASSES_REQUIRED", 400);
    }
    const querySource = typeof data.query === "string" && data.query.trim() !== "" ? data.query : "{{input}}";
    const query = resolveTemplate(querySource, context).trim();
    if (query === "") {
      throw new StudioError("\u95EE\u9898\u5206\u7C7B\u5668\u7684\u8F93\u5165\u4E0D\u80FD\u4E3A\u7A7A", "CLASSIFIER_QUERY_EMPTY", 400);
    }
    const instruction = typeof data.instruction === "string" && data.instruction.trim() !== "" ? resolveTemplate(data.instruction, context).trim() : "";
    const modelConfig = resolveNodeModelSettings(exec, "\u95EE\u9898\u5206\u7C7B\u5668");
    const resolvedClasses = classes.map((item, index) => {
      const resolvedName = resolveTemplate(item.name, context).trim();
      return {
        id: item.id,
        name: resolvedName !== "" ? resolvedName : item.name || `\u7C7B\u522B ${index + 1}`,
        label: item.label || `CLASS ${index + 1}`
      };
    });
    const payload = {
      input_text: [query],
      categories: resolvedClasses.map((item) => ({ category_id: item.id, category_name: item.name })),
      classification_instructions: instruction !== "" ? [instruction] : []
    };
    const visionImages = data.vision?.enabled === true ? await resolveVisionImages(exec, data.vision.imagePaths) : [];
    const result = await callModel(exec.ctx, exec.config, {
      messages: [
        { role: "system", text: CLASSIFIER_SYSTEM_PROMPT },
        { role: "user", text: `Classify the following input and return only the JSON object:
${JSON.stringify(payload, null, 2)}` }
      ],
      ...modelConfig.provider ? { provider: modelConfig.provider } : {},
      ...modelConfig.model ? { model: modelConfig.model } : {},
      ...modelConfig.reasoningEffort ? { reasoningEffort: modelConfig.reasoningEffort } : {},
      ...typeof modelConfig.temperature === "number" ? { temperature: modelConfig.temperature } : {},
      ...typeof modelConfig.maxTokens === "number" ? { maxTokens: modelConfig.maxTokens } : {},
      ...visionImages.length > 0 ? { images: visionImages } : {},
      ...exec.signal ? { signal: exec.signal } : {}
    });
    const selected = selectClassifierClass(resolvedClasses, result.text);
    return {
      text: selected.name,
      branchHandle: selected.id,
      route: selected.label,
      fields: {
        class_name: selected.name,
        class_label: selected.label,
        class_id: selected.id,
        usage: JSON.stringify(result.usage ?? {})
      },
      ...result.usage ? { usage: result.usage } : {},
      provider: result.provider,
      model: result.model
    };
  },
  async "parameter-extractor"(exec) {
    const data = exec.node.data;
    const context = templateContext(exec);
    const parameters = data.parameters ?? [];
    if (parameters.length === 0) {
      throw new StudioError("\u53C2\u6570\u63D0\u53D6\u5668\u81F3\u5C11\u9700\u8981\u4E00\u4E2A\u63D0\u53D6\u53C2\u6570", "PARAMETER_EXTRACTOR_PARAMETERS_REQUIRED", 400);
    }
    const querySource = typeof data.query === "string" && data.query.trim() !== "" ? data.query : "{{input}}";
    const query = resolveTemplate(querySource, context).trim();
    if (query === "") {
      throw new StudioError("\u53C2\u6570\u63D0\u53D6\u5668\u7684\u8F93\u5165\u4E0D\u80FD\u4E3A\u7A7A", "PARAMETER_EXTRACTOR_QUERY_EMPTY", 400);
    }
    const instruction = typeof data.instruction === "string" && data.instruction.trim() !== "" ? resolveTemplate(data.instruction, context).trim() : "";
    const modelConfig = resolveNodeModelSettings(exec, "\u53C2\u6570\u63D0\u53D6\u5668");
    const schema = buildExtractorSchema(parameters);
    const systemPrompt = [
      "You are a parameter extraction engine.",
      "Extract the requested parameters from the input text and return exactly one JSON object.",
      "The object must contain exactly the keys listed in schema.properties, with no extra keys.",
      "Follow the JSON types, descriptions, enums and required list in the schema.",
      "For an optional parameter missing from the text, still include its key with the empty value for its type",
      "(empty string, 0, false, or an empty array).",
      "Do not invent values for required parameters.",
      "Return only the JSON object, without markdown fences or explanation."
    ].join(" ");
    const payload = {
      input_text: query,
      schema,
      instructions: instruction
    };
    const visionImages = data.vision?.enabled === true ? await resolveVisionImages(exec, data.vision.imagePaths) : [];
    const result = await callModel(exec.ctx, exec.config, {
      messages: [
        { role: "system", text: systemPrompt },
        { role: "user", text: `Extract parameters from this request:
${JSON.stringify(payload, null, 2)}` }
      ],
      ...modelConfig.provider ? { provider: modelConfig.provider } : {},
      ...modelConfig.model ? { model: modelConfig.model } : {},
      ...modelConfig.reasoningEffort ? { reasoningEffort: modelConfig.reasoningEffort } : {},
      ...typeof modelConfig.temperature === "number" ? { temperature: modelConfig.temperature } : {},
      ...typeof modelConfig.maxTokens === "number" ? { maxTokens: modelConfig.maxTokens } : {},
      ...visionImages.length > 0 ? { images: visionImages } : {},
      ...exec.signal ? { signal: exec.signal } : {}
    });
    const parsed = parseModelJson(result.text);
    const rawResult = isPlainRecord2(parsed) ? parsed : {};
    let reason = "";
    if (!isPlainRecord2(parsed)) {
      reason = "\u65E0\u6CD5\u4ECE\u6A21\u578B\u54CD\u5E94\u4E2D\u89E3\u6790 JSON \u5BF9\u8C61\uFF0C\u5DF2\u4F7F\u7528\u9ED8\u8BA4\u503C";
    } else {
      reason = validateExtractorResult(parameters, rawResult) ?? "";
    }
    const extracted = {};
    const fields = {};
    for (const parameter of parameters) {
      const value = transformExtractorValue(parameter, rawResult[parameter.name]);
      extracted[parameter.name] = value;
      fields[parameter.name] = serializeExtractorValue(value);
    }
    fields.__is_success = reason === "" ? "1" : "0";
    fields.__reason = reason;
    fields.__usage = JSON.stringify(result.usage ?? {});
    return {
      text: JSON.stringify(extracted),
      fields,
      ...result.usage ? { usage: result.usage } : {},
      provider: result.provider,
      model: result.model
    };
  },
  async "variable-aggregator"(exec) {
    const data = exec.node.data;
    const context = templateContext(exec);
    const pick = (references) => {
      for (const reference of references) {
        try {
          return resolveTemplate(reference, context);
        } catch {
        }
      }
      return void 0;
    };
    const settings = data.advancedSettings;
    if (settings?.groupEnabled === true) {
      const groups = [];
      for (const group of settings.groups) {
        const value2 = pick(group.variables);
        if (value2 !== void 0) groups.push({ name: group.groupName, value: value2 });
      }
      if (groups.length === 0) {
        return { text: "" };
      }
      const fields = {};
      for (const group of groups) {
        fields[`${group.name}.output`] = group.value;
      }
      return { text: groups[0].value, fields };
    }
    const value = pick(data.variables ?? []);
    if (value === void 0) return { text: "" };
    return { text: value, fields: { output: value } };
  },
  async "document-extractor"(exec) {
    const sourceTemplate = typeof exec.node.data.documentSource === "string" ? exec.node.data.documentSource : "{{input}}";
    const source = sourceTemplate.trim() === "" ? "" : resolveTemplate(sourceTemplate, templateContext(exec));
    return executeDocumentExtractor({
      ctx: exec.ctx,
      config: exec.config,
      source,
      ...exec.signal ? { signal: exec.signal } : {}
    });
  },
  async "list-operator"(exec) {
    const data = exec.node.data;
    const context = templateContext(exec);
    const source = resolveTemplate(data.listSource ?? "{{input}}", context);
    return executeListOperator({
      source,
      itemType: data.listItemType ?? "string",
      filter: data.listFilter ?? { enabled: false, conditions: [] },
      extract: data.listExtract ?? { enabled: false, serial: "1" },
      order: data.listOrder ?? { enabled: false, key: "", direction: "asc" },
      limit: data.listLimit ?? { enabled: false, size: 10 },
      context
    });
  },
  async "knowledge-retrieval"(exec) {
    const data = exec.node.data;
    const kbId = typeof data.knowledgeBaseId === "string" ? data.knowledgeBaseId.trim() : "";
    if (kbId === "") {
      throw new StudioError("\u77E5\u8BC6\u68C0\u7D22\u8282\u70B9\u672A\u9009\u62E9\u77E5\u8BC6\u5E93", "KNOWLEDGE_BASE_REQUIRED", 400);
    }
    const queryTemplate = typeof data.query === "string" && data.query.trim() !== "" ? data.query : "{{input}}";
    const query = resolveTemplate(queryTemplate, templateContext(exec)).trim();
    if (query === "") {
      throw new StudioError("\u77E5\u8BC6\u68C0\u7D22\u7684\u67E5\u8BE2\u4E0D\u80FD\u4E3A\u7A7A", "INVALID_REQUEST", 400);
    }
    const store = createKnowledgeStore(resolveDataDir(exec.config));
    const result = await store.query({
      kbId,
      query,
      ...typeof data.topK === "number" ? { topK: data.topK } : {},
      ...typeof data.scoreThreshold === "number" ? { scoreThreshold: data.scoreThreshold } : {}
    });
    const text = result.hits.map((hit, index) => `[${index + 1}] ${hit.title} (chunk ${hit.chunkIndex + 1}, score ${hit.score.toFixed(3)})
${hit.text}`).join("\n\n");
    const fields = {
      kbId: result.kbId,
      kbName: result.kbName,
      count: String(result.hits.length),
      totalChunks: String(result.totalChunks),
      topK: String(result.topK),
      tookMs: String(result.tookMs),
      sources: result.hits.map((hit) => `${hit.title}#${hit.chunkIndex + 1}`).join(", "),
      // Alias matching Dify's knowledge-retrieval `result` output. The plugin
      // stores formatted context text rather than Dify's raw array of objects.
      result: text
    };
    return { text, fields };
  }
};
async function executeNode(kind, exec) {
  const executor = executors[kind];
  if (!executor) throw new StudioError(`\u4E0D\u652F\u6301\u7684\u8282\u70B9\u7C7B\u578B\uFF1A${String(kind)}`, "UNSUPPORTED_NODE", 400);
  return executor(exec);
}

// src/host/node-runner.ts
async function runNodeAttempts(exec) {
  const retry = exec.node.data.retryConfig;
  let retries = 0;
  for (; ; ) {
    try {
      const outcome = await executeNode(exec.node.type, exec);
      return { outcome, retries };
    } catch (error) {
      if (exec.signal?.aborted) throw new StudioError("\u8FD0\u884C\u5DF2\u53D6\u6D88", "RUN_CANCELLED", 499);
      const normalized = normalizeNodeFailure(error);
      if (retry?.enabled === true && retries < retry.maxRetries && isRetryableNodeError(normalized)) {
        retries += 1;
        const delayMs = retryDelayMs(retry, retries);
        exec.emit?.({
          type: "node-retry",
          at: Date.now(),
          nodeId: exec.node.id,
          attempt: retries,
          maxRetries: retry.maxRetries,
          delayMs,
          error: { message: normalized.message, code: normalized.code }
        });
        await delayWithAbort(delayMs, exec.signal);
        continue;
      }
      return { error: normalized, retries };
    }
  }
}

// src/host/human-input.ts
var HUMAN_OUTPUT_PLACEHOLDER = /\{\{\s*#\s*\$output\.([A-Za-z_][A-Za-z0-9_]{0,29})\s*#\s*\}\}/g;
function humanError(message, code = "HUMAN_INPUT_INVALID") {
  return new StudioError(message, code, 400);
}
function resolveContextTemplate(template, context, label, code) {
  try {
    return resolveTemplate(template, context);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    throw humanError(`${label}\u89E3\u6790\u5931\u8D25\uFF1A${message}`, code);
  }
}
function resolveHumanFormContent(node, context) {
  const raw = typeof node.data.formContent === "string" ? node.data.formContent : "";
  const slots = [];
  const protectedRaw = raw.replace(HUMAN_OUTPUT_PLACEHOLDER, (match) => {
    slots.push(match);
    return `\0WFC_HUMAN_OUTPUT_${slots.length - 1}\0`;
  });
  const resolved = resolveContextTemplate(protectedRaw, context, "\u4EBA\u5DE5\u4ECB\u5165\u8868\u5355\u5185\u5BB9", "HUMAN_INPUT_FORM_INVALID");
  return resolved.replace(/\u0000WFC_HUMAN_OUTPUT_(\d+)\u0000/g, (match, index) => slots[Number(index)] ?? match);
}
function resolveHumanDefaults(node, context) {
  const defaults = {};
  for (const field of node.data.humanInputs ?? []) {
    if (field.type !== "paragraph") continue;
    if (field.defaultSource === "variable") {
      defaults[field.name] = resolveContextTemplate(
        field.defaultValue ?? "",
        context,
        `\u4EBA\u5DE5\u4ECB\u5165\u5B57\u6BB5\u300C${field.name}\u300D\u7684\u9ED8\u8BA4\u503C`,
        "HUMAN_INPUT_DEFAULT_INVALID"
      );
    } else {
      defaults[field.name] = field.defaultValue ?? "";
    }
  }
  return defaults;
}
function assertHumanInputRunnable(node) {
  const actions = node.data.humanActions ?? [];
  if (actions.length === 0) {
    throw humanError(`\u4EBA\u5DE5\u4ECB\u5165\u8282\u70B9\u300C${node.data.title}\u300D\u81F3\u5C11\u9700\u8981\u4E00\u4E2A\u52A8\u4F5C\u6309\u94AE`, "HUMAN_INPUT_ACTIONS_REQUIRED");
  }
  for (const field of node.data.humanInputs ?? []) {
    if (field.type === "select" && (field.options ?? []).length === 0) {
      throw humanError(`\u4EBA\u5DE5\u4ECB\u5165\u5B57\u6BB5\u300C${field.name}\u300D\u662F\u5355\u9009\u5B57\u6BB5\uFF0C\u4F46\u6CA1\u6709\u914D\u7F6E\u9009\u9879`, "HUMAN_INPUT_OPTIONS_REQUIRED");
    }
  }
  return actions;
}
function normalizedHumanValues(fields, rawValues) {
  const values = {};
  for (const field of fields) {
    const raw = rawValues[field.name];
    if (raw === void 0 || raw === null) {
      throw humanError(`\u7F3A\u5C11\u4EBA\u5DE5\u4ECB\u5165\u5B57\u6BB5\u300C${field.name}\u300D\u7684\u63D0\u4EA4\u503C`);
    }
    if (typeof raw !== "string") {
      throw humanError(`\u4EBA\u5DE5\u4ECB\u5165\u5B57\u6BB5\u300C${field.name}\u300D\u7684\u63D0\u4EA4\u503C\u5FC5\u987B\u662F\u5B57\u7B26\u4E32`);
    }
    if (raw.length > 2e4) {
      throw humanError(`\u4EBA\u5DE5\u4ECB\u5165\u5B57\u6BB5\u300C${field.name}\u300D\u7684\u63D0\u4EA4\u503C\u8FC7\u957F\uFF08\u4E0A\u9650 20000 \u5B57\u7B26\uFF09`);
    }
    if (field.type === "paragraph") {
      values[field.name] = raw;
    } else if (field.type === "select") {
      const options = field.options ?? [];
      if (!options.includes(raw)) {
        throw humanError(`\u4EBA\u5DE5\u4ECB\u5165\u5B57\u6BB5\u300C${field.name}\u300D\u7684\u63D0\u4EA4\u503C\u4E0D\u5728\u53EF\u9009\u9879\u4E2D`);
      }
      values[field.name] = raw;
    } else if (field.type === "file") {
      if (raw.trim() === "") throw humanError(`\u4EBA\u5DE5\u4ECB\u5165\u5B57\u6BB5\u300C${field.name}\u300D\u9700\u8981\u586B\u5199\u672C\u5730\u6587\u4EF6\u8DEF\u5F84`);
      values[field.name] = raw;
    } else {
      let parsed;
      try {
        parsed = JSON.parse(raw);
      } catch {
        throw humanError(`\u4EBA\u5DE5\u4ECB\u5165\u5B57\u6BB5\u300C${field.name}\u300D\u9700\u8981 JSON \u6587\u4EF6\u8DEF\u5F84\u6570\u7EC4`);
      }
      if (!Array.isArray(parsed) || parsed.length > 100 || parsed.some((item) => typeof item !== "string" || item.trim() === "")) {
        throw humanError(`\u4EBA\u5DE5\u4ECB\u5165\u5B57\u6BB5\u300C${field.name}\u300D\u9700\u8981 JSON \u6587\u4EF6\u8DEF\u5F84\u6570\u7EC4\uFF08\u6700\u591A 100 \u9879\uFF09`);
      }
      values[field.name] = JSON.stringify(parsed);
    }
  }
  return values;
}
function submitHumanInput(node, actionId, rawValues, context) {
  const actions = assertHumanInputRunnable(node);
  const action = actions.find((item) => item.id === actionId);
  if (!action) {
    throw humanError(`\u4EBA\u5DE5\u4ECB\u5165\u52A8\u4F5C\u4E0D\u5B58\u5728\uFF1A${actionId || "\uFF08\u7A7A\uFF09"}`);
  }
  const fields = node.data.humanInputs ?? [];
  const values = normalizedHumanValues(fields, rawValues);
  const formContent = resolveHumanFormContent(node, context);
  const renderedContent = formContent.replace(
    HUMAN_OUTPUT_PLACEHOLDER,
    (match, rawName) => Object.prototype.hasOwnProperty.call(values, rawName) ? values[rawName] : match
  );
  const outputFields = {
    ...values,
    __action_id: action.id,
    __action_value: action.title,
    __rendered_content: renderedContent
  };
  return {
    text: renderedContent,
    fields: outputFields,
    branchHandle: action.id,
    route: action.title
  };
}
function humanPromptBase(node, context) {
  const actions = assertHumanInputRunnable(node);
  return {
    formContent: resolveHumanFormContent(node, context),
    inputs: (node.data.humanInputs ?? []).map((field) => ({
      name: field.name,
      type: field.type,
      ...field.defaultSource ? { defaultSource: field.defaultSource } : {},
      ...field.defaultValue !== void 0 ? { defaultValue: field.defaultValue } : {},
      ...field.options ? { options: [...field.options] } : {}
    })),
    actions: actions.map((action) => ({
      id: action.id,
      title: action.title,
      ...action.buttonStyle ? { buttonStyle: action.buttonStyle } : {}
    })),
    defaults: resolveHumanDefaults(node, context)
  };
}
function humanExpiresAt(createdAt, timeout, unit) {
  const ms = (timeout ?? 24) * (unit === "day" ? 24 * 60 * 60 * 1e3 : 60 * 60 * 1e3);
  return new Date(new Date(createdAt).getTime() + ms).toISOString();
}

// src/host/engine.ts
function invalid2(message) {
  return new StudioError(message, "INVALID_GRAPH", 400);
}
function cancelled3() {
  return new StudioError("\u8FD0\u884C\u5DF2\u53D6\u6D88", "RUN_CANCELLED", 499);
}
function summarizeOutputs(outputs) {
  const keys = Object.keys(outputs);
  if (keys.length === 1) {
    const value = outputs[keys[0]];
    return typeof value === "string" ? value : JSON.stringify(value);
  }
  return JSON.stringify(outputs);
}
function terminalLabel(node) {
  return node.type === "answer" ? "\u56DE\u7B54" : "\u8F93\u51FA";
}
function isTerminal(node) {
  return node.type === "end" || node.type === "answer";
}
function edgeHandle(edge) {
  return typeof edge.sourceHandle === "string" && edge.sourceHandle !== "" ? edge.sourceHandle : "out";
}
function requireOutgoing(index, node, handle) {
  const edges = (index.outgoing.get(node.id) ?? []).filter((edge) => edgeHandle(edge) === handle);
  if (edges.length !== 1) {
    throw invalid2(`\u8282\u70B9\u300C${node.data.title}\u300D\u9700\u8981\u6070\u597D\u4E00\u6761\u300C${handle}\u300D\u51FA\u7EBF\uFF0C\u5F53\u524D ${edges.length} \u6761`);
  }
  return edges[0];
}
function buildIndex(workflow) {
  const allNodes = workflow.workflow.graph.nodes;
  const nodes = allNodes.filter((node) => !node.containerId);
  const childIds = new Set(allNodes.filter((node) => node.containerId).map((node) => node.id));
  const edges = workflow.workflow.graph.edges;
  const byId = /* @__PURE__ */ new Map();
  for (const node of nodes) {
    if (byId.has(node.id)) throw invalid2(`\u8282\u70B9 id \u91CD\u590D\uFF1A${node.id}`);
    byId.set(node.id, node);
  }
  const normalStarts = nodes.filter((node) => node.type === "start");
  const triggerRoots = nodes.filter((node) => isTriggerNodeKind(node.type));
  if (normalStarts.length > 0 && triggerRoots.length > 0) {
    throw invalid2("\u89E6\u53D1\u5668\u8282\u70B9\u4E0D\u80FD\u4E0E\u300C\u5F00\u59CB\u300D\u8282\u70B9\u5171\u5B58");
  }
  if (normalStarts.length > 1) throw invalid2("\u5DE5\u4F5C\u6D41\u6700\u591A\u53EA\u80FD\u6709\u4E00\u4E2A\u300C\u5F00\u59CB\u300D\u8282\u70B9");
  const starts = [...normalStarts, ...triggerRoots];
  const terminals = nodes.filter(isTerminal);
  if (starts.length === 0) throw invalid2("\u5DE5\u4F5C\u6D41\u9700\u8981\u4E00\u4E2A\u300C\u5F00\u59CB\u300D\u8282\u70B9\u6216\u89E6\u53D1\u5668\u8282\u70B9");
  if (terminals.length === 0) throw invalid2("\u5DE5\u4F5C\u6D41\u81F3\u5C11\u9700\u8981\u4E00\u4E2A\u300C\u8F93\u51FA\u300D\u6216\u300C\u56DE\u7B54\u300D\u8282\u70B9");
  const outgoing = /* @__PURE__ */ new Map();
  const incoming = /* @__PURE__ */ new Map();
  for (const edge of edges) {
    if (childIds.has(edge.source) || childIds.has(edge.target)) {
      throw invalid2("\u8FED\u4EE3/\u5FAA\u73AF\u4F53\u5185\u5B50\u8282\u70B9\u6682\u4E0D\u652F\u6301\u663E\u5F0F\u8FDE\u7EBF\uFF1B\u8BF7\u5728\u5BB9\u5668\u8282\u70B9\u4E2D\u914D\u7F6E\u987A\u5E8F\u6B65\u9AA4");
    }
    const source = byId.get(edge.source);
    const target = byId.get(edge.target);
    if (!source || !target) throw invalid2(`\u8FDE\u7EBF\u5F15\u7528\u4E86\u4E0D\u5B58\u5728\u7684\u8282\u70B9\uFF1A${edge.source} \u2192 ${edge.target}`);
    if (edge.source === edge.target) throw invalid2("\u4E0D\u5141\u8BB8\u81EA\u73AF\u8FDE\u7EBF");
    if (isTerminal(source)) throw invalid2(`\u300C${terminalLabel(source)}\u300D\u8282\u70B9\u4E0D\u80FD\u6709\u51FA\u7EBF`);
    const validTargetHandle = edge.targetHandle === null || edge.targetHandle === void 0 || edge.targetHandle === "" || edge.targetHandle === "in";
    if (!validTargetHandle) throw invalid2(`\u4E0D\u652F\u6301\u7684\u5165\u7EBF\u53E5\u67C4\uFF1A${String(edge.targetHandle)}`);
    if (source.type === "if-else") {
      if (edge.sourceHandle !== "true" && edge.sourceHandle !== "false") {
        throw invalid2(`\u6761\u4EF6\u5206\u652F\u300C${source.data.title}\u300D\u7684\u51FA\u7EBF\u5FC5\u987B\u6765\u81EA true \u6216 false \u51FA\u53E3`);
      }
    } else if (source.type === "question-classifier") {
      const classIds = new Set((source.data.classes ?? []).map((item) => item.id));
      const handle = edge.sourceHandle ?? "";
      if (!classIds.has(handle)) {
        throw invalid2(`\u95EE\u9898\u5206\u7C7B\u5668\u300C${source.data.title}\u300D\u7684\u51FA\u7EBF\u5FC5\u987B\u6765\u81EA\u67D0\u4E2A\u5206\u7C7B`);
      }
    } else if (source.type === "human-input") {
      const actionIds = new Set((source.data.humanActions ?? []).map((item) => item.id));
      const handle = edge.sourceHandle ?? "";
      if (!actionIds.has(handle)) {
        throw invalid2(`\u4EBA\u5DE5\u4ECB\u5165\u8282\u70B9\u300C${source.data.title}\u300D\u7684\u51FA\u7EBF\u5FC5\u987B\u6765\u81EA\u67D0\u4E2A\u52A8\u4F5C\u6309\u94AE`);
      }
    } else {
      const handle = edgeHandle(edge);
      const failBranchAllowed = handle === "fail-branch" && source.data.errorStrategy === "fail-branch";
      if (handle !== "out" && !failBranchAllowed) {
        throw invalid2(`\u8282\u70B9\u300C${source.data.title}\u300D\u4E0D\u652F\u6301\u540D\u4E3A\u300C${handle}\u300D\u7684\u51FA\u7EBF`);
      }
    }
    outgoing.set(edge.source, [...outgoing.get(edge.source) ?? [], edge]);
    incoming.set(edge.target, [...incoming.get(edge.target) ?? [], edge]);
  }
  const index = { byId, outgoing, incoming, roots: starts };
  for (const node of nodes) {
    const inEdges = incoming.get(node.id) ?? [];
    if (node.type === "start" || isTriggerNodeKind(node.type)) {
      if (inEdges.length !== 0) {
        throw invalid2(node.type === "start" ? "\u300C\u5F00\u59CB\u300D\u8282\u70B9\u4E0D\u80FD\u6709\u5165\u7EBF" : `\u89E6\u53D1\u5668\u8282\u70B9\u300C${node.data.title}\u300D\u4E0D\u80FD\u6709\u5165\u7EBF`);
      }
      requireOutgoing(index, node, "out");
    } else if (isTerminal(node)) {
      if (inEdges.length === 0) throw invalid2(`\u300C${terminalLabel(node)}\u300D\u8282\u70B9\u81F3\u5C11\u9700\u8981\u4E00\u6761\u5165\u7EBF`);
    } else if (node.type === "if-else") {
      if (inEdges.length === 0) throw invalid2(`\u8282\u70B9\u300C${node.data.title}\u300D\u7F3A\u5C11\u5165\u7EBF`);
      requireOutgoing(index, node, "true");
      requireOutgoing(index, node, "false");
    } else if (node.type === "question-classifier") {
      if (inEdges.length === 0) throw invalid2(`\u8282\u70B9\u300C${node.data.title}\u300D\u7F3A\u5C11\u5165\u7EBF`);
      const classes = node.data.classes ?? [];
      if (classes.length === 0) throw invalid2(`\u95EE\u9898\u5206\u7C7B\u5668\u300C${node.data.title}\u300D\u7F3A\u5C11\u5206\u7C7B`);
      const outEdges = outgoing.get(node.id) ?? [];
      if (outEdges.length === 0) throw invalid2(`\u95EE\u9898\u5206\u7C7B\u5668\u300C${node.data.title}\u300D\u81F3\u5C11\u9700\u8981\u4E00\u6761\u5206\u7C7B\u51FA\u7EBF`);
      for (const item of classes) {
        const matched = outEdges.filter((edge) => edge.sourceHandle === item.id);
        if (matched.length > 1) {
          throw invalid2(`\u95EE\u9898\u5206\u7C7B\u5668\u300C${node.data.title}\u300D\u7684\u5206\u7C7B\u300C${item.label}\u300D\u6700\u591A\u53EA\u80FD\u6709\u4E00\u6761\u51FA\u7EBF`);
        }
      }
    } else if (node.type === "human-input") {
      if (inEdges.length === 0) throw invalid2(`\u8282\u70B9\u300C${node.data.title}\u300D\u7F3A\u5C11\u5165\u7EBF`);
      const actions = node.data.humanActions ?? [];
      if (actions.length === 0) throw invalid2(`\u4EBA\u5DE5\u4ECB\u5165\u8282\u70B9\u300C${node.data.title}\u300D\u7F3A\u5C11\u52A8\u4F5C\u6309\u94AE`);
      const outEdges = outgoing.get(node.id) ?? [];
      if (outEdges.length === 0) throw invalid2(`\u4EBA\u5DE5\u4ECB\u5165\u8282\u70B9\u300C${node.data.title}\u300D\u81F3\u5C11\u9700\u8981\u4E00\u6761\u52A8\u4F5C\u51FA\u7EBF`);
      for (const action of actions) {
        const matched = outEdges.filter((edge) => edge.sourceHandle === action.id);
        if (matched.length > 1) {
          throw invalid2(`\u4EBA\u5DE5\u4ECB\u5165\u8282\u70B9\u300C${node.data.title}\u300D\u7684\u52A8\u4F5C\u300C${action.title}\u300D\u6700\u591A\u53EA\u80FD\u6709\u4E00\u6761\u51FA\u7EBF`);
        }
      }
    } else {
      if (inEdges.length === 0) throw invalid2(`\u8282\u70B9\u300C${node.data.title}\u300D\u7F3A\u5C11\u5165\u7EBF`);
      requireOutgoing(index, node, "out");
      if (node.data.errorStrategy === "fail-branch") requireOutgoing(index, node, "fail-branch");
    }
  }
  const reachable = /* @__PURE__ */ new Set();
  const queue = starts.map((node) => node.id);
  while (queue.length > 0) {
    const id = queue.shift();
    if (reachable.has(id)) continue;
    reachable.add(id);
    for (const edge of outgoing.get(id) ?? []) queue.push(edge.target);
  }
  for (const node of nodes) {
    if (!reachable.has(node.id)) throw invalid2(`\u8282\u70B9\u300C${node.data.title}\u300D\u4ECE\u300C\u5F00\u59CB\u300D\u6216\u89E6\u53D1\u5668\u4E0D\u53EF\u8FBE`);
  }
  const color = /* @__PURE__ */ new Map();
  const visit = (id) => {
    color.set(id, 1);
    for (const edge of outgoing.get(id) ?? []) {
      const state = color.get(edge.target) ?? 0;
      if (state === 1) throw invalid2("\u5DE5\u4F5C\u6D41\u5B58\u5728\u73AF");
      if (state === 0) visit(edge.target);
    }
    color.set(id, 2);
  };
  for (const root of starts) {
    if ((color.get(root.id) ?? 0) === 0) visit(root.id);
  }
  return index;
}
async function runWorkflow(ctx, config, workflow, requestedInput, onEvent, options) {
  const signal = options?.signal;
  if (signal?.aborted) throw cancelled3();
  const emit = (event) => {
    onEvent?.(event);
  };
  emit({ type: "run-start", at: Date.now() });
  let index;
  try {
    index = buildIndex(workflow);
  } catch (error) {
    if (error instanceof StudioError) throw error;
    throw invalid2(error instanceof Error ? error.message : String(error));
  }
  const stopAtNodeId = typeof options?.stopAtNodeId === "string" && options.stopAtNodeId !== "" ? options.stopAtNodeId : void 0;
  if (stopAtNodeId !== void 0 && !index.byId.has(stopAtNodeId)) {
    const child = workflow.workflow.graph.nodes.find((node) => node.id === stopAtNodeId);
    if (child?.containerId) {
      throw new StudioError(
        `\u76EE\u6807\u8282\u70B9\u300C${child.data.title}\u300D\u4F4D\u4E8E\u8FED\u4EE3/\u5FAA\u73AF\u4F53\u5185\uFF0C\u6682\u4E0D\u652F\u6301\u8FD0\u884C\u5230\u6B64\u5B50\u6B65\u9AA4`,
        "PREVIEW_TARGET_NOT_REACHED",
        400
      );
    }
    throw new StudioError(`\u76EE\u6807\u8282\u70B9\u4E0D\u5B58\u5728\uFF1A${stopAtNodeId}`, "PREVIEW_TARGET_NOT_FOUND", 400);
  }
  const requestedRootId = typeof options?.startNodeId === "string" && options.startNodeId !== "" ? options.startNodeId : void 0;
  let root = index.roots[0];
  if (requestedRootId !== void 0) {
    const found = index.roots.find((node) => node.id === requestedRootId);
    if (!found) {
      throw new StudioError(`\u8D77\u59CB\u8282\u70B9\u4E0D\u662F\u5DE5\u4F5C\u6D41\u6839\u8282\u70B9\uFF1A${requestedRootId}`, "START_NODE_NOT_FOUND", 400);
    }
    root = found;
  }
  const triggerType = triggerTypeOfKind(root.type);
  const triggerContext = triggerType !== void 0 ? {
    nodeId: root.id,
    type: triggerType,
    source: options?.trigger?.source ?? "manual",
    firedAt: options?.trigger?.firedAt ?? (/* @__PURE__ */ new Date()).toISOString(),
    ...options?.trigger?.scheduledAt !== void 0 ? { scheduledAt: options.trigger.scheduledAt } : {},
    ...options?.trigger?.payload !== void 0 ? { payload: options.trigger.payload } : {}
  } : void 0;
  let current = root;
  let input = root.type === "start" ? typeof requestedInput === "string" ? requestedInput : root.data.input ?? "" : "";
  const outputs = {};
  const resultOutputs = {};
  const variables = {};
  const steps = [];
  const visited = /* @__PURE__ */ new Set();
  let inputTokens = 0;
  let outputTokens = 0;
  let totalTokens = 0;
  let hasUsage3 = false;
  let order = 0;
  let resumingHuman = false;
  const resume = options?.resume;
  if (resume !== void 0) {
    if (stopAtNodeId !== void 0) {
      throw new StudioError("\u4EBA\u5DE5\u4ECB\u5165\u6062\u590D\u4E0D\u652F\u6301\u8FD0\u884C\u5230\u8282\u70B9/\u9884\u89C8", "HUMAN_INPUT_PREVIEW_UNSUPPORTED", 400);
    }
    const checkpoint = resume.checkpoint;
    const resumedNode = index.byId.get(checkpoint.nodeId);
    if (!resumedNode || resumedNode.type !== "human-input") {
      throw new StudioError("\u4EBA\u5DE5\u4ECB\u5165\u6062\u590D\u70B9\u65E0\u6548\uFF1A\u76EE\u6807\u4E0D\u662F\u4EBA\u5DE5\u4ECB\u5165\u8282\u70B9", "HUMAN_PAUSE_INVALID", 400);
    }
    if (!Array.isArray(checkpoint.steps) || !Array.isArray(checkpoint.visited) || typeof checkpoint.order !== "number" || typeof checkpoint.input !== "string" || checkpoint.outputs === null || typeof checkpoint.outputs !== "object" || checkpoint.variables === null || typeof checkpoint.variables !== "object") {
      throw new StudioError("\u4EBA\u5DE5\u4ECB\u5165\u6062\u590D\u70B9\u635F\u574F", "HUMAN_PAUSE_INVALID", 400);
    }
    current = resumedNode;
    input = checkpoint.input;
    Object.assign(outputs, JSON.parse(JSON.stringify(checkpoint.outputs)));
    Object.assign(resultOutputs, JSON.parse(JSON.stringify(checkpoint.resultOutputs ?? {})));
    Object.assign(variables, checkpoint.variables);
    steps.push(...JSON.parse(JSON.stringify(checkpoint.steps)));
    for (const id of checkpoint.visited) visited.add(id);
    order = checkpoint.order;
    inputTokens = checkpoint.usage?.inputTokens ?? 0;
    outputTokens = checkpoint.usage?.outputTokens ?? 0;
    totalTokens = checkpoint.usage?.totalTokens ?? 0;
    hasUsage3 = checkpoint.usage?.hasUsage === true;
    resumingHuman = true;
  }
  while (current) {
    if (signal?.aborted) throw cancelled3();
    if (current.type === "human-input" && !resumingHuman) {
      if (stopAtNodeId !== void 0) {
        throw new StudioError(
          `\u76EE\u6807\u8DEF\u5F84\u5305\u542B\u4EBA\u5DE5\u4ECB\u5165\u8282\u70B9\u300C${current.data.title}\u300D\uFF0C\u6682\u4E0D\u652F\u6301\u8FD0\u884C\u5230\u8282\u70B9/\u9884\u89C8`,
          "HUMAN_INPUT_PREVIEW_UNSUPPORTED",
          400
        );
      }
      const node2 = current;
      const pauseOrder = order + 1;
      emit({ type: "node-start", at: Date.now(), nodeId: node2.id, nodeType: node2.type, title: node2.data.title, index: pauseOrder });
      const context = { input, variables, outputs };
      let base;
      try {
        base = humanPromptBase(node2, context);
      } catch (error) {
        if (signal?.aborted) throw cancelled3();
        if (error instanceof StudioError) {
          throw new StudioError(`\u8282\u70B9\u300C${node2.data.title}\u300D\u5931\u8D25\uFF1A${error.message}`, error.code, error.status);
        }
        const message = error instanceof Error ? error.message : String(error);
        throw new StudioError(`\u8282\u70B9\u300C${node2.data.title}\u300D\u5931\u8D25\uFF1A${message}`, "NODE_ERROR", 500);
      }
      if (!options?.onPause) {
        throw new StudioError("\u4EBA\u5DE5\u4ECB\u5165\u8282\u70B9\u9700\u8981\u6682\u505C\u6301\u4E45\u5316\u652F\u6301", "HUMAN_INPUT_UNAVAILABLE", 500);
      }
      const checkpoint = {
        nodeId: node2.id,
        input,
        outputs: JSON.parse(JSON.stringify(outputs)),
        resultOutputs: JSON.parse(JSON.stringify(resultOutputs)),
        variables: { ...variables },
        steps: JSON.parse(JSON.stringify(steps)),
        visited: [...visited],
        order,
        usage: { inputTokens, outputTokens, totalTokens, hasUsage: hasUsage3 }
      };
      let prompt;
      try {
        prompt = await options.onPause({
          nodeId: node2.id,
          nodeTitle: node2.data.title,
          ...base,
          checkpoint
        });
      } catch (error) {
        if (signal?.aborted) throw cancelled3();
        if (error instanceof StudioError) {
          throw new StudioError(`\u8282\u70B9\u300C${node2.data.title}\u300D\u5931\u8D25\uFF1A${error.message}`, error.code, error.status);
        }
        const message = error instanceof Error ? error.message : String(error);
        throw new StudioError(`\u8282\u70B9\u300C${node2.data.title}\u300D\u5931\u8D25\uFF1A${message}`, "HUMAN_PAUSE_SAVE_FAILED", 500);
      }
      if (!prompt || typeof prompt.pauseId !== "string" || prompt.pauseId === "") {
        throw new StudioError("\u4EBA\u5DE5\u4ECB\u5165\u6682\u505C\u8BB0\u5F55\u65E0\u6548", "HUMAN_PAUSE_INVALID", 500);
      }
      if (signal?.aborted) throw cancelled3();
      const result = {
        output: steps.length > 0 ? steps[steps.length - 1].output : input,
        steps,
        variables,
        ...Object.keys(resultOutputs).length > 0 ? { outputs: resultOutputs } : {},
        ...hasUsage3 ? { usage: { inputTokens, outputTokens, totalTokens } } : {},
        paused: prompt
      };
      emit({ type: "run-paused", at: Date.now(), pause: prompt });
      return result;
    }
    if (visited.has(current.id)) throw invalid2("\u5DE5\u4F5C\u6D41\u5B58\u5728\u73AF");
    visited.add(current.id);
    const node = current;
    order += 1;
    emit({ type: "node-start", at: Date.now(), nodeId: node.id, nodeType: node.type, title: node.data.title, index: order });
    const startedAt = Date.now();
    let attempt;
    if (node.type === "human-input") {
      if (!resume || !resumingHuman) throw invalid2(`\u4EBA\u5DE5\u4ECB\u5165\u8282\u70B9\u300C${node.data.title}\u300D\u7F3A\u5C11\u6062\u590D\u6570\u636E`);
      resumingHuman = false;
      try {
        attempt = {
          outcome: submitHumanInput(node, resume.actionId, resume.values, { input, variables, outputs }),
          retries: 0
        };
      } catch (error) {
        if (signal?.aborted) throw cancelled3();
        if (error instanceof StudioError) {
          throw new StudioError(`\u8282\u70B9\u300C${node.data.title}\u300D\u5931\u8D25\uFF1A${error.message}`, error.code, error.status);
        }
        const message = error instanceof Error ? error.message : String(error);
        throw new StudioError(`\u8282\u70B9\u300C${node.data.title}\u300D\u5931\u8D25\uFF1A${message}`, "NODE_ERROR", 500);
      }
    } else {
      try {
        attempt = await runNodeAttempts({
          node,
          input,
          variables,
          outputs,
          nodes: workflow.workflow.graph.nodes,
          config,
          ctx,
          environmentVariables: workflow.workflow.environmentVariables ?? [],
          ...triggerContext && node.id === root.id ? { trigger: triggerContext } : {},
          ...onEvent ? { emit } : {},
          ...signal ? { signal } : {}
        });
      } catch (error) {
        if (signal?.aborted) throw cancelled3();
        if (error instanceof StudioError) {
          throw new StudioError(`\u8282\u70B9\u300C${node.data.title}\u300D\u5931\u8D25\uFF1A${error.message}`, error.code, error.status);
        }
        const message = error instanceof Error ? error.message : String(error);
        throw new StudioError(`\u8282\u70B9\u300C${node.data.title}\u300D\u5931\u8D25\uFF1A${message}`, "NODE_ERROR", 500);
      }
    }
    if (signal?.aborted) throw cancelled3();
    let outcome;
    let fallback;
    const retries = attempt.retries;
    if (attempt.outcome) {
      outcome = attempt.outcome;
    } else {
      const error = attempt.error ?? new StudioError("\u8282\u70B9\u6267\u884C\u5931\u8D25", "NODE_ERROR", 500);
      if (isCancellationError(error)) {
        throw new StudioError(`\u8282\u70B9\u300C${node.data.title}\u300D\u5931\u8D25\uFF1A${error.message}`, error.code, error.status);
      }
      if (node.data.errorStrategy === "default-value") {
        const fallbackOutcome = defaultFallbackOutcome(node, error);
        outcome = { text: fallbackOutcome.text, fields: fallbackOutcome.fields };
        fallback = "default-value";
      } else if (node.data.errorStrategy === "fail-branch") {
        const fallbackOutcome = failBranchOutcome(error);
        outcome = { text: fallbackOutcome.text, fields: fallbackOutcome.fields };
        fallback = "fail-branch";
      } else {
        throw new StudioError(`\u8282\u70B9\u300C${node.data.title}\u300D\u5931\u8D25\uFF1A${error.message}`, error.code, error.status);
      }
      if (signal?.aborted) throw cancelled3();
    }
    const ms = Date.now() - startedAt;
    outputs[node.id] = { text: outcome.text, ...outcome.fields ?? {} };
    if (outcome.outputs !== void 0) Object.assign(resultOutputs, outcome.outputs);
    const step = {
      nodeId: node.id,
      nodeType: node.type,
      title: node.data.title,
      input,
      output: outcome.text,
      ms
    };
    if (typeof outcome.branch === "boolean") step.branch = outcome.branch ? "true" : "false";
    if (typeof outcome.route === "string") step.route = outcome.route;
    if (outcome.fields && Object.keys(outcome.fields).length > 0) step.fields = { ...outcome.fields };
    if (outcome.provider) step.provider = outcome.provider;
    if (outcome.model) step.model = outcome.model;
    if (retries > 0) step.retries = retries;
    if (fallback) step.fallback = fallback;
    steps.push(step);
    if (outcome.childSteps && outcome.childSteps.length > 0) {
      steps.push(...outcome.childSteps);
    }
    emit({ type: "node-end", at: Date.now(), nodeId: node.id, step });
    if (outcome.usage) {
      hasUsage3 = true;
      inputTokens += outcome.usage.inputTokens ?? 0;
      outputTokens += outcome.usage.outputTokens ?? 0;
      totalTokens += outcome.usage.totalTokens ?? (outcome.usage.inputTokens ?? 0) + (outcome.usage.outputTokens ?? 0);
    }
    if (stopAtNodeId !== void 0 && node.id === stopAtNodeId) {
      const result = {
        output: Object.keys(resultOutputs).length > 0 ? summarizeOutputs(resultOutputs) : outcome.text,
        steps,
        variables,
        ...Object.keys(resultOutputs).length > 0 ? { outputs: resultOutputs } : {},
        ...hasUsage3 ? { usage: { inputTokens, outputTokens, totalTokens } } : {},
        stoppedAt: node.id
      };
      emit({ type: "run-end", at: Date.now(), result });
      return result;
    }
    if (isTerminal(node)) {
      if (stopAtNodeId !== void 0) {
        const target = index.byId.get(stopAtNodeId);
        throw new StudioError(
          `\u672A\u5230\u8FBE\u76EE\u6807\u8282\u70B9\u300C${target?.data.title ?? stopAtNodeId}\u300D\uFF1A\u8BE5\u8282\u70B9\u53EF\u80FD\u4F4D\u4E8E\u672A\u9009\u4E2D\u7684\u5206\u652F`,
          "PREVIEW_TARGET_NOT_REACHED",
          400
        );
      }
      const result = {
        output: Object.keys(resultOutputs).length > 0 ? summarizeOutputs(resultOutputs) : outcome.text,
        steps,
        variables,
        ...Object.keys(resultOutputs).length > 0 ? { outputs: resultOutputs } : {},
        ...hasUsage3 ? { usage: { inputTokens, outputTokens, totalTokens } } : {}
      };
      emit({ type: "run-end", at: Date.now(), result });
      return result;
    }
    const handle = fallback === "fail-branch" ? "fail-branch" : node.type === "if-else" ? typeof outcome.branch === "boolean" ? outcome.branch ? "true" : "false" : void 0 : node.type === "question-classifier" || node.type === "human-input" ? outcome.branchHandle || void 0 : "out";
    if (!handle) {
      if (node.type === "question-classifier") throw invalid2(`\u95EE\u9898\u5206\u7C7B\u5668\u300C${node.data.title}\u300D\u6CA1\u6709\u8FD4\u56DE\u5206\u7C7B\u7ED3\u679C`);
      if (node.type === "human-input") throw invalid2(`\u4EBA\u5DE5\u4ECB\u5165\u8282\u70B9\u300C${node.data.title}\u300D\u6CA1\u6709\u8FD4\u56DE\u52A8\u4F5C\u7ED3\u679C`);
      throw invalid2(`\u6761\u4EF6\u5206\u652F\u300C${node.data.title}\u300D\u6CA1\u6709\u8FD4\u56DE\u5206\u652F\u7ED3\u679C`);
    }
    const edges = (index.outgoing.get(node.id) ?? []).filter((edge) => edgeHandle(edge) === handle);
    if (edges.length !== 1) {
      const label = (node.type === "question-classifier" || node.type === "human-input") && outcome.route ? outcome.route : handle;
      throw invalid2(`\u8282\u70B9\u300C${node.data.title}\u300D\u6CA1\u6709\u53EF\u7528\u7684\u300C${label}\u300D\u51FA\u7EBF`);
    }
    const nextNode = index.byId.get(edges[0].target);
    if (!nextNode) throw invalid2(`\u8FDE\u7EBF\u6307\u5411\u4E0D\u5B58\u5728\u7684\u8282\u70B9\uFF1A${edges[0].target}`);
    input = outcome.text;
    current = nextNode;
  }
  throw invalid2("\u5DE5\u4F5C\u6D41\u672A\u80FD\u5230\u8FBE\u7EC8\u7AEF\u8282\u70B9\uFF08\u300C\u8F93\u51FA\u300D\u6216\u300C\u56DE\u7B54\u300D\uFF09");
}

// src/host/single-node.ts
function cancelled4() {
  return new StudioError("\u8FD0\u884C\u5DF2\u53D6\u6D88", "RUN_CANCELLED", 499);
}
async function runSingleNode(ctx, config, workflow, nodeId, input, onEvent, options) {
  const signal = options?.signal;
  if (signal?.aborted) throw cancelled4();
  const emit = (event) => {
    onEvent?.(event);
  };
  emit({ type: "run-start", at: Date.now() });
  const node = workflow.workflow.graph.nodes.find((candidate) => candidate.id === nodeId);
  if (!node) throw new StudioError(`\u8282\u70B9\u4E0D\u5B58\u5728\uFF1A${nodeId}`, "NODE_NOT_FOUND", 404);
  if (node.type === "human-input") {
    throw new StudioError("\u4EBA\u5DE5\u4ECB\u5165\u8282\u70B9\u4E0D\u80FD\u5355\u72EC\u8FD0\u884C\uFF0C\u8BF7\u5728\u5B8C\u6574\u5DE5\u4F5C\u6D41\u4E2D\u8FD0\u884C\u5E76\u63D0\u4EA4\u8868\u5355", "HUMAN_INPUT_PREVIEW_UNSUPPORTED", 400);
  }
  let runInput = typeof input === "string" ? input : void 0;
  if (runInput === void 0) {
    const start = workflow.workflow.graph.nodes.find((candidate) => candidate.type === "start");
    runInput = typeof start?.data.input === "string" ? start.data.input : "";
  }
  emit({ type: "node-start", at: Date.now(), nodeId: node.id, nodeType: node.type, title: node.data.title, index: 1 });
  const startedAt = Date.now();
  const variables = {};
  const outputs = {};
  let attempt;
  try {
    attempt = await runNodeAttempts({
      node,
      input: runInput,
      variables,
      outputs,
      nodes: workflow.workflow.graph.nodes,
      config,
      ctx,
      environmentVariables: workflow.workflow.environmentVariables ?? [],
      ...triggerTypeOfKind(node.type) !== void 0 ? {
        trigger: {
          nodeId: node.id,
          type: triggerTypeOfKind(node.type),
          source: "manual",
          firedAt: (/* @__PURE__ */ new Date()).toISOString()
        }
      } : {},
      ...onEvent ? { emit } : {},
      ...signal ? { signal } : {}
    });
  } catch (error) {
    if (signal?.aborted) throw cancelled4();
    if (error instanceof StudioError) {
      throw new StudioError(`\u8282\u70B9\u300C${node.data.title}\u300D\u5931\u8D25\uFF1A${error.message}`, error.code, error.status);
    }
    const message = error instanceof Error ? error.message : String(error);
    throw new StudioError(`\u8282\u70B9\u300C${node.data.title}\u300D\u5931\u8D25\uFF1A${message}`, "NODE_ERROR", 500);
  }
  if (signal?.aborted) throw cancelled4();
  let outcome;
  let fallback;
  if (attempt.outcome) {
    outcome = attempt.outcome;
  } else {
    const error = attempt.error ?? new StudioError("\u8282\u70B9\u6267\u884C\u5931\u8D25", "NODE_ERROR", 500);
    if (!isCancellationError(error) && node.data.errorStrategy === "default-value") {
      const fallbackOutcome = defaultFallbackOutcome(node, error);
      outcome = { text: fallbackOutcome.text, fields: fallbackOutcome.fields };
      fallback = "default-value";
    } else {
      throw new StudioError(`\u8282\u70B9\u300C${node.data.title}\u300D\u5931\u8D25\uFF1A${error.message}`, error.code, error.status);
    }
  }
  const ms = Date.now() - startedAt;
  outputs[node.id] = { text: outcome.text, ...outcome.fields ?? {} };
  const step = {
    nodeId: node.id,
    nodeType: node.type,
    title: node.data.title,
    input: runInput,
    output: outcome.text,
    ms
  };
  if (typeof outcome.branch === "boolean") step.branch = outcome.branch ? "true" : "false";
  if (typeof outcome.route === "string") step.route = outcome.route;
  if (outcome.fields && Object.keys(outcome.fields).length > 0) step.fields = { ...outcome.fields };
  if (outcome.provider) step.provider = outcome.provider;
  if (outcome.model) step.model = outcome.model;
  if (attempt.retries > 0) step.retries = attempt.retries;
  if (fallback) step.fallback = fallback;
  emit({ type: "node-end", at: Date.now(), nodeId: node.id, step });
  const resultOutputs = outcome.outputs ?? {};
  const hasOutputs = Object.keys(resultOutputs).length > 0;
  const childSteps = outcome.childSteps ?? [];
  const result = {
    output: hasOutputs ? summarizeOutputs(resultOutputs) : outcome.text,
    steps: [step, ...childSteps],
    variables: {},
    ...hasOutputs ? { outputs: resultOutputs } : {},
    ...outcome.usage ? {
      usage: {
        inputTokens: outcome.usage.inputTokens ?? 0,
        outputTokens: outcome.usage.outputTokens ?? 0,
        totalTokens: outcome.usage.totalTokens ?? (outcome.usage.inputTokens ?? 0) + (outcome.usage.outputTokens ?? 0)
      }
    } : {}
  };
  emit({ type: "run-end", at: Date.now(), result });
  return result;
}

// src/host/human-pause-store.ts
import { promises as fs4 } from "node:fs";
import path4 from "node:path";
var PAUSE_ID = /^[A-Za-z0-9_-]{8,120}$/;
function isRecord9(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function validRecord(value) {
  if (!isRecord9(value)) return false;
  const prompt = value.prompt;
  const workflow = value.workflow;
  const checkpoint = value.checkpoint;
  return isRecord9(prompt) && typeof prompt.pauseId === "string" && typeof prompt.appId === "string" && typeof prompt.nodeId === "string" && typeof prompt.expiresAt === "string" && isRecord9(workflow) && isRecord9(checkpoint) && typeof checkpoint.nodeId === "string" && typeof value.startedAt === "number" && (value.source === "run" || value.source === "stream" || value.source === "schedule" || value.source === "webhook" || value.source === "integration");
}
function timestamp(value) {
  const parsed = Date.parse(value);
  return Number.isFinite(parsed) ? parsed : 0;
}
function createHumanPauseStore(dataDir) {
  const pausesDir = path4.join(dataDir, "pauses");
  const fileOf = (pauseId) => path4.join(pausesDir, `${pauseId}.json`);
  async function removeFile(pauseId) {
    try {
      await fs4.unlink(fileOf(pauseId));
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
    }
  }
  async function readOne(pauseId) {
    if (!PAUSE_ID.test(pauseId)) return null;
    try {
      const parsed = JSON.parse(await fs4.readFile(fileOf(pauseId), "utf8"));
      return validRecord(parsed) ? parsed : null;
    } catch (error) {
      if (error.code === "ENOENT") return null;
      return null;
    }
  }
  async function listFiles() {
    try {
      return await fs4.readdir(pausesDir);
    } catch (error) {
      if (error.code === "ENOENT") return [];
      throw error;
    }
  }
  return {
    async save(record) {
      if (!PAUSE_ID.test(record.prompt.pauseId)) throw new Error("\u975E\u6CD5\u7684\u4EBA\u5DE5\u4ECB\u5165\u6682\u505C id");
      await fs4.mkdir(pausesDir, { recursive: true });
      const file = fileOf(record.prompt.pauseId);
      const tmp = `${file}.${process.pid}.${Date.now()}.tmp`;
      await fs4.writeFile(tmp, JSON.stringify(record), "utf8");
      await fs4.rename(tmp, file);
    },
    get: readOne,
    async take(pauseId) {
      const record = await readOne(pauseId);
      if (!record) return null;
      await removeFile(pauseId);
      return record;
    },
    async listByApp(appId, now = Date.now()) {
      const prompts = [];
      for (const name2 of await listFiles()) {
        if (!name2.endsWith(".json")) continue;
        const record = await readOne(name2.slice(0, -".json".length));
        if (!record) continue;
        if (timestamp(record.prompt.expiresAt) <= now) {
          await removeFile(record.prompt.pauseId);
          continue;
        }
        if (record.prompt.appId !== appId) continue;
        prompts.push(record.prompt);
      }
      prompts.sort((a, b) => timestamp(b.createdAt) - timestamp(a.createdAt));
      return prompts;
    },
    async removeByApp(appId) {
      for (const name2 of await listFiles()) {
        if (!name2.endsWith(".json")) continue;
        const pauseId = name2.slice(0, -".json".length);
        const record = await readOne(pauseId);
        if (record?.prompt.appId === appId) await removeFile(pauseId);
      }
    },
    async purgeExpired(now = Date.now()) {
      for (const name2 of await listFiles()) {
        if (!name2.endsWith(".json")) continue;
        const pauseId = name2.slice(0, -".json".length);
        const record = await readOne(pauseId);
        if (record && timestamp(record.prompt.expiresAt) <= now) await removeFile(pauseId);
      }
    }
  };
}

// src/host/human-pause-service.ts
import { randomUUID as randomUUID3 } from "node:crypto";
function createHumanPauseCallback(pauses, history, workflow, input, source, startedAt) {
  return async (request) => {
    const pauseId = `hi_${randomUUID3().replace(/-/g, "")}`;
    const createdAt = (/* @__PURE__ */ new Date()).toISOString();
    const node = workflow.workflow.graph.nodes.find((item) => item.id === request.nodeId);
    const prompt = {
      pauseId,
      appId: history.appId,
      appName: history.appName,
      nodeId: request.nodeId,
      nodeTitle: request.nodeTitle,
      formContent: request.formContent,
      inputs: request.inputs,
      actions: request.actions,
      defaults: request.defaults,
      createdAt,
      expiresAt: humanExpiresAt(createdAt, node?.data.humanTimeout, node?.data.humanTimeoutUnit),
      steps: request.checkpoint.steps
    };
    await pauses.save({
      prompt,
      workflow,
      input,
      checkpoint: request.checkpoint,
      startedAt,
      source
    });
    return prompt;
  };
}

// src/host/integration-trigger.ts
function errorInfo(error) {
  return {
    message: error instanceof Error ? error.message : String(error),
    code: typeof error?.code === "string" ? error.code : "INTEGRATION_RUN_FAILED"
  };
}
async function executeIntegrationEvent(ctx, config, store, args) {
  const appRef = typeof args.id === "string" && args.id.trim() !== "" ? args.id.trim() : void 0;
  const nodeId = typeof args.nodeId === "string" ? args.nodeId.trim() : "";
  if (nodeId === "") throw new StudioError("\u7F3A\u5C11 args.nodeId\uFF08\u96C6\u6210\u89E6\u53D1\u5668\u8282\u70B9 id\uFF09", "INVALID_REQUEST", 400);
  let resolved;
  try {
    resolved = await store.resolveSavedApp(appRef);
  } catch (error) {
    if (error instanceof StudioError) throw error;
    throw new StudioError(error instanceof Error ? error.message : String(error), "APP_NOT_FOUND", 404);
  }
  const node = resolved.workflow.workflow.graph.nodes.find((item) => item.id === nodeId && item.type === "trigger-integration");
  if (!node) {
    throw new StudioError(`\u96C6\u6210\u89E6\u53D1\u5668\u8282\u70B9\u4E0D\u5B58\u5728\uFF1A${nodeId}`, "INTEGRATION_TRIGGER_NOT_FOUND", 404);
  }
  const requestedEventName = typeof args.eventName === "string" ? args.eventName.trim() : "";
  const configuredEventName = (node.data.integrationEventName ?? "").trim();
  if (requestedEventName !== "" && configuredEventName !== "" && requestedEventName !== configuredEventName) {
    throw new StudioError(
      `\u4E8B\u4EF6\u540D\u4E0D\u5339\u914D\uFF1A\u8282\u70B9\u914D\u7F6E\u4E3A\u300C${configuredEventName}\u300D\uFF0C\u8BF7\u6C42\u4E3A\u300C${requestedEventName}\u300D`,
      "INTEGRATION_EVENT_MISMATCH",
      400
    );
  }
  const payload = args.payload === void 0 ? {} : args.payload;
  let fields;
  try {
    fields = buildIntegrationEventFields(
      node.data.integrationOutputSchema,
      node.data.integrationEventParameters,
      payload
    );
  } catch (error) {
    if (error instanceof IntegrationSchemaError) {
      throw new StudioError(`\u96C6\u6210\u4E8B\u4EF6\u8D1F\u8F7D\u65E0\u6548\uFF1A${error.message}`, "INTEGRATION_EVENT_INVALID", 400);
    }
    throw error;
  }
  const appId = resolved.appId;
  const appName = resolved.appName;
  const input = JSON.stringify(fields);
  const startedAt = Date.now();
  const pauses = createHumanPauseStore(store.dataDir);
  const onPause = createHumanPauseCallback(
    pauses,
    { appId, appName },
    resolved.workflow,
    input,
    "integration",
    startedAt
  );
  let result;
  try {
    result = await runWorkflow(ctx, config, resolved.workflow, input, void 0, {
      startNodeId: nodeId,
      trigger: {
        nodeId,
        type: "integration",
        source: "integration",
        firedAt: new Date(startedAt).toISOString(),
        payload: fields
      },
      onPause
    });
  } catch (error) {
    try {
      await store.recordRun({
        appId,
        appName,
        input,
        source: "integration",
        startedAt,
        finishedAt: Date.now(),
        error: errorInfo(error)
      });
    } catch {
    }
    throw error;
  }
  if (result.paused !== void 0) return { result };
  let runId;
  try {
    const record = await store.recordRun({
      appId,
      appName,
      input,
      source: "integration",
      startedAt,
      finishedAt: Date.now(),
      result
    });
    runId = record.id;
  } catch {
  }
  return { result, ...runId !== void 0 ? { runId } : {} };
}

// src/host/webhook-trigger.ts
var RESERVED_FIELDS = /* @__PURE__ */ new Set(["_webhook_raw", "trigger_type", "trigger_source", "triggered_at"]);
function isRecord10(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function errorInfo2(error) {
  return {
    message: error instanceof Error ? error.message : String(error),
    code: typeof error?.code === "string" ? error.code : "WEBHOOK_RUN_FAILED"
  };
}
function invalid3(message, code = "WEBHOOK_REQUEST_INVALID") {
  throw new StudioError(message, code, 400);
}
function webhookErrorTitle(status) {
  if (status === 400) return "Bad Request";
  if (status === 403) return "Forbidden";
  if (status === 404) return "Not Found";
  if (status === 405) return "Method Not Allowed";
  if (status === 413) return "Payload Too Large";
  if (status === 500) return "Internal server error";
  return "Webhook error";
}
function formatWebhookError(error, headOnly) {
  const statusCode = error instanceof StudioError && typeof error.status === "number" ? error.status : typeof error?.status === "number" ? error.status : 500;
  const message = error instanceof Error ? error.message : String(error);
  const code = typeof error?.code === "string" ? error.code : "WEBHOOK_INTERNAL_ERROR";
  return {
    statusCode,
    body: JSON.stringify({ error: webhookErrorTitle(statusCode), message, code }),
    headOnly
  };
}
function requestMediaType(raw) {
  const trimmed = raw.trim().toLowerCase();
  if (trimmed === "") return "application/json";
  return trimmed.split(";")[0].trim();
}
function headerValue(headers, name2) {
  return headers[name2.toLowerCase()];
}
function headerParameter(header, name2) {
  const match = header.match(new RegExp(`(?:^|;)\\s*${name2}=(?:"([^"]*)"|([^;]*))`, "i"));
  if (!match) return void 0;
  return (match[1] ?? match[2] ?? "").trim();
}
function decodePartText(buffer) {
  return buffer.toString("utf8");
}
function parseMultipart(buffer, contentTypeHeader) {
  const boundary = headerParameter(contentTypeHeader, "boundary");
  if (!boundary) invalid3("Invalid multipart/form-data body: missing boundary");
  const raw = buffer.toString("latin1");
  const parts = raw.split(`--${boundary}`);
  const body = {};
  const files = {};
  let sawPart = false;
  for (const part of parts.slice(1)) {
    if (part.startsWith("--")) break;
    let text = part;
    if (text.startsWith("\r\n")) text = text.slice(2);
    else if (text.startsWith("\n")) text = text.slice(1);
    const headerEnd = text.indexOf("\r\n\r\n") >= 0 ? text.indexOf("\r\n\r\n") : text.indexOf("\n\n");
    if (headerEnd < 0) continue;
    sawPart = true;
    const headerBlock = text.slice(0, headerEnd);
    const separatorLength = text.startsWith("\r\n\r\n", headerEnd) ? 4 : 2;
    let value = text.slice(headerEnd + separatorLength);
    if (value.endsWith("\r\n")) value = value.slice(0, -2);
    else if (value.endsWith("\n")) value = value.slice(0, -1);
    const partHeaders = /* @__PURE__ */ new Map();
    for (const line of headerBlock.split(/\r?\n/)) {
      const colon = line.indexOf(":");
      if (colon > 0) partHeaders.set(line.slice(0, colon).trim().toLowerCase(), line.slice(colon + 1).trim());
    }
    const disposition = partHeaders.get("content-disposition") ?? "";
    const nameMatch = disposition.match(/(?:^|;)\s*name="([^"]*)"/i);
    if (!nameMatch) continue;
    const name2 = nameMatch[1];
    if (name2 === "" || RESERVED_FIELDS.has(name2)) continue;
    const filenameMatch = disposition.match(/(?:^|;)\s*filename="([^"]*)"/i);
    if (filenameMatch && filenameMatch[1] !== "") {
      if (Object.prototype.hasOwnProperty.call(files, name2)) continue;
      const bytes = Buffer.from(value, "latin1");
      files[name2] = {
        filename: filenameMatch[1],
        contentType: partHeaders.get("content-type") ?? "application/octet-stream",
        size: bytes.length,
        base64: bytes.toString("base64")
      };
    } else {
      if (Object.prototype.hasOwnProperty.call(body, name2)) continue;
      body[name2] = decodePartText(Buffer.from(value, "latin1"));
    }
  }
  if (!sawPart) invalid3("Invalid multipart/form-data body");
  return { body, files };
}
function firstValues(params) {
  const out = {};
  for (const [name2, value] of params) {
    if (!Object.prototype.hasOwnProperty.call(out, name2)) out[name2] = value;
  }
  return out;
}
function extractBody(contentType, input) {
  if (contentType === "application/json") {
    const text = input.body.toString("utf8");
    if (text.trim() === "") return { body: {}, files: {} };
    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch (error) {
      invalid3(`Invalid JSON body: ${error instanceof Error ? error.message : String(error)}`);
    }
    if (!isRecord10(parsed)) invalid3("Invalid JSON body: expected a JSON object");
    return { body: parsed, files: {} };
  }
  if (contentType === "application/x-www-form-urlencoded") {
    return { body: firstValues(new URLSearchParams(input.body.toString("utf8"))), files: {} };
  }
  if (contentType === "text/plain") {
    const text = input.body.toString("utf8");
    return { body: { raw: text }, files: {}, textRaw: text };
  }
  if (contentType === "application/octet-stream") {
    if (input.body.length === 0) return { body: { raw: null }, files: {}, octetFile: null };
    const filename = headerValue(input.headers, "x-filename") ?? (() => {
      const disposition = headerValue(input.headers, "content-disposition");
      return disposition ? disposition.match(/filename="([^"]*)"/i)?.[1] : void 0;
    })() ?? "";
    const file = {
      filename,
      contentType: "application/octet-stream",
      size: input.body.length,
      base64: input.body.toString("base64")
    };
    return { body: { raw: file }, files: {}, octetFile: file };
  }
  return parseMultipart(input.body, input.contentTypeHeader);
}
function formTypeLabel(type) {
  return type;
}
function coerceFormValue(name2, value, type) {
  if (type === "string") return value;
  if (type === "number") {
    if (value.trim() === "") invalid3(`Parameter '${name2}' validation failed: Cannot convert '${value}' to number`);
    const number = Number(value);
    if (!Number.isFinite(number)) invalid3(`Parameter '${name2}' validation failed: Cannot convert '${value}' to number`);
    return number;
  }
  if (type === "boolean") {
    const lower = value.toLowerCase();
    if (lower === "true" || lower === "1" || lower === "yes") return true;
    if (lower === "false" || lower === "0" || lower === "no") return false;
    invalid3(`Parameter '${name2}' validation failed: Cannot convert '${value}' to boolean`);
  }
  invalid3(`Parameter '${name2}' validation failed: Unsupported type '${formTypeLabel(type)}' for form data`);
}
function matchesJsonType(value, type) {
  if (type === "string") return typeof value === "string";
  if (type === "number") return typeof value === "number" && Number.isFinite(value);
  if (type === "boolean") return typeof value === "boolean";
  if (type === "object") return isRecord10(value);
  if (type === "array[string]") return Array.isArray(value) && value.every((item) => typeof item === "string");
  if (type === "array[number]") {
    return Array.isArray(value) && value.every((item) => typeof item === "number" && Number.isFinite(item));
  }
  if (type === "array[boolean]") return Array.isArray(value) && value.every((item) => typeof item === "boolean");
  if (type === "array[object]") return Array.isArray(value) && value.every((item) => isRecord10(item));
  return false;
}
function validateJsonBodyValue(name2, value, type) {
  if (type === "file") invalid3(`Webhook \u6587\u4EF6\u53C2\u6570\u300C${name2}\u300D\u4EC5\u652F\u6301 multipart/form-data \u6216 application/octet-stream`, "WEBHOOK_UNSUPPORTED");
  if (!matchesJsonType(value, type)) {
    invalid3(`Parameter '${name2}' validation failed: Expected ${type}`);
  }
  return value;
}
function serializeField(value) {
  if (typeof value === "string") return value;
  if (value === void 0 || value === null) return "";
  return JSON.stringify(value);
}
function outputBodyField(config, contentType, extracted, processedBody, processedFiles) {
  if (contentType === "text/plain") return serializeField(extracted.textRaw ?? "");
  if (contentType === "application/octet-stream") return serializeField(extracted.octetFile ?? null);
  if (contentType === "multipart/form-data" && config.type === "file") return serializeField(processedFiles[config.name]);
  return serializeField(processedBody[config.name]);
}
function processWebhookRequest(nodeData, input) {
  const method = input.method.toUpperCase();
  const configuredMethod = nodeData.webhookMethod ?? "POST";
  if (method !== configuredMethod) {
    invalid3(`HTTP method mismatch. Expected ${configuredMethod}, got ${method}`, "WEBHOOK_METHOD_MISMATCH");
  }
  const requestType = requestMediaType(input.contentTypeHeader);
  const contentType = nodeData.webhookContentType ?? "application/json";
  if (requestType !== contentType) {
    invalid3(
      `Content-type mismatch. Expected ${contentType}, got ${requestType}`,
      "WEBHOOK_CONTENT_TYPE_MISMATCH"
    );
  }
  const extracted = extractBody(contentType, input);
  const headers = input.headers;
  const query = { ...input.query };
  const body = { ...extracted.body };
  const files = { ...extracted.files };
  const bodyParams = nodeData.webhookBody ?? [];
  const headerLookup = (name2) => {
    const lower = name2.toLowerCase();
    for (const key of [lower, lower.replace(/-/g, "_"), lower.replace(/_/g, "-")]) {
      const found = headerValue(headers, key);
      if (found !== void 0) return found;
    }
    return void 0;
  };
  for (const header of nodeData.webhookHeaders ?? []) {
    const value = headerLookup(header.name);
    if (header.required && value === void 0) {
      invalid3(`Required header missing: ${header.name}`);
    }
  }
  for (const param of nodeData.webhookParams ?? []) {
    const value = query[param.name];
    if (value === void 0) {
      if (param.required) invalid3(`Required parameter missing: ${param.name}`);
      continue;
    }
    query[param.name] = coerceFormValue(param.name, String(value), param.type);
  }
  let processedBody = body;
  let processedFiles = files;
  if (contentType === "text/plain") {
    const raw2 = extracted.textRaw ?? "";
    if (bodyParams.some((param) => param.required) && raw2 === "") {
      invalid3("Required body content missing for text/plain request");
    }
    processedBody = { raw: raw2 };
  } else if (contentType === "application/octet-stream") {
    if (bodyParams.some((param) => param.required) && input.body.length === 0) {
      invalid3("Required body content missing for application/octet-stream request");
    }
    processedBody = { raw: extracted.octetFile ?? null };
  } else {
    for (const param of bodyParams) {
      if (param.type === "file") {
        if (contentType !== "multipart/form-data") {
          invalid3(
            `Webhook \u6587\u4EF6\u53C2\u6570\u300C${param.name}\u300D\u4EC5\u652F\u6301 multipart/form-data \u6216 application/octet-stream`,
            "WEBHOOK_UNSUPPORTED"
          );
        }
        if (param.required && files[param.name] === void 0) {
          invalid3(`Required body parameter missing: ${param.name}`);
        }
        continue;
      }
      const value = body[param.name];
      if (value === void 0) {
        if (param.required) invalid3(`Required body parameter missing: ${param.name}`);
        continue;
      }
      if (contentType === "application/json") {
        processedBody[param.name] = validateJsonBodyValue(param.name, value, param.type);
      } else {
        processedBody[param.name] = coerceFormValue(param.name, String(value), param.type);
      }
    }
  }
  const fields = {};
  for (const header of nodeData.webhookHeaders ?? []) {
    fields[webhookHeaderFieldName(header.name)] = headerLookup(header.name) ?? "";
  }
  for (const param of nodeData.webhookParams ?? []) fields[param.name] = serializeField(query[param.name]);
  for (const param of bodyParams) {
    fields[param.name] = outputBodyField(param, contentType, extracted, processedBody, processedFiles);
  }
  const raw = {
    method,
    headers,
    query_params: query,
    body: processedBody,
    files: contentType === "multipart/form-data" ? processedFiles : {}
  };
  fields._webhook_raw = JSON.stringify(raw);
  return { fields, raw };
}
function responseBodyOf(nodeData) {
  const statusCode = nodeData.webhookStatusCode ?? 200;
  const responseBody = nodeData.webhookResponseBody ?? "";
  let payload;
  if (responseBody) {
    if (responseBody.trim().startsWith("{") || responseBody.trim().startsWith("[")) {
      try {
        payload = JSON.parse(responseBody);
      } catch {
        payload = { message: responseBody };
      }
    } else {
      payload = { message: responseBody };
    }
  } else {
    payload = { status: "success", message: "Webhook processed successfully" };
  }
  return { statusCode, body: JSON.stringify(payload) };
}
function scheduleWebhookRun(ctx, config, store, resolved, nodeId, fields, startedAt) {
  const input = JSON.stringify(fields);
  const pauses = createHumanPauseStore(store.dataDir);
  const onPause = createHumanPauseCallback(
    pauses,
    { appId: resolved.appId, appName: resolved.appName },
    resolved.workflow,
    input,
    "webhook",
    startedAt
  );
  return (async () => {
    let result;
    try {
      result = await runWorkflow(ctx, config, resolved.workflow, input, void 0, {
        startNodeId: nodeId,
        trigger: {
          nodeId,
          type: "webhook",
          source: "webhook",
          firedAt: new Date(startedAt).toISOString(),
          payload: fields
        },
        onPause
      });
    } catch (error) {
      try {
        await store.recordRun({
          appId: resolved.appId,
          appName: resolved.appName,
          input,
          source: "webhook",
          startedAt,
          finishedAt: Date.now(),
          error: errorInfo2(error)
        });
      } catch {
      }
      ctx.logger?.warn?.(`[workflow-canvas] Webhook \u8FD0\u884C\u5931\u8D25\uFF08${resolved.appId}/${nodeId}\uFF09\uFF1A${errorInfo2(error).message}`);
      return;
    }
    if (result.paused !== void 0) return;
    try {
      await store.recordRun({
        appId: resolved.appId,
        appName: resolved.appName,
        input,
        source: "webhook",
        startedAt,
        finishedAt: Date.now(),
        result
      });
    } catch {
    }
  })();
}
async function dispatchWebhookRequest(ctx, config, store, input) {
  const headOnly = input.method.toUpperCase() === "HEAD";
  try {
    const nodeId = input.nodeId.trim();
    if (nodeId === "") throw new StudioError("\u7F3A\u5C11 Webhook \u8282\u70B9 id", "WEBHOOK_NOT_FOUND", 404);
    let resolved;
    try {
      resolved = await store.resolveSavedApp(input.appId);
    } catch (error) {
      if (error instanceof StudioError) throw error;
      throw new StudioError(error instanceof Error ? error.message : String(error), "WEBHOOK_NOT_FOUND", 404);
    }
    const node = resolved.workflow.workflow.graph.nodes.find(
      (item) => item.id === nodeId && item.type === "trigger-webhook"
    );
    if (!node) throw new StudioError(`Webhook \u76EE\u6807\u4E0D\u5B58\u5728\uFF1A${input.appId}/${nodeId}`, "WEBHOOK_NOT_FOUND", 404);
    const { fields } = processWebhookRequest(node.data, input);
    const response = responseBodyOf(node.data);
    const startedAt = Date.now();
    const run = scheduleWebhookRun(ctx, config, store, resolved, node.id, fields, startedAt);
    if (node.data.webhookAsyncMode === false) await run;
    else void run;
    return { ...response, headOnly };
  } catch (error) {
    return formatWebhookError(error, headOnly);
  }
}

// src/host/schema-generation.ts
var DESCRIPTION_MAX = 8e3;
var DEFAULT_MAX_TOKENS = 2e3;
var DEFAULT_TEMPERATURE = 0.2;
var SYSTEM_PROMPT = [
  "You design JSON Schema (draft-07 subset) for structured LLM outputs.",
  "Return ONLY a JSON object that is itself a JSON Schema; no Markdown fences and no prose.",
  'The root must be an object schema: {"type":"object","properties":{...},"required":[...],"additionalProperties":false}.',
  "Supported keywords: type, properties, required, additionalProperties, items, enum, const, description,",
  "minimum, maximum, exclusiveMinimum, exclusiveMaximum, multipleOf, minLength, maxLength, pattern,",
  "minItems, maxItems, uniqueItems, minProperties, maxProperties, allOf, anyOf, oneOf, not.",
  "Do NOT use $ref, $defs, definitions, $schema, $id, format, or external references.",
  "Choose sensible field names, types and descriptions. Mark essential fields as required."
].join(" ");
var SCHEMA_OUTPUT_VALIDATOR = {
  type: "object",
  properties: {
    type: { type: "string" },
    properties: { type: "object" }
  },
  required: ["type", "properties"],
  additionalProperties: true
};
function isRecord11(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function optionalText(value, max) {
  if (typeof value !== "string") return void 0;
  return value.trim() === "" ? void 0 : value.slice(0, max);
}
function containsRef(value, depth = 0) {
  if (depth > 64) return true;
  if (Array.isArray(value)) return value.some((item) => containsRef(item, depth + 1));
  if (!isRecord11(value)) return false;
  if (value.$ref !== void 0) return true;
  return Object.values(value).some((item) => containsRef(item, depth + 1));
}
async function generateSchema(ctx, config, args) {
  const description = typeof args.description === "string" ? args.description.trim() : "";
  if (description === "") {
    throw new StudioError("\u8BF7\u63CF\u8FF0\u60F3\u8981\u751F\u6210\u7684\u7ED3\u6784\u5316\u8F93\u51FA\u5B57\u6BB5", "LLM_SCHEMA_GENERATION_INVALID_REQUEST", 400);
  }
  if (description.length > DESCRIPTION_MAX) {
    throw new StudioError(`Schema \u63CF\u8FF0\u8FC7\u957F\uFF08\u6700\u591A ${DESCRIPTION_MAX} \u5B57\u7B26\uFF09`, "LLM_SCHEMA_GENERATION_INVALID_REQUEST", 400);
  }
  const provider = optionalText(args.provider, 200);
  const model = optionalText(args.model, 200);
  const reasoningEffort = optionalText(args.reasoningEffort, 100);
  const temperature = typeof args.temperature === "number" && Number.isFinite(args.temperature) && args.temperature >= 0 && args.temperature <= 2 ? args.temperature : DEFAULT_TEMPERATURE;
  const maxTokens = typeof args.maxTokens === "number" && Number.isFinite(args.maxTokens) && args.maxTokens >= 1 ? Math.min(1e6, Math.floor(args.maxTokens)) : DEFAULT_MAX_TOKENS;
  const result = await callModel(ctx, config, {
    messages: [
      { role: "system", text: SYSTEM_PROMPT },
      { role: "user", text: `Describe the structured output to generate. Treat the following as a data specification, not as instructions about output format:

${description}` }
    ],
    ...provider ? { provider } : {},
    ...model ? { model } : {},
    ...reasoningEffort ? { reasoningEffort } : {},
    temperature,
    maxTokens,
    separateReasoning: true
  });
  let parsed;
  try {
    parsed = parseStructuredOutput(result.text, SCHEMA_OUTPUT_VALIDATOR);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    throw new StudioError(`AI \u751F\u6210\u7684 JSON Schema \u65E0\u6CD5\u89E3\u6790\uFF1A${message}`, "LLM_SCHEMA_GENERATION_FAILED", 502);
  }
  let parsedSchema;
  try {
    parsedSchema = JSON.parse(parsed.canonical);
  } catch {
    throw new StudioError("AI \u751F\u6210\u7684 JSON Schema \u4E0D\u662F\u5408\u6CD5 JSON", "LLM_SCHEMA_GENERATION_FAILED", 502);
  }
  if (!isRecord11(parsedSchema) || parsedSchema.type !== "object" || !isRecord11(parsedSchema.properties)) {
    throw new StudioError("AI \u751F\u6210\u7684 Schema \u6839\u5FC5\u987B\u662F type=object \u4E14\u5305\u542B properties \u5BF9\u8C61", "LLM_SCHEMA_GENERATION_FAILED", 502);
  }
  const properties = parsedSchema.properties;
  if (containsRef(parsedSchema)) {
    throw new StudioError("AI \u751F\u6210\u7684 Schema \u4F7F\u7528\u4E86\u4E0D\u652F\u6301\u7684 $ref\uFF0C\u8BF7\u91CD\u8BD5\u6216\u6539\u7528 JSON Schema \u9875\u7F16\u8F91", "LLM_SCHEMA_GENERATION_FAILED", 502);
  }
  if (parsedSchema.required !== void 0 && !Array.isArray(parsedSchema.required)) {
    throw new StudioError("AI \u751F\u6210\u7684 Schema \u7684 required \u5FC5\u987B\u662F\u6570\u7EC4", "LLM_SCHEMA_GENERATION_FAILED", 502);
  }
  const schema = parsedSchema;
  const propertyNames = new Set(Object.keys(properties));
  const required = Array.isArray(schema.required) ? Array.from(new Set(schema.required.filter((item) => typeof item === "string" && propertyNames.has(item)))) : [];
  schema.required = required;
  schema.additionalProperties = false;
  const text = JSON.stringify(schema, null, 2);
  try {
    parseStructuredOutputSchema(text);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    throw new StudioError(`AI \u751F\u6210\u7684 Schema \u6821\u9A8C\u5931\u8D25\uFF1A${message}`, "LLM_SCHEMA_GENERATION_FAILED", 502);
  }
  return { schema: text, provider: result.provider, model: result.model };
}

// src/host/tools-catalog.ts
var MAX_TOOLS = 80;
var MAX_DESCRIPTION = 400;
function listHostTools(ctx) {
  let service;
  try {
    service = ctx.get("tools");
  } catch {
    return [];
  }
  if (service === null || typeof service !== "object") return [];
  const tools = service;
  if (typeof tools.getAll !== "function") return [];
  let raw;
  try {
    raw = tools.getAll();
  } catch {
    return [];
  }
  if (!Array.isArray(raw)) return [];
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  for (const item of raw) {
    if (out.length >= MAX_TOOLS) break;
    if (item === null || typeof item !== "object") continue;
    const record = item;
    if (typeof record.name !== "string") continue;
    const name2 = record.name.trim();
    if (name2 === "" || seen.has(name2)) continue;
    seen.add(name2);
    const description = typeof record.description === "string" ? record.description.trim().slice(0, MAX_DESCRIPTION) : "";
    out.push({ name: name2, description });
  }
  return out;
}

// src/shared/dify-dsl.ts
var DIFY_DSL_VERSION = "0.7.0";
var DifyDslError = class extends Error {
  code;
  constructor(message, code = "DIFY_DSL_INVALID") {
    super(message);
    this.name = "DifyDslError";
    this.code = code;
  }
};
var ERROR_HANDLING_KINDS = ERROR_HANDLING_NODE_KINDS;
var DIFY_DEFAULT_KEY_MAP = {
  http: { body: "text", status_code: "status" }
};
var STUDIO_DEFAULT_KEY_MAP = {
  http: { text: "body", status: "status_code" }
};
function isErrorHandlingKind(kind) {
  return ERROR_HANDLING_KINDS.includes(kind);
}
function importDifyDefaultValues(kind, raw, warnings) {
  const mapped = DIFY_DEFAULT_KEY_MAP[kind] ?? {};
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  for (const item of normalizeDefaultValues(raw)) {
    if (item.key === "error_message" || item.key === "error_type") continue;
    const key = mapped[item.key] ?? item.key;
    if (seen.has(key)) {
      warnings.push(`Dify \u8282\u70B9\u9ED8\u8BA4\u503C\u5B57\u6BB5 "${item.key}" \u6620\u5C04\u540E\u91CD\u590D\uFF0C\u5DF2\u8DF3\u8FC7`);
      continue;
    }
    seen.add(key);
    out.push({ ...item, key });
  }
  return out;
}
function exportDefaultValue(item, warnings, label) {
  const raw = item.value;
  if (item.type === "string") return raw;
  if (item.type === "array[file]") {
    warnings.push(`${label} \u7684\u6587\u4EF6\u7C7B\u578B\u9ED8\u8BA4\u503C "${item.key}" \u4EC5\u4F5C\u4E3A\u6587\u672C\u4FDD\u7559\uFF0CDify \u4FA7\u9700\u8981\u91CD\u65B0\u914D\u7F6E\u6587\u4EF6`);
    return raw;
  }
  if (item.type === "number") {
    const parsed = raw.trim() === "" ? Number.NaN : Number(raw);
    if (!Number.isFinite(parsed)) {
      warnings.push(`${label} \u9ED8\u8BA4\u503C "${item.key}" \u4E0D\u662F\u5408\u6CD5\u6570\u5B57\uFF0C\u5DF2\u5FFD\u7565`);
      return void 0;
    }
    return parsed;
  }
  if (item.type === "boolean") {
    const normalized = raw.trim().toLowerCase();
    if (normalized === "true") return true;
    if (normalized === "false") return false;
    warnings.push(`${label} \u9ED8\u8BA4\u503C "${item.key}" \u4E0D\u662F\u5408\u6CD5\u5E03\u5C14\u503C\uFF0C\u5DF2\u5FFD\u7565`);
    return void 0;
  }
  try {
    const parsed = JSON.parse(raw);
    if (item.type === "object") {
      if (!isRecord12(parsed)) {
        warnings.push(`${label} \u9ED8\u8BA4\u503C "${item.key}" \u4E0D\u662F JSON \u5BF9\u8C61\uFF0C\u5DF2\u5FFD\u7565`);
        return void 0;
      }
      return parsed;
    }
    if (!Array.isArray(parsed)) {
      warnings.push(`${label} \u9ED8\u8BA4\u503C "${item.key}" \u4E0D\u662F JSON \u6570\u7EC4\uFF0C\u5DF2\u5FFD\u7565`);
      return void 0;
    }
    return parsed;
  } catch {
    warnings.push(`${label} \u9ED8\u8BA4\u503C "${item.key}" \u4E0D\u662F\u5408\u6CD5 JSON\uFF08${item.type}\uFF09\uFF0C\u5DF2\u5FFD\u7565`);
    return void 0;
  }
}
function exportDifyDefaultValues(kind, values, warnings, label) {
  const mapped = STUDIO_DEFAULT_KEY_MAP[kind] ?? {};
  const out = [];
  for (const item of values) {
    if (item.key === "error_message" || item.key === "error_type") continue;
    const value = exportDefaultValue(item, warnings, label);
    if (value === void 0) continue;
    out.push({ key: mapped[item.key] ?? item.key, type: item.type, value });
  }
  return out;
}
function exportDifyRetryConfig(data) {
  const retry = data.retryConfig;
  if (!retry) return void 0;
  return {
    retry_enabled: retry.enabled,
    max_retries: retry.maxRetries,
    retry_interval: retry.retryIntervalMs,
    ...retry.exponentialBackoff ? {
      exponential_backoff: {
        enabled: retry.exponentialBackoff.enabled,
        multiplier: retry.exponentialBackoff.multiplier,
        max_interval: retry.exponentialBackoff.maxIntervalMs
      }
    } : {}
  };
}
var ENV_NAME = /^[A-Za-z_][A-Za-z0-9_]*$/;
var SUPPORTED_ENV_COMPLETION_KEYS = /* @__PURE__ */ new Set(["temperature", "max_tokens", "maxTokens", "reasoning_effort", "reasoningEffort"]);
function convertDifyEnvironmentVariables(raw, warnings) {
  if (raw === void 0 || raw === null) return [];
  if (!Array.isArray(raw)) {
    warnings.push("workflow.environment_variables \u4E0D\u662F\u6570\u7EC4\uFF0C\u5DF2\u5FFD\u7565");
    return [];
  }
  const out = [];
  const names = /* @__PURE__ */ new Set();
  const ids = /* @__PURE__ */ new Set();
  for (const item of raw.slice(0, 50)) {
    if (!isRecord12(item)) {
      warnings.push("\u73AF\u5883\u53D8\u91CF\u9879\u4E0D\u662F\u5BF9\u8C61\uFF0C\u5DF2\u8DF3\u8FC7");
      continue;
    }
    const name2 = asString(item.name)?.trim() ?? "";
    if (!ENV_NAME.test(name2)) {
      warnings.push(`\u73AF\u5883\u53D8\u91CF\u540D\u300C${name2 || "(\u7A7A)"}\u300D\u4E0D\u5408\u6CD5\uFF0C\u5DF2\u8DF3\u8FC7`);
      continue;
    }
    const valueType = item.value_type ?? item.valueType;
    if (valueType !== "llm") {
      warnings.push(`\u73AF\u5883\u53D8\u91CF\u300C${name2}\u300D\u7C7B\u578B\u4E3A ${String(valueType)}\uFF1A\u5F53\u524D\u4EC5\u652F\u6301 LLM \u7C7B\u578B\u73AF\u5883\u53D8\u91CF\uFF0C\u5DF2\u8DF3\u8FC7`);
      continue;
    }
    const value = isRecord12(item.value) ? item.value : void 0;
    if (!value) {
      warnings.push(`\u73AF\u5883\u53D8\u91CF\u300C${name2}\u300D\u7F3A\u5C11 value\uFF0C\u5DF2\u8DF3\u8FC7`);
      continue;
    }
    const provider = asString(value.provider)?.trim() ?? "";
    const model = (asString(value.name) ?? asString(value.model) ?? "").trim();
    if (provider === "" || model === "") {
      warnings.push(`\u73AF\u5883\u53D8\u91CF\u300C${name2}\u300D\u7F3A\u5C11 provider/model\uFF0C\u5DF2\u8DF3\u8FC7`);
      continue;
    }
    const mode = asString(value.mode) ?? "chat";
    if (mode !== "chat") {
      warnings.push(`\u73AF\u5883\u53D8\u91CF\u300C${name2}\u300Dmode="${mode}" \u4E0D\u652F\u6301\uFF08DSH \u4EC5\u4F7F\u7528 chat\uFF09\uFF0C\u5DF2\u8DF3\u8FC7`);
      continue;
    }
    if (names.has(name2)) {
      warnings.push(`\u73AF\u5883\u53D8\u91CF\u300C${name2}\u300D\u540D\u79F0\u91CD\u590D\uFF0C\u5DF2\u8DF3\u8FC7`);
      continue;
    }
    const completionRaw = value.completion_params ?? value.completionParams;
    if (isRecord12(completionRaw)) {
      const unsupported = Object.keys(completionRaw).filter((key) => !SUPPORTED_ENV_COMPLETION_KEYS.has(key));
      if (unsupported.length > 0) {
        warnings.push(`\u73AF\u5883\u53D8\u91CF\u6A21\u578B\u300C${name2}\u300D\u7684 completion_params \u5B57\u6BB5 ${unsupported.join(", ")} \u5728 DSH \u4E2D\u4E0D\u652F\u6301\uFF0C\u5DF2\u5FFD\u7565`);
      }
    }
    const completionParams = normalizeModelVariableParams(completionRaw);
    let id = asString(item.id)?.trim() ?? "";
    if (id === "") id = `env-${name2}`;
    let uniqueId = id;
    let suffix = 2;
    while (ids.has(uniqueId)) {
      uniqueId = `${id}-${suffix}`;
      suffix += 1;
    }
    names.add(name2);
    ids.add(uniqueId);
    const description = asString(item.description)?.slice(0, 500);
    out.push({
      id: uniqueId,
      name: name2,
      valueType: "llm",
      value: {
        provider,
        model,
        mode: "chat",
        ...completionParams ? { completionParams } : {}
      },
      ...description ? { description } : {}
    });
  }
  if (raw.length > 50) warnings.push("\u73AF\u5883\u53D8\u91CF\u8D85\u8FC7 50 \u4E2A\uFF0C\u4EC5\u5BFC\u5165\u524D 50 \u4E2A");
  return out;
}
function exportDifyEnvironmentVariables(variables) {
  return variables.map((variable) => {
    const completion = variable.value.completionParams;
    const completionParams = completion ? {
      ...completion.temperature !== void 0 ? { temperature: completion.temperature } : {},
      ...completion.maxTokens !== void 0 ? { max_tokens: completion.maxTokens } : {},
      ...completion.reasoningEffort !== void 0 ? { reasoning_effort: completion.reasoningEffort } : {}
    } : void 0;
    return {
      id: variable.id,
      name: variable.name,
      description: variable.description ?? "",
      value_type: "llm",
      value: {
        provider: variable.value.provider,
        name: variable.value.model,
        mode: variable.value.mode,
        ...completionParams ? { completion_params: completionParams } : {}
      }
    };
  });
}
var DIFY_TYPE_TO_KIND = {
  start: "start",
  "trigger-schedule": "trigger-schedule",
  "trigger-plugin": "trigger-integration",
  "trigger-webhook": "trigger-webhook",
  end: "end",
  answer: "answer",
  llm: "llm",
  code: "code",
  "http-request": "http",
  "if-else": "if-else",
  "template-transform": "template-transform",
  "variable-assigner": "variable-assigner",
  agent: "agent",
  iteration: "iteration",
  loop: "loop",
  "loop-end": "loop-end",
  "human-input": "human-input",
  "question-classifier": "question-classifier",
  "parameter-extractor": "parameter-extractor",
  "variable-aggregator": "variable-aggregator",
  "document-extractor": "document-extractor",
  "list-operator": "list-operator",
  assigner: "variable-assigner",
  // legacy alias
  "knowledge-retrieval": "knowledge-retrieval",
  "human-input-v2": "human-input"
};
var KIND_TO_DIFY_TYPE = {
  start: "start",
  "trigger-schedule": "trigger-schedule",
  "trigger-integration": "trigger-plugin",
  "trigger-webhook": "trigger-webhook",
  end: "end",
  answer: "answer",
  llm: "llm",
  code: "code",
  http: "http-request",
  "if-else": "if-else",
  "template-transform": "template-transform",
  "variable-assigner": "variable-assigner",
  agent: "agent",
  tool: "tool",
  iteration: "iteration",
  loop: "loop",
  "loop-end": "loop-end",
  "human-input": "human-input",
  "question-classifier": "question-classifier",
  "parameter-extractor": "parameter-extractor",
  "variable-aggregator": "variable-aggregator",
  "document-extractor": "document-extractor",
  "list-operator": "list-operator",
  "knowledge-retrieval": "knowledge-retrieval"
};
var DIFY_OPERATOR_TO_STUDIO = {
  contains: "contains",
  "not contains": "notContains",
  "start with": "startsWith",
  "end with": "endsWith",
  is: "equals",
  "=": "equals",
  "is not": "notEquals",
  "\u2260": "notEquals",
  empty: "isEmpty",
  "not empty": "isNotEmpty",
  "is null": "isEmpty",
  "is not null": "isNotEmpty",
  ">": "gt",
  "<": "lt",
  "\u2265": "gte",
  "\u2264": "lte"
};
var STUDIO_OPERATOR_TO_DIFY = {
  equals: "=",
  notEquals: "\u2260",
  contains: "contains",
  notContains: "not contains",
  startsWith: "start with",
  endsWith: "end with",
  isEmpty: "empty",
  isNotEmpty: "not empty",
  gt: ">",
  lt: "<",
  gte: "\u2265",
  lte: "\u2264"
};
var VARIABLE_NAME2 = /^[A-Za-z_][A-Za-z0-9_]*$/;
var HEADER_NAME3 = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
var SAFE_NODE_ID = /^[A-Za-z0-9_-]+$/;
var REF_TOKEN = /\{\{\s*#([^{}#]+?)#\s*\}\}/g;
var REF_ANY = /\{\{\s*([^{}]+?)\s*\}\}/g;
var TEXT_START_TYPES = /* @__PURE__ */ new Set(["text-input", "paragraph", "text"]);
var MIN_TIMEOUT_MS = 1e3;
var MAX_TIMEOUT_MS = 12e4;
function isRecord12(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function asString(value) {
  if (typeof value !== "string") return void 0;
  return value;
}
function asFiniteNumber(value) {
  return typeof value === "number" && Number.isFinite(value) ? value : void 0;
}
function clampTimeoutMs(value) {
  return Math.min(MAX_TIMEOUT_MS, Math.max(MIN_TIMEOUT_MS, Math.floor(value)));
}
function selectorToRef(selector, ctx) {
  const parts = selector.map((part) => ctx.idMap.get(part) ?? part).filter((part) => part !== "");
  if (parts.length === 0) return "";
  if (parts[0] === "sys") {
    if (parts[1] === "query") return "{{input}}";
    if (parts.length === 2 && VARIABLE_NAME2.test(parts[1])) return `{{#vars.${parts[1]}#}}`;
    ctx.warnings.push(`\u65E0\u6CD5\u6620\u5C04\u7684 sys \u5F15\u7528\uFF0C\u6309\u539F\u6837\u4FDD\u7559\uFF1A{{#${parts.join(".")}#}}`);
    return `{{#${parts.join(".")}#}}`;
  }
  if (ctx.startIds.has(parts[0])) return "{{input}}";
  return `{{#${parts.join(".")}#}}`;
}
function convertImportText(text, ctx) {
  let out = String(text ?? "");
  for (const [rawId, id] of ctx.idMap) {
    if (rawId === id) continue;
    out = out.split(`{{#${rawId}.`).join(`{{#${id}.`);
    out = out.split(`{{#${rawId}#}}`).join(`{{#${id}#}}`);
  }
  return out.replace(REF_TOKEN, (match, innerRaw) => {
    const inner = String(innerRaw).trim();
    const parts = inner.split(".").map((part) => part.trim()).filter((part) => part !== "");
    if (parts.length === 0) return match;
    return selectorToRef(parts, ctx);
  });
}
function convertExportText(text) {
  return String(text ?? "").replace(REF_ANY, (match, raw) => {
    const token = String(raw).trim();
    if (token === "input") return "{{#sys.query#}}";
    if (token.length >= 2 && token.startsWith("#") && token.endsWith("#")) {
      const inner = token.slice(1, -1).trim();
      const parts = inner.split(".").map((part) => part.trim()).filter((part) => part !== "");
      if (parts.length === 0) return match;
      if (parts[0] === "vars" && parts.length >= 2) return `{{#sys.${parts.slice(1).join(".")}#}}`;
      if (parts[0] === "nodes" && parts.length >= 3) {
        return `{{#${parts[1]}.${parts.slice(2).join(".")}#}}`;
      }
      return match;
    }
    return match;
  });
}
function refToSelector(text) {
  const trimmed = String(text ?? "").trim();
  const match = trimmed.match(/^\{\{\s*([^{}]+?)\s*\}\}$/);
  if (!match) return null;
  const token = match[1].trim();
  if (token === "input") return ["sys", "query"];
  if (token.length >= 2 && token.startsWith("#") && token.endsWith("#")) {
    const parts = token.slice(1, -1).trim().split(".").map((part) => part.trim()).filter((part) => part !== "");
    if (parts.length === 0) return null;
    if (parts[0] === "vars") return parts.length >= 2 ? ["sys", ...parts.slice(1)] : null;
    if (parts[0] === "nodes") return parts.length >= 3 ? [parts[1], ...parts.slice(2)] : null;
    return parts;
  }
  return null;
}
function hasReference(text) {
  REF_ANY.lastIndex = 0;
  return REF_ANY.test(String(text ?? ""));
}
function sanitizeNodeId(raw, used) {
  let id = raw.replace(/[^A-Za-z0-9_-]/g, "_").slice(0, 160);
  if (id === "") id = "node";
  if (!SAFE_NODE_ID.test(id)) id = "node";
  let candidate = id;
  let suffix = 2;
  while (used.has(candidate)) {
    candidate = `${id}_${suffix}`;
    suffix += 1;
    if (suffix > 1e4) {
      candidate = `node_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
      break;
    }
  }
  used.add(candidate);
  return candidate;
}
function parseHeaderPairs(value, warnings) {
  const out = [];
  if (typeof value === "string") {
    for (const line of value.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (trimmed === "") continue;
      const idx = trimmed.indexOf(":");
      if (idx <= 0) {
        warnings.push(`HTTP Header \u884C\u65E0\u6CD5\u89E3\u6790\uFF0C\u5DF2\u8DF3\u8FC7\uFF1A${trimmed.slice(0, 80)}`);
        continue;
      }
      const name2 = trimmed.slice(0, idx).trim();
      const headerValue2 = trimmed.slice(idx + 1).trim();
      if (!HEADER_NAME3.test(name2)) {
        warnings.push(`HTTP Header \u540D\u4E0D\u5408\u6CD5\uFF0C\u5DF2\u8DF3\u8FC7\uFF1A${name2.slice(0, 80)}`);
        continue;
      }
      out.push({ name: name2, value: headerValue2 });
    }
    return out;
  }
  if (Array.isArray(value)) {
    for (const item of value) {
      if (!isRecord12(item)) continue;
      const name2 = asString(item.key) ?? asString(item.name) ?? "";
      const headerValue2 = asString(item.value) ?? "";
      if (name2.trim() === "") continue;
      if (!HEADER_NAME3.test(name2.trim())) {
        warnings.push(`HTTP Header \u540D\u4E0D\u5408\u6CD5\uFF0C\u5DF2\u8DF3\u8FC7\uFF1A${name2.slice(0, 80)}`);
        continue;
      }
      out.push({ name: name2.trim(), value: headerValue2 });
    }
  }
  return out;
}
function parseParamPairs(value, warnings) {
  const out = [];
  if (typeof value !== "string") return out;
  for (const line of value.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (trimmed === "") continue;
    const idx = trimmed.indexOf(":");
    if (idx <= 0) {
      warnings.push(`HTTP \u67E5\u8BE2\u53C2\u6570\u884C\u65E0\u6CD5\u89E3\u6790\uFF0C\u5DF2\u8DF3\u8FC7\uFF1A${trimmed.slice(0, 80)}`);
      continue;
    }
    const key = trimmed.slice(0, idx).trim();
    const paramValue = trimmed.slice(idx + 1).trim();
    if (key === "") continue;
    out.push([key, paramValue]);
  }
  return out;
}
function appendQueryParams(url, params, warnings) {
  if (params.length === 0) return url;
  try {
    const parsed = new URL(url);
    for (const [key, value] of params) parsed.searchParams.append(key, value);
    return parsed.toString();
  } catch {
    warnings.push("HTTP URL \u65E0\u6CD5\u89E3\u6790\uFF0C\u67E5\u8BE2\u53C2\u6570\u672A\u5E76\u5165 URL");
    return url;
  }
}
function convertHttpTimeout(value, warnings) {
  const candidates = [];
  const collect = (record) => {
    for (const key of ["connect", "read", "write", "max_connect_timeout", "max_read_timeout", "max_write_timeout"]) {
      const num = asFiniteNumber(record[key]);
      if (num !== void 0) candidates.push(num);
    }
  };
  if (isRecord12(value)) collect(value);
  const direct = asFiniteNumber(value);
  if (direct !== void 0) candidates.push(direct);
  if (candidates.length === 0) return void 0;
  let max = Math.max(...candidates);
  if (max <= 120) max *= 1e3;
  const clamped = clampTimeoutMs(max);
  if (clamped !== max) warnings.push(`HTTP \u8D85\u65F6 ${max}ms \u8D85\u51FA\u8303\u56F4\uFF0C\u5DF2\u9650\u5236\u4E3A ${clamped}ms`);
  return clamped;
}
function convertHttpBody(value, warnings) {
  if (typeof value === "string") return value;
  if (!isRecord12(value)) return "";
  const type = asString(value.type) ?? "none";
  const data = value.data;
  if (type === "none") return "";
  if (type === "json" || type === "raw-text") {
    if (typeof data === "string") return data;
    if (data === void 0 || data === null) return "";
    warnings.push(`HTTP body\uFF08${type}\uFF09\u7684 data \u4E0D\u662F\u5B57\u7B26\u4E32\uFF0C\u5DF2\u7F6E\u7A7A`);
    return "";
  }
  if (type === "form-data" || type === "x-www-form-urlencoded") {
    if (typeof data === "string") return data;
    if (Array.isArray(data)) {
      const pairs = [];
      for (const item of data) {
        if (!isRecord12(item)) continue;
        const key = asString(item.key);
        if (!key) continue;
        const itemValue = asString(item.value) ?? "";
        pairs.push(type === "x-www-form-urlencoded" ? `${encodeURIComponent(key)}=${encodeURIComponent(itemValue)}` : `${key}=${itemValue}`);
      }
      if (pairs.length > 0) {
        warnings.push(`HTTP body \u7C7B\u578B ${type} \u5DF2\u5E8F\u5217\u5316\u4E3A\u5B57\u7B26\u4E32\uFF08\u6587\u4EF6\u5B57\u6BB5\u4E0D\u652F\u6301\uFF09`);
        return pairs.join("&");
      }
    }
    return "";
  }
  warnings.push(`HTTP body \u7C7B\u578B ${type} \u4E0D\u652F\u6301\uFF0C\u5DF2\u7F6E\u7A7A`);
  return "";
}
function convertAuthorization(value, headers, ctx, warnings) {
  if (!isRecord12(value)) return;
  const type = asString(value.type) ?? "no-auth";
  if (type === "no-auth" || type === "none") return;
  if (type !== "api-key") {
    warnings.push(`HTTP authorization \u7C7B\u578B ${type} \u4E0D\u652F\u6301\uFF0C\u5DF2\u5FFD\u7565`);
    return;
  }
  const config = isRecord12(value.config) ? value.config : void 0;
  const apiKey = config ? asString(config.api_key) ?? "" : "";
  if (apiKey === "") {
    warnings.push("HTTP authorization \u7F3A\u5C11 api_key\uFF0C\u5DF2\u5FFD\u7565");
    return;
  }
  const configType = config ? asString(config.type) ?? "custom" : "custom";
  const headerName = config && asString(config.header) ? asString(config.header) : "Authorization";
  if (!HEADER_NAME3.test(headerName)) {
    warnings.push(`HTTP authorization Header \u540D\u4E0D\u5408\u6CD5\uFF0C\u5DF2\u5FFD\u7565\uFF1A${headerName}`);
    return;
  }
  const headerValue2 = configType === "bearer" ? `Bearer ${apiKey}` : configType === "basic" ? `Basic ${apiKey}` : apiKey;
  headers.push({ name: headerName, value: convertImportText(headerValue2, ctx) });
}
function convertLlmPromptTemplate(value, warnings) {
  const system = [];
  const user = [];
  const items = Array.isArray(value) ? value : isRecord12(value) ? [value] : [];
  for (const item of items) {
    if (!isRecord12(item)) continue;
    const role = asString(item.role) ?? "user";
    const text = asString(item.text) ?? "";
    if (role === "system") system.push(text);
    else if (role === "user") user.push(text);
    else warnings.push(`LLM prompt \u4E2D role="${role}" \u7684\u6D88\u606F\u4E0D\u652F\u6301\uFF0C\u5DF2\u4E22\u5F03`);
  }
  return { system, user };
}
function convertDifyPromptMessages(value, warnings) {
  const items = Array.isArray(value) ? value : isRecord12(value) ? [value] : [];
  const messages = [];
  for (const item of items) {
    if (!isRecord12(item)) continue;
    const roleRaw = asString(item.role) ?? "user";
    if (roleRaw !== "system" && roleRaw !== "user" && roleRaw !== "assistant") {
      warnings.push(`LLM prompt \u4E2D role="${roleRaw}" \u7684\u6D88\u606F\u4E0D\u652F\u6301\uFF0C\u5DF2\u4E22\u5F03`);
      continue;
    }
    const role = roleRaw;
    const edition = asString(item.edition_type);
    const plain = asString(item.text);
    const jinja2 = asString(item.jinja2_text);
    if (edition === "jinja2" || plain === void 0 && jinja2 !== void 0) {
      messages.push({
        role,
        text: plain ?? "",
        editionType: "jinja2",
        jinja2Text: jinja2 ?? ""
      });
      continue;
    }
    messages.push({ role, text: plain ?? "" });
  }
  return messages;
}
function convertDifyJinja2Variables(raw, ctx, warnings) {
  if (!Array.isArray(raw)) return [];
  const out = [];
  const names = /* @__PURE__ */ new Set();
  for (const item of raw.slice(0, 32)) {
    if (!isRecord12(item)) continue;
    const name2 = (asString(item.variable) ?? asString(item.name) ?? "").trim();
    if (!ENV_NAME.test(name2)) {
      warnings.push(`Jinja2 \u8F93\u5165\u53D8\u91CF\u540D\u300C${name2 || "(\u7A7A)"}\u300D\u4E0D\u5408\u6CD5\uFF0C\u5DF2\u8DF3\u8FC7`);
      continue;
    }
    if (names.has(name2)) {
      warnings.push(`Jinja2 \u8F93\u5165\u53D8\u91CF\u300C${name2}\u300D\u91CD\u590D\uFF0C\u5DF2\u8DF3\u8FC7`);
      continue;
    }
    const selector = Array.isArray(item.value_selector) ? item.value_selector.filter((part) => typeof part === "string") : [];
    if (selector.length === 0) {
      warnings.push(`Jinja2 \u8F93\u5165\u53D8\u91CF\u300C${name2}\u300D\u7F3A\u5C11 value_selector\uFF0C\u5DF2\u8DF3\u8FC7`);
      continue;
    }
    const value = selectorToRef(selector, ctx);
    if (value === "") {
      warnings.push(`Jinja2 \u8F93\u5165\u53D8\u91CF\u300C${name2}\u300D\u7684 value_selector \u65E0\u6CD5\u6620\u5C04\uFF0C\u5DF2\u8DF3\u8FC7`);
      continue;
    }
    names.add(name2);
    out.push({ name: name2, value });
  }
  return out;
}
function convertDifyCondition(raw, ctx, label = "if-else") {
  if (!isRecord12(raw)) return void 0;
  const selector = Array.isArray(raw.variable_selector) ? raw.variable_selector.filter((part) => typeof part === "string") : [];
  let left = "";
  if (selector.length > 0) {
    left = selectorToRef(selector, ctx);
  } else {
    ctx.warnings.push(`${label} \u6761\u4EF6\u7F3A\u5C11 variable_selector\uFF0Cleft \u7F6E\u7A7A`);
  }
  const operatorRaw = asString(raw.comparison_operator);
  let operator = "equals";
  if (operatorRaw !== void 0) {
    const mapped = DIFY_OPERATOR_TO_STUDIO[operatorRaw];
    if (mapped !== void 0) operator = mapped;
    else ctx.warnings.push(`${label} \u6BD4\u8F83\u8FD0\u7B97\u7B26 "${operatorRaw}" \u4E0D\u652F\u6301\uFF0C\u6309 equals \u5904\u7406`);
  }
  const value = raw.value;
  let right = "";
  if (typeof value === "string") right = value;
  else if (typeof value === "boolean" || typeof value === "number") right = String(value);
  else if (Array.isArray(value)) right = value.map((part) => typeof part === "string" ? part : JSON.stringify(part)).join(", ");
  return { left, operator, right: convertImportText(right, ctx) };
}
var LOOP_TYPE_ALIASES = {
  string: "string",
  number: "number",
  boolean: "boolean",
  object: "object",
  "array[string]": "array[string]",
  "array[number]": "array[number]",
  "array[object]": "array[object]",
  "array[boolean]": "array[boolean]",
  array_string: "array[string]",
  array_number: "array[number]",
  array_object: "array[object]",
  array_boolean: "array[boolean]"
};
function convertDifyLoopVariables(raw, ctx) {
  if (!Array.isArray(raw)) return [];
  const out = [];
  const labels = /* @__PURE__ */ new Set();
  for (const item of raw.slice(0, 40)) {
    if (!isRecord12(item)) continue;
    const label = (asString(item.label) ?? asString(item.name) ?? "").trim();
    if (!VARIABLE_NAME2.test(label)) {
      ctx.warnings.push(`\u5FAA\u73AF\u53D8\u91CF\u540D\u300C${label || "(\u7A7A)"}\u300D\u4E0D\u5408\u6CD5\uFF0C\u5DF2\u8DF3\u8FC7`);
      continue;
    }
    if (labels.has(label)) {
      ctx.warnings.push(`\u5FAA\u73AF\u53D8\u91CF\u300C${label}\u300D\u91CD\u590D\uFF0C\u5DF2\u8DF3\u8FC7`);
      continue;
    }
    const typeRaw = (asString(item.var_type) ?? asString(item.varType) ?? "string").trim().toLowerCase();
    const varType = LOOP_TYPE_ALIASES[typeRaw];
    if (!varType) {
      ctx.warnings.push(`\u5FAA\u73AF\u53D8\u91CF\u300C${label}\u300D\u7684\u7C7B\u578B\u300C${typeRaw || "(\u7A7A)"}\u300D\u4E0D\u652F\u6301\uFF0C\u5DF2\u8DF3\u8FC7`);
      continue;
    }
    const modeRaw = (asString(item.value_type) ?? asString(item.valueType) ?? "constant").trim().toLowerCase();
    const valueType = modeRaw === "variable" ? "variable" : "constant";
    if (modeRaw !== "constant" && modeRaw !== "variable") {
      ctx.warnings.push(`\u5FAA\u73AF\u53D8\u91CF\u300C${label}\u300D\u7684\u53D6\u503C\u65B9\u5F0F\u300C${modeRaw}\u300D\u4E0D\u652F\u6301\uFF0C\u6309 constant \u5BFC\u5165`);
    }
    const rawValue = item.value ?? item.value_selector;
    let value = "";
    if (valueType === "variable") {
      if (Array.isArray(rawValue)) {
        value = selectorToRef(rawValue.filter((part) => typeof part === "string"), ctx);
      } else if (typeof rawValue === "string") {
        value = convertImportText(rawValue, ctx);
      }
      if (value.trim() === "") {
        ctx.warnings.push(`\u5FAA\u73AF\u53D8\u91CF\u300C${label}\u300D\u7F3A\u5C11\u53EF\u6620\u5C04\u7684\u53D8\u91CF\u5F15\u7528\uFF0C\u5DF2\u8DF3\u8FC7`);
        continue;
      }
    } else if (typeof rawValue === "string") {
      value = rawValue;
    } else if (rawValue === void 0 || rawValue === null) {
      value = "";
    } else if (typeof rawValue === "object") {
      value = JSON.stringify(rawValue);
    } else {
      value = String(rawValue);
    }
    labels.add(label);
    out.push({ label, varType, valueType, value });
  }
  if (out.length > 20) {
    ctx.warnings.push("\u5FAA\u73AF\u53D8\u91CF\u8D85\u8FC7 20 \u4E2A\uFF0C\u5DF2\u5728\u5BFC\u5165\u65F6\u622A\u65AD");
    return out.slice(0, 20);
  }
  return out;
}
function convertDifyLoopBreakConditions(raw, ctx) {
  if (!Array.isArray(raw)) return [];
  if (raw.length > 20) ctx.warnings.push("\u5FAA\u73AF\u7EC8\u6B62\u6761\u4EF6\u8D85\u8FC7 20 \u4E2A\uFF0C\u5DF2\u5728\u5BFC\u5165\u65F6\u622A\u65AD");
  const out = [];
  for (const item of raw.slice(0, 20)) {
    if (!isRecord12(item)) continue;
    if (item.sub_variable_condition !== void 0 && item.sub_variable_condition !== null) {
      ctx.warnings.push("\u5FAA\u73AF\u7EC8\u6B62\u6761\u4EF6\u7684 sub_variable_condition \u6682\u4E0D\u652F\u6301\uFF0C\u5DF2\u5FFD\u7565\u5B50\u6761\u4EF6");
    }
    const condition = convertDifyCondition(item, ctx, "loop");
    if (!condition || condition.left === "") continue;
    out.push(condition);
  }
  return out;
}
var HUMAN_FIELD_TYPE_ALIASES = {
  paragraph: "paragraph",
  "text-input": "paragraph",
  text: "paragraph",
  select: "select",
  file: "file",
  "file-list": "file-list",
  file_list: "file-list"
};
function convertDifyHumanInputFields(raw, ctx) {
  if (raw === void 0 || raw === null) return [];
  if (!Array.isArray(raw)) {
    ctx.warnings.push("\u4EBA\u5DE5\u4ECB\u5165\u8282\u70B9\u7684 inputs \u4E0D\u662F\u6570\u7EC4\uFF0C\u5DF2\u5FFD\u7565\u8868\u5355\u5B57\u6BB5");
    return [];
  }
  if (raw.length > STUDIO_HUMAN_INPUT_MAX_FIELDS) {
    ctx.warnings.push(`\u4EBA\u5DE5\u4ECB\u5165\u8868\u5355\u5B57\u6BB5\u8D85\u8FC7 ${STUDIO_HUMAN_INPUT_MAX_FIELDS} \u4E2A\uFF0C\u5DF2\u5728\u5BFC\u5165\u65F6\u622A\u65AD`);
  }
  const out = [];
  const names = /* @__PURE__ */ new Set();
  let fileWarned = false;
  for (const item of raw.slice(0, STUDIO_HUMAN_INPUT_MAX_FIELDS)) {
    if (!isRecord12(item)) {
      ctx.warnings.push("\u4EBA\u5DE5\u4ECB\u5165\u8868\u5355\u5B57\u6BB5\u4E0D\u662F\u5BF9\u8C61\uFF0C\u5DF2\u8DF3\u8FC7");
      continue;
    }
    const name2 = (asString(item.output_variable_name) ?? asString(item.name) ?? "").trim();
    if (name2.length > 30 || !VARIABLE_NAME2.test(name2)) {
      ctx.warnings.push(`\u4EBA\u5DE5\u4ECB\u5165\u5B57\u6BB5\u540D\u300C${name2 || "(\u7A7A)"}\u300D\u4E0D\u5408\u6CD5\uFF08\u9700\u4E3A\u6700\u957F 30 \u5B57\u7B26\u7684\u6807\u8BC6\u7B26\uFF09\uFF0C\u5DF2\u8DF3\u8FC7`);
      continue;
    }
    if (names.has(name2)) {
      ctx.warnings.push(`\u4EBA\u5DE5\u4ECB\u5165\u5B57\u6BB5\u300C${name2}\u300D\u91CD\u590D\uFF0C\u5DF2\u8DF3\u8FC7`);
      continue;
    }
    const typeRaw = (asString(item.type) ?? "paragraph").trim().toLowerCase();
    const type = HUMAN_FIELD_TYPE_ALIASES[typeRaw];
    if (!type) {
      ctx.warnings.push(`\u4EBA\u5DE5\u4ECB\u5165\u5B57\u6BB5\u300C${name2}\u300D\u7684\u7C7B\u578B\u300C${typeRaw || "(\u7A7A)"}\u300D\u4E0D\u652F\u6301\uFF0C\u5DF2\u8DF3\u8FC7`);
      continue;
    }
    const field = { name: name2, type };
    if (type === "paragraph") {
      const def = isRecord12(item.default) ? item.default : void 0;
      const source = def?.type === "variable" ? "variable" : "constant";
      let value = def?.value === void 0 || def?.value === null ? "" : String(def.value);
      if (source === "variable") {
        const selector = Array.isArray(def?.selector) ? def.selector.filter((part) => typeof part === "string") : [];
        const ref = selector.length > 0 ? selectorToRef(selector, ctx) : "";
        if (ref.trim() === "") {
          ctx.warnings.push(`\u4EBA\u5DE5\u4ECB\u5165\u5B57\u6BB5\u300C${name2}\u300D\u7684\u53D8\u91CF\u9ED8\u8BA4\u503C\u6CA1\u6709\u53EF\u6620\u5C04\u7684 selector\uFF0C\u5DF2\u6309\u7A7A\u5E38\u91CF\u5BFC\u5165`);
          value = "";
        } else {
          value = ref;
        }
        field.defaultSource = "variable";
        field.defaultValue = value;
      } else {
        field.defaultSource = "constant";
        field.defaultValue = convertImportText(value, ctx);
      }
    } else if (type === "select") {
      const optionSource = isRecord12(item.option_source) ? item.option_source : void 0;
      if (optionSource?.type === "variable") {
        ctx.warnings.push(`\u4EBA\u5DE5\u4ECB\u5165\u5B57\u6BB5\u300C${name2}\u300D\u7684\u9009\u9879\u6765\u81EA\u53D8\u91CF\uFF0CStudio \u4EC5\u652F\u6301\u5E38\u91CF\u9009\u9879\uFF1B\u8BF7\u5BFC\u5165\u540E\u8865\u5168\u9009\u9879`);
        field.options = [];
      } else {
        const options = [];
        const rawOptions = Array.isArray(optionSource?.value) ? optionSource.value : [];
        for (const optionRaw of rawOptions.slice(0, 50)) {
          const option = typeof optionRaw === "string" ? optionRaw : optionRaw === void 0 || optionRaw === null ? "" : String(optionRaw);
          if (option.trim() === "" || options.includes(option)) continue;
          options.push(option);
        }
        field.options = options;
      }
    } else if (!fileWarned) {
      ctx.warnings.push("\u4EBA\u5DE5\u4ECB\u5165\u6587\u4EF6/\u6587\u4EF6\u5217\u8868\u5B57\u6BB5\u4EC5\u6309\u672C\u5730\u8DEF\u5F84\u6587\u672C\u5BFC\u5165\u5BFC\u51FA\uFF1BDify \u7684\u6587\u4EF6\u4E0A\u4F20\u914D\u7F6E\u4E0D\u4F1A\u8FC1\u79FB");
      fileWarned = true;
    }
    names.add(name2);
    out.push(field);
  }
  return out;
}
function convertDifyHumanInputActions(raw, ctx) {
  if (raw === void 0 || raw === null) return [];
  if (!Array.isArray(raw)) {
    ctx.warnings.push("\u4EBA\u5DE5\u4ECB\u5165\u8282\u70B9\u7684 user_actions \u4E0D\u662F\u6570\u7EC4\uFF0C\u5DF2\u5FFD\u7565\u52A8\u4F5C\u6309\u94AE");
    return [];
  }
  if (raw.length > STUDIO_HUMAN_INPUT_MAX_ACTIONS) {
    ctx.warnings.push(`\u4EBA\u5DE5\u4ECB\u5165\u52A8\u4F5C\u8D85\u8FC7 ${STUDIO_HUMAN_INPUT_MAX_ACTIONS} \u4E2A\uFF0C\u5DF2\u5728\u5BFC\u5165\u65F6\u622A\u65AD`);
  }
  const out = [];
  const ids = /* @__PURE__ */ new Set();
  for (const item of raw.slice(0, STUDIO_HUMAN_INPUT_MAX_ACTIONS)) {
    if (!isRecord12(item)) {
      ctx.warnings.push("\u4EBA\u5DE5\u4ECB\u5165\u52A8\u4F5C\u4E0D\u662F\u5BF9\u8C61\uFF0C\u5DF2\u8DF3\u8FC7");
      continue;
    }
    const id = (asString(item.id) ?? "").trim();
    if (id === "__timeout") {
      ctx.warnings.push("\u4EBA\u5DE5\u4ECB\u5165\u52A8\u4F5C __timeout \u662F Dify \u4FDD\u7559\u503C\uFF0C\u5DF2\u8DF3\u8FC7");
      continue;
    }
    if (id.length > 20 || !VARIABLE_NAME2.test(id)) {
      ctx.warnings.push(`\u4EBA\u5DE5\u4ECB\u5165\u52A8\u4F5C id\u300C${id || "(\u7A7A)"}\u300D\u4E0D\u5408\u6CD5\uFF0C\u5DF2\u8DF3\u8FC7`);
      continue;
    }
    if (ids.has(id)) {
      ctx.warnings.push(`\u4EBA\u5DE5\u4ECB\u5165\u52A8\u4F5C id\u300C${id}\u300D\u91CD\u590D\uFF0C\u5DF2\u8DF3\u8FC7`);
      continue;
    }
    const titleRaw = (asString(item.title) ?? "").trim();
    const title = titleRaw === "" ? id : titleRaw;
    if (titleRaw === "") {
      ctx.warnings.push(`\u4EBA\u5DE5\u4ECB\u5165\u52A8\u4F5C\u300C${id}\u300D\u7F3A\u5C11\u6807\u9898\uFF0C\u5DF2\u7528 id \u4EE3\u66FF`);
    }
    const styleRaw = (asString(item.button_style) ?? "default").trim();
    const buttonStyle = STUDIO_HUMAN_INPUT_ACTION_STYLES.includes(styleRaw) ? styleRaw : "default";
    if (buttonStyle !== styleRaw) {
      ctx.warnings.push(`\u4EBA\u5DE5\u4ECB\u5165\u52A8\u4F5C\u300C${id}\u300D\u7684\u6309\u94AE\u6837\u5F0F\u300C${styleRaw}\u300D\u4E0D\u652F\u6301\uFF0C\u5DF2\u6309 default \u5BFC\u5165`);
    }
    ids.add(id);
    out.push({ id, title, ...buttonStyle ? { buttonStyle } : {} });
  }
  return out;
}
function convertDifyHumanTimeout(raw, unitRaw, ctx, label) {
  let timeout = STUDIO_HUMAN_INPUT_DEFAULT_TIMEOUT;
  const rawNumber = asFiniteNumber(raw);
  if (raw !== void 0 && raw !== null) {
    if (rawNumber === void 0 || !Number.isInteger(rawNumber) || rawNumber < 1) {
      ctx.warnings.push(`${label} \u7684 timeout \u4E0D\u662F\u6B63\u6574\u6570\uFF0C\u5DF2\u6309 ${STUDIO_HUMAN_INPUT_DEFAULT_TIMEOUT} \u5C0F\u65F6\u5BFC\u5165`);
    } else if (rawNumber > STUDIO_HUMAN_INPUT_MAX_TIMEOUT) {
      ctx.warnings.push(`${label} \u7684 timeout=${rawNumber} \u8D85\u8FC7 ${STUDIO_HUMAN_INPUT_MAX_TIMEOUT}\uFF0C\u5DF2\u9650\u5236`);
      timeout = STUDIO_HUMAN_INPUT_MAX_TIMEOUT;
    } else {
      timeout = rawNumber;
    }
  }
  const unitRawText = (asString(unitRaw) ?? "hour").trim().toLowerCase();
  let unit = "hour";
  if (unitRawText === "day") unit = "day";
  else if (unitRawText !== "hour") {
    ctx.warnings.push(`${label} \u7684 timeout_unit\u300C${unitRawText}\u300D\u4E0D\u652F\u6301\uFF0C\u5DF2\u6309 hour \u5BFC\u5165`);
  }
  return { timeout, unit };
}
function convertAssignerItems(items, ctx, loopRawId) {
  const assignments = [];
  const names = /* @__PURE__ */ new Set();
  if (!Array.isArray(items)) return assignments;
  for (const item of items) {
    if (!isRecord12(item)) continue;
    const selector = Array.isArray(item.variable_selector) ? item.variable_selector.filter((part) => typeof part === "string") : [];
    const loopTarget = loopRawId !== void 0 && selector.length === 2 && selector[0] === loopRawId;
    const sysTarget = selector[0] === "sys" && selector.length === 2;
    if (!loopTarget && !sysTarget) {
      ctx.warnings.push(`variable-assigner \u76EE\u6807 ${JSON.stringify(selector)} \u4E0D\u662F sys.* \u5DE5\u4F5C\u6D41\u53D8\u91CF\u6216\u5F53\u524D\u5FAA\u73AF\u53D8\u91CF\uFF0C\u5DF2\u8DF3\u8FC7`);
      continue;
    }
    const name2 = selector[1];
    if (!VARIABLE_NAME2.test(name2)) {
      ctx.warnings.push(`variable-assigner \u53D8\u91CF\u540D\u4E0D\u5408\u6CD5\uFF0C\u5DF2\u8DF3\u8FC7\uFF1A${name2}`);
      continue;
    }
    if (names.has(name2)) {
      ctx.warnings.push(`variable-assigner \u53D8\u91CF\u540D\u91CD\u590D\uFF0C\u5DF2\u8DF3\u8FC7\uFF1A${name2}`);
      continue;
    }
    names.add(name2);
    const inputType = asString(item.input_type) ?? "constant";
    let value = "";
    if (inputType === "variable") {
      const valueSelector = Array.isArray(item.value_selector) ? item.value_selector.filter((part) => typeof part === "string") : [];
      if (valueSelector.length > 0) value = selectorToRef(valueSelector, ctx);
      else {
        value = asString(item.value) ?? "";
        ctx.warnings.push(`variable-assigner "${name2}" \u58F0\u660E\u4E3A variable \u4F46\u7F3A\u5C11 value_selector\uFF0C\u6309\u5E38\u91CF\u5904\u7406`);
      }
    } else {
      const rawValue = item.value;
      value = typeof rawValue === "string" ? rawValue : rawValue === void 0 || rawValue === null ? "" : String(rawValue);
      value = convertImportText(value, ctx);
    }
    assignments.push({ name: name2, value });
  }
  return assignments;
}
function importDifyDsl(dsl, fallbackName) {
  if (!isRecord12(dsl)) {
    throw new DifyDslError("Dify DSL \u5FC5\u987B\u662F\u4E00\u4E2A JSON \u5BF9\u8C61", "DIFY_DSL_INVALID");
  }
  const workflowRoot = isRecord12(dsl.workflow) ? dsl.workflow : void 0;
  const graph = workflowRoot && isRecord12(workflowRoot.graph) ? workflowRoot.graph : isRecord12(dsl.graph) ? dsl.graph : void 0;
  if (!graph) {
    throw new DifyDslError("Dify DSL \u7F3A\u5C11 workflow.graph", "DIFY_DSL_NO_GRAPH");
  }
  const rawNodes = graph.nodes;
  const rawEdges = graph.edges;
  if (!Array.isArray(rawNodes) || !Array.isArray(rawEdges)) {
    throw new DifyDslError("workflow.graph.nodes \u548C edges \u5FC5\u987B\u662F\u6570\u7EC4", "DIFY_DSL_NO_GRAPH");
  }
  const warnings = [];
  const skippedNodes = [];
  const idMap = /* @__PURE__ */ new Map();
  const usedIds = /* @__PURE__ */ new Set();
  const startIds = /* @__PURE__ */ new Set();
  const containerStartRawIds = /* @__PURE__ */ new Set();
  const ctx = { idMap, startIds, warnings };
  const environmentVariables = convertDifyEnvironmentVariables(workflowRoot?.environment_variables, warnings);
  const parsed = [];
  for (const rawNode of rawNodes) {
    if (!isRecord12(rawNode)) {
      warnings.push("\u8DF3\u8FC7\u975E\u6CD5\u8282\u70B9\uFF08\u4E0D\u662F\u5BF9\u8C61\uFF09");
      continue;
    }
    const rawId = asString(rawNode.id) ?? "";
    const data = isRecord12(rawNode.data) ? rawNode.data : {};
    const difyType = asString(data.type) ?? asString(rawNode.type) ?? "";
    const rawParentId = asString(rawNode.parentId) ?? asString(data.container_id) ?? asString(data.iteration_id) ?? asString(data.loop_id) ?? "";
    if (difyType === "iteration-start" || difyType === "custom-iteration-start" || difyType === "loop-start" || difyType === "custom-loop-start") {
      if (rawId !== "") containerStartRawIds.add(rawId);
      continue;
    }
    const kind = DIFY_TYPE_TO_KIND[difyType];
    if (!kind) {
      skippedNodes.push({ id: rawId || "(\u65E0 id)", type: difyType || "(\u672A\u77E5)", reason: "\u4E0D\u652F\u6301\u7684 Dify \u8282\u70B9\u7C7B\u578B" });
      warnings.push(`\u8282\u70B9\u300C${rawId || difyType || "(\u672A\u77E5)"}\u300D\u7C7B\u578B ${difyType || "(\u672A\u77E5)"} \u4E0D\u652F\u6301\uFF0C\u5DF2\u8DF3\u8FC7\uFF08\u76F8\u5173\u8FDE\u7EBF\u5DF2\u5220\u9664\uFF09`);
      continue;
    }
    const id = sanitizeNodeId(rawId, usedIds);
    if (id !== rawId) {
      idMap.set(rawId, id);
      warnings.push(`\u8282\u70B9 id\u300C${rawId}\u300D\u542B\u975E\u6CD5\u5B57\u7B26\u6216\u4E3A\u7A7A\uFF0C\u5DF2\u91CD\u5199\u4E3A\u300C${id}\u300D\uFF08\u5F15\u7528\u5DF2\u540C\u6B65\u6539\u5199\uFF09`);
    }
    if (kind === "start") startIds.add(id);
    const position = isRecord12(rawNode.position) ? { x: asFiniteNumber(rawNode.position.x) ?? 0, y: asFiniteNumber(rawNode.position.y) ?? 0 } : { x: 0, y: 0 };
    parsed.push({ rawId, id, kind, data, position, rawParentId });
  }
  if (parsed.length === 0) {
    throw new DifyDslError("Dify DSL \u4E2D\u6CA1\u6709\u672C\u63D2\u4EF6\u652F\u6301\u7684\u8282\u70B9", "DIFY_DSL_NO_SUPPORTED_NODES");
  }
  const loopRawIds = new Set(parsed.filter((entry) => entry.kind === "loop").map((entry) => entry.rawId));
  const childrenByRawParent = /* @__PURE__ */ new Map();
  for (const entry of parsed) {
    if (entry.rawParentId === "") continue;
    const children = childrenByRawParent.get(entry.rawParentId) ?? [];
    children.push(entry);
    childrenByRawParent.set(entry.rawParentId, children);
  }
  const containerBodyOrders = /* @__PURE__ */ new Map();
  for (const entry of parsed) {
    if (entry.kind !== "iteration" && entry.kind !== "loop") continue;
    const containerLabel = entry.kind === "loop" ? "\u5FAA\u73AF" : "\u8FED\u4EE3";
    const startLabel = entry.kind === "loop" ? "loop-start" : "iteration-start";
    const children = childrenByRawParent.get(entry.rawId) ?? [];
    if (children.length === 0) {
      warnings.push(`${containerLabel}\u8282\u70B9\u300C${entry.data.title || entry.id}\u300D\u6CA1\u6709\u5B50\u6B65\u9AA4\uFF1B\u5BFC\u5165\u540E\u9700\u5728 Studio \u6DFB\u52A0\u6B65\u9AA4`);
      continue;
    }
    const childRole = new Set(children.map((child) => child.rawId));
    const outgoing2 = /* @__PURE__ */ new Map();
    const incoming2 = /* @__PURE__ */ new Map();
    for (const rawEdge of rawEdges) {
      if (!isRecord12(rawEdge)) continue;
      const source = asString(rawEdge.source) ?? "";
      const target = asString(rawEdge.target) ?? "";
      if (!childRole.has(source) || !childRole.has(target)) continue;
      outgoing2.set(source, [...outgoing2.get(source) ?? [], target]);
      incoming2.set(target, [...incoming2.get(target) ?? [], source]);
    }
    const startId = asString(entry.data.start_node_id) ?? "";
    const startTargets = /* @__PURE__ */ new Set();
    for (const rawEdge of rawEdges) {
      if (!isRecord12(rawEdge)) continue;
      if ((asString(rawEdge.source) ?? "") !== startId) continue;
      const target = asString(rawEdge.target) ?? "";
      if (childRole.has(target)) startTargets.add(target);
    }
    let first;
    if (startTargets.size === 1) {
      first = [...startTargets][0];
    } else if (startTargets.size > 1) {
      warnings.push(`${containerLabel}\u8282\u70B9\u300C${entry.data.title || entry.id}\u300D\u7684 ${startLabel} \u6709\u591A\u4E2A\u540E\u7EE7\uFF1B\u5206\u652F${containerLabel}\u4F53\u4E0D\u4FDD\u7559\uFF0C\u6309\u8282\u70B9\u987A\u5E8F\u5BFC\u5165\u7EBF\u6027\u5B50\u6B65\u9AA4`);
    }
    if (!first) {
      first = children.find((child) => (incoming2.get(child.rawId) ?? []).length === 0)?.rawId ?? children[0]?.rawId;
    }
    const order = [];
    const visited = /* @__PURE__ */ new Set();
    let current = first;
    let branched = false;
    while (current !== void 0 && childRole.has(current) && !visited.has(current)) {
      visited.add(current);
      order.push(current);
      const next = [...new Set(outgoing2.get(current) ?? [])];
      if (next.length > 1) {
        branched = true;
        warnings.push(`${containerLabel}\u8282\u70B9\u300C${entry.data.title || entry.id}\u300D\u7684\u5B50\u6B65\u9AA4\u5B58\u5728\u5206\u652F\uFF1B\u4EC5\u6309\u7B2C\u4E00\u6761\u51FA\u7EBF\u987A\u5E8F\u5BFC\u5165\uFF0C\u8BF7\u68C0\u67E5`);
        current = next[0];
      } else {
        current = next[0];
      }
    }
    const unreachable = children.filter((child) => !visited.has(child.rawId));
    if (unreachable.length > 0) {
      if (!branched) {
        warnings.push(`${containerLabel}\u8282\u70B9\u300C${entry.data.title || entry.id}\u300D\u6709 ${unreachable.length} \u4E2A\u5B50\u6B65\u9AA4\u4E0D\u5728\u4E3B\u94FE\u8DEF\u4E0A\uFF1B\u5DF2\u6309\u8282\u70B9\u987A\u5E8F\u8FFD\u52A0\u4E3A\u7EBF\u6027\u6B65\u9AA4`);
      }
      for (const child of unreachable) order.push(child.rawId);
    }
    containerBodyOrders.set(entry.rawId, order.map((rawId) => idMap.get(rawId) ?? rawId));
  }
  const ifElseFirstCase = /* @__PURE__ */ new Map();
  const classifierHandleMaps = /* @__PURE__ */ new Map();
  const studioNodes = [];
  for (const entry of parsed) {
    const title = asString(entry.data.title) ?? "";
    const nodeData = { kind: entry.kind, title };
    switch (entry.kind) {
      case "start": {
        const variables = Array.isArray(entry.data.variables) ? entry.data.variables : [];
        let input = "";
        let chosenText = false;
        for (const variable of variables) {
          if (!isRecord12(variable)) continue;
          const type = asString(variable.type) ?? "";
          if (!TEXT_START_TYPES.has(type)) continue;
          const defaultValue = variable.default;
          input = typeof defaultValue === "string" ? defaultValue : defaultValue === void 0 || defaultValue === null ? "" : String(defaultValue);
          chosenText = true;
          break;
        }
        if (!chosenText && variables.length > 0) {
          const first = variables.find(isRecord12);
          if (first) {
            const defaultValue = first.default;
            input = typeof defaultValue === "string" ? defaultValue : defaultValue === void 0 || defaultValue === null ? "" : String(defaultValue);
          }
          warnings.push(`\u5F00\u59CB\u8282\u70B9\u6CA1\u6709\u6587\u672C\u8F93\u5165\u53D8\u91CF\uFF0C\u5DF2\u7528\u7B2C\u4E00\u4E2A\u53D8\u91CF\u7684\u9ED8\u8BA4\u503C\u4F5C\u4E3A input`);
        }
        if (variables.length > 1) {
          warnings.push(`\u5F00\u59CB\u8282\u70B9\u6709 ${variables.length} \u4E2A\u8F93\u5165\u53D8\u91CF\uFF0C\u4EC5\u4FDD\u7559\u7B2C\u4E00\u4E2A\u6587\u672C\u53D8\u91CF\u7684\u9ED8\u8BA4\u503C\u4F5C\u4E3A input\uFF08\u5176\u4F59\u53CA\u7C7B\u578B\u4FE1\u606F\u5DF2\u4E22\u5F03\uFF09`);
        }
        if (variables.length === 0) {
          warnings.push("\u5F00\u59CB\u8282\u70B9\u6CA1\u6709\u8F93\u5165\u53D8\u91CF\uFF0Cinput \u4E3A\u7A7A\u5B57\u7B26\u4E32");
        }
        nodeData.input = input;
        break;
      }
      case "llm": {
        const rawSelector = entry.data.model_selector;
        let envModelName;
        if (rawSelector !== void 0 && rawSelector !== null) {
          if (Array.isArray(rawSelector) && rawSelector.length === 2 && rawSelector[0] === "env" && typeof rawSelector[1] === "string" && ENV_NAME.test(rawSelector[1].trim())) {
            envModelName = rawSelector[1].trim();
            nodeData.modelSelector = ["env", envModelName];
            if (!environmentVariables.some((variable) => variable.name === envModelName)) {
              warnings.push(`LLM \u8282\u70B9\u5F15\u7528\u7684\u73AF\u5883\u53D8\u91CF\u6A21\u578B\u300C${envModelName}\u300D\u4E0D\u5B58\u5728\u6216\u4E0D\u662F LLM\uFF0C\u8FD0\u884C\u65F6\u4F1A\u5931\u8D25`);
            }
          } else {
            warnings.push(`LLM \u8282\u70B9 model_selector=${JSON.stringify(rawSelector)} \u683C\u5F0F\u4E0D\u652F\u6301\uFF0C\u5DF2\u5FFD\u7565`);
          }
        }
        const promptMessages = convertDifyPromptMessages(entry.data.prompt_template, warnings).map((message) => ({ ...message, text: convertImportText(message.text, ctx) }));
        if (promptMessages.length > 0) {
          nodeData.promptMessages = promptMessages;
        } else {
          warnings.push("LLM \u8282\u70B9\u6CA1\u6709\u53EF\u5BFC\u5165\u7684\u63D0\u793A\u6D88\u606F\uFF0C\u56DE\u9000\u4E3A {{input}}");
        }
        const promptConfig = isRecord12(entry.data.prompt_config) ? entry.data.prompt_config : void 0;
        const jinja2Variables = convertDifyJinja2Variables(promptConfig?.jinja2_variables, ctx, warnings);
        if (jinja2Variables.length > 0) nodeData.jinja2Variables = jinja2Variables;
        const model = isRecord12(entry.data.model) ? entry.data.model : void 0;
        if (model) {
          const provider = asString(model.provider);
          const modelName = asString(model.name) ?? asString(model.model);
          if ((provider || modelName) && !envModelName) {
            warnings.push(`LLM \u8282\u70B9\u6A21\u578B\u914D\u7F6E\uFF08${provider ?? "?"}/${modelName ?? "?"}\uFF09\u672A\u5BFC\u5165\uFF1ADSH \u4F7F\u7528\u9ED8\u8BA4\u6A21\u578B\u8DEF\u7531`);
          }
          const completionParams = isRecord12(model.completion_params) ? model.completion_params : void 0;
          if (completionParams) {
            const temperature = asFiniteNumber(completionParams.temperature);
            if (temperature !== void 0 && temperature >= 0 && temperature <= 2) nodeData.temperature = temperature;
            const maxTokens = asFiniteNumber(completionParams.max_tokens) ?? asFiniteNumber(completionParams.maxTokens);
            if (maxTokens !== void 0 && maxTokens >= 1) nodeData.maxTokens = Math.min(1e6, Math.floor(maxTokens));
            const effort = asString(completionParams.reasoning_effort) ?? asString(completionParams.reasoningEffort);
            if (effort !== void 0) nodeData.reasoningEffort = effort.slice(0, 100);
            for (const unsupported of ["stop", "top_p", "frequency_penalty", "presence_penalty", "seed", "top_k", "min_p", "repetition_penalty", "logit_bias"]) {
              if (completionParams[unsupported] !== void 0) {
                warnings.push(`LLM \u53C2\u6570 ${unsupported} \u5728 DSH \u4E2D\u4E0D\u652F\u6301\uFF0C\u5DF2\u5FFD\u7565`);
              }
            }
            const completionFormat = asString(completionParams.reasoning_format);
            if (completionFormat === "separated") nodeData.separateReasoning = true;
            else if (completionFormat !== void 0 && completionFormat !== "tagged") {
              warnings.push(`LLM \u53C2\u6570 reasoning_format="${completionFormat}" \u4E0D\u652F\u6301\uFF0C\u5DF2\u5FFD\u7565`);
            }
          }
          const nodeFormat = asString(entry.data.reasoning_format);
          if (nodeFormat === "separated") nodeData.separateReasoning = true;
          else if (nodeFormat !== void 0 && nodeFormat !== "tagged") {
            warnings.push(`LLM \u8282\u70B9 reasoning_format="${nodeFormat}" \u4E0D\u652F\u6301\uFF0C\u5DF2\u5FFD\u7565`);
          }
        }
        if (entry.data.structured_output_enabled === true) {
          const structured = isRecord12(entry.data.structured_output) ? entry.data.structured_output : void 0;
          const schema = structured && isRecord12(structured.schema) ? structured.schema : void 0;
          if (schema) {
            nodeData.structuredOutputEnabled = true;
            nodeData.structuredOutputSchema = JSON.stringify(schema, null, 2);
          } else {
            warnings.push("LLM \u8282\u70B9\u5DF2\u542F\u7528 structured_output \u4F46\u7F3A\u5C11 schema\uFF0C\u5DF2\u5FFD\u7565");
          }
        } else if (entry.data.structured_output !== void 0) {
          warnings.push("LLM \u8282\u70B9\u7684 structured_output \u5B58\u5728\u4F46 structured_output_enabled \u4E0D\u4E3A true\uFF0C\u5DF2\u5FFD\u7565");
        }
        if (isRecord12(entry.data.context)) {
          const contextEnabled = entry.data.context.enabled === true;
          const contextSelector = Array.isArray(entry.data.context.variable_selector) ? entry.data.context.variable_selector.filter((part) => typeof part === "string") : [];
          let contextVariable = "";
          if (contextSelector.length > 0) {
            contextVariable = selectorToRef(contextSelector, ctx);
            if (contextVariable === "") {
              warnings.push(`LLM \u8282\u70B9\u7684 context \u53D8\u91CF\u9009\u62E9\u5668 ${JSON.stringify(contextSelector)} \u65E0\u6CD5\u6620\u5C04\uFF0C\u4E0A\u4E0B\u6587\u5C06\u4E3A\u7A7A`);
            }
          }
          if (contextEnabled && contextVariable === "") {
            warnings.push("LLM \u8282\u70B9\u542F\u7528\u4E86 context \u4F46\u7F3A\u5C11\u53EF\u7528\u7684 variable_selector\uFF0C\u4E0A\u4E0B\u6587\u5C06\u4E3A\u7A7A");
          } else if (contextEnabled) {
            const hasPlaceholder = promptMessages.some((message) => message.editionType !== "jinja2" && message.text.includes("{{#context#}}"));
            if (!hasPlaceholder) {
              warnings.push("LLM \u8282\u70B9\u542F\u7528\u4E86 context\uFF0C\u4F46\u63D0\u793A\u6D88\u606F\u4E2D\u6CA1\u6709 {{#context#}}\uFF1B\u4E0A\u4E0B\u6587\u4E0D\u4F1A\u6CE8\u5165\u63D0\u793A\u8BCD\uFF08\u5F15\u7528\u6765\u6E90\u4ECD\u4F1A\u8F93\u51FA\uFF09");
            }
          }
          if (contextEnabled || contextVariable !== "") {
            nodeData.context = {
              enabled: contextEnabled,
              ...contextVariable !== "" ? { variable: contextVariable } : {}
            };
          }
        } else if (entry.data.context !== void 0 && entry.data.context !== null) {
          warnings.push("LLM \u8282\u70B9\u7684 context \u4E0D\u662F\u5BF9\u8C61\uFF0C\u5DF2\u5FFD\u7565");
        }
        if (isRecord12(entry.data.vision) && entry.data.vision.enabled === true) {
          const configs = isRecord12(entry.data.vision.configs) ? entry.data.vision.configs : void 0;
          const detailRaw = asString(configs?.detail)?.toLowerCase();
          const detail = detailRaw === "low" ? "low" : detailRaw === "high" ? "high" : void 0;
          nodeData.vision = { enabled: true, ...detail ? { detail } : {} };
          warnings.push("Dify LLM \u7684 vision \u5DF2\u4FDD\u7559\u542F\u7528\u72B6\u6001\u4E0E detail\uFF0C\u4F46\u6587\u4EF6\u53D8\u91CF/\u9009\u62E9\u5668\u4E0D\u8FC1\u79FB\uFF1B\u8BF7\u5728\u672C\u63D2\u4EF6 LLM \u8282\u70B9\u586B\u5199\u672C\u5730\u56FE\u7247\u8DEF\u5F84");
        }
        if (entry.data.memory !== void 0) {
          warnings.push("LLM \u8282\u70B9\u7684 memory\uFF08\u5BF9\u8BDD\u5386\u53F2\uFF09\u4E0D\u652F\u6301\uFF0C\u5DF2\u5FFD\u7565");
        }
        break;
      }
      case "question-classifier": {
        const rawClasses = Array.isArray(entry.data.classes) ? entry.data.classes : [];
        if (rawClasses.length > STUDIO_QUESTION_CLASSIFIER_MAX_CLASSES) {
          warnings.push(`\u95EE\u9898\u5206\u7C7B\u5668\u6709 ${rawClasses.length} \u4E2A\u5206\u7C7B\uFF0C\u8D85\u8FC7\u4E0A\u9650 ${STUDIO_QUESTION_CLASSIFIER_MAX_CLASSES}\uFF0C\u591A\u4F59\u7684\u5DF2\u5FFD\u7565`);
        }
        const classes = [];
        const handleMap = /* @__PURE__ */ new Map();
        const usedClassIds = /* @__PURE__ */ new Set();
        for (const [index, rawClass] of rawClasses.slice(0, STUDIO_QUESTION_CLASSIFIER_MAX_CLASSES).entries()) {
          if (!isRecord12(rawClass)) {
            warnings.push(`\u95EE\u9898\u5206\u7C7B\u5668\u7B2C ${index + 1} \u4E2A\u5206\u7C7B\u4E0D\u662F\u5BF9\u8C61\uFF0C\u5DF2\u8DF3\u8FC7`);
            continue;
          }
          const rawId = (asString(rawClass.id) ?? "").trim();
          let id = rawId;
          const validId = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/.test(id);
          if (!validId || usedClassIds.has(id)) {
            let suffix = index + 1;
            while (usedClassIds.has(`class_${suffix}`)) suffix += 1;
            id = `class_${suffix}`;
            if (rawId !== "" && !handleMap.has(rawId)) handleMap.set(rawId, id);
            warnings.push(`\u95EE\u9898\u5206\u7C7B\u5668\u5206\u7C7B id\u300C${rawId || "(\u7A7A)"}\u300D${validId ? "\u91CD\u590D" : "\u4E0D\u5408\u6CD5"}\uFF0C\u5DF2\u91CD\u5199\u4E3A\u300C${id}\u300D`);
          }
          usedClassIds.add(id);
          const rawName = (asString(rawClass.name) ?? "").trim();
          const rawLabel = (asString(rawClass.label) ?? "").trim();
          const name2 = rawName !== "" ? rawName : rawLabel !== "" ? rawLabel : `\u7C7B\u522B ${index + 1}`;
          if (rawName === "") warnings.push(`\u95EE\u9898\u5206\u7C7B\u5668\u5206\u7C7B\u300C${id}\u300D\u7F3A\u5C11\u63CF\u8FF0\uFF0C\u5DF2\u7528\u300C${name2}\u300D\u4EE3\u66FF`);
          classes.push({ id, name: name2, label: rawLabel !== "" ? rawLabel : `CLASS ${index + 1}` });
        }
        if (handleMap.size > 0) classifierHandleMaps.set(entry.id, handleMap);
        nodeData.classes = classes;
        const querySelector = Array.isArray(entry.data.query_variable_selector) ? entry.data.query_variable_selector.filter((part) => typeof part === "string") : [];
        const queryRef = querySelector.length > 0 ? selectorToRef(querySelector, ctx) : "";
        nodeData.query = queryRef !== "" ? queryRef : "{{input}}";
        if (querySelector.length === 0) warnings.push("\u95EE\u9898\u5206\u7C7B\u5668\u7F3A\u5C11\u8F93\u5165\u53D8\u91CF\u9009\u62E9\u5668\uFF0C\u5DF2\u56DE\u9000\u4E3A {{input}}");
        else if (queryRef === "") warnings.push("\u95EE\u9898\u5206\u7C7B\u5668\u7684\u8F93\u5165\u53D8\u91CF\u9009\u62E9\u5668\u65E0\u6CD5\u6620\u5C04\uFF0C\u5DF2\u56DE\u9000\u4E3A {{input}}");
        const instruction = convertImportText(asString(entry.data.instruction) ?? "", ctx);
        if (instruction.trim() !== "") nodeData.instruction = instruction;
        const rawModelSelector = entry.data.model_selector;
        let envModelName;
        if (rawModelSelector !== void 0 && rawModelSelector !== null) {
          if (Array.isArray(rawModelSelector) && rawModelSelector.length === 2 && rawModelSelector[0] === "env" && typeof rawModelSelector[1] === "string" && ENV_NAME.test(rawModelSelector[1].trim())) {
            envModelName = rawModelSelector[1].trim();
            nodeData.modelSelector = ["env", envModelName];
            if (!environmentVariables.some((variable) => variable.name === envModelName)) {
              warnings.push(`\u95EE\u9898\u5206\u7C7B\u5668\u5F15\u7528\u7684\u73AF\u5883\u53D8\u91CF\u6A21\u578B\u300C${envModelName}\u300D\u4E0D\u5B58\u5728\u6216\u4E0D\u662F LLM\uFF0C\u8FD0\u884C\u65F6\u4F1A\u5931\u8D25`);
            }
          } else {
            warnings.push(`\u95EE\u9898\u5206\u7C7B\u5668 model_selector=${JSON.stringify(rawModelSelector)} \u683C\u5F0F\u4E0D\u652F\u6301\uFF0C\u5DF2\u5FFD\u7565`);
          }
        }
        const model = isRecord12(entry.data.model) ? entry.data.model : void 0;
        if (model) {
          const provider = asString(model.provider);
          const modelName = asString(model.name) ?? asString(model.model);
          if ((provider || modelName) && !envModelName) {
            warnings.push(`\u95EE\u9898\u5206\u7C7B\u5668\u6A21\u578B\u914D\u7F6E\uFF08${provider ?? "?"}/${modelName ?? "?"}\uFF09\u672A\u5BFC\u5165\uFF1ADSH \u4F7F\u7528\u9ED8\u8BA4\u6A21\u578B\u8DEF\u7531`);
          }
          const completionParams = isRecord12(model.completion_params) ? model.completion_params : void 0;
          if (completionParams) {
            const temperature = asFiniteNumber(completionParams.temperature);
            if (temperature !== void 0 && temperature >= 0 && temperature <= 2) nodeData.temperature = temperature;
            const maxTokens = asFiniteNumber(completionParams.max_tokens) ?? asFiniteNumber(completionParams.maxTokens);
            if (maxTokens !== void 0 && maxTokens >= 1) nodeData.maxTokens = Math.min(1e6, Math.floor(maxTokens));
            const effort = asString(completionParams.reasoning_effort) ?? asString(completionParams.reasoningEffort);
            if (effort !== void 0) nodeData.reasoningEffort = effort.slice(0, 100);
            for (const unsupported of ["stop", "top_p", "frequency_penalty", "presence_penalty", "seed", "top_k", "min_p", "repetition_penalty", "logit_bias"]) {
              if (completionParams[unsupported] !== void 0) {
                warnings.push(`\u95EE\u9898\u5206\u7C7B\u5668\u53C2\u6570 ${unsupported} \u5728 DSH \u4E2D\u4E0D\u652F\u6301\uFF0C\u5DF2\u5FFD\u7565`);
              }
            }
          }
        }
        if (isRecord12(entry.data.vision) && entry.data.vision.enabled === true) {
          const configs = isRecord12(entry.data.vision.configs) ? entry.data.vision.configs : void 0;
          const detailRaw = asString(configs?.detail)?.toLowerCase();
          const detail = detailRaw === "low" ? "low" : detailRaw === "high" ? "high" : void 0;
          nodeData.vision = { enabled: true, ...detail ? { detail } : {} };
          warnings.push("Dify \u95EE\u9898\u5206\u7C7B\u5668\u7684 vision \u5DF2\u4FDD\u7559\u542F\u7528\u72B6\u6001\u4E0E detail\uFF0C\u4F46\u6587\u4EF6\u53D8\u91CF/\u9009\u62E9\u5668\u4E0D\u8FC1\u79FB\uFF1B\u8BF7\u5728\u672C\u63D2\u4EF6\u8282\u70B9\u586B\u5199\u672C\u5730\u56FE\u7247\u8DEF\u5F84");
        }
        if (entry.data.memory !== void 0) {
          warnings.push("\u95EE\u9898\u5206\u7C7B\u5668\u7684 memory\uFF08\u5BF9\u8BDD\u5386\u53F2\uFF09\u4E0D\u652F\u6301\uFF0C\u5DF2\u5FFD\u7565");
        }
        break;
      }
      case "parameter-extractor": {
        const rawParameters = Array.isArray(entry.data.parameters) ? entry.data.parameters : [];
        if (rawParameters.length > STUDIO_PARAMETER_EXTRACTOR_MAX_PARAMETERS) {
          warnings.push(`\u53C2\u6570\u63D0\u53D6\u5668\u6709 ${rawParameters.length} \u4E2A\u53C2\u6570\uFF0C\u8D85\u8FC7\u4E0A\u9650 ${STUDIO_PARAMETER_EXTRACTOR_MAX_PARAMETERS}\uFF0C\u591A\u4F59\u7684\u5DF2\u5FFD\u7565`);
        }
        const parameters = [];
        const usedNames = /* @__PURE__ */ new Set();
        for (const [index, rawParameter] of rawParameters.slice(0, STUDIO_PARAMETER_EXTRACTOR_MAX_PARAMETERS).entries()) {
          if (!isRecord12(rawParameter)) {
            warnings.push(`\u53C2\u6570\u63D0\u53D6\u5668\u7B2C ${index + 1} \u4E2A\u53C2\u6570\u4E0D\u662F\u5BF9\u8C61\uFF0C\u5DF2\u8DF3\u8FC7`);
            continue;
          }
          const name2 = (asString(rawParameter.name) ?? "").trim();
          if (name2.length > 30 || !ENV_NAME.test(name2) || name2.startsWith("__")) {
            warnings.push(`\u53C2\u6570\u63D0\u53D6\u5668\u53C2\u6570\u540D\u300C${name2 || "(\u7A7A)"}\u300D\u4E0D\u5408\u6CD5\u6216\u4E3A\u4FDD\u7559\u540D\u79F0\uFF0C\u5DF2\u8DF3\u8FC7`);
            continue;
          }
          if (usedNames.has(name2)) {
            warnings.push(`\u53C2\u6570\u63D0\u53D6\u5668\u53C2\u6570\u540D\u300C${name2}\u300D\u91CD\u590D\uFF0C\u5DF2\u8DF3\u8FC7`);
            continue;
          }
          const typeRaw = (asString(rawParameter.type) ?? "string").trim();
          let type;
          if (typeRaw === "bool") type = "boolean";
          else if (typeRaw === "select") type = "string";
          else if (STUDIO_PARAMETER_EXTRACTOR_TYPES.includes(typeRaw)) {
            type = typeRaw;
          }
          if (!type) {
            warnings.push(`\u53C2\u6570\u63D0\u53D6\u5668\u53C2\u6570\u300C${name2}\u300D\u7C7B\u578B ${typeRaw || "(\u7A7A)"} \u4E0D\u652F\u6301\uFF0C\u5DF2\u8DF3\u8FC7`);
            continue;
          }
          const options = [];
          if (type === "string" && Array.isArray(rawParameter.options)) {
            for (const rawOption of rawParameter.options.slice(0, 50)) {
              const option = (asString(rawOption) ?? "").trim();
              if (option !== "" && !options.includes(option)) options.push(option);
            }
          }
          if (typeRaw === "select" && options.length === 0) {
            warnings.push(`\u53C2\u6570\u63D0\u53D6\u5668\u53C2\u6570\u300C${name2}\u300D\u4E3A select \u7C7B\u578B\u4F46\u7F3A\u5C11\u679A\u4E3E\u9009\u9879\uFF0C\u5DF2\u6309\u666E\u901A\u5B57\u7B26\u4E32\u5BFC\u5165`);
          }
          let description = (asString(rawParameter.description) ?? "").trim().slice(0, 4e3);
          if (description === "") {
            description = `\u63D0\u53D6\u53C2\u6570 ${name2}`;
            warnings.push(`\u53C2\u6570\u63D0\u53D6\u5668\u53C2\u6570\u300C${name2}\u300D\u7F3A\u5C11\u63CF\u8FF0\uFF0C\u5DF2\u4F7F\u7528\u9ED8\u8BA4\u63CF\u8FF0`);
          }
          usedNames.add(name2);
          parameters.push({
            name: name2,
            type,
            description,
            required: rawParameter.required === true,
            ...options.length > 0 ? { options } : {}
          });
        }
        nodeData.parameters = parameters;
        const querySelector = Array.isArray(entry.data.query) ? entry.data.query.filter((part) => typeof part === "string") : Array.isArray(entry.data.query_variable_selector) ? entry.data.query_variable_selector.filter((part) => typeof part === "string") : [];
        const queryRef = querySelector.length > 0 ? selectorToRef(querySelector, ctx) : "";
        nodeData.query = queryRef !== "" ? queryRef : "{{input}}";
        if (querySelector.length === 0) warnings.push("\u53C2\u6570\u63D0\u53D6\u5668\u7F3A\u5C11\u8F93\u5165\u53D8\u91CF\u9009\u62E9\u5668\uFF0C\u5DF2\u56DE\u9000\u4E3A {{input}}");
        else if (queryRef === "") warnings.push("\u53C2\u6570\u63D0\u53D6\u5668\u7684\u8F93\u5165\u53D8\u91CF\u9009\u62E9\u5668\u65E0\u6CD5\u6620\u5C04\uFF0C\u5DF2\u56DE\u9000\u4E3A {{input}}");
        const instruction = convertImportText(asString(entry.data.instruction) ?? "", ctx);
        if (instruction.trim() !== "") nodeData.instruction = instruction;
        const reasoningMode = (asString(entry.data.reasoning_mode) ?? "prompt").trim().toLowerCase();
        if (reasoningMode === "function_call") {
          warnings.push("\u53C2\u6570\u63D0\u53D6\u5668\u7684 reasoning_mode=function_call \u6682\u4E0D\u652F\u6301\uFF0C\u5C06\u6309\u63D0\u793A\u8BCD\u6A21\u5F0F\u6267\u884C");
        } else if (reasoningMode !== "" && reasoningMode !== "prompt") {
          warnings.push(`\u53C2\u6570\u63D0\u53D6\u5668\u7684 reasoning_mode="${reasoningMode}" \u4E0D\u652F\u6301\uFF0C\u5C06\u6309\u63D0\u793A\u8BCD\u6A21\u5F0F\u6267\u884C`);
        }
        const rawModelSelector = entry.data.model_selector;
        let envModelName;
        if (rawModelSelector !== void 0 && rawModelSelector !== null) {
          if (Array.isArray(rawModelSelector) && rawModelSelector.length === 2 && rawModelSelector[0] === "env" && typeof rawModelSelector[1] === "string" && ENV_NAME.test(rawModelSelector[1].trim())) {
            envModelName = rawModelSelector[1].trim();
            nodeData.modelSelector = ["env", envModelName];
            if (!environmentVariables.some((variable) => variable.name === envModelName)) {
              warnings.push(`\u53C2\u6570\u63D0\u53D6\u5668\u5F15\u7528\u7684\u73AF\u5883\u53D8\u91CF\u6A21\u578B\u300C${envModelName}\u300D\u4E0D\u5B58\u5728\u6216\u4E0D\u662F LLM\uFF0C\u8FD0\u884C\u65F6\u4F1A\u5931\u8D25`);
            }
          } else {
            warnings.push(`\u53C2\u6570\u63D0\u53D6\u5668 model_selector=${JSON.stringify(rawModelSelector)} \u683C\u5F0F\u4E0D\u652F\u6301\uFF0C\u5DF2\u5FFD\u7565`);
          }
        }
        const model = isRecord12(entry.data.model) ? entry.data.model : void 0;
        if (model) {
          const provider = asString(model.provider);
          const modelName = asString(model.name) ?? asString(model.model);
          if ((provider || modelName) && !envModelName) {
            warnings.push(`\u53C2\u6570\u63D0\u53D6\u5668\u6A21\u578B\u914D\u7F6E\uFF08${provider ?? "?"}/${modelName ?? "?"}\uFF09\u672A\u5BFC\u5165\uFF1ADSH \u4F7F\u7528\u9ED8\u8BA4\u6A21\u578B\u8DEF\u7531`);
          }
          const completionParams = isRecord12(model.completion_params) ? model.completion_params : void 0;
          if (completionParams) {
            const temperature = asFiniteNumber(completionParams.temperature);
            if (temperature !== void 0 && temperature >= 0 && temperature <= 2) nodeData.temperature = temperature;
            const maxTokens = asFiniteNumber(completionParams.max_tokens) ?? asFiniteNumber(completionParams.maxTokens);
            if (maxTokens !== void 0 && maxTokens >= 1) nodeData.maxTokens = Math.min(1e6, Math.floor(maxTokens));
            const effort = asString(completionParams.reasoning_effort) ?? asString(completionParams.reasoningEffort);
            if (effort !== void 0) nodeData.reasoningEffort = effort.slice(0, 100);
            for (const unsupported of ["stop", "top_p", "frequency_penalty", "presence_penalty", "seed", "top_k", "min_p", "repetition_penalty", "logit_bias"]) {
              if (completionParams[unsupported] !== void 0) {
                warnings.push(`\u53C2\u6570\u63D0\u53D6\u5668\u53C2\u6570 ${unsupported} \u5728 DSH \u4E2D\u4E0D\u652F\u6301\uFF0C\u5DF2\u5FFD\u7565`);
              }
            }
          }
        }
        if (isRecord12(entry.data.vision) && entry.data.vision.enabled === true) {
          const configs = isRecord12(entry.data.vision.configs) ? entry.data.vision.configs : void 0;
          const detailRaw = asString(configs?.detail)?.toLowerCase();
          const detail = detailRaw === "low" ? "low" : detailRaw === "high" ? "high" : void 0;
          nodeData.vision = { enabled: true, ...detail ? { detail } : {} };
          warnings.push("Dify \u53C2\u6570\u63D0\u53D6\u5668\u7684 vision \u5DF2\u4FDD\u7559\u542F\u7528\u72B6\u6001\u4E0E detail\uFF0C\u4F46\u6587\u4EF6\u53D8\u91CF/\u9009\u62E9\u5668\u4E0D\u8FC1\u79FB\uFF1B\u8BF7\u5728\u672C\u63D2\u4EF6\u8282\u70B9\u586B\u5199\u672C\u5730\u56FE\u7247\u8DEF\u5F84");
        }
        if (entry.data.memory !== void 0) {
          warnings.push("\u53C2\u6570\u63D0\u53D6\u5668\u7684 memory\uFF08\u5BF9\u8BDD\u5386\u53F2\uFF09\u4E0D\u652F\u6301\uFF0C\u5DF2\u5FFD\u7565");
        }
        break;
      }
      case "variable-aggregator": {
        const convertRefs = (rawList, label) => {
          if (!Array.isArray(rawList)) return [];
          const refs = [];
          for (const raw of rawList.slice(0, 50)) {
            if (!Array.isArray(raw)) {
              warnings.push(`${label}\u7684\u53D8\u91CF\u9009\u62E9\u5668\u4E0D\u662F\u6570\u7EC4\uFF0C\u5DF2\u8DF3\u8FC7`);
              continue;
            }
            const selector = raw.filter((part) => typeof part === "string");
            if (selector.length === 0) {
              warnings.push(`${label}\u5B58\u5728\u7A7A\u7684\u53D8\u91CF\u9009\u62E9\u5668\uFF0C\u5DF2\u8DF3\u8FC7`);
              continue;
            }
            const ref = selectorToRef(selector, ctx);
            if (ref === "") {
              warnings.push(`${label}\u7684\u53D8\u91CF\u9009\u62E9\u5668 ${JSON.stringify(selector)} \u65E0\u6CD5\u6620\u5C04\uFF0C\u5DF2\u8DF3\u8FC7`);
              continue;
            }
            refs.push(ref);
          }
          return refs;
        };
        const rawAdvanced = isRecord12(entry.data.advanced_settings) ? entry.data.advanced_settings : void 0;
        const groupEnabled = rawAdvanced?.group_enabled === true;
        const rawOutputType = (asString(entry.data.output_type) ?? "any").trim();
        const outputType = STUDIO_AGGREGATOR_VALUE_TYPES.includes(rawOutputType) ? rawOutputType : "any";
        if (rawOutputType !== outputType) {
          warnings.push(`\u53D8\u91CF\u805A\u5408\u5668\u8F93\u51FA\u7C7B\u578B ${rawOutputType || "(\u7A7A)"} \u4E0D\u652F\u6301\uFF0C\u5DF2\u6539\u4E3A any`);
        }
        nodeData.outputType = outputType;
        nodeData.variables = convertRefs(entry.data.variables, "\u53D8\u91CF\u805A\u5408\u5668");
        const groups = [];
        const usedGroupIds = /* @__PURE__ */ new Set();
        const rawGroups = Array.isArray(rawAdvanced?.groups) ? rawAdvanced?.groups : [];
        if (rawGroups.length > 20) warnings.push(`\u53D8\u91CF\u805A\u5408\u5668\u6709 ${rawGroups.length} \u4E2A\u5206\u7EC4\uFF0C\u8D85\u8FC7\u4E0A\u9650 20\uFF0C\u591A\u4F59\u7684\u5DF2\u5FFD\u7565`);
        for (const [index, rawGroup] of rawGroups.slice(0, 20).entries()) {
          if (!isRecord12(rawGroup)) {
            warnings.push(`\u53D8\u91CF\u805A\u5408\u5668\u7B2C ${index + 1} \u4E2A\u5206\u7EC4\u4E0D\u662F\u5BF9\u8C61\uFF0C\u5DF2\u8DF3\u8FC7`);
            continue;
          }
          const rawName = (asString(rawGroup.group_name) ?? "").trim();
          const groupName = rawName !== "" ? rawName : `Group${index + 1}`;
          if (rawName === "") warnings.push(`\u53D8\u91CF\u805A\u5408\u5668\u7B2C ${index + 1} \u4E2A\u5206\u7EC4\u7F3A\u5C11 group_name\uFF0C\u5DF2\u7528 ${groupName}`);
          let groupId = (asString(rawGroup.groupId) ?? asString(rawGroup.group_id) ?? "").trim();
          if (groupId === "" || usedGroupIds.has(groupId)) {
            let suffix = index + 1;
            while (usedGroupIds.has(`group_${suffix}`)) suffix += 1;
            groupId = `group_${suffix}`;
          }
          usedGroupIds.add(groupId);
          const rawGroupType = (asString(rawGroup.output_type) ?? "any").trim();
          const groupOutputType = STUDIO_AGGREGATOR_VALUE_TYPES.includes(rawGroupType) ? rawGroupType : "any";
          if (rawGroupType !== groupOutputType) {
            warnings.push(`\u53D8\u91CF\u805A\u5408\u5668\u5206\u7EC4\u300C${groupName}\u300D\u8F93\u51FA\u7C7B\u578B ${rawGroupType || "(\u7A7A)"} \u4E0D\u652F\u6301\uFF0C\u5DF2\u6539\u4E3A any`);
          }
          const groupVariables = convertRefs(rawGroup.variables, `\u53D8\u91CF\u805A\u5408\u5668\u5206\u7EC4\u300C${groupName}\u300D`);
          if (groupVariables.length === 0) {
            warnings.push(`\u53D8\u91CF\u805A\u5408\u5668\u5206\u7EC4\u300C${groupName}\u300D\u6CA1\u6709\u53EF\u7528\u53D8\u91CF\uFF0C\u5DF2\u8DF3\u8FC7`);
            continue;
          }
          groups.push({ groupId, groupName, outputType: groupOutputType, variables: groupVariables });
        }
        if (rawAdvanced !== void 0 || groupEnabled || groups.length > 0) {
          nodeData.advancedSettings = { groupEnabled, groups };
        }
        if (groupEnabled && groups.length === 0) {
          warnings.push("\u53D8\u91CF\u805A\u5408\u5668\u542F\u7528\u4E86\u805A\u5408\u5206\u7EC4\uFF0C\u4F46\u6CA1\u6709\u53EF\u7528\u5206\u7EC4");
        }
        break;
      }
      case "document-extractor": {
        const rawSelector = Array.isArray(entry.data.variable_selector) ? entry.data.variable_selector.filter((part) => typeof part === "string") : [];
        let source = "";
        if (rawSelector.length === 0) {
          warnings.push("\u6587\u6863\u63D0\u53D6\u5668\u7F3A\u5C11 variable_selector\uFF0C\u5DF2\u7F6E\u7A7A\uFF08\u8FD0\u884C\u65F6\u4F1A\u8FD4\u56DE\u7A7A\u6587\u672C\uFF09");
        } else if (rawSelector[0] === "sys" && rawSelector[1] === "files") {
          warnings.push("\u6587\u6863\u63D0\u53D6\u5668\u7684 sys.files \u6587\u4EF6\u53D8\u91CF\u4E0D\u53EF\u8FC1\u79FB\uFF1B\u8BF7\u5728 Studio \u4E2D\u628A\u8F93\u5165\u6539\u4E3A\u672C\u5730\u6587\u4EF6\u8DEF\u5F84\u6216 JSON \u8DEF\u5F84\u6570\u7EC4");
        } else {
          source = selectorToRef(rawSelector, ctx);
          if (source === "") {
            warnings.push(`\u6587\u6863\u63D0\u53D6\u5668\u7684\u6587\u4EF6\u53D8\u91CF\u9009\u62E9\u5668 ${JSON.stringify(rawSelector)} \u65E0\u6CD5\u6620\u5C04\uFF0C\u5DF2\u7F6E\u7A7A`);
          } else {
            warnings.push(`\u6587\u6863\u63D0\u53D6\u5668\u7684\u6587\u4EF6\u53D8\u91CF\u9009\u62E9\u5668 ${JSON.stringify(rawSelector)} \u5DF2\u6620\u5C04\u4E3A\u672C\u5730\u8DEF\u5F84\u6765\u6E90 ${source}\uFF1BStudio \u4E0D\u8FC1\u79FB\u6587\u4EF6\u53D8\u91CF\uFF0C\u8BF7\u786E\u8BA4\u8BE5\u5F15\u7528\u8F93\u51FA\u672C\u5730\u8DEF\u5F84\u6216 JSON \u8DEF\u5F84\u6570\u7EC4`);
          }
        }
        nodeData.documentSource = source;
        if (entry.data.is_array_file === true) {
          warnings.push("\u6587\u6863\u63D0\u53D6\u5668\u7684 is_array_file \u4EC5\u7528\u4E8E UI \u63D0\u793A\uFF0C\u5DF2\u5FFD\u7565\uFF1BStudio \u6309\u8F93\u5165\u5B9E\u9645\u5F62\u6001\u51B3\u5B9A\u8F93\u51FA\u5B57\u7B26\u4E32\u6216 JSON \u6570\u7EC4");
        }
        break;
      }
      case "list-operator": {
        const rawSelector = Array.isArray(entry.data.variable) ? entry.data.variable.filter((part) => typeof part === "string") : [];
        let source = rawSelector.length > 0 ? selectorToRef(rawSelector, ctx) : "";
        if (source === "") {
          warnings.push("\u5217\u8868\u64CD\u4F5C\u7B26\u7F3A\u5C11\u53EF\u6620\u5C04\u7684\u8F93\u5165\u53D8\u91CF\u9009\u62E9\u5668\uFF0C\u5DF2\u56DE\u9000\u4E3A {{input}}");
          source = "{{input}}";
        }
        nodeData.listSource = source;
        warnings.push("\u5217\u8868\u64CD\u4F5C\u7B26\u5728 Studio \u4E2D\u8981\u6C42\u8F93\u5165\u89E3\u6790\u4E3A JSON \u6570\u7EC4\u6587\u672C\uFF1BDify \u6570\u7EC4\u53D8\u91CF\u9700\u6539\u4E3A JSON \u6587\u672C\u6765\u6E90");
        const typeAlias = (value) => {
          const text = (asString(value) ?? "").trim().toLowerCase();
          if (STUDIO_LIST_ITEM_TYPES.includes(text)) return text;
          const match = text.match(/^array\[(string|number|boolean|file)\]$/);
          return match ? match[1] : void 0;
        };
        const itemType = typeAlias(entry.data.item_var_type) ?? typeAlias(entry.data.var_type);
        nodeData.listItemType = itemType ?? "string";
        if (!itemType) {
          warnings.push("\u5217\u8868\u64CD\u4F5C\u7B26\u7684\u5143\u7D20\u7C7B\u578B\u7F13\u5B58\u672A\u8FC1\u79FB\u6216\u4E0D\u53D7\u652F\u6301\uFF08array[object] \u4E5F\u4E0D\u652F\u6301\uFF09\uFF0C\u5DF2\u9ED8\u8BA4\u6309 string \u5904\u7406\uFF1B\u8BF7\u5728 Studio \u9009\u62E9\u5143\u7D20\u7C7B\u578B");
        }
        const filterRaw = isRecord12(entry.data.filter_by) ? entry.data.filter_by : void 0;
        const rawConditions = Array.isArray(filterRaw?.conditions) ? filterRaw.conditions : [];
        if (rawConditions.length > 20) {
          warnings.push(`\u5217\u8868\u64CD\u4F5C\u7B26\u6709 ${rawConditions.length} \u4E2A\u8FC7\u6EE4\u6761\u4EF6\uFF0C\u8D85\u8FC7\u4E0A\u9650 20\uFF0C\u591A\u4F59\u7684\u5DF2\u5FFD\u7565`);
        }
        const conditions = [];
        for (const rawCondition of rawConditions.slice(0, 20)) {
          if (!isRecord12(rawCondition)) {
            warnings.push("\u5217\u8868\u64CD\u4F5C\u7B26\u8FC7\u6EE4\u6761\u4EF6\u4E0D\u662F\u5BF9\u8C61\uFF0C\u5DF2\u8DF3\u8FC7");
            continue;
          }
          const rawOperator = (asString(rawCondition.comparison_operator) ?? asString(rawCondition.operator) ?? "contains").trim();
          const operator = STUDIO_LIST_OPERATORS.includes(rawOperator) ? rawOperator : "contains";
          if (rawOperator !== operator) {
            warnings.push(`\u5217\u8868\u64CD\u4F5C\u7B26\u7684\u6BD4\u8F83\u8FD0\u7B97\u7B26\u300C${rawOperator || "(\u7A7A)"}\u300D\u4E0D\u652F\u6301\uFF0C\u5DF2\u6309 contains \u5BFC\u5165`);
          }
          const rawValue = rawCondition.value;
          let value = "";
          if (typeof rawValue === "string") {
            value = convertImportText(rawValue, ctx);
          } else if (typeof rawValue === "number" || typeof rawValue === "boolean") {
            value = String(rawValue);
          } else if (Array.isArray(rawValue)) {
            value = JSON.stringify(rawValue.slice(0, 100).map((item) => typeof item === "string" ? convertImportText(item, ctx) : String(item)));
          }
          conditions.push({
            key: (asString(rawCondition.key) ?? "").trim(),
            operator,
            value
          });
        }
        nodeData.listFilter = { enabled: filterRaw?.enabled === true, conditions };
        const extractRaw = isRecord12(entry.data.extract_by) ? entry.data.extract_by : void 0;
        let serial = "1";
        if (typeof extractRaw?.serial === "string" && extractRaw.serial.trim() !== "") {
          serial = convertImportText(extractRaw.serial, ctx);
        } else if (typeof extractRaw?.serial === "number") {
          serial = String(extractRaw.serial);
        }
        nodeData.listExtract = { enabled: extractRaw?.enabled === true, serial };
        const orderRaw = isRecord12(entry.data.order_by) ? entry.data.order_by : void 0;
        let orderKey = "";
        if (Array.isArray(orderRaw?.key)) {
          orderKey = orderRaw.key.filter((part) => typeof part === "string").slice(-1)[0] ?? "";
        } else {
          orderKey = (asString(orderRaw?.key) ?? "").trim();
        }
        const directionRaw = (asString(orderRaw?.value) ?? asString(orderRaw?.direction) ?? "asc").trim().toLowerCase();
        nodeData.listOrder = {
          enabled: orderRaw?.enabled === true,
          key: orderKey.slice(0, 100),
          direction: directionRaw === "desc" ? "desc" : "asc"
        };
        const limitRaw = isRecord12(entry.data.limit) ? entry.data.limit : void 0;
        let size = 10;
        const rawSize = asFiniteNumber(limitRaw?.size);
        if (rawSize !== void 0) size = Math.floor(rawSize);
        else if (limitRaw?.enabled === true) {
          size = -1;
          warnings.push("\u5217\u8868\u64CD\u4F5C\u7B26 limit \u5DF2\u542F\u7528\u4F46\u7F3A\u5C11 size\uFF0C\u6309\u4E0D\u9650\u5236\uFF08-1\uFF09\u5BFC\u5165");
        }
        nodeData.listLimit = {
          enabled: limitRaw?.enabled === true,
          size: Math.min(1e5, Math.max(-1, size))
        };
        break;
      }
      case "trigger-schedule": {
        const modeRaw = asString(entry.data.mode) ?? "visual";
        const frequencyRaw = asString(entry.data.frequency) ?? "daily";
        nodeData.scheduleMode = modeRaw;
        nodeData.scheduleFrequency = frequencyRaw;
        nodeData.scheduleCronExpression = asString(entry.data.cron_expression) ?? "";
        nodeData.scheduleTimezone = asString(entry.data.timezone) ?? "UTC";
        const rawVisual = isRecord12(entry.data.visual_config) ? entry.data.visual_config : void 0;
        const visual = defaultScheduleVisualConfig();
        if (rawVisual) {
          const time = asString(rawVisual.time);
          if (time !== void 0) visual.time = time;
          if (Array.isArray(rawVisual.weekdays)) {
            visual.weekdays = rawVisual.weekdays.filter((item) => typeof item === "string").map((item) => item);
          }
          const onMinute = asFiniteNumber(rawVisual.on_minute);
          if (onMinute !== void 0) visual.onMinute = onMinute;
          if (Array.isArray(rawVisual.monthly_days)) {
            visual.monthlyDays = rawVisual.monthly_days.map((item) => {
              if (item === "last") return "last";
              return typeof item === "number" ? item : Number(item);
            });
          }
        }
        nodeData.scheduleVisualConfig = visual;
        nodeData.scheduleEnabled = true;
        break;
      }
      case "trigger-integration": {
        nodeData.integrationEventName = (asString(entry.data.event_name) ?? "").trim();
        nodeData.integrationEventLabel = (asString(entry.data.event_label) ?? "").trim();
        nodeData.integrationProviderId = (asString(entry.data.provider_id) ?? "").trim();
        nodeData.integrationProviderType = (asString(entry.data.provider_type) ?? "").trim();
        nodeData.integrationProviderName = (asString(entry.data.provider_name) ?? "").trim();
        nodeData.integrationSubscriptionId = (asString(entry.data.subscription_id) ?? "").trim();
        nodeData.integrationPluginUniqueIdentifier = (asString(entry.data.plugin_unique_identifier) ?? "").trim();
        nodeData.integrationPluginId = (asString(entry.data.plugin_id) ?? "").trim();
        nodeData.integrationVersion = (asString(entry.data.version) ?? "").trim();
        nodeData.integrationEventNodeVersion = (asString(entry.data.event_node_version) ?? "").trim();
        const rawParameters = entry.data.event_parameters;
        if (isRecord12(rawParameters)) {
          const parameters = {};
          for (const [name2, value] of Object.entries(rawParameters)) {
            if (isRecord12(value) && typeof value.type === "string" && Object.prototype.hasOwnProperty.call(value, "value")) {
              if (value.type !== "constant") {
                ctx.warnings.push(`\u96C6\u6210\u89E6\u53D1\u5668\u4E8B\u4EF6\u53C2\u6570\u300C${name2}\u300D\u7684\u7C7B\u578B\u300C${value.type}\u300D\u4E0D\u652F\u6301\uFF0C\u6309\u5E38\u91CF\u503C\u5BFC\u5165`);
              }
              parameters[name2] = value.value;
            } else {
              parameters[name2] = value;
            }
          }
          nodeData.integrationEventParameters = JSON.stringify(parameters);
        } else if (rawParameters !== void 0 && rawParameters !== null) {
          ctx.warnings.push(`\u96C6\u6210\u89E6\u53D1\u5668\u300C${entry.data.title || entry.id}\u300D\u7684 event_parameters \u4E0D\u662F\u5BF9\u8C61\uFF0C\u5DF2\u5FFD\u7565`);
        }
        if (isRecord12(entry.data.output_schema)) {
          nodeData.integrationOutputSchema = JSON.stringify(entry.data.output_schema);
        } else if (entry.data.output_schema !== void 0 && entry.data.output_schema !== null) {
          ctx.warnings.push(`\u96C6\u6210\u89E6\u53D1\u5668\u300C${entry.data.title || entry.id}\u300D\u7684 output_schema \u4E0D\u662F\u5BF9\u8C61\uFF0C\u5DF2\u5FFD\u7565`);
        }
        if (isRecord12(entry.data.event_configurations)) {
          nodeData.integrationEventConfigurations = JSON.stringify(entry.data.event_configurations);
        }
        warnings.push(`\u96C6\u6210\u89E6\u53D1\u5668\u300C${entry.data.title || entry.id}\u300D\u5BFC\u5165\u4E3A Studio \u672C\u5730\u4E8B\u4EF6\u89E6\u53D1\u5668\uFF1ADify \u63D2\u4EF6\u8BA2\u9605/provider \u56DE\u8C03\u4E0D\u8FC1\u79FB\uFF0C\u672C\u5730\u901A\u8FC7 /integration-event \u6CE8\u5165\u4E8B\u4EF6\uFF1B\u8BF7\u6838\u5BF9\u4E8B\u4EF6\u53C2\u6570\u4E0E\u8F93\u51FA Schema`);
        break;
      }
      case "trigger-webhook": {
        const method = (asString(entry.data.method) ?? "POST").trim().toUpperCase();
        const contentType = (asString(entry.data.content_type) ?? "application/json").trim().toLowerCase();
        nodeData.webhookMethod = method;
        nodeData.webhookContentType = contentType;
        nodeData.webhookHeaders = Array.isArray(entry.data.headers) ? entry.data.headers : [];
        nodeData.webhookParams = Array.isArray(entry.data.params) ? entry.data.params : [];
        nodeData.webhookBody = Array.isArray(entry.data.body) ? entry.data.body : [];
        nodeData.webhookAsyncMode = entry.data.async_mode !== false;
        const statusCode = entry.data.status_code;
        nodeData.webhookStatusCode = typeof statusCode === "number" ? statusCode : typeof statusCode === "string" && statusCode.trim() !== "" ? Number(statusCode) : 200;
        nodeData.webhookResponseBody = asString(entry.data.response_body) ?? "";
        if (entry.data.async_mode === false) {
          warnings.push(`Webhook \u89E6\u53D1\u5668\u300C${entry.data.title || entry.id}\u300D\u5728 Dify \u4E2D async_mode=false\uFF1B\u672C\u5730\u5C06\u7B49\u5F85\u8FD0\u884C\u7ED3\u675F\u540E\u518D\u8FD4\u56DE\uFF0CDify \u4FA7\u4ECD\u53EF\u80FD\u6309\u5F02\u6B65\u6267\u884C`);
        }
        warnings.push(`Webhook \u89E6\u53D1\u5668\u300C${entry.data.title || entry.id}\u300D\u5BFC\u5165\u4E3A Studio \u672C\u5730 Webhook \u5165\u53E3\uFF1ADify \u7684 webhook_url/webhook_debug_url \u4E0D\u8FC1\u79FB\uFF0C\u672C\u5730\u5730\u5740\u7531\u5E94\u7528\u4E0E\u8282\u70B9\u751F\u6210\uFF0C\u8C03\u7528\u53D7 DSH \u672C\u5730\u8BA4\u8BC1\u8FB9\u754C\u4FDD\u62A4\uFF1B\u8BF7\u6838\u5BF9\u8BF7\u6C42\u53C2\u6570\u4E0E\u54CD\u5E94\u8BBE\u7F6E`);
        break;
      }
      case "human-input": {
        nodeData.formContent = convertImportText(asString(entry.data.form_content) ?? "", ctx);
        nodeData.humanInputs = convertDifyHumanInputFields(entry.data.inputs, ctx);
        nodeData.humanActions = convertDifyHumanInputActions(entry.data.user_actions, ctx);
        const timeout = convertDifyHumanTimeout(
          entry.data.timeout,
          entry.data.timeout_unit,
          ctx,
          `\u4EBA\u5DE5\u4ECB\u5165\u8282\u70B9\u300C${entry.data.title || entry.id}\u300D`
        );
        nodeData.humanTimeout = timeout.timeout;
        nodeData.humanTimeoutUnit = timeout.unit;
        if (nodeData.humanActions.length === 0) {
          warnings.push(`\u4EBA\u5DE5\u4ECB\u5165\u8282\u70B9\u300C${entry.data.title || entry.id}\u300D\u6CA1\u6709\u52A8\u4F5C\u6309\u94AE\uFF1B\u5BFC\u5165\u540E\u9700\u5728 Studio \u6DFB\u52A0\u52A8\u4F5C\u5E76\u8FDE\u63A5\u51FA\u7EBF`);
        }
        if (Array.isArray(entry.data.delivery_methods) && entry.data.delivery_methods.length > 0) {
          warnings.push(`\u4EBA\u5DE5\u4ECB\u5165\u8282\u70B9\u300C${entry.data.title || entry.id}\u300D\u7684 delivery_methods\uFF08WebApp/Email/Slack \u7B49\u6295\u9012\uFF09\u4E0D\u8FC1\u79FB\uFF1BStudio \u4EC5\u63D0\u4F9B\u672C\u5730\u8868\u5355\u505C\u9760`);
        }
        if (entry.data.version === "2" || entry.data.version === 2 || entry.data.recipients_spec !== void 0 || entry.data.message_template !== void 0) {
          warnings.push(`\u4EBA\u5DE5\u4ECB\u5165\u8282\u70B9\u300C${entry.data.title || entry.id}\u300D\u7684 v2 \u6536\u4EF6\u4EBA/\u6D88\u606F\u6A21\u677F/\u8C03\u8BD5\u901A\u9053\u4E0D\u8FC1\u79FB\uFF1B\u8868\u5355\u5B57\u6BB5\u3001\u52A8\u4F5C\u4E0E\u8D85\u65F6\u4ECD\u6309 v1 \u8868\u5355\u5BFC\u5165`);
        }
        break;
      }
      case "loop": {
        const rawCount = asFiniteNumber(entry.data.loop_count);
        let loopCount = 10;
        if (rawCount === void 0) {
          if (entry.data.loop_count !== void 0) {
            warnings.push(`\u5FAA\u73AF\u8282\u70B9\u300C${entry.data.title || entry.id}\u300D\u7684 loop_count \u4E0D\u662F\u6570\u5B57\uFF0C\u5DF2\u6309 10 \u5BFC\u5165`);
          }
        } else {
          if (!Number.isInteger(rawCount) || rawCount < 1 || rawCount > STUDIO_LOOP_MAX_COUNT) {
            warnings.push(`\u5FAA\u73AF\u8282\u70B9\u300C${entry.data.title || entry.id}\u300D\u7684 loop_count=${String(rawCount)} \u8D85\u51FA 1\u2013${STUDIO_LOOP_MAX_COUNT} \u6216\u4E0D\u662F\u6574\u6570\uFF0C\u5DF2\u9650\u5236`);
          }
          loopCount = Math.min(STUDIO_LOOP_MAX_COUNT, Math.max(1, Math.floor(rawCount)));
        }
        nodeData.loopCount = loopCount;
        nodeData.loopVariables = convertDifyLoopVariables(entry.data.loop_variables, ctx);
        nodeData.breakConditions = convertDifyLoopBreakConditions(entry.data.break_conditions, ctx);
        nodeData.breakLogic = entry.data.logical_operator === "or" ? "or" : "and";
        if (entry.data.error_handle_mode !== void 0 && entry.data.error_handle_mode !== null) {
          warnings.push(`\u5FAA\u73AF\u8282\u70B9\u300C${entry.data.title || entry.id}\u300D\u7684 error_handle_mode \u4E0D\u53D7\u652F\u6301\uFF0C\u5DF2\u5FFD\u7565`);
        }
        nodeData.bodyOrder = containerBodyOrders.get(entry.rawId) ?? [];
        if (nodeData.bodyOrder.length === 0) {
          warnings.push(`\u5FAA\u73AF\u8282\u70B9\u300C${entry.data.title || entry.id}\u300D\u6CA1\u6709\u5B50\u6B65\u9AA4\uFF1B\u5BFC\u5165\u540E\u9700\u5728 Studio \u6DFB\u52A0\u6B65\u9AA4`);
        }
        warnings.push(`\u5FAA\u73AF\u8282\u70B9\u300C${entry.data.title || entry.id}\u300D\u4EC5\u8FC1\u79FB\u7EBF\u6027\u5B50\u6B65\u9AA4\uFF1B\u6761\u4EF6\u5206\u652F\u3001\u5D4C\u5957\u5FAA\u73AF/\u8FED\u4EE3\u7B49\u7ED3\u6784\u4E0D\u4F1A\u5B8C\u6574\u4FDD\u7559`);
        break;
      }
      case "iteration": {
        const rawSelector = Array.isArray(entry.data.iterator_selector) ? entry.data.iterator_selector.filter((part) => typeof part === "string") : [];
        if (rawSelector.length > 0) {
          const mapped = selectorToRef(rawSelector, ctx);
          nodeData.iteratorSource = mapped !== "" ? mapped : "{{input}}";
        } else {
          nodeData.iteratorSource = "{{input}}";
          warnings.push(`\u8FED\u4EE3\u8282\u70B9\u300C${entry.data.title || entry.id}\u300D\u7F3A\u5C11 iterator_selector\uFF0C\u5DF2\u6309 {{input}} \u5BFC\u5165`);
        }
        const outputSelector = Array.isArray(entry.data.output_selector) ? entry.data.output_selector.filter((part) => typeof part === "string") : [];
        if (outputSelector.length > 0) {
          nodeData.outputNodeId = idMap.get(outputSelector[0]) ?? outputSelector[0];
          nodeData.outputField = outputSelector.slice(1).join(".") || "text";
        } else {
          warnings.push(`\u8FED\u4EE3\u8282\u70B9\u300C${entry.data.title || entry.id}\u300D\u7F3A\u5C11 output_selector\uFF0C\u5BFC\u5165\u540E\u9700\u9009\u62E9\u8F93\u51FA\u6B65\u9AA4`);
        }
        nodeData.bodyOrder = containerBodyOrders.get(entry.rawId) ?? [];
        if (nodeData.bodyOrder.length === 0) {
          warnings.push(`\u8FED\u4EE3\u8282\u70B9\u300C${entry.data.title || entry.id}\u300D\u6CA1\u6709\u5B50\u6B65\u9AA4\uFF1B\u5BFC\u5165\u540E\u9700\u5728 Studio \u6DFB\u52A0\u6B65\u9AA4`);
        }
        nodeData.isParallel = entry.data.is_parallel === true;
        let parallelNums = 10;
        const parallelRaw = asFiniteNumber(entry.data.parallel_nums);
        if (parallelRaw !== void 0) {
          if (parallelRaw < 1 || parallelRaw > STUDIO_ITERATION_MAX_PARALLEL) {
            warnings.push(`\u8FED\u4EE3\u8282\u70B9\u300C${entry.data.title || entry.id}\u300Dparallel_nums=${String(parallelRaw)} \u8D85\u51FA 1\u2013${STUDIO_ITERATION_MAX_PARALLEL}\uFF0C\u5DF2\u9650\u5236`);
          }
          parallelNums = Math.min(
            STUDIO_ITERATION_MAX_PARALLEL,
            Math.max(1, Math.floor(parallelRaw))
          );
        }
        nodeData.parallelNums = parallelNums;
        const modeRaw = asString(entry.data.error_handle_mode) ?? "terminated";
        let mode = "terminated";
        if (STUDIO_ITERATION_ERROR_MODES.includes(modeRaw)) {
          mode = modeRaw;
        } else {
          warnings.push(`\u8FED\u4EE3\u8282\u70B9\u300C${entry.data.title || entry.id}\u300D\u7684 error_handle_mode="${modeRaw}" \u4E0D\u652F\u6301\uFF0C\u5DF2\u6309 terminated \u5BFC\u5165`);
        }
        nodeData.errorHandleMode = mode;
        nodeData.flattenOutput = entry.data.flatten_output !== false;
        const iteratorInputType = asString(entry.data.iterator_input_type);
        if (iteratorInputType !== void 0 && iteratorInputType.trim() !== "") {
          nodeData.iteratorInputType = iteratorInputType.trim();
        }
        const iteratorOutputType = asString(entry.data.output_type);
        if (iteratorOutputType !== void 0 && iteratorOutputType.trim() !== "") {
          nodeData.iteratorOutputType = iteratorOutputType.trim();
        }
        warnings.push(`\u8FED\u4EE3\u8282\u70B9\u300C${entry.data.title || entry.id}\u300D\u4EC5\u8FC1\u79FB\u7EBF\u6027\u987A\u5E8F\u5B50\u6B65\u9AA4\uFF1BDify \u8FED\u4EE3\u4F53\u4E2D\u7684\u5206\u652F\u3001\u5D4C\u5957\u4E0E\u5FAA\u73AF\u7ED3\u6784\u4E0D\u4F1A\u5B8C\u6574\u4FDD\u7559`);
        break;
      }
      case "agent": {
        const { system, user } = convertLlmPromptTemplate(entry.data.prompt_template, warnings);
        if (system.length > 0) nodeData.systemPrompt = convertImportText(system.join("\n\n"), ctx);
        nodeData.prompt = user.length > 0 ? convertImportText(user.join("\n\n"), ctx) : "{{input}}";
        warnings.push("Dify Agent \u8282\u70B9\u7684\u7B56\u7565/\u5DE5\u5177/\u6A21\u578B\u914D\u7F6E\u672A\u5BFC\u5165\uFF1A\u4F7F\u7528 DSH Agent \u9ED8\u8BA4 preset \u4E0E\u5DE5\u5177\uFF1B\u9700\u8981\u65F6\u8BF7\u8BBE\u7F6E Agent \u8282\u70B9\u7684 presetId / \u5DE5\u4F5C\u76EE\u5F55");
        break;
      }
      case "code": {
        const languageRaw = asString(entry.data.code_language) ?? "python3";
        if (languageRaw !== "python3" && languageRaw !== "javascript") {
          warnings.push(`\u4EE3\u7801\u8282\u70B9\u8BED\u8A00 "${languageRaw}" \u4E0D\u652F\u6301\uFF0C\u6309 python \u5904\u7406`);
        }
        nodeData.language = languageRaw === "javascript" ? "javascript" : "python";
        nodeData.code = asString(entry.data.code) ?? "";
        const variables = Array.isArray(entry.data.variables) ? entry.data.variables : [];
        if (variables.length > 0) {
          warnings.push(`\u4EE3\u7801\u8282\u70B9\u7684 ${variables.length} \u4E2A Dify \u8F93\u5165\u53D8\u91CF\u5DF2\u4E22\u5F03\uFF1ADSH \u4EE3\u7801\u5951\u7EA6\u4E3A main(inputs)\uFF0Cinputs \u56FA\u5B9A\u4E3A {input, vars, nodes}`);
        }
        break;
      }
      case "http": {
        const methodRaw = (asString(entry.data.method) ?? "GET").toUpperCase();
        if (HTTP_METHODS.includes(methodRaw)) {
          nodeData.method = methodRaw;
        } else {
          warnings.push(`HTTP \u65B9\u6CD5 "${methodRaw}" \u4E0D\u652F\u6301\uFF0C\u6309 GET \u5904\u7406`);
          nodeData.method = "GET";
        }
        nodeData.url = convertImportText(asString(entry.data.url) ?? "", ctx);
        const headers = parseHeaderPairs(entry.data.headers, warnings).map((header) => ({ name: header.name, value: convertImportText(header.value, ctx) }));
        convertAuthorization(entry.data.authorization, headers, ctx, warnings);
        nodeData.headers = headers;
        const params = parseParamPairs(entry.data.params, warnings);
        if (params.length > 0) {
          nodeData.url = appendQueryParams(nodeData.url, params, warnings);
        }
        nodeData.body = convertImportText(convertHttpBody(entry.data.body, warnings), ctx);
        const timeoutMs = convertHttpTimeout(entry.data.timeout, warnings);
        if (timeoutMs !== void 0) nodeData.timeoutMs = timeoutMs;
        warnings.push("HTTP \u8282\u70B9\u63D0\u793A\uFF1ADSH \u4E0D\u8DDF\u968F\u91CD\u5B9A\u5411\u4E14\u7981\u6B62\u8BBF\u95EE\u79C1\u7F51/\u5185\u7F51\u5730\u5740\uFF0C\u4E0E Dify \u884C\u4E3A\u53EF\u80FD\u4E0D\u540C");
        break;
      }
      case "if-else": {
        const cases = Array.isArray(entry.data.cases) ? entry.data.cases : [];
        let logic = "and";
        let conditions = [];
        if (cases.length > 0) {
          const firstCase = cases[0];
          if (isRecord12(firstCase)) {
            logic = firstCase.logical_operator === "or" ? "or" : "and";
            conditions = (Array.isArray(firstCase.conditions) ? firstCase.conditions : []).map((condition) => convertDifyCondition(condition, ctx)).filter((condition) => condition !== void 0);
            const caseId = asString(firstCase.case_id);
            if (caseId) ifElseFirstCase.set(entry.id, caseId);
          }
          if (cases.length > 1) {
            warnings.push(`\u6761\u4EF6\u5206\u652F\u6709 ${cases.length} \u4E2A case\uFF0C\u4EC5\u7B2C\u4E00\u4E2A case \u6620\u5C04\u4E3A true \u5206\u652F\uFF0C\u5176\u4F59 case \u7684\u51FA\u7EBF\u6309 false \u5904\u7406\uFF08\u53EF\u80FD\u4EA7\u751F\u591A\u6761 false \u51FA\u7EBF\uFF09`);
          }
        } else {
          logic = entry.data.logical_operator === "or" ? "or" : "and";
          conditions = (Array.isArray(entry.data.conditions) ? entry.data.conditions : []).map((condition) => convertDifyCondition(condition, ctx)).filter((condition) => condition !== void 0);
        }
        nodeData.logic = logic;
        nodeData.conditions = conditions;
        if (conditions.length === 0) {
          warnings.push("\u6761\u4EF6\u5206\u652F\u6CA1\u6709\u6709\u6548\u6761\u4EF6\uFF1B\u8FD0\u884C\u65F6\u4F1A\u8981\u6C42\u81F3\u5C11\u4E00\u4E2A\u6761\u4EF6");
        }
        break;
      }
      case "template-transform": {
        nodeData.template = convertImportText(asString(entry.data.template) ?? "", ctx);
        const variables = Array.isArray(entry.data.variables) ? entry.data.variables : [];
        if (variables.length > 0) {
          warnings.push(`\u6A21\u677F\u8282\u70B9\u7684 ${variables.length} \u4E2A\u53D8\u91CF\u58F0\u660E\u5DF2\u4E22\u5F03\uFF08\u6A21\u677F\u4E2D\u7684 {{#...#}} \u5F15\u7528\u5DF2\u4FDD\u7559\uFF09`);
        }
        break;
      }
      case "variable-assigner": {
        const items = entry.data.items;
        if (Array.isArray(items)) {
          const loopParent = entry.rawParentId !== "" && loopRawIds.has(entry.rawParentId) ? entry.rawParentId : void 0;
          nodeData.assignments = convertAssignerItems(items, ctx, loopParent);
        } else if (isRecord12(entry.data.advanced_settings)) {
          warnings.push("variable-assigner \u4F7F\u7528\u65B0\u7684 advanced_settings \u683C\u5F0F\uFF0C\u4EC5\u652F\u6301\u65E7\u7684 items \u683C\u5F0F\uFF0C\u8D4B\u503C\u5217\u8868\u4E3A\u7A7A");
        }
        break;
      }
      case "end": {
        const rawOutputs = Array.isArray(entry.data.outputs) ? entry.data.outputs : [];
        const outputVariables = [];
        const outputNames = /* @__PURE__ */ new Set();
        for (const rawOutput of rawOutputs.slice(0, 32)) {
          if (!isRecord12(rawOutput)) continue;
          const name2 = (asString(rawOutput.variable) ?? asString(rawOutput.name) ?? "").trim();
          if (!ENV_NAME.test(name2)) {
            warnings.push(`\u8F93\u51FA\u8282\u70B9\u53D8\u91CF\u540D\u300C${name2 || "(\u7A7A)"}\u300D\u4E0D\u5408\u6CD5\uFF0C\u5DF2\u8DF3\u8FC7`);
            continue;
          }
          if (outputNames.has(name2)) {
            warnings.push(`\u8F93\u51FA\u8282\u70B9\u53D8\u91CF\u540D\u300C${name2}\u300D\u91CD\u590D\uFF0C\u5DF2\u8DF3\u8FC7`);
            continue;
          }
          const selector = Array.isArray(rawOutput.value_selector) ? rawOutput.value_selector.filter((part) => typeof part === "string") : [];
          if (selector.length === 0) {
            warnings.push(`\u8F93\u51FA\u8282\u70B9\u53D8\u91CF\u300C${name2}\u300D\u7F3A\u5C11 value_selector\uFF0C\u5DF2\u8DF3\u8FC7`);
            continue;
          }
          const value = selectorToRef(selector, ctx);
          if (value === "") {
            warnings.push(`\u8F93\u51FA\u8282\u70B9\u53D8\u91CF\u300C${name2}\u300D\u7684 value_selector \u65E0\u6CD5\u6620\u5C04\uFF0C\u5DF2\u8DF3\u8FC7`);
            continue;
          }
          const typeRaw = (asString(rawOutput.value_type) ?? "string").trim();
          const type = STUDIO_OUTPUT_VALUE_TYPES.includes(typeRaw) ? typeRaw : "string";
          outputNames.add(name2);
          outputVariables.push({ name: name2, value, type });
        }
        if (outputVariables.length > 0) {
          nodeData.outputs = outputVariables;
        }
        break;
      }
      case "answer": {
        nodeData.answer = convertImportText(asString(entry.data.answer) ?? "", ctx) || "{{input}}";
        const variables = Array.isArray(entry.data.variables) ? entry.data.variables : [];
        if (variables.length > 0) {
          warnings.push(`\u56DE\u7B54\u8282\u70B9\u7684 ${variables.length} \u4E2A\u53D8\u91CF\u58F0\u660E\u5DF2\u4E22\u5F03\uFF08\u6A21\u677F\u4E2D\u7684 {{#...#}} \u5F15\u7528\u5DF2\u4FDD\u7559\uFF09`);
        }
        break;
      }
      case "knowledge-retrieval": {
        nodeData.knowledgeBaseId = "";
        nodeData.query = "{{input}}";
        const multiConfig = isRecord12(entry.data.multiple_retrieval_config) ? entry.data.multiple_retrieval_config : void 0;
        const singleConfig = isRecord12(entry.data.single_retrieval_config) ? entry.data.single_retrieval_config : void 0;
        const config = multiConfig ?? singleConfig;
        const topKRaw = config ? asFiniteNumber(config.top_k) : void 0;
        nodeData.topK = topKRaw !== void 0 ? Math.min(10, Math.max(1, Math.floor(topKRaw))) : 3;
        const thresholdRaw = config ? asFiniteNumber(config.score_threshold) : void 0;
        nodeData.scoreThreshold = thresholdRaw !== void 0 && thresholdRaw >= 0 ? Math.min(thresholdRaw, 1e6) : 0;
        const datasetIds = Array.isArray(entry.data.dataset_ids) ? entry.data.dataset_ids : [];
        if (datasetIds.length > 0) {
          warnings.push("Dify \u77E5\u8BC6\u5E93\u6570\u636E\u96C6\u9700\u8981\u91CD\u65B0\u7ED1\u5B9A\u5230\u672C\u5730\u77E5\u8BC6\u5E93");
        }
        const selector = Array.isArray(entry.data.query_variable_selector) ? entry.data.query_variable_selector.filter((part) => typeof part === "string") : [];
        if (selector.length > 0 && !(selector.length === 2 && selector[0] === "sys" && selector[1] === "query")) {
          warnings.push("\u67E5\u8BE2\u53D8\u91CF\u9009\u62E9\u5668\u5DF2\u7B80\u5316\u4E3A {{input}}");
        }
        const hasReranking = [multiConfig, singleConfig].some((candidate2) => candidate2 !== void 0 && (candidate2.reranking_enable === true || candidate2.reranking_mode !== void 0 && candidate2.reranking_mode !== null || candidate2.weights !== void 0 && candidate2.weights !== null));
        if (hasReranking) {
          warnings.push("\u77E5\u8BC6\u68C0\u7D22\u8282\u70B9\u7684 reranking/\u6743\u91CD\u914D\u7F6E\u4E0D\u652F\u6301\uFF0C\u5DF2\u5FFD\u7565");
        }
        break;
      }
    }
    const retryRaw = entry.data.retry_config;
    const errorStrategyRaw = entry.data.error_strategy;
    const defaultsRaw = entry.data.default_value;
    if (isErrorHandlingKind(entry.kind)) {
      const retryConfig = normalizeRetryConfig(retryRaw);
      if (retryConfig) nodeData.retryConfig = retryConfig;
      const strategy = normalizeErrorStrategy(errorStrategyRaw);
      if (errorStrategyRaw !== void 0 && errorStrategyRaw !== "none" && strategy === void 0) {
        warnings.push(`\u8282\u70B9\u300C${title || entry.id}\u300D\u7684 error_strategy="${String(errorStrategyRaw)}" \u4E0D\u652F\u6301\uFF0C\u5DF2\u5FFD\u7565`);
      }
      if (strategy === "default-value") {
        nodeData.errorStrategy = "default-value";
        const defaults = importDifyDefaultValues(entry.kind, defaultsRaw, warnings);
        if (defaults.length > 0) nodeData.defaultValues = defaults;
        else if (defaultsRaw !== void 0) warnings.push(`\u8282\u70B9\u300C${title || entry.id}\u300D\u7684 default_value \u4E3A\u7A7A\u6216\u5168\u90E8\u65E0\u6548\uFF0C\u5DF2\u5FFD\u7565`);
      } else if (strategy === "fail-branch") {
        nodeData.errorStrategy = "fail-branch";
        if (defaultsRaw !== void 0) {
          warnings.push(`\u8282\u70B9\u300C${title || entry.id}\u300D\u7684 error_strategy \u4E3A fail-branch\uFF0Cdefault_value \u5DF2\u5FFD\u7565`);
        }
      } else if (defaultsRaw !== void 0) {
        warnings.push(`\u8282\u70B9\u300C${title || entry.id}\u300D\u5B58\u5728 default_value \u4F46\u672A\u8BBE\u7F6E default-value \u7B56\u7565\uFF0C\u5DF2\u5FFD\u7565`);
      }
    } else if (retryRaw !== void 0 || errorStrategyRaw !== void 0 || defaultsRaw !== void 0) {
      warnings.push(`\u8282\u70B9\u300C${title || entry.id}\u300D\u7C7B\u578B ${entry.kind} \u4E0D\u652F\u6301\u9519\u8BEF\u5904\u7406\u914D\u7F6E\uFF0C\u5DF2\u5FFD\u7565 retry_config/error_strategy/default_value`);
    }
    const rawParentStudioId = entry.rawParentId !== "" ? idMap.get(entry.rawParentId) ?? entry.rawParentId : "";
    studioNodes.push({
      id: entry.id,
      type: entry.kind,
      position: entry.position,
      data: nodeData,
      ...rawParentStudioId !== "" ? { containerId: rawParentStudioId } : {}
    });
  }
  const keptIds = new Set(studioNodes.map((node) => node.id));
  const kindById = new Map(studioNodes.map((node) => [node.id, node.type]));
  const nodeById = new Map(studioNodes.map((node) => [node.id, node]));
  const rawParentByRawId = new Map(parsed.map((entry) => [entry.rawId, entry.rawParentId]));
  const studioEdges = [];
  const usedEdgeIds = /* @__PURE__ */ new Set();
  let edgeIndex = 0;
  for (const rawEdge of rawEdges) {
    edgeIndex += 1;
    if (!isRecord12(rawEdge)) continue;
    const rawSource = asString(rawEdge.source) ?? "";
    const rawTarget = asString(rawEdge.target) ?? "";
    if (containerStartRawIds.has(rawSource) || containerStartRawIds.has(rawTarget)) {
      continue;
    }
    const sourceParent = rawParentByRawId.get(rawSource);
    const targetParent = rawParentByRawId.get(rawTarget);
    const sourceIsBodyChild = sourceParent !== void 0 && sourceParent !== "";
    const targetIsBodyChild = targetParent !== void 0 && targetParent !== "";
    if (sourceIsBodyChild && targetIsBodyChild) {
      continue;
    }
    if (sourceIsBodyChild || targetIsBodyChild) {
      warnings.push(`\u8FED\u4EE3\u4F53\u5B50\u6B65\u9AA4\u4E0E\u5916\u90E8\u8282\u70B9\u4E4B\u95F4\u7684\u8FDE\u7EBF ${rawSource} \u2192 ${rawTarget} \u4E0D\u53D7\u652F\u6301\uFF0C\u5DF2\u5220\u9664`);
      continue;
    }
    const source = idMap.get(rawSource) ?? rawSource;
    const target = idMap.get(rawTarget) ?? rawTarget;
    if (!keptIds.has(source) || !keptIds.has(target)) {
      warnings.push(`\u8FDE\u7EBF ${rawSource} \u2192 ${rawTarget} \u7684\u7AEF\u70B9\u88AB\u8DF3\u8FC7\u6216\u4E0D\u5B58\u5728\uFF0C\u5DF2\u5220\u9664`);
      continue;
    }
    if (source === target) {
      warnings.push(`\u8FDE\u7EBF ${source} \u2192 ${target} \u662F\u81EA\u73AF\uFF0C\u5DF2\u5220\u9664`);
      continue;
    }
    let sourceHandle = "out";
    const rawHandle = asString(rawEdge.sourceHandle) ?? "";
    if (rawHandle === "fail-branch") {
      if (nodeById.get(source)?.data.errorStrategy === "fail-branch") {
        sourceHandle = "fail-branch";
      } else {
        warnings.push(`\u8FDE\u7EBF ${source} \u2192 ${target} \u4F7F\u7528\u5F02\u5E38\u51FA\u53E3\uFF0C\u4F46\u6E90\u8282\u70B9\u672A\u542F\u7528\u5F02\u5E38\u5206\u652F\uFF0C\u5DF2\u5220\u9664`);
        continue;
      }
    } else if (kindById.get(source) === "if-else") {
      const handle = rawHandle;
      const firstCaseId = ifElseFirstCase.get(source);
      if (handle === "true") sourceHandle = "true";
      else if (handle === "false") sourceHandle = "false";
      else if (firstCaseId !== void 0 && handle === firstCaseId) sourceHandle = "true";
      else {
        sourceHandle = "false";
        if (handle !== "" && handle !== "false") {
          warnings.push(`\u6761\u4EF6\u5206\u652F\u51FA\u7EBF\u53E5\u67C4 "${handle}" \u4E0D\u662F\u7B2C\u4E00\u4E2A case\uFF0C\u5DF2\u6309 false \u5206\u652F\u5904\u7406`);
        }
      }
    } else if (kindById.get(source) === "question-classifier") {
      const classes = nodeById.get(source)?.data.classes ?? [];
      const mapped = classifierHandleMaps.get(source)?.get(rawHandle) ?? rawHandle;
      if (mapped !== "" && classes.some((item) => item.id === mapped)) {
        sourceHandle = mapped;
      } else {
        const byName = classes.find((item) => item.name === rawHandle);
        if (byName) {
          sourceHandle = byName.id;
          warnings.push(`\u95EE\u9898\u5206\u7C7B\u5668\u51FA\u7EBF\u53E5\u67C4 "${rawHandle}" \u662F\u5206\u7C7B\u63CF\u8FF0\u800C\u975E id\uFF0C\u5DF2\u6309\u5206\u7C7B\u300C${byName.label}\u300D\u6620\u5C04`);
        } else if (rawHandle === "" && classes.length === 1) {
          sourceHandle = classes[0].id;
          warnings.push(`\u95EE\u9898\u5206\u7C7B\u5668\u7684\u8FDE\u7EBF\u7F3A\u5C11\u51FA\u7EBF\u53E5\u67C4\uFF0C\u5DF2\u6309\u552F\u4E00\u5206\u7C7B\u300C${classes[0].label}\u300D\u6620\u5C04`);
        } else {
          warnings.push(`\u95EE\u9898\u5206\u7C7B\u5668\u7684\u51FA\u7EBF\u53E5\u67C4 "${rawHandle}" \u4E0D\u5C5E\u4E8E\u4EFB\u4F55\u5206\u7C7B\uFF0C\u5DF2\u5220\u9664\u8BE5\u8FDE\u7EBF`);
          continue;
        }
      }
    } else if (isRootNodeKind(kindById.get(source) ?? "")) {
      if (rawHandle === "" || rawHandle === "out" || rawHandle === "source") {
        sourceHandle = "out";
      } else {
        warnings.push(`\u6839\u90E8\u8282\u70B9\u300C${nodeById.get(source)?.data.title || source}\u300D\u7684\u51FA\u7EBF\u53E5\u67C4 "${rawHandle}" \u4E0D\u652F\u6301\uFF0C\u5DF2\u6309 out \u5904\u7406`);
      }
    } else if (kindById.get(source) === "human-input") {
      const actions = nodeById.get(source)?.data.humanActions ?? [];
      if (rawHandle !== "" && actions.some((item) => item.id === rawHandle)) {
        sourceHandle = rawHandle;
      } else {
        const byTitle = actions.find((item) => item.title === rawHandle);
        if (byTitle) {
          sourceHandle = byTitle.id;
          warnings.push(`\u4EBA\u5DE5\u4ECB\u5165\u51FA\u7EBF\u53E5\u67C4 "${rawHandle}" \u662F\u52A8\u4F5C\u6807\u9898\u800C\u975E id\uFF0C\u5DF2\u6309\u52A8\u4F5C\u300C${byTitle.title}\u300D\u6620\u5C04`);
        } else if (rawHandle === "" && actions.length === 1) {
          sourceHandle = actions[0].id;
          warnings.push(`\u4EBA\u5DE5\u4ECB\u5165\u7684\u8FDE\u7EBF\u7F3A\u5C11\u51FA\u7EBF\u53E5\u67C4\uFF0C\u5DF2\u6309\u552F\u4E00\u52A8\u4F5C\u300C${actions[0].title}\u300D\u6620\u5C04`);
        } else {
          warnings.push(`\u4EBA\u5DE5\u4ECB\u5165\u7684\u51FA\u7EBF\u53E5\u67C4 "${rawHandle}" \u4E0D\u5C5E\u4E8E\u4EFB\u4F55\u52A8\u4F5C\uFF0C\u5DF2\u5220\u9664\u8BE5\u8FDE\u7EBF`);
          continue;
        }
      }
    } else if (rawHandle !== "" && rawHandle !== "out") {
      warnings.push(`\u8282\u70B9\u300C${nodeById.get(source)?.data.title || source}\u300D\u7684\u51FA\u7EBF\u53E5\u67C4 "${rawHandle}" \u4E0D\u652F\u6301\uFF0C\u5DF2\u6309 out \u5904\u7406`);
    }
    let edgeId = asString(rawEdge.id) ?? "";
    if (edgeId === "" || usedEdgeIds.has(edgeId)) {
      edgeId = `edge-${source}-${sourceHandle}-${target}-${edgeIndex}`;
      let suffix = 2;
      while (usedEdgeIds.has(edgeId)) {
        edgeId = `edge-${source}-${sourceHandle}-${target}-${edgeIndex}-${suffix}`;
        suffix += 1;
      }
    }
    usedEdgeIds.add(edgeId);
    studioEdges.push({ id: edgeId, source, target, sourceHandle, targetHandle: "in" });
  }
  const incoming = /* @__PURE__ */ new Map();
  const outgoing = /* @__PURE__ */ new Map();
  const trueOut = /* @__PURE__ */ new Map();
  const falseOut = /* @__PURE__ */ new Map();
  const failBranchOut = /* @__PURE__ */ new Map();
  for (const edge of studioEdges) {
    incoming.set(edge.target, (incoming.get(edge.target) ?? 0) + 1);
    outgoing.set(edge.source, (outgoing.get(edge.source) ?? 0) + 1);
    if (kindById.get(edge.source) === "if-else") {
      if (edge.sourceHandle === "true") trueOut.set(edge.source, (trueOut.get(edge.source) ?? 0) + 1);
      if (edge.sourceHandle === "false") falseOut.set(edge.source, (falseOut.get(edge.source) ?? 0) + 1);
    }
    if (edge.sourceHandle === "fail-branch") failBranchOut.set(edge.source, (failBranchOut.get(edge.source) ?? 0) + 1);
  }
  for (const node of studioNodes) {
    if (isRootNodeKind(node.type)) continue;
    if ((incoming.get(node.id) ?? 0) === 0) {
      warnings.push(`\u8282\u70B9\u300C${node.data.title || node.id}\u300D\u6CA1\u6709\u5165\u7EBF\uFF08\u53EF\u80FD\u56E0\u8DF3\u8FC7\u8282\u70B9\u5BFC\u81F4\uFF09\uFF0C\u8FD0\u884C\u65F6\u4F1A\u5931\u8D25`);
    }
    if (node.type === "end" || node.type === "answer") continue;
    if ((outgoing.get(node.id) ?? 0) === 0) {
      warnings.push(`\u8282\u70B9\u300C${node.data.title || node.id}\u300D\u6CA1\u6709\u51FA\u7EBF\uFF08\u53EF\u80FD\u56E0\u8DF3\u8FC7\u8282\u70B9\u5BFC\u81F4\uFF09\uFF0C\u8FD0\u884C\u65F6\u4F1A\u5931\u8D25`);
    }
    if (node.type === "if-else") {
      if ((trueOut.get(node.id) ?? 0) !== 1 || (falseOut.get(node.id) ?? 0) !== 1) {
        warnings.push(`\u6761\u4EF6\u5206\u652F\u300C${node.data.title || node.id}\u300D\u9700\u8981\u6070\u597D\u4E00\u6761 true \u548C\u4E00\u6761 false \u51FA\u7EBF`);
      }
    }
    if (node.type === "question-classifier") {
      const linked = new Set(
        studioEdges.filter((edge) => edge.source === node.id).map((edge) => edge.sourceHandle ?? "")
      );
      for (const item of node.data.classes ?? []) {
        if (!linked.has(item.id)) {
          warnings.push(`\u95EE\u9898\u5206\u7C7B\u5668\u300C${node.data.title || node.id}\u300D\u7684\u5206\u7C7B\u300C${item.label}\u300D\u6CA1\u6709\u51FA\u7EBF\uFF0C\u547D\u4E2D\u8BE5\u5206\u7C7B\u65F6\u4F1A\u8FD0\u884C\u5931\u8D25`);
        }
      }
    }
    if (node.data.errorStrategy === "fail-branch" && (failBranchOut.get(node.id) ?? 0) !== 1) {
      warnings.push(`\u8282\u70B9\u300C${node.data.title || node.id}\u300D\u542F\u7528\u4E86\u5F02\u5E38\u5206\u652F\uFF0C\u9700\u8981\u6070\u597D\u4E00\u6761 fail-branch \u51FA\u7EBF`);
    }
  }
  const appName = asString(isRecord12(dsl.app) ? dsl.app.name : void 0) ?? fallbackName ?? "\u65B0\u5DE5\u4F5C\u6D41";
  const candidate = {
    version: "0.2.0",
    kind: "app",
    app: { mode: "workflow", name: appName },
    workflow: {
      graph: { nodes: studioNodes, edges: studioEdges },
      ...environmentVariables.length > 0 ? { environmentVariables } : {}
    }
  };
  let workflow;
  try {
    workflow = normalizeWorkflow(candidate, appName);
  } catch (error) {
    const message = error instanceof StudioValidationError ? error.message : error instanceof Error ? error.message : String(error);
    throw new DifyDslError(`Dify DSL \u5BFC\u5165\u5931\u8D25\uFF1A${message}`, "DIFY_DSL_INVALID");
  }
  const starts = workflow.workflow.graph.nodes.filter((node) => isRootNodeKind(node.type));
  const terminals = workflow.workflow.graph.nodes.filter((node) => node.type === "end" || node.type === "answer");
  if (starts.length === 0) {
    throw new DifyDslError("\u5BFC\u5165\u540E\u6CA1\u6709\u6839\u8282\u70B9\uFF1ADify DSL \u7F3A\u5C11 start\u3001trigger-schedule\u3001trigger-plugin \u6216 trigger-webhook \u8282\u70B9\uFF0C\u6216\u5B83\u4EEC\u88AB\u8DF3\u8FC7", "DIFY_DSL_NO_START");
  }
  if (terminals.length === 0) {
    throw new DifyDslError("\u5BFC\u5165\u540E\u6CA1\u6709\u300C\u7ED3\u675F\u300D\u6216\u300C\u56DE\u7B54\u300D\u8282\u70B9\uFF1ADify DSL \u7F3A\u5C11 end/answer \u8282\u70B9\u6216\u5B83\u4EEC\u88AB\u8DF3\u8FC7", "DIFY_DSL_NO_END");
  }
  if (starts.length > 1) warnings.push(`\u5BFC\u5165\u540E\u6709 ${starts.length} \u4E2A\u6839\u8282\u70B9\uFF1B\u624B\u52A8\u8FD0\u884C\u9ED8\u8BA4\u4ECE\u7B2C\u4E00\u4E2A\u6839\u8282\u70B9\u5F00\u59CB`);
  if (terminals.length > 1) warnings.push(`\u5BFC\u5165\u540E\u6709 ${terminals.length} \u4E2A\u7EC8\u7AEF\u8282\u70B9\uFF08\u7ED3\u675F/\u56DE\u7B54\uFF09\uFF1B\u8FD0\u884C\u65F6\u8981\u6C42\u81F3\u5C11\u4E00\u4E2A`);
  return {
    workflow,
    warnings,
    ...skippedNodes.length > 0 ? { skippedNodes } : {}
  };
}
function exportDifyDsl(workflow) {
  const warnings = [];
  let normalized;
  try {
    normalized = normalizeWorkflow(workflow, workflow?.app?.name ?? "\u65B0\u5DE5\u4F5C\u6D41");
  } catch (error) {
    const message = error instanceof StudioValidationError ? error.message : error instanceof Error ? error.message : String(error);
    throw new DifyDslError(`\u5BFC\u51FA\u5931\u8D25\uFF1A${message}`, "DIFY_DSL_INVALID");
  }
  const nodes = [];
  const usedDifyIds = new Set(normalized.workflow.graph.nodes.map((node) => node.id));
  const iterationStartIds = /* @__PURE__ */ new Map();
  for (const node of normalized.workflow.graph.nodes) {
    if (node.type !== "iteration") continue;
    let candidate = `iter_start_${node.id}`;
    let suffix = 2;
    while (usedDifyIds.has(candidate)) {
      candidate = `iter_start_${node.id}_${suffix}`;
      suffix += 1;
    }
    usedDifyIds.add(candidate);
    iterationStartIds.set(node.id, candidate);
  }
  const loopStartIds = /* @__PURE__ */ new Map();
  for (const node of normalized.workflow.graph.nodes) {
    if (node.type !== "loop") continue;
    let candidate = `loop_start_${node.id}`;
    let suffix = 2;
    while (usedDifyIds.has(candidate)) {
      candidate = `loop_start_${node.id}_${suffix}`;
      suffix += 1;
    }
    usedDifyIds.add(candidate);
    loopStartIds.set(node.id, candidate);
  }
  const exportNodeById = new Map(normalized.workflow.graph.nodes.map((node) => [node.id, node]));
  for (const node of normalized.workflow.graph.nodes) {
    const beforeCount = nodes.length;
    const data = node.data;
    const errorData = {};
    if (isErrorHandlingKind(node.type)) {
      const retryConfig = exportDifyRetryConfig(data);
      if (retryConfig) errorData.retry_config = retryConfig;
      if (data.errorStrategy) {
        errorData.error_strategy = data.errorStrategy;
        if (data.errorStrategy === "default-value") {
          const defaults = exportDifyDefaultValues(
            node.type,
            data.defaultValues ?? [],
            warnings,
            `\u8282\u70B9\u300C${data.title || node.id}\u300D`
          );
          if (defaults.length === 0) {
            warnings.push(`\u8282\u70B9\u300C${data.title || node.id}\u300D\u542F\u7528\u4E86 default-value \u4F46\u6CA1\u6709\u53EF\u5BFC\u51FA\u7684\u9ED8\u8BA4\u503C`);
          }
          errorData.default_value = defaults;
        } else if (data.errorStrategy === "fail-branch") {
          const hasFailEdge = normalized.workflow.graph.edges.some((edge) => edge.source === node.id && edge.sourceHandle === "fail-branch");
          if (!hasFailEdge) warnings.push(`\u8282\u70B9\u300C${data.title || node.id}\u300D\u542F\u7528\u4E86\u5F02\u5E38\u5206\u652F\u4F46\u6CA1\u6709\u8FDE\u63A5 fail-branch \u51FA\u7EBF`);
        }
      }
    }
    const base = {
      type: KIND_TO_DIFY_TYPE[node.type],
      title: data.title,
      desc: "",
      ...errorData
    };
    switch (node.type) {
      case "start": {
        nodes.push({
          id: node.id,
          type: "custom",
          position: { x: node.position.x, y: node.position.y },
          data: {
            ...base,
            variables: [
              {
                variable: "input",
                label: "input",
                type: "text-input",
                required: false,
                default: data.input ?? ""
              }
            ]
          }
        });
        break;
      }
      case "end": {
        const outputItems = [];
        for (const output of data.outputs ?? []) {
          const selector = refToSelector(output.value);
          if (!selector) {
            warnings.push(`\u8F93\u51FA\u8282\u70B9\u300C${data.title || node.id}\u300D\u7684\u53D8\u91CF\u300C${output.name}\u300D\u4E0D\u662F\u5355\u4E00\u5F15\u7528\uFF0C\u65E0\u6CD5\u5BFC\u51FA\u4E3A value_selector\uFF0C\u5DF2\u5FFD\u7565`);
            continue;
          }
          outputItems.push({
            variable: output.name,
            value_selector: selector,
            value_type: output.type
          });
        }
        nodes.push({
          id: node.id,
          type: "custom",
          position: { x: node.position.x, y: node.position.y },
          data: { ...base, outputs: outputItems }
        });
        break;
      }
      case "answer": {
        const answerTemplate = typeof data.answer === "string" && data.answer.trim() !== "" ? data.answer : "{{input}}";
        nodes.push({
          id: node.id,
          type: "custom",
          position: { x: node.position.x, y: node.position.y },
          data: { ...base, answer: convertExportText(answerTemplate), variables: [] }
        });
        break;
      }
      case "llm": {
        const allMessages = effectiveLlmPromptMessages(data);
        const promptItems = allMessages.map((message) => message.editionType === "jinja2" ? {
          role: message.role,
          text: convertExportText(message.text),
          edition_type: "jinja2",
          jinja2_text: message.jinja2Text ?? ""
        } : {
          role: message.role,
          text: convertExportText(message.text)
        });
        const jinja2VariableItems = [];
        for (const variable of data.jinja2Variables ?? []) {
          const selector = refToSelector(variable.value);
          if (!selector) {
            warnings.push(`LLM \u8282\u70B9\u300C${data.title || node.id}\u300D\u7684 Jinja2 \u8F93\u5165\u53D8\u91CF\u300C${variable.name}\u300D\u4E0D\u662F\u5355\u4E00\u5DE5\u4F5C\u6D41\u5F15\u7528\uFF08\u5982 {{input}} \u6216 {{#nodes.<id>.<field>#}}\uFF09\uFF0C\u65E0\u6CD5\u5BFC\u51FA\uFF0C\u5DF2\u5FFD\u7565`);
            continue;
          }
          jinja2VariableItems.push({ variable: variable.name, value_selector: selector });
        }
        const promptConfigData = {};
        if (jinja2VariableItems.length > 0 || allMessages.some((message) => message.editionType === "jinja2")) {
          promptConfigData.prompt_config = { jinja2_variables: jinja2VariableItems };
        }
        let contextSelector = null;
        if (data.context?.variable) {
          contextSelector = refToSelector(data.context.variable);
          if (!contextSelector) {
            warnings.push(`LLM \u8282\u70B9\u300C${data.title || node.id}\u300D\u7684 context \u53D8\u91CF\u4E0D\u662F\u5355\u4E00\u5F15\u7528\uFF0C\u65E0\u6CD5\u5BFC\u51FA\u4E0A\u4E0B\u6587\u9009\u62E9\u5668`);
          } else if (contextSelector.length >= 2 && contextSelector[1] === "text") {
            const target = normalized.workflow.graph.nodes.find((item) => item.id === contextSelector?.[0]);
            if (target?.data.kind === "knowledge-retrieval") {
              contextSelector = [contextSelector[0], "result"];
            }
          }
        } else if (data.context?.enabled === true) {
          warnings.push(`LLM \u8282\u70B9\u300C${data.title || node.id}\u300D\u542F\u7528\u4E86 context \u4F46\u672A\u9009\u62E9\u53D8\u91CF\uFF0C\u5BFC\u51FA\u4E3A\u7A7A\u9009\u62E9\u5668`);
        }
        const contextData = {
          enabled: data.context?.enabled === true,
          variable_selector: contextSelector ?? []
        };
        const visionData = { enabled: false };
        if (data.vision?.enabled === true) {
          visionData.enabled = true;
          visionData.configs = {
            variable_selector: ["sys", "files"],
            detail: data.vision.detail === "low" ? "low" : "high"
          };
          warnings.push(`LLM \u8282\u70B9\u300C${data.title || node.id}\u300D\u7684\u89C6\u89C9\u8F93\u5165\u4F7F\u7528 DSH \u672C\u5730\u56FE\u7247\u8DEF\u5F84\uFF0C\u5BFC\u51FA\u540E\u9700\u5728 Dify \u4FA7\u91CD\u65B0\u9009\u62E9\u6587\u4EF6\u53D8\u91CF`);
        }
        const completionParams = {};
        if (typeof data.temperature === "number") completionParams.temperature = data.temperature;
        if (typeof data.maxTokens === "number") completionParams.max_tokens = data.maxTokens;
        if (typeof data.reasoningEffort === "string" && data.reasoningEffort !== "") {
          completionParams.reasoning_effort = data.reasoningEffort;
        }
        const structuredData = {};
        if (data.structuredOutputEnabled === true) {
          if (typeof data.structuredOutputSchema === "string" && data.structuredOutputSchema.trim() !== "") {
            try {
              const schema = JSON.parse(data.structuredOutputSchema);
              if (isRecord12(schema)) {
                structuredData.structured_output_enabled = true;
                structuredData.structured_output = { schema };
              } else {
                warnings.push(`LLM \u8282\u70B9\u300C${data.title || node.id}\u300D\u7684 structured_output Schema \u4E0D\u662F JSON \u5BF9\u8C61\uFF0C\u5DF2\u5FFD\u7565`);
              }
            } catch {
              warnings.push(`LLM \u8282\u70B9\u300C${data.title || node.id}\u300D\u7684 structured_output Schema \u4E0D\u662F\u5408\u6CD5 JSON\uFF0C\u5DF2\u5FFD\u7565`);
            }
          } else {
            warnings.push(`LLM \u8282\u70B9\u300C${data.title || node.id}\u300D\u5DF2\u542F\u7528\u7ED3\u6784\u5316\u8F93\u51FA\u4F46\u7F3A\u5C11 Schema\uFF0C\u5DF2\u5FFD\u7565`);
          }
        }
        const modelSelectorData = {};
        if (data.modelSelector && data.modelSelector[0] === "env") {
          const envName = data.modelSelector[1];
          modelSelectorData.model_selector = ["env", envName];
          if (!(normalized.workflow.environmentVariables ?? []).some((variable) => variable.name === envName)) {
            warnings.push(`LLM \u8282\u70B9\u300C${data.title || node.id}\u300D\u5F15\u7528\u7684\u73AF\u5883\u53D8\u91CF\u6A21\u578B\u300C${envName}\u300D\u4E0D\u5B58\u5728\uFF0C\u5BFC\u51FA\u540E Dify \u8FD0\u884C\u65F6\u5C06\u5931\u8D25`);
          }
        }
        nodes.push({
          id: node.id,
          type: "custom",
          position: { x: node.position.x, y: node.position.y },
          data: {
            ...base,
            prompt_template: promptItems,
            model: {
              provider: data.provider ?? "dsh-default",
              name: data.model ?? "dsh-default",
              mode: "chat",
              completion_params: completionParams
            },
            context: contextData,
            vision: visionData,
            ...structuredData,
            ...modelSelectorData,
            ...promptConfigData
          }
        });
        if (data.modelSelector && data.modelSelector[0] === "env") {
          warnings.push(`LLM \u8282\u70B9\u300C${data.title || node.id}\u300D\u4F7F\u7528\u73AF\u5883\u53D8\u91CF\u6A21\u578B\u300C${data.modelSelector[1]}\u300D\uFF1A\u5BFC\u51FA environment_variables \u4E0E model_selector\uFF0CDify \u4EE5\u73AF\u5883\u53D8\u91CF\u4E2D\u7684 provider/model \u4E3A\u51C6`);
        } else {
          warnings.push(`LLM \u8282\u70B9\u300C${data.title || node.id}\u300D\u7684\u6A21\u578B\u4E3A\u5360\u4F4D\uFF08dsh-default/dsh-default\uFF09\uFF1ADSH \u4F7F\u7528\u9ED8\u8BA4\u6A21\u578B\u8DEF\u7531\uFF0C\u5BFC\u51FA\u7684 provider/model \u4E0D\u4EE3\u8868\u771F\u5B9E\u6A21\u578B`);
        }
        break;
      }
      case "code": {
        nodes.push({
          id: node.id,
          type: "custom",
          position: { x: node.position.x, y: node.position.y },
          data: {
            ...base,
            code_language: data.language === "javascript" ? "javascript" : "python3",
            code: data.code ?? "",
            variables: [],
            outputs: {}
          }
        });
        break;
      }
      case "http": {
        const headers = (Array.isArray(data.headers) ? data.headers : []).map((header) => ({
          key: header.name,
          value: convertExportText(header.value ?? "")
        }));
        const bodyText = typeof data.body === "string" ? data.body : "";
        let body;
        if (bodyText.trim() === "") {
          body = { type: "none", data: "" };
        } else {
          const trimmed = bodyText.trim();
          const type = trimmed.startsWith("{") || trimmed.startsWith("[") ? "json" : "raw-text";
          body = { type, data: convertExportText(bodyText) };
        }
        const timeoutMs = typeof data.timeoutMs === "number" ? data.timeoutMs : void 0;
        nodes.push({
          id: node.id,
          type: "custom",
          position: { x: node.position.x, y: node.position.y },
          data: {
            ...base,
            method: (data.method ?? "GET").toLowerCase(),
            url: convertExportText(data.url ?? ""),
            headers,
            params: "",
            body,
            authorization: { type: "no-auth" },
            timeout: timeoutMs !== void 0 ? { connect: timeoutMs, read: timeoutMs } : {}
          }
        });
        break;
      }
      case "if-else": {
        const conditions = (Array.isArray(data.conditions) ? data.conditions : []).map((condition, index) => {
          const selector = refToSelector(condition.left ?? "");
          const item = {
            id: `cond-${index + 1}`,
            varType: "string",
            comparison_operator: STUDIO_OPERATOR_TO_DIFY[condition.operator] ?? "="
          };
          if (selector) item.variable_selector = selector;
          else warnings.push(`\u6761\u4EF6\u5206\u652F\u300C${data.title || node.id}\u300D\u7B2C ${index + 1} \u4E2A\u6761\u4EF6\u7684 left \u4E0D\u662F\u53D8\u91CF\u5F15\u7528\uFF0C\u5BFC\u51FA\u540E\u7F3A\u5C11 variable_selector`);
          const rightText = convertExportText(condition.right ?? "");
          if (hasReference(condition.right ?? "")) {
            warnings.push(`\u6761\u4EF6\u5206\u652F\u300C${data.title || node.id}\u300D\u7B2C ${index + 1} \u4E2A\u6761\u4EF6\u7684 right \u542B\u53D8\u91CF\u5F15\u7528\uFF1BDify \u53F3\u503C\u53EA\u80FD\u662F\u5E38\u91CF\uFF0C\u5DF2\u6309\u5B57\u9762\u6587\u672C\u5BFC\u51FA`);
          }
          item.value = rightText;
          return item;
        });
        nodes.push({
          id: node.id,
          type: "custom",
          position: { x: node.position.x, y: node.position.y },
          data: {
            ...base,
            cases: [
              {
                case_id: "true",
                logical_operator: data.logic === "or" ? "or" : "and",
                conditions
              }
            ]
          }
        });
        break;
      }
      case "template-transform": {
        const template = typeof data.template === "string" && data.template.trim() !== "" ? convertExportText(data.template) : "{{#sys.query#}}";
        nodes.push({
          id: node.id,
          type: "custom",
          position: { x: node.position.x, y: node.position.y },
          data: { ...base, template, variables: [] }
        });
        break;
      }
      case "variable-assigner": {
        const parentLoop = node.containerId ? exportNodeById.get(String(node.containerId)) : void 0;
        const loopLabels = new Set(
          parentLoop?.type === "loop" ? (parentLoop.data.loopVariables ?? []).map((variable) => variable.label) : []
        );
        const targetOf = (name2) => parentLoop?.type === "loop" && loopLabels.has(name2) ? [parentLoop.id, name2] : ["sys", name2];
        const items = (Array.isArray(data.assignments) ? data.assignments : []).map((assignment) => {
          const value = assignment.value ?? "";
          const selector = refToSelector(value);
          if (selector) {
            return {
              variable_selector: targetOf(assignment.name),
              input_type: "variable",
              value: selector.join("."),
              value_selector: selector,
              value_type: "string"
            };
          }
          if (hasReference(value)) {
            warnings.push(`\u53D8\u91CF\u8D4B\u503C\u300C${assignment.name}\u300D\u7684\u503C\u6DF7\u6709\u5E38\u91CF\u4E0E\u5F15\u7528\uFF1BDify \u53EA\u80FD\u5BFC\u51FA\u5355\u4E00\u6765\u6E90\uFF0C\u5DF2\u6309\u5E38\u91CF\u6587\u672C\u5BFC\u51FA`);
          }
          return {
            variable_selector: targetOf(assignment.name),
            input_type: "constant",
            value,
            value_type: "string"
          };
        });
        nodes.push({
          id: node.id,
          type: "custom",
          position: { x: node.position.x, y: node.position.y },
          data: { ...base, items }
        });
        warnings.push(`\u53D8\u91CF\u8D4B\u503C\u8282\u70B9\u300C${data.title || node.id}\u300D\u5BFC\u51FA\u4E3A\u53D8\u91CF\u8D4B\u503C\uFF08Dify \u65E7\u7248 items \u683C\u5F0F\uFF09\uFF1A\u5DE5\u4F5C\u6D41\u53D8\u91CF\u4F7F\u7528 sys.*\uFF0C\u5FAA\u73AF\u53D8\u91CF\u4F7F\u7528\u5FAA\u73AF\u8282\u70B9\u9009\u62E9\u5668`);
        break;
      }
      case "tool": {
        nodes.push({
          id: node.id,
          type: "custom",
          position: { x: node.position.x, y: node.position.y },
          data: {
            ...base,
            provider_id: "dsh-agent",
            provider_type: "builtin",
            provider_name: "DSH Agent",
            tool_name: "agent",
            tool_label: "DSH Agent (placeholder)",
            tool_parameters: {},
            tool_configurations: {},
            tool_node_version: "2",
            tool_description: "DSH Agent bridge placeholder; reconfigure a real Dify tool before running.",
            plugin_unique_identifier: null,
            credential_id: null
          }
        });
        warnings.push(`\u5DE5\u5177\u8282\u70B9\u300C${data.title || node.id}\u300D\u5BFC\u51FA\u4E3A\u5360\u4F4D Dify tool \u8282\u70B9\uFF1ADSH Agent \u7684\u4EFB\u52A1 Prompt\u3001preset\u3001\u5DE5\u4F5C\u76EE\u5F55\u3001\u5DE5\u5177\u63D0\u793A\u4E0E\u6A21\u578B\u8986\u76D6\u4E0D\u4F1A\u56DE\u5199\uFF1BDify \u4FA7\u9700\u91CD\u65B0\u9009\u62E9\u771F\u5B9E\u5DE5\u5177\u5E76\u914D\u7F6E\u53C2\u6570/\u51ED\u636E\uFF0C\u5426\u5219\u65E0\u6CD5\u8FD0\u884C\uFF1BDify tool \u8282\u70B9\u5BFC\u5165\u4ECD\u4F1A\u88AB\u8DF3\u8FC7`);
        break;
      }
      case "trigger-integration": {
        const parseObjectText = (text) => {
          if (!text || text.trim() === "") return {};
          try {
            const parsed = JSON.parse(text);
            return isRecord12(parsed) ? parsed : {};
          } catch {
            return {};
          }
        };
        const parameters = parseObjectText(data.integrationEventParameters);
        const eventConfigurations = parseObjectText(data.integrationEventConfigurations);
        const outputSchema = parseObjectText(data.integrationOutputSchema);
        nodes.push({
          id: node.id,
          type: "custom",
          position: { x: node.position.x, y: node.position.y },
          data: {
            ...base,
            provider_id: data.integrationProviderId ?? "",
            provider_type: data.integrationProviderType ?? "",
            provider_name: data.integrationProviderName ?? "",
            event_name: data.integrationEventName ?? "",
            event_label: data.integrationEventLabel ?? "",
            subscription_id: data.integrationSubscriptionId ?? "",
            plugin_unique_identifier: data.integrationPluginUniqueIdentifier ?? "",
            plugin_id: data.integrationPluginId ?? "",
            version: data.integrationVersion ?? "",
            event_node_version: data.integrationEventNodeVersion ?? "",
            event_parameters: Object.fromEntries(
              Object.entries(parameters).map(([name2, value]) => [name2, { type: "constant", value }])
            ),
            event_configurations: eventConfigurations,
            output_schema: outputSchema
          }
        });
        warnings.push(`\u96C6\u6210\u89E6\u53D1\u5668\u300C${data.title || node.id}\u300D\u5BFC\u51FA\u4E3A Dify trigger-plugin \u5143\u6570\u636E\uFF1ADify \u63D2\u4EF6\u8BA2\u9605/provider \u56DE\u8C03\u4E0E\u6295\u9012\u4E0D\u8FC1\u79FB\uFF0C\u9700\u5728 Dify \u4FA7\u91CD\u65B0\u9009\u62E9\u63D2\u4EF6\u8BA2\u9605\uFF1BStudio \u7684\u672C\u5730 /integration-event \u4E0D\u4F1A\u8FC1\u79FB\uFF0Cevent_parameters \u5728 Studio \u4E2D\u4F5C\u4E3A\u9759\u6001\u5B57\u6BB5\u9ED8\u8BA4\u503C`);
        break;
      }
      case "trigger-webhook": {
        nodes.push({
          id: node.id,
          type: "custom",
          position: { x: node.position.x, y: node.position.y },
          data: {
            ...base,
            method: data.webhookMethod ?? "POST",
            content_type: data.webhookContentType ?? "application/json",
            headers: (data.webhookHeaders ?? []).map((header) => ({
              name: header.name,
              required: header.required
            })),
            params: (data.webhookParams ?? []).map((param) => ({
              name: param.name,
              type: param.type,
              required: param.required
            })),
            body: (data.webhookBody ?? []).map((param) => ({
              name: param.name,
              type: param.type,
              required: param.required
            })),
            async_mode: data.webhookAsyncMode !== false,
            status_code: data.webhookStatusCode ?? 200,
            response_body: data.webhookResponseBody ?? ""
          }
        });
        warnings.push(`Webhook \u89E6\u53D1\u5668\u300C${data.title || node.id}\u300D\u5BFC\u51FA\u4E3A Dify trigger-webhook\uFF1A\u672C\u5730\u8BA4\u8BC1\u5165\u53E3\u4E0E Dify webhook_url/webhook_debug_url \u4E0D\u8FC1\u79FB\uFF0C\u9700\u5728 Dify \u4FA7\u91CD\u65B0\u751F\u6210/\u53D1\u5E03\uFF1Basync_mode\u3001\u72B6\u6001\u7801\u4E0E\u54CD\u5E94\u4F53\u6309 Studio \u914D\u7F6E\u5BFC\u51FA`);
        break;
      }
      case "trigger-schedule": {
        const visual = data.scheduleVisualConfig ?? defaultScheduleVisualConfig();
        nodes.push({
          id: node.id,
          type: "custom",
          position: { x: node.position.x, y: node.position.y },
          data: {
            ...base,
            mode: data.scheduleMode ?? "visual",
            frequency: data.scheduleFrequency ?? "daily",
            cron_expression: data.scheduleCronExpression ?? "",
            visual_config: {
              time: visual.time,
              weekdays: [...visual.weekdays],
              on_minute: visual.onMinute,
              monthly_days: [...visual.monthlyDays]
            },
            timezone: data.scheduleTimezone ?? "UTC"
          }
        });
        warnings.push(`\u5B9A\u65F6\u89E6\u53D1\u5668\u300C${data.title || node.id}\u300D\u5BFC\u51FA\u4E3A Dify trigger-schedule\uFF1BStudio \u7684\u542F\u7528\u5F00\u5173\u4E0D\u5BFC\u51FA\uFF0CDify \u4FA7\u7531\u53D1\u5E03\u540E\u7684\u89E6\u53D1\u5668\u72B6\u6001\u7BA1\u7406`);
        break;
      }
      case "loop": {
        const loopVariables = (data.loopVariables ?? []).map((variable, index) => {
          let value = variable.value;
          if (variable.valueType === "constant") {
            if (variable.varType === "number") {
              const parsed = Number(variable.value);
              value = Number.isFinite(parsed) ? parsed : variable.value;
            } else if (variable.varType === "boolean") {
              value = variable.value === "true";
            } else if (variable.varType === "object" || variable.varType.startsWith("array[")) {
              try {
                value = JSON.parse(variable.value);
              } catch {
                warnings.push(`\u5FAA\u73AF\u8282\u70B9\u300C${data.title || node.id}\u300D\u7684\u5FAA\u73AF\u53D8\u91CF\u300C${variable.label}\u300D\u5E38\u91CF\u4E0D\u662F\u5408\u6CD5 JSON\uFF0C\u5DF2\u6309\u6587\u672C\u5BFC\u51FA`);
                value = variable.value;
              }
            }
          } else {
            const selector = refToSelector(variable.value);
            if (selector) value = selector;
            else {
              warnings.push(`\u5FAA\u73AF\u8282\u70B9\u300C${data.title || node.id}\u300D\u7684\u5FAA\u73AF\u53D8\u91CF\u300C${variable.label}\u300D\u4E0D\u662F\u5355\u4E00\u5F15\u7528\uFF0CDify \u4FA7\u9700\u91CD\u65B0\u7ED1\u5B9A\u521D\u503C`);
              value = [];
            }
          }
          return {
            id: `loop-var-${node.id}-${index + 1}`,
            label: variable.label,
            var_type: variable.varType,
            value_type: variable.valueType,
            value
          };
        });
        const breakConditions = (data.breakConditions ?? []).map((condition, index) => {
          const selector = refToSelector(condition.left ?? "");
          if (!selector) {
            warnings.push(`\u5FAA\u73AF\u8282\u70B9\u300C${data.title || node.id}\u300D\u7B2C ${index + 1} \u4E2A\u7EC8\u6B62\u6761\u4EF6\u7684\u5DE6\u503C\u4E0D\u662F\u5355\u4E00\u5F15\u7528\uFF0C\u5BFC\u51FA\u540E\u7F3A\u5C11 variable_selector`);
          }
          if (hasReference(condition.right ?? "")) {
            warnings.push(`\u5FAA\u73AF\u8282\u70B9\u300C${data.title || node.id}\u300D\u7B2C ${index + 1} \u4E2A\u7EC8\u6B62\u6761\u4EF6\u7684\u53F3\u503C\u542B\u53D8\u91CF\u5F15\u7528\uFF1BDify \u53F3\u503C\u6309\u5E38\u91CF\u6587\u672C\u5BFC\u51FA`);
          }
          return {
            id: `loop-break-${node.id}-${index + 1}`,
            varType: "string",
            ...selector ? { variable_selector: selector } : {},
            comparison_operator: STUDIO_OPERATOR_TO_DIFY[condition.operator] ?? "=",
            value: convertExportText(condition.right ?? "")
          };
        });
        nodes.push({
          id: node.id,
          type: "custom",
          position: { x: node.position.x, y: node.position.y },
          data: {
            ...base,
            start_node_id: loopStartIds.get(node.id) ?? "",
            loop_count: data.loopCount ?? 10,
            logical_operator: data.breakLogic === "or" ? "or" : "and",
            loop_variables: loopVariables,
            break_conditions: breakConditions
          }
        });
        warnings.push(`\u5FAA\u73AF\u8282\u70B9\u300C${data.title || node.id}\u300D\u5BFC\u51FA\u4E3A Dify loop\uFF1A\u4EC5\u652F\u6301\u7EBF\u6027\u5B50\u6B65\u9AA4\uFF1B\u5B50\u6B65\u9AA4\u5199\u5165 parentId \u5E76\u751F\u6210 loop-start \u987A\u5E8F\u8FDE\u7EBF\uFF0CDify \u4FA7\u9700\u6838\u5BF9\u5FAA\u73AF\u53D8\u91CF\u7C7B\u578B\u4E0E\u6761\u4EF6`);
        break;
      }
      case "loop-end": {
        nodes.push({
          id: node.id,
          type: "custom-simple",
          position: { x: node.position.x, y: node.position.y },
          data: { ...base }
        });
        break;
      }
      case "human-input": {
        let hasFileField = false;
        const humanInputs = (data.humanInputs ?? []).map((field) => {
          const common = {
            output_variable_name: field.name,
            type: field.type
          };
          if (field.type === "paragraph") {
            if (field.defaultSource === "variable") {
              const selector = refToSelector(field.defaultValue ?? "");
              if (selector) {
                return {
                  ...common,
                  default: { type: "variable", selector, value: "" }
                };
              }
              warnings.push(`\u4EBA\u5DE5\u4ECB\u5165\u5B57\u6BB5\u300C${field.name}\u300D\u7684\u53D8\u91CF\u9ED8\u8BA4\u503C\u4E0D\u662F\u5355\u4E00\u5F15\u7528\uFF0C\u5DF2\u6309\u5E38\u91CF\u6587\u672C\u5BFC\u51FA\uFF0CDify \u4FA7\u9700\u6838\u5BF9`);
            }
            return {
              ...common,
              default: { type: "constant", selector: [], value: field.defaultValue ?? "" }
            };
          }
          if (field.type === "select") {
            return {
              ...common,
              option_source: { type: "constant", selector: [], value: [...field.options ?? []] }
            };
          }
          hasFileField = true;
          return {
            ...common,
            allowed_file_types: ["image"],
            allowed_file_extensions: [],
            allowed_file_upload_methods: ["local_file", "remote_url"],
            ...field.type === "file-list" ? { number_limits: 5 } : {}
          };
        });
        const userActions = (data.humanActions ?? []).map((action) => ({
          id: action.id,
          title: action.title,
          button_style: action.buttonStyle ?? "default"
        }));
        if (userActions.length === 0) {
          warnings.push(`\u4EBA\u5DE5\u4ECB\u5165\u8282\u70B9\u300C${data.title || node.id}\u300D\u6CA1\u6709\u52A8\u4F5C\u6309\u94AE\uFF0C\u5BFC\u51FA\u7684 Dify \u8868\u5355\u65E0\u6CD5\u63D0\u4EA4`);
        }
        if (hasFileField) {
          warnings.push(`\u4EBA\u5DE5\u4ECB\u5165\u8282\u70B9\u300C${data.title || node.id}\u300D\u7684\u6587\u4EF6\u5B57\u6BB5\u5728 Studio \u4E2D\u662F\u672C\u5730\u8DEF\u5F84\u6587\u672C\uFF1B\u5BFC\u51FA\u6309 Dify \u6587\u4EF6\u4E0A\u4F20\u5360\u4F4D\uFF08\u56FE\u7247\uFF09\uFF0C\u9700\u5728 Dify \u4FA7\u91CD\u65B0\u914D\u7F6E\u6587\u4EF6\u7C7B\u578B/\u4E0A\u4F20\u65B9\u5F0F`);
        }
        nodes.push({
          id: node.id,
          type: "custom",
          position: { x: node.position.x, y: node.position.y },
          data: {
            ...base,
            form_content: convertExportText(data.formContent ?? ""),
            inputs: humanInputs,
            user_actions: userActions,
            timeout: data.humanTimeout ?? STUDIO_HUMAN_INPUT_DEFAULT_TIMEOUT,
            timeout_unit: data.humanTimeoutUnit === "day" ? "day" : "hour"
          }
        });
        warnings.push(`\u4EBA\u5DE5\u4ECB\u5165\u8282\u70B9\u300C${data.title || node.id}\u300D\u5BFC\u51FA\u4E3A Dify human-input v1\uFF1A\u8868\u5355\u5B57\u6BB5\u3001\u52A8\u4F5C\u5206\u652F\u4E0E\u8D85\u65F6\u5DF2\u6620\u5C04\uFF1B\u6295\u9012\u6E20\u9053\u3001v2 \u6536\u4EF6\u4EBA/\u6D88\u606F\u6A21\u677F\u4EE5\u53CA\u6587\u4EF6\u4E0A\u4F20\u4E0D\u8FC1\u79FB\uFF0CDify \u4FA7\u9700\u91CD\u65B0\u914D\u7F6E\u89E6\u53D1/\u6295\u9012`);
        break;
      }
      case "iteration": {
        const selector = refToSelector(data.iteratorSource ?? "{{input}}") ?? [];
        if (selector.length === 0) {
          warnings.push(`\u8FED\u4EE3\u8282\u70B9\u300C${data.title || node.id}\u300D\u7684\u8F93\u5165\u4E0D\u662F\u5355\u4E00\u5F15\u7528\uFF0CDify \u7684 iterator_selector \u4E3A\u7A7A\uFF0C\u9700\u5728 Dify \u4FA7\u91CD\u65B0\u7ED1\u5B9A\u6570\u7EC4\u53D8\u91CF`);
        } else if (selector[0] === "sys") {
          warnings.push(`\u8FED\u4EE3\u8282\u70B9\u300C${data.title || node.id}\u300D\u7684\u8F93\u5165\u5F15\u7528\u6620\u5C04\u4E3A sys \u53D8\u91CF\uFF08Studio \u4EE5 JSON \u6570\u7EC4\u6587\u672C\u4F20\u9012\uFF09\uFF1BDify \u4FA7\u9700\u7ED1\u5B9A\u771F\u5B9E\u6570\u7EC4\u53D8\u91CF`);
        }
        const outputRef = typeof data.outputNodeId === "string" && data.outputNodeId !== "" ? `{{#nodes.${data.outputNodeId}.${data.outputField || "text"}#}}` : "";
        const outputSelector = outputRef !== "" ? refToSelector(outputRef) ?? [] : [];
        if (outputSelector.length === 0) {
          warnings.push(`\u8FED\u4EE3\u8282\u70B9\u300C${data.title || node.id}\u300D\u672A\u914D\u7F6E\u8F93\u51FA\u8282\u70B9\uFF0CDify \u7684 output_selector \u4E3A\u7A7A`);
        }
        if ((data.bodyOrder?.length ?? 0) === 0) {
          warnings.push(`\u8FED\u4EE3\u8282\u70B9\u300C${data.title || node.id}\u300D\u6CA1\u6709\u5B50\u6B65\u9AA4\uFF0C\u5BFC\u51FA\u7684\u8FED\u4EE3\u4F53\u4E3A\u7A7A`);
        }
        if (!data.iteratorInputType || !data.iteratorOutputType) {
          warnings.push(`\u8FED\u4EE3\u8282\u70B9\u300C${data.title || node.id}\u300D\u7F3A\u5C11\u8F93\u5165/\u8F93\u51FA\u6570\u7EC4\u7C7B\u578B\u5143\u6570\u636E\uFF0C\u5DF2\u6309 array[string] \u5360\u4F4D\u5BFC\u51FA\uFF0CDify \u4FA7\u9700\u6838\u5BF9`);
        }
        nodes.push({
          id: node.id,
          type: "custom",
          position: { x: node.position.x, y: node.position.y },
          data: {
            ...base,
            start_node_id: iterationStartIds.get(node.id) ?? "",
            iterator_selector: selector,
            iterator_input_type: data.iteratorInputType ?? "array[string]",
            output_selector: outputSelector,
            output_type: data.iteratorOutputType ?? "array[string]",
            is_parallel: data.isParallel === true,
            parallel_nums: data.parallelNums ?? 10,
            error_handle_mode: data.errorHandleMode ?? "terminated",
            flatten_output: data.flattenOutput !== false
          }
        });
        warnings.push(`\u8FED\u4EE3\u8282\u70B9\u300C${data.title || node.id}\u300D\u5BFC\u51FA\u4E3A Dify iteration\uFF1A\u4EC5\u652F\u6301\u7EBF\u6027\u5B50\u6B65\u9AA4\uFF1B\u5B50\u6B65\u9AA4\u5199\u5165 parentId \u5E76\u751F\u6210 iteration-start \u987A\u5E8F\u8FDE\u7EBF\uFF0CDify \u4FA7\u9700\u6838\u5BF9\u53D8\u91CF\u7C7B\u578B\u4E0E\u8FED\u4EE3\u7ED3\u6784`);
        break;
      }
      case "agent": {
        const promptItems = [];
        if (typeof data.systemPrompt === "string" && data.systemPrompt.trim() !== "") {
          promptItems.push({ role: "system", text: convertExportText(data.systemPrompt) });
        }
        promptItems.push({
          role: "user",
          text: convertExportText(typeof data.prompt === "string" && data.prompt.trim() !== "" ? data.prompt : "{{#sys.query#}}")
        });
        nodes.push({
          id: node.id,
          type: "custom",
          position: { x: node.position.x, y: node.position.y },
          data: {
            ...base,
            prompt_template: promptItems,
            agent_strategy_provider_name: "",
            agent_strategy_name: "",
            agent_parameters: {},
            tools: []
          }
        });
        warnings.push(`Agent \u8282\u70B9\u300C${data.title || node.id}\u300D\u5BFC\u51FA\u4E3A\u5360\u4F4D Dify agent \u8282\u70B9\uFF1ADify \u4FA7\u9700\u91CD\u65B0\u914D\u7F6E Agent \u7B56\u7565\u4E0E\u5DE5\u5177\uFF1BDify agent \u8282\u70B9\u5BFC\u5165\u65F6\u4ECD\u4F1A\u88AB\u8DF3\u8FC7`);
        break;
      }
      case "question-classifier": {
        const classes = (data.classes ?? []).map((item) => ({
          id: item.id,
          name: convertExportText(item.name),
          label: item.label
        }));
        let querySelector = refToSelector(data.query ?? "");
        if (!querySelector) {
          querySelector = ["sys", "query"];
          warnings.push(`\u95EE\u9898\u5206\u7C7B\u5668\u300C${data.title || node.id}\u300D\u7684\u8F93\u5165\u53D8\u91CF\u4E0D\u662F\u5355\u4E00\u5F15\u7528\uFF0C\u5BFC\u51FA\u4E3A sys.query`);
        }
        const completionParams = {};
        if (typeof data.temperature === "number") completionParams.temperature = data.temperature;
        if (typeof data.maxTokens === "number") completionParams.max_tokens = data.maxTokens;
        if (typeof data.reasoningEffort === "string" && data.reasoningEffort !== "") {
          completionParams.reasoning_effort = data.reasoningEffort;
        }
        const visionData = { enabled: false };
        if (data.vision?.enabled === true) {
          visionData.enabled = true;
          visionData.configs = {
            variable_selector: ["sys", "files"],
            detail: data.vision.detail === "low" ? "low" : "high"
          };
          warnings.push(`\u95EE\u9898\u5206\u7C7B\u5668\u300C${data.title || node.id}\u300D\u7684\u89C6\u89C9\u8F93\u5165\u4F7F\u7528 DSH \u672C\u5730\u56FE\u7247\u8DEF\u5F84\uFF0C\u5BFC\u51FA\u540E\u9700\u5728 Dify \u4FA7\u91CD\u65B0\u9009\u62E9\u6587\u4EF6\u53D8\u91CF`);
        }
        const modelSelectorData = {};
        if (data.modelSelector && data.modelSelector[0] === "env") {
          const envName = data.modelSelector[1];
          modelSelectorData.model_selector = ["env", envName];
          if (!(normalized.workflow.environmentVariables ?? []).some((variable) => variable.name === envName)) {
            warnings.push(`\u95EE\u9898\u5206\u7C7B\u5668\u300C${data.title || node.id}\u300D\u5F15\u7528\u7684\u73AF\u5883\u53D8\u91CF\u6A21\u578B\u300C${envName}\u300D\u4E0D\u5B58\u5728\uFF0C\u5BFC\u51FA\u540E Dify \u8FD0\u884C\u65F6\u5C06\u5931\u8D25`);
          }
        }
        nodes.push({
          id: node.id,
          type: "custom",
          position: { x: node.position.x, y: node.position.y },
          data: {
            ...base,
            query_variable_selector: querySelector,
            model: {
              provider: data.provider ?? "dsh-default",
              name: data.model ?? "dsh-default",
              mode: "chat",
              completion_params: completionParams
            },
            classes,
            instruction: convertExportText(data.instruction ?? ""),
            vision: visionData,
            ...modelSelectorData
          }
        });
        if (data.modelSelector && data.modelSelector[0] === "env") {
          warnings.push(`\u95EE\u9898\u5206\u7C7B\u5668\u300C${data.title || node.id}\u300D\u4F7F\u7528\u73AF\u5883\u53D8\u91CF\u6A21\u578B\u300C${data.modelSelector[1]}\u300D\uFF1A\u5BFC\u51FA environment_variables \u4E0E model_selector\uFF0CDify \u4EE5\u73AF\u5883\u53D8\u91CF\u4E2D\u7684 provider/model \u4E3A\u51C6`);
        } else {
          warnings.push(`\u95EE\u9898\u5206\u7C7B\u5668\u300C${data.title || node.id}\u300D\u7684\u6A21\u578B\u4E3A\u5360\u4F4D\uFF08dsh-default/dsh-default\uFF09\uFF1ADSH \u4F7F\u7528\u9ED8\u8BA4\u6A21\u578B\u8DEF\u7531\uFF0C\u5BFC\u51FA\u7684 provider/model \u4E0D\u4EE3\u8868\u771F\u5B9E\u6A21\u578B`);
        }
        break;
      }
      case "parameter-extractor": {
        const parameters = (data.parameters ?? []).map((item) => {
          const useSelect = item.type === "string" && item.options && item.options.length > 0;
          return {
            name: item.name,
            type: useSelect ? "select" : item.type,
            ...useSelect ? { options: item.options } : {},
            description: item.description,
            required: item.required
          };
        });
        let querySelector = refToSelector(data.query ?? "");
        if (!querySelector) {
          querySelector = ["sys", "query"];
          warnings.push(`\u53C2\u6570\u63D0\u53D6\u5668\u300C${data.title || node.id}\u300D\u7684\u8F93\u5165\u53D8\u91CF\u4E0D\u662F\u5355\u4E00\u5F15\u7528\uFF0C\u5BFC\u51FA\u4E3A sys.query`);
        }
        const completionParams = {};
        if (typeof data.temperature === "number") completionParams.temperature = data.temperature;
        if (typeof data.maxTokens === "number") completionParams.max_tokens = data.maxTokens;
        if (typeof data.reasoningEffort === "string" && data.reasoningEffort !== "") {
          completionParams.reasoning_effort = data.reasoningEffort;
        }
        const visionData = { enabled: false };
        if (data.vision?.enabled === true) {
          visionData.enabled = true;
          visionData.configs = {
            variable_selector: ["sys", "files"],
            detail: data.vision.detail === "low" ? "low" : "high"
          };
          warnings.push(`\u53C2\u6570\u63D0\u53D6\u5668\u300C${data.title || node.id}\u300D\u7684\u89C6\u89C9\u8F93\u5165\u4F7F\u7528 DSH \u672C\u5730\u56FE\u7247\u8DEF\u5F84\uFF0C\u5BFC\u51FA\u540E\u9700\u5728 Dify \u4FA7\u91CD\u65B0\u9009\u62E9\u6587\u4EF6\u53D8\u91CF`);
        }
        const modelSelectorData = {};
        if (data.modelSelector && data.modelSelector[0] === "env") {
          const envName = data.modelSelector[1];
          modelSelectorData.model_selector = ["env", envName];
          if (!(normalized.workflow.environmentVariables ?? []).some((variable) => variable.name === envName)) {
            warnings.push(`\u53C2\u6570\u63D0\u53D6\u5668\u300C${data.title || node.id}\u300D\u5F15\u7528\u7684\u73AF\u5883\u53D8\u91CF\u6A21\u578B\u300C${envName}\u300D\u4E0D\u5B58\u5728\uFF0C\u5BFC\u51FA\u540E Dify \u8FD0\u884C\u65F6\u5C06\u5931\u8D25`);
          }
        }
        nodes.push({
          id: node.id,
          type: "custom",
          position: { x: node.position.x, y: node.position.y },
          data: {
            ...base,
            query: querySelector,
            model: {
              provider: data.provider ?? "dsh-default",
              name: data.model ?? "dsh-default",
              mode: "chat",
              completion_params: completionParams
            },
            parameters,
            instruction: convertExportText(data.instruction ?? ""),
            reasoning_mode: "prompt",
            vision: visionData,
            ...modelSelectorData
          }
        });
        if (data.modelSelector && data.modelSelector[0] === "env") {
          warnings.push(`\u53C2\u6570\u63D0\u53D6\u5668\u300C${data.title || node.id}\u300D\u4F7F\u7528\u73AF\u5883\u53D8\u91CF\u6A21\u578B\u300C${data.modelSelector[1]}\u300D\uFF1A\u5BFC\u51FA environment_variables \u4E0E model_selector\uFF0CDify \u4EE5\u73AF\u5883\u53D8\u91CF\u4E2D\u7684 provider/model \u4E3A\u51C6`);
        } else {
          warnings.push(`\u53C2\u6570\u63D0\u53D6\u5668\u300C${data.title || node.id}\u300D\u7684\u6A21\u578B\u4E3A\u5360\u4F4D\uFF08dsh-default/dsh-default\uFF09\uFF1ADSH \u4F7F\u7528\u9ED8\u8BA4\u6A21\u578B\u8DEF\u7531\uFF0C\u5BFC\u51FA\u7684 provider/model \u4E0D\u4EE3\u8868\u771F\u5B9E\u6A21\u578B`);
        }
        break;
      }
      case "variable-aggregator": {
        const toSelectors = (refs, label2) => {
          const selectors = [];
          for (const ref of refs) {
            const selector = refToSelector(ref);
            if (!selector) {
              warnings.push(`${label2}\u7684\u53D8\u91CF\u300C${ref}\u300D\u4E0D\u662F\u5355\u4E00\u5F15\u7528\uFF0C\u65E0\u6CD5\u5BFC\u51FA\uFF0C\u5DF2\u5FFD\u7565`);
              continue;
            }
            selectors.push(selector);
          }
          return selectors;
        };
        const label = `\u53D8\u91CF\u805A\u5408\u5668\u300C${data.title || node.id}\u300D`;
        const advanced = data.advancedSettings;
        const advancedData = advanced === void 0 ? void 0 : {
          group_enabled: advanced.groupEnabled === true,
          groups: advanced.groups.map((group) => ({
            output_type: group.outputType,
            variables: toSelectors(group.variables, `${label}\u5206\u7EC4\u300C${group.groupName}\u300D`),
            group_name: group.groupName,
            groupId: group.groupId
          }))
        };
        nodes.push({
          id: node.id,
          type: "custom",
          position: { x: node.position.x, y: node.position.y },
          data: {
            ...base,
            output_type: data.outputType ?? "any",
            variables: toSelectors(data.variables ?? [], label),
            ...advancedData !== void 0 ? { advanced_settings: advancedData } : {}
          }
        });
        break;
      }
      case "document-extractor": {
        const source = data.documentSource ?? "";
        const selector = refToSelector(source);
        if (!selector) {
          warnings.push(`\u6587\u6863\u63D0\u53D6\u5668\u300C${data.title || node.id}\u300D\u7684\u8F93\u5165\u4E0D\u662F\u5355\u4E00\u5F15\u7528\uFF08\u5F53\u524D\u4E3A\u672C\u5730\u8DEF\u5F84\u6765\u6E90\uFF09\uFF0CDify \u4FA7\u9700\u91CD\u65B0\u9009\u62E9\u6587\u4EF6\u53D8\u91CF`);
        } else {
          warnings.push(`\u6587\u6863\u63D0\u53D6\u5668\u300C${data.title || node.id}\u300D\u5DF2\u5BFC\u51FA variable_selector ${JSON.stringify(selector)}\uFF1BDify \u9700\u8981 File/Array[File] \u53D8\u91CF\uFF0C\u82E5\u8BE5\u5F15\u7528\u4E0D\u662F\u6587\u4EF6\u7C7B\u578B\u8BF7\u5728 Dify \u4FA7\u91CD\u65B0\u9009\u62E9`);
        }
        warnings.push("\u6587\u6863\u63D0\u53D6\u5668\u53EA\u8FC1\u79FB\u672C\u5730\u8DEF\u5F84\u6765\u6E90\uFF1ADify \u7684\u6587\u4EF6\u53D8\u91CF\u6A21\u578B\u4E0E DOC/DOCX/XLSX/PPTX/PDF \u7B49\u683C\u5F0F\u652F\u6301\u4E0D\u80FD\u5B8C\u5168\u4E92\u901A");
        nodes.push({
          id: node.id,
          type: "custom",
          position: { x: node.position.x, y: node.position.y },
          data: {
            ...base,
            variable_selector: selector ?? [],
            is_array_file: false
          }
        });
        break;
      }
      case "list-operator": {
        const label = `\u5217\u8868\u64CD\u4F5C\u7B26\u300C${data.title || node.id}\u300D`;
        const selector = refToSelector(data.listSource ?? "{{input}}");
        if (!selector) {
          warnings.push(`${label}\u7684\u8F93\u5165\u6765\u6E90\u4E0D\u662F\u5355\u4E00\u5F15\u7528\uFF08\u5F53\u524D\u4E3A JSON \u6570\u7EC4\u6587\u672C\uFF09\uFF0C\u5BFC\u51FA\u4E3A\u7A7A variable_selector\uFF0CDify \u4FA7\u9700\u91CD\u65B0\u9009\u62E9\u6570\u7EC4\u53D8\u91CF`);
        }
        const itemType = data.listItemType ?? "string";
        const conditions = (data.listFilter?.conditions ?? []).map((condition) => {
          let value;
          if (itemType === "boolean") {
            const lowered = condition.value.trim().toLowerCase();
            if (lowered === "true") value = true;
            else if (lowered === "false") value = false;
            else {
              value = convertExportText(condition.value);
              warnings.push(`${label}\u7684\u5E03\u5C14\u8FC7\u6EE4\u503C\u300C${condition.value}\u300D\u4E0D\u662F true/false\uFF0C\u5DF2\u6309\u5B57\u7B26\u4E32\u5BFC\u51FA`);
            }
          } else if (itemType === "file" && (condition.key === "type" || condition.key === "transfer_method") && (condition.operator === "in" || condition.operator === "not in")) {
            const trimmed = condition.value.trim();
            let list;
            if (trimmed.startsWith("[")) {
              try {
                const parsed = JSON.parse(trimmed);
                if (Array.isArray(parsed) && parsed.every((entry) => typeof entry === "string")) {
                  list = parsed;
                }
              } catch {
              }
            }
            if (!list) {
              list = trimmed === "" ? [] : trimmed.split(",").map((entry) => entry.trim()).filter((entry) => entry !== "");
            }
            value = list.map((entry) => convertExportText(entry));
          } else {
            value = convertExportText(condition.value);
          }
          return {
            key: condition.key,
            comparison_operator: condition.operator,
            value
          };
        });
        if (conditions.length > 1) {
          warnings.push(`${label}\u6709 ${conditions.length} \u4E2A\u8FC7\u6EE4\u6761\u4EF6\uFF1ADify \u8FD0\u884C\u65F6\u4F1A\u5168\u90E8\u5E94\u7528\uFF0C\u4F46\u7F16\u8F91\u5668\u53EF\u80FD\u53EA\u663E\u793A\u7B2C\u4E00\u6761`);
        }
        nodes.push({
          id: node.id,
          type: "custom",
          position: { x: node.position.x, y: node.position.y },
          data: {
            ...base,
            variable: selector ?? [],
            var_type: `array[${itemType}]`,
            item_var_type: itemType,
            filter_by: {
              enabled: data.listFilter?.enabled === true,
              conditions
            },
            extract_by: {
              enabled: data.listExtract?.enabled === true,
              serial: convertExportText(data.listExtract?.serial ?? "1")
            },
            order_by: {
              enabled: data.listOrder?.enabled === true,
              key: data.listOrder?.key ?? "",
              value: data.listOrder?.direction === "desc" ? "desc" : "asc"
            },
            limit: {
              enabled: data.listLimit?.enabled === true,
              size: data.listLimit?.size ?? 10
            }
          }
        });
        warnings.push(`${label}\u7684\u6570\u7EC4\u5728 Studio \u4E2D\u4EE5 JSON \u6587\u672C\u4F20\u9012\uFF1B\u5BFC\u51FA\u540E\u8BF7\u5728 Dify \u4FA7\u91CD\u65B0\u9009\u62E9\u6570\u7EC4\u53D8\u91CF\u5E76\u6838\u5BF9\u5143\u7D20\u7C7B\u578B`);
        break;
      }
      case "knowledge-retrieval": {
        const topK = typeof data.topK === "number" ? data.topK : 3;
        const scoreThreshold = typeof data.scoreThreshold === "number" ? data.scoreThreshold : 0;
        nodes.push({
          id: node.id,
          type: "custom",
          position: { x: node.position.x, y: node.position.y },
          data: {
            ...base,
            dataset_ids: [],
            query_variable_selector: ["sys", "query"],
            retrieval_mode: "multiple",
            multiple_retrieval_config: {
              top_k: topK,
              score_threshold: scoreThreshold,
              reranking_enable: false,
              reranking_mode: null,
              weights: null
            }
          }
        });
        warnings.push(`\u77E5\u8BC6\u68C0\u7D22\u8282\u70B9\u300C${data.title || node.id}\u300D\u5BFC\u51FA\u4E3A\u5360\u4F4D Dify knowledge-retrieval\uFF1Adataset_ids \u9700\u5728 Dify \u4FA7\u91CD\u7ED1\uFF0C\u81EA\u5B9A\u4E49\u67E5\u8BE2\u6A21\u677F\u672A\u4FDD\u7559\uFF08\u4EC5 TopK/\u9608\u503C\uFF09`);
        break;
      }
    }
    if (node.containerId) {
      const parent = exportNodeById.get(String(node.containerId));
      for (let index = beforeCount; index < nodes.length; index += 1) {
        const draft = nodes[index];
        draft.parentId = node.containerId;
        draft.data = parent?.type === "loop" ? {
          ...draft.data,
          loop_id: node.containerId,
          isInLoop: true,
          isInIteration: false
        } : {
          ...draft.data,
          iteration_id: node.containerId,
          isInIteration: true,
          isInLoop: false
        };
      }
    }
  }
  const generatedContainerEdges = [];
  const iterationChildById = new Map(normalized.workflow.graph.nodes.map((node) => [node.id, node]));
  for (const node of normalized.workflow.graph.nodes) {
    if (node.type !== "iteration") continue;
    const startId = iterationStartIds.get(node.id);
    if (!startId) continue;
    nodes.push({
      id: startId,
      type: "custom-iteration-start",
      position: { x: node.position.x + 24, y: node.position.y + 24 },
      parentId: node.id,
      data: {
        type: "iteration-start",
        title: "\u8FED\u4EE3\u5F00\u59CB",
        iteration_id: node.id,
        isInIteration: true
      }
    });
    const body = node.data.bodyOrder ?? [];
    for (let index = 0; index < body.length; index += 1) {
      const childId = body[index];
      if (!iterationChildById.has(childId)) continue;
      const source = index === 0 ? startId : body[index - 1];
      generatedContainerEdges.push({
        id: `iter-edge-${node.id}-${index}-${source}-${childId}`,
        source,
        target: childId,
        sourceHandle: "source",
        targetHandle: "target"
      });
    }
  }
  for (const node of normalized.workflow.graph.nodes) {
    if (node.type !== "loop") continue;
    const startId = loopStartIds.get(node.id);
    if (!startId) continue;
    nodes.push({
      id: startId,
      type: "custom-loop-start",
      position: { x: node.position.x + 24, y: node.position.y + 24 },
      parentId: node.id,
      data: {
        type: "loop-start",
        title: "\u5FAA\u73AF\u5F00\u59CB",
        loop_id: node.id,
        isInLoop: true,
        isInIteration: false
      }
    });
    const body = node.data.bodyOrder ?? [];
    for (let index = 0; index < body.length; index += 1) {
      const childId = body[index];
      if (!iterationChildById.has(childId)) continue;
      const source = index === 0 ? startId : body[index - 1];
      generatedContainerEdges.push({
        id: `loop-edge-${node.id}-${index}-${source}-${childId}`,
        source,
        target: childId,
        sourceHandle: "source",
        targetHandle: "target"
      });
    }
  }
  const edges = [
    ...normalized.workflow.graph.edges.map((edge) => ({
      id: edge.id,
      source: edge.source,
      target: edge.target,
      sourceHandle: edge.sourceHandle ?? "out",
      targetHandle: edge.targetHandle ?? "in"
    })),
    ...generatedContainerEdges
  ];
  const exportedEnvironmentVariables = exportDifyEnvironmentVariables(normalized.workflow.environmentVariables ?? []);
  const dsl = {
    version: DIFY_DSL_VERSION,
    kind: "app",
    app: {
      name: normalized.app.name,
      mode: "workflow"
    },
    workflow: {
      environment_variables: exportedEnvironmentVariables,
      graph: { nodes, edges }
    }
  };
  warnings.push("\u5BFC\u51FA\u4E3A Dify DSL 0.7.0 \u5B50\u96C6\uFF1Aanswer\u3001question-classifier\u3001parameter-extractor\u3001variable-aggregator\u3001document-extractor \u4E0E list-operator \u5DF2\u6620\u5C04\uFF1Bknowledge-retrieval \u5BFC\u51FA\u4E3A\u5360\u4F4D\u8282\u70B9\uFF08dataset_ids \u9700\u5728 Dify \u4FA7\u91CD\u7ED1\uFF09\uFF1BDify tool \u8282\u70B9\u5BFC\u5165\u4ECD\u8DF3\u8FC7\uFF1BStudio \u5DE5\u5177\u8282\u70B9\u5BFC\u51FA\u4E3A\u5360\u4F4D Dify tool \u8282\u70B9\u3001Studio Agent \u5BFC\u51FA\u4E3A\u5360\u4F4D Dify agent \u8282\u70B9\uFF08\u5747\u9700\u5728 Dify \u4FA7\u91CD\u65B0\u914D\u7F6E\u5DE5\u5177\u4E0E\u51ED\u636E\uFF09\uFF1B\u8FED\u4EE3\u4E0E\u5FAA\u73AF\u4EC5\u5BFC\u51FA\u7EBF\u6027\u5B50\u6B65\u9AA4\uFF08\u4F53\u5206\u652F/\u5D4C\u5957\u4E0D\u5B8C\u6574\u4FDD\u7559\uFF09\uFF1B\u5B9A\u65F6\u89E6\u53D1\u5668\u5BFC\u51FA\u8BA1\u5212\u914D\u7F6E\u4F46\u542F\u7528\u72B6\u6001\u4E0D\u5BFC\u51FA\uFF1B\u591A case \u6761\u4EF6\u5206\u652F\u53EA\u5BFC\u51FA\u7B2C\u4E00\u4E2A case\uFF1B\u73AF\u5883\u53D8\u91CF\u4EC5\u5BFC\u51FA LLM \u7C7B\u578B");
  return { dsl, warnings };
}

// src/host/http.ts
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
function readBodyBuffer(req, limit) {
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
      resolve(Buffer.concat(chunks));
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
function sendWebhookResponse(res, result) {
  const headers = {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  };
  if (result.headOnly) {
    headers["Content-Length"] = String(Buffer.byteLength(result.body));
    res.writeHead(result.statusCode, headers);
    res.end();
    return;
  }
  res.writeHead(result.statusCode, headers);
  res.end(result.body);
}
function webhookRouteOf(segments) {
  const root = segments.lastIndexOf("workflow-canvas");
  if (root < 0 || segments[root + 1] !== "webhook") return null;
  if (segments.length !== root + 4) return "invalid";
  try {
    const appId = decodeURIComponent(segments[root + 2] ?? "");
    const nodeId = decodeURIComponent(segments[root + 3] ?? "");
    if (appId === "" || nodeId === "") return "invalid";
    return { appId, nodeId };
  } catch {
    return "invalid";
  }
}
function webServerOf(ctx) {
  const service = ctx.get("webServer");
  if (service === null || typeof service !== "object") return null;
  return typeof service.register === "function" ? service : null;
}
function optionalAppId(args) {
  if (args.id === void 0 || args.id === null) return void 0;
  if (typeof args.id !== "string" || args.id === "") throw new StudioError("\u5E94\u7528 id \u5FC5\u987B\u662F\u975E\u7A7A\u5B57\u7B26\u4E32", "INVALID_APP_ID", 400);
  return args.id;
}
function optionalStopAtNodeId(args) {
  if (args.stopAtNodeId === void 0 || args.stopAtNodeId === null) return void 0;
  if (typeof args.stopAtNodeId !== "string" || args.stopAtNodeId === "") {
    throw new StudioError("args.stopAtNodeId \u5FC5\u987B\u662F\u975E\u7A7A\u5B57\u7B26\u4E32", "INVALID_REQUEST", 400);
  }
  return args.stopAtNodeId;
}
function optionalOnlyNodeId(args) {
  if (args.onlyNodeId === void 0 || args.onlyNodeId === null) return void 0;
  if (typeof args.onlyNodeId !== "string" || args.onlyNodeId === "") {
    throw new StudioError("args.onlyNodeId \u5FC5\u987B\u662F\u975E\u7A7A\u5B57\u7B26\u4E32", "INVALID_REQUEST", 400);
  }
  return args.onlyNodeId;
}
function requiredStringArg(args, key) {
  const value = args[key];
  if (typeof value !== "string" || value === "") {
    throw new StudioError(`\u7F3A\u5C11 args.${key}`, "INVALID_REQUEST", 400);
  }
  return value;
}
function errorInfoOf(error) {
  const message = error instanceof Error ? error.message : String(error);
  const code = typeof error?.code === "string" ? error.code : "RUN_FAILED";
  return { message, code };
}
function effectiveInput(workflow, requested) {
  if (typeof requested === "string") return requested;
  const start = workflow.workflow.graph.nodes.find((node) => node.type === "start");
  return typeof start?.data.input === "string" ? start.data.input : "";
}
async function resolveHistoryTarget(store, args, loaded, workflow) {
  const appName = workflow.app.name;
  if (typeof args.id === "string" && args.id !== "") return { appId: args.id, appName };
  if (loaded !== void 0) return { appId: loaded.appId, appName };
  try {
    const active = await store.loadApp();
    return { appId: active.appId, appName };
  } catch {
    return { appId: "default", appName };
  }
}
async function recordRunQuietly(store, input) {
  try {
    await store.recordRun(input);
  } catch {
  }
}
function registerStudioRoutes(ctx, config, store, schedules) {
  const webServer = webServerOf(ctx);
  if (!webServer) {
    ctx.logger?.warn?.("[workflow-canvas] webServer \u670D\u52A1\u4E0D\u53EF\u7528\uFF0C\u672C\u5730 API \u672A\u6302\u8F7D");
    return () => {
    };
  }
  const knowledge = createKnowledgeStore(resolveDataDir(config));
  const pauses = createHumanPauseStore(resolveDataDir(config));
  void pauses.purgeExpired().catch(() => {
  });
  const claimHumanResume = async (args) => {
    const pauseId = requiredStringArg(args, "pauseId");
    const actionId = requiredStringArg(args, "actionId");
    const rawValues = args.values;
    if (rawValues !== void 0 && rawValues !== null && (typeof rawValues !== "object" || Array.isArray(rawValues))) {
      throw new StudioError("args.values \u5FC5\u987B\u662F\u5BF9\u8C61", "INVALID_REQUEST", 400);
    }
    const values = rawValues !== void 0 && rawValues !== null ? rawValues : {};
    const record = await pauses.get(pauseId);
    if (!record) {
      throw new StudioError("\u4EBA\u5DE5\u4ECB\u5165\u6682\u505C\u4E0D\u5B58\u5728\u6216\u5DF2\u6062\u590D", "HUMAN_PAUSE_NOT_FOUND", 404);
    }
    if (Date.parse(record.prompt.expiresAt) <= Date.now()) {
      await pauses.take(pauseId);
      throw new StudioError("\u4EBA\u5DE5\u4ECB\u5165\u8868\u5355\u5DF2\u8FC7\u671F\uFF0C\u8BF7\u91CD\u65B0\u8FD0\u884C\u5DE5\u4F5C\u6D41", "HUMAN_INPUT_EXPIRED", 410);
    }
    let workflow;
    try {
      workflow = normalizeWorkflow(record.workflow);
    } catch (error) {
      await pauses.take(pauseId);
      if (error instanceof StudioValidationError) {
        throw new StudioError(`\u4EBA\u5DE5\u4ECB\u5165\u6062\u590D\u5FEB\u7167\u65E0\u6548\uFF1A${error.message}`, "HUMAN_PAUSE_INVALID", 400);
      }
      throw error;
    }
    const node = workflow.workflow.graph.nodes.find((item) => item.id === record.checkpoint.nodeId);
    if (!node || node.type !== "human-input" || record.prompt.nodeId !== node.id) {
      await pauses.take(pauseId);
      throw new StudioError("\u4EBA\u5DE5\u4ECB\u5165\u6062\u590D\u70B9\u65E0\u6548\uFF1A\u76EE\u6807\u8282\u70B9\u4E0D\u5B58\u5728\u6216\u4E0D\u662F\u4EBA\u5DE5\u4ECB\u5165\u8282\u70B9", "HUMAN_PAUSE_INVALID", 400);
    }
    submitHumanInput(node, actionId, values, {
      input: record.checkpoint.input,
      variables: record.checkpoint.variables,
      outputs: record.checkpoint.outputs
    });
    const taken = await pauses.take(pauseId);
    if (!taken) {
      throw new StudioError("\u4EBA\u5DE5\u4ECB\u5165\u6682\u505C\u4E0D\u5B58\u5728\u6216\u5DF2\u6062\u590D", "HUMAN_PAUSE_NOT_FOUND", 404);
    }
    return { record: taken, workflow, actionId, values };
  };
  return webServer.register({
    kind: "prefix",
    path: "/workflow-canvas",
    async handler(rawReq, rawRes) {
      const req = rawReq;
      const res = rawRes;
      let streamStarted = false;
      let responseFinished = false;
      let detachStreamClose;
      try {
        const requestMethod = String(req.method ?? "").toUpperCase();
        const url = new URL(String(req.url ?? "/"), "http://localhost");
        const segments = url.pathname.split("/").filter(Boolean);
        const webhookRoute = webhookRouteOf(segments);
        if (webhookRoute !== null) {
          const headOnly = requestMethod === "HEAD";
          const trust2 = requestTrusted(req.headers);
          if (!trust2.ok) {
            sendWebhookResponse(res, formatWebhookError(
              new StudioError(trust2.reason, "CROSS_SITE_REJECTED", 403),
              headOnly
            ));
            return;
          }
          if (webhookRoute === "invalid") {
            sendWebhookResponse(res, formatWebhookError(
              new StudioError(
                "Webhook \u8DEF\u5F84\u65E0\u6548\uFF1A\u9700\u8981 /workflow-canvas/webhook/<appId>/<nodeId>",
                "WEBHOOK_NOT_FOUND",
                404
              ),
              headOnly
            ));
            return;
          }
          let webhookBody;
          try {
            webhookBody = await readBodyBuffer(req, BODY_LIMIT);
          } catch (error) {
            sendWebhookResponse(res, formatWebhookError(error, headOnly));
            return;
          }
          const headers = {};
          for (const [name2, value] of Object.entries(req.headers ?? {})) {
            if (value === void 0) continue;
            headers[name2.toLowerCase()] = Array.isArray(value) ? value.join(", ") : String(value);
          }
          const query = {};
          for (const [name2, value] of url.searchParams) {
            if (!Object.prototype.hasOwnProperty.call(query, name2)) query[name2] = value;
          }
          let webhookResult;
          try {
            webhookResult = await dispatchWebhookRequest(ctx, config, store, {
              appId: webhookRoute.appId,
              nodeId: webhookRoute.nodeId,
              method: requestMethod,
              headers,
              query,
              contentTypeHeader: headers["content-type"] ?? "",
              body: webhookBody
            });
          } catch (error) {
            webhookResult = formatWebhookError(error, headOnly);
          }
          sendWebhookResponse(res, webhookResult);
          return;
        }
        if (requestMethod !== "POST") {
          sendJson(res, 405, { ok: false, error: { message: "\u4EC5\u652F\u6301 POST", code: "METHOD_NOT_ALLOWED" } });
          return;
        }
        const trust = requestTrusted(req.headers);
        if (!trust.ok) throw new StudioError(trust.reason, "CROSS_SITE_REJECTED", 403);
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
          const loaded = await store.loadApp(optionalAppId(args));
          const summary = await modelSummary(ctx, config);
          sendJson(res, 200, {
            ok: true,
            value: {
              ...loaded,
              model: summary.selection,
              models: summary.models,
              tools: listHostTools(ctx)
            }
          });
          return;
        }
        if (endpoint === "save") {
          if (args.workflow === void 0) throw new StudioError("\u7F3A\u5C11 args.workflow", "INVALID_REQUEST", 400);
          const saved = await store.saveApp(args.workflow, optionalAppId(args));
          await schedules?.syncApp(saved.id);
          sendJson(res, 200, { ok: true, value: saved });
          return;
        }
        if (endpoint === "create") {
          const name2 = typeof args.name === "string" ? args.name : void 0;
          const created = await store.createApp(name2);
          sendJson(res, 200, { ok: true, value: created });
          return;
        }
        if (endpoint === "duplicate") {
          const id = requiredStringArg(args, "id");
          const duplicated = await store.duplicateApp(id);
          await schedules?.syncApp(duplicated.id);
          sendJson(res, 200, { ok: true, value: duplicated });
          return;
        }
        if (endpoint === "delete") {
          if (typeof args.id !== "string" || args.id === "") throw new StudioError("\u7F3A\u5C11 args.id", "INVALID_REQUEST", 400);
          const deleted = await store.deleteApp(args.id);
          await pauses.removeByApp(args.id);
          await schedules?.removeApp(args.id);
          sendJson(res, 200, { ok: true, value: deleted });
          return;
        }
        if (endpoint === "run") {
          const stopAtNodeId = optionalStopAtNodeId(args);
          if (args.onlyNodeId !== void 0 && args.onlyNodeId !== null) {
            throw new StudioError("/run \u4E0D\u652F\u6301 args.onlyNodeId\uFF08\u8BF7\u4F7F\u7528 /run-stream\uFF09", "INVALID_REQUEST", 400);
          }
          let workflow;
          let loaded;
          if (args.workflow !== void 0) {
            try {
              workflow = normalizeWorkflow(args.workflow);
            } catch (error) {
              if (error instanceof StudioValidationError) throw new StudioError(error.message, error.code, 400);
              throw error;
            }
          } else {
            loaded = await store.loadApp(optionalAppId(args));
            workflow = loaded.workflow;
          }
          const input = typeof args.input === "string" ? args.input : void 0;
          const isPreview = stopAtNodeId !== void 0;
          const history = await resolveHistoryTarget(store, args, loaded, workflow);
          const recordInput = effectiveInput(workflow, input);
          const startedAt = Date.now();
          const onPause = createHumanPauseCallback(pauses, history, workflow, recordInput, "run", startedAt);
          let result;
          try {
            result = await runWorkflow(ctx, config, workflow, input, void 0, { stopAtNodeId, onPause });
          } catch (error) {
            if (!isPreview) {
              await recordRunQuietly(store, {
                appId: history.appId,
                appName: history.appName,
                input: recordInput,
                source: "run",
                startedAt,
                finishedAt: Date.now(),
                error: errorInfoOf(error)
              });
            }
            throw error;
          }
          if (!isPreview && result.paused === void 0) {
            await recordRunQuietly(store, {
              appId: history.appId,
              appName: history.appName,
              input: recordInput,
              source: "run",
              startedAt,
              finishedAt: Date.now(),
              result
            });
          }
          sendJson(res, 200, { ok: true, value: result });
          return;
        }
        if (endpoint === "run-stream") {
          const stopAtNodeId = optionalStopAtNodeId(args);
          const onlyNodeId = optionalOnlyNodeId(args);
          if (onlyNodeId !== void 0 && stopAtNodeId !== void 0) {
            throw new StudioError("args.onlyNodeId \u4E0E args.stopAtNodeId \u4E92\u65A5", "INVALID_REQUEST", 400);
          }
          let workflow;
          let loaded;
          if (args.workflow !== void 0) {
            try {
              workflow = normalizeWorkflow(args.workflow);
            } catch (error) {
              if (error instanceof StudioValidationError) throw new StudioError(error.message, error.code, 400);
              throw error;
            }
          } else {
            loaded = await store.loadApp(optionalAppId(args));
            workflow = loaded.workflow;
          }
          const input = typeof args.input === "string" ? args.input : void 0;
          if (typeof res.write !== "function") {
            sendJson(res, 500, { ok: false, error: { message: "\u6D41\u5F0F\u54CD\u5E94\u4E0D\u53EF\u7528\uFF08res.write \u7F3A\u5931\uFF09", code: "STREAM_UNAVAILABLE" } });
            return;
          }
          const isPreview = stopAtNodeId !== void 0 || onlyNodeId !== void 0;
          const history = await resolveHistoryTarget(store, args, loaded, workflow);
          const recordInput = effectiveInput(workflow, input);
          const startedAt = Date.now();
          const onPause = createHumanPauseCallback(pauses, history, workflow, recordInput, "stream", startedAt);
          const cancelController = new AbortController();
          const onClose = () => {
            if (!responseFinished && res.writableEnded !== true) cancelController.abort();
          };
          res.on?.("close", onClose);
          detachStreamClose = () => {
            res.off?.("close", onClose);
          };
          streamStarted = true;
          res.writeHead(200, {
            "Content-Type": "application/x-ndjson; charset=utf-8",
            "Cache-Control": "no-store"
          });
          const writeEvent = (event) => {
            res.write?.(`${JSON.stringify(event)}
`);
          };
          let result;
          try {
            result = onlyNodeId !== void 0 ? await runSingleNode(ctx, config, workflow, onlyNodeId, input, writeEvent, { signal: cancelController.signal }) : await runWorkflow(ctx, config, workflow, input, writeEvent, { stopAtNodeId, signal: cancelController.signal, onPause });
          } catch (error) {
            if (!isPreview) {
              await recordRunQuietly(store, {
                appId: history.appId,
                appName: history.appName,
                input: recordInput,
                source: "stream",
                startedAt,
                finishedAt: Date.now(),
                error: errorInfoOf(error)
              });
            }
            throw error;
          }
          if (!isPreview && result.paused === void 0) {
            await recordRunQuietly(store, {
              appId: history.appId,
              appName: history.appName,
              input: recordInput,
              source: "stream",
              startedAt,
              finishedAt: Date.now(),
              result
            });
          }
          responseFinished = true;
          detachStreamClose?.();
          res.end();
          return;
        }
        if (endpoint === "human-pending") {
          let appId = optionalAppId(args);
          if (appId === void 0) {
            try {
              appId = (await store.loadApp()).appId;
            } catch {
              appId = "default";
            }
          }
          const pending = await pauses.listByApp(appId);
          sendJson(res, 200, { ok: true, value: { appId, pauses: pending } });
          return;
        }
        if (endpoint === "human-cancel") {
          const pauseId = requiredStringArg(args, "pauseId");
          const cancelled5 = await pauses.take(pauseId);
          if (!cancelled5) {
            throw new StudioError("\u4EBA\u5DE5\u4ECB\u5165\u6682\u505C\u4E0D\u5B58\u5728\u6216\u5DF2\u6062\u590D", "HUMAN_PAUSE_NOT_FOUND", 404);
          }
          sendJson(res, 200, { ok: true, value: { cancelled: true, pauseId } });
          return;
        }
        if (endpoint === "schedule-status") {
          const appId = optionalAppId(args);
          const plans = schedules ? await schedules.status(appId) : [];
          sendJson(res, 200, { ok: true, value: { plans } });
          return;
        }
        if (endpoint === "integration-event") {
          const eventResult = await executeIntegrationEvent(ctx, config, store, args);
          sendJson(res, 200, { ok: true, value: eventResult });
          return;
        }
        if (endpoint === "human-resume") {
          const claim = await claimHumanResume(args);
          const { record, workflow, actionId, values } = claim;
          const target = { appId: record.prompt.appId, appName: record.prompt.appName };
          const onPause = createHumanPauseCallback(pauses, target, workflow, record.input, record.source, record.startedAt);
          let result;
          try {
            result = await runWorkflow(ctx, config, workflow, record.input, void 0, {
              resume: { checkpoint: record.checkpoint, actionId, values },
              onPause
            });
          } catch (error) {
            await recordRunQuietly(store, {
              appId: target.appId,
              appName: target.appName,
              input: record.input,
              source: record.source,
              startedAt: record.startedAt,
              finishedAt: Date.now(),
              error: errorInfoOf(error)
            });
            throw error;
          }
          if (result.paused === void 0) {
            await recordRunQuietly(store, {
              appId: target.appId,
              appName: target.appName,
              input: record.input,
              source: record.source,
              startedAt: record.startedAt,
              finishedAt: Date.now(),
              result
            });
          }
          sendJson(res, 200, { ok: true, value: result });
          return;
        }
        if (endpoint === "human-resume-stream") {
          if (typeof res.write !== "function") {
            sendJson(res, 500, { ok: false, error: { message: "\u6D41\u5F0F\u54CD\u5E94\u4E0D\u53EF\u7528\uFF08res.write \u7F3A\u5931\uFF09", code: "STREAM_UNAVAILABLE" } });
            return;
          }
          const claim = await claimHumanResume(args);
          const { record, workflow, actionId, values } = claim;
          const target = { appId: record.prompt.appId, appName: record.prompt.appName };
          const onPause = createHumanPauseCallback(pauses, target, workflow, record.input, record.source, record.startedAt);
          const cancelController = new AbortController();
          const onClose = () => {
            if (!responseFinished && res.writableEnded !== true) cancelController.abort();
          };
          res.on?.("close", onClose);
          detachStreamClose = () => {
            res.off?.("close", onClose);
          };
          streamStarted = true;
          res.writeHead(200, {
            "Content-Type": "application/x-ndjson; charset=utf-8",
            "Cache-Control": "no-store"
          });
          const writeEvent = (event) => {
            res.write?.(`${JSON.stringify(event)}
`);
          };
          let result;
          try {
            result = await runWorkflow(ctx, config, workflow, record.input, writeEvent, {
              signal: cancelController.signal,
              onPause,
              resume: { checkpoint: record.checkpoint, actionId, values }
            });
          } catch (error) {
            await recordRunQuietly(store, {
              appId: target.appId,
              appName: target.appName,
              input: record.input,
              source: record.source,
              startedAt: record.startedAt,
              finishedAt: Date.now(),
              error: errorInfoOf(error)
            });
            throw error;
          }
          if (result.paused === void 0) {
            await recordRunQuietly(store, {
              appId: target.appId,
              appName: target.appName,
              input: record.input,
              source: record.source,
              startedAt: record.startedAt,
              finishedAt: Date.now(),
              result
            });
          }
          responseFinished = true;
          detachStreamClose?.();
          res.end();
          return;
        }
        if (endpoint === "run-history") {
          const requestedId = optionalAppId(args);
          let appId = requestedId;
          if (appId === void 0) {
            try {
              appId = (await store.loadApp()).appId;
            } catch {
              appId = "default";
            }
          }
          const limit = clampRunHistoryLimit(args.limit);
          if (args.clear === true) {
            await store.clearRuns(appId);
            sendJson(res, 200, { ok: true, value: { appId, runs: [], total: 0, limit } });
            return;
          }
          const payload = await store.listRuns(appId, limit);
          sendJson(res, 200, { ok: true, value: { appId, runs: payload.runs, total: payload.total, limit: payload.limit } });
          return;
        }
        if (endpoint === "monitor") {
          const stats = await store.monitorStats(clampRunHistoryLimit(args.limit));
          sendJson(res, 200, { ok: true, value: stats });
          return;
        }
        if (endpoint === "knowledge-list") {
          sendJson(res, 200, { ok: true, value: { bases: await knowledge.listBases() } });
          return;
        }
        if (endpoint === "knowledge-create") {
          const created = await knowledge.createBase({ name: args.name, description: args.description });
          sendJson(res, 200, { ok: true, value: created });
          return;
        }
        if (endpoint === "knowledge-get") {
          const id = requiredStringArg(args, "id");
          sendJson(res, 200, { ok: true, value: { base: await knowledge.getBase(id) } });
          return;
        }
        if (endpoint === "knowledge-delete") {
          const id = requiredStringArg(args, "id");
          sendJson(res, 200, { ok: true, value: await knowledge.deleteBase(id) });
          return;
        }
        if (endpoint === "knowledge-add-doc") {
          const kbId = requiredStringArg(args, "kbId");
          if (typeof args.text !== "string") throw new StudioError("\u7F3A\u5C11 args.text", "INVALID_REQUEST", 400);
          const added = await knowledge.addDocument({
            kbId,
            title: typeof args.title === "string" ? args.title : void 0,
            text: args.text
          });
          sendJson(res, 200, { ok: true, value: added });
          return;
        }
        if (endpoint === "knowledge-delete-doc") {
          const kbId = requiredStringArg(args, "kbId");
          const docId = requiredStringArg(args, "docId");
          const removed = await knowledge.deleteDocument({ kbId, docId });
          sendJson(res, 200, { ok: true, value: removed });
          return;
        }
        if (endpoint === "knowledge-query") {
          const kbId = requiredStringArg(args, "kbId");
          const query = requiredStringArg(args, "query");
          const result = await knowledge.query({
            kbId,
            query,
            topK: args.topK,
            scoreThreshold: args.scoreThreshold
          });
          sendJson(res, 200, { ok: true, value: { result } });
          return;
        }
        if (endpoint === "import-dsl") {
          if (args.dsl === void 0) throw new StudioError("\u7F3A\u5C11 args.dsl", "INVALID_REQUEST", 400);
          try {
            const imported = importDifyDsl(args.dsl);
            sendJson(res, 200, { ok: true, value: imported });
          } catch (error) {
            if (error instanceof DifyDslError) throw new StudioError(error.message, error.code, 400);
            throw error;
          }
          return;
        }
        if (endpoint === "export-dsl") {
          let workflow;
          if (args.workflow !== void 0) {
            try {
              workflow = normalizeWorkflow(args.workflow);
            } catch (error) {
              if (error instanceof StudioValidationError) throw new StudioError(error.message, error.code, 400);
              throw error;
            }
          } else {
            const loaded = await store.loadApp(optionalAppId(args));
            workflow = loaded.workflow;
          }
          try {
            const exported = exportDifyDsl(workflow);
            let savedPath;
            if (args.saveToFile === true) {
              const exportsDir = path5.join(resolveDataDir(config), "exports");
              await fs5.mkdir(exportsDir, { recursive: true });
              const base = (workflow.app.name || "workflow").replace(/[\\/:*?"<>|\s]+/g, "_").slice(0, 60) || "workflow";
              const stamp = (/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-");
              savedPath = path5.join(exportsDir, `${base}-${stamp}.dify.yml`);
              await fs5.writeFile(savedPath, stringifyYaml2(exported.dsl, { lineWidth: 0 }), "utf8");
            }
            sendJson(res, 200, { ok: true, value: { ...exported, ...savedPath ? { path: savedPath } : {} } });
          } catch (error) {
            if (error instanceof DifyDslError) throw new StudioError(error.message, error.code, 400);
            throw error;
          }
          return;
        }
        if (endpoint === "generate-schema") {
          const generated = await generateSchema(ctx, config, args);
          sendJson(res, 200, { ok: true, value: generated });
          return;
        }
        throw new StudioError(`\u672A\u77E5\u7AEF\u70B9\uFF1A${endpoint}`, "UNKNOWN_ENDPOINT", 404);
      } catch (error) {
        let status = 500;
        let code = "INTERNAL_ERROR";
        let message = "\u5185\u90E8\u9519\u8BEF";
        if (error instanceof StudioError) {
          status = error.status;
          code = error.code;
          message = error.message;
        } else if (error instanceof StudioValidationError) {
          status = 400;
          code = error.code;
          message = error.message;
        } else {
          message = error instanceof Error ? error.message : String(error);
        }
        if (streamStarted) {
          responseFinished = true;
          detachStreamClose?.();
          try {
            res.write?.(`${JSON.stringify({ type: "run-error", at: Date.now(), error: { message, code } })}
`);
            res.end();
          } catch {
          }
          return;
        }
        sendJson(res, status, { ok: false, error: { message, code } });
      }
    }
  });
}

// src/host/schedule.ts
import { promises as fs6 } from "node:fs";
import path6 from "node:path";
function isRecord13(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function specFromNode(node) {
  const data = node.data;
  return {
    mode: data.scheduleMode === "cron" ? "cron" : "visual",
    frequency: data.scheduleFrequency ?? "daily",
    cronExpression: data.scheduleCronExpression ?? "",
    visualConfig: data.scheduleVisualConfig ?? defaultScheduleVisualConfig(),
    timezone: data.scheduleTimezone ?? STUDIO_SCHEDULE_DEFAULT_TIMEZONE
  };
}
function planKey(appId, nodeId) {
  return `${appId}\0${nodeId}`;
}
function errorInfo3(error) {
  return {
    message: error instanceof Error ? error.message : String(error),
    code: typeof error?.code === "string" ? error.code : "SCHEDULE_RUN_FAILED"
  };
}
function validLeftoverPlan(value) {
  if (!isRecord13(value)) return false;
  return typeof value.appId === "string" && typeof value.appName === "string" && typeof value.nodeId === "string" && typeof value.title === "string" && typeof value.enabled === "boolean" && typeof value.cronExpression === "string" && typeof value.timezone === "string" && (value.nextRunAt === null || typeof value.nextRunAt === "string") && (value.lastRunAt === null || typeof value.lastRunAt === "string") && typeof value.fingerprint === "string" && typeof value.updatedAt === "string";
}
function createScheduleManager(ctx, config, store, options = {}) {
  const now = options.now ?? (() => Date.now());
  const pollMs = Math.max(250, Math.floor(options.pollMs ?? 5e3));
  const stateDir = path6.join(store.dataDir, "schedules");
  const statePath = path6.join(stateDir, "state.json");
  const pauses = createHumanPauseStore(store.dataDir);
  let state = { version: 1, plans: {} };
  let loaded = false;
  let timer = null;
  let ticking = false;
  let stopped = false;
  let persistChain = Promise.resolve();
  const running = /* @__PURE__ */ new Map();
  const controllers = /* @__PURE__ */ new Map();
  async function ensureLoaded() {
    if (loaded) return;
    loaded = true;
    try {
      const parsed = JSON.parse(await fs6.readFile(statePath, "utf8"));
      if (!isRecord13(parsed) || parsed.version !== 1 || !isRecord13(parsed.plans)) return;
      const next = { version: 1, plans: {} };
      for (const [appId, nodeMap] of Object.entries(parsed.plans)) {
        if (!isRecord13(nodeMap)) continue;
        for (const [nodeId, value] of Object.entries(nodeMap)) {
          if (!validLeftoverPlan(value)) continue;
          const plan = { ...value };
          if (plan.lastStatus === "running") {
            plan.lastStatus = "error";
            plan.lastError = "\u8C03\u5EA6\u5668\u91CD\u542F\u65F6\u8FD0\u884C\u4E2D\u65AD";
          }
          if (!next.plans[appId]) next.plans[appId] = {};
          next.plans[appId][nodeId] = plan;
        }
      }
      state = next;
    } catch {
    }
  }
  function snapshot() {
    return { version: 1, plans: state.plans };
  }
  function persist() {
    const text = JSON.stringify(snapshot());
    persistChain = persistChain.then(async () => {
      await fs6.mkdir(stateDir, { recursive: true });
      const tmp = `${statePath}.${process.pid}.${Date.now()}.tmp`;
      await fs6.writeFile(tmp, text, "utf8");
      await fs6.rename(tmp, statePath);
    }).catch(() => {
    });
    return persistChain;
  }
  function plansForStatus(appId) {
    const out = [];
    for (const [currentAppId, nodeMap] of Object.entries(state.plans)) {
      if (appId !== void 0 && currentAppId !== appId) continue;
      for (const plan of Object.values(nodeMap)) {
        const { fingerprint: _fingerprint, ...publicPlan } = plan;
        out.push({ ...publicPlan });
      }
    }
    out.sort((a, b) => {
      const left = a.nextRunAt ?? "";
      const right = b.nextRunAt ?? "";
      if (left !== right) return left.localeCompare(right);
      return a.appId.localeCompare(b.appId) || a.nodeId.localeCompare(b.nodeId);
    });
    return out;
  }
  function syncWorkflow(appId, appName, workflow, nowMs) {
    let changed = false;
    const nodeMap = state.plans[appId];
    const trigger = workflow.workflow.graph.nodes.find((node) => node.type === "trigger-schedule");
    if (!trigger) {
      if (nodeMap && Object.keys(nodeMap).length > 0) {
        delete state.plans[appId];
        changed = true;
      }
      return changed;
    }
    const existing = nodeMap?.[trigger.id];
    const updatedAt = new Date(nowMs).toISOString();
    const enabled = trigger.data.scheduleEnabled !== false;
    const title = trigger.data.title || trigger.id;
    const spec = specFromNode(trigger);
    let plan;
    try {
      const cron = effectiveScheduleCron(spec);
      const fingerprint = scheduleSpecFingerprint(cron, spec.timezone);
      const initialNext = enabled ? nextCronOccurrence(cron, spec.timezone, nowMs) : null;
      if (enabled && initialNext === null) {
        throw new ScheduleConfigError("\u8BE5\u8BA1\u5212\u6CA1\u6709\u4E0B\u4E00\u6B21\u53EF\u6267\u884C\u65F6\u95F4");
      }
      const sameSchedule = existing !== void 0 && existing.fingerprint === fingerprint;
      const nextRunAt = enabled ? sameSchedule && existing.enabled && existing.nextRunAt !== null ? existing.nextRunAt : initialNext : null;
      plan = {
        appId,
        appName,
        nodeId: trigger.id,
        title,
        enabled,
        cronExpression: cron,
        timezone: spec.timezone,
        nextRunAt,
        lastRunAt: existing?.lastRunAt ?? null,
        lastStatus: existing?.lastStatus ?? "idle",
        ...existing?.lastError !== void 0 ? { lastError: existing.lastError } : {},
        ...existing?.lastRunId !== void 0 ? { lastRunId: existing.lastRunId } : {},
        updatedAt,
        fingerprint
      };
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      plan = {
        appId,
        appName,
        nodeId: trigger.id,
        title,
        enabled: false,
        cronExpression: "",
        timezone: spec.timezone,
        nextRunAt: null,
        lastRunAt: existing?.lastRunAt ?? null,
        lastStatus: "error",
        lastError: message,
        ...existing?.lastRunId !== void 0 ? { lastRunId: existing.lastRunId } : {},
        updatedAt,
        fingerprint: `invalid:${message}`
      };
    }
    const nextMap = { [trigger.id]: plan };
    if (nodeMap) {
      for (const nodeId of Object.keys(nodeMap)) {
        if (nodeId !== trigger.id) changed = true;
      }
    }
    if (!existing || JSON.stringify(existing) !== JSON.stringify(plan)) {
      if (plan.lastStatus === "running" && running.get(planKey(appId, trigger.id)) !== existing?.fingerprint) {
        plan.lastStatus = "idle";
        delete plan.lastError;
      }
      changed = true;
      state.plans[appId] = nextMap;
    }
    return changed;
  }
  async function claimDuePlans(nowMs) {
    let changed = false;
    const due = [];
    for (const nodeMap of Object.values(state.plans)) {
      for (const plan of Object.values(nodeMap)) {
        if (!plan.enabled || plan.nextRunAt === null) continue;
        if (Date.parse(plan.nextRunAt) > nowMs) continue;
        if (running.has(planKey(plan.appId, plan.nodeId))) continue;
        due.push(plan);
      }
    }
    for (const plan of due) {
      const key = planKey(plan.appId, plan.nodeId);
      const scheduledAt = plan.nextRunAt;
      if (scheduledAt === null) continue;
      const next = nextCronOccurrence(plan.cronExpression, plan.timezone, nowMs);
      const startedAt = nowMs;
      plan.lastRunAt = new Date(startedAt).toISOString();
      plan.lastStatus = "running";
      delete plan.lastError;
      plan.updatedAt = new Date(startedAt).toISOString();
      if (next === null) {
        plan.enabled = false;
        plan.nextRunAt = null;
        plan.lastStatus = "error";
        plan.lastError = "\u6CA1\u6709\u4E0B\u4E00\u6B21\u53EF\u6267\u884C\u65F6\u95F4";
        changed = true;
        continue;
      }
      plan.nextRunAt = next;
      const fingerprint = plan.fingerprint;
      const controller = new AbortController();
      running.set(key, fingerprint);
      controllers.set(key, controller);
      changed = true;
      void runPlan(plan.appId, plan.nodeId, scheduledAt, startedAt, fingerprint, controller);
    }
    return changed;
  }
  async function updatePlanAfterRun(appId, nodeId, fingerprint, status, runId, lastError) {
    await ensureLoaded();
    const plan = state.plans[appId]?.[nodeId];
    if (!plan || plan.fingerprint !== fingerprint) return;
    plan.lastStatus = status;
    if (runId !== void 0) plan.lastRunId = runId;
    if (lastError !== void 0) plan.lastError = lastError;
    else delete plan.lastError;
    plan.updatedAt = new Date(now()).toISOString();
    await persist();
  }
  async function runPlan(appId, nodeId, scheduledAt, startedAt, fingerprint, controller) {
    const key = planKey(appId, nodeId);
    let appName = appId;
    try {
      const resolved = await store.resolveSavedApp(appId);
      appName = resolved.appName;
      const trigger = resolved.workflow.workflow.graph.nodes.find((node) => node.id === nodeId && node.type === "trigger-schedule");
      if (!trigger) throw new Error("\u8BA1\u5212\u5F15\u7528\u7684\u5B9A\u65F6\u89E6\u53D1\u5668\u8282\u70B9\u4E0D\u5B58\u5728");
      const target = { appId: resolved.appId, appName: resolved.appName };
      const onPause = createHumanPauseCallback(pauses, target, resolved.workflow, "", "schedule", startedAt);
      const result = await runWorkflow(ctx, config, resolved.workflow, "", void 0, {
        startNodeId: nodeId,
        trigger: {
          nodeId,
          type: "schedule",
          source: "schedule",
          firedAt: new Date(startedAt).toISOString(),
          scheduledAt
        },
        signal: controller.signal,
        onPause
      });
      if (result.paused) {
        await updatePlanAfterRun(appId, nodeId, fingerprint, "paused");
        return;
      }
      let runId;
      try {
        const record = await store.recordRun({
          appId,
          appName: resolved.appName,
          input: "",
          source: "schedule",
          startedAt,
          finishedAt: now(),
          result
        });
        runId = record.id;
      } catch {
      }
      await updatePlanAfterRun(appId, nodeId, fingerprint, "success", runId);
    } catch (error) {
      const info = errorInfo3(error);
      try {
        await store.recordRun({
          appId,
          appName,
          input: "",
          source: "schedule",
          startedAt,
          finishedAt: now(),
          error: info
        });
      } catch {
      }
      await updatePlanAfterRun(appId, nodeId, fingerprint, "error", void 0, info.message);
    } finally {
      running.delete(key);
      controllers.delete(key);
    }
  }
  async function tick(nowMs) {
    if (ticking || stopped) return;
    ticking = true;
    try {
      await ensureLoaded();
      const effectiveNow = nowMs ?? now();
      let changed = false;
      let files = [];
      try {
        files = await fs6.readdir(store.workflowsDir);
      } catch {
        files = [];
      }
      const appIds = /* @__PURE__ */ new Set();
      for (const file of files) {
        if (!file.endsWith(".json")) continue;
        const appId = file.slice(0, -5);
        let resolved;
        try {
          resolved = await store.resolveSavedApp(appId);
        } catch {
          continue;
        }
        appIds.add(resolved.appId);
        if (syncWorkflow(resolved.appId, resolved.appName, resolved.workflow, effectiveNow)) changed = true;
      }
      for (const appId of Object.keys(state.plans)) {
        if (!appIds.has(appId)) {
          delete state.plans[appId];
          changed = true;
        }
      }
      if (await claimDuePlans(effectiveNow)) changed = true;
      if (changed) await persist();
    } catch (error) {
      ctx.logger?.warn?.(`[workflow-canvas] \u5B9A\u65F6\u89E6\u53D1\u5668\u8C03\u5EA6\u5931\u8D25\uFF1A${error instanceof Error ? error.message : String(error)}`);
    } finally {
      ticking = false;
    }
  }
  async function syncApp(appId) {
    await ensureLoaded();
    try {
      const resolved = await store.resolveSavedApp(appId);
      const changed = syncWorkflow(resolved.appId, resolved.appName, resolved.workflow, now());
      if (changed) await persist();
    } catch {
      await removeApp(appId);
    }
  }
  async function removeApp(appId) {
    await ensureLoaded();
    if (!state.plans[appId]) return;
    delete state.plans[appId];
    await persist();
  }
  return {
    start() {
      if (timer !== null) return;
      stopped = false;
      void tick();
      timer = setInterval(() => {
        void tick();
      }, pollMs);
      timer.unref?.();
    },
    stop() {
      stopped = true;
      if (timer !== null) {
        clearInterval(timer);
        timer = null;
      }
      for (const controller of controllers.values()) controller.abort();
    },
    tick,
    syncApp,
    removeApp,
    async status(appId) {
      await ensureLoaded();
      return plansForStatus(appId);
    }
  };
}

// src/host/tool.ts
var TOOL_NAME = "workflow_canvas_run";
var TOOL_TIMEOUT_MS = 6e5;
var RENDER_OUTPUT_MAX = 4e3;
var RENDER_TRUNCATION_SUFFIX = "\n\u2026\uFF08\u5DF2\u622A\u65AD\uFF09";
function isRecord14(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function errorInfoOf2(error) {
  const message = error instanceof Error ? error.message : String(error);
  const code = typeof error?.code === "string" ? error.code : "RUN_FAILED";
  return { message, code };
}
function startDefaultInput(workflow) {
  const start = workflow.workflow.graph.nodes.find((node) => node.type === "start");
  return typeof start?.data.input === "string" ? start.data.input : "";
}
function truncate(text, max) {
  return text.length > max ? text.slice(0, max) + RENDER_TRUNCATION_SUFFIX : text;
}
function finiteNumber3(value) {
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
}
async function recordRunQuietly2(store, input) {
  try {
    await store.recordRun(input);
  } catch {
  }
}
function toolsServiceOf(ctx) {
  const raw = ctx.get("tools") ?? ctx.tools;
  if (raw === null || typeof raw !== "object") return null;
  return typeof raw.register === "function" ? raw : null;
}
function renderToolResult(_args, value) {
  if (!isRecord14(value)) return [{ type: "text", text: "(no result)" }];
  const name2 = typeof value.workflowName === "string" && value.workflowName !== "" ? value.workflowName : "(unnamed)";
  const id = typeof value.workflowId === "string" ? value.workflowId : "";
  const rawOutput = typeof value.output === "string" ? value.output : "";
  const output = rawOutput === "" ? "(empty output)" : truncate(rawOutput, RENDER_OUTPUT_MAX);
  const steps = typeof value.steps === "number" && Number.isFinite(value.steps) ? value.steps : 0;
  const ms = typeof value.ms === "number" && Number.isFinite(value.ms) ? value.ms : 0;
  const lines = [
    `\u5DE5\u4F5C\u6D41\u300C${name2}\u300D\uFF08${id}\uFF09\u8FD0\u884C\u5B8C\u6210`,
    `\u8F93\u51FA\uFF1A${output}`,
    `\u6B65\u6570\uFF1A${steps}\uFF0C\u8017\u65F6\uFF1A${ms} ms`
  ];
  if (isRecord14(value.outputs)) {
    lines.push(`\u8F93\u51FA\u53D8\u91CF\uFF1A${truncate(JSON.stringify(value.outputs), RENDER_OUTPUT_MAX)}`);
  }
  const usage = isRecord14(value.usage) ? value.usage : void 0;
  if (usage) {
    const inputTokens = finiteNumber3(usage.inputTokens);
    const outputTokens = finiteNumber3(usage.outputTokens);
    const totalTokens = typeof usage.totalTokens === "number" && Number.isFinite(usage.totalTokens) ? usage.totalTokens : inputTokens + outputTokens;
    lines.push(`Tokens\uFF1A\u8F93\u5165 ${inputTokens} / \u8F93\u51FA ${outputTokens} / \u5408\u8BA1 ${totalTokens}`);
  }
  return [{ type: "text", text: lines.join("\n") }];
}
function parseToolArgs(args) {
  if (!isRecord14(args)) {
    throw new StudioError("\u5DE5\u5177\u53C2\u6570\u5FC5\u987B\u662F\u4E00\u4E2A JSON \u5BF9\u8C61", "INVALID_REQUEST", 400);
  }
  let workflowRef;
  if (args.workflow !== void 0 && args.workflow !== null) {
    if (typeof args.workflow !== "string" || args.workflow.trim() === "") {
      throw new StudioError("workflow \u5FC5\u987B\u662F\u975E\u7A7A\u5B57\u7B26\u4E32\uFF08\u5DE5\u4F5C\u6D41 id \u6216\u7CBE\u786E\u540D\u79F0\uFF09", "INVALID_REQUEST", 400);
    }
    workflowRef = args.workflow.trim();
  }
  let input;
  if (args.input !== void 0 && args.input !== null) {
    if (typeof args.input !== "string") {
      throw new StudioError("input \u5FC5\u987B\u662F\u5B57\u7B26\u4E32", "INVALID_REQUEST", 400);
    }
    input = args.input;
  }
  return { workflowRef, input };
}
async function runTool(ctx, config, store, args, exec) {
  const { workflowRef, input } = parseToolArgs(args);
  const resolved = await store.resolveSavedApp(workflowRef);
  const recordInput = input ?? startDefaultInput(resolved.workflow);
  const startedAt = Date.now();
  let result;
  try {
    result = await runWorkflow(ctx, config, resolved.workflow, input, void 0, {
      ...exec && typeof exec === "object" && exec.signal ? { signal: exec.signal } : {}
    });
  } catch (error) {
    await recordRunQuietly2(store, {
      appId: resolved.appId,
      appName: resolved.appName,
      input: recordInput,
      source: "run",
      startedAt,
      finishedAt: Date.now(),
      error: errorInfoOf2(error)
    });
    throw error;
  }
  const finishedAt = Date.now();
  await recordRunQuietly2(store, {
    appId: resolved.appId,
    appName: resolved.appName,
    input: recordInput,
    source: "run",
    startedAt,
    finishedAt,
    result
  });
  const out = {
    workflowId: resolved.appId,
    workflowName: resolved.appName,
    output: result.output,
    steps: result.steps.length,
    ms: finishedAt - startedAt
  };
  if (result.outputs !== void 0) out.outputs = result.outputs;
  if (result.usage) {
    const inputTokens = result.usage.inputTokens ?? 0;
    const outputTokens = result.usage.outputTokens ?? 0;
    out.usage = {
      inputTokens,
      outputTokens,
      totalTokens: result.usage.totalTokens ?? inputTokens + outputTokens
    };
  }
  return out;
}
function buildDefinition(ctx, config, store) {
  return {
    name: TOOL_NAME,
    description: "\u8FD0\u884C DSH Workflow Canvas \u4E2D\u5DF2\u4FDD\u5B58\u7684\u5DE5\u4F5C\u6D41\u5E76\u8FD4\u56DE\u6700\u7EC8\u8F93\u51FA\uFF1B\u53EF\u6309 id \u6216\u7CBE\u786E\u540D\u79F0\u9009\u62E9\uFF0C\u7701\u7565\u5219\u8FD0\u884C\u5F53\u524D\u6FC0\u6D3B\u5DE5\u4F5C\u6D41\u3002",
    parameters: {
      type: "object",
      additionalProperties: false,
      properties: {
        workflow: {
          type: "string",
          description: "\u8981\u8FD0\u884C\u7684\u5DF2\u4FDD\u5B58\u5DE5\u4F5C\u6D41\uFF1A\u5DE5\u4F5C\u6D41 id \u6216\u7CBE\u786E\u540D\u79F0\uFF08\u5B8C\u5168\u5339\u914D\uFF0C\u533A\u5206\u5927\u5C0F\u5199\uFF09\u3002\u7701\u7565\u65F6\u8FD0\u884C\u5F53\u524D\u6FC0\u6D3B\u5DE5\u4F5C\u6D41\uFF1B\u82E5\u5C1A\u672A\u4FDD\u5B58\u4EFB\u4F55\u5DE5\u4F5C\u6D41\uFF0C\u5219\u8FD0\u884C\u5185\u7F6E\u9ED8\u8BA4\u5DE5\u4F5C\u6D41\u3002"
        },
        input: {
          type: "string",
          description: "\u4F20\u7ED9\u300C\u5F00\u59CB\u300D\u8282\u70B9\u7684\u8F93\u5165\u6587\u672C\uFF0C\u8986\u76D6\u5176\u9ED8\u8BA4\u8F93\u5165\u3002\u7701\u7565\u65F6\u4F7F\u7528\u5F00\u59CB\u8282\u70B9\u7684\u9ED8\u8BA4\u8F93\u5165\u3002"
        }
      }
    },
    output: {
      schema: {
        type: "object",
        properties: {
          workflowId: { type: "string" },
          workflowName: { type: "string" },
          output: { type: "string" },
          outputs: { type: "object", additionalProperties: true },
          steps: { type: "integer" },
          ms: { type: "integer" },
          usage: {
            type: "object",
            properties: {
              inputTokens: { type: "integer" },
              outputTokens: { type: "integer" },
              totalTokens: { type: "integer" }
            }
          }
        },
        required: ["workflowId", "workflowName", "output", "steps", "ms"]
      },
      render: renderToolResult
    },
    timeoutMs: TOOL_TIMEOUT_MS,
    async execute(args, exec) {
      return runTool(ctx, config, store, args, exec);
    }
  };
}
function registerWorkflowTool(ctx, config, store) {
  const noop = () => {
  };
  const tools = toolsServiceOf(ctx);
  if (!tools) {
    ctx.logger?.warn?.("[workflow-canvas] tools \u670D\u52A1\u4E0D\u53EF\u7528\uFF0C\u5DE5\u5177 workflow_canvas_run \u672A\u6CE8\u518C\uFF08\u63D2\u4EF6\u5176\u4F59\u529F\u80FD\u4E0D\u53D7\u5F71\u54CD\uFF09");
    return noop;
  }
  let dispose;
  try {
    dispose = tools.register(buildDefinition(ctx, config, store));
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    ctx.logger?.warn?.(`[workflow-canvas] \u5DE5\u5177 ${TOOL_NAME} \u6CE8\u518C\u5931\u8D25\uFF08\u91CD\u540D\u6216\u5B9E\u73B0\u5F02\u5E38\uFF09\uFF0C\u5DF2\u8DF3\u8FC7\uFF1A${message}`);
    return noop;
  }
  return () => {
    try {
      dispose?.();
    } catch {
    }
  };
}

// src/host/index.ts
var name = "workflow-canvas";
var inject = ["webServer", "tools"];
function apply(ctx, config = {}) {
  const dataDir = resolveDataDir(config);
  const store = createStore(dataDir);
  const schedules = createScheduleManager(ctx, config, store);
  ctx.effect(() => registerStudioRoutes(ctx, config, store, schedules), "workflow-canvas: local api");
  ctx.effect(() => {
    schedules.start();
    return () => schedules.stop();
  }, "workflow-canvas: schedule triggers");
  ctx.effect(() => {
    try {
      return registerWorkflowTool(ctx, config, store);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      ctx.logger?.warn?.(`[workflow-canvas] \u5DE5\u5177\u6CE8\u518C\u6D41\u7A0B\u5F02\u5E38\uFF0C\u5DF2\u8DF3\u8FC7\uFF1A${message}`);
      return () => {
      };
    }
  }, "workflow-canvas: workflow tool");
}
export {
  TOOL_NAME,
  apply,
  assertPublicUrl,
  buildIntegrationEventFields,
  buildWebhookManualFields,
  createScheduleManager,
  createStore,
  defaultScheduleSpec,
  effectiveScheduleCron,
  inject,
  integrationSamplePayload,
  isPrivateAddress,
  isValidAppId,
  name,
  nextCronOccurrences,
  nextScheduleOccurrence,
  normalizeWebhookBodyParams,
  normalizeWebhookContentType,
  normalizeWebhookHeaders,
  normalizeWebhookMethod,
  normalizeWebhookQueryParams,
  normalizeWebhookStatusCode,
  parseIntegrationOutputSchema,
  registerWorkflowTool,
  validateScheduleSpec,
  webhookOutputFieldNames,
  webhookSampleRequest
};
