export function createPanelRegistry(sections) {
  const ids = new Set()
  for (const { id, label, render } of sections) {
    if (!/^[a-z][a-z0-9-]*$/.test(id) || !label || typeof render !== 'function' || ids.has(id))
      throw new Error('工作台页面配置无效或重复 ' + id)
    ids.add(id)
  }
  return sections
}

export function availableName(base, bots) {
  const names = new Set(bots.map((bot) => bot.name.toLowerCase()))
  let name = base.slice(0, 64)
  for (let i = 2; names.has(name.toLowerCase()); i++) {
    const suffix = '-' + i
    name = base.slice(0, 64 - suffix.length) + suffix
  }
  return name
}

// A send can bind the first session before the next dashboard refresh.
export function latestBot(current, update) {
  return current && update?.id === current.id && update.version >= (current.version ?? 0) ? update : current
}

export function taskItems(tasks, pins, query = '', filter = 'all', sort = 'recent') {
  const q = query.trim().toLowerCase()
  const rank = (t) => Date.parse(t.updated_at || t.created_at) || 0
  const pinned = new Set(pins.split(',').filter(Boolean))
  return tasks
    .map((t) => ({ ...t, pinned: pinned.has(t.id) }))
    .filter(
      (t) =>
        (filter === 'all' ||
          (filter === 'pinned'
            ? t.pinned
            : filter === 'running'
              ? ['running', 'rescheduling', 'needs_approval'].includes(t.status)
              : t.status === filter)) &&
        ((t.title || '') + ' ' + t.id).toLowerCase().includes(q),
    )
    .sort(
      (a, b) =>
        Number(b.pinned) - Number(a.pinned) ||
        (sort === 'usage' ? (b.usage?.total_credits ?? -1) - (a.usage?.total_credits ?? -1) : 0) ||
        rank(b) - rank(a),
    )
}

export function matchMessages(messages, query) {
  const q = query.trim().toLowerCase()
  const hits = []
  if (!q) return hits
  for (let i = messages.length - 1; i >= 0 && hits.length < 20; i--) {
    const { id, role, text } = messages[i]
    if (!text) continue
    const at = text.toLowerCase().indexOf(q)
    if (at < 0) continue
    const start = Math.max(0, at - 14)
    hits.push({
      id,
      role,
      excerpt:
        (start ? '…' : '') +
        text.slice(start, at + q.length + 32).replace(/\s+/g, ' ') +
        (text.length > at + q.length + 32 ? '…' : ''),
    })
  }
  return hits
}

export function filterInbox(runs, done, filter, query) {
  const q = query.trim().toLowerCase()
  return runs.filter(
    (r) =>
      (filter === '全部' ||
        (filter === '未读' && !done.has(r.id)) ||
        (filter === '已处理' && done.has(r.id)) ||
        (filter === '异常' && r.error)) &&
      [r.routineName, r.botName, r.id].some((s) => s?.toLowerCase().includes(q)),
  )
}

export function mergeApprovals(dashboard, workspace) {
  const pending = dashboard?.pendingApprovals || []
  if (!workspace?.remoteSessionId || !workspace.pendingApprovals) return pending
  return [
    ...workspace.pendingApprovals,
    ...pending.filter((p) => p.remoteSessionId !== workspace.remoteSessionId),
  ]
}

export function formatDate(value, zone) {
  if (!value || !Number.isFinite(Date.parse(value))) return '—'
  try {
    return new Intl.DateTimeFormat('zh-CN', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      timeZone: zone,
    }).format(new Date(value))
  } catch {
    return value
  }
}

export const statusText = {
  idle: '空闲',
  running: '执行中',
  rescheduling: '重新调度中',
  terminated: '已结束',
  needs_approval: '待审批',
  completed: '已完成',
  failed: '失败',
  paused: '已暂停',
  active: '已启用',
}
export const credits = (n) => (Number.isFinite(n) ? Number(n.toFixed(4)) + ' Credits' : '用量未知')
