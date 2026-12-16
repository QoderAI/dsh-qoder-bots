// Match only the token at the caret, leaving email addresses and the rest of the draft intact.
function referenceAt(input) {
  const { value, selectionStart: end, selectionEnd } = input
  if (end !== selectionEnd) return null
  const match = /(?:^|[^\w@＠.+-])[@＠]([^\s@＠]*)$/u.exec(value.slice(0, end))
  return match ? { start: end - match[1].length - 1, end, query: match[1].toLowerCase() } : null
}

export function messageInput(React, Icon, displayMessage) {
  return function MessageInput({ box, text, edit, send, addFiles, bots, artifacts, messages, ...props }) {
    const listId = React.useId()
    const list = React.useRef(null)
    const [token, setToken] = React.useState(null)
    const [selected, select] = React.useState(0)
    const choices = React.useMemo(() => {
      if (!token) return []
      const recent = messages
        .filter((m) => m.text)
        .slice(-5)
        .reverse()
      return [
        ...bots.map((b) => ({ icon: 'AtSign', kind: 'Bot', title: b.name, value: '@' + b.name })),
        ...(artifacts || []).map((f) => ({
          icon: 'File',
          kind: '文件',
          title: f.filename,
          value: f.filename + ' (' + f.fileId + ')',
        })),
        ...recent.map((m) => ({
          icon: 'MessageSquare',
          kind: m.role === 'user' ? '我的消息' : 'Bot 回复',
          title: displayMessage(m.text).replace(/\s+/g, ' '),
          value: '「' + displayMessage(m.text) + '」',
        })),
      ].filter((c) => c.title.toLowerCase().includes(token.query))
    }, [token, bots, artifacts, messages])
    const index = Math.min(selected, choices.length - 1)
    React.useLayoutEffect(() => {
      list.current?.children[index]?.scrollIntoView({ block: 'nearest' })
    }, [index, token])
    function update(input) {
      setToken(referenceAt(input))
      select(0)
    }
    function insert(choice) {
      setToken(null)
      if (!choice) return
      const tail = text.slice(token.end)
      const head = text.slice(0, token.start) + choice.value + (/^[\s\p{P}]/u.test(tail) ? '' : ' ')
      edit(head + tail)
      const input = box.current
      requestAnimationFrame(() => {
        if (!input?.isConnected || input.value !== head + tail) return
        input.focus({ preventScroll: true })
        input.setSelectionRange(head.length, head.length)
      })
    }
    function onBlur(e) {
      if (!e.relatedTarget || (e.relatedTarget !== box.current && e.relatedTarget !== list.current))
        setToken(null)
    }
    function keyDown(e) {
      if (e.nativeEvent.isComposing || e.keyCode === 229) return
      if (token && e.key === 'Escape') {
        e.preventDefault()
        e.stopPropagation()
        box.current?.focus({ preventScroll: true })
        setToken(null)
      } else if (token && choices.length && ['ArrowDown', 'ArrowUp'].includes(e.key)) {
        e.preventDefault()
        select((index + choices.length + (e.key === 'ArrowDown' ? 1 : -1)) % choices.length)
      } else if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault()
        if (token) insert(choices[index])
        else void send()
      }
    }
    return (
      <>
        {token &&
          (choices.length ? (
            <div
              className="qb-mentions"
              ref={list}
              id={listId}
              role="listbox"
              aria-label="可引用内容"
              tabIndex={0}
              aria-activedescendant={listId + '-' + index}
              onBlur={onBlur}
              onKeyDown={keyDown}
            >
              {choices.map((choice, i) => (
                <div
                  key={i}
                  id={listId + '-' + i}
                  role="option"
                  aria-selected={i === index}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => insert(choice)}
                >
                  <Icon name={choice.icon} />
                  <span>{choice.title}</span>
                  <small>{choice.kind}</small>
                </div>
              ))}
            </div>
          ) : (
            <div className="qb-mentions" role="status">
              没有匹配的 Bot、文件或最近消息
            </div>
          ))}
        <textarea
          {...props}
          ref={box}
          data-testid="qoder-bot-composer-input"
          aria-label="发送给 Bot 的指令"
          aria-autocomplete="list"
          aria-controls={choices.length ? listId : undefined}
          aria-activedescendant={index >= 0 ? listId + '-' + index : undefined}
          value={text}
          rows={2}
          onChange={(e) => {
            edit(e.target.value)
            if (!e.nativeEvent.isComposing) update(e.target)
          }}
          onCompositionStart={() => setToken(null)}
          onCompositionEnd={(e) => update(e.currentTarget)}
          onSelect={(e) => {
            if (
              token &&
              (e.currentTarget.selectionStart !== token.end || e.currentTarget.selectionEnd !== token.end)
            )
              setToken(null)
          }}
          onBlur={onBlur}
          onPaste={(e) => {
            if (e.clipboardData.files.length) {
              e.preventDefault()
              setToken(null)
              addFiles(e.clipboardData.files)
            }
          }}
          onKeyDown={keyDown}
        />
      </>
    )
  }
}
