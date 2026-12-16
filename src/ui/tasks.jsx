import { apiAction } from './api.js'
import { confirmAction } from './confirm.js'
import { credits, formatDate, statusText, taskItems } from './workbench.js'

export function taskPanel(React, { Action, Notice, Blank, SearchBox, useDraft, usePending }) {
  return function Tasks({
    bot,
    tasks,
    taskId,
    taskError,
    loading,
    openTask,
    reloadTasks,
    notify,
    budget,
    setBudget,
    timeoutMinutes,
    setTimeoutMinutes,
    newTask,
    pins,
    savePins,
  }) {
    const [query, search] = React.useState(''),
      [filter, setFilter] = React.useState('all'),
      [sort, setSort] = React.useState('recent')
    const [name, rename] = useDraft('new-task.' + bot.id)
    const [busy, setBusy] = usePending('tasks.' + bot.id)
    const input = React.useRef(null)
    React.useEffect(() => {
      if (newTask) input.current?.focus()
    }, [newTask])
    const filtered = taskItems(tasks, pins, query, filter, sort)
    const counts = tasks.filter((t) => Number.isFinite(t.usage?.total_credits))
    const total = counts.length ? counts.reduce((s, t) => s + t.usage.total_credits, 0) : null
    const pin = (t) =>
      savePins(
        t.pinned
          ? pins
              .split(',')
              .filter((id) => id !== t.id)
              .join(',')
          : [t.id, ...pins.split(',').filter(Boolean)].slice(0, 100).join(','),
      )
    const change = async (task) => {
      if (busy || (!task && !name.trim())) return
      if (
        task &&
        !(await confirmAction('归档任务？', '「' + (task.title || task.id) + '」将从列表移除。', '归档'))
      )
        return
      setBusy(true)
      try {
        if (task) {
          await apiAction('archiveTask', { botId: bot.id, remoteSessionId: task.id })
          if (task.pinned) pin(task)
          notify('ok', '已归档任务')
        } else {
          const result = await apiAction('newTask', { botId: bot.id, title: name.trim() })
          rename(null)
          if (input.current) openTask(result.remoteSessionId)
          else notify('ok', bot.name + ' 已创建任务「' + name.trim() + '」')
        }
        await reloadTasks()
      } catch (err) {
        notify('err', err.message)
      } finally {
        setBusy(false)
      }
    }
    return (
      <div className="qb-page">
        <header className="qb-page-heading">
          <div>
            <h2>任务</h2>
            <p>{bot.name} · 各任务有独立对话，共享 Bot 的记忆。</p>
          </div>
          <Action icon="RefreshCw" disabled={busy} onClick={reloadTasks}>
            刷新
          </Action>
        </header>
        <form
          className="qb-task-create"
          aria-label="新建独立任务"
          aria-busy={busy}
          onSubmit={(e) => {
            e.preventDefault()
            void change()
          }}
        >
          <input
            ref={input}
            aria-label="新任务名称"
            placeholder="为独立任务命名"
            maxLength={80}
            value={name}
            onChange={(e) => rename(e.target.value)}
            disabled={busy}
          />
          <button className="qb-primary" disabled={busy || !name.trim()}>
            新建独立任务
          </button>
          <small>
            新会话可能产生费用。
            {taskId !== bot.primarySessionId && (
              <button className="qb-quiet" type="button" onClick={() => openTask(null)}>
                返回主任务
              </button>
            )}
          </small>
        </form>
        <details className="qb-limits">
          <summary>
            用量与提醒 · {credits(total)}{' '}
            <small>
              已报告 {counts.length} / {tasks.length}
            </small>
          </summary>
          <div className="qb-fields">
            <label>
              会话用量提醒（Credits）
              <input
                type="number"
                placeholder="关闭"
                min="0"
                step="any"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
              />
            </label>
            <label>
              单轮超时（分钟）
              <input
                type="number"
                placeholder="关闭"
                min="0"
                max="1440"
                value={timeoutMinutes}
                onChange={(e) => setTimeoutMinutes(e.target.value)}
              />
            </label>
          </div>
          <small>
            本标签页生效，留空或填 0 关闭。用量提醒不会停止任务。超时由本地服务请求停止，退出服务后失效。
          </small>
        </details>
        <div className="qb-tabs" role="group" aria-label="筛选任务">
          {[
            ['all', '全部'],
            ['pinned', '已固定'],
            ['running', '进行中'],
            ['idle', '空闲'],
            ['terminated', '已结束'],
          ].map(([key, label]) => (
            <button key={key} aria-pressed={filter === key} onClick={() => setFilter(key)}>
              {label}
            </button>
          ))}
        </div>
        <div className="qb-between qb-filter">
          <SearchBox
            label="搜索任务"
            placeholder="搜索最近 100 个任务的名称或 ID"
            value={query}
            onChange={search}
          />
          <small>{filtered.length} 个任务</small>
          <select aria-label="任务排序" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="recent">最近更新</option>
            <option value="usage">用量从高到低</option>
          </select>
        </div>
        {taskError && (
          <Notice error onRetry={reloadTasks}>
            {taskError}
          </Notice>
        )}
        {loading ? (
          <small role="status">正在读取任务…</small>
        ) : !filtered.length && !taskError ? (
          <Blank
            title={tasks.length ? '没有匹配的任务' : '还没有任务'}
            icon="ListTodo"
            action={
              tasks.length ? (
                <button
                  onClick={() => {
                    search('')
                    setFilter('all')
                  }}
                >
                  清除筛选
                </button>
              ) : (
                <button onClick={() => openTask(null)}>打开主任务</button>
              )
            }
          />
        ) : (
          <div className="qb-task-list">
            {filtered.map((t) => (
              <div key={t.id} className="qb-task" data-current={t.id === taskId}>
                <button className="qb-task-link" disabled={busy} title={t.id} onClick={() => openTask(t.id)}>
                  <strong>{t.title || t.id}</strong>
                  <small>
                    {t.id === bot.primarySessionId ? '主任务' : '独立任务'}
                    {t.id === taskId ? ' · 当前' : ''}
                    {t.updated_at || t.created_at ? ' · ' + formatDate(t.updated_at || t.created_at) : ''}
                  </small>
                </button>
                <span className="qb-dot" data-state={t.status}>
                  {statusText[t.status] || t.status}
                </span>
                <span className="qb-cost">{credits(t.usage?.total_credits)}</span>
                <div className="qb-task-actions">
                  <Action
                    icon={t.pinned ? 'PinOff' : 'Pin'}
                    label={(t.pinned ? '取消固定 ' : '固定 ') + (t.title || t.id)}
                    aria-pressed={t.pinned}
                    onClick={() => pin(t)}
                    disabled={busy}
                  />
                  {t.id !== taskId && t.id !== bot.primarySessionId && t.status === 'idle' && (
                    <Action
                      label={'归档 ' + (t.title || t.id)}
                      icon="Archive"
                      disabled={busy}
                      onClick={() => change(t)}
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
        <small>固定的任务置顶，保存在本标签页。</small>
      </div>
    )
  }
}
