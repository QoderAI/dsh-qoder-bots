import { fileUrl, formatTimeAgo } from './api.js'
import { conversationComponents } from './conversation.jsx'
import { makePreview } from './preview.jsx'
import { statusText } from './workbench.js'
export function computerPanel(React, { Icon, Action, RichText, Blank, SearchBox }) {
  const Preview = makePreview(React, fileUrl, RichText)
  const { ActivityList } = conversationComponents(React)
  function Divider({ split, setSplit }) {
    const change = (n) => setSplit(Math.min(65, Math.max(32, Math.round(n))))
    return (
      <div
        className="qb-sizer"
        tabIndex={0}
        role="separator"
        aria-label="调整云电脑宽度"
        aria-orientation="vertical"
        aria-valuemin={32}
        aria-valuemax={65}
        aria-valuenow={split}
        onDoubleClick={() => change(42)}
        title="拖动调整宽度，双击恢复默认"
        onKeyDown={(e) => {
          const values = { ArrowLeft: split + 2, ArrowRight: split - 2, Home: 32, End: 65 }
          if (Object.hasOwn(values, e.key)) {
            e.preventDefault()
            change(values[e.key])
          }
        }}
        onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
        onPointerMove={(e) => {
          if (!e.currentTarget.hasPointerCapture(e.pointerId)) return
          const box = e.currentTarget.parentElement.getBoundingClientRect()
          change((100 * (box.right - e.clientX)) / box.width)
        }}
      />
    )
  }
  function Computer({
    workspace,
    problem,
    label,
    openFile,
    panel,
    panelId,
    width,
    selected,
    onSelect,
    bot,
    show,
    resizeComputer,
  }) {
    const [tab, pick] = React.useState('events'),
      [query, search] = React.useState('')
    const comp = workspace?.computer,
      env = workspace?.environment,
      files = comp?.artifacts || [],
      threads = workspace?.threads || []
    const events = React.useMemo(
      () =>
        comp?.activities?.length
          ? comp.activities
          : (workspace?.messages || [])
              .flatMap((m) => (m.steps || []).map((s) => ({ ...s, timestamp: s.timestamp || m.timestamp })))
              .reverse(),
      [workspace],
    )
    const url = workspace?.takeoverUrl
    const matches = (...values) => values.some((v) => v?.toLowerCase().includes(query.toLowerCase().trim()))
    const filtered = events.filter((e) => matches(e.title, e.detail)),
      artifacts = files.filter((a) => matches(a.filename))
    return (
      <aside
        ref={panel}
        id={panelId}
        aria-label="云电脑"
        className="qb-computer"
        data-testid="qoder-live-computer-panel"
        style={{ width: width === 100 ? '100%' : 'clamp(300px,' + width + '%,100% - 382px)' }}
      >
        <div className="qb-computer-head">
          <Icon name="Cloud" size={18} />
          <strong title={env?.name}>{env?.name || '云电脑'}</strong>
          {!problem && url?.startsWith('https://') && (
            <a
              data-testid="qoder-take-control-btn"
              target="_blank"
              href={url}
              rel="noreferrer"
              title="在新标签页打开，任务继续运行"
            >
              外部接管 <Icon name="ExternalLink" size={13} />
            </a>
          )}
          {resizeComputer && (
            <Action
              data-testid="qoder-resize-computer"
              icon={width === 100 ? 'Minimize2' : 'Maximize2'}
              label={width === 100 ? '恢复并排显示' : '放大云电脑'}
              onClick={resizeComputer}
            />
          )}
          <small>
            {width === 100 && workspace?.remoteSession?.title && workspace.remoteSession.title + ' · '}
            {label}
            {env?.config?.idle_timeout_seconds > 0 &&
              ' · 闲置 ' + Math.round(env.config.idle_timeout_seconds / 60) + ' 分钟后休眠'}
            {label === '执行中' && url && ' · 接管不会暂停任务'}
          </small>
          {!env && !workspace?.remoteSession && bot && (
            <Action onClick={() => show('env')}>选择云电脑</Action>
          )}
        </div>
        <Preview artifacts={files} selected={selected} onSelect={onSelect} url={comp?.currentBrowserUrl} />
        <div className="qb-tabs" role="group" aria-label="云电脑详情">
          {[
            ['events', '事件', events.length],
            ['workers', '子线程', threads.length],
            ['artifacts', '产物', files.length],
          ].map(([id, name, total]) => (
            <button
              key={id}
              aria-pressed={tab === id}
              onClick={() => {
                search('')
                pick(id)
              }}
            >
              {name} ({total})
            </button>
          ))}
        </div>
        {((tab === 'events' && events.length > 10) || (tab === 'artifacts' && files.length > 5) || query) && (
          <SearchBox
            label={tab === 'events' ? '查找事件或工具参数' : '查找产物'}
            value={query}
            onChange={search}
          />
        )}
        {tab === 'events' &&
          (query && !filtered.length ? (
            <small>没有匹配的事件</small>
          ) : (
            <ActivityList activities={filtered} formatTime={formatTimeAgo} />
          ))}
        {tab === 'workers' &&
          (threads.length ? (
            threads.map((t) => (
              <div key={t.id} className="qb-between">
                <span>
                  {t.agent?.name || '子线程'}
                  <small> · {t.id.slice(-6)}</small>
                </span>
                <span className="qb-dot" data-state={t.status}>
                  {statusText[t.status] || t.status || '状态未知'}
                </span>
              </div>
            ))
          ) : (
            <Blank icon="Users" title="暂无子线程">
              Bot 分派的子任务会显示在这里。
            </Blank>
          ))}
        {tab === 'artifacts' && (
          <div className="qb-files">
            {!artifacts.length && <small>{query ? '没有匹配的文件' : '尚未交付文件'}</small>}
            {artifacts.map((a) => (
              <div key={a.fileId} className="qb-file-row">
                <button onClick={() => openFile(a.fileId)}>
                  <Icon name="File" />
                  {a.filename}
                </button>
                <a download={a.filename} href={fileUrl(a.fileId, a.filename, false)}>
                  下载
                </a>
              </div>
            ))}
          </div>
        )}
      </aside>
    )
  }
  return { Computer, Divider }
}
