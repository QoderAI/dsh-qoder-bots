import { apiAction, fileUrl, formatTimeAgo } from './api.js'
import { credits, filterInbox, formatDate, statusText } from './workbench.js'
import { routinePanel } from './routines.jsx'

export function operations(React, ui) {
  const { Icon, Action, SearchBox, Notice, Blank, RichText } = ui
  function Approval({ item, ctx }) {
    const [busy, setBusy] = React.useState(false),
      [reason, edit] = React.useState(''),
      [denying, deny] = React.useState(false),
      [error, setError] = React.useState('')
    const decide = async (decision) => {
      if (busy) return
      setBusy(true)
      setError('')
      try {
        await apiAction('decideApproval', {
          toolUseId: item.toolUseId,
          remoteSessionId: item.remoteSessionId,
          decision,
          denyMessage: decision === 'deny' ? reason.trim() || undefined : undefined,
        })
        ctx.notify('ok', decision === 'allow' ? '已提交批准决定' : '已提交拒绝决定')
        await ctx.retry()
      } catch (err) {
        setError(err.message)
        await ctx.retry()
        setBusy(false)
      }
    }
    return (
      <section className="qb-approval" data-testid="qoder-approval-card">
        <div className="qb-between">
          <strong>
            <Icon name="ShieldCheck" /> {item.botName} 请求执行 {item.toolName}
          </strong>
          <small>{formatTimeAgo(item.createdAt)}</small>
        </div>
        <pre>{item.inputSummary || JSON.stringify(item.rawInput, null, 2) || '未提供参数'}</pre>
        {item.rawInput != null && (
          <details>
            <summary>完整参数</summary>
            <pre>{JSON.stringify(item.rawInput, null, 2)}</pre>
          </details>
        )}
        {error && <Notice error>{error}</Notice>}
        {denying && (
          <input
            autoFocus
            aria-label="拒绝原因"
            value={reason}
            onChange={(e) => edit(e.target.value)}
            placeholder="拒绝原因或替代指令（可选）"
          />
        )}
        <div className="qb-row">
          {!denying ? (
            <button
              className="qb-primary"
              data-testid="qoder-approve-allow-btn"
              disabled={busy}
              onClick={() => decide('allow')}
            >
              批准本次操作
            </button>
          ) : (
            <button disabled={busy} onClick={() => deny(false)}>
              取消
            </button>
          )}
          <button
            data-testid="qoder-approve-deny-btn"
            className="qb-danger"
            disabled={busy}
            onClick={() => (denying ? decide('deny') : deny(true))}
          >
            {denying ? '确认拒绝' : '拒绝'}
          </button>
        </div>
      </section>
    )
  }
  function Report({ run, ctx }) {
    const [report, setReport] = React.useState(null),
      [open, toggle] = React.useState(false),
      [busy, setBusy] = React.useState(false),
      [error, setError] = React.useState('')
    const handled = ctx.done.has(run.id)
    const load = async () => {
      setBusy(true)
      setError('')
      toggle(true)
      try {
        const res = await apiAction('inspectRunReport', { runId: run.id })
        setReport(res.report)
      } catch (err) {
        setError(err.message)
      } finally {
        setBusy(false)
      }
    }
    return (
      <article className="qb-report" data-testid="qoder-inbox-run-card">
        <div className="qb-between">
          <strong>{run.routineName}</strong>
          <span className="qb-dot" data-state={run.error ? 'failed' : handled ? 'idle' : 'running'}>
            {run.error ? '触发异常' : handled ? '已处理' : '未读'}
          </span>
        </div>
        <small>
          {run.botName} · {formatDate(run.created_at)}
          {run.trigger_context?.type === 'manual' ? ' · 手动触发' : ''}
        </small>
        {run.error && <p className="qb-danger">{run.error.message || run.error.type || '任务未能启动'}</p>}
        <div className="qb-row">
          {run.session_id && (
            <>
              <Action
                icon="FileText"
                aria-expanded={open}
                onClick={() => (open ? toggle(false) : report ? toggle(true) : load())}
                disabled={busy}
              >
                {open ? '收起报告' : '查看报告'}
              </Action>
              <Action
                icon="MessageSquare"
                disabled={!ctx.dash.bots.some((b) => b.id === run.agent?.id)}
                data-testid="qoder-inbox-resume-btn"
                onClick={() => ctx.openTask(run.session_id, run.agent.id)}
              >
                接续对话
              </Action>
            </>
          )}
          <Action
            className="qb-quiet"
            onClick={() => {
              const next = new Set(ctx.done)
              handled ? next.delete(run.id) : next.add(run.id)
              ctx.saveProcessed([...next].slice(-500).join(','))
            }}
          >
            {handled ? '标为未读' : '标为已处理'}
          </Action>
        </div>
        {open && (
          <div className="qb-report-body">
            {error && (
              <Notice error onRetry={load}>
                {error}
              </Notice>
            )}
            {busy && <small role="status">正在读取报告…</small>}
            {report && (
              <>
                <div className="qb-between">
                  <small>
                    {statusText[report.sessionStatus] || '状态未知'} · {credits(report.usage?.total_credits)}
                  </small>
                  <Action icon="RefreshCw" label="刷新报告" disabled={busy} onClick={load} />
                </div>
                {report.finalMessage ? <RichText text={report.finalMessage} /> : <p>尚无最终回复</p>}
                {report.artifacts?.map((a) => (
                  <a key={a.fileId} href={fileUrl(a.fileId, a.name, false)} download={a.name}>
                    <Icon name="Download" /> {a.name}
                  </a>
                ))}
              </>
            )}
          </div>
        )}
      </article>
    )
  }
  function Inbox(ctx) {
    const { dash, done, pending, refresh } = ctx
    const [filter, setFilter] = React.useState('全部'),
      [query, search] = React.useState('')
    const runs = filterInbox(dash.inboxRuns || [], done, filter, query)
    const approvals = ['全部', '待审批'].includes(filter)
      ? pending.filter((p) =>
          (p.botName + ' ' + p.toolName).toLowerCase().includes(query.trim().toLowerCase()),
        )
      : []
    return (
      <div className="qb-page">
        <header className="qb-page-heading">
          <div>
            <h2>收件箱</h2>
            <p>全部 Bot 的待审批操作和最近 20 条任务报告。处理标记仅保存在本标签页。</p>
          </div>
          <Action icon="RefreshCw" onClick={refresh}>
            刷新
          </Action>
        </header>
        <div className="qb-tabs" role="group" aria-label="收件箱筛选">
          {['全部', '待审批', '未读', '异常', '已处理'].map((name) => (
            <button key={name} aria-pressed={name === filter} onClick={() => setFilter(name)}>
              {name}
            </button>
          ))}
        </div>
        <div className="qb-between qb-filter">
          <SearchBox label="搜索收件箱" placeholder="搜索 Bot、任务或工具" value={query} onChange={search} />
          <small>{approvals.length + runs.length} 条</small>
        </div>
        {approvals.map((item) => (
          <Approval key={item.toolUseId} item={item} ctx={ctx} />
        ))}
        {!approvals.length && !runs.length ? (
          <Blank
            title={
              query
                ? '没有匹配的记录'
                : filter === '待审批'
                  ? ctx.missingApproval
                    ? '本机暂无可处理的审批'
                    : '没有待审批操作'
                  : '暂无记录'
            }
          >
            {query ? '可更换关键词或清除搜索。' : '收到新报告或审批请求时，会在这里显示。'}
          </Blank>
        ) : (
          <div>
            {runs.map((r) => (
              <Report key={r.id} run={r} ctx={ctx} />
            ))}
          </div>
        )}
      </div>
    )
  }
  return { Approval, Inbox, Routines: routinePanel(React, ui) }
}
