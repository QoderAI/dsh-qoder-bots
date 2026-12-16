import { renderMarkdown } from './markdown.js'
import { trapDialogTab } from './confirm.js'
export function decorateTable(table) {
  for (const cell of table.querySelectorAll('td')) {
    if (/^[+−-]?[¥￥$€]?[\d,.]+(?:%|元)?$/.test(cell.textContent.trim())) cell.classList.add('qb-number')
  }
  for (const header of table.querySelectorAll('thead th')) {
    header.scope = 'col'
    const first = table.tBodies[0]?.rows[0]?.cells[header.cellIndex]
    if (first?.classList.contains('qb-number')) header.classList.add('qb-number')
  }
}

export function enlargeTable(table) {
  const dialog = document.createElement('dialog')
  dialog.className = 'qb-wide'
  dialog.setAttribute('data-window-drag-exclude', '')
  dialog.setAttribute('aria-label', '表格预览')
  dialog.addEventListener('keydown', (e) => trapDialogTab(dialog, e))
  const close = document.createElement('button')
  close.textContent = '关闭'
  close.onclick = () => dialog.close()
  dialog.onclose = () => dialog.remove()
  const region = table.parentElement.cloneNode(false)
  region.append(table.cloneNode(true))
  dialog.append(close, region)
  table.closest('.qb').append(dialog)
  dialog.showModal()
}

export function outputComponents(React) {
  const RichText = React.memo(function RichText({ text }) {
    const ref = React.useRef(null)
    const html = React.useMemo(() => renderMarkdown(text), [text])
    React.useLayoutEffect(() => {
      const buttons = []
      for (const code of ref.current.querySelectorAll('pre > code')) {
        const copy = document.createElement('button')
        copy.textContent = '复制'
        copy.onclick = async () => {
          try {
            await navigator.clipboard.writeText(code.textContent)
            copy.textContent = '已复制'
          } catch {
            copy.textContent = '无法复制，请手动选择'
          }
        }
        code.before(copy)
        buttons.push(copy)
        if (code.classList.contains('language-diff')) {
          code.replaceChildren(
            ...code.textContent.split(/(?<=\n)/).map((line) => {
              const span = document.createElement('span')
              span.textContent = line
              span.className = line.startsWith('+') ? 'qb-added' : line.startsWith('-') ? 'qb-removed' : ''
              return span
            }),
          )
        }
      }
      for (const table of ref.current.querySelectorAll('table')) {
        decorateTable(table)
        const bar = document.createElement('div')
        bar.className = 'qb-table-tools'
        const expand = document.createElement('button')
        expand.textContent = '展开表格'
        expand.onclick = () => enlargeTable(table)
        const copy = document.createElement('button')
        copy.textContent = '复制表格'
        copy.onclick = async () => {
          try {
            await navigator.clipboard.writeText(table.innerText)
            copy.textContent = '已复制'
          } catch {
            copy.textContent = '请手动复制'
          }
        }
        bar.append(copy, expand)
        table.parentElement.before(bar)
        buttons.push(bar)
      }
      return () => buttons.forEach((b) => b.remove())
    }, [html])
    return <div ref={ref} className="qb-rich" dangerouslySetInnerHTML={{ __html: html }} />
  })
  return { RichText }
}

export function encodeFiles(files) {
  return Promise.all(
    files.map(
      (file) =>
        new Promise((resolve, reject) => {
          const reader = new FileReader()
          reader.onload = () =>
            resolve({ name: file.name, type: file.type, data: reader.result.split(',')[1] })
          reader.onerror = () => reject(new Error('无法读取 ' + file.name))
          reader.readAsDataURL(file)
        }),
    ),
  )
}
