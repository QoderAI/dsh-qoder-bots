const titles = {
  browser_navigate: '打开网页',
  browser_screenshot: '截取网页',
  browser_get_title: '读取标题',
  browser_get_attr: '读取页面属性',
  browser_get_count: '检查页面元素',
  Bash: '执行命令',
  Read: '读取文件',
  Write: '写入文件',
  Edit: '编辑文件',
  Glob: '查找文件',
  Grep: '检索内容',
  WebFetch: '访问网页',
  WebSearch: '搜索网页',
  TodoWrite: '更新清单',
  DeliverArtifacts: '交付文件',
  manage_bot_routine: '管理定时任务',
  delegate_to_bot: '转交其他 Bot',
  create_agent: '唤醒协作成员',
  send_message: '发送协作消息',
  wait_agent: '等待成员回复',
  close_agent: '结束成员任务',
}
function stepTitle(step) {
  const name = step.title?.split('/').at(-1)
  if (Object.hasOwn(titles, name)) return titles[name]
  // Normalize cloud & sub-thread labels into plain Chinese without technical jargon.
  return step.title
    ?.replace(/^[^ ]+\s*派生 Worker 子智能体:\s*/, '派发成员 · ')
    .replace(/^[^ ]+\s*委派(?:子)?任务\s*→\s*/, '分派任务 → ')
    .replace(/^[^ ]+\s*收到 Worker 汇报\s*←\s*/, '收到汇报 ← ')
    .replace(/^[^ ]+ Worker (?=子线程)/, '')
    .replace(/^[^ ]+ 交付产物: /, '已交付 · ')
}

export function conversationComponents(React) {
  function ActivityList({ activities, formatTime }) {
    if (!activities.length) return <small>暂无执行记录</small>
    return (
      <div className="qb-events">
        {activities.map((act) => {
          const name = stepTitle(act)
          const row = (
            <span className="qb-event">
              <span>{name}</span>
              {act.timestamp && (
                <small title={new Date(act.timestamp).toLocaleString()}>{formatTime(act.timestamp)}</small>
              )}
            </span>
          )
          if (!act.detail && name === act.title) return <div key={act.id}>{row}</div>
          return (
            <details key={act.id}>
              <summary>{row}</summary>
              {name !== act.title && <small>{act.title}</small>}
              {act.detail && <code>{act.detail}</code>}
            </details>
          )
        })}
      </div>
    )
  }
  function MessageList({ children, submitted, approval }) {
    const viewport = React.useRef(null)
    const body = React.useRef(null)
    const follow = React.useRef(true)
    const lastBottom = React.useRef(0)
    const align = React.useCallback(() => {
      const el = viewport.current
      if (!el) return
      el.scrollTop = el.scrollHeight
      lastBottom.current = el.scrollTop
    }, [])
    const [away, setAway] = React.useState(false)
    const jump = React.useCallback(() => {
      follow.current = true
      setAway(false)
      align()
    }, [align])
    React.useLayoutEffect(() => {
      const el = viewport.current
      const resize = new ResizeObserver(() => {
        if (!el.clientHeight) return
        if (follow.current) align()
        else if (el.scrollHeight - el.clientHeight - el.scrollTop < 32) jump()
        else setAway(true)
      })
      resize.observe(el)
      resize.observe(body.current)
      return () => resize.disconnect()
    }, [jump])
    React.useLayoutEffect(jump, [jump, submitted])
    const onScroll = (e) => {
      const el = e.currentTarget
      if (!el.clientHeight) return
      // A delayed scroll event from our own previous alignment may arrive after
      // a table, font or image changed height. Only upward motion opts out.
      if (follow.current && el.scrollTop >= lastBottom.current) return
      follow.current = el.scrollHeight - el.clientHeight - el.scrollTop < 32
      if (follow.current) lastBottom.current = el.scrollTop
      setAway(!follow.current)
    }
    return (
      <div className="qb-scroll-area">
        <div data-testid="qoder-bot-message-list" className="qb-scroll" ref={viewport} onScroll={onScroll}>
          <div
            className="qb-transcript"
            ref={body}
            onClickCapture={(event) => {
              // Opening a long list of steps should leave its heading in view.
              if (event.target.closest('details:not([open]) > summary')) follow.current = false
            }}
          >
            {children}
          </div>
        </div>
        {away && (
          <button className="qb-jump" type="button" onClick={jump}>
            {approval ? '查看待审批操作' : '查看最新结果'} ↓
          </button>
        )}
      </div>
    )
  }

  function StepChain({ steps, failed }) {
    if (!steps?.length) return null
    return (
      <details data-testid="bot-message-steps" className="qb-steps" open={failed || undefined}>
        <summary>
          {failed ? '执行异常' : '执行过程'} · {steps.length} 步
        </summary>
        <ol>
          {steps.map((s, i) => (
            <li key={s.id || i}>
              <strong title={s.title}>{stepTitle(s)}</strong>
              {s.detail && <code>{s.detail}</code>}
            </li>
          ))}
        </ol>
      </details>
    )
  }

  function Progress({ startedAt, latest, syncedAt, stage, sending }) {
    const [now, tick] = React.useState(Date.now)
    React.useEffect(() => {
      const timer = setInterval(() => tick(Date.now()), 1000)
      return () => clearInterval(timer)
    }, [])
    const elapsed = (date) => Math.max(0, Math.floor((now - date) / 1000))
    const start = Date.parse(startedAt)
    const last = Date.parse(latest?.timestamp)
    const step = latest && (!Number.isFinite(start) || last >= start) ? latest : null
    const description = step && stepTitle(step)
    const quiet = Number.isFinite(start) && elapsed(step ? last : start) >= 12
    return (
      <div className="qb-progress">
        <span>
          {sending
            ? '正在提交指令'
            : stage === 'rescheduling'
              ? '重新调度中'
              : description
                ? '最近一步 · ' + description
                : '已提交，等待云端返回'}
        </span>
        {Number.isFinite(start) && !sending && <span>已用 {elapsed(start)} 秒</span>}
        {!sending && quiet && (
          <small>
            等待下一条事件 · 上次同步 {syncedAt ? new Date(syncedAt).toLocaleTimeString() : '未知'}
          </small>
        )}
      </div>
    )
  }
  return { MessageList, StepChain, Progress, ActivityList }
}
