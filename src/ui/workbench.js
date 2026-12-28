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

export function botItems(bots, pins = '', query = '') {
  const q = query.trim().toLowerCase()
  const pinned = new Set((pins || '').split(',').filter(Boolean))
  return (bots || [])
    .map((b) => ({ ...b, pinned: pinned.has(b.id) }))
    .filter((b) => !q || b.name.toLowerCase().includes(q))
    .sort((a, b) => Number(b.pinned) - Number(a.pinned))
}

export function formatQuoteText(selectedText, fallbackText) {
  const picked = typeof selectedText === 'string' ? selectedText.trim() : ''
  const target = picked || (typeof fallbackText === 'string' ? fallbackText.trim() : '')
  return target ? '「' + target + '」' : ''
}

export function archiveBotWarningText(bot, bots = [], environments = [], activeEnvironmentId = '') {
  const remainingCount = Array.isArray(bots) ? bots.filter((b) => b.id !== bot?.id).length : 0
  if (remainingCount > 0) {
    return '归档后此 Bot 将从工作台列表移除，关联的云端资源停止继续派发新任务。请先检查关联的定时任务。'
  }
  const envId = bot?.dedicatedEnvId || activeEnvironmentId
  const env = Array.isArray(environments) ? environments.find((e) => e.id === envId) : null
  if (env?.config?.type === 'self_hosted') {
    return '当前是工作台中最后一个托管 Bot。归档后将停止继续派发任务与自动跟进；当前绑定的自托管（BYOC）/ 企业环境不会自动释放，归档前请确认所需交付产物已下载。'
  }
  return '注意：当前是工作台中最后一个托管 Bot！按 Qoder Bot 云电脑续存规则，删除全部 Bot 或账号连续 30 天无可用 Credits 时，托管云电脑将被回收释放且电脑内未导出的文件无法恢复（企业可信云电脑不自动释放）。请先在「云电脑 → 产物」下载需保留的文件。'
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
