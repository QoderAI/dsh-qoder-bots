import { getNovncRfb } from 'virtual:novnc-lazy'
import { apiAction, fileUrl } from './api.js'

const STATUS_POLL_MS = 3000
const KEEPALIVE_INTERVAL_MS = 60000
const MAX_RECONNECT_ATTEMPTS = 5

function reconnectDelayMs(attempt) {
  return Math.min(1000 * 2 ** Math.max(0, attempt - 1), 5000)
}

function sanitizeHostLabel(name) {
  const cleaned = String(name || 'cloud-computer')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, '-')
    .replace(/^-+|-+$/g, '')
  return (cleaned || 'cloud-computer').slice(0, 28)
}

export function makeLiveScreen(React, { Icon }) {
  return function LiveScreen({ workspace, bot, label, problem, events }) {
    const screenRef = React.useRef(null)
    const rfbRef = React.useRef(null)
    const reconnectCountRef = React.useRef(0)

    const comp = workspace?.computer
    const env = workspace?.environment
    const remoteSession = workspace?.remoteSession
    const remoteSessionId = workspace?.remoteSessionId || ''
    const liveStreamSupported = Boolean(workspace?.liveStreamSupported)
    const propDirectTakeover = workspace?.directTakeoverUrl || ''
    const consoleUrl = workspace?.takeoverUrl || ''
    const sessionStatus = remoteSession?.status || comp?.status || 'idle'
    const isRunning = sessionStatus === 'running' || sessionStatus === 'rescheduling' || label === '执行中'
    const isApproval = sessionStatus === 'needs_approval' || label === '待审批'
    const isTerminated = sessionStatus === 'terminated'

    const [liveMode, setLiveMode] = React.useState(propDirectTakeover ? 'takeover' : 'terminal')
    const [takeoverUrl, setTakeoverUrl] = React.useState(propDirectTakeover)
    const [liveTarget, setLiveTarget] = React.useState(null)
    const [vncState, setVncState] = React.useState('idle') // idle | checking | connecting | reconnecting | connected | disconnected | unavailable | error
    const [controlling, setControlling] = React.useState(false)
    const [scaleMode, setScaleMode] = React.useState('fit')
    const [fallbackView, setFallbackView] = React.useState('auto') // auto | frame | terminal
    const [frameSize, setFrameSize] = React.useState(null)
    const [probeNonce, bumpProbe] = React.useReducer((n) => n + 1, 0)

    const latestFrame = React.useMemo(
      () => comp?.latestBrowserFrame || (comp?.artifacts || []).find((a) => a.isBrowserFrame) || null,
      [comp],
    )

    // Sync direct metadata takeover URL immediately when workspace changes.
    React.useEffect(() => {
      reconnectCountRef.current = 0
      setControlling(false)
      setFrameSize(null)
      setFallbackView('auto')
      if (propDirectTakeover) {
        setTakeoverUrl(propDirectTakeover)
        setLiveMode('takeover')
        setLiveTarget(null)
        setVncState('idle')
      } else {
        setTakeoverUrl('')
        setLiveMode('terminal')
        setLiveTarget(null)
        setVncState('idle')
      }
    }, [remoteSessionId, propDirectTakeover])

    // Probe backend VNC / DesktopGateway / BYOC takeover readiness when supported.
    React.useEffect(() => {
      if (propDirectTakeover) return
      if (!liveStreamSupported || !remoteSessionId || problem || isTerminated) return
      if (liveTarget?.wsUrl) return

      let disposed = false
      let timer
      const controller = new AbortController()

      const probe = async () => {
        if (disposed) return
        if (reconnectCountRef.current === 0) {
          setVncState((cur) => (cur === 'idle' ? 'checking' : cur))
        }
        try {
          const res = await apiAction(
            'browserLiveStatus',
            { remoteSessionId, ...(bot?.id ? { botId: bot.id } : {}) },
            controller.signal,
          )
          if (disposed) return
          if (res.status === 'ready' && res.mode === 'takeover' && res.takeoverUrl) {
            setTakeoverUrl(res.takeoverUrl)
            setLiveMode('takeover')
            setVncState('connected')
            return
          }
          if (res.status === 'ready' && res.wsUrl) {
            setLiveMode('vnc')
            setLiveTarget({
              wsUrl: res.wsUrl,
              directGateway: Boolean(res.directGateway),
            })
            setVncState('connecting')
            return
          }
          if (res.status === 'not_started') {
            setVncState('idle')
            if (isRunning) {
              timer = setTimeout(probe, STATUS_POLL_MS)
            }
            return
          }
          // unavailable or terminated -> stop probing this session and stay cleanly in viewport mode
          setVncState('unavailable')
        } catch {
          if (!disposed) {
            setVncState((cur) => (cur === 'reconnecting' ? 'error' : 'idle'))
          }
        }
      }

      void probe()
      return () => {
        disposed = true
        controller.abort()
        if (timer) clearTimeout(timer)
      }
    }, [
      propDirectTakeover,
      liveStreamSupported,
      remoteSessionId,
      bot?.id,
      problem,
      isTerminated,
      isRunning,
      liveTarget?.wsUrl,
      probeNonce,
    ])

    // Re-probe when new browser/tool events arrive on an active session that hadn't started its desktop yet.
    const eventCount = events?.length || 0
    React.useEffect(() => {
      if (!liveStreamSupported || !remoteSessionId || propDirectTakeover || liveTarget?.wsUrl || isTerminated) return
      if (isRunning && eventCount > 0 && vncState === 'idle') {
        bumpProbe()
      }
    }, [eventCount, isRunning, liveStreamSupported, remoteSessionId, propDirectTakeover, liveTarget?.wsUrl, isTerminated, vncState])

    // Connect @novnc/novnc RFB canvas when a live VNC WebSocket URL is minted.
    React.useEffect(() => {
      if (liveMode !== 'vnc' || !liveTarget?.wsUrl || !screenRef.current) return
      let disposed = false
      let reconnectTimer
      let rfb
      let sizeObserver

      const scheduleReconnect = () => {
        if (disposed) return
        const nextAttempt = reconnectCountRef.current + 1
        reconnectCountRef.current = nextAttempt
        if (nextAttempt > MAX_RECONNECT_ATTEMPTS) {
          setVncState('error')
          return
        }
        setVncState('reconnecting')
        reconnectTimer = setTimeout(() => {
          if (disposed) return
          // Mint a fresh single-use proxy ticket or short-lived DesktopGateway JWT.
          setLiveTarget(null)
          bumpProbe()
        }, reconnectDelayMs(nextAttempt))
      }

      try {
        const RFB = getNovncRfb()
        const before = new Set(screenRef.current.querySelectorAll('canvas'))
        rfb = new RFB(screenRef.current, liveTarget.wsUrl, {})
        rfb.viewOnly = !controlling
        rfb.scaleViewport = true
        rfb.resizeSession = false
        rfb.qualityLevel = 6
        rfb.compressionLevel = 2
        rfbRef.current = rfb

        const canvas = Array.from(screenRef.current.querySelectorAll('canvas')).find((c) => !before.has(c))
        if (canvas && typeof MutationObserver !== 'undefined') {
          const syncSize = () => {
            if (!disposed && canvas.width > 0 && canvas.height > 0) {
              setFrameSize((prev) =>
                prev && prev.w === canvas.width && prev.h === canvas.height
                  ? prev
                  : { w: canvas.width, h: canvas.height },
              )
            }
          }
          sizeObserver = new MutationObserver(syncSize)
          sizeObserver.observe(canvas, { attributes: true, attributeFilter: ['width', 'height'] })
          syncSize()
        }
      } catch {
        scheduleReconnect()
        return () => {
          disposed = true
          if (sizeObserver) sizeObserver.disconnect()
          if (reconnectTimer) clearTimeout(reconnectTimer)
        }
      }

      const onConnect = () => {
        if (disposed) return
        reconnectCountRef.current = 0
        setVncState('connected')
      }
      const onDisconnect = () => {
        if (disposed) return
        scheduleReconnect()
      }
      rfb.addEventListener('connect', onConnect)
      rfb.addEventListener('disconnect', onDisconnect)

      return () => {
        disposed = true
        rfb.removeEventListener('connect', onConnect)
        rfb.removeEventListener('disconnect', onDisconnect)
        if (sizeObserver) sizeObserver.disconnect()
        if (reconnectTimer) clearTimeout(reconnectTimer)
        try {
          rfb.disconnect()
        } catch {
          /* ignore */
        }
        rfbRef.current = null
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [liveMode, liveTarget?.wsUrl])

    // Flip viewOnly <-> interactive takeover live without reconnecting VNC.
    React.useEffect(() => {
      if (rfbRef.current) {
        try {
          rfbRef.current.viewOnly = !controlling
          if (controlling && typeof rfbRef.current.focus === 'function') {
            rfbRef.current.focus()
          }
        } catch {
          /* ignore */
        }
      }
    }, [controlling])

    // Renew shared Cloud Computer idle lease while directly viewing DesktopGateway VNC.
    React.useEffect(() => {
      if (liveMode !== 'vnc' || vncState !== 'connected' || !liveTarget?.directGateway || !remoteSessionId) return
      const timer = setInterval(() => {
        void apiAction('keepaliveBrowserLive', {
          remoteSessionId,
          ...(bot?.id ? { botId: bot.id } : {}),
        }).catch(() => {})
      }, KEEPALIVE_INTERVAL_MS)
      return () => clearInterval(timer)
    }, [liveMode, vncState, liveTarget?.directGateway, remoteSessionId, bot?.id])

    const vncActive = liveMode === 'vnc' && Boolean(liveTarget?.wsUrl || vncState === 'reconnecting' || vncState === 'error')
    const takeoverActive = liveMode === 'takeover' && Boolean(takeoverUrl)
    const frameActive =
      !vncActive &&
      !takeoverActive &&
      Boolean(latestFrame) &&
      (fallbackView === 'frame' || (fallbackView === 'auto' && Boolean(latestFrame)))
    const showPopoutLink =
      !problem &&
      consoleUrl.startsWith('https://') &&
      (Boolean(takeoverUrl) || (bot?.browserEnabled !== false && Boolean(remoteSessionId) && !isTerminated))

    const ledTone =
      (vncActive && vncState === 'connected') || takeoverActive
        ? controlling || takeoverActive
          ? 'control'
          : 'live'
        : isApproval
          ? 'warn'
          : isRunning
            ? 'running'
            : 'idle'

    const titleText = takeoverActive
      ? '云电脑实时桌面 · 可直接操作'
      : vncActive
        ? vncState === 'connected'
          ? '云电脑实时桌面 · ' + (controlling ? '人工接管中' : '观看中')
          : vncState === 'reconnecting'
            ? '云电脑实时桌面 · 自动重连中…'
            : vncState === 'error'
              ? '云电脑实时桌面 · 连接中断'
              : '云电脑实时桌面 · 连接中…'
        : frameActive
          ? '云电脑画面视口 · ' + (label || '最新回传帧')
          : comp?.currentBrowserUrl
            ? '云电脑浏览器视口 · ' + (label || '就绪')
            : '云电脑实时视口 · ' + (label || '就绪')

    const hostLabel = sanitizeHostLabel(env?.name)
    const recentSteps = React.useMemo(() => (events || []).slice(0, 5).reverse(), [events])

    return (
      <section className="qb-screen" data-testid="qoder-computer-screen" aria-label="云电脑实时视口">
        <div className="qb-screen-bar">
          <div className="qb-screen-title">
            <span className="qb-screen-led" data-tone={ledTone} aria-hidden="true" />
            <strong>{titleText}</strong>
          </div>
          <div className="qb-screen-tools">
            {!vncActive && !takeoverActive && latestFrame && (
              <button
                type="button"
                data-testid="qoder-screen-mode-btn"
                onClick={() => setFallbackView(frameActive ? 'terminal' : 'frame')}
                title={frameActive ? '切换查看云电脑实时终端执行记录' : '切换查看最新云端浏览器画面'}
              >
                {frameActive ? '看终端' : '看画面'}
              </button>
            )}
            {vncActive && vncState === 'connected' && (
              <>
                <button
                  type="button"
                  data-testid="qoder-vnc-scale-btn"
                  onClick={() => setScaleMode((m) => (m === 'fit' ? 'width' : 'fit'))}
                  title={scaleMode === 'fit' ? '切换为按宽度铺满并可上下滚动' : '切换为完整适应视口窗口'}
                >
                  {scaleMode === 'fit' ? '适应宽度' : '适应窗口'}
                </button>
                <button
                  type="button"
                  data-testid="qoder-vnc-control-btn"
                  data-controlling={controlling ? 'true' : 'false'}
                  aria-pressed={controlling}
                  onClick={() => setControlling((c) => !c)}
                  title={
                    controlling
                      ? '交还键鼠控制权，回到只读观看模式'
                      : '在当前面板原地接管云电脑桌面，可直接点击或输入（无需打开新页面）'
                  }
                >
                  {controlling ? '交还控制' : '人工接管'}
                </button>
              </>
            )}
            {vncActive && (vncState === 'error' || vncState === 'disconnected') && (
              <button
                type="button"
                data-testid="qoder-vnc-reconnect-btn"
                onClick={() => {
                  reconnectCountRef.current = 0
                  setLiveTarget(null)
                  setVncState('connecting')
                  bumpProbe()
                }}
              >
                重连桌面
              </button>
            )}
            {showPopoutLink && (
              <a
                data-testid="qoder-take-control-btn"
                target="_blank"
                href={takeoverUrl || consoleUrl}
                rel="noreferrer"
                title="在 Qoder 控制台新标签页打开实时云电脑桌面并人工接管"
              >
                {vncActive || takeoverActive ? '新窗口' : '控制台接管'} <Icon name="ExternalLink" size={12} />
              </a>
            )}
          </div>
        </div>

        {comp?.currentBrowserUrl && !vncActive && !takeoverActive && (
          <div className="qb-screen-url" title={comp.currentBrowserUrl}>
            <Icon name="Globe" size={13} />
            <span>{comp.currentBrowserUrl}</span>
          </div>
        )}

        {takeoverActive ? (
          <div className="qb-screen-stage" data-mode="takeover">
            <iframe
              data-testid="qoder-inline-takeover-frame"
              src={takeoverUrl}
              title="云电脑实时接管画面"
              allow="clipboard-read; clipboard-write"
            />
          </div>
        ) : vncActive ? (
          <div className="qb-screen-stage" data-mode="vnc" data-scale={scaleMode}>
            <div
              ref={screenRef}
              data-testid="qoder-live-vnc-screen"
              className="qb-vnc-canvas"
              style={
                scaleMode === 'width' && frameSize
                  ? { aspectRatio: `${frameSize.w} / ${frameSize.h}`, height: 'auto' }
                  : undefined
              }
            />
            {vncState !== 'connected' && (
              <div className="qb-screen-overlay" role="status">
                <span>
                  {vncState === 'error'
                    ? '实时桌面连接中断，请点击右上角「重连桌面」'
                    : vncState === 'reconnecting'
                      ? '正在重连云电脑实时桌面…'
                      : '正在连接云电脑实时桌面…'}
                </span>
              </div>
            )}
          </div>
        ) : frameActive ? (
          <div className="qb-screen-stage" data-mode="frame" data-testid="qoder-screen-browser-frame">
            <img
              src={fileUrl(latestFrame.fileId, latestFrame.filename, true)}
              alt={latestFrame.filename || '云电脑浏览器画面'}
            />
          </div>
        ) : (
          <div className="qb-screen-terminal" data-testid="qoder-terminal-screen">
            {recentSteps.length > 0 ? (
              <ul className="qb-term-lines" aria-label="最近执行指令">
                {recentSteps.map((step, idx) => {
                  const stepState = step.status || (isRunning && idx === recentSteps.length - 1 ? 'running' : 'done')
                  const snippet = (step.detail || '').replace(/\s+/g, ' ').trim()
                  return (
                    <li key={step.id || idx} className="qb-term-line" data-step-state={stepState}>
                      <div className="qb-term-cmd">
                        <span className="qb-term-prompt">root@{hostLabel}:~#</span>
                        <code>{step.title}</code>
                        <span className="qb-term-badge">
                          {stepState === 'running' ? '执行中' : stepState === 'error' ? '异常' : '完成'}
                        </span>
                      </div>
                      {snippet && (
                        <div className="qb-term-out">
                          {snippet.length > 140 ? snippet.slice(0, 137) + '…' : snippet}
                        </div>
                      )}
                    </li>
                  )
                })}
              </ul>
            ) : (
              <div className="qb-term-empty">
                <div className="qb-term-cmd">
                  <span className="qb-term-prompt">root@{hostLabel}:~#</span>
                  <code>{isRunning ? 'waiting-for-first-step…' : '# standby'}</code>
                </div>
                <p>
                  {!env && !remoteSession
                    ? '尚未绑定云电脑环境，点击上方「选择云电脑」或发送消息自动分配托管云电脑。'
                    : isTerminated
                      ? '当前任务会话已结束，历史事件与交付产物已在下方保留。'
                      : '托管云电脑已就绪；任务启动后将在此原地展示实时桌面（支持一键人工接管）与终端执行画面。'}
                </p>
              </div>
            )}
          </div>
        )}
      </section>
    )
  }
}
