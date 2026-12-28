/**
 * `dsh-qoder-bots` — Qoder Cloud Bot harness plugin for DeepSeek Harness.
 *
 * Pure Managed Mode (`/api/v1/cloud`) architecture:
 *   - Persistent persona Bots (`Agent` + dedicated `MemoryStore` auto-mounted
 *     in `read_write` mode across sessions and `@bot` delegations)
 *   - 7 built-in one-click Bot templates (`general-coder`, `code-reviewer`,
 *     `deep-researcher`, `data-analyst`, `field-monitor`, `incident-commander`,
 *     `structured-extractor`)
 *   - Multimodal Bot Mode (`QoderBotAdapter` on provider `qoder-bots`) with
 *     image & file attachment forwarding and artifact delivery rendering
 *   - Subagent provider (`qoder-bots` -> `subagent_qoder_bots` with `@bot`
 *     prefix support) + explicit typed `ask_qoder_bot` tool (`bot` parameter)
 *   - `/qoder-bot` slash command (`list`, `templates`, `create`, `use`,
 *     `memory`, `env`, `reset`)
 *
 * @module dsh-qoder-bots
 */

import type { Context, Volatile } from '@deepseek-ai/cordis'
import z from '@deepseek-ai/schemastery'
import type { AttachmentStore } from '@deepseek-ai/dsh-attachment'
import { credentialRef } from '@deepseek-ai/dsh-credentials'
import { launchEnvironmentOf } from '@deepseek-ai/dsh-launch-environment'
import {
  NO_START_CAPABILITIES,
  assertPositiveFinite,
  assertUsableCwd,
  type ResolvedSubagentStartRequest,
  type SubagentCapabilities,
  type SubagentProvider,
} from '@deepseek-ai/dsh-subagent'
import type {} from '@deepseek-ai/dsh-commands'
import type {} from '@deepseek-ai/dsh-settings'
import type {} from '@deepseek-ai/dsh-tools'
import type {} from '@deepseek-ai/dsh-user-questions'
import type {} from '@deepseek-ai/dsh-llm'
import { createBotApiHandlers } from './api-routes.ts'
import {
  BotManager,
  DEFAULT_BOT_MODEL,
  DEFAULT_TEMPLATE_ID,
  SelectionRequiredError,
  formatBotModel,
  selectBotModels,
  type Asker,
  type BotProfile,
  type BotSelection,
} from './bot-manager.ts'
import {
  BOT_ACTIVE_MODEL,
  BOT_MODEL_PREFIX,
  BOT_PRESET_ID,
  BOT_PROVIDER,
  QoderBotAdapter,
  parseAdoptSessionDirective,
  splitBotHistory,
  type CustomToolHandler,
} from './bot-mode.ts'
import {
  API_BASE_PATH,
  BROWSER_TOOLSET,
  DELEGATE_TO_BOT_TOOL,
  MANAGE_BOT_ROUTINE_TOOL,
} from './bot-constants.ts'
import {
  DELEGATE_TO_BOT_CUSTOM_TOOL,
  handleDelegateToBotToolCall,
} from './bot-handoff.ts'
import { ASK_BOT_TOOL_NAME, createAskQoderBotTool } from './bot-tool.ts'
import {
  BotWorkspaceRunner,
  enrichThreadsFromEvents,
  projectSessionEventsToMessages,
  type BotWorkspaceArtifact,
  type BotWorkspaceMessage,
  type BotWorkspaceStep,
  type EnrichedSessionThreadView,
} from './bot-workspace.ts'
import { DEFAULT_BASE_URL, QoderCloudClient, QoderCloudError, type BrowserLiveStatusView, type ModelView } from './client.ts'
import { COMMAND_NAME, qoderBotCommand, splitCommandArgs } from './command.ts'
import { DreamManager } from './dreams.ts'
import { detectRepository, httpsRemote } from './git.ts'
import { LiveStreamProxy } from './live-stream-proxy.ts'
import { directTakeoverUrl, LiveSessionTracker } from './live-tracker.ts'
import {
  MANAGE_BOT_ROUTINE_CUSTOM_TOOL,
  RoutineManager,
  validatePosixCron5,
} from './routines.ts'
import {
  DEFAULT_TIMEOUT_MS,
  parseLeadingBotDirective,
  prepareMultimodalContent,
  startQoderBotRun,
} from './run.ts'
import { BUILTIN_BOT_TEMPLATES, findBotTemplate, type BotTemplate } from './templates.ts'

export {
  API_BASE_PATH,
  ASK_BOT_TOOL_NAME,
  BOT_ACTIVE_MODEL,
  BOT_MODEL_PREFIX,
  BOT_PRESET_ID,
  BOT_PROVIDER,
  BROWSER_TOOLSET,
  BUILTIN_BOT_TEMPLATES,
  BotManager,
  BotWorkspaceRunner,
  COMMAND_NAME,
  DEFAULT_BOT_MODEL,
  DELEGATE_TO_BOT_CUSTOM_TOOL,
  DELEGATE_TO_BOT_TOOL,
  DreamManager,
  LiveSessionTracker,
  LiveStreamProxy,
  MANAGE_BOT_ROUTINE_CUSTOM_TOOL,
  MANAGE_BOT_ROUTINE_TOOL,
  QoderBotAdapter,
  QoderCloudClient,
  QoderCloudError,
  RoutineManager,
  SelectionRequiredError,
  createBotApiHandlers,
  detectRepository,
  directTakeoverUrl,
  enrichThreadsFromEvents,
  extractPatToken,
  findBotTemplate,
  formatBotModel,
  handleDelegateToBotToolCall,
  httpsRemote,
  parseAdoptSessionDirective,
  parseLeadingBotDirective,
  patConsoleUrl,
  prepareMultimodalContent,
  projectSessionEventsToMessages,
  selectBotModels,
  splitBotHistory,
  splitCommandArgs,
  validatePosixCron5,
  type BotProfile,
  type BotSelection,
  type BotTemplate,
  type BotWorkspaceArtifact,
  type BotWorkspaceMessage,
  type BotWorkspaceStep,
  type CustomToolHandler,
  type EnrichedSessionThreadView,
  type BrowserLiveStatusView,
  type ModelView,
}

export const name = 'qoder-bots'
export const inject = ['subagents']

const DEFAULT_PROVIDER_NAME = 'qoder-bots'
const DEFAULT_BOT_NAME = 'dsh-bot-coder'
const DEFAULT_ENTRY_ID = 'qoder-bots'
const MAX_TIMER_DELAY_MS = 2_147_483_647

export interface Config {
  /** Provider name on `ctx.subagents` (default `qoder-bots`). */
  providerName?: string
  /** Qoder Cloud Managed API base URL (default `https://api.qoder.com/api/v1/cloud`). */
  baseURL?: string
  /** Credential / environment variable holding the Qoder PAT (default `QODER_PAT`). */
  tokenEnv?: string
  /** Literal PAT; prefer {@link tokenEnv} so secrets stay out of config files. */
  token?: string
  /** Active Bot (`agent_…`); unset: uses default plugin bot or prompts interactively. Live-editable. */
  botId?: Volatile<string | undefined>
  /** Default name when provisioning the initial bot (default `dsh-bot-coder`). */
  defaultBotName?: string
  /** Default built-in template slug when provisioning the initial bot (default `general-coder`). */
  defaultTemplate?: string
  /** Cloud model ID for newly created bots (unset: pick an available model from `/models`, preferring `auto` per Qoder Bot's official Auto routing default). */
  model?: string
  /** Automatically create & mount a persistent `MemoryStore` for every managed bot (default `true`). */
  autoMemory?: boolean
  /** Cloud environment (`env_…`); unset: uses the sole cloud env or prompts interactively. Live-editable. */
  environmentId?: Volatile<string | undefined>
  /** `auto` mounts the workspace's git `origin` in the sandbox; `none` sends tasks without repo mount. */
  repository?: 'auto' | 'none'
  /** Credential / environment variable holding a git token for clone/push (default `QODER_GIT_TOKEN`). */
  gitTokenEnv?: string
  /** Account name on non-GitHub git hosts when authenticating with `gitTokenEnv`. */
  gitUsername?: string
  /** Prefix of the branch cloud bots push changes to (default `qoder-bots/`). */
  branchPrefix?: string
  /** Policy answer for tool calls paused by `always_ask` (default `allow`). */
  toolConfirmation?: 'allow' | 'deny'
  /** Extra sandbox environment variables injected into every bot session. */
  environmentVariables?: Record<string, string>
  /** Archive one-shot delegated sessions after turn completion (default `false`). */
  archiveOnFinish?: boolean
  /** Ceiling for one delegated bot turn in milliseconds (default 2 h). */
  timeoutMs?: number
  /** Milliseconds of SSE silence before reconciling session events via REST (default 2500 ms). */
  streamReconcileIntervalMs?: number
  /** Extra gateway HTTP headers. */
  headers?: Record<string, string>
}

export const Config: z<Config> = z.object({
  providerName: z.string().min(1).default(DEFAULT_PROVIDER_NAME),
  baseURL: z.string().min(1),
  tokenEnv: z.string().role('credential-ref').default('QODER_PAT'),
  token: z.string().role('secret'),
  botId: z.string().min(1).volatile(),
  defaultBotName: z.string().min(1).default(DEFAULT_BOT_NAME),
  defaultTemplate: z.string().min(1).default(DEFAULT_TEMPLATE_ID),
  model: z.string().min(1),
  autoMemory: z.boolean().default(true),
  environmentId: z.string().min(1).volatile(),
  repository: z.union(['auto', 'none'] as const).default('auto'),
  gitTokenEnv: z.string().role('credential-ref').default('QODER_GIT_TOKEN'),
  gitUsername: z.string().min(1),
  branchPrefix: z.string().min(1).default('qoder-bots/'),
  toolConfirmation: z.union(['allow', 'deny'] as const).default('allow'),
  environmentVariables: z.dict(z.string()).default({}),
  archiveOnFinish: z.boolean().default(false),
  timeoutMs: z.number().default(DEFAULT_TIMEOUT_MS),
  streamReconcileIntervalMs: z.number().min(25).default(2_500),
  headers: z.dict(z.string()).default({}),
}) as z<Config>

type ResolvedConfig = Required<Omit<Config, 'baseURL' | 'token' | 'botId' | 'model' | 'environmentId' | 'gitUsername'>>
  & Pick<Config, 'baseURL' | 'token' | 'botId' | 'model' | 'environmentId' | 'gitUsername'>

const DEFAULT_TOKEN_ENV = 'QODER_PAT'
const FALLBACK_TOKEN_ENVS = ['QODER_PERSONAL_ACCESS_TOKEN', 'QODER_ACCESS_TOKEN'] as const

/** Return the official Qoder Console PAT creation URL matching the gateway region (`qoder.com` vs `qoder.com.cn`). */
function patConsoleUrl(baseURL?: string): string {
  if (typeof baseURL === 'string') {
    try {
      const { hostname } = new URL(baseURL)
      if (hostname === 'qoder.com.cn' || hostname.endsWith('.qoder.com.cn')) {
        return 'https://qoder.com.cn/account/integrations'
      }
    } catch {
      if (baseURL.includes('qoder.com.cn')) return 'https://qoder.com.cn/account/integrations'
    }
  }
  return 'https://qoder.com/account/integrations'
}

/** Normalize a pasted PAT from raw `pt-...`, quoted values, `Bearer pt-...`, or `export QODER_PAT="pt-..."` lines. */
function extractPatToken(raw: string): string {
  const trimmed = raw.trim()
  if (trimmed.length === 0) return ''
  const ptMatch = trimmed.match(/(?:^|[\s'":=])(pt-[A-Za-z0-9._~+/=-]{8,})(?=$|[\s'"])/)
  if (ptMatch?.[1]) return ptMatch[1]
  const assignMatch = trimmed.match(/^(?:export\s+)?[A-Z_][A-Z0-9_]*\s*=\s*(?!=)(['"]?)([^\s'"]+)\1$/)
  if (assignMatch?.[2]) return assignMatch[2].trim()
  const bearerMatch = trimmed.match(/^Bearer\s+([^\s'"]+)$/i)
  if (bearerMatch?.[1]) return bearerMatch[1].trim()
  return trimmed.replace(/^['"]+|['"]+$/g, '').trim()
}

async function resolveSecret(ctx: Context, key: string): Promise<string | undefined> {
  const ref = credentialRef(key)
  const credentials = ctx.get('credentials')
  if (credentials !== undefined) {
    const hit = (await credentials.resolve(ref))?.value
    if (hit !== undefined && hit.length > 0) return hit
  }
  const ambient = launchEnvironmentOf(ctx).get(ref)?.value
  return ambient !== undefined && ambient.length > 0 ? ambient : undefined
}

async function resolveQoderToken(ctx: Context, tokenEnv: string): Promise<string | undefined> {
  const primary = await resolveSecret(ctx, tokenEnv)
  if (primary !== undefined) return primary
  if (tokenEnv === DEFAULT_TOKEN_ENV) {
    for (const alias of FALLBACK_TOKEN_ENVS) {
      const hit = await resolveSecret(ctx, alias)
      if (hit !== undefined) return hit
    }
  }
  return undefined
}

function live(value: Volatile<string | undefined> | string | undefined): string | undefined {
  if (value === undefined || typeof value === 'string') return value
  return value.get()
}

function sessionCwd(ctx: Context, session: unknown): string | undefined {
  const service = (ctx as unknown as { get(name: string): unknown }).get('workingDirectory') as
    { get?(session: unknown): unknown } | undefined
  const fromService = service?.get?.(session)
  if (typeof fromService === 'string') return fromService
  const header = (session as { header?: { cwd?: unknown } }).header
  return typeof header?.cwd === 'string' ? header.cwd : undefined
}

function agentCwd(ctx: Context, callerAgent: unknown): string {
  const session = (callerAgent as { session?: unknown } | undefined)?.session
  return (session === undefined ? undefined : sessionCwd(ctx, session)) ?? process.cwd()
}

function requestCwd(ctx: Context, request: ResolvedSubagentStartRequest): string {
  const explicit = (request as { cwd?: unknown }).cwd
  if (typeof explicit === 'string') return explicit
  return agentCwd(ctx, request.parent)
}

function attachmentsOf(ctx: Context): AttachmentStore | undefined {
  return (ctx as unknown as { get(name: string): AttachmentStore | undefined }).get('attachments')
}

class QoderBotsSubagentProvider implements SubagentProvider {
  readonly capabilities: SubagentCapabilities = NO_START_CAPABILITIES
  readonly inheritsParentContext = false

  constructor(
    readonly name: string,
    private readonly ctx: Context,
    private readonly config: ResolvedConfig,
    private readonly manager: BotManager,
    private readonly client: () => Promise<QoderCloudClient | string>,
  ) {}

  async start(request: ResolvedSubagentStartRequest) {
    const cwd = assertUsableCwd('qoder-bots', 'child cwd', requestCwd(this.ctx, request))
    const client = await this.client()
    if (typeof client === 'string') throw new Error(`qoder-bots: ${client}`)
    const questions = this.ctx.get('userQuestions')
    const asker: Asker | undefined = questions === undefined
      ? undefined
      : (items, signal) => questions.ask({ agent: request.parent, signal, questions: items })
    const gitToken = this.config.repository === 'auto'
      ? await resolveSecret(this.ctx, this.config.gitTokenEnv)
      : undefined

    return startQoderBotRun({
      cwd,
      prompt: request.prompt,
      label: request.label,
      signal: request.signal,
    }, {
      client,
      resolveTarget: (signal, explicitBot) => this.manager.resolve(client, asker, signal, explicitBot),
      attachments: attachmentsOf(this.ctx),
      repository: this.config.repository,
      gitToken,
      gitTokenEnv: this.config.gitTokenEnv,
      gitUsername: this.config.gitUsername,
      branchPrefix: this.config.branchPrefix,
      toolConfirmation: this.config.toolConfirmation,
      environmentVariables: this.config.environmentVariables,
      archiveOnFinish: this.config.archiveOnFinish,
      timeoutMs: this.config.timeoutMs,
      onError: (error, stopReason) => {
        this.ctx.logger.warn(`qoder-bots "${this.name}": delegated run failed (${stopReason}): %o`, error)
      },
    })
  }
}

export function apply(ctx: Context, config: Config): void {
  const resolved = config as ResolvedConfig
  assertPositiveFinite('qoder-bots', 'timeoutMs', resolved.timeoutMs)
  if (resolved.timeoutMs > MAX_TIMER_DELAY_MS) {
    throw new Error(`qoder-bots: timeoutMs must be no greater than ${MAX_TIMER_DELAY_MS}`)
  }
  if (resolved.baseURL !== undefined) {
    try {
      new URL(resolved.baseURL)
    } catch {
      throw new Error(`qoder-bots: baseURL is not a valid URL: ${resolved.baseURL}`)
    }
  }

  const loaderEntryId = (ctx.fiber as { entry?: { options?: { id?: string } } }).entry?.options?.id
  const entryId = loaderEntryId ?? DEFAULT_ENTRY_ID

  let runtimeClearedEnv = false
  let runtimeClearedBot = false

  const configured = (): BotSelection => ({
    environmentId: runtimeClearedEnv ? undefined : live(resolved.environmentId),
    botId: runtimeClearedBot ? undefined : live(resolved.botId),
  })

  const persist = async (selection: BotSelection): Promise<boolean> => {
    if ('environmentId' in selection) runtimeClearedEnv = selection.environmentId === undefined
    if ('botId' in selection) runtimeClearedBot = selection.botId === undefined
    const settings = ctx.get('settings')
    if (settings === undefined) return false
    const ops = Object.entries(selection).map(([key, value]) => value === undefined
      ? { op: 'unset' as const, path: [key] }
      : { op: 'set' as const, path: [key], value })
    if (ops.length === 0) return true
    try {
      if (!settings.describe().some(form => form.ns === entryId)) return false
      await settings.mutate(entryId, ops)
      return true
    } catch (error: unknown) {
      ctx.logger.warn('qoder-bots: could not save selection to profile: %o', error)
      return false
    }
  }

  const isLoopbackHost = (hostname: string): boolean =>
    hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '::1' || hostname === '[::1]'

  const resolveAmbientBaseURL = (): string | undefined => {
    const ambientBase = launchEnvironmentOf(ctx).get(credentialRef('QODER_BASE_URL'))?.value?.trim()
    if (!ambientBase) return undefined
    try {
      const u = new URL(ambientBase)
      if (u.protocol === 'https:' || (u.protocol === 'http:' && isLoopbackHost(u.hostname))) {
        return ambientBase.replace(/\/+$/, '')
      }
    } catch {
      // Ignore malformed ambient QODER_BASE_URL
    }
    return undefined
  }

  let runtimeTokenOverride: string | undefined
  const ambientBaseURL = resolveAmbientBaseURL()
  const explicitBaseURL = resolved.baseURL?.replace(/\/+$/, '')
  let runtimeBaseURL = explicitBaseURL ?? ambientBaseURL ?? DEFAULT_BASE_URL

  const client = async (): Promise<QoderCloudClient | string> => {
    const token = runtimeTokenOverride ?? resolved.token ?? await resolveQoderToken(ctx, resolved.tokenEnv)
    if (token === undefined) {
      return `no Qoder PAT — create one at ${patConsoleUrl(runtimeBaseURL)} or set ${resolved.tokenEnv}`
    }
    return new QoderCloudClient({
      baseURL: runtimeBaseURL,
      token,
      headers: resolved.headers,
      streamReconcileIntervalMs: resolved.streamReconcileIntervalMs,
    })
  }

  const manager = new BotManager({
    configured,
    defaultBotName: resolved.defaultBotName,
    defaultTemplateId: resolved.defaultTemplate,
    defaultModel: resolved.model,
    autoMemory: resolved.autoMemory,
    entryId,
    persist,
  })

  const isAuthFailureMessage = (msg: string): boolean =>
    /\b(?:401|403)\b|unauthorized|invalid pt-token|token is not active|token_invalid|authentication_error|bad token/i.test(msg)

  const configureAuth = async (
    params: { token: string; baseURL?: string | undefined; autoDetectRegion?: boolean | undefined },
    signal?: AbortSignal,
  ): Promise<{ persisted: boolean; baseURL: string }> => {
    const cleanToken = extractPatToken(params.token)
    if (cleanToken.length === 0) {
      throw new Error('请输入 Personal Access Token')
    }
    const requestedURL = (params.baseURL?.trim() || runtimeBaseURL).replace(/\/+$/, '')
    let parsed: URL
    try {
      parsed = new URL(requestedURL)
    } catch {
      throw new Error(`网关地址格式不正确：${requestedURL}`)
    }
    if (parsed.protocol !== 'https:' && !(parsed.protocol === 'http:' && isLoopbackHost(parsed.hostname))) {
      throw new Error('远程网关必须使用 https://（仅本地调试地址支持 http://）')
    }

    const INTL_URL = 'https://api.qoder.com/api/v1/cloud'
    const CN_URL = 'https://api.qoder.com.cn/api/v1/cloud'
    const candidates = [requestedURL]
    if (params.autoDetectRegion !== false) {
      if (requestedURL === INTL_URL) candidates.push(CN_URL)
      else if (requestedURL === CN_URL) candidates.push(INTL_URL)
    }

    let verifiedURL: string | undefined
    let verifiedProbe: QoderCloudClient | undefined
    let verifiedEnvIds = new Set<string>()
    const errorsByCandidate = new Map<string, unknown>()
    for (const url of candidates) {
      const candidateSignal = signal
        ? AbortSignal.any([signal, AbortSignal.timeout(10_000)])
        : AbortSignal.timeout(10_000)
      try {
        const probe = new QoderCloudClient({
          baseURL: url,
          token: cleanToken,
          headers: resolved.headers,
          maxRetries: 0,
        })
        const envsRes = await probe.listEnvironments(candidateSignal)
        verifiedURL = url
        verifiedProbe = probe
        verifiedEnvIds = new Set(envsRes.data.filter(e => !e.archived_at).map(e => e.id))
        break
      } catch (err: unknown) {
        errorsByCandidate.set(url, err)
        if (signal?.aborted) throw err
      }
    }

    if (verifiedURL === undefined || verifiedProbe === undefined) {
      const primaryErr = errorsByCandidate.get(requestedURL)
      const primaryMsg = primaryErr instanceof Error ? primaryErr.message : String(primaryErr ?? '')
      if (isAuthFailureMessage(primaryMsg)) {
        throw new Error('凭证校验失败：Token 无效或已失效，请确认 PAT 是否正确以及所属站点是否匹配')
      }
      throw new Error(`连接 Qoder Cloud 失败：${primaryMsg}`)
    }

    runtimeTokenOverride = cleanToken
    runtimeBaseURL = verifiedURL

    // Revalidate or clear stale environment/bot selection when switching accounts or regions
    const currentSel = manager.currentSelection()
    const staleReset: BotSelection = {}
    if (currentSel.environmentId && !verifiedEnvIds.has(currentSel.environmentId)) {
      staleReset.environmentId = undefined
    }
    if (currentSel.botId) {
      const checkSignal = signal
        ? AbortSignal.any([signal, AbortSignal.timeout(8_000)])
        : AbortSignal.timeout(8_000)
      const agentsRes = await verifiedProbe.listAgents(checkSignal).catch(() => null)
      if (agentsRes && !agentsRes.data.some(a => !a.archived_at && a.id === currentSel.botId)) {
        staleReset.botId = undefined
      }
    }
    if ('environmentId' in staleReset || 'botId' in staleReset) {
      manager.remember(staleReset)
      await persist(staleReset)
    }

    let credSaved = false
    const credentials = ctx.get('credentials') as {
      set?: (ref: ReturnType<typeof credentialRef>, value: string) => Promise<void>
    } | undefined
    if (typeof credentials?.set === 'function') {
      try {
        await credentials.set(credentialRef(resolved.tokenEnv), cleanToken)
        credSaved = true
      } catch (error: unknown) {
        ctx.logger.warn('qoder-bots: could not persist PAT to credentials store: %o', error)
      }
    }

    const settings = ctx.get('settings')
    const hasSettingsNs = settings !== undefined && settings.describe().some(form => form.ns === entryId)
    let inlineTokenHandled = resolved.token === undefined
    if (settings !== undefined && hasSettingsNs) {
      const ops: Array<{ op: 'set'; path: string[]; value: unknown } | { op: 'unset'; path: string[] }> = []
      const effectiveStartupBase = explicitBaseURL ?? ambientBaseURL ?? DEFAULT_BASE_URL
      if (verifiedURL !== effectiveStartupBase) {
        ops.push({ op: 'set', path: ['baseURL'], value: verifiedURL })
      }
      if (resolved.token !== undefined) {
        ops.push(credSaved
          ? { op: 'unset', path: ['token'] }
          : { op: 'set', path: ['token'], value: cleanToken })
      }
      if (ops.length > 0) {
        try {
          await settings.mutate(entryId, ops)
          inlineTokenHandled = true
        } catch (error: unknown) {
          ctx.logger.warn('qoder-bots: could not persist auth settings to profile: %o', error)
        }
      }
    }

    const persisted = (credSaved && inlineTokenHandled) || (!credSaved && resolved.token !== undefined && inlineTokenHandled)
    return { persisted, baseURL: verifiedURL }
  }

  const routines = new RoutineManager({
    manager,
    repositoryMode: resolved.repository,
    gitToken: () => resolveSecret(ctx, resolved.gitTokenEnv),
    gitTokenEnv: resolved.gitTokenEnv,
    gitUsername: resolved.gitUsername,
    environmentVariables: resolved.environmentVariables,
  })

  const dreams = new DreamManager(manager)
  const tracker = new LiveSessionTracker()
  const liveProxy = new LiveStreamProxy()
  ctx.effect(() => () => liveProxy.close(), 'qoder-bots:live-stream-proxy')
  const workspace = new BotWorkspaceRunner({
    client,
    manager,
    tracker,
    toolConfirmation: resolved.toolConfirmation,
    customToolHandler: async (call, sig) => {
      const c = await client()
      if (typeof c === 'string') return { text: c, isError: true }
      return (await routines.handleCustomToolCall(c, call, process.cwd(), sig))
        ?? (await handleDelegateToBotToolCall(c, call, {
          manager,
          tracker,
          toolConfirmation: resolved.toolConfirmation,
        }, sig))
    },
  })
  const api = createBotApiHandlers({
    baseURL: () => runtimeBaseURL,
    client,
    configureAuth,
    manager,
    routines,
    dreams,
    tracker,
    workspace,
    liveProxy,
    persist,
    cwd: () => process.cwd(),
  })

  // 1. Register `qoder-bots` subagent provider (supports `@<bot>` prefix in delegated prompts)
  const provider = new QoderBotsSubagentProvider(resolved.providerName, ctx, resolved, manager, client)
  ctx.subagents.registerProvider(provider)

  // 2. Register Host HTTP API & File Streaming routes (`/api/qoder-bots/*`) on `ctx.connection.fetch`
  ctx.inject(['connection'], (scope) => {
    const conn = (scope as unknown as {
      connection: {
        fetch: {
          register(route: {
            path: string
            methods: readonly ('GET' | 'HEAD' | 'POST')[]
            requestBody: 'buffered' | 'streaming'
            fetch: (req: Request) => Promise<Response>
          }): () => Promise<void>
        }
      }
    }).connection

    conn.fetch.register({
      path: api.paths.dashboard,
      methods: ['GET'],
      requestBody: 'buffered',
      fetch: api.handleDashboard,
    })
    conn.fetch.register({
      path: api.paths.computer,
      methods: ['GET'],
      requestBody: 'buffered',
      fetch: api.handleComputerStatus,
    })
    conn.fetch.register({
      path: api.paths.action,
      methods: ['POST'],
      requestBody: 'buffered',
      fetch: api.handleAction,
    })
    conn.fetch.register({
      path: api.paths.file,
      methods: ['GET', 'HEAD'],
      requestBody: 'buffered',
      fetch: api.handleFileFetch,
    })
  })

  // 3. Register named `ask_qoder_bot` tool onto `ctx.tools` when mounted
  ctx.inject(['tools'], (scope) => {
    const tool = createAskQoderBotTool({
      runDelegation: async ({ bot, task, callerAgent, signal }) => {
        const cwd = assertUsableCwd('qoder-bots', 'tool cwd', agentCwd(scope, callerAgent))
        const c = await client()
        if (typeof c === 'string') throw new Error(`qoder-bots: ${c}`)
        const questions = scope.get('userQuestions')
        const asker: Asker | undefined = questions === undefined || callerAgent === undefined
          ? undefined
          : (items, sig) => questions.ask({ agent: callerAgent as never, signal: sig, questions: items })
        const gitToken = resolved.repository === 'auto'
          ? await resolveSecret(scope, resolved.gitTokenEnv)
          : undefined
        const handle = await startQoderBotRun({
          cwd,
          prompt: [{ type: 'text', text: task }],
          bot,
          signal,
        }, {
          client: c,
          resolveTarget: (sig, explicitBot) => manager.resolve(c, asker, sig, explicitBot),
          attachments: attachmentsOf(scope),
          repository: resolved.repository,
          gitToken,
          gitTokenEnv: resolved.gitTokenEnv,
          gitUsername: resolved.gitUsername,
          branchPrefix: resolved.branchPrefix,
          toolConfirmation: resolved.toolConfirmation,
          environmentVariables: resolved.environmentVariables,
          archiveOnFinish: resolved.archiveOnFinish,
          timeoutMs: resolved.timeoutMs,
        })
        try {
          const res = await handle.result
          const text = res.output
            .filter((b): b is Extract<typeof b, { type: 'text' }> => b.type === 'text')
            .map(b => b.text)
            .join('\n')
          if (res.stopReason === 'error') {
            throw new Error(res.diagnostic ?? (text || 'Qoder Bot run failed'))
          }
          return { text: text || '(no output)', stopReason: res.stopReason }
        } finally {
          await handle.dispose()
        }
      },
    })
    scope.tools.register(tool)
  })

  // 4. Inject Bot Persona + Cloud Memory Store into LOCAL DSH sessions bound via `openLocalBot`!
  ctx.inject(['systemPrompt'], (scope) => {
    ;(scope as unknown as {
      on(
        event: 'system-prompt/assemble',
        listener: (assembly: any, context: any, next: () => Promise<any>) => Promise<any>,
      ): void
    }).on('system-prompt/assemble', async (_assembly, context, next) => {
      const assembly = await next()
      const sid = context?.agent?.session?.id as string | undefined
      const localBind = tracker.getLocalBotBinding(sid)
      if (localBind === undefined) return assembly

      const c = await client()
      if (typeof c === 'string') return assembly
      try {
        const sig = context?.signal ?? AbortSignal.timeout(5_000)
        const agentView = await c.getAgent(localBind.botId, sig)
        const memStoreId = agentView.metadata?.dsh_memory_store_id
        let memText = ''
        if (memStoreId) {
          const entries = (await c.listMemories(memStoreId, sig).catch(() => ({ data: [] }))).data.slice(0, 6)
          const loaded = await Promise.all(
            entries.map(e => c.getMemory(memStoreId, e.id, sig).catch(() => e)),
          )
          if (loaded.length > 0) {
            memText = [
              `### Persistent Bot Memory (${memStoreId})`,
              ...loaded.map(m => `#### ${m.path}\n${m.content ?? ''}`),
            ].join('\n\n')
          }
        }
        const localBotBlock = [
          `## Active Bot Identity (Local Execution Mode): ${localBind.botAvatar} ${agentView.name} (${agentView.id})`,
          'You are currently operating in **Local Execution Mode** directly on the user\'s local machine and workspace using DeepSeek Harness local tools (`bash`, `read`, `write`, `edit`, etc.).',
          'At the same time, you retain your Bot persona, persistent Qoder Cloud Memory Store context below, and can delegate heavy cloud/browser subtasks to Qoder Cloud Agents anytime via `ask_qoder_bot` or `subagent_qoder_bots`.',
          agentView.system ? `### Bot Persona & Instructions\n${agentView.system}` : '',
          memText,
        ].filter(Boolean).join('\n\n')

        assembly.contexts.push({
          name: 'qoder-bots:local-bot-context',
          text: localBotBlock,
          interpolate: false,
        })
      } catch {
        // Non-fatal if offline: proceed with standard local prompt
      }
      return assembly
    })
  })

  // 4. Register `/qoder-bot` interactive slash command
  ctx.inject(['commands'], (scope) => {
    scope.commands.register(qoderBotCommand({
      baseURL: () => runtimeBaseURL,
      client,
      manager,
      routines,
      dreams,
      persist,
      defaultBotName: resolved.defaultBotName,
      cwd: () => process.cwd(),
    }))
  })
}
