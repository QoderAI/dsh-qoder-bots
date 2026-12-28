import { apiAction, fileUrl, formatTimeAgo } from './api.js'
import { encodeFiles } from './output.jsx'
import { messageInput } from './message-input.jsx'
import { conversationComponents } from './conversation.jsx'
import { botIcon } from './controls.jsx'
import { credits, formatQuoteText } from './workbench.js'

const displayMessage = (text) =>
  text.replace(/\n附件路径 \/mnt\/session\/uploads\/file_[a-z0-9_]+-([^\n/]+)(?=\n|$)/gi, '\n附件 · $1')
const suggestions = (bot) =>
  bot.isTeam
    ? [
        ['分配任务', '把当前目标拆成可并行执行的子任务，列出负责人和预期交付物，等我确认。'],
        ['汇总进度', '汇总每个成员的任务进度，标出需要我决定的问题。'],
      ]
    : bot.browserEnabled
      ? [
          ['检查网页', '请核对标题和站内链接，交付首屏截图并汇报检查结果。页面地址为 '],
          ['整理网页内容', '请整理目标页面的核心内容和来源，按主题列成表格。页面地址为 '],
        ]
      : [
          ['查看工作环境', '列出当前云电脑中可用的工具和工作目录。'],
          ['整理附件', '读取我上传的附件，归纳关键数据并以表格汇总，标记需要复核的地方。'],
        ]
export function chatPanel(React, { Icon, Action, Blank, RichText, Approval, useDraft }) {
  const { MessageList, StepChain, Progress } = conversationComponents(React)
  const MessageInput = messageInput(React, Icon, displayMessage)
  function Intro({ bot, fill, go }) {
    return (
      <div className="qb-intro">
        <Icon name={botIcon(bot)} size={30} />
        <h2>{bot.name}</h2>
        <p>{bot.description || '描述要完成的任务，也可以先添加要处理的文件。'}</p>
        <div>
          {suggestions(bot).map(([label, text], i) => (
            <button key={i} data-testid={'qoder-starter-prompt-' + i} onClick={() => fill(text)}>
              <Icon name={i ? 'FileText' : botIcon(bot)} />
              <span>{label}</span>
              <Icon name="CornerDownLeft" size={14} />
            </button>
          ))}
          <button onClick={() => go('tasks')}>
            <Icon name="History" />
            <span>继续之前的任务</span>
            <Icon name="ChevronRight" size={14} />
          </button>
        </div>
      </div>
    )
  }
  function Message({ msg, bot, bots, openFile, openTask, fill, notify }) {
    const articleRef = React.useRef(null)
    const mine = msg.role === 'user',
      text = mine ? displayMessage(msg.text || '') : msg.text || ''
    const handoffs = (msg.steps || []).filter((s) => s.kind === 'handoff' && s.handoffTargetBot)
    const copy = async () => {
      try {
        await navigator.clipboard.writeText(text)
        notify('ok', '已复制消息')
      } catch {
        notify('err', '复制失败，请手动选择文字')
      }
    }
    const quoteOrEdit = () => {
      if (mine) {
        fill(text)
        return
      }
      let selectedSnippet = ''
      const sel = typeof window !== 'undefined' && window.getSelection ? window.getSelection() : null
      const host = articleRef.current
      if (sel && !sel.isCollapsed && sel.rangeCount > 0 && host) {
        if (host.contains(sel.anchorNode) && host.contains(sel.focusNode)) {
          selectedSnippet = sel.toString()
        }
      }
      const formatted = formatQuoteText(selectedSnippet, text)
      if (formatted) fill(formatted)
    }
    return (
      <article
        ref={articleRef}
        data-message-id={msg.id}
        tabIndex={-1}
        data-testid={mine ? 'qoder-msg-user' : 'qoder-msg-assistant'}
        className={'qb-message ' + (mine ? 'qb-user' : 'qb-answer')}
      >
        {!mine && (
          <div className="qb-byline">
            <Icon name={botIcon(bot)} size={18} />
            <strong>{bot.name}</strong>
            <small>{msg.timestamp && formatTimeAgo(msg.timestamp)}</small>
          </div>
        )}
        <div className="qb-message-body">
          {!mine && <StepChain steps={msg.steps} failed={!!msg.error} />}
          {text && (mine ? <div className="qb-bubble">{text}</div> : <RichText text={text} />)}
          {msg.error && (
            <div className="qb-error qb-notice" role="alert">
              {msg.error}
            </div>
          )}
          {handoffs.map((h) => {
            const targetRef = String(h.handoffTargetBot || '').toLowerCase()
            const targetBot = (bots || []).find(
              (b) => b.id === h.handoffTargetBot || b.name.toLowerCase() === targetRef,
            )
            const targetLabel = targetBot?.name || h.handoffTargetBotName || h.handoffTargetBot
            return (
              <div className="qb-file-row" key={h.id} data-testid="qoder-handoff-card">
                {targetBot ? (
                  <button
                    type="button"
                    onClick={() => openTask(h.handoffSessionId || null, targetBot.id)}
                  >
                    <Icon name="AtSign" />
                    已转给 {targetLabel} · 查看对话
                  </button>
                ) : (
                  <span>
                    <Icon name="AtSign" /> 已转给 {targetLabel}
                  </span>
                )}
              </div>
            )
          })}
          {msg.artifacts?.map((a) => (
            <div className="qb-file-row" key={a.fileId}>
              <button type="button" onClick={() => openFile(a.fileId)}>
                <Icon name="FileText" />
                预览 · {a.filename}
              </button>
              <a download={a.filename} href={fileUrl(a.fileId, a.filename, false)}>
                下载
              </a>
            </div>
          ))}
        </div>
        {text && (
          <div className="qb-message-tools">
            <Action icon="Copy" label="复制消息" onClick={copy} />
            <Action
              icon={mine ? 'Pencil' : 'CornerDownLeft'}
              label={mine ? '再次编辑' : '引用回复'}
              onMouseDown={(e) => {
                // Preserve active DOM text selection inside the message when clicking the quote button.
                if (!mine) e.preventDefault()
              }}
              onClick={quoteOrEdit}
            />
          </div>
        )}
      </article>
    )
  }
  return function Chat(ctx) {
    const {
      dash,
      workspace,
      taskId,
      adopted,
      scope,
      status,
      missingApproval,
      problem,
      bot,
      openTask,
      notify,
      openFile,
      go,
      files,
      setFiles,
      sending,
      submitting,
      repaint,
      submitted,
      onSubmit,
      timeoutMinutes,
      poll,
      reloadTasks,
      budget,
      syncedAt,
      togglePause,
      pausing,
    } = ctx
    const [text, edit] = useDraft('message.' + scope),
      box = React.useRef(null)
    const [stopping, stop] = React.useState(''),
      [drag, dragOver] = React.useState(false)
    const session = workspace?.remoteSession,
      usage = session?.usage,
      messages = workspace?.messages || [],
      approvals = workspace?.pendingApprovals || []
    const ended = status === 'terminated' && !!adopted,
      busy = ['running', 'rescheduling'].includes(status),
      paused = !!bot?.paused
    const locked = sending || ended
    const canSend =
      !!workspace?.configured && !locked && !paused && !problem && !busy && status !== 'needs_approval' && !!text.trim()
    const fill = React.useCallback(
      (value) => {
        if (locked) return
        edit((prior) => (prior ? prior + '\n' : '') + value)
        requestAnimationFrame(() => box.current?.focus())
      },
      [locked, edit],
    )
    // Typing in the composer must not rebuild a long transcript.
    const history = React.useMemo(
      () =>
        messages.map((m) => (
          <Message key={m.id} msg={m} bots={dash?.bots} {...{ bot, openFile, openTask, fill, notify }} />
        )),
      [messages, bot, dash?.bots, openFile, openTask, fill, notify],
    )

    function addFiles(incoming) {
      if (locked) return
      const next = [...files, ...incoming]
      if (next.length > 10 || next.reduce((sum, f) => sum + f.size, 0) > 10485760)
        return notify('err', '最多添加 10 个文件，合计不超过 10 MB')
      setFiles(next)
    }
    const send = async () => {
      if (!canSend || submitting.has(scope)) return
      submitting.add(scope)
      repaint()
      try {
        const sent = await apiAction('sendBotMessage', {
          botId: bot.id,
          text: text.trim(),
          files: await encodeFiles(files),
          timeoutMinutes,
          remoteSessionId: adopted || undefined,
        })
        edit(null)
        setFiles([])
        onSubmit(sent)
        await Promise.all([poll(), reloadTasks()])
      } catch (err) {
        notify('err', bot.name + ' 发送指令失败 · ' + err.message)
      } finally {
        submitting.delete(scope)
        repaint()
      }
    }
    const interrupt = async () => {
      if (!taskId || stopping === scope) return
      stop(scope)
      try {
        await apiAction('interruptBotTurn', { botId: bot.id, remoteSessionId: taskId })
        notify('ok', '已请求停止当前任务')
        await Promise.all([poll(), reloadTasks()])
      } catch (err) {
        notify('err', err.message)
      } finally {
        stop('')
      }
    }
    return (
      <>
        <div className="qb-usage">
          <button className="qb-quiet" title="切换任务" onClick={() => go('tasks')}>
            <span>{adopted ? session?.title || '独立任务' : '主任务'}</span>
            <Icon name="ChevronDown" size={14} />
          </button>
          {adopted && (
            <Action
              className="qb-quiet qb-home"
              icon="ArrowLeft"
              label="返回主任务"
              onClick={() => openTask(null)}
            >
              返回主任务
            </Action>
          )}
          <span className="qb-permission">
            {paused ? '已暂停' : bot.isTeam ? '协作组' : bot.approvalMode === 'gated' ? '敏感操作需审批' : '自动执行'}
          </span>
          {session && (
            <span
              title={
                '模型 ' + credits(usage?.model_credits) + ' · 沙箱 ' + credits(usage?.sandbox_runtime_credits)
              }
            >
              {credits(usage?.total_credits)}
            </span>
          )}
          {budget > 0 && usage?.total_credits >= Number(budget) && <b role="alert">已达用量提醒值</b>}
        </div>
        {paused && (
          <div className="qb-notice" role="status" data-testid="qoder-bot-paused-banner">
            <Icon name="Pause" />
            <span>此 Bot 已暂停，历史记录与输入草稿均已保留，自动跟进已停止。</span>
            {togglePause && (
              <button type="button" disabled={pausing} onClick={() => togglePause(bot)}>
                恢复
              </button>
            )}
          </div>
        )}
        <MessageList key={scope} submitted={submitted} approval={!!approvals.length}>
          {!messages.length &&
            (!workspace || problem ? (
              <Blank title={problem ? '暂时无法同步' : '正在读取任务…'} />
            ) : (
              !ended && status !== 'needs_approval' && <Intro bot={bot} fill={fill} go={go} />
            ))}
          {history}
          {approvals.map((item) => (
            <Approval key={item.toolUseId} ctx={ctx} item={item} />
          ))}
        </MessageList>
        {(busy || sending) && !problem && (
          <Progress
            key={scope}
            startedAt={workspace?.startedAt || messages.findLast((m) => m.role === 'user')?.timestamp}
            latest={workspace?.computer?.activities?.[0] || messages.at(-1)?.steps?.at(-1)}
            syncedAt={syncedAt}
            stage={status}
            sending={sending}
          />
        )}
        {ended ? (
          <div className="qb-progress">
            已结束的任务只能查看。<button onClick={() => go('tasks', true)}>选择或新建任务</button>
          </div>
        ) : (
          <form
            className="qb-composer"
            data-testid="qoder-bot-composer-form"
            data-drag={drag}
            onSubmit={(e) => {
              e.preventDefault()
              void send()
            }}
            onDragOver={(e) => {
              e.preventDefault()
              dragOver(true)
            }}
            onDragLeave={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) dragOver(false)
            }}
            onDrop={(e) => {
              e.preventDefault()
              dragOver(false)
              addFiles(e.dataTransfer.files)
            }}
          >
            {files.length > 0 && (
              <div className="qb-row qb-attachments">
                {files.map((file, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={'移除 ' + file.name}
                    disabled={sending}
                    onClick={() => setFiles(files.filter((_, j) => i !== j))}
                  >
                    <Icon name="File" />
                    {file.name}
                    <small>{Math.ceil(file.size / 1024)} KB</small>
                    <Icon name="X" size={13} />
                  </button>
                ))}
              </div>
            )}
            <MessageInput
              key={scope}
              {...{ box, text, edit, send, addFiles, messages }}
              bots={dash.bots}
              artifacts={workspace?.computer?.artifacts}
              disabled={sending}
              placeholder={
                drag
                  ? '松开以添加附件'
                  : busy
                    ? '可以先写下下一条指令…'
                    : '给 ' + bot.name + ' 发消息，输入 @ 引用'
              }
            />
            <div className="qb-composer-tools">
              <label className="qb-attach" title="选择、拖放或粘贴文件，最多 10 个，合计 10 MB">
                <Icon name="Paperclip" />
                附件
                <input
                  type="file"
                  multiple
                  disabled={sending}
                  onChange={(e) => {
                    addFiles(e.target.files)
                    e.target.value = ''
                  }}
                />
              </label>

              <small>
                {paused
                  ? '恢复 Bot 后可发送'
                  : status === 'needs_approval'
                    ? '请先处理审批'
                    : busy
                      ? '执行结束后可发送'
                      : 'Shift + Enter 换行'}
              </small>
              {sending ? (
                <button disabled>发送中…</button>
              ) : busy || missingApproval ? (
                <Action
                  icon="Square"
                  data-testid="qoder-bot-stop-btn"
                  disabled={!taskId || stopping === scope}
                  className="qb-danger"
                  onClick={interrupt}
                >
                  停止
                </Action>
              ) : (
                <button
                  type="submit"
                  aria-label="发送"
                  title="发送 (Enter)"
                  disabled={!canSend}
                  className="qb-primary"
                  data-testid="qoder-bot-send-btn"
                >
                  <Icon name="ArrowUp" size={18} />
                </button>
              )}
            </div>
          </form>
        )}
      </>
    )
  }
}
