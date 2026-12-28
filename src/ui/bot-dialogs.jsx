import { apiAction } from './api.js'
import { archiveBotWarningText, availableName } from './workbench.js'
import { confirmAction } from './confirm.js'
import { templateLabel, botIcon } from './controls.jsx'

function initial(bot) {
  return {
    name: bot?.name || '',
    description: bot?.description || '',
    model: bot?.model || '',
    browserEnabled: bot?.browserEnabled ?? true,
    approvalMode: bot?.approvalMode || 'gated',
    skillIds: bot?.skillIds || [],
    vaultIds: bot?.vaultIds || [],
    dedicatedEnvId: bot?.dedicatedEnvId || '',
  }
}
export function botDialogs(React, { Icon, Action, Dialog, Notice }) {
  function ResourceList({ title, items, selected, onChange }) {
    if (!items.length && !selected.length) return null
    const missing = selected
      .filter((id) => !items.some((i) => i.id === id))
      .map((id) => ({ id, title: id + '（当前不可见）' }))
    return (
      <details className="qb-resource">
        <summary>
          {title} · 已选 {selected.length}
        </summary>
        <div className="qb-choices">
          {[...items, ...missing].map(({ id, title }) => (
            <label key={id}>
              <input
                type="checkbox"
                checked={selected.includes(id)}
                onChange={(e) =>
                  onChange(e.target.checked ? [...selected, id] : selected.filter((v) => v !== id))
                }
              />
              <span>{title}</span>
            </label>
          ))}
        </div>
      </details>
    )
  }
  return function BotDialog({ type, dash, bot, notify, onClose, onChange, tasks, status, adopted, Portal }) {
    const editing = type === 'settings',
      team = type === 'team'
    const [original] = React.useState(() => (editing ? bot : null))
    const [form, set] = React.useState(() => initial(original))
    const [members, pick] = React.useState([])
    const [tpl, select] = React.useState('web-operator')
    const template = dash.templates?.find((t) => t.id === tpl)
    const base = team ? 'dsh-super-squad' : template?.defaultName || 'dsh-bot-' + tpl
    const suggested = editing ? '' : availableName(base, dash.bots || [])
    const name = form.name.trim() || suggested
    const duplicate = dash.bots?.some(
      (b) => b.id !== original?.id && b.name.toLowerCase() === name.toLowerCase(),
    )
    const submitting = React.useRef(false)
    const [busy, setBusy] = React.useState(false),
      [error, fail] = React.useState('')
    const change = (field, value) => set((prev) => ({ ...prev, [field]: value }))
    const before = initial(original)
    const patch = Object.fromEntries(
      Object.entries(form).filter(([key, value]) => JSON.stringify(before[key]) !== JSON.stringify(value)),
    )
    const modified = Object.keys(patch).length > 0
    const enabled = editing
      ? modified && form.name.trim() && (!original?.model || form.model.trim())
      : team
        ? members.length > 0
        : !!template
    const active = (t) => ['running', 'rescheduling', 'needs_approval'].includes(t)
    const primaryBusy =
      (!adopted && active(status)) || tasks.some((t) => t.id === bot?.primarySessionId && active(t.status))
    const anyBusy = primaryBusy || active(status) || tasks.some((t) => active(t.status))
    const submit = async (e) => {
      e.preventDefault()
      if (!dash.configured || !enabled || busy || submitting.current || duplicate) return
      if (
        editing &&
        patch.approvalMode === 'auto' &&
        !(await confirmAction('关闭敏感操作审批？', '之后的敏感操作将由 Bot 自动执行。', '改为自动执行'))
      )
        return
      submitting.current = true
      setBusy(true)
      fail('')
      try {
        let next
        if (editing) {
          await apiAction('updateBot', { botId: original.id, expectedVersion: original.version, ...patch })
        } else if (team) {
          next = (
            await apiAction('createTeam', {
              name,
              description: form.description.trim() || undefined,
              ...(form.model.trim() ? { model: form.model.trim() } : {}),
              members,
            })
          ).team
        } else {
          const { model: rawModel, ...restForm } = form
          next = (
            await apiAction('createBot', {
              ...restForm,
              ...(rawModel.trim() ? { model: rawModel.trim() } : {}),
              name,
              description: form.description.trim() || undefined,
              templateId: tpl,
              defaultRuntime: 'cloud',
            })
          ).bot
        }
        await onChange(next)
        notify('ok', editing ? '设置已保存' : '已创建 ' + next.name)
      } catch (err) {
        fail(err.message)
      } finally {
        submitting.current = false
        setBusy(false)
      }
    }
    const destructive = async (reset) => {
      if (
        busy ||
        !(await confirmAction(
          reset ? '重置主任务？' : '归档 ' + original.name + '？',
          reset
            ? '当前主会话将被归档，未保存的工作可能丢失；独立任务和长期记忆不受影响。重置后新开启的主任务将按实际运行消耗 Qoder Credits。'
            : archiveBotWarningText(
                original,
                dash.bots,
                dash.environments,
                dash.activeSelection?.environmentId,
              ),
          reset ? '重置主任务' : '归档 Bot',
        ))
      )
        return
      setBusy(true)
      fail('')
      try {
        await apiAction(reset ? 'openBotComputer' : 'archiveBot', { botId: original.id, reset })
        await onChange(reset ? original : null, true)
        notify('ok', reset ? '已重置主任务，长期记忆已保留' : '已归档 ' + original.name)
      } catch (err) {
        fail(err.message)
      } finally {
        setBusy(false)
      }
    }
    return (
      <Dialog
        className="qb-bot-dialog"
        Portal={Portal}
        data-testid={
          editing ? 'qoder-bot-settings-modal' : team ? 'qoder-create-team-modal' : 'qoder-create-bot-modal'
        }
        title={editing ? 'Bot 设置' : team ? '组建协作组' : '新建 Bot'}
        busy={busy}
        onClose={onClose}
      >
        <form onSubmit={submit}>
          <div className="qb-modal-body">
            <fieldset disabled={busy}>
              {!editing && !team && (
                <div className="qb-field">
                  <span>选择模板</span>
                  <div className="qb-templates">
                    {dash.templates?.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        data-testid={'qoder-tpl-' + t.id}
                        aria-pressed={tpl === t.id}
                        onClick={() => select(t.id)}
                      >
                        <Icon name={botIcon({ templateId: t.id })} />
                        {templateLabel(t.id)}
                      </button>
                    ))}
                  </div>
                  <small>{template?.description || '暂无可用模板，请刷新工作台。'}</small>
                </div>
              )}
              <div className="qb-fields">
                <label>
                  {team ? '协作组名称' : 'Bot 名称'}
                  <input
                    data-initial=""
                    data-testid={team ? 'qoder-team-name-input' : 'qoder-create-name-input'}
                    value={form.name}
                    maxLength={64}
                    required={editing}
                    aria-invalid={!!duplicate}
                    onChange={(e) => {
                      fail('')
                      change('name', e.target.value)
                    }}
                    placeholder={editing ? '输入名称' : '留空使用 ' + suggested}
                  />
                </label>
                {dash.models?.length > 0 ? (
                  <label>
                    模型
                    <select
                      data-testid="qoder-bot-model-select"
                      value={form.model}
                      onChange={(e) => change('model', e.target.value)}
                    >
                      {!editing && <option value="">Auto（按任务自动路由，推荐）</option>}
                      {editing &&
                        form.model &&
                        form.model !== 'auto' &&
                        !dash.models.some((m) => m.id === form.model) && (
                          <option value={form.model}>{form.model}（当前）</option>
                        )}
                      {editing && !dash.models.some((m) => m.id === 'auto') && (
                        <option value="auto">Auto（按任务自动路由，推荐）</option>
                      )}
                      {dash.models
                        .filter((m) => editing || m.id !== 'auto')
                        .map((m) => (
                          <option key={m.id} value={m.id}>
                            {m.id === 'auto'
                              ? 'Auto（按任务自动路由，推荐）'
                              : m.display_name && m.display_name !== m.id
                                ? m.display_name + ' (' + m.id + ')'
                                : m.id}
                          </option>
                        ))}
                    </select>
                  </label>
                ) : (
                  editing && (
                    <label>
                      模型 ID
                      <input
                        value={form.model}
                        onChange={(e) => change('model', e.target.value)}
                        placeholder="默认 Auto（自动选模）"
                      />
                    </label>
                  )
                )}
              </div>
              {duplicate && <Notice error>名称已被使用，请换一个名称或打开现有 Bot。</Notice>}
              <label className="qb-field">
                职责说明
                <textarea
                  value={form.description}
                  rows={2}
                  onChange={(e) => change('description', e.target.value)}
                  placeholder={editing || team ? '描述分工或用途（可选）' : template?.description}
                />
              </label>
              {team ? (
                <>
                  <p className="qb-help">
                    协作组由一名「统筹负责人」自动拆解目标、并行分派给所选成员执行并汇总结论。适合「代码评审 + 安全检查」「多源检索 + 报告撰写」等复合任务。
                  </p>
                  <ResourceList
                    title="已有 Bot"
                    items={dash.bots.filter((b) => !b.isTeam).map((b) => ({ id: b.id, title: b.name }))}
                    selected={members.filter((id) => dash.bots.some((b) => b.id === id))}
                    onChange={(ids) =>
                      pick([...ids, ...members.filter((id) => !dash.bots.some((b) => b.id === id))])
                    }
                  />
                  <div className="qb-field">
                    成员模板
                    <div className="qb-choices">
                      {dash.templates?.map((t) => (
                        <label key={t.id}>
                          <input
                            type="checkbox"
                            checked={members.includes(t.id)}
                            onChange={(e) =>
                              pick(
                                e.target.checked ? [...members, t.id] : members.filter((id) => id !== t.id),
                              )
                            }
                          />
                          {templateLabel(t.id)}
                        </label>
                      ))}
                    </div>
                    <small>已选 {members.length} 个成员，至少需要 1 个。</small>
                  </div>
                </>
              ) : (
                <>
                  {!original?.isTeam && (
                    <section className="qb-switches">
                      <label data-testid="qoder-create-gated-toggle">
                        <input
                          type="checkbox"
                          checked={form.approvalMode === 'gated'}
                          onChange={(e) => change('approvalMode', e.target.checked ? 'gated' : 'auto')}
                        />
                        <span>
                          敏感操作需审批
                          <small>
                            {form.approvalMode === 'gated'
                              ? '收到请求后，在对话或收件箱中处理。'
                              : '敏感操作将自动执行。'}
                          </small>
                        </span>
                      </label>
                      <label>
                        <input
                          type="checkbox"
                          checked={form.browserEnabled}
                          onChange={(e) => change('browserEnabled', e.target.checked)}
                        />
                        <span>
                          启用云端浏览器<small>允许 Bot 浏览网页、获取内容并交付截图。</small>
                        </span>
                      </label>
                    </section>
                  )}
                  {editing && (
                    <label className="qb-field">
                      专用环境
                      <select
                        value={form.dedicatedEnvId}
                        onChange={(e) => change('dedicatedEnvId', e.target.value)}
                      >
                        <option value="">跟随工作台默认环境</option>
                        {form.dedicatedEnvId &&
                          !dash.environments?.some((e) => e.id === form.dedicatedEnvId) && (
                            <option value={form.dedicatedEnvId}>{form.dedicatedEnvId}（不可用）</option>
                          )}
                        {dash.environments?.map((e) => (
                          <option key={e.id} value={e.id}>
                            {e.name} · {e.id.slice(-6)}
                          </option>
                        ))}
                      </select>
                      <small>环境和凭证库变更仅影响之后创建的会话。</small>
                    </label>
                  )}
                  <ResourceList
                    title="技能"
                    items={(dash.skills || []).map((s) => ({ id: s.id, title: s.display_title || s.id }))}
                    selected={form.skillIds}
                    onChange={(ids) => change('skillIds', ids)}
                  />
                  <ResourceList
                    title="凭证库"
                    items={(dash.vaults || []).map((v) => ({ id: v.id, title: v.display_name || v.id }))}
                    selected={form.vaultIds}
                    onChange={(ids) => change('vaultIds', ids)}
                  />
                </>
              )}
              {editing && (
                <details className="qb-danger-zone">
                  <summary>重置与归档</summary>
                  <p className="qb-help">
                    {anyBusy
                      ? '请先等待相关任务结束。'
                      : '重置会归档主会话，保留记忆。归档会将 Bot 移出工作台。'}
                  </p>
                  <div className="qb-row">
                    <Action icon="RefreshCw" disabled={primaryBusy} onClick={() => destructive(true)}>
                      重置主任务
                    </Action>
                    <Action
                      icon="Archive"
                      className="qb-danger"
                      disabled={anyBusy}
                      onClick={() => destructive(false)}
                    >
                      归档 Bot
                    </Action>
                  </div>
                </details>
              )}
            </fieldset>
          </div>
          {!dash.configured && (
            <Notice error data-testid="qoder-modal-unconfigured-warning">请先配置 QODER_PAT 并重启服务。</Notice>
          )}
          {error && <Notice error data-testid="qoder-modal-error">{error}</Notice>}
          <footer>
            <button type="button" disabled={busy} onClick={onClose}>
              取消
            </button>
            <button
              type="submit"
              className="qb-primary"
              data-testid={
                editing ? 'qoder-save-bot' : team ? 'qoder-submit-create-team' : 'qoder-submit-create-bot'
              }
              disabled={!dash.configured || busy || !enabled || duplicate}
            >
              {busy ? '正在提交…' : editing ? '保存设置' : team ? '组建协作组' : '创建 Bot'}
            </button>
          </footer>
        </form>
      </Dialog>
    )
  }
}
