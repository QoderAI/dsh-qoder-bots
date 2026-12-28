import { botIcon } from './controls.jsx'
import { rosterSummary } from './status.js'
import { formatTimeAgo } from './api.js'
import { botItems, matchMessages } from './workbench.js'

export function navigation(React, { Icon, Action, Dialog, SearchBox, Blank }) {
  function Toolbar({ bot, view, panelId, toggleComputer, openMenu, roster, openSearch, status, label }) {
    return (
      <header className="qb-toolbar">
        <Action
          icon="PanelLeft"
          label={roster ? '收起 Bot 列表' : '展开 Bot 列表'}
          aria-expanded={roster}
          onClick={openMenu}
        />
        <span className="qb-brand">
          <Icon name="Bot" size={20} /> Bots
        </span>
        <h1 className="qb-active" title={bot?.name}>
          {bot?.name || '工作台'}
        </h1>
        <span className="qb-state" data-state={status} role="status">
          {label}
        </span>
        <button type="button" className="qb-quick" aria-label="快速查找" onClick={openSearch}>
          <Icon name="Search" />
          <span>查找任务、消息或 Bot</span>
          <kbd>{/Mac|iPhone/.test(navigator.platform) ? '⌘ K' : 'Ctrl K'}</kbd>
        </button>
        {bot && view && (
          <Action
            className="qb-computer-toggle"
            data-testid="qoder-toggle-computer"
            icon={view === 'desktop' ? 'ArrowLeft' : view === 'split' ? 'PanelRightClose' : 'Monitor'}
            aria-expanded={view !== 'chat'}
            aria-controls={view !== 'chat' ? panelId : undefined}
            onClick={toggleComputer}
          >
            {view === 'desktop' ? '返回对话' : view === 'split' ? '收起云电脑' : '云电脑'}
          </Action>
        )}
      </header>
    )
  }
  function Navigation({ panels, current, go, bot, counts, settings, togglePause, pausing }) {
    const ref = React.useRef(null)
    React.useLayoutEffect(() => {
      ref.current.querySelector('[aria-current]')?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
    }, [current])
    return (
      <nav className="qb-nav" aria-label="工作台" ref={ref}>
        <div>
          {panels.map(({ id, label, icon }) => (
            <button
              key={id}
              aria-current={current === id ? 'page' : undefined}
              data-testid={'qoder-studio-tab-' + id}
              onClick={() => go(id)}
            >
              <Icon name={icon} />
              {label}
              {!!counts[id] && <span className="qb-count">{counts[id]}</span>}
            </button>
          ))}
        </div>
        {bot && (
          <div className="qb-nav-actions">
            {togglePause && (
              <Action
                icon={bot.paused ? 'Play' : 'Pause'}
                label={(bot.paused ? '恢复 ' : '暂停 ') + bot.name}
                data-testid="qoder-toggle-pause-bot"
                disabled={pausing}
                onClick={() => togglePause(bot)}
              />
            )}
            <Action
              icon="Settings2"
              label="Bot 设置"
              data-testid={'qoder-config-bot-btn-' + bot.name}
              onClick={settings}
            />
          </div>
        )}
      </nav>
    )
  }
  function Roster({
    Portal,
    dash,
    bot,
    choose,
    go,
    show,
    view,
    label,
    attention,
    items,
    taskId,
    openTask,
    taskError,
    loading,
    overlay,
    close,
    pinnedBots = '',
    toggleBotPin,
  }) {
    const [query, search] = React.useState('')
    const all = dash?.bots || [],
      filtered = botItems(all, pinnedBots, query)
    const env = dash?.environments?.find((e) => e.id === dash?.activeSelection?.environmentId)
    const body = (
      <div data-testid="qoder-bots-left-roster" className="qb-roster">
        <div className="qb-roster-top">
          <Action data-testid="qoder-triage-inbox-btn" icon="Inbox" onClick={() => go('inbox')}>
            收件箱{attention > 0 && <span className="qb-count">{attention}</span>}
          </Action>
          <Action
            icon="Plus"
            disabled={!dash?.configured}
            data-testid="qoder-open-create-modal-btn"
            onClick={() => show('create')}
          >
            新建 Bot
          </Action>
        </div>
        <div className="qb-rail-scroll">
          <div className="qb-rail-title">
            <h2>
              我的 Bot <span>{all.length}</span>
            </h2>
            <Action
              data-testid="qoder-open-team-modal-btn"
              icon="Users"
              disabled={!dash?.configured}
              onClick={() => show('team')}
            >
              组队
            </Action>
          </div>
          {all.length > 5 && <SearchBox label="筛选 Bot" value={query} onChange={search} />}
          {filtered.map((b) => {
            const active = bot?.id === b.id
            const summary = rosterSummary(
              b,
              dash?.liveComputers || [],
              active ? view : null,
              active ? label : null,
            )
            return (
              <div key={b.id} className="qb-rail-row">
                <button
                  type="button"
                  aria-current={active ? 'true' : undefined}
                  data-testid={'qoder-bot-card-' + b.name}
                  className="qb-rail-item"
                  title={summary.title || b.name}
                  onClick={() => choose(b)}
                >
                  <Icon name={botIcon(b)} size={17} />
                  <span>{b.name}</span>
                  {summary.paused ? (
                    <span className="qb-paused-tag" aria-label={summary.label}>
                      已暂停
                    </span>
                  ) : (
                    summary.busy && (
                      <span className="qb-running" aria-label={summary.label}>
                        {summary.approval ? '待审批' : summary.label}
                      </span>
                    )
                  )}
                </button>
                {toggleBotPin && (
                  <Action
                    className="qb-pin-bot"
                    icon={b.pinned ? 'PinOff' : 'Pin'}
                    label={(b.pinned ? '取消置顶 ' : '置顶 ') + b.name}
                    aria-pressed={b.pinned}
                    onClick={() => toggleBotPin(b)}
                  />
                )}
              </div>
            )
          })}
          {!filtered.length && (
            <small className="qb-rail-info">
              {!dash
                ? '正在连接…'
                : query
                  ? '没有匹配的 Bot'
                  : dash.configured
                    ? '还没有 Bot'
                    : '请先配置凭证'}
            </small>
          )}
          {bot && (
            <>
              <div className="qb-rail-title">
                <h2>最近任务</h2>
                <Action icon="Plus" label="新建任务" onClick={() => go('tasks', true)} />
              </div>
              {items.slice(0, 8).map((t) => (
                <button
                  key={t.id}
                  className="qb-rail-item qb-recent"
                  aria-current={taskId === t.id ? 'true' : undefined}
                  title={t.title || t.id}
                  onClick={() => openTask(t.id)}
                >
                  <Icon
                    name={t.pinned ? 'Pin' : t.status === 'running' ? 'Clock' : 'MessageSquare'}
                    size={14}
                  />
                  <span>{bot.primarySessionId === t.id ? '主任务' : t.title || t.id}</span>
                  {t.status === 'running' && <span className="qb-running">执行中</span>}
                </button>
              ))}
              {!items.length && (
                <small className="qb-rail-info">
                  {taskError ? '未能加载最近任务' : loading ? '正在读取…' : '尚无任务记录'}
                </small>
              )}
              <Action className="qb-all-tasks" onClick={() => go('tasks')}>
                全部任务
                <Icon name="ChevronRight" size={14} />
              </Action>
            </>
          )}
        </div>
        {dash?.configured && (
          <button className="qb-env" aria-label="选择云电脑" onClick={() => show('env')}>
            <Icon name="Cloud" size={19} />
            <span>
              <small>新任务默认环境</small>
              <b>{env?.name || '选择云电脑'}</b>
            </span>
            <Icon name="ChevronRight" size={14} />
          </button>
        )}
      </div>
    )
    return overlay ? (
      <Dialog Portal={Portal} title="Bots" className="qb-drawer" onClose={close}>
        {body}
      </Dialog>
    ) : (
      <aside className="qb-rail" aria-label="Bot 和最近任务">
        {body}
      </aside>
    )
  }
  function QuickFind({
    Portal,
    panels,
    go,
    bots,
    bot,
    items,
    openTask,
    choose,
    show,
    onClose,
    configured,
    messages,
    locate,
    togglePause,
    toggleBotPin,
    pinnedBots = '',
  }) {
    const [query, search] = React.useState(''),
      [selected, pick] = React.useState(0)
    const ref = React.useRef(null)
    const isCurrentPinned = bot && pinnedBots.split(',').includes(bot.id)
    const options = [
      ...panels.map((p) => ({ id: p.id, title: p.label, icon: p.icon, group: '页面', run: () => go(p.id) })),
      ...(bot
        ? [
            { id: 'new', title: '新建任务', icon: 'Plus', group: '操作', run: () => go('tasks', true) },
            ...(togglePause
              ? [
                  {
                    id: 'toggle-pause',
                    title: (bot.paused ? '恢复 ' : '暂停 ') + bot.name,
                    icon: bot.paused ? 'Play' : 'Pause',
                    group: '操作',
                    run: () => togglePause(bot),
                  },
                ]
              : []),
            ...(toggleBotPin
              ? [
                  {
                    id: 'toggle-pin-bot',
                    title: (isCurrentPinned ? '取消置顶 ' : '置顶 ') + bot.name,
                    icon: isCurrentPinned ? 'PinOff' : 'Pin',
                    group: '操作',
                    run: () => toggleBotPin({ ...bot, pinned: isCurrentPinned }),
                  },
                ]
              : []),
            {
              id: 'settings',
              title: 'Bot 设置',
              icon: 'Settings2',
              group: '操作',
              run: () => show('settings'),
            },
          ]
        : []),
      ...(configured
        ? [
            { id: 'create', title: '新建 Bot', icon: 'Bot', group: '操作', run: () => show('create') },
            { id: 'env', title: '选择云电脑', icon: 'Cloud', group: '操作', run: () => show('env') },
          ]
        : []),
      { id: 'auth', title: '配置 Qoder Cloud 凭证', icon: 'KeyRound', group: '操作', run: () => show('auth') },
      ...bots.map((b) => ({ id: b.id, title: b.name, icon: botIcon(b), group: 'Bot', run: () => choose(b) })),
      ...items.map((t) => ({
        id: t.id,
        title: t.title || t.id,
        icon: t.pinned ? 'Pin' : 'MessageSquare',
        group: formatTimeAgo(t.updated_at) || '任务',
        run: () => openTask(t.id),
      })),
    ].filter((o) => (o.title + ' ' + o.id).toLowerCase().includes(query.trim().toLowerCase()))
    for (const hit of matchMessages(messages, query)) {
      options.push({
        id: 'message-' + hit.id,
        title: hit.excerpt,
        icon: 'MessageSquare',
        group: hit.role === 'user' ? '我的消息' : 'Bot 回复',
        run: () => locate(hit.id),
      })
    }
    const index = Math.min(selected, options.length - 1)
    React.useLayoutEffect(() => {
      ref.current?.querySelector('[aria-selected=true]')?.scrollIntoView({ block: 'nearest' })
    }, [index, query])
    const run = (opt) => {
      if (opt) {
        onClose()
        opt.run()
      }
    }
    return (
      <Dialog Portal={Portal} title="快速查找" className="qb-palette" onClose={onClose}>
        <SearchBox
          data-initial=""
          label="搜索任务、Bot 或操作"
          placeholder="查找当前对话、最近任务、Bot 和操作"
          role="combobox"
          aria-expanded="true"
          aria-controls="qb-results"
          aria-activedescendant={index >= 0 ? 'qb-opt-' + index : undefined}
          autoComplete="off"
          value={query}
          onChange={(v) => {
            search(v)
            pick(0)
          }}
          onKeyDown={(e) => {
            if (e.nativeEvent.isComposing || !options.length) return
            if (e.key === 'Enter') {
              e.preventDefault()
              run(options[index])
            }
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
              e.preventDefault()
              pick((index + options.length + (e.key === 'ArrowDown' ? 1 : -1)) % options.length)
            }
          }}
        />
        <div id="qb-results" role="listbox" aria-label="查找结果" ref={ref}>
          {options.map((o, i) => (
            <button
              type="button"
              role="option"
              tabIndex={-1}
              key={o.id}
              id={'qb-opt-' + i}
              aria-selected={index === i}
              onClick={() => run(o)}
            >
              <Icon name={o.icon} />
              <span>{o.title}</span>
              <small>{o.group}</small>
            </button>
          ))}
        </div>
        {!options.length && (
          <Blank title="没有匹配的结果" icon="Search">
            请试试任务名、ID 或 Bot 名称。
          </Blank>
        )}
      </Dialog>
    )
  }
  return { Toolbar, Navigation, Roster, QuickFind }
}
