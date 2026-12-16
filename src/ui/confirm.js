export function trapDialogTab(el, e) {
  if (!el || e.defaultPrevented || e.key !== 'Tab') return
  const tabbable = [
    ...el.querySelectorAll(
      'button:not([disabled]), [href], input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), summary, [tabindex]:not([tabindex="-1"])',
    ),
  ].filter((node) => node.getClientRects().length > 0)
  if (!tabbable.length) {
    e.preventDefault()
    return
  }
  const first = tabbable[0]
  const last = tabbable[tabbable.length - 1]
  if (e.shiftKey) {
    if (document.activeElement === first || !el.contains(document.activeElement)) {
      e.preventDefault()
      last.focus()
    }
  } else if (document.activeElement === last || !el.contains(document.activeElement)) {
    e.preventDefault()
    first.focus()
  }
}

export function confirmAction(title, message, action = '确认') {
  return new Promise((resolve) => {
    const dialog = document.createElement('dialog')
    dialog.className = 'qb-confirm'
    dialog.setAttribute('data-window-drag-exclude', '')
    dialog.setAttribute('aria-label', title)
    dialog.addEventListener('keydown', (e) => trapDialogTab(dialog, e))
    const heading = document.createElement('strong')
    heading.textContent = title
    const description = document.createElement('p')
    description.textContent = message
    dialog.append(heading, description)
    for (const [label, result] of [
      ['取消', 'cancel'],
      [action, 'confirm'],
    ]) {
      const button = document.createElement('button')
      button.textContent = label
      button.type = 'button'
      button.autofocus = result === 'cancel'
      button.onclick = () => dialog.close(result)
      dialog.append(button)
    }
    dialog.onclose = () => {
      dialog.remove()
      resolve(dialog.returnValue === 'confirm')
    }
    document.body.append(dialog)
    dialog.showModal()
  })
}
