// Local execution can lead the next cloud poll, but an idle tracker must
// never hide a remote run, reschedule or terminal state.
export function taskStatus(view) {
  const remote = view?.remoteSession?.status
  const local = view?.computer?.status
  if (remote === 'terminated') return remote
  if (remote === 'needs_approval' || view?.pendingApprovals?.length || local === 'needs_approval')
    return 'needs_approval'
  if (remote === 'rescheduling') return remote
  if (local === 'running') return local
  return remote || local
}

const AUTH_ERROR_RE = /\b(?:401|403)\b|unauthorized|authentication_error|token_invalid|token is not active|invalid pt-token|bad token/i

export function isAuthError(error) {
  return typeof error === 'string' && AUTH_ERROR_RE.test(error)
}

export function patConsoleUrl(baseURL) {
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

const PAT_SHAPE_RE = /^pt-[A-Za-z0-9._~+/=-]{12,}$/

export function isPatToken(value) {
  return typeof value === 'string' && PAT_SHAPE_RE.test(value.trim())
}

export function extractPatToken(raw) {
  if (typeof raw !== 'string') return ''
  const trimmed = raw.trim()
  if (!trimmed) return ''
  const ptMatch = trimmed.match(/(?:^|[\s'":=])(pt-[A-Za-z0-9._~+/=-]{8,})(?=$|[\s'"])/)
  if (ptMatch) return ptMatch[1]
  const assignMatch = trimmed.match(/^(?:export\s+)?[A-Z_][A-Z0-9_]*\s*=\s*(?!=)(['"]?)([^\s'"]+)\1$/)
  if (assignMatch) return assignMatch[2].trim()
  const bearerMatch = trimmed.match(/^Bearer\s+([^\s'"]+)$/i)
  if (bearerMatch) return bearerMatch[1].trim()
  return trimmed.replace(/^['"]+|['"]+$/g, '').trim()
}

export function connectionLabel(dash, bot, view, error, sending, online = true) {
  if (!online) return '网络已断开'
  if (error) return isAuthError(error) ? '凭证失效' : '同步失败'
  if (!dash) return '连接中'
  if (!dash.configured || view?.configured === false) return '未配置凭证'
  if (!bot) return '未选择 Bot'
  if (bot.paused) return '已暂停'
  if (!view) return '读取中'
  const status = taskStatus(view)
  if (status === 'terminated') return '已结束'
  if (status === 'needs_approval') return '待审批'
  if (sending) return '发送中'
  if (status === 'rescheduling') return '重新调度中'
  if (status === 'running') return '执行中'
  const runtime = view.environment?.runtime?.status
  if (['sleeping', 'suspended', 'stopped', 'hibernated'].includes(runtime)) return '已休眠'
  if (['starting', 'provisioning', 'resuming'].includes(runtime)) return '启动中'

  if (!view.remoteSession) return view.environment ? '尚未启动' : '未绑定'
  if (view.warnings?.length) return '信息不完整'
  return view.remoteSession.status === 'idle' ? '空闲' : '状态未知'
}

export function connectionTone(dash, view, status, error, online = true, bot = null) {
  if (!online || error) return 'failed'
  if (!dash || !dash.configured || view?.configured === false) return 'offline'
  if (bot?.paused) return 'paused'
  return status || 'idle'
}

// The open session has a fresher snapshot than the global dashboard.
export function rosterSummary(bot, live, view, label) {
  if (bot?.paused) {
    return {
      approval: false,
      busy: false,
      paused: true,
      title: '已暂停（进行中任务与定时跟进已停止）',
      label: '已暂停',
    }
  }
  const others = live.filter(
    (c) =>
      c.botId === bot.id &&
      c.remoteSessionId !== view?.remoteSessionId &&
      ['running', 'needs_approval'].includes(c.status),
  )
  const active = ['发送中', '待审批', '执行中', '重新调度中'].includes(label)
  const count = others.length + Number(active)
  const approval = label === '待审批' || others.some((c) => c.status === 'needs_approval')
  const names = others.map((c) => c.taskTitle || c.remoteSessionId)
  if (active) names.unshift(view?.remoteSession?.title || '当前任务')
  return {
    approval,
    busy: count > 0,
    title: names.join(' · '),
    label: others.length ? count + ' 个任务' + (approval ? ' · 待审批' : '运行中') : label || '',
  }
}

export function groupEnvironments(items, current, recent, query) {
  const groups = { 当前选择: [], 最近使用: [], 'Bots 创建': [], 其他环境: [] }
  for (const e of items) {
    if (!(e.name + ' ' + e.id).toLowerCase().includes(query.trim().toLowerCase())) continue
    const key =
      e.id === current
        ? '当前选择'
        : recent.includes(e.id)
          ? '最近使用'
          : e.metadata?.source === 'dsh-qoder-bots'
            ? 'Bots 创建'
            : '其他环境'
    groups[key].push(e)
  }
  return Object.entries(groups).filter(([, list]) => list.length)
}
