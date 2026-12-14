import { apiAction } from './api.js'
import { confirmAction } from './confirm.js'
import { formatDate, statusText } from './workbench.js'
import { nextRuns } from '../schedule.ts'

const presets = [
  ['0 9 * * 1-5', '周一至周五 09:00'],
  ['0 9 * * *', '每天 09:00'],
  ['0 */4 * * *', '每 4 小时'],
  ['manual', '仅手动触发'],
  ['custom', '自定义 Cron'],
]
const zones = [
  ...new Set([
    'UTC',
    'Asia/Shanghai',
    Intl.DateTimeFormat().resolvedOptions().timeZone,
    ...(Intl.supportedValuesOf?.('timeZone') || []),
  ]),
]
export function routinePanel(React, { Action, Blank, Notice, useDraft, usePending }) {
  function Schedule({ bot, notify, refresh }) {
    const [name, rename] = useDraft('routine-name.' + bot.id),
      [prompt, edit] = useDraft('routine-text.' + bot.id)
    const [preset, setPreset] = useDraft('routine-preset.' + bot.id, presets[0][0]),
      [custom, setCustom] = useDraft('routine-cron.' + bot.id, presets[0][0])
    const [zone, setZone] = useDraft(
      'routine-zone.' + bot.id,
      Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Shanghai',
    )
    const [busy, setBusy] = usePending('schedule.' + bot.id),
      [error, fail] = React.useState('')
    const expression = preset === 'manual' ? undefined : preset === 'custom' ? custom.trim() : preset
    const [minute, tick] = React.useState(() => Math.floor(Date.now() / 60000))
    React.useEffect(() => {
      const update = () => tick(Math.floor(Date.now() / 60000))
      const timer = setTimeout(update, 60010 - (Date.now() % 60000))
      document.addEventListener('visibilitychange', update)
      return () => {
        clearTimeout(timer)
        document.removeEventListener('visibilitychange', update)
      }
    }, [minute])
    const preview = React.useMemo(() => {
      if (expression === undefined) return {}
      try {
        return { runs: nextRuns(expression, zone).map((d) => formatDate(d.toISOString(), zone)) }
      } catch (err) {
        const limits = {
          minute: '分钟应为 0–59',
          hour: '小时应为 0–23',
          day: '日期应为 1–31',
          month: '月份应为 1–12',
          dayOfWeek: '星期应为 0–7',
        }
        const field = /Invalid value for (\w+)/.exec(err.message)?.[1]
        return {
          error:
            limits[field] ||
            (err.message.includes('此表达式')
              ? err.message
              : '请输入有效的五段 Cron，依次为分、时、日、月、星期。步长需大于 0。'),
        }
      }
    }, [expression, zone, minute])
    const defaultName = '定时巡检-' + bot.name
    const submit = async (e) => {
      e.preventDefault()
      if (!prompt.trim() || busy || preview.error) return
      const title = name.trim() || defaultName
      const form = e.currentTarget
      setBusy(true)
      fail('')
      try {
        await apiAction('createRoutine', {
          botId: bot.id,
          name: title,
          taskPrompt: prompt.trim(),
          cronExpression: expression,
          timezone: expression ? zone : undefined,
        })
        rename(null)
        edit(null)
        notify('ok', '已创建「' + title + '」')
        await refresh()
      } catch (err) {
        if (form.isConnected) fail(err.message)
        else notify('err', bot.name + ' 创建定时任务失败 · ' + err.message)
      } finally {
        setBusy(false)
      }
    }
    return (
      <form onSubmit={submit} className="qb-schedule" aria-label="新建定时任务" aria-busy={busy}>
        <fieldset disabled={busy}>
          <div className="qb-fields">
            <label>
              任务名称
              <input
                placeholder={'留空使用 ' + defaultName}
                maxLength={256}
                value={name}
                onChange={(e) => rename(e.target.value)}
              />
            </label>
            <label>
              执行频率
              <select value={preset} onChange={(e) => setPreset(e.target.value)}>
                {presets.map(([id, text]) => (
                  <option key={id} value={id}>
                    {text}
                  </option>
                ))}
              </select>
            </label>
            {preset !== 'manual' && (
              <label>
                时区
                <select value={zone} onChange={(e) => setZone(e.target.value)}>
                  {zones.map((z) => (
                    <option key={z}>{z}</option>
                  ))}
                </select>
              </label>
            )}
          </div>
          {preset === 'custom' && (
            <label className="qb-field">
              Cron 表达式
              <input
                required
                maxLength={160}
                aria-invalid={!!preview.error}
                placeholder="分 时 日 月 星期"
                value={custom}
                onChange={(e) => setCustom(e.target.value)}
              />
            </label>
          )}
          {preview.error ? (
            <Notice error>{preview.error}</Notice>
          ) : (
            preview.runs && (
              <small role="status">
                预计执行时间（{zone}） · {preview.runs.join('、')}
              </small>
            )
          )}
          <label className="qb-field">
            任务指令
            <textarea
              rows={3}
              value={prompt}
              onChange={(e) => edit(e.target.value)}
              placeholder="写明数据来源、检查范围和需要交付的报告。"
              required
            />
          </label>
          <div className="qb-between">
            <small>云端运行会消耗 Credits。关闭本机后，已启用的计划仍会执行。</small>
            <button className="qb-primary" disabled={!prompt.trim() || !!preview.error}>
              {busy ? '创建中…' : '创建定时任务'}
            </button>
          </div>
          {error && <Notice error>{error}</Notice>}
        </fieldset>
      </form>
    )
  }
  function Routine({ dep, runs, notify, refresh }) {
    const [busy, setBusy] = usePending('routine.' + dep.id)
    const schedule = dep.schedule
    const recent = runs
      .filter((r) => r.deployment_id === dep.id)
      .sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at))
    const failures = recent.findIndex((r) => !r.error)
    const paused = dep.status === 'paused'
    const control = async (op) => {
      if (busy) return
      if (
        op === 'archive' &&
        !(await confirmAction('归档定时任务？', '「' + dep.name + '」会从列表移除，后续不再执行。', '归档'))
      )
        return
      if (
        op === 'run' &&
        !(await confirmAction(
          '立即运行？',
          '「' + dep.name + '」将额外执行一次，会产生云端用量。',
          '立即运行',
        ))
      )
        return
      setBusy(true)
      try {
        await apiAction('controlRoutine', { deploymentId: dep.id, op })
        notify(
          'ok',
          { run: '已请求运行', archive: '已归档', pause: '已暂停', unpause: '已恢复' }[op] + ' · ' + dep.name,
        )
        await refresh()
      } catch (err) {
        notify('err', err.message)
      } finally {
        setBusy(false)
      }
    }
    return (
      <article className="qb-report">
        <div className="qb-between">
          <strong>{dep.name}</strong>
          <span className="qb-dot" data-state={dep.status}>
            {statusText[dep.status] || dep.status}
          </span>
        </div>
        <small>
          {schedule
            ? schedule.expression +
              ' · ' +
              schedule.timezone +
              ' · ' +
              (paused ? '已暂停' : '下次 ' + formatDate(schedule.upcoming_runs_at?.[0], schedule.timezone))
            : '只在手动触发时运行'}
        </small>
        {recent.length > 0 && (
          <small>
            上次 {formatDate(recent[0].created_at, schedule?.timezone)} ·{' '}
            {recent[0].error
              ? '近期连续启动失败 ' + (failures < 0 ? recent.length : failures) + ' 次'
              : '已触发'}
          </small>
        )}
        <div className="qb-row">
          <Action disabled={busy} icon="Play" onClick={() => control('run')}>
            立即运行
          </Action>
          <Action
            icon={paused ? 'Play' : 'Pause'}
            disabled={busy}
            onClick={() => control(paused ? 'unpause' : 'pause')}
          >
            {paused ? '恢复' : '暂停'}
          </Action>
          <Action icon="Archive" className="qb-quiet" disabled={busy} onClick={() => control('archive')}>
            归档
          </Action>
        </div>
      </article>
    )
  }
  return function Routines(ctx) {
    const [all, showAll] = React.useState(false)
    const items = (ctx.dash.routines || []).filter((r) => all || r.agent?.id === ctx.bot.id)
    return (
      <div className="qb-page">
        <header className="qb-page-heading">
          <div>
            <h2>定时任务</h2>
            <p>为 {ctx.bot.name} 新建计划，运行结果可在收件箱查看。</p>
          </div>
          <Action icon="Inbox" onClick={() => ctx.go('inbox')}>
            查看报告
          </Action>
        </header>
        <Schedule {...ctx} />
        <div className="qb-between">
          <h3>已创建的任务 · {items.length}</h3>
          <select
            aria-label="定时任务范围"
            value={all ? 'all' : 'active'}
            onChange={(e) => showAll(e.target.value === 'all')}
          >
            <option value="active">当前 Bot</option>
            <option value="all">全部 Bot</option>
          </select>
        </div>
        {items.length ? (
          <div>
            {items.map((dep) => (
              <div key={dep.id}>
                {all && (
                  <small>{ctx.dash.bots.find((b) => b.id === dep.agent?.id)?.name || dep.agent?.id}</small>
                )}
                <Routine
                  dep={dep}
                  runs={ctx.dash.inboxRuns || []}
                  notify={ctx.notify}
                  refresh={ctx.refresh}
                />
              </div>
            ))}
          </div>
        ) : (
          <Blank icon="CalendarClock" title="还没有定时任务" />
        )}
      </div>
    )
  }
}
