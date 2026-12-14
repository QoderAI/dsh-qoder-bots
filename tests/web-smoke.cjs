// Run after installing the local tgz into the Web profile. Requires Playwright and Chrome.
// Mock all Bots API requests before navigation. Never capture a live workspace.
const { spawn } = require('node:child_process')
const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const server = spawn('dsh', ['web', '--no-open', '--port', '0'], { stdio: ['ignore', 'pipe', 'pipe'] })
const ready = new Promise((resolve, reject) => {
  const timer = setTimeout(() => reject(Error('dsh startup timeout')), 20000)
  for (const stream of [server.stdout, server.stderr])
    stream.on('data', (chunk) => {
      const url = String(chunk).match(/http:\/\/127\.0\.0\.1:\d+\/\?token=[^\s]+/)?.[0]
      if (url) {
        clearTimeout(timer)
        resolve(url)
      }
    })
  server.on('exit', () => {
    clearTimeout(timer)
    reject(Error('dsh exited'))
  })
})
async function run() {
  const url = await ready
  const browser = await chromium.launch({ channel: 'chrome', headless: true })
  const folder = fs.mkdtempSync(path.join(require('node:os').tmpdir(), 'bots-check-'))
  console.log('screenshots', folder)
  try {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
      locale: 'zh-CN',
      serviceWorkers: 'block',
    })
    const errors = []
    page.setDefaultTimeout(10000)
    page.on('pageerror', (e) => errors.push(e.message.slice(0, 100)))
    const id = (s) => page.getByTestId(s)
    const toggle = id('qoder-toggle-computer')
    const resize = id('qoder-resize-computer')
    const computer = id('qoder-live-computer-panel')
    let sent
    let previewOffline = false
    let expandedHistory = false
    let remoteStatus = 'idle'
    const interruptions = []
    const artifacts = ['日报.csv', 'patch.diff', '附件.md', 'big.txt', 'empty.txt', 'sample.png'].map((filename, i) => ({
      fileId: String(i),
      filename,
      timestamp: new Date(1700000000000 - i * 1000).toISOString(),
      size: i === 3 ? 1024 * 1024 + 1 : 80,
    }))
    const bots = ['A', 'B'].map((name) => ({
      name,
      id: name,
      browserEnabled: true,
      approvalMode: 'gated',
      primarySessionId: 'session' + name,
    }))
    await page.route('**/api/qoder-bots/**', async (route) => {
      const req = route.request(),
        u = new URL(req.url())
      const send = (json) => route.fulfill({ json: { ok: true, configured: true, ...json } })
      if (u.pathname.endsWith('dashboard'))
        return send({
          bots,
          activeSelection: { botId: 'A' },
          environments: [{ name: 'Office', id: 'env_test' }],
        })
      if (u.pathname.endsWith('file')) {
        const i = Number(u.searchParams.get('id'))
        if (i === 0 && previewOffline) return route.fulfill({ status: 503, body: 'retry' })
        if (i === 5) return route.fulfill({ path: path.join(__dirname, '../docs/images/3-memory-and-dream.png') })
        const body = [
          '示例,进度,得分\n"甲,乙",50%,10.00',
          '-old\n+new',
          '**标题** <img src=x>',
          'too large',
          '',
        ][i]
        return route.fulfill({ contentType: 'text/plain;charset=utf-8', body })
      }
      if (u.pathname.endsWith('computer')) {
        const b = u.searchParams.get('botId')
        return send({
          bot: bots.find((i) => i.id === b),
          remoteSessionId: 'session' + b,
          remoteSession: { status: remoteStatus },
          computer: { status: 'idle', artifacts: b === 'A' ? artifacts : [] },
          messages: [
            ...(expandedHistory ? [{ id: 'user', role: 'user', text: '早期消息\n'.repeat(80) }] : []),
            {
              id: 'm',
              artifacts: b === 'A' ? artifacts.slice(0, 1) : [],
              steps: [{ id: 't', title: 'Read', detail: 'sample\n'.repeat(24) }],
              role: 'assistant',
              text: b + ' file_parser.py\n\n~~~js\nconst x=1\n~~~\n\n|a|b|\n|---|---|\n|1|2|',
            },
          ],
        })
      }
      const payload = req.postDataJSON()
      if (payload.action === 'inspectMemories')
        return send({
          bot: bots[0],
          store: { id: 'teststore' },
          entries: [
            { id: 'x', path: 'a.md', content: 'one' },
            { id: 'y', path: 'b.md', content: 'two' },
          ],
        })
      if (payload.action === 'interruptBotTurn') {
        interruptions.push(payload)
        remoteStatus = 'idle'
        return send({})
      }
      if (payload.action === 'sendBotMessage') {
        sent = payload
        return route.fulfill({ status: 503, json: { ok: false, error: '模拟断线' } })
      }
      return send({ tasks: [] })
    })
    const openBots = async (page) => {
      const preview = page.getByRole('dialog').filter({ hasText: '预览版说明' })
      const login = page.getByRole('dialog').filter({ hasText: '登录 DeepSeek 账号，或添加 API Key' })
      const closeLogin = () => login.getByRole('button', { name: '关闭', exact: true }).click()
      await page.addLocatorHandler(preview, () => preview.getByRole('button', { name: '继续' }).click())
      await page.goto(url, { waitUntil: 'domcontentloaded' })
      const bots = page.getByRole('button', { name: 'Bots', exact: true }).first()
      await bots.waitFor()
      // On a fresh Web profile a deferred welcome prompt can steal focus during keyboard tests.
      if (await page.locator('[data-signed-out="true"]').count()) {
        await login.waitFor({ timeout: 4000 }).catch((err) => {
          if (err.name !== 'TimeoutError') throw err
        })
        if (await login.isVisible()) await closeLogin()
      }
      await page.addLocatorHandler(login, closeLogin)
      await bots.click()
      await page.getByTestId('qoder-bots-studio-page').waitFor()
    }
    try {
      // A newly opened background tab still needs one initial request per key.
      await page.addInitScript(() =>
        Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }),
      )
      await openBots(page)
      await page.locator('.qb-rich table').waitFor()
      await page.evaluate(() => {
        delete document.hidden
        document.dispatchEvent(new Event('visibilitychange'))
      })
      const box = id('qoder-bot-composer-input')
      assert.equal(
        await page.locator('.qb-toolbar').getByRole('button', { name: '对话', exact: true }).count(),
        0,
      )
      assert.equal(await page.locator('.qb-composer-tools select').count(), 0)
      assert.equal(await page.locator('.qb-attach input[type=file]').count(), 1)
      const mentions = page.getByRole('listbox', { name: '可引用内容' })
      await box.fill('test@example.org')
      assert.equal(await mentions.count(), 0)
      await box.fill('帮我问 @')
      await mentions.waitFor()
      await box.press('Shift+Tab')
      assert.ok(await mentions.evaluate((el) => el === document.activeElement))
      await mentions.press('ArrowDown')
      await mentions.press('Enter')
      // The listbox returns focus and restores the caret on the next animation frame.
      await page.waitForFunction(() => {
        const box = document.querySelector('[data-testid="qoder-bot-composer-input"]')
        return document.activeElement === box && box.selectionStart === box.value.length
      })
      assert.equal(await box.inputValue(), '帮我问 @B ')
      assert.equal(sent, undefined)
      await box.fill('先核对，稍后回复')
      await box.evaluate((el) => el.setSelectionRange(3, 3))
      await page.keyboard.insertText('@日报')
      await mentions.getByText('日报.csv', { exact: true }).click()
      assert.equal(await box.inputValue(), '先核对日报.csv (0)，稍后回复')
      await box.fill('请检查 @file_parser')
      await box.press('Enter')
      assert.match(await box.inputValue(), /^请检查 「A file_parser/)
      await box.fill('@')
      await box.press('Escape')
      assert.equal(await mentions.count(), 0)
      await box.fill('中文候选')
      await box.dispatchEvent('keydown', { key: 'Enter', code: 'Enter', isComposing: true })
      await box.press('Shift+Enter')
      assert.equal(await box.inputValue(), '中文候选\n')
      assert.equal(sent, undefined)
      assert.match(await page.locator('.qb-rich').innerText(), /file_parser[.]py/)
      await box.fill('draft A')
      await id('qoder-bot-card-B').click()
      await page.locator('.qb-rich').getByText('B file_parser.py').waitFor()
      assert.equal(await box.inputValue(), '')
      await id('qoder-bot-card-A').click()
      await page.locator('.qb-rich').getByText('A file_parser.py').waitFor()
      assert.equal(await box.inputValue(), 'draft A')
      await page
        .locator('.qb-attach input')
        .setInputFiles({ name: 'example.txt', mimeType: 'text/plain', buffer: Buffer.from('OK') })
      await id('qoder-bot-send-btn').click()
      await page
        .getByText(/模拟断线/)
        .first()
        .waitFor()
      assert.equal(sent.files[0].data, 'T0s=')
      assert.equal(await box.inputValue(), 'draft A')
      await id('qoder-studio-tab-memory').click()
      const editor = id('qoder-memory-editor-textarea')
      await editor.fill('keep me')
      await page.getByRole('button', { name: '新建', exact: true }).click()
      await page.getByLabel('新记忆路径').fill('new.md')
      await editor.fill('new draft')
      await page.getByLabel('记忆文件').selectOption('b.md')
      await page.waitForFunction(
        () => document.querySelector('textarea[aria-label=记忆内容]')?.value === 'two',
      )
      await page.getByLabel('记忆文件').selectOption('a.md')
      await page.waitForFunction(
        () => document.querySelector('textarea[aria-label=记忆内容]')?.value === 'keep me',
      )
      await id('qoder-studio-tab-tasks').click()
      await page.getByLabel('新任务名称').waitFor()
      await id('qoder-studio-tab-routines').click()
      await page.getByLabel('时区').selectOption('UTC')
      await id('qoder-studio-tab-inbox').click()
      await page.getByRole('button', { name: '已处理', exact: true }).click()
      await id('qoder-studio-tab-workspace').click()
      await id('qoder-open-create-modal-btn').click()
      assert.ok(await id('qoder-create-gated-toggle').locator('input').isChecked())
      await page.getByRole('button', { name: '取消', exact: true }).click()
      if ((await toggle.getAttribute('aria-expanded')) === 'true') await toggle.click()
      assert.equal(await toggle.innerText(), '云电脑')
      remoteStatus = 'rescheduling'
      await page.evaluate(() => window.dispatchEvent(new Event('online')))
      await id('qoder-bot-stop-btn').waitFor()
      assert.equal(await page.locator('.qb-state').innerText(), '重新调度中')
      assert.equal(await id('qoder-bot-send-btn').count(), 0)
      remoteStatus = 'needs_approval'
      await page.evaluate(() => window.dispatchEvent(new Event('online')))
      const sync = page.getByRole('button', { name: '重新同步', exact: true })
      await sync.waitFor()
      assert.equal(await page.locator('.qb-state').innerText(), '待审批')
      assert.equal(await id('qoder-bot-send-btn').count(), 0)
      assert.ok(await id('qoder-bot-stop-btn').isEnabled())
      assert.equal(await id('qoder-approve-allow-btn').count(), 0)
      await id('qoder-studio-tab-inbox').click()
      await page.getByRole('button', { name: '待审批', exact: true }).click()
      await page.getByText('本机暂无可处理的审批').waitFor()
      await id('qoder-studio-tab-workspace').click()
      await sync.click()
      await id('qoder-bot-stop-btn').click()
      await sync.waitFor({ state: 'hidden' })
      assert.deepEqual(interruptions, [{ action: 'interruptBotTurn', botId: 'A', remoteSessionId: 'sessionA' }])
      assert.ok(await id('qoder-bot-send-btn').isEnabled())
      assert.equal(await box.inputValue(), 'draft A')
      previewOffline = true
      expandedHistory = true
      await page.evaluate(() => window.dispatchEvent(new Event('online')))
      await id('qoder-msg-user').waitFor()
      const list = id('qoder-bot-message-list')
      const gap = () => list.evaluate((el) => el.scrollHeight - el.clientHeight - el.scrollTop)
      // ResizeObserver aligns the transcript after the new messages are laid out.
      await page.waitForFunction(
        (el) => el.scrollHeight - el.clientHeight - el.scrollTop < 2,
        await list.elementHandle(),
        { timeout: 2000 },
      )
      await list.evaluate((el) => {
        el.scrollTop = 0
      })
      await page.locator('.qb-jump').waitFor()
      await box.fill('stay where I was')
      assert.ok((await gap()) > 100)
      await toggle.click()
      await computer.waitFor()
      assert.equal(await toggle.innerText(), '收起云电脑')
      assert.equal(await toggle.getAttribute('aria-controls'), await computer.getAttribute('id'))
      await resize.click()
      assert.equal(await box.isVisible(), false)
      assert.equal(await toggle.innerText(), '返回对话')
      await page.keyboard.press('Escape')
      await box.waitFor()
      assert.ok(await computer.isVisible())
      assert.equal(await list.evaluate((e) => e.scrollTop), 0)
      await page.keyboard.press('Escape')
      await computer.waitFor({ state: 'hidden' })
      assert.equal(await box.inputValue(), 'stay where I was')
      assert.ok(await page.locator('.qb-attachments button').isVisible())
      // Align a sticky header with the jump button and check the actual hit target.
      await list.evaluate((el) => {
        const button = document.querySelector('.qb-jump').getBoundingClientRect()
        const header = el.querySelector('thead').getBoundingClientRect()
        el.scrollTop += header.top + header.height / 2 - button.top - button.height / 2
      })
      await page.locator('.qb-jump').click()
      assert.ok((await gap()) < 2)
      await page.locator('.qb-quick').click()
      const finder = page.locator('.qb-palette input')
      await finder.fill('早期消息')
      await finder.press('Enter')
      await page.locator('[data-message-id="user"]:focus').waitFor()
      await page.locator('.qb-jump').click()
      assert.ok((await gap()) < 2)
      const step = page.locator('.qb-steps summary')
      await step.click()
      await page.locator('.qb-jump').waitFor()
      assert.ok((await gap()) > 100)
      await step.click()
      await page.locator('.qb-jump').waitFor({ state: 'hidden' })
      await id('qoder-msg-assistant').getByRole('button', { name: '预览 · 日报.csv' }).click()
      const events = page.locator('.qb-events')
      await events.getByText('读取文件').click()
      await events.locator('code').waitFor()
      const preview = page.locator('.qb-shots')
      await preview.getByRole('alert').waitFor()
      previewOffline = false
      await preview.getByRole('button', { name: '重试' }).click()
      await preview.getByText('甲,乙').waitFor()
      assert.equal(await preview.locator('td.qb-number').count(), 2)
      await preview.getByRole('button', { name: '展开表格' }).click()
      await page.locator('dialog[open][data-window-drag-exclude] th[scope=col]').first().waitFor()
      await page.keyboard.press('Escape')
      const pick = page.getByLabel('历史截图与文件')
      await pick.selectOption('1')
      await preview.locator('.qb-added').waitFor()
      await pick.selectOption('2')
      await preview.getByText('标题', { exact: true }).waitFor()
      assert.equal(await preview.locator('img').count(), 0)
      await pick.selectOption('3')
      await preview.getByText(/文件超过/).waitFor()
      await pick.selectOption('4')
      await preview.getByText('文件内容为空').waitFor()
      await pick.selectOption('5')
      await preview.getByRole('button', { name: '放大图片' }).click()
      const imageDialog = page.getByRole('dialog', { name: '图片预览' })
      assert.equal(await imageDialog.getAttribute('data-window-drag-exclude'), '')
      await page.keyboard.press('Escape')
      await imageDialog.waitFor({ state: 'hidden' })
      await pick.selectOption('')
      await preview.getByText('甲,乙').waitFor()
      assert.equal(await toggle.getAttribute('aria-expanded'), 'true')
      await resize.click()
      assert.equal(await box.isVisible(), false)
      await page.getByRole('button', { name: '恢复并排显示' }).click()
      assert.ok(await box.isVisible())
      assert.ok(await preview.getByText('甲,乙').isVisible())
      for (const width of [1440, 1024, 480]) {
        await page.setViewportSize({ width, height: 800 })
        await page.evaluate(
          () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))),
        )
        const overflow = await page.locator('.qb').evaluate((e) => e.scrollWidth - e.clientWidth)
        console.log('viewport', width, 'overflow', overflow)
        await id('qoder-bots-studio-page').screenshot({ path: path.join(folder, width + '.png') })
        assert.ok(overflow <= 2)
        assert.ok(await box.isVisible())
      }
      await toggle.click()
      await computer.waitFor()
      assert.equal(await toggle.innerText(), '返回对话')
      assert.equal(await resize.count(), 0)
      assert.ok(!(await box.isVisible()))
      await toggle.click()
      await box.waitFor()
      assert.equal(await box.inputValue(), 'stay where I was')
      await id('qoder-msg-assistant').getByRole('button', { name: '预览 · 日报.csv' }).click()
      await preview.getByText('甲,乙').waitFor()
      await toggle.click()
      assert.ok(await box.isVisible())
      assert.deepEqual(errors, [])
      console.log('browser smoke passed')
      await require('./studio-flows.cjs')(browser, openBots, folder)
    } finally {
      await page.close()
    }
  } finally {
    await browser.close()
  }
}
run()
  .catch((e) => {
    console.error(
      String(e.stack)
        .replace(/token=[^\s]+/g, 'redacted')
        .slice(0, 900),
    )
    process.exitCode = 1
  })
  .finally(() => server.kill())
