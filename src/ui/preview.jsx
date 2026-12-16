import Papa from 'papaparse'
import { decorateTable, enlargeTable } from './output.jsx'
import { trapDialogTab } from './confirm.js'

import { fileKind, previewText } from './file-types.js'
const maxBytes = 1024 * 1024

export function makePreview(React, fileUrl, RichText) {
  function CsvPreview({ text, name }) {
    const table = React.useRef(null)
    const [copyLabel, setCopy] = React.useState('复制表格')
    const data = React.useMemo(
      () =>
        Papa.parse(text, {
          skipEmptyLines: true,
          delimiter: /\.tsv$/i.test(name) ? '\t' : ',',
          preview: 102,
        }),
      [text, name],
    )
    React.useLayoutEffect(() => {
      if (table.current) decorateTable(table.current)
    }, [data])
    if (data.errors.length || !data.data.length) return <small>无法解析表格，请下载原文件。</small>
    const [header, ...rows] = data.data
    return (
      <>
        <div className="qb-row">
          <small>
            {rows.length > 100 ? '仅显示前 100 行' : rows.length + ' 行数据'}
            {data.data.some((r) => r.length > 32) ? ' · 前 32 列' : ''}
          </small>
          <div className="qb-table-tools">
            <button
              type="button"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(table.current.innerText)
                  setCopy('已复制')
                } catch {
                  setCopy('请手动复制')
                }
              }}
            >
              {copyLabel}
            </button>
            <button type="button" onClick={() => enlargeTable(table.current)}>
              展开表格
            </button>
          </div>
        </div>
        <div className="qb-table-wrap" tabIndex={0} role="region" aria-label={name}>
          <table ref={table}>
            <thead>
              <tr>
                {header.slice(0, 32).map((v, i) => (
                  <th key={i}>{v}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.slice(0, 100).map((row, i) => (
                <tr key={i}>
                  {row.slice(0, 32).map((v, j) => (
                    <td key={j}>{v}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </>
    )
  }
  function FileBody({ item }) {
    const src = fileUrl(item.fileId, item.filename, true)
    const kind = fileKind(item.filename, item.contentType)
    const dialog = React.useRef(null)
    const [text, setText] = React.useState(null)
    const [error, fail] = React.useState(false)
    const [attempt, retry] = React.useReducer((n) => n + 1, 0)
    const large = item.size > maxBytes
    React.useEffect(() => {
      if (kind === 'image' || kind === 'download' || large) return
      const controller = new AbortController()
      const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(20000)])
      ;(async () => {
        const res = await fetch(src, { signal, credentials: 'same-origin' })
        if (!res.ok) throw Error('preview')
        if (Number(res.headers.get('content-length')) > maxBytes) {
          await res.body?.cancel()
          if (!controller.signal.aborted) fail('large')
          return
        }
        let content
        if (res.body?.getReader) {
          const reader = res.body.getReader()
          const chunks = []
          let bytes = 0
          for (;;) {
            const { done, value } = await reader.read()
            if (done) break
            bytes += value.byteLength
            if (bytes > maxBytes) {
              await reader.cancel()
              if (!controller.signal.aborted) fail('large')
              return
            }
            chunks.push(value)
          }
          content = await new Blob(chunks).text()
        } else {
          const data = await res.blob()
          if (data.size > maxBytes) {
            if (!controller.signal.aborted) fail('large')
            return
          }
          content = await data.text()
        }
        if (!controller.signal.aborted) setText(content)
      })().catch(() => {
        if (!controller.signal.aborted) fail(true)
      })
      return () => controller.abort()
    }, [src, attempt, large, kind])
    if (error === 'large') return <small>文件超过 1 MB，请下载查看。</small>
    if (error)
      return (
        <div role="alert">
          预览失败，请下载原文件或{' '}
          <button
            onClick={() => {
              fail(false)
              retry()
            }}
          >
            重试
          </button>
        </div>
      )
    if (kind === 'image')
      return (
        <>
          <button
            type="button"
            className="qb-frame"
            aria-label={item.isBrowserFrame ? '放大截图' : '放大图片'}
            onClick={() => dialog.current.showModal()}
          >
            <img
              data-testid={item.isBrowserFrame ? 'qoder-live-browser-frame' : 'qoder-image-preview'}
              src={src}
              alt={item.filename}
              onError={() => fail(true)}
            />
          </button>
          <dialog
            ref={dialog}
            data-window-drag-exclude=""
            aria-label="图片预览"
            onKeyDown={(e) => trapDialogTab(dialog.current, e)}
          >
            <button type="button" autoFocus onClick={() => dialog.current.close()}>
              关闭
            </button>
            <img alt={item.filename} src={src} />
          </dialog>
        </>
      )
    if (kind === 'download' || large)
      return <small>{large ? '文件超过 1 MB，' : '此格式暂不支持预览，'}请下载查看。</small>
    if (text === null) return <small role="status">读取文件中…</small>
    if (kind === 'table') return <CsvPreview text={text} name={item.filename} />
    if (!text) return <small>文件内容为空</small>
    const formatted = previewText(kind, text)
    const sample = formatted.slice(0, 32000)
    return (
      <>
        {formatted.length > sample.length && <small>仅显示前 32000 个字符，下载可查看全文。</small>}
        {kind === 'markdown' ? (
          <RichText text={sample} />
        ) : (
          <pre>
            {kind === 'diff'
              ? sample.split(/(?<=\n)/).map((line, i) => (
                  <span
                    key={i}
                    className={line.startsWith('+') ? 'qb-added' : line.startsWith('-') ? 'qb-removed' : ''}
                  >
                    {line}
                  </span>
                ))
              : sample}
          </pre>
        )}
      </>
    )
  }
  return function Preview({ artifacts, url, selected, onSelect }) {
    const items = [...artifacts].sort((a, b) => Date.parse(b.timestamp) - Date.parse(a.timestamp))
    const item = items.find((a) => a.fileId === selected) || items[0]
    if (!item && !url) return null
    const stamp = (f) => new Date(f.timestamp).toLocaleString()
    return (
      <section className="qb-shots" tabIndex={-1} aria-label="任务预览">
        {url && (item?.isBrowserFrame || !item) && <span title={url}>最近访问 · {url}</span>}
        {item ? (
          <>
            <div className="qb-row">
              <strong>
                {item.isBrowserFrame ? '浏览器截图' : '文件预览'} · {item.filename}
              </strong>
              <a download={item.filename} href={fileUrl(item.fileId, item.filename, false)}>
                下载
              </a>
            </div>
            <FileBody key={item.fileId} item={item} />
            <small>
              {stamp(item)}
              {item.isBrowserFrame ? ' · 静态截图' : ''}
            </small>
            {items.length > 1 && (
              <select
                aria-label="历史截图与文件"
                value={item.fileId === items[0].fileId && !selected ? '' : item.fileId}
                onChange={(e) => onSelect(e.target.value)}
              >
                <option value="">跟随最新产物</option>
                {items.map((f) => (
                  <option key={f.fileId} value={f.fileId}>
                    {f.filename} · {stamp(f)}
                  </option>
                ))}
              </select>
            )}
          </>
        ) : (
          <small>尚未收到截图</small>
        )}
      </section>
    )
  }
}
