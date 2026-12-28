import css from './studio.css'
import chatCss from './chat.css'
import panelCss from './panels.css'
import { apiGet, apiAction } from './api.js'
import { controls } from './controls.jsx'
import { navigation } from './navigation.jsx'
import { makeHooks } from './hooks.js'
import { outputComponents } from './output.jsx'
import { confirmAction } from './confirm.js'
import { connectionLabel, connectionTone, patConsoleUrl, taskStatus } from './status.js'
import { createPanelRegistry, taskItems, mergeApprovals, latestBot } from './workbench.js'
import { chatPanel } from './chat.jsx'
import { taskPanel } from './tasks.jsx'
import { memoryPanel } from './memory.jsx'
import { operations } from './operations.jsx'
import { botDialogs } from './bot-dialogs.jsx'
import { computerPanel } from './computer.jsx'

window.__ModuleLoader__.load({
  id: '@qoder-ai/dsh-qoder-bots',
  factory(require) {
    const React = require('react'),
      h = React.createElement
    const NS = 'qoderBots',
      PANEL_ID = 'qoder-bots-studio'
    const zh = { navLabel: 'Bots' },
      en = zh
    function BotsNavIcon(props) {
      const size = (props && props.size) || 18
      return h(
        'svg',
        {
          width: size,
          height: size,
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.8,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': 'true',
        },
        h('rect', { x: 3, y: 6, width: 18, height: 13, rx: 3.5 }),
        h('path', { d: 'M12 2v4' }),
        h('circle', { cx: 12, cy: 2, r: 1, fill: 'currentColor' }),
        h('circle', { cx: 9, cy: 12.2, r: 1.3, fill: 'currentColor', stroke: 'none' }),
        h('circle', { cx: 15, cy: 12.2, r: 1.3, fill: 'currentColor', stroke: 'none' }),
        h('path', { d: 'M9.5 15.8h5' }),
      )
    }
    const ui = { ...controls(React), ...makeHooks(React), ...outputComponents(React) }
    const { useDraft, usePolling, Notice, Environment, AuthDialog, Blank, Action, Icon } = ui
    const { Toolbar, Navigation, Roster, QuickFind } = navigation(React, ui)
    const { Inbox, Routines, Approval } = operations(React, ui)
    const { Computer, Divider } = computerPanel(React, ui)
    const BotDialog = botDialogs(React, ui)
    // One registry drives navigation, quick find and panel rendering.
    const panels = createPanelRegistry([
      {
        id: 'workspace',
        label: '对话',
        icon: 'MessageSquare',
        render: chatPanel(React, { ...ui, Approval }),
      },
      { id: 'tasks', label: '任务', icon: 'ListTodo', render: taskPanel(React, ui) },
      { id: 'inbox', label: '收件箱', icon: 'Inbox', global: true, render: Inbox },
      {
        id: 'memory',
        label: '记忆',
        icon: 'BookOpen',
        render: memoryPanel(React, apiAction, useDraft, usePolling, confirmAction, ui),
      },
      { id: 'routines', label: '定时任务', icon: 'CalendarClock', render: Routines },
    ])
    function BotsStudioApp({ useDocumentPortal = () => null } = {}) {
      const Portal = useDocumentPortal()
      const root = React.useRef(null),
        panel = React.useRef(null),
        selectQueue = React.useRef(Promise.resolve())
      const panelId = React.useId()
      const [width, resize] = React.useState(0)
      const [online, setOnline] = React.useState(() => typeof navigator === 'undefined' || navigator.onLine !== false)
      React.useEffect(() => {
        const onUp = () => setOnline(true)
        const onDown = () => setOnline(false)
        window.addEventListener('online', onUp)
        window.addEventListener('offline', onDown)
        return () => {
          window.removeEventListener('online', onUp)
          window.removeEventListener('offline', onDown)
        }
      }, [])
      React.useLayoutEffect(() => {
        const ro = new ResizeObserver(([e]) => resize(e.contentRect.width))
        ro.observe(root.current)
        return () => ro.disconnect()
      }, [])
      const [dash, refresh, dashError] = usePolling(
        'dashboard',
        (signal) => apiGet('/dashboard', null, signal),
        () => 30000,
      )
      const bots = dash?.bots || []
      const [choice, setChoice] = useDraft('active-bot')
      const [submitted, setSubmitted] = React.useState(null)
      const listed = bots.find((b) => b.id === (choice || dash?.activeSelection?.botId)) || bots[0]
      const selected = latestBot(listed, submitted?.bot)
      const botId = selected?.id || ''
      const [task, setTask] = useDraft('active-task.' + botId)
      const adopted = task && task !== selected?.primarySessionId ? task : ''
      const scope = botId + '/' + (adopted || 'primary')
      const [section, selectSection] = React.useState('workspace')
      const activePanel = panels.find((p) => p.id === section)
      const [mode, setMode] = useDraft('layout', 'chat')
      const [split, setSplit] = useDraft('split', '42')
      const [visible, setVisible] = React.useState(null)
      const [drawer, setDrawer] = React.useState(false)
      const [modal, setModal] = React.useState('')
      const [notice, announce] = React.useState(null)
      const [newTask, focusNew] = React.useState(0)
      const [preview, setPreview] = React.useState(null)
      const [uploads, setUploads] = React.useState({})
      const [timeoutMinutes, setTimeoutMinutes] = useDraft('timeout.' + botId)
      const [budget, setBudget] = useDraft('budget.' + botId)
      const [pins, savePins] = useDraft('pinned.' + botId)
      const [pinnedBots, savePinnedBots] = useDraft('pinned-bots')
      const [pausing, setPausing] = React.useState(false)
      const [processed, saveProcessed] = useDraft('processed')
      const done = React.useMemo(() => new Set(processed.split(',').filter(Boolean)), [processed])
      const [workspace, poll, workspaceError, syncedAt] = usePolling(
        botId && scope,
        (signal) =>
          apiGet(
            '/computer',
            { botId, includeMemories: 0, ...(adopted ? { remoteSessionId: adopted } : {}) },
            signal,
          ),
        (data) => (['running', 'rescheduling'].includes(taskStatus(data)) ? 1800 : 15000),
      )
      const [taskData, reloadTasks, taskError] = usePolling(
        botId,
        (signal) => apiAction('listTasks', { botId }, signal),
        () => 60000,
      )
      const bot = latestBot(selected, workspace?.bot)
      const taskId = adopted || workspace?.remoteSessionId || bot?.primarySessionId
      const status = taskStatus(workspace)
      const tasks = React.useMemo(
        () =>
          taskItems(
            (taskData?.tasks || []).map((t) => (t.id === taskId && status ? { ...t, status } : t)),
            pins,
          ),
        [taskData, pins, taskId, status],
      )
      const pending = mergeApprovals(dash, workspace)
      const missingApproval = status === 'needs_approval' && !workspace?.pendingApprovals?.length
      const counts = {
        inbox: pending.length + (dash?.inboxRuns || []).filter((r) => !done.has(r.id)).length,
        routines: dash?.routines?.filter((r) => r.agent?.id === botId).length,
      }
      const problem = dashError || workspaceError
      const warnings = [...(dash?.warnings || []), ...(workspace?.warnings || [])]
      const submitting = React.useRef(new Set()).current
      const [, repaint] = React.useReducer((i) => i + 1, 0)
      const sending = submitting.has(scope)
      const label = connectionLabel(dash, bot, workspace, problem, sending, online)
      const tone = connectionTone(dash, workspace, status, problem, online, bot)
      const compact = width < 740
      const view = !bot || section !== 'workspace' || (compact && mode === 'split') ? 'chat' : mode
      const overlay = view === 'desktop' || compact || (view === 'split' && width < 1000)
      const roster = overlay ? drawer : (visible ?? width >= 960)
      React.useEffect(() => {
        if (!overlay) setDrawer(false)
      }, [overlay])
      const retry = () => Promise.all([refresh(), poll(), reloadTasks()])
      function notify(type, text) {
        announce({ type, text })
      }
      React.useEffect(() => {
        if (notice?.type === 'ok') {
          const timer = setTimeout(() => announce(null), 4000)
          return () => clearTimeout(timer)
        }
      }, [notice])
      function show(name) {
        setDrawer(false)
        setModal(name)
      }
      const close = () => setModal('')
      function go(id, create = false) {
        selectSection(id)
        setDrawer(false)
        if (view === 'desktop') setMode('chat')
        focusNew(create ? Date.now() : 0)
      }
      function toggleComputer() {
        setMode(view === 'chat' ? (compact ? 'desktop' : 'split') : 'chat')
      }
      function resizeComputer() {
        setMode(view === 'desktop' ? 'split' : 'desktop')
      }
      function dismissComputer(e) {
        if (
          e.key !== 'Escape' ||
          e.defaultPrevented ||
          e.nativeEvent.isComposing ||
          view === 'chat' ||
          drawer ||
          modal ||
          document.querySelector('dialog[open]')
        )
          return
        e.preventDefault()
        e.stopPropagation()
        if (view === 'desktop' && !compact) resizeComputer()
        else toggleComputer()
        if (panel.current?.contains(e.target) || e.target.classList.contains('qb-sizer')) {
          root.current?.querySelector('.qb-computer-toggle')?.focus({ preventScroll: true })
        }
      }
      function toggleBotPin(targetBot) {
        if (!targetBot?.id) return
        const current = pinnedBots.split(',').filter(Boolean)
        const isPinned = current.includes(targetBot.id)
        const nextList = isPinned
          ? current.filter((id) => id !== targetBot.id)
          : [targetBot.id, ...current].slice(0, 50)
        savePinnedBots(nextList.join(','))
      }
      async function togglePause(targetBot) {
        if (!targetBot?.id || pausing) return
        const nextPaused = !targetBot.paused
        if (
          nextPaused &&
          !(await confirmAction(
            '暂停 ' + targetBot.name + '？',
            '暂停后仍可查看对话历史并保留输入草稿，进行中的任务与 7×24 定时跟进将同步暂停；随时可点击「恢复」继续工作。',
            '暂停 Bot',
          ))
        )
          return
        setPausing(true)
        try {
          const res = await apiAction(nextPaused ? 'pauseBot' : 'resumeBot', { botId: targetBot.id })
          setSubmitted({ scope, id: Date.now(), bot: res.bot })
          await retry()
          notify('ok', (nextPaused ? '已暂停 ' : '已恢复 ') + targetBot.name)
        } catch (err) {
          notify('err', err.message)
        } finally {
          setPausing(false)
        }
      }
      function choose(next) {
        setChoice(next.id)
        go('workspace')
        announce(null)
        if (next.id !== botId)
          selectQueue.current = selectQueue.current
            .then(() => apiAction('selectBot', { botId: next.id }))
            .catch((err) => notify('err', '默认 Bot 保存失败 · ' + err.message))
      }
      function openTask(id, owner = botId) {
        const target = owner === botId ? bot : bots.find((b) => b.id === owner)
        if (!target) return notify('err', '该 Bot 已不可用，请刷新列表')
        const value = target.primarySessionId === id ? null : id || null
        if (owner === botId) setTask(value)
        else {
          ui.writeDraft('active-task.' + owner, value)
          setChoice(owner)
        }
        go('workspace')
        announce(null)
        setPreview(null)
      }

      function locate(id) {
        go('workspace')
        requestAnimationFrame(() => {
          const target = root.current?.querySelector('[data-message-id="' + CSS.escape(id) + '"]')
          if (!target) return notify('err', '消息已更新，请重新查找')
          target.focus({ preventScroll: true })
          target.scrollIntoView({ block: 'start', inline: 'nearest' })
        })
      }
      function openFile(fileId) {
        setPreview({ scope, fileId })
        if (view === 'chat') toggleComputer()
        requestAnimationFrame(() => {
          if (panel.current) {
            panel.current.scrollTop = 0
            panel.current.querySelector('.qb-shots')?.focus({ preventScroll: true })
          }
        })
      }
      React.useEffect(() => {
        function shortcut(e) {
          if (
            e.key.toLowerCase() !== 'k' ||
            (!e.metaKey && !e.ctrlKey) ||
            e.isComposing ||
            e.altKey ||
            !root.current?.getClientRects().length ||
            document.querySelector('dialog[open]')
          )
            return
          if (!root.current.contains(e.target) && e.target !== document.body) return
          e.preventDefault()
          e.stopPropagation()
          show('quick')
        }
        document.addEventListener('keydown', shortcut, true)
        return () => document.removeEventListener('keydown', shortcut, true)
      }, [overlay])
      const context = {
        dash,
        bot,
        scope,
        workspace,
        taskId,
        adopted,
        status,
        label,
        syncedAt,
        problem,
        pending,
        missingApproval,
        notify,
        refresh,
        poll,
        retry,
        openTask,
        openFile,
        go,
        show,
        done,
        saveProcessed,
        tasks,
        taskError,
        reloadTasks,
        loading: !taskData && !taskError,
        pins,
        savePins,
        newTask,
        timeoutMinutes,
        setTimeoutMinutes,
        budget,
        setBudget,
        togglePause,
        pausing,
        files: uploads[scope] || [],
        setFiles: (list) => setUploads((prev) => ({ ...prev, [scope]: list })),
        sending,
        submitting,
        repaint,
        submitted: submitted?.scope === scope ? submitted.id : null,
        onSubmit: (sent) => setSubmitted({ scope, id: sent.userEventId || Date.now(), bot: sent.bot }),
      }
      const Page = activePanel.render
      const canDisplay = bot || activePanel.global
      return (
        <div
          ref={root}
          className="qb"
          data-testid="qoder-bots-studio-page"
          data-window-drag-controls=""
          lang="zh-CN"
          onKeyDown={dismissComputer}
        >
          <style>
            {css}
            {chatCss}
            {panelCss}
          </style>
          <Toolbar
            {...{ bot, panelId, toggleComputer, roster, label }}
            status={tone}
            view={section === 'workspace' ? view : ''}
            openMenu={() => (overlay ? setDrawer(!roster) : setVisible(!roster))}
            openSearch={() => show('quick')}
          />
          <div className="qb-body">
            {roster && (
              <Roster
                {...{ dash, bot, choose, go, show, label, taskId, openTask, taskError, overlay, Portal }}
                view={workspace}
                attention={counts.inbox}
                items={tasks}
                loading={context.loading}
                pinnedBots={pinnedBots}
                toggleBotPin={toggleBotPin}
                close={() => setDrawer(false)}
              />
            )}
            <div className="qb-sheet">
              {view !== 'desktop' && (
                <Navigation
                  panels={panels}
                  current={section}
                  go={go}
                  bot={bot}
                  counts={counts}
                  togglePause={togglePause}
                  pausing={pausing}
                  settings={() => show('settings')}
                />
              )}
              {(!online || problem || warnings.length > 0) && (
                <Notice error onRetry={retry}>
                  {!online
                    ? '当前网络已断开，恢复连接后将自动同步'
                    : problem
                      ? label === '凭证失效'
                        ? '凭证失效，请重新配置访问凭证或更新 QODER_PAT'
                        : '未能同步 · ' + problem
                      : warnings.join('、') + '加载失败'}{' '}
                  {syncedAt && '上次同步 ' + new Date(syncedAt).toLocaleTimeString()}
                  {label === '凭证失效' && (
                    <button type="button" onClick={() => show('auth')}>
                      配置凭证
                    </button>
                  )}
                  {adopted && <button type="button" onClick={() => openTask(null)}>返回主任务</button>}
                </Notice>
              )}
              {missingApproval && !problem && ['workspace', 'inbox'].includes(section) && (
                <div className="qb-notice" role="status">
                  <Icon name="ShieldCheck" />
                  <span>本机缺少审批详情。可在原客户端处理后重新同步，或在对话中停止本次执行。</span>
                  <Action onClick={retry}>重新同步</Action>
                </div>
              )}
              {notice && (
                <Notice error={notice.type === 'err'} onClose={() => announce(null)}>
                  {notice.text}
                </Notice>
              )}
              <div className="qb-content" data-layout={view}>
                <main
                  key={section}
                  data-testid="qoder-bots-center-stream"
                  aria-label={activePanel.label}
                  hidden={view === 'desktop'}
                >
                  {!dash ? (
                    <Blank title={problem ? '连接工作台失败' : '正在连接工作台…'} />
                  ) : !dash.configured ? (
                    <Blank
                      icon="KeyRound"
                      title="连接 Qoder Cloud"
                      action={
                        <div className="qb-row">
                          <a
                            className="qb-link-btn qb-primary"
                            data-testid="qoder-goto-pat-page-btn"
                            href={patConsoleUrl(dash?.baseURL)}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => show('auth')}
                          >
                            <Icon name="ExternalLink" size={15} />
                            前往 Qoder 生成令牌
                          </a>
                          <Action
                            icon="KeyRound"
                            data-testid="qoder-open-auth-modal-btn"
                            onClick={() => show('auth')}
                          >
                            填写已有令牌
                          </Action>
                          <Action icon="RefreshCw" onClick={retry}>
                            重新检查
                          </Action>
                        </div>
                      }
                    >
                      点击「前往 Qoder 生成令牌」创建并复制 Personal Access Token，切回窗口一键粘贴即可连接（也自动识别本机 QODER_PAT / QODER_PERSONAL_ACCESS_TOKEN）。
                    </Blank>
                  ) : canDisplay ? (
                    <Page key={activePanel.global ? section : botId} {...context} />
                  ) : (
                    <Blank
                      icon="Bot"
                      title="创建第一个 Bot"
                      action={
                        <Action className="qb-primary" icon="Plus" onClick={() => show('create')}>
                          创建 Bot
                        </Action>
                      }
                    >
                      选择模板后即可在云电脑上分配任务。
                    </Blank>
                  )}
                </main>
                {view === 'split' && <Divider split={Number(split)} setSplit={(v) => setSplit(String(v))} />}
                {view !== 'chat' && (
                  <Computer
                    key={scope}
                    {...context}
                    panel={panel}
                    panelId={panelId}
                    resizeComputer={compact ? undefined : resizeComputer}
                    width={view === 'split' ? Number(split) : 100}
                    selected={preview?.scope === scope ? preview.fileId : ''}
                    onSelect={(fileId) => setPreview({ scope, fileId })}
                  />
                )}
              </div>
            </div>
          </div>
          {modal === 'quick' && (
            <QuickFind
              {...{ panels, go, bots, bot, openTask, choose, show, Portal }}
              items={tasks}
              messages={workspace?.messages || []}
              locate={locate}
              togglePause={togglePause}
              toggleBotPin={toggleBotPin}
              pinnedBots={pinnedBots}
              configured={dash?.configured}
              onClose={close}
            />
          )}
          {modal === 'env' && (
            <Environment Portal={Portal} dash={dash} refresh={retry} useDraft={useDraft} notify={notify} onClose={close} />
          )}
          {modal === 'auth' && (
            <AuthDialog
              Portal={Portal}
              baseURL={dash?.baseURL}
              refresh={retry}
              notify={notify}
              onClose={close}
            />
          )}
          {['create', 'team', 'settings'].includes(modal) && (
            <BotDialog
              key={modal + botId}
              Portal={Portal}
              {...context}
              type={modal}
              onClose={close}
              onChange={async (next, reset) => {
                close()
                if (reset) setTask(null)
                await refresh()
                if (next !== undefined) {
                  setChoice(next?.id || '')
                  go('workspace')
                  if (reset) await Promise.all([poll(), reloadTasks()])
                } else await poll()
              }}
            />
          )}
        </div>
      )
    }
    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { en, zh }))
        const tBound = ctx.locale.bind(NS)

        ctx.slots.inject('main', () =>
          ctx.slots.register(
            {
              name: 'main',
              key: PANEL_ID,
              locale: NS,
            },
            BotsStudioApp,
          ),
        )

        ctx.slots.inject('sidebar.panellist', () =>
          ctx.slots.register(
            {
              name: 'sidebar.panellist',
              id: PANEL_ID,
              order: 15,
              locale: NS,
              label: () => tBound('navLabel'),
            },
            BotsNavIcon,
          ),
        )
      },
    }
  },
})
