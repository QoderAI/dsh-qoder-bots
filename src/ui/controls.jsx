import * as icons from './icons.js'
import { groupEnvironments } from './status.js'
import { apiAction } from './api.js'
import { confirmAction } from './confirm.js'

const templates = {
  'web-operator': ['网页操作', 'Globe'],
  'code-reviewer': ['代码评审', 'ShieldCheck'],
  'general-coder': ['编程助手', 'Code'],
  'field-monitor': ['信息巡检', 'Radio'],
  'deep-researcher': ['深度研究', 'BookOpen'],
  'data-analyst': ['数据分析', 'ChartNoAxesColumn'],
  'incident-commander': ['故障响应', 'Terminal'],
  'structured-extractor': ['信息提取', 'ScanText'],
}
export const templateLabel = (id) => templates[id]?.[0] || id
export const botIcon = (bot) =>
  bot?.isTeam ? 'Users' : templates[bot?.templateId]?.[1] || (bot?.browserEnabled ? 'Globe' : 'Bot')
export function controls(React) {
  function Icon({ name, size = 16 }) {
    return (
      <svg
        aria-hidden="true"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {(icons[name] || icons.Bot).map(([tag, attrs], i) => React.createElement(tag, { key: i, ...attrs }))}
      </svg>
    )
  }
  function Action({ icon, label, children, className = '', ...props }) {
    return (
      <button
        type="button"
        title={label}
        aria-label={label}
        className={(children ? '' : 'qb-icon ') + className}
        {...props}
      >
        {icon && <Icon name={icon} />}
        {children}
      </button>
    )
  }
  function Dialog({ title, children, onClose, busy = false, className = '', Portal, ...props }) {
    const ref = React.useRef(null),
      heading = React.useId()
    React.useLayoutEffect(() => {
      const el = ref.current
      el.showModal()
      el.querySelector('[data-initial]')?.focus()
      return () => el.close()
    }, [])
    const dialog = (
      <dialog
        ref={ref}
        data-window-drag-exclude=""
        aria-labelledby={heading}
        className={'qb-modal ' + className}
        onCancel={(e) => {
          e.preventDefault()
          if (!busy) onClose()
        }}
        {...props}
      >
        <header>
          <h2 id={heading}>{title}</h2>
          <Action icon="X" label="关闭" disabled={busy} onClick={onClose} />
        </header>
        {children}
      </dialog>
    )
    if (!Portal) return dialog
    // Keep the workbench theme when DSH renders the modal outside the panel.
    return (
      <Portal>
        <div className="qb qb-portal" lang="zh-CN">{dialog}</div>
      </Portal>
    )
  }
  function Notice({ error, children, onRetry, onClose, ...props }) {
    return (
      <div className={'qb-notice' + (error ? ' qb-error' : '')} role={error ? 'alert' : 'status'} {...props}>
        <Icon name={error ? 'CircleAlert' : 'Check'} />
        <span>{children}</span>
        {onRetry && (
          <button type="button" onClick={onRetry}>
            重试
          </button>
        )}
        {onClose && <Action label="关闭提示" icon="X" onClick={onClose} />}
      </div>
    )
  }
  function Blank({ icon = 'Inbox', title, children, action }) {
    return (
      <div className="qb-blank">
        <Icon name={icon} size={30} />
        <strong>{title}</strong>
        {children && <p>{children}</p>}
        {action}
      </div>
    )
  }
  function SearchBox({ label, value, onChange, placeholder = label, ...props }) {
    return (
      <label className="qb-search">
        <Icon name="Search" />
        <input
          type="search"
          aria-label={label}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          {...props}
        />
      </label>
    )
  }
  function Environment({ Portal, dash, onClose, refresh, useDraft, notify }) {
    const [query, search] = React.useState(''),
      [busy, setBusy] = React.useState(false),
      [error, setError] = React.useState('')
    const [recent, remember] = useDraft('recent-env')
    const current = dash.activeSelection?.environmentId
    const groups = groupEnvironments(dash.environments || [], current, recent.split(','), query)
    const choose = async (id) => {
      if (
        !id &&
        !(await confirmAction(
          '开通云电脑？',
          '运行时会消耗 Qoder Credits。空闲一小时后休眠，新任务将使用这台云电脑。',
          '开通',
        ))
      )
        return
      setBusy(true)
      setError('')
      try {
        const res = id
          ? await apiAction('selectEnv', { environmentId: id })
          : await apiAction('provisionCloudComputer', { name: 'dsh-bots-cloud-computer' })
        remember(
          [...new Set([id || res.environment.id, ...recent.split(',')])]
            .filter(Boolean)
            .slice(0, 6)
            .join(','),
        )
        await refresh()
        onClose()
        notify('ok', '已更新新任务使用的默认云电脑')
      } catch (err) {
        setError(err.message)
      } finally {
        setBusy(false)
      }
    }
    return (
      <Dialog Portal={Portal} title="选择云电脑" onClose={onClose} busy={busy}>
        <div className="qb-modal-body">
          <p>仅影响之后创建的任务。已绑定专用环境的 Bot 继续使用其指定环境。</p>
          <SearchBox
            label="查找云电脑"
            placeholder="搜索名称或 ID"
            value={query}
            onChange={search}
            data-initial=""
          />
          {error && <Notice error>{error}</Notice>}
          <div className="qb-env-list">
            {groups.map(([label, items]) => (
              <section key={label}>
                <h3>{label}</h3>
                {items.map((e) => (
                  <button
                    key={e.id}
                    disabled={busy}
                    onClick={() => choose(e.id)}
                    aria-pressed={current === e.id}
                  >
                    <Icon name="Cloud" />
                    <span>
                      {e.name}
                      <small>
                        {e.config?.runtime_mode === 'shared' ? '持久' : '会话'} · {e.id}
                      </small>
                    </span>
                    {current === e.id && <Icon name="Check" />}
                  </button>
                ))}
              </section>
            ))}
            {!groups.length && <Blank title={query ? '没有匹配的云电脑' : '还没有云电脑'} icon="Cloud" />}
          </div>
        </div>
        <footer>
          <Action
            data-testid="qoder-provision-cloud-computer-btn"
            icon="Plus"
            disabled={busy}
            onClick={() => choose(null)}
          >
            开通云电脑
          </Action>
        </footer>
      </Dialog>
    )
  }
  return { Icon, Action, Dialog, Notice, Blank, SearchBox, Environment }
}
