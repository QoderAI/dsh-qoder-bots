/**
 * Cross-Bot task handoff (`delegate_to_bot` client-side custom tool).
 *
 * Aligns with official Qoder Bot workflow ("转交给另一个 Bot"):
 *   - Allows a Managed Bot (or Multi-Bot Team Coordinator) to hand off a
 *     specialized subtask + materials to another Qoder Bot on the account (or
 *     auto-provision a built-in template Bot on the fly).
 *   - Runs inside an isolated task session owned by the receiving Bot with its
 *     own persistent `MemoryStore` mounted, without overwriting the receiving
 *     Bot's primary conversation session (`primarySessionId`).
 *   - Records the task session ID and target Bot identity in the tool result so
 *     the Bots Workbench UI renders a one-click jump into the receiving Bot's
 *     task conversation.
 *
 * @module dsh-qoder-bots/bot-handoff
 */

import { DELEGATE_TO_BOT_TOOL } from './bot-constants.ts'
import type { BotManager } from './bot-manager.ts'
import type { CustomToolCall } from './bot-mode.ts'
import type { QoderCloudClient, SessionResource } from './client.ts'
import type { ApprovalDecision, LiveSessionTracker } from './live-tracker.ts'

export const DELEGATE_BOT_SYSTEM_INSTRUCTIONS = [
  `Cross-Bot Handoff (\`${DELEGATE_TO_BOT_TOOL}\` tool):`,
  `- When the user @mentions another Bot or asks you to hand off / transfer work to a different specialist Bot (e.g. handing a release checklist to \`code-reviewer\` or dataset questions to \`data-analyst\`), call \`${DELEGATE_TO_BOT_TOOL}\` with \`target_bot\` and a self-contained \`task\` describing the goal, context/materials, and expected deliverable.`,
  `- Note: Like \`manage_bot_routine\`, \`${DELEGATE_TO_BOT_TOOL}\` is a client-bridged tool; do not call it inside unattended scheduled routine runs.`,
].join('\n')

export const DELEGATE_TO_BOT_CUSTOM_TOOL = {
  type: 'custom' as const,
  name: DELEGATE_TO_BOT_TOOL,
  description: [
    'Hand off or delegate a specialized subtask to another Qoder Cloud Bot (by bot name, `agent_...` ID, or built-in template slug such as `code-reviewer`, `deep-researcher`, `data-analyst`, `web-operator`, `incident-commander`, `structured-extractor`).',
    'Creates a dedicated task session under the receiving Bot with its persistent Memory Store mounted, waits for completion, and returns the receiving Bot\'s report and task session ID.',
  ].join(' '),
  input_schema: {
    type: 'object' as const,
    properties: {
      target_bot: {
        type: 'string',
        description: 'Receiving Bot name, `agent_...` ID, or built-in template slug (must not be yourself).',
      },
      task: {
        type: 'string',
        description: 'Complete instructions, materials, and expected deliverable for the receiving Bot.',
      },
      title: {
        type: 'string',
        description: 'Optional short task title shown in the receiving Bot\'s task list.',
      },
    },
    required: ['target_bot', 'task'],
  },
}

export interface DelegateToBotDeps {
  readonly manager: BotManager
  readonly tracker?: LiveSessionTracker | undefined
  readonly toolConfirmation?: 'allow' | 'deny' | undefined
}

function extractEventText(content: unknown): string {
  if (typeof content === 'string') return content
  if (!Array.isArray(content)) return ''
  return content
    .filter((b): b is { type: 'text'; text: string } =>
      typeof b === 'object' && b !== null && b.type === 'text' && typeof b.text === 'string')
    .map(b => b.text)
    .join('')
}

function summarizeToolInput(input: unknown): string {
  if (input === null || typeof input !== 'object') return ''
  const record = input as Record<string, unknown>
  for (const key of ['command', 'file_path', 'path', 'url', 'query']) {
    const val = record[key]
    if (typeof val === 'string' && val.length > 0) {
      return val.length > 160 ? `${val.slice(0, 157)}…` : val
    }
  }
  const raw = JSON.stringify(record)
  return raw.length > 160 ? `${raw.slice(0, 157)}…` : raw
}

export async function handleDelegateToBotToolCall(
  client: QoderCloudClient,
  call: CustomToolCall,
  deps: DelegateToBotDeps,
  signal: AbortSignal,
): Promise<{ text: string; isError?: boolean } | undefined> {
  if (call.name.trim().toLowerCase() !== DELEGATE_TO_BOT_TOOL) {
    return undefined
  }

  const input = (call.input !== null && typeof call.input === 'object' ? call.input : {}) as Record<string, unknown>
  const targetRef = typeof input.target_bot === 'string' ? input.target_bot.trim().replace(/^[@＠]+/, '') : ''
  const taskText = typeof input.task === 'string' ? input.task.trim() : ''
  const customTitle = typeof input.title === 'string' ? input.title.trim() : ''

  if (!targetRef || !taskText) {
    return {
      text: JSON.stringify({ ok: false, error: 'Both `target_bot` and `task` must be non-empty strings.' }),
      isError: true,
    }
  }

  try {
    const sourceAgent = call.botId ? await client.getAgent(call.botId, signal).catch(() => null) : null
    const sourceLabel = sourceAgent?.name ?? call.botId ?? '上游 Bot'

    const target = await deps.manager.resolve(client, undefined, signal, targetRef)
    if (call.botId !== undefined && target.bot.id === call.botId) {
      return {
        text: JSON.stringify({
          ok: false,
          error: `Target "${targetRef}" resolves to yourself (${target.bot.name}). Complete this step directly instead of self-delegating.`,
        }),
        isError: true,
      }
    }
    if (target.bot.paused) {
      return {
        text: JSON.stringify({
          ok: false,
          error: `Target Bot "${target.bot.name}" (${target.bot.id}) is currently paused. Ask the user to resume it first.`,
        }),
        isError: true,
      }
    }

    const resources: SessionResource[] = []
    if (target.memoryResource !== undefined) {
      resources.push(target.memoryResource)
    }

    const taskTitle = (customTitle || `转自 ${sourceLabel} · ${taskText.replace(/\s+/g, ' ').slice(0, 36)}`).slice(0, 80)
    const childSession = await client.createSession({
      agent: target.bot.id,
      environment_id: target.environmentId,
      title: taskTitle,
      metadata: {
        mode: 'bot_handoff',
        bot_id: target.bot.id,
        bot_name: target.bot.name,
        ...call.botId !== undefined ? { from_bot_id: call.botId } : {},
        from_bot_name: sourceLabel,
        ...call.remoteSessionId ? { from_session_id: call.remoteSessionId } : {},
      },
      ...resources.length > 0 ? { resources } : {},
      ...target.bot.vaultIds.length > 0 ? { vault_ids: [...target.bot.vaultIds] } : {},
    }, signal)

    deps.tracker?.ensureComputer({
      remoteSessionId: childSession.id,
      botId: target.bot.id,
      botName: target.bot.name,
      botAvatar: target.bot.avatar,
      sessionMetadata: childSession.metadata,
    })
    deps.tracker?.setStatus(childSession.id, 'running')

    const handoffPrompt = [
      `[跨 Bot 协作转交 · 来自 ${sourceLabel}]`,
      '',
      taskText,
    ].join('\n')

    const onAbort = (): void => {
      void client.cancelSession(childSession.id, AbortSignal.timeout(10_000)).catch(() => {})
    }
    signal.addEventListener('abort', onAbort, { once: true })

    let finalText = ''
    let errorMessage: string | undefined
    const pendingTools = new Map<string, { type: string; name: string; input: unknown }>()
    const artifacts: { fileId: string; filename: string; size?: number }[] = []

    try {
      const sent = await client.sendEvents(childSession.id, [{
        type: 'user.message',
        content: [{ type: 'text', text: handoffPrompt }],
      }], signal)

      for await (const ev of client.followSessionEvents(childSession.id, sent.data.at(-1)?.id, signal)) {
        if (ev.type === 'agent.message') {
          const chunk = extractEventText(ev.content).trim()
          if (chunk.length > 0) finalText = chunk
        } else if (ev.type === 'agent.tool_use' || ev.type === 'agent.mcp_tool_use' || ev.type === 'agent.custom_tool_use') {
          const toolName = ev.name ?? 'tool'
          pendingTools.set(ev.id, { type: ev.type, name: toolName, input: ev.input })
          deps.tracker?.recordToolUse(childSession.id, ev.id, toolName, ev.input, summarizeToolInput(ev.input))
        } else if (ev.type === 'agent.artifact_delivered' && typeof ev.file_id === 'string' && ev.file_id.length > 0) {
          const filename = ev.original_filename ?? ev.file_id
          artifacts.push({
            fileId: ev.file_id,
            filename,
            ...typeof ev.size === 'number' ? { size: ev.size } : {},
          })
          deps.tracker?.recordArtifact(childSession.id, {
            fileId: ev.file_id,
            filename,
            size: ev.size,
            contentType: ev.content_type,
          })
        } else if (ev.type === 'session.error' && ev.error?.retry_status?.type !== 'retrying') {
          errorMessage = ev.error?.message ?? errorMessage
        } else if (ev.type === 'session.status_idle') {
          const reason = ev.stop_reason?.type ?? 'end_turn'
          if (reason === 'requires_action') {
            for (const reqId of ev.stop_reason?.event_ids ?? []) {
              const pending = pendingTools.get(reqId)
              if (pending?.type === 'agent.custom_tool_use') {
                await client.sendEvents(childSession.id, [{
                  type: 'user.custom_tool_result',
                  custom_tool_use_id: reqId,
                  content: [{
                    type: 'text',
                    text: JSON.stringify({
                      ok: false,
                      error: 'Nested client custom tool calls are disabled inside a cross-bot handoff turn.',
                    }),
                  }],
                  is_error: true,
                }], signal)
                continue
              }
              let decision: ApprovalDecision = { decision: deps.toolConfirmation ?? 'allow' }
              if (deps.tracker !== undefined) {
                const waitApproval = deps.tracker.registerPendingApproval({
                  toolUseId: reqId,
                  remoteSessionId: childSession.id,
                  botId: target.bot.id,
                  botName: `${target.bot.avatar} ${target.bot.name}`,
                  botAvatar: target.bot.avatar,
                  toolName: pending?.name ?? 'Tool',
                  inputSummary: summarizeToolInput(pending?.input) || JSON.stringify(pending?.input ?? {}),
                  rawInput: pending?.input ?? {},
                  createdAt: new Date().toISOString(),
                })
                const cancelApproval = (): void => {
                  deps.tracker?.resolvePendingApproval(reqId, { decision: 'deny' })
                }
                signal.addEventListener('abort', cancelApproval, { once: true })
                try {
                  decision = await waitApproval
                } finally {
                  signal.removeEventListener('abort', cancelApproval)
                }
              }
              await client.confirmSessionTool(
                childSession.id,
                reqId,
                decision.decision,
                decision.denyMessage,
                signal,
              )
            }
            continue
          }
          deps.tracker?.setStatus(childSession.id, 'idle')
          if (reason === 'end_turn' || reason === 'max_tokens') {
            return {
              text: JSON.stringify({
                ok: true,
                target_bot_id: target.bot.id,
                target_bot_name: target.bot.name,
                target_bot_avatar: target.bot.avatar,
                task_session_id: childSession.id,
                task_title: taskTitle,
                status: reason === 'max_tokens' ? 'max_tokens' : 'completed',
                response: finalText || '(receiving Bot finished without text output)',
                artifacts,
              }, null, 2),
            }
          }
          return {
            text: JSON.stringify({
              ok: false,
              target_bot_id: target.bot.id,
              target_bot_name: target.bot.name,
              task_session_id: childSession.id,
              error: errorMessage ?? `Receiving Bot ended with ${reason}`,
            }, null, 2),
            isError: true,
          }
        } else if (ev.type === 'session.status_terminated' || ev.type === 'session.deleted') {
          deps.tracker?.setStatus(childSession.id, 'idle')
          return {
            text: JSON.stringify({
              ok: false,
              target_bot_id: target.bot.id,
              target_bot_name: target.bot.name,
              task_session_id: childSession.id,
              error: errorMessage ?? `Receiving Bot session ${childSession.id} terminated`,
            }, null, 2),
            isError: true,
          }
        }
      }

      deps.tracker?.setStatus(childSession.id, 'idle')
      return {
        text: JSON.stringify({
          ok: false,
          target_bot_id: target.bot.id,
          target_bot_name: target.bot.name,
          task_session_id: childSession.id,
          error: errorMessage ?? 'Receiving Bot stream ended before completion',
        }, null, 2),
        isError: true,
      }
    } finally {
      signal.removeEventListener('abort', onAbort)
    }
  } catch (error: unknown) {
    return {
      text: JSON.stringify({
        ok: false,
        error: error instanceof Error ? error.message : String(error),
      }, null, 2),
      isError: true,
    }
  }
}
