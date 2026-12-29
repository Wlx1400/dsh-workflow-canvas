// Agent node smoke test: verify executeAgentNode's routing, composition and
// fail-closed behavior against a fake DSH context (no live DSH required).
// The TypeScript source is bundled with the repo's esbuild and imported via a
// data: URL, so the test exercises src/host/agent-node.ts as written.
// Real-agent verification happens in the DSH GUI after install (see docs/AGENT-NODE.md).
import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'

const entry = fileURLToPath(new URL('../src/host/agent-node.ts', import.meta.url))
const bundle = await build({
  entryPoints: [entry],
  bundle: true,
  format: 'esm',
  platform: 'node',
  target: ['node20'],
  write: false,
  logLevel: 'silent',
})
const code = bundle.outputFiles[0].text
const { executeAgentNode } = await import('data:text/javascript;base64,' + Buffer.from(code, 'utf8').toString('base64'))

// ---------------------------------------------------------------------------
// Fake DSH context: agents registry, preset roster, default model, sessions.
// Mirrors the DSH 0.4.0-rc.1 contracts (agents.create + setup + followup +
// whenIdle + cancel + session.readEvents + turn/end classification).
// ---------------------------------------------------------------------------

function makeHarness(overrides = {}) {
  const state = {
    createdOptions: null,
    sections: [],
    mountCalls: [],
    followups: [],
    cancelled: [],
    disposed: 0,
  }
  const events = []
  let seq = 0
  const append = (type, data) => {
    events.push({ type, seq: seq++, time: Date.now(), data })
    // The driver settles when the turn closes, mirroring whenIdle semantics.
    if (type === 'turn/end') idleResolver()
  }

  let idleResolver
  const idlePromise = new Promise((resolve) => { idleResolver = resolve })

  const agentCtx = {
    get(name) {
      if (name === 'systemPrompt') {
        return { section: (section) => { state.sections.push(section); return () => {} } }
      }
      return undefined
    },
  }

  const agent = {
    id: 'session-fake-1',
    session: {
      id: 'session-fake-1',
      get seq() { return seq },
      readEvents: async (from = 0, to) => events.slice(from, to ?? events.length),
    },
    ctx: agentCtx,
    followup(message) {
      state.followups.push(message)
      append('user/message', message)
      append('turn/start', { turn: 1 })
      overrides.onFollowup?.(append)
      if (overrides.completeOnFollowup !== false) {
        queueMicrotask(() => {
          append('step/start', { turn: 1, step: 1 })
          append('assistant/message', {
            turn: 1,
            step: 1,
            message: { role: 'assistant', content: [{ type: 'text', text: 'final answer' }] },
            usage: { inputTokens: 10, outputTokens: 5, totalTokens: 15 },
          })
          append('turn/end', { turn: 1, reason: { kind: 'completed' } })
        })
      }
    },
    cancel(cause) {
      state.cancelled.push(cause)
      append('turn/end', { turn: 1, reason: { kind: 'aborted', reason: { kind: 'hook' } } })
    },
    whenIdle: () => idlePromise,
  }

  const agents = {
    async create(options) {
      state.createdOptions = options
      if (overrides.createError) throw overrides.createError
      await options.setup?.(agentCtx, agent)
      return { agent, dispose: async () => { state.disposed++ } }
    },
  }

  const defaultPresets = {
    resolve: overrides.presetResolve ?? (async (id) => ({ id: id ?? 'standard' })),
    mount: async (ctx, id) => { state.mountCalls.push([ctx === agentCtx, id]); return { id } },
  }

  const fakeCtx = {
    get(name) {
      if (name === 'agents') return overrides.noAgents ? undefined : agents
      if (name === 'agentPresets') return overrides.noPresets ? undefined : defaultPresets
      if (name === 'agentDefaultModel' && !overrides.noModel) {
        return { currentSelection: () => ({ provider: 'p1', model: 'm1', reasoningEffort: 'high' }) }
      }
      return undefined
    },
  }
  return { fakeCtx, state, events }
}

async function expectCode(promise, code, status) {
  await assert.rejects(promise, (error) => {
    assert.equal(error.code, code, `expected ${code}, got ${error.code}: ${error.message}`)
    if (status !== undefined) assert.equal(error.status, status)
    return true
  })
}

// 1. Happy path: task submitted via followup, preset mounted, custom system
//    prompt injected as a literal agent-scoped section, result extracted.
{
  const { fakeCtx, state } = makeHarness()
  const result = await executeAgentNode({ ctx: fakeCtx, task: 'do the thing', systemPrompt: 'be brief', agentPreset: 'standard' })
  assert.equal(result.text, 'final answer')
  assert.equal(result.sessionId, 'session-fake-1')
  assert.equal(result.provider, 'p1')
  assert.equal(result.model, 'm1')
  assert.equal(result.reasoningEffort, 'high')
  assert.equal(result.preset, 'standard')
  assert.equal(result.turnEndReason, 'completed')
  assert.equal(result.steps, 1)
  assert.equal(result.toolCalls, 0)
  assert.deepEqual(result.usage, { inputTokens: 10, outputTokens: 5, totalTokens: 15 })
  assert.equal(state.createdOptions.meta.agentPreset, 'standard')
  assert.equal(state.createdOptions.agentOptions.provider, 'p1')
  assert.equal(state.createdOptions.agentOptions.model, 'm1')
  assert.equal(state.createdOptions.agentOptions.reasoningEffort, 'high')
  assert.equal(state.sections.length, 1)
  assert.equal(state.sections[0].name, 'workflow-canvas-agent-node')
  assert.equal(state.sections[0].text, 'be brief')
  assert.equal(state.sections[0].interpolate, false)
  assert.deepEqual(state.mountCalls, [[true, 'standard']])
  assert.equal(state.followups.length, 1)
  assert.equal(state.followups[0].role, 'user')
  assert.equal(state.followups[0].content[0].text, 'do the thing')
  assert.equal(state.followups[0].source.kind, 'user')
  assert.match(state.followups[0].id, /^[0-9a-f-]{36}$/)
  assert.equal(state.disposed, 1, 'handle disposed after the run')
}

// 2. Model overrides reach agentOptions; cwd is created and recorded.
{
  const dir = await mkdtemp(join(tmpdir(), 'agent-node-smoke-'))
  const target = join(dir, 'workspace')
  const { fakeCtx, state } = makeHarness()
  try {
    const result = await executeAgentNode({
      ctx: fakeCtx,
      task: 't',
      provider: 'ov-p',
      model: 'ov-m',
      reasoningEffort: 'low',
      cwd: target,
    })
    assert.equal(result.provider, 'ov-p')
    assert.equal(result.model, 'ov-m')
    assert.equal(result.reasoningEffort, 'low')
    assert.equal(state.createdOptions.agentOptions.provider, 'ov-p')
    assert.equal(state.createdOptions.meta.cwd, target)
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
}

// 3. Multi-step turn: final text is the last assistant message; usage summed;
//    step and tool-call counts observed.
{
  const { fakeCtx } = makeHarness({
    completeOnFollowup: false,
    onFollowup: (append) => {
      append('step/start', { turn: 1, step: 1 })
      append('assistant/message', { turn: 1, step: 1, message: { role: 'assistant', content: [{ type: 'text', text: 'thinking...' }] }, usage: { inputTokens: 1, outputTokens: 2 } })
      append('tool/call', { turn: 1, step: 1, callId: 'c1', name: 'read', arguments: '{}' })
      append('step/start', { turn: 1, step: 2 })
      append('assistant/message', { turn: 1, step: 2, message: { role: 'assistant', content: [{ type: 'text', text: 'second answer' }] }, usage: { inputTokens: 3, outputTokens: 4, totalTokens: 7 } })
      append('turn/end', { turn: 1, reason: { kind: 'completed' } })
    },
  })
  const result = await executeAgentNode({ ctx: fakeCtx, task: 'multi' })
  assert.equal(result.text, 'second answer')
  assert.equal(result.steps, 2)
  assert.equal(result.toolCalls, 1)
  assert.deepEqual(result.usage, { inputTokens: 4, outputTokens: 6, totalTokens: 7 })
}

// 4. Fail-closed validation before anything is created.
{
  const { fakeCtx, state } = makeHarness()
  await expectCode(executeAgentNode({ ctx: fakeCtx, task: '   ' }), 'AGENT_NODE_TASK_EMPTY', 400)
  assert.equal(state.createdOptions, null)
}
{
  const { fakeCtx } = makeHarness({ noAgents: true })
  await expectCode(executeAgentNode({ ctx: fakeCtx, task: 't' }), 'AGENT_SERVICE_UNAVAILABLE', 503)
}
{
  const { fakeCtx } = makeHarness({ createError: new Error('no agent factory registered (load an agent-loop plugin)') })
  await expectCode(executeAgentNode({ ctx: fakeCtx, task: 't' }), 'AGENT_FACTORY_UNAVAILABLE', 503)
}
{
  const remoteNotFound = new Error('Unknown agent preset: nope')
  remoteNotFound.code = 'agent-preset/not-found'
  const { fakeCtx } = makeHarness({ presetResolve: async () => { throw remoteNotFound } })
  await expectCode(executeAgentNode({ ctx: fakeCtx, task: 't', agentPreset: 'nope' }), 'AGENT_PRESET_NOT_FOUND', 404)
}
{
  const noDefault = new Error('No default agent preset is configured.')
  noDefault.code = 'agent-preset/no-default'
  const { fakeCtx } = makeHarness({ presetResolve: async () => { throw noDefault } })
  await expectCode(executeAgentNode({ ctx: fakeCtx, task: 't' }), 'AGENT_PRESET_UNAVAILABLE', 503)
}
{
  const { fakeCtx } = makeHarness({ noModel: true })
  await expectCode(executeAgentNode({ ctx: fakeCtx, task: 't' }), 'NO_MODEL', 503)
}
{
  // Already-aborted external signal cancels before creation.
  const { fakeCtx, state } = makeHarness()
  const controller = new AbortController()
  controller.abort()
  await expectCode(executeAgentNode({ ctx: fakeCtx, task: 't', signal: controller.signal }), 'AGENT_CANCELLED', 500)
  assert.equal(state.createdOptions, null)
}

// 5. Timeout: a run that never settles is cancelled through official cancel
//    and fails with AGENT_TIMEOUT; the handle is still disposed.
{
  const { fakeCtx, state } = makeHarness({ completeOnFollowup: false })
  const started = Date.now()
  await expectCode(executeAgentNode({ ctx: fakeCtx, task: 'slow', timeoutMs: 1000 }), 'AGENT_TIMEOUT', 504)
  assert.ok(Date.now() - started >= 900, 'timeout waited for the deadline')
  assert.equal(state.cancelled.length, 1)
  assert.equal(state.cancelled[0].kind, 'hook')
  assert.match(state.cancelled[0].reason, /timeout/)
  assert.equal(state.disposed, 1)
}

// 6. External cancellation mid-run aborts the agent and fails with AGENT_CANCELLED.
{
  const { fakeCtx, state } = makeHarness({ completeOnFollowup: false })
  const controller = new AbortController()
  const promise = executeAgentNode({ ctx: fakeCtx, task: 'run', signal: controller.signal, timeoutMs: 60_000 })
  setTimeout(() => controller.abort(), 100)
  await expectCode(promise, 'AGENT_CANCELLED', 500)
  assert.equal(state.cancelled.length, 1)
  assert.match(state.cancelled[0].reason, /cancelled/)
  assert.equal(state.disposed, 1)
}

// 7. Step cap: exceeding maxSteps cancels the run with AGENT_STEP_LIMIT.
{
  const { fakeCtx, state } = makeHarness({
    completeOnFollowup: false,
    onFollowup: (append) => {
      for (let step = 1; step <= 3; step++) append('step/start', { turn: 1, step })
    },
  })
  await expectCode(executeAgentNode({ ctx: fakeCtx, task: 'runaway', maxSteps: 1, timeoutMs: 60_000 }), 'AGENT_STEP_LIMIT', 500)
  assert.equal(state.cancelled.length, 1)
  assert.match(state.cancelled[0].reason, /step limit/)
  assert.equal(state.disposed, 1)
}

// 8. Turn failure classification: error/aborted/blocked turns map to stable codes.
{
  const { fakeCtx } = makeHarness({
    completeOnFollowup: false,
    onFollowup: (append) => {
      append('step/start', { turn: 1, step: 1 })
      append('turn/end', { turn: 1, reason: { kind: 'error', error: { message: 'boom', code: 'PROVIDER_X' } } })
    },
  })
  await expectCode(executeAgentNode({ ctx: fakeCtx, task: 'fail' }), 'PROVIDER_X', 502)
}
{
  const { fakeCtx } = makeHarness({
    completeOnFollowup: false,
    onFollowup: (append) => {
      append('turn/end', { turn: 1, reason: { kind: 'blocked' } })
    },
  })
  await expectCode(executeAgentNode({ ctx: fakeCtx, task: 'blocked' }), 'AGENT_TURN_BLOCKED', 500)
}

// 9. Without a preset roster the agent runs preset-free (no meta.agentPreset,
//    no mount call, no preset in the result).
{
  const { fakeCtx, state } = makeHarness({ noPresets: true })
  const result = await executeAgentNode({ ctx: fakeCtx, task: 'no roster' })
  assert.equal(result.text, 'final answer')
  assert.equal(result.preset, undefined)
  assert.equal(state.createdOptions.meta.agentPreset, undefined)
  assert.equal(state.mountCalls.length, 0)
}

console.log('[agent-node-smoke] OK: composition, model route, preset mapping, timeout/cancel/step-cap, turn classification and disposal verified')
