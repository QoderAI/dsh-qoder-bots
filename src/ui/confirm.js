export function confirmAction(title, message, action = '确认') {
  return new Promise((resolve) => {
    const dialog = document.createElement('dialog')
    dialog.className = 'qb-confirm'
    dialog.setAttribute('data-window-drag-exclude', '')
    dialog.setAttribute('aria-label', title)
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
