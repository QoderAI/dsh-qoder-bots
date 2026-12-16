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
      filteredThreads = threads.filter((t) => matches(t.agent?.name, t.id, t.task, t.result)),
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
        {((tab === 'events' && events.length > 10) ||
          (tab === 'workers' && threads.length > 3) ||
          (tab === 'artifacts' && files.length > 5) ||
          query) && (
          <SearchBox
            label={
              tab === 'events'
                ? '查找事件或工具参数'
                : tab === 'workers'
                  ? '查找协作成员、任务或结果'
                  : '查找产物'
            }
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
            query && !filteredThreads.length ? (
              <small>没有匹配的成员记录</small>
            ) : (
              <div className="qb-workers">
                {filteredThreads.map((t) => {
                  const preview = (t.result || t.task || '').replace(/[*_`#>]+/g, '').replace(/\s+/g, ' ').trim()
                  return (
                    <details
                      key={t.id}
                      className="qb-worker"
                      data-testid={'qoder-worker-card-' + t.id}
                      open={threads.length <= 3 || t.status === 'running' || undefined}
                    >
                      <summary>
                        <span className="qb-worker-head">
                          <strong>{t.agent?.name || '协作成员'}</strong>
                          <small>· {t.id.slice(-6)}</small>
                          <span className="qb-dot" data-state={t.status}>
                            {statusText[t.status] || t.status || '状态未知'}
                          </span>
                        </span>
                        {preview && (
                          <small className="qb-worker-preview">
                            {t.result ? '结果 · ' : '任务 · '}
                            {preview.length > 120 ? preview.slice(0, 117) + '…' : preview}
                          </small>
                        )}
                      </summary>
                      <div className="qb-worker-body">
                        <div className="qb-worker-section">
                          <small>分派任务</small>
                          <p>{t.task || '尚未记录分派指令'}</p>
                        </div>
                        <div className="qb-worker-section">
                          <small>执行结果</small>
                          {t.result ? (
                            <RichText text={t.result} />
                          ) : (
                            <p className="qb-muted">
                              {t.status === 'running'
                                ? '成员正在并行执行中，完成后将自动在此汇总结果…'
                                : '暂无汇报内容'}
                            </p>
                          )}
                        </div>
                      </div>
                    </details>
                  )
                })}
              </div>
            )
          ) : (
            <Blank icon="Users" title="暂无协作子线程">
              当协作组或 Bot 拆解目标并并行分派给组内成员时，各成员的具体任务与执行结果会显示在这里。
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
