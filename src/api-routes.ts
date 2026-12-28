/**
 * Host HTTP API & File-Streaming bridge (`/api/qoder-bots/*`) powering:
 *   1. Left-Sidebar Full-Screen **Qoder Bots Studio & Proactive Inbox**
 *   2. Conversation Right-Sidebar **Live Cloud Computer Monitor**
 *   3. Native inline image/chart rendering & 1-click Deliverable downloads
 *
 * Mounted on `ctx.connection.fetch` (authenticated JSON endpoints) and
 * `ctx.webServer` (cookie-verified `GET /api/qoder-bots/file` binary streaming
 * for `<img>` / `<a>` tags). Completely decouples all UI interactions from
 * `/qoder-bot` slash commands so conversations stay 100% clean.
 *
 * @module dsh-qoder-bots/api-routes
 */

import type { IncomingMessage, ServerResponse } from 'node:http'
import { API_BASE_PATH } from './bot-constants.ts'
import { handleDelegateToBotToolCall } from './bot-handoff.ts'
import { toBotProfile, type BotManager, type BotSelection } from './bot-manager.ts'
import { assertSessionOwner, BotWorkspaceRunner } from './bot-workspace.ts'
import { QoderCloudError, type QoderCloudClient, type SessionView } from './client.ts'
import { compareDream, type DreamManager } from './dreams.ts'
import { LiveStreamProxy } from './live-stream-proxy.ts'
import { defaultQoderTakeoverUrl, directTakeoverUrl, type LiveSessionTracker } from './live-tracker.ts'
import type { RoutineManager } from './routines.ts'
import { BUILTIN_BOT_TEMPLATES } from './templates.ts'

export interface BotApiDeps {
  readonly baseURL: string | (() => string)
  readonly client: () => Promise<QoderCloudClient | string>
  readonly configureAuth?: ((
    params: { token: string; baseURL?: string | undefined; autoDetectRegion?: boolean | undefined },
    signal?: AbortSignal,
  ) => Promise<{ persisted: boolean; baseURL: string }>) | undefined
  readonly manager: BotManager
  readonly routines: RoutineManager
  readonly dreams: DreamManager
  readonly tracker: LiveSessionTracker
  readonly workspace?: BotWorkspaceRunner | undefined
  readonly liveProxy?: LiveStreamProxy | undefined
  readonly persist: (selection: BotSelection) => Promise<boolean>
  readonly cwd: () => string
}

function jsonResponse(status: number, data: unknown): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
    },
  })
}

function inferMimeType(filename: string): string {
  const lower = filename.toLowerCase()
  if (lower.endsWith('.png')) return 'image/png'
  if (lower.endsWith('.jpg') || lower.endsWith('.jpeg')) return 'image/jpeg'
  if (lower.endsWith('.webp')) return 'image/webp'
  if (lower.endsWith('.gif')) return 'image/gif'
  if (lower.endsWith('.svg')) return 'image/svg+xml'
  if (lower.endsWith('.pdf')) return 'application/pdf'
  if (lower.endsWith('.md') || lower.endsWith('.markdown')) return 'text/markdown; charset=utf-8'
  if (lower.endsWith('.json')) return 'application/json; charset=utf-8'
  if (lower.endsWith('.csv')) return 'text/csv; charset=utf-8'
  if (lower.endsWith('.html') || lower.endsWith('.htm')) return 'text/plain; charset=utf-8'
  if (/\.(txt|log|ts|tsx|js|jsx|py|go|rs|java|yml|yaml|toml|sh)$/i.test(lower)) {
    return 'text/plain; charset=utf-8'
  }
  return 'application/octet-stream'
}

export function createBotApiHandlers(deps: BotApiDeps) {
  const signalOf = (req?: Request): AbortSignal => req?.signal ?? AbortSignal.timeout(60_000)
  const resolveBaseURL = (): string => typeof deps.baseURL === 'function' ? deps.baseURL() : deps.baseURL
  const liveProxy = deps.liveProxy ?? new LiveStreamProxy()
  // Cache gateway-level 404 ("404 page not found" when /v1 browser/status route is not mounted)
  // per baseURL for 5 minutes so unmodified gateways never receive repeated 404 probes.
  const routeUnsupportedUntil = new Map<string, number>()
  const workspace = deps.workspace ?? new BotWorkspaceRunner({
    client: deps.client,
    manager: deps.manager,
    tracker: deps.tracker,
    toolConfirmation: 'allow',
    customToolHandler: async (call, sig) => {
      const c = await deps.client()
      if (typeof c === 'string') return { text: c, isError: true }
      return (await deps.routines.handleCustomToolCall(c, call, deps.cwd(), sig))
        ?? (await handleDelegateToBotToolCall(c, call, {
          manager: deps.manager,
          tracker: deps.tracker,
          toolConfirmation: 'allow',
        }, sig))
    },
  })

  const handleDashboard = async (req: Request): Promise<Response> => {
    const signal = signalOf(req)
    const c = await deps.client()
    const selection = deps.manager.currentSelection()
    if (typeof c === 'string') {
      return jsonResponse(200, {
        ok: true,
        configured: false,
        tokenError: c,
        baseURL: resolveBaseURL(),
        activeSelection: selection,
        templates: BUILTIN_BOT_TEMPLATES,
        models: [],
        environments: [],
        bots: [],
        routines: [],
        inboxRuns: [],
        pendingApprovals: deps.tracker.listPendingApprovals(),
        dreams: [],
        skills: [],
        vaults: [],
        liveComputers: deps.tracker.listComputers(),
      })
    }

    try {
      const warnings: string[] = []
      const failed = <T>(name: string, fallback: T) => () => { warnings.push(name); return fallback }
      const [envsRes, bots, routines, inboxRes, dreamsRes, skillsRes, vaultsRes, modelsRes] = await Promise.all([
        c.listEnvironments(signal).catch(failed('云电脑',{data:[]})),
        deps.manager.listBots(c, signal),
        deps.routines.listRoutines(c, undefined, signal).catch(failed('定时任务',[])),
        deps.routines.listRunsInbox(c, { limit: 20 }, signal).catch(failed('收件箱',{ runs: [], deploymentsById: new Map() })),
        c.listDreams(15, signal).catch(failed('整理记录',{data:[]})),
        c.listSkills(signal).catch(failed('技能',{data:[]})),
        c.listVaults(signal).catch(failed('凭证库',{data:[]})),
        deps.manager.fetchAvailableModels(c, signal),
      ])

      const managedBots = bots.filter(b => b.isManagedBot)
      const managedBotIds = new Set(managedBots.map(b => b.id))
      const managedRoutines = routines.filter(
        d => d.metadata?.dsh_bot_routine === 'true' || managedBotIds.has(d.agent.id),
      )
      const managedRoutineIds = new Set(managedRoutines.map(d => d.id))
      const enrichedRuns = inboxRes.runs
        .filter(r => managedRoutineIds.has(r.deployment_id) || managedBotIds.has(r.agent.id))
        .map((r) => {
          const dep = inboxRes.deploymentsById.get(r.deployment_id)
          const bot = bots.find(b => b.id === r.agent.id)
          return {
            ...r,
            routineName: dep?.name ?? r.deployment_id,
            botName: bot?.name ?? r.agent.id,
            botAvatar: bot?.avatar ?? '🤖',
          }
        })

      return jsonResponse(200, {
        ok: true,
        configured: true,
        baseURL: resolveBaseURL(),
        activeSelection: deps.manager.currentSelection(),
        templates: BUILTIN_BOT_TEMPLATES,
        models: modelsRes.filter(m => m.is_enabled !== false),
        environments: envsRes.data.filter(e => !e.archived_at),
        bots: managedBots, warnings,
        allAgentsCount: bots.length,
        routines: managedRoutines,
        inboxRuns: enrichedRuns,
        pendingApprovals: deps.tracker.listPendingApprovals(),
        dreams: dreamsRes.data.filter(d => !d.archived_at),
        skills: skillsRes.data,
        vaults: vaultsRes.data.filter(v => !v.archived_at),
        liveComputers: deps.tracker.listComputers(),
      })
    } catch (error: unknown) {
      return jsonResponse(500, {
        ok: false,
        error: error instanceof Error ? error.message : String(error),
      })
    }
  }

  const handleComputerStatus = async (req: Request): Promise<Response> => {
    const signal = signalOf(req)
    const url = new URL(req.url, 'http://localhost')
    const dshSessionId = url.searchParams.get('dshSessionId') ?? undefined
    const explicitRemoteId = url.searchParams.get('remoteSessionId') ?? undefined
    const explicitBotId = url.searchParams.get('botId') ?? undefined
    const includeMessages = url.searchParams.get('includeMessages') !== '0'

    const c = await deps.client()
    if (typeof c === 'string') {
      return jsonResponse(200, { ok: true, configured: false, tokenError: c })
    }

    try {
      const localBinding = deps.tracker.getLocalBotBinding(dshSessionId)
      let comp = explicitRemoteId
        ? deps.tracker.getComputer(explicitRemoteId)
        : (localBinding ? undefined : deps.tracker.getComputerByDshSession(dshSessionId))

      const activeBotId = explicitBotId ?? localBinding?.botId ?? comp?.botId ?? deps.manager.currentSelection().botId
      const bot = activeBotId ? toBotProfile(await c.getAgent(activeBotId, signal))
        : (await deps.manager.listBots(c, signal)).find(b => b.isManagedBot)
      if (explicitBotId && bot?.id !== explicitBotId) throw new Error('Bot 不存在')

      const executionMode: 'local' | 'cloud' = localBinding !== undefined ? 'local' : 'cloud'
      const remoteSessionId = executionMode === 'local'
        ? undefined
        : (explicitRemoteId ?? comp?.remoteSessionId ?? bot?.primarySessionId)
      let remoteSession: SessionView | null = null
      let environmentDetail: unknown = null
      const warnings: string[] = []
      const getEnvironment = (id: string) => c.getEnvironment(id, signal).catch(() => { warnings.push('环境状态'); return null })
      let threads: unknown[] = []
      let messages: unknown[] = []

      if (remoteSessionId) {
        const sess = await c.getSession(remoteSessionId, signal)
        if (bot) assertSessionOwner(sess, bot)
        const [th, msgs] = await Promise.all([
          c.listSessionThreads(remoteSessionId, signal).catch(() => {warnings.push('子线程');return {data:[]}}),
          includeMessages ? workspace.getMessages(c, remoteSessionId, signal) : Promise.resolve([]),
        ])
        remoteSession = sess
        threads = await workspace.enrichThreads(c, remoteSessionId, th.data, signal, !includeMessages)
        messages = msgs
        const envIdToFetch = sess?.environment_id ?? bot?.dedicatedEnvId ?? deps.manager.currentSelection().environmentId
        if (envIdToFetch) {
          environmentDetail = await getEnvironment(envIdToFetch)
        }
        if (sess !== null) {
          comp = deps.tracker.ensureComputer({
            remoteSessionId,
            dshSessionId,
            botId: bot?.id,
            botName: bot?.name,
            botAvatar: bot?.avatar,
            sessionMetadata: sess.metadata,
          })
          comp.taskTitle = sess.title ?? undefined
          const activeLocally = workspace.isRunning(remoteSessionId)
          if ((sess.status === 'running' || activeLocally) && comp.status === 'idle') {
            comp.status = 'running'
          } else if (sess.status === 'idle' && !activeLocally && comp.status === 'running') {
            comp.status = 'idle'
          }
        }
      } else {
        const envIdToFetch = bot?.dedicatedEnvId ?? deps.manager.currentSelection().environmentId
        if (envIdToFetch) {
          environmentDetail = await getEnvironment(envIdToFetch)
        }
      }

      let memories: unknown[] = []
      if (bot?.memoryStoreId && url.searchParams.get('includeMemories') !== '0') {
        const memRes = await c.listMemories(bot.memoryStoreId, signal).catch(() => ({ data: [] }))
        memories = memRes.data
      }

      const approvals = deps.tracker.listPendingApprovals().filter(
        p => (remoteSessionId && p.remoteSessionId === remoteSessionId) || (dshSessionId && p.dshSessionId === dshSessionId),
      )

      const inlineTakeover = directTakeoverUrl(remoteSession?.metadata)
      return jsonResponse(200, {
        ok: true,
        configured: true,
        liveStreamSupported: true,
        executionMode, warnings,
        localWorkingDirectory: deps.cwd(),
        bot: bot ?? null,
        remoteSessionId: remoteSessionId ?? null,
        remoteSession,
        environment: environmentDetail,
        startedAt:workspace.startedAt(remoteSessionId),
        slotId: remoteSession?.slot_id ?? null,
        directTakeoverUrl: inlineTakeover ?? null,
        takeoverUrl: remoteSessionId ? (inlineTakeover ?? comp?.takeoverUrl ?? defaultQoderTakeoverUrl(remoteSessionId)) : null,
        computer: comp ?? null,
        threads,
        messages,
        memories,
        pendingApprovals: approvals,
      })
    } catch (error: unknown) {
      return jsonResponse(500, {
        ok: false,
        error: error instanceof Error ? error.message : String(error),
      })
    }
  }

  const handleAction = async (req: Request): Promise<Response> => {
    const signal = signalOf(req)
    let body: Record<string, any> = {}
    try {
      body = (await req.json()) as Record<string, any>
    } catch {
      return jsonResponse(400, { ok: false, error: 'Invalid JSON request body' })
    }

    const action = String(body.action ?? '')
    if (action === 'configureAuth') {
      if (!deps.configureAuth) {
        return jsonResponse(400, { ok: false, error: '当前运行环境不支持在线写入凭证，请在配置文件中设置 QODER_PAT' })
      }
      try {
        const result = await deps.configureAuth({
          token: String(body.token ?? ''),
          ...body.baseURL ? { baseURL: String(body.baseURL) } : {},
          autoDetectRegion: body.autoDetectRegion !== false,
        }, signal)
        return jsonResponse(200, { ok: true, ...result })
      } catch (error: unknown) {
        return jsonResponse(400, {
          ok: false,
          error: error instanceof Error ? error.message : String(error),
        })
      }
    }

    const c = await deps.client()
    if (typeof c === 'string') {
      return jsonResponse(400, { ok: false, error: c })
    }

    try {
      switch (action) {
        case 'selectEnv': {
          const environmentId = String(body.environmentId ?? '').trim()
          if (!environmentId) throw new Error('Missing environmentId')
          deps.manager.remember({ environmentId })
          await deps.persist({ environmentId })
          return jsonResponse(200, { ok: true, environmentId })
        }

        case 'provisionCloudComputer': {
          const name = String(body.name ?? '').trim() || 'dsh-bots-cloud-computer'
          const idleTimeoutSeconds = typeof body.idleTimeoutSeconds === 'number'
            ? Math.max(600, Math.min(86400, Math.round(body.idleTimeoutSeconds)))
            : 3600
          const env = await c.createCloudComputerEnvironment({
            name,
            description: body.description ? String(body.description) : undefined,
            idleTimeoutSeconds,
          }, signal)
          deps.manager.remember({ environmentId: env.id })
          await deps.persist({ environmentId: env.id })
          return jsonResponse(200, { ok: true, environment: env })
        }

        case 'selectBot': {
          const botId = String(body.botId ?? '').trim()
          if (!botId) throw new Error('Missing botId')
          deps.manager.remember({ botId })
          await deps.persist({ botId })
          return jsonResponse(200, { ok: true, botId })
        }

        case 'createBot': {
          const bot = await deps.manager.createBot(c, {
            templateId: body.templateId ? String(body.templateId) : undefined,
            name: body.name ? String(body.name) : undefined,
            description: body.description ? String(body.description) : undefined,
            model: body.model ? String(body.model) : undefined,
            defaultRuntime: body.defaultRuntime === 'local' ? 'local' : 'cloud',
            approvalMode: body.approvalMode === 'gated' ? 'gated' : 'auto',
            browserEnabled: body.browserEnabled !== false,
            vaultIds: Array.isArray(body.vaultIds) ? body.vaultIds.map(String) : undefined,
            skillIds: Array.isArray(body.skillIds) ? body.skillIds.map(String) : undefined,
          }, signal)
          deps.manager.remember({ botId: bot.id })
          await deps.persist({ botId: bot.id })
          return jsonResponse(200, { ok: true, bot })
        }

        case 'createTeam': {
          let name = String(body.name ?? '').trim()
          if (!name) {
            const existing = await deps.manager.listBots(c, signal).catch(() => [])
            const taken = new Set(existing.map(b => b.name.toLowerCase()))
            const base = 'dsh-super-squad'
            if (!taken.has(base)) {
              name = base
            } else {
              let idx = 2
              while (taken.has(`${base}-${idx}`)) idx += 1
              name = `${base}-${idx}`
            }
          }
          const members = Array.isArray(body.members)
            ? body.members.map(String)
            : String(body.members ?? '').split(',').map(s => s.trim()).filter(Boolean)
          const out = await deps.manager.createTeamBot(c, {
            name,
            members,
            description: body.description ? String(body.description) : undefined,
            model: body.model ? String(body.model) : undefined,
          }, signal)
          deps.manager.remember({ botId: out.team.id })
          await deps.persist({ botId: out.team.id })
          return jsonResponse(200, { ok: true, ...out })
        }

        case 'updateBot': {
          const botId = String(body.botId ?? '').trim()
          const updated = await deps.manager.updateBotConfig(c, botId, {
            expectedVersion: typeof body.expectedVersion === 'number' ? body.expectedVersion : undefined,
            name: body.name !== undefined ? String(body.name) : undefined,
            description: body.description !== undefined ? String(body.description) : undefined,
            model: body.model !== undefined ? String(body.model) : undefined,
            defaultRuntime: body.defaultRuntime === 'local' ? 'local' : body.defaultRuntime === 'cloud' ? 'cloud' : undefined,
            approvalMode: body.approvalMode === 'gated' ? 'gated' : body.approvalMode === 'auto' ? 'auto' : undefined,
            browserEnabled: typeof body.browserEnabled === 'boolean' ? body.browserEnabled : undefined,
            dedicatedEnvId: body.dedicatedEnvId !== undefined ? String(body.dedicatedEnvId) : undefined,
            vaultIds: Array.isArray(body.vaultIds) ? body.vaultIds.map(String) : undefined,
            skillIds: Array.isArray(body.skillIds) ? body.skillIds.map(String) : undefined,
          }, signal)
          return jsonResponse(200, { ok: true, bot: updated })
        }

        case 'pauseBot':
        case 'resumeBot': {
          const botId = String(body.botId ?? '').trim()
          if (!botId) throw new Error('请选择 Bot')
          const out = await deps.manager.setBotPaused(
            c,
            botId,
            action === 'pauseBot',
            { interruptSession: sid => workspace.interrupt(sid, signal).catch(() => {}) },
            signal,
          )
          return jsonResponse(200, { ok: true, ...out })
        }

        case 'archiveBot': {
          const botId = String(body.botId ?? '').trim()
          if (!botId) throw new Error('请选择 Bot')
          const { data } = await c.listSessions({ agentId: botId, limit: Number.MAX_SAFE_INTEGER }, signal)
          if (data.some(s => !s.archived_at && (
            ['running', 'rescheduling', 'needs_approval'].includes(s.status) ||
            workspace.isRunning(s.id) || deps.tracker.getComputer(s.id)?.status === 'needs_approval'
          ))) {
            throw new Error('该 Bot 仍有运行中或待审批的任务，暂时无法归档')
          }
          await c.archiveAgent(botId, signal)
          return jsonResponse(200, { ok: true, archivedId: botId })
        }

        case 'openLocalBot': {
          const botId = String(body.botId ?? '').trim()
          const dshSessionId = String(body.dshSessionId ?? '').trim()
          if (!botId || !dshSessionId) {
            throw new Error('Both botId and dshSessionId are required for openLocalBot')
          }
          const agent = await c.getAgent(botId, signal)
          const bots = await deps.manager.listBots(c, signal)
          const bot = bots.find(b => b.id === agent.id)
          const binding = deps.tracker.bindLocalBotSession({
            dshSessionId,
            botId: agent.id,
            botName: bot?.name ?? agent.name,
            botAvatar: bot?.avatar ?? '🤖',
          })
          deps.manager.remember({ botId: agent.id })
          await deps.persist({ botId: agent.id })
          return jsonResponse(200, {
            ok: true,
            executionMode: 'local',
            bot: bot ?? null,
            binding,
          })
        }

        case 'openBotComputer': {
          const botId = String(body.botId ?? '').trim()
          const dshSessionId = body.dshSessionId ? String(body.dshSessionId).trim() : undefined
          const forceReset = body.reset === true
          if (forceReset) {
            const primary = toBotProfile(await c.getAgent(botId, signal)).primarySessionId
            if (primary && (workspace.isRunning(primary) || deps.tracker.getComputer(primary)?.status === 'needs_approval')) {
              throw new Error('主任务仍在执行或等待审批，暂时无法重置')
            }
          }
          const ensured = forceReset
            ? await deps.manager.resetPrimaryComputerSession(c, botId, signal)
            : await deps.manager.ensurePrimaryComputerSession(c, botId, signal)
          deps.manager.remember({ botId: ensured.bot.id })
          await deps.persist({ botId: ensured.bot.id })
          if (dshSessionId) {
            deps.tracker.bindDshSession({
              dshSessionId,
              remoteSessionId: ensured.session.id,
              botId: ensured.bot.id,
              botName: `${ensured.bot.avatar} ${ensured.bot.name}`,
            })
          }
          deps.tracker.ensureComputer({
            remoteSessionId: ensured.session.id,
            dshSessionId,
            botId: ensured.bot.id,
            botName: ensured.bot.name,
            botAvatar: ensured.bot.avatar,
            sessionMetadata: ensured.session.metadata,
          })
          return jsonResponse(200, {
            ok: true,
            bot: ensured.bot,
            remoteSessionId: ensured.session.id,
            environmentId: ensured.environmentId,
            environment: ensured.environment ?? null,
            slotId: ensured.session.slot_id ?? null,
            created: ensured.created,
          })
        }

        case 'bindSession': {
          const dshSessionId = String(body.dshSessionId ?? '').trim()
          const remoteSessionId = String(body.remoteSessionId ?? '').trim()
          const botId = body.botId ? String(body.botId).trim() : undefined
          const botName = body.botName ? String(body.botName).trim() : undefined
          if (!dshSessionId || !remoteSessionId) {
            throw new Error('Both dshSessionId and remoteSessionId are required')
          }
          deps.tracker.bindDshSession({ dshSessionId, remoteSessionId, botId, botName })
          if (botId) {
            deps.manager.remember({ botId })
            await deps.persist({ botId })
          }
          return jsonResponse(200, { ok: true, dshSessionId, remoteSessionId })
        }

        case 'inspectMemories': {
          const botRef = body.botId ? String(body.botId) : undefined
          const out = await deps.manager.inspectBotMemories(c, botRef, signal)
          return jsonResponse(200, { ok: true, ...out })
        }

        case 'memoryVersions':
        case 'readMemoryVersion': {
          const store = String(body.memoryStoreId ?? '').trim()
          const memory = String(body.memoryId ?? '').trim()
          if (!store || !memory) throw new Error('请选择记忆库和文件')
          if (action === 'memoryVersions') {
            return jsonResponse(200, { ok: true, versions: await c.memoryVersions(store, memory, signal) })
          }
          const version = String(body.versionId ?? '').trim()
          if (!version) throw new Error('请选择历史版本')
          const content = await c.memoryVersionContent(store, memory, version, signal)
          return jsonResponse(200, { ok: true, content })
        }
        case 'readMemory': {
          const storeId = String(body.memoryStoreId ?? '').trim()
          const memoryId = String(body.memoryId ?? '').trim()
          const detail = await c.getMemory(storeId, memoryId, signal)
          return jsonResponse(200, { ok: true, entry: detail })
        }

        case 'writeMemory': {
          const botId = String(body.botId ?? '').trim()
          if (!botId) throw new Error('请选择要写入记忆的 Bot')
          const out = await deps.manager.writeBotMemoryEntry(c, {
            botIdOrName: botId,
            path: String(body.path ?? ''),
            content: String(body.content ?? ''),
            ...typeof body.expectedVersion === 'number' ? { expectedVersion: body.expectedVersion } : {},
            ...body.expectedStore ? { expectedStore: String(body.expectedStore) } : {},
            createOnly: body.createOnly === true,
            ...body.expectedHash ? {expectedHash:String(body.expectedHash)} : {},
          }, signal)
          return jsonResponse(200, { ok: true, ...out })
        }

        case 'deleteMemory': {
          const botId = String(body.botId ?? '').trim()
          if (!botId) throw new Error('请选择要删除记忆的 Bot')
          const out = await deps.manager.deleteBotMemoryEntry(c, {
            botIdOrName: botId,
            pathOrId: String(body.pathOrId ?? ''),
            ...body.expectedStore ? {expectedStore:String(body.expectedStore)} : {},
            ...body.expectedHash ? {expectedHash:String(body.expectedHash)} : {},
            ...typeof body.expectedVersion==='number' ? {expectedVersion:body.expectedVersion} : {},
          }, signal)
          return jsonResponse(200, { ok: true, ...out })
        }

        case 'startDream': {
          const outcome = await deps.dreams.startDream(c, {
            botIdOrName: body.botId ? String(body.botId) : undefined,
            instructions: body.instructions ? String(body.instructions) : undefined,
            waitMs: typeof body.waitMs === 'number' ? body.waitMs : 8_000,
            pollIntervalMs: 800,
            previewOnly: body.previewOnly === true,
          }, signal)
          return jsonResponse(200, { ok: true, outcome })
        }

        case 'previewDream': {
          const bot = toBotProfile(await c.getAgent(String(body.botId), signal))
          if (!bot.lastDreamId || !bot.memoryStoreId) throw new Error('没有可预览的整理记录')
          const dream = await c.getDream(bot.lastDreamId, signal)
          const {changes,revision} = await compareDream(c,bot.memoryStoreId,dream,signal)
          return jsonResponse(200, {ok:true, id:dream.id, changes,revision})
        }
        case 'applyDream': {
          const outcome = await deps.dreams.applyCompletedDream(
            c,
            body.botId ? String(body.botId) : undefined,
            body.dreamId ? String(body.dreamId) : undefined,
            signal,
            Array.isArray(body.paths) ? {paths:body.paths.map(String),revision:String(body.revision)} : undefined,
          )
          return jsonResponse(200, { ok: true, outcome })
        }

        case 'rollbackDream': {
          const out = await deps.dreams.rollbackMemoryStore(
            c,
            body.botId ? String(body.botId) : undefined,
            signal,
          )
          return jsonResponse(200, { ok: true, ...out })
        }

        case 'createRoutine': {
          const created = await deps.routines.createRoutine(c, {
            botIdOrName: body.botId ? String(body.botId) : undefined,
            name: String(body.name ?? ''),
            description: body.description ? String(body.description) : undefined,
            cronExpression: body.cronExpression ? String(body.cronExpression) : undefined,
            timezone: body.timezone ? String(body.timezone) : undefined,
            taskPrompt: String(body.taskPrompt ?? ''),
            cwd: deps.cwd(),
          }, signal)
          return jsonResponse(200, { ok: true, ...created })
        }

        case 'controlRoutine': {
          const id = String(body.deploymentId ?? '').trim()
          const op = String(body.op ?? '')
          if (op === 'pause') return jsonResponse(200, { ok: true, deployment: await c.pauseDeployment(id, signal) })
          if (op === 'unpause') return jsonResponse(200, { ok: true, deployment: await c.unpauseDeployment(id, signal) })
          if (op === 'archive') return jsonResponse(200, { ok: true, deployment: await c.archiveDeployment(id, signal) })
          if (op === 'run') return jsonResponse(200, { ok: true, run: await c.runDeploymentNow(id, signal) })
          throw new Error(`Unknown routine op "${op}"`)
        }

        case 'inspectRunReport': {
          const runId = String(body.runId ?? '').trim()
          const report = await deps.routines.inspectRunReport(c, runId, signal)
          return jsonResponse(200, { ok: true, report })
        }

        case 'listTasks': {
          const botId = String(body.botId || '')
          if (!botId) throw new Error('请先选择 Bot')
          const {data} = await c.listSessions({agentId:botId, limit:100},signal)
          const tasks = data.filter(s => !s.archived_at && (s.agent_id ?? (typeof s.agent === 'string' ? s.agent : s.agent?.id) ?? s.metadata?.bot_id) === botId)
            .map(({id,title,status,usage,created_at,updated_at})=>({id,title,status,usage,created_at,updated_at}))
          return jsonResponse(200, {ok:true,tasks})
        }
        case 'newTask': {
          const name = String(body.title || '').trim().slice(0,80)
          if (!name || !body.botId) throw new Error('请输入任务名称和 Bot')
          const {session} = await deps.manager.ensurePrimaryComputerSession(c,String(body.botId),signal,name)
          return jsonResponse(200,{ok:true,remoteSessionId:session.id})
        }
        case 'archiveTask': {
          const bot = toBotProfile(await c.getAgent(String(body.botId),signal))
          const session = await c.getSession(String(body.remoteSessionId),signal)
          assertSessionOwner(session,bot)
          if (session.id===bot.primarySessionId || session.status!=='idle' || workspace.isRunning(session.id) || deps.tracker.getComputer(session.id)?.status === 'needs_approval') throw new Error('只能归档空闲的非主任务')
          await c.archiveSession(session.id,signal)
          return jsonResponse(200,{ok:true})
        }
        case 'sendBotMessage': {
          const botId = String(body.botId ?? '').trim()
          const text = String(body.text ?? '').trim()
          const remoteSessionId = body.remoteSessionId ? String(body.remoteSessionId).trim() : undefined
          if (!botId) throw new Error('Missing botId')
          if (!text) throw new Error('Missing message text')
          const files = body.files ?? []
          if (!Array.isArray(files) || files.length > 10 || files.some(f => !f || typeof f.name !== 'string' || typeof f.type !== 'string' || typeof f.data !== 'string') ||
              files.reduce((sum,f)=>sum + Buffer.byteLength(f.data,'base64'),0) > 10*1024*1024) throw new Error('附件限 10 个，合计 10 MB')
          const timeoutMs = Math.min(86400000, Math.max(0, Number(body.timeoutMinutes) || 0) * 60000)
          const out = await workspace.sendMessage({ botId, text, remoteSessionId, files, timeoutMs }, signal)
          deps.manager.remember({ botId: out.bot.id })
          await deps.persist({ botId: out.bot.id })
          return jsonResponse(200, {
            ok: true,
            bot: out.bot,
            remoteSessionId: out.remoteSessionId,
            userEventId: out.userEventId ?? null,
          })
        }

        case 'interruptBotTurn': {
          const remoteSessionId = String(body.remoteSessionId ?? '').trim()
          if (!remoteSessionId) throw new Error('Missing remoteSessionId')
          if (body.botId) assertSessionOwner(await c.getSession(remoteSessionId, signal), toBotProfile(await c.getAgent(String(body.botId), signal)))
          await workspace.interrupt(remoteSessionId, signal)
          return jsonResponse(200, { ok: true, remoteSessionId })
        }

        case 'decideApproval': {
          const toolUseId = String(body.toolUseId ?? '').trim()
          const remoteSessionId = String(body.remoteSessionId ?? '').trim()
          const decision = body.decision
          if (decision !== 'allow' && decision !== 'deny') throw new Error('请选择批准或拒绝')
          const denyMessage = body.denyMessage ? String(body.denyMessage) : undefined
          if (!toolUseId || !remoteSessionId) {
            throw new Error('Missing toolUseId or remoteSessionId')
          }
          // A second click or stale tab must never submit a second confirmation.
          const pending = deps.tracker.listPendingApprovals().find(p => p.toolUseId === toolUseId)
          if (!pending || pending.remoteSessionId !== remoteSessionId) throw new Error('审批已失效，请刷新')
          deps.tracker.resolvePendingApproval(toolUseId, { decision, denyMessage })
          return jsonResponse(200, { ok: true, toolUseId, decision })
        }

        case 'browserLiveStatus': {
          const remoteSessionId = String(body.remoteSessionId ?? '').trim()
          const botId = body.botId ? String(body.botId).trim() : ''
          if (!remoteSessionId) throw new Error('Missing remoteSessionId')
          const sess = await c.getSession(remoteSessionId, signal)
          if (botId) {
            const bot = toBotProfile(await c.getAgent(botId, signal))
            assertSessionOwner(sess, bot)
          }
          const inlineTakeover = directTakeoverUrl(sess.metadata)
          if (inlineTakeover !== undefined) {
            return jsonResponse(200, {
              ok: true,
              status: 'ready',
              mode: 'takeover',
              takeoverUrl: inlineTakeover,
            })
          }
          if (sess.status === 'terminated' || sess.archived_at) {
            return jsonResponse(200, { ok: true, status: 'terminated' })
          }
          const currentBase = resolveBaseURL()
          const unsupportedExpiry = routeUnsupportedUntil.get(currentBase) ?? 0
          if (unsupportedExpiry > Date.now()) {
            return jsonResponse(200, {
              ok: true,
              status: 'unavailable',
              reason: 'gateway_route_not_mounted',
            })
          }
          try {
            const live = await c.getBrowserLiveStatus(remoteSessionId, signal)
            routeUnsupportedUntil.delete(currentBase)
            if (live.status !== 'ready') {
              return jsonResponse(200, { ok: true, status: live.status || 'not_started' })
            }
            const directWs = typeof live.url === 'string' ? live.url.trim() : ''
            if (directWs.startsWith('wss://') || directWs.startsWith('ws://')) {
              return jsonResponse(200, {
                ok: true,
                status: 'ready',
                mode: live.mode || 'vnc',
                wsUrl: directWs,
                directGateway: true,
              })
            }
            const streamMode = body.streamMode === 'liveview' ? 'liveview' : 'vnc'
            const localWs = await liveProxy.mintStreamUrl(c.upstreamLivestreamTarget(remoteSessionId, streamMode))
            return jsonResponse(200, {
              ok: true,
              status: 'ready',
              mode: live.mode || streamMode,
              wsUrl: localWs,
              directGateway: false,
            })
          } catch (err: unknown) {
            if (err instanceof QoderCloudError) {
              if (err.status === 409) {
                return jsonResponse(200, { ok: true, status: 'not_started' })
              }
              if (err.status === 400 || err.status === 404 || err.status === 503) {
                if (err.status === 404 && /page not found/i.test(err.message)) {
                  routeUnsupportedUntil.set(currentBase, Date.now() + 5 * 60_000)
                }
                return jsonResponse(200, {
                  ok: true,
                  status: 'unavailable',
                  reason: err.message,
                })
              }
            }
            throw err
          }
        }

        case 'keepaliveBrowserLive': {
          const remoteSessionId = String(body.remoteSessionId ?? '').trim()
          const botId = body.botId ? String(body.botId).trim() : ''
          if (!remoteSessionId) throw new Error('Missing remoteSessionId')
          if (botId) {
            const [sess, agent] = await Promise.all([
              c.getSession(remoteSessionId, signal),
              c.getAgent(botId, signal),
            ])
            assertSessionOwner(sess, toBotProfile(agent))
          }
          await c.keepaliveBrowserLive(remoteSessionId, signal).catch((err: unknown) => {
            if (err instanceof QoderCloudError && (err.status === 404 || err.status === 409 || err.status === 503)) {
              return
            }
            throw err
          })
          return jsonResponse(200, { ok: true })
        }

        default:
          return jsonResponse(400, { ok: false, error: `Unknown action "${action}"` })
      }
    } catch (error: unknown) {
      return jsonResponse(500, {
        ok: false,
        error: error instanceof Error ? error.message : String(error),
      })
    }
  }

  const handleFileDownload = async (url: URL, signal: AbortSignal): Promise<{
    status: number
    headers: Record<string, string>
    body: Uint8Array | string
  }> => {
    const fileId = url.searchParams.get('id')?.trim()
    if (!fileId) {
      return { status: 400, headers: { 'content-type': 'text/plain' }, body: 'Missing file id' }
    }
    const c = await deps.client()
    if (typeof c === 'string') {
      return { status: 401, headers: { 'content-type': 'text/plain' }, body: c }
    }
    try {
      const explicitName = url.searchParams.get('name')?.trim()
      const inline = url.searchParams.get('inline') === '1'
      const [meta, bytes] = await Promise.all([
        explicitName ? Promise.resolve({ filename: explicitName, mime_type: undefined }) : c.getFileMetadata(fileId, signal).catch(() => ({ filename: `${fileId}.bin`, mime_type: undefined })),
        c.downloadFile(fileId, signal),
      ])
      const filename = meta.filename || explicitName || `${fileId}.bin`
      const contentType = meta.mime_type || inferMimeType(filename)
      // HTTP header values must be byte strings. Keep the Unicode name in RFC 8187 form.
      const safeName = filename.replace(/[\x00-\x1f\x7f/\\]/g, '_')
      const fallback = safeName.replace(/[^\x20-\x7e]|["%]/g, '_')
      const encoded = encodeURIComponent(safeName).replace(/['()*]/g, char => '%' + char.charCodeAt(0).toString(16).toUpperCase())
      const viewable = /^(?:image\/(?:png|gif|jpeg|webp)|text\/(?:plain|csv|markdown)|application\/json)(?:;|$)/i.test(contentType)
      const disposition = (inline && viewable ? 'inline' : 'attachment') +
        '; filename="' + fallback + '"; filename*=UTF-8\'\'' + encoded
      return {
        status: 200,
        headers: {
          'content-type': contentType,
          'content-disposition': disposition,
          'x-content-type-options': 'nosniff',
          'cache-control': 'private, max-age=300',
        },
        body: bytes,
      }
    } catch (error: unknown) {
      return {
        status: 502,
        headers: { 'content-type': 'text/plain; charset=utf-8' },
        body: error instanceof Error ? error.message : String(error),
      }
    }
  }

  /** Node `http` handler for `webServer.register({ kind: 'exact', path: '/api/qoder-bots/file' })`. */
  const serveNodeFileRoute = async (
    req: IncomingMessage,
    res: ServerResponse,
    checkAuth: (req: IncomingMessage) => number | undefined,
  ): Promise<void> => {
    const rejection = checkAuth(req)
    if (rejection !== undefined) {
      res.writeHead(rejection, { 'content-type': 'text/plain' })
      res.end('Unauthorized')
      return
    }
    const url = new URL(req.url ?? '/', 'http://localhost')
    const controller = new AbortController()
    req.on('close', () => controller.abort())
    const out = await handleFileDownload(url, controller.signal)
    res.writeHead(out.status, out.headers)
    res.end(typeof out.body === 'string' ? out.body : Buffer.from(out.body))
  }

  return {
    paths: {
      dashboard: `${API_BASE_PATH}/dashboard`,
      computer: `${API_BASE_PATH}/computer`,
      action: `${API_BASE_PATH}/action`,
      file: `${API_BASE_PATH}/file`,
    },
    handleDashboard,
    handleComputerStatus,
    handleAction,
    handleFileFetch: async (req: Request): Promise<Response> => {
      const out = await handleFileDownload(new URL(req.url, 'http://localhost'), signalOf(req))
      const payload = typeof out.body === 'string' ? out.body : new Uint8Array(out.body)
      return new Response(payload, { status: out.status, headers: out.headers })
    },
    serveNodeFileRoute,
  }
}
