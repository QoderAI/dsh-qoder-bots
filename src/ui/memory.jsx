import { diffLines } from 'diff'

import { formatDate } from './workbench.js'

export function memoryPanel(React, api, useDraft, usePolling, confirmAction, ui) {
  const { Action, RichText, Notice, SearchBox } = ui
  function HistoryVersion({ version, store, memory, saving, load }) {
    const [open, setOpen] = React.useState(false)
    const needsContent = !version.unavailable && version.content == null
    const [detail, retry, error] = usePolling(
      open && needsContent && version.id,
      (signal) => api('readMemoryVersion', { memoryStoreId: store, memoryId: memory, versionId: version.id }, signal),
      () => 0,
    )
    const content = version.content ?? detail?.content
    return (
      <details onToggle={(e) => setOpen(e.currentTarget.open)}>
        <summary>
          {new Date(version.time).toLocaleString()} · {version.session || version.source || '来源未知'}
        </summary>
        {error ? (
          <button type="button" onClick={retry}>版本正文加载失败，重试</button>
        ) : needsContent && !detail ? (
          <p role="status">正在读取版本正文…</p>
        ) : content == null ? (
          <p>此版本内容不可用</p>
        ) : (
          <>
            <pre>{content || '（空文件）'}</pre>
            <button type="button" disabled={saving} onClick={() => load(content)}>载入为草稿</button>
          </>
        )}
      </details>
    )
  }

  function Editor({ bot, store, entry, saved, notify, saving, setSaving }) {
    const mounted = React.useRef(true)
    React.useEffect(() => {
      mounted.current = true
      return () => {
        mounted.current = false
      }
    }, [])
    const fresh = !entry
    const key = 'memory.' + bot.id + '.' + store + '.' + (entry?.id || 'new')
    const [path, setPath] = useDraft(key + '.path', entry?.path || '')
    const entryKey = entry?.id ? (store || '') + ':' + entry.id : null
    const [detail, reload, error] = usePolling(
      entryKey,
      async (signal) =>
        entry.content != null
          ? entry
          : (await api('readMemory', { memoryStoreId: store, memoryId: entry.id }, signal)).entry,
      () => 0,
    )
    const [value, setValue, dirty] = useDraft(key, detail?.content || '')
    const [mode, setMode] = React.useState('编辑')
    const [version, setVersion] = useDraft(key + '.version')
    const [showVersions, toggleVersions] = React.useState(false)
    const [history, fetchHistory, historyError] = usePolling(
      showVersions && entryKey,
      (signal) => api('memoryVersions', { memoryStoreId: store, memoryId: entry.id }, signal),
      () => 0,
    )
    const [base, setBase] = useDraft(key + '.hash')
    const head = detail?.content_sha256 || entry?.content_sha256
    const edit = (text) => {
      if (!dirty) {
        if (head) setBase(head)
        if (detail?.version != null) setVersion(String(detail.version))
      }
      setValue(text)
    }
    const clear = () => {
      setBase(null)
      setVersion(null)
      setValue(null)
      setMode('编辑')
    }
    if (!fresh && !detail) return error ? <button onClick={reload}>读取失败，重试</button> : <p>读取中…</p>
    const conflict = !!(
      (base && head && base !== head) ||
      (version && detail?.version != null && Number(version) !== detail.version)
    )
    const save = async () => {
      if (saving || !path.trim() || !dirty || conflict) return
      const targetBotId = bot.id
      const targetPath = path.trim().replace(/^\/+/, '')
      setSaving(true)
      try {
        await api('writeMemory', {
          botId: targetBotId,
          path,
          content: value,
          createOnly: fresh,
          expectedStore: store,
          expectedVersion: version ? Number(version) : (detail?.version ?? entry?.version),
          expectedHash: base || head,
        })
        clear()
        setPath(null)
        if (mounted.current) await saved(targetPath)
        notify('ok', '记忆已保存')
      } catch (err) {
        notify('err', err.message)
      } finally {
        setSaving(false)
      }
    }
    return (
      <section
        className="qb-editor"
        onKeyDown={(e) => {
          if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
            e.preventDefault()
            void save()
          }
        }}
      >
        {conflict && <Notice error>云端版本有更新。先查看差异，再选择保留草稿或放弃。</Notice>}
        {conflict && (
          <div className="qb-row">
            <button onClick={() => setMode('差异')}>查看差异</button>
            <button
              disabled={saving}
              onClick={async () => {
                if (await confirmAction('保留本地草稿？', '保存时将用草稿替换当前云端内容。', '保留草稿')) {
                  setBase(head || null)
                  setVersion(detail.version == null ? null : String(detail.version))
                }
              }}
            >
              以当前版本为基础保留草稿
            </button>
          </div>
        )}
        <div className="qb-row">
          {fresh ? (
            <input
              aria-label="新记忆路径"
              placeholder="目录/文件名.md"
              value={path}
              onChange={(e) => setPath(e.target.value)}
              disabled={saving}
            />
          ) : (
            <b>
              {path} · v{detail.version ?? entry.version ?? '—'}
            </b>
          )}
          {!fresh && (
            <Action
              className="qb-quiet"
              icon="History"
              aria-expanded={showVersions}
              onClick={() => toggleVersions(!showVersions)}
            >
              历史版本
            </Action>
          )}
          {dirty && (
            <button
              disabled={saving}
              onClick={async () => {
                if (await confirmAction('放弃未保存的内容？', path)) {
                  clear()
                  setPath(null)
                  reload()
                }
              }}
            >
              放弃草稿
            </button>
          )}
          <button
            title="保存记忆 (⌘/Ctrl + S)"
            className="qb-primary"
            disabled={saving || !path.trim() || !dirty || conflict}
            onClick={save}
          >
            {saving ? '保存中…' : '保存记忆'}
          </button>
        </div>
        {showVersions && (
          <div>
            {historyError ? (
              <button onClick={fetchHistory}>版本加载失败，重试</button>
            ) : !history ? (
              '读取中…'
            ) : history.versions.length === 0 ? (
              '暂无版本'
            ) : (
              history.versions.map((v) => (
                <HistoryVersion
                  key={v.id}
                  version={v}
                  store={store}
                  memory={entry.id}
                  saving={saving}
                  load={async (content) => {
                    if (!dirty || (await confirmAction('替换当前草稿？', '保存后才会写入记忆库。')))
                      edit(content)
                  }}
                />
              ))
            )}
          </div>
        )}
        <div className="qb-tabs" role="group" aria-label="记忆视图">
          {['编辑', '预览', '差异'].map((m) => (
            <button key={m} aria-pressed={mode === m} onClick={() => setMode(m)}>
              {m}
            </button>
          ))}
        </div>
        {mode === '预览' ? (
          <div className="qb-memory-view">
            <RichText text={value || '还没有内容'} />
          </div>
        ) : mode === '差异' ? (
          <div className="qb-memory-view">
            {value === (detail?.content || '') ? (
              <small>与当前版本一致</small>
            ) : (
              <pre>
                {diffLines(detail?.content || '', value).map((d, i) => (
                  <span key={i} className={d.added ? 'qb-added' : d.removed ? 'qb-removed' : ''}>
                    {d.value}
                  </span>
                ))}
              </pre>
            )}
          </div>
        ) : (
          <textarea
            aria-label="记忆内容"
            data-testid="qoder-memory-editor-textarea"
            disabled={saving}
            value={value}
            onChange={(e) => edit(e.target.value)}
          />
        )}
        <div className="qb-between">
          <small>
            {dirty ? '未保存 · 草稿仅在本标签页保留' : fresh ? '新文件' : '已同步'} · {value.length} 字符 ·{' '}
            {formatDate(detail?.updated_at || entry?.updated_at)}
          </small>
          {!fresh && (
            <Action
              icon="Trash2"
              className="qb-quiet qb-danger"
              disabled={saving || dirty}
              onClick={async () => {
                if (
                  !(await confirmAction('删除记忆文件？', '「' + path + '」将从记忆库中删除。', '删除文件'))
                )
                  return
                setSaving(true)
                try {
                  await api('deleteMemory', {
                    botId: bot.id,
                    pathOrId: entry.id,
                    expectedStore: store,
                    expectedVersion: detail.version,
                    expectedHash: head,
                  })
                  clear()
                  if (mounted.current) await saved(null)
                  notify('ok', '已删除 ' + path)
                } catch (err) {
                  notify('err', err.message)
                } finally {
                  setSaving(false)
                }
              }}
            >
              删除文件
            </Action>
          )}
        </div>
      </section>
    )
  }
  return function Memory({ bot, notify, refresh }) {
    const mounted = React.useRef(true)
    React.useEffect(() => {
      mounted.current = true
      return () => {
        mounted.current = false
      }
    }, [])
    const [busy, setBusy, waiting] = ui.usePending('memory.' + bot.id)
    const [data, reload, error] = usePolling(
      waiting ? null : bot.id,
      (signal) => api('inspectMemories', { botId: bot.id }, signal),
      () => 0,
    )
    const [selected, select] = useDraft('selected-memory.' + bot.id, null)
    const [query, search] = React.useState('')
    const [preview, setPreview] = React.useState(null)
    const run = async (action, options = {}) => {
      setBusy(true)
      try {
        const res = await api(action, { botId: bot.id, ...options })
        if (!mounted.current) return
        if (action === 'previewDream') {
          setPreview({ ...res, paths: res.changes.map((c) => c.path) })
          return
        }
        setPreview(null)
        notify('ok', action === 'startDream' ? '整理已提交，完成后可预览差异' : '已更新记忆，请核对当前版本')
        await Promise.all([refresh(), reload()])
      } catch (err) {
        notify('err', err.message)
      } finally {
        setBusy(false)
      }
    }
    if (waiting) return <p role="status">正在同步记忆…</p>
    if (error) return <button onClick={reload}>{error} · 重试</button>
    if (!data) return <p>加载记忆…</p>
    const list = data.entries || []
    const file = selected === '' ? undefined : list.find((i) => i.path === selected) || list[0]
    const matches = list.filter((i) => i.path.toLowerCase().includes(query.trim().toLowerCase()))
    return (
      <div className="qb-page">
        <header className="qb-page-heading">
          <div>
            <h2>长期记忆</h2>
            <p>
              {bot.name} · {list.length} 个文件 · 跨任务持久记住偏好与上下文；点击「整理记忆」可自动从近期会话提炼要点
            </p>
          </div>
          <div className="qb-row">
            <Action label="刷新记忆库" icon="RefreshCw" disabled={busy} onClick={reload} />
            <button
              disabled={busy || !data.store}
              data-testid="qoder-start-dream-btn"
              onClick={() => run('startDream', { previewOnly: true })}
            >
              整理记忆
            </button>
            {data.bot.lastDreamId && (
              <button disabled={busy} onClick={() => run('previewDream')}>
                预览整理结果
              </button>
            )}
            {data.bot.previousMemoryStoreId && (
              <button
                disabled={busy}
                onClick={async () => {
                  if (await confirmAction('回滚记忆库', '将切换到上个快照，同时更新关联定时任务。'))
                    run('rollbackDream')
                }}
              >
                回滚快照
              </button>
            )}
          </div>
        </header>
        {preview && (
          <div>
            <p>记忆整理预览（快照 {preview.id}）· 勾选要采纳的变更后应用，未保存草稿保留在原库。</p>
            {preview.changes.map((c) => (
              <details key={c.path}>
                <summary>
                  <input
                    type="checkbox"
                    aria-label={'应用 ' + c.path}
                    checked={preview.paths.includes(c.path)}
                    onChange={(e) =>
                      setPreview({
                        ...preview,
                        paths: e.target.checked
                          ? [...preview.paths, c.path]
                          : preview.paths.filter((p) => p !== c.path),
                      })
                    }
                  />
                  {c.removed ? '删除' : c.added ? '新增' : '修改'} · {c.path}
                </summary>
                <pre>
                  {diffLines(c.before, c.after).map((d, i) => (
                    <span key={i} className={d.added ? 'qb-added' : d.removed ? 'qb-removed' : ''}>
                      {d.value}
                    </span>
                  ))}
                </pre>
              </details>
            ))}
            <button disabled={busy} onClick={() => setPreview(null)}>
              关闭
            </button>
            <button
              disabled={busy || !preview.paths.length}
              onClick={async () => {
                if (
                  await confirmAction(
                    '应用所选文件？',
                    '切换记忆库并更新关联定时任务。部分应用会创建新记忆库。',
                  )
                )
                  run('applyDream', { dreamId: preview.id, paths: preview.paths, revision: preview.revision })
              }}
            >
              应用 {preview.paths.length} 项
            </button>
          </div>
        )}
        <div className="qb-row qb-memory-filter">
          <SearchBox label="搜索记忆路径" placeholder="按目录或文件名搜索" value={query} onChange={search} />
          <select
            disabled={busy}
            aria-label="记忆文件"
            value={file?.path || ''}
            onChange={(e) => {
              select(e.target.value)
              search('')
            }}
          >
            <option value="">新建文件</option>
            {list
              .filter((i) => i === file || i.path.toLowerCase().includes(query.toLowerCase()))
              .map((i) => (
                <option key={i.id}>{i.path}</option>
              ))}
          </select>
          <Action
            icon="Plus"
            disabled={busy}
            onClick={() => {
              select('')
              search('')
            }}
          >
            新建
          </Action>
        </div>
        {query && (
          <div className="qb-row qb-memory-matches">
            {matches.length ? (
              matches.map((i) => (
                <button
                  key={i.id}
                  disabled={busy}
                  onClick={() => {
                    select(i.path)
                    search('')
                  }}
                >
                  {i.path}
                </button>
              ))
            ) : (
              <small>没有匹配的文件</small>
            )}
          </div>
        )}
        <Editor
          key={bot.id + ':' + (data.store?.id || '') + ':' + (file?.id || 'new') + ':' + (file?.content_sha256 || file?.version || '')}
          bot={bot}
          store={data.store?.id}
          entry={file}
          notify={notify}
          saving={busy}
          setSaving={setBusy}
          saved={async (p) => {
            select(p)
            await reload()
          }}
        />
      </div>
    )
  }
}
