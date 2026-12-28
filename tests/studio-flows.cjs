// A separate browser context keeps this deterministic. All plugin requests, including
// reads, are fulfilled by the local fixtures below. No external mutations.
const assert = require('node:assert/strict')
const crypto = require('node:crypto')
const http = require('node:http')
const path = require('node:path')

function startMockVncServer() {
  let pointerPackets = 0
  const activeConns = new Set()
  const srv = http.createServer((_req, res) => {
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8', connection: 'close' })
    res.end('<!doctype html><title>Inline Takeover</title><body style="margin:0;background:#0f172a;color:#f8fafc">Takeover Ready</body>')
  })
  srv.on('connection', (sock) => {
    activeConns.add(sock)
    sock.on('close', () => activeConns.delete(sock))
  })
  const wsFrame = (payload) => {
    const len = payload.length
    if (len < 126) return Buffer.concat([Buffer.from([0x82, len]), payload])
    const head = Buffer.alloc(4)
    head[0] = 0x82
    head[1] = 126
    head.writeUInt16BE(len, 2)
    return Buffer.concat([head, payload])
  }
  srv.on('upgrade', (req, socket) => {
    const accept = crypto
      .createHash('sha1')
      .update(req.headers['sec-websocket-key'] + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11')
      .digest('base64')
    const proto = req.headers['sec-websocket-protocol'] ? 'Sec-WebSocket-Protocol: binary\r\n' : ''
    socket.write(
      'HTTP/1.1 101 Switching Protocols\r\n' +
        'Upgrade: websocket\r\n' +
        'Connection: Upgrade\r\n' +
        proto +
        `Sec-WebSocket-Accept: ${accept}\r\n\r\n`,
    )
    // RFB 3.8 server greeting
    socket.write(wsFrame(Buffer.from('RFB 003.008\n', 'ascii')))
    let stage = 'version'
    let rawBuf = Buffer.alloc(0)
    let rfbBuf = Buffer.alloc(0)

    const onRfbBytes = (chunk) => {
      rfbBuf = Buffer.concat([rfbBuf, chunk])
      while (rfbBuf.length > 0) {
        if (stage === 'version') {
          if (rfbBuf.length < 12) return
          rfbBuf = rfbBuf.subarray(12)
          stage = 'security'
          socket.write(wsFrame(Buffer.from([1, 1]))) // 1 security type: None (1)
        } else if (stage === 'security') {
          if (rfbBuf.length < 1) return
          rfbBuf = rfbBuf.subarray(1)
          stage = 'init'
          socket.write(wsFrame(Buffer.from([0, 0, 0, 0]))) // SecurityResult = OK
        } else if (stage === 'init') {
          if (rfbBuf.length < 1) return
          rfbBuf = rfbBuf.subarray(1)
          stage = 'ready'
          // ServerInit: 320x200, 32bpp, depth 24, little-endian, true-color, RGB max 255 shift 0/8/16, name "qbot"
          const init = Buffer.alloc(28)
          init.writeUInt16BE(320, 0)
          init.writeUInt16BE(200, 2)
          init[4] = 32
          init[5] = 24
          init[6] = 0
          init[7] = 1
          init.writeUInt16BE(255, 8)
          init.writeUInt16BE(255, 10)
          init.writeUInt16BE(255, 12)
          init[14] = 0
          init[15] = 8
          init[16] = 16
          init.writeUInt32BE(4, 20)
          init.write('qbot', 24, 'ascii')
          socket.write(wsFrame(init))
        } else {
          const msgType = rfbBuf[0]
          if (msgType === 0) {
            if (rfbBuf.length < 20) return
            rfbBuf = rfbBuf.subarray(20)
          } else if (msgType === 2) {
            if (rfbBuf.length < 4) return
            const n = rfbBuf.readUInt16BE(2)
            if (rfbBuf.length < 4 + n * 4) return
            rfbBuf = rfbBuf.subarray(4 + n * 4)
          } else if (msgType === 3) {
            if (rfbBuf.length < 10) return
            const inc = rfbBuf[1]
            rfbBuf = rfbBuf.subarray(10)
            if (inc === 0) {
              // Send a 2x2 solid slate-blue Raw rectangle so canvas renders immediately
              const rect = Buffer.alloc(4 + 12 + 16)
              rect[0] = 0 // FramebufferUpdate
              rect.writeUInt16BE(1, 2)
              rect.writeUInt16BE(0, 4)
              rect.writeUInt16BE(0, 6)
              rect.writeUInt16BE(2, 8)
              rect.writeUInt16BE(2, 10)
              rect.writeInt32BE(0, 12) // Raw encoding
              for (let p = 16; p < 32; p += 4) {
                rect[p] = 30
                rect[p + 1] = 64
                rect[p + 2] = 175
                rect[p + 3] = 255
              }
              socket.write(wsFrame(rect))
            }
          } else if (msgType === 4) {
            if (rfbBuf.length < 8) return
            rfbBuf = rfbBuf.subarray(8)
          } else if (msgType === 5) {
            if (rfbBuf.length < 6) return
            pointerPackets++
            rfbBuf = rfbBuf.subarray(6)
          } else {
            rfbBuf = Buffer.alloc(0)
          }
        }
      }
    }

    socket.on('data', (chunk) => {
      rawBuf = Buffer.concat([rawBuf, chunk])
      while (rawBuf.length >= 2) {
        const opcode = rawBuf[0] & 0x0f
        const masked = (rawBuf[1] & 0x80) !== 0
        let len = rawBuf[1] & 0x7f
        let offset = 2
        if (len === 126) {
          if (rawBuf.length < 4) return
          len = rawBuf.readUInt16BE(2)
          offset = 4
        } else if (len === 127) {
          if (rawBuf.length < 10) return
          len = Number(rawBuf.readBigUInt64BE(2))
          offset = 10
        }
        const maskLen = masked ? 4 : 0
        if (rawBuf.length < offset + maskLen + len) return
        const mask = masked ? rawBuf.subarray(offset, offset + 4) : null
        const payload = Buffer.from(rawBuf.subarray(offset + maskLen, offset + maskLen + len))
        rawBuf = rawBuf.subarray(offset + maskLen + len)
        if (opcode === 0x8) {
          socket.end()
          return
        }
        if (mask) {
          for (let i = 0; i < payload.length; i++) payload[i] ^= mask[i & 3]
        }
        if (opcode === 0x2 || opcode === 0x0) {
          onRfbBytes(payload)
        }
      }
    })
  })
  return new Promise((resolve) => {
    srv.listen(0, '127.0.0.1', () => {
      const port = srv.address().port
      resolve({
        wsUrl: `ws://127.0.0.1:${port}/livestream`,
        takeoverUrl: `http://127.0.0.1:${port}/takeover`,
        getPointerPackets: () => pointerPackets,
        close: () => {
          for (const s of activeConns) s.destroy()
          return new Promise((r) => srv.close(() => r()))
        },
      })
    })
  })
}

module.exports = async function studioFlows(browser, openBots, folder) {
  const mockVnc = await startMockVncServer()
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    locale: 'zh-CN',
    hasTouch: true,
    serviceWorkers: 'block',
  })
  page.setDefaultTimeout(7000)
  const errors = [],
    actions = [],
    violations = []
  page.on('pageerror', (err) => errors.push(err.message))
  const bots = [
    {
      id: 'a',
      name: '网页巡检助手',
      templateId: 'web-operator',
      browserEnabled: true,
      primarySessionId: 'primary',
      version: 2,
      model: 'ultimate',
      approvalMode: 'gated',
      skillIds: [],
      vaultIds: [],
    },
    { id: 'b', name: '分析助手', primarySessionId: 'b-main', approvalMode: 'gated' },
  ]
  const tasks = [
    { id: 'primary', title: '主任务', status: 'idle', usage: { total_credits: 0 } },
    { id: 's2', title: '帮助中心检查', status: 'idle', usage: { total_credits: 3.8 } },
    { id: 's3', title: '资料复核', status: 'terminated' },
    { id: 's4', title: '校对', status: 'running' },
  ]
  const reports = [
    {
      id: 'report',
      agent: { id: 'b' },
      routineName: '周报',
      session_id: 'previous',
      botName: '分析助手',
      created_at: '2026-10-22T01:00:00Z',
    },
  ]
  const approvals = [
    {
      botId: 'b',
      botName: '分析助手',
      remoteSessionId: 'previous',
      toolUseId: 'approval',
      toolName: 'Write',
      inputSummary: '保存周报',
    },
  ]
  const entries = [{ id: 'first', path: '习惯.md', content: '# 阅读偏好', version: 2 }]
  const env = {
    id: 'environment',
    name: '团队云电脑',
    config: { runtime_mode: 'shared', idle_timeout_seconds: 3600 },
  }
  const templates = ['web-operator', 'general-coder', 'data-analyst'].map((id) => ({
    id,
    defaultName: 'dsh-' + id,
    description: '从模板创建新 Bot',
  }))
  let boundBot
  let auth = true
  let configured = true
  let liveStreamMode = 'off' // 'off' | 'vnc' | 'takeover'
  const routines = []
  // Hold a single response until the test has navigated away and back.
  const holds = new Map()
  function hold(action) {
    const gate = Promise.withResolvers()
    holds.set(action, gate.promise)
    return gate.resolve
  }
  await page.route('**/api/qoder-bots/**', async (route) => {
    const r = route.request(),
      u = new URL(r.url())
    const data = (json) => route.fulfill({ json: { ok: true, configured: true, ...json } })
    if (!auth) return route.fulfill({ status: 401, json: { ok: false, error: '401 invalid pt-token' } })
    if (u.pathname.endsWith('/dashboard'))
      return data({
        configured,
        bots: configured ? bots : [],
        templates,
        routines,
        activeSelection: { botId: 'a', environmentId: env.id },
        pendingApprovals: approvals,
        inboxRuns: reports,
        environments: [env],
        skills: [{ id: 'skill', display_title: '表格分析' }],
        vaults: [{ id: 'v', display_name: '开发环境' }],
      })
    if (u.pathname.endsWith('/computer')) {
      const id = u.searchParams.get('botId')
      const bot = boundBot?.id === id ? boundBot : bots.find((b) => b.id === id)
      const session = u.searchParams.get('remoteSessionId') || bot.primarySessionId
      const task = tasks.find((t) => t.id === session) || {
        id: session,
        status: 'idle',
        title: session === 'previous' ? '周报对话' : '分析主任务',
      }
      return data({
        bot,
        remoteSession: task,
        remoteSessionId: session,
        environment: env,
        liveStreamSupported: liveStreamMode !== 'off',
        directTakeoverUrl: liveStreamMode === 'takeover' ? mockVnc.takeoverUrl : null,
        computer: { status: 'idle' },
        threads: [
          {
            id: 'sthr_worker_01',
            status: 'idle',
            agent: { name: 'dsh-bot-researcher-long-worker-identifier' },
            task: '检索 E2B 与 Daytona 云沙箱架构差异',
            result: '**调研结论**：均支持快照恢复与隔离执行。',
          },
        ],
        pendingApprovals: approvals.filter((a) => a.remoteSessionId === session),
        messages: [
          {
            id: 'm1',
            role: 'assistant',
            text: '任务记录 ' + task.title,
            steps: [
              {
                id: 'st1',
                title: '↙ 收到 Worker 汇报 ← dsh-bot-researcher-long-worker-identifier',
                detail: '均支持快照恢复与隔离执行。',
              },
            ],
            artifacts: [],
          },
        ],
      })
    }
    const body = r.postDataJSON()
    actions.push(body)
    if (holds.has(body.action)) {
      const gate = holds.get(body.action)
      holds.delete(body.action)
      await gate
    }
    switch (body.action) {
      case 'createBot': {
        if (body.name === '模拟失败')
          return route.fulfill({ status: 409, json: { ok: false, error: '示例名称冲突' } })
        const bot = {
          id: 'created-bot',
          name: body.name,
          approvalMode: body.approvalMode,
          templateId: body.templateId,
          version: 1,
        }
        bots.push(bot)
        return data({ bot })
      }
      case 'sendBotMessage': {
        const bot = bots.find((b) => b.id === body.botId)
        // Keep the dashboard on the old version until the next refresh.
        boundBot = { ...bot, primarySessionId: 's5', version: bot.version + 1 }
        return data({ bot: boundBot, remoteSessionId: 's5', userEventId: 'first' })
      }
      case 'createTeam': {
        const team = { id: 'team', name: body.name, isTeam: true, primarySessionId: 's6' }
        bots.push(team)
        return data({ team })
      }
      case 'createRoutine': {
        const deployment = {
          id: 'd1',
          name: body.name,
          agent: { id: body.botId },
          schedule: { expression: body.cronExpression, timezone: body.timezone },
          status: 'active',
        }
        routines.push(deployment)
        return data({ deployment })
      }
      case 'controlRoutine': {
        const deployment = routines.find((r) => r.id === body.deploymentId)
        deployment.status = body.op === 'pause' ? 'paused' : 'active'
        return data({ deployment })
      }
      case 'listTasks':
        return data({ tasks: body.botId === 'a' ? tasks : [] })
      case 'selectBot':
        return data({})
      case 'inspectRunReport':
        return data({
          report: {
            sessionStatus: 'idle',
            finalMessage: '**周报结果**',
            artifacts: [{ fileId: 'f1', name: '周报.md' }],
          },
        })
      case 'decideApproval':
        approvals.pop()
        return data({})
      case 'inspectMemories':
        return data({ bot: bots[0], entries, store: { id: 'mem' } })
      case 'writeMemory':
        entries[0].content = body.content
        entries[0].version++
        return data({ entry: entries[0] })
      case 'memoryVersions':
        return data({ versions: [
          { id: 'ver', time: '2026-10-22T01:00:00Z' },
          { id: 'deleted', time: '2026-10-21T01:00:00Z', source: '已删除', unavailable: true },
        ] })
      case 'readMemoryVersion':
        if (actions.filter((a) => a.action === 'readMemoryVersion').length === 1)
          return route.fulfill({ status: 503, json: { ok: false, error: '模拟暂时不可用' } })
        return data({ content: '原始版本' })
      case 'pauseBot':
      case 'resumeBot': {
        const bot = bots.find((b) => b.id === body.botId)
        bot.paused = body.action === 'pauseBot'
        bot.version = (bot.version || 1) + 1
        if (boundBot && boundBot.id === bot.id) boundBot = { ...boundBot, paused: bot.paused, version: bot.version }
        return data({ bot, cancelledSessionIds: [], pausedRoutineIds: [], resumedRoutineIds: [] })
      }
      case 'updateBot': {
        const bot = bots.find((b) => b.id === body.botId)
        if (boundBot && bot.id === boundBot.id) {
          if (body.expectedVersion !== boundBot.version)
            return route.fulfill({ status: 409, json: { ok: false, error: '版本冲突' } })
          Object.assign(bot, boundBot, { version: boundBot.version + 1 })
        }
        return data({ bot })
      }
      case 'newTask': {
        const id = 'created-' + tasks.length
        tasks.push({ id, title: body.title, status: 'idle' })
        return data({ remoteSessionId: id })
      }
      case 'browserLiveStatus': {
        if (liveStreamMode === 'vnc') {
          return data({ status: 'ready', mode: 'vnc', wsUrl: mockVnc.wsUrl, directGateway: false })
        }
        if (liveStreamMode === 'takeover') {
          return data({ status: 'ready', mode: 'takeover', takeoverUrl: mockVnc.takeoverUrl })
        }
        return data({ status: 'unavailable' })
      }
      case 'keepaliveBrowserLive':
        return data({})
      case 'configureAuth': {
        if (body.token !== 'pt-valid-ui-token') {
          return route.fulfill({ status: 400, json: { ok: false, error: '凭证校验失败：Token 无效或已失效' } })
        }
        configured = true
        return data({ persisted: true, baseURL: 'https://api.qoder.com/api/v1/cloud' })
      }
      default:
        return route.fulfill({ status: 409, json: { ok: false, error: 'Unexpected action ' + body.action } })
    }
  })
  const id = (s) => page.getByTestId('qoder-' + s),
    root = id('bots-studio-page'),
    button = (name, where = root) => where.getByRole('button', { name, exact: true }),
    tab = (name) => id('studio-tab-' + name).click()
  const shot = async (name) => {
    await page.evaluate(
      () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))),
    )
    const modal = page.locator('.qb-modal[open]')
    const target = (await modal.count()) ? modal : root
    if (target === modal) assert.equal(await modal.getAttribute('data-window-drag-exclude'), '')
    await target.screenshot({ path: path.join(folder, name + '.png'), animations: 'disabled' })
    const spill = await target.evaluate((el) =>
      [
        el,
        ...el.querySelectorAll(
          'main, .qb-page, .qb-toolbar, .qb-sheet, .qb-content, dialog[open], .qb-modal-body,.qb-usage,.qb-composer,.qb-computer, .qb-nav, .qb-fields',
        ),
      ]
        .filter((e) => e.clientWidth && e.scrollWidth - e.clientWidth > 2)
        .map((e) => [e.className, e.scrollWidth - e.clientWidth]),
    )
    assert.deepEqual(spill, [], name + ' overflow: ' + JSON.stringify(spill))
    const problems = await page.evaluate(async () => {
      const el = document.querySelector('.qb dialog[open]') || document.querySelector('.qb')
      const result = await window.axe.run(el, {
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] },
      })
      return result.violations.map((v) => [
        v.id,
        v.nodes.slice(0, 3).map((n) => [n.target, n.failureSummary.slice(-150)]),
      ])
    })
    if (problems.length) {
      violations.push([name, problems])
      console.log('axe', name, JSON.stringify(problems).slice(0, 1300))
    }
  }
  try {
    await openBots(page)
    await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') })
    await id('msg-assistant').getByText('任务记录 主任务').waitFor()
    await shot('home')
    await page.emulateMedia({ colorScheme: 'dark' })
    await shot('home-dark')
    await page.emulateMedia({ colorScheme: 'light' })
    await button('选择云电脑').click()
    const environment = page.getByRole('dialog', { name: '选择云电脑' })
    await environment.getByRole('searchbox').waitFor()
    await shot('environment')
    await page.keyboard.press('Escape')
    await environment.waitFor({ state: 'hidden' })
    const compose = id('bot-composer-input')
    await id('toggle-computer').click()
    // 1. Verify persistent terminal live-screen viewport renders recent step commands cleanly
    await id('computer-screen').waitFor()
    await id('terminal-screen').getByText(/收到 Worker 汇报/).waitFor()
    await shot('cloud-side')
    // 2. Verify live @novnc/novnc VNC desktop connects in-panel (viewOnly "观看中" -> "人工接管" -> "交还控制") without opening a new tab!
    liveStreamMode = 'vnc'
    await page.evaluate(() => window.dispatchEvent(new Event('online')))
    await id('live-vnc-screen').locator('canvas').waitFor()
    await id('vnc-control-btn').waitFor()
    assert.equal(await id('vnc-control-btn').innerText(), '人工接管')
    await id('computer-screen').getByText('云电脑实时桌面 · 观看中').waitFor()
    const vncCanvas = id('live-vnc-screen').locator('canvas')
    await vncCanvas.click({ position: { x: 20, y: 20 } })
    await page.waitForTimeout(60)
    assert.equal(mockVnc.getPointerPackets(), 0, 'viewOnly mode must not forward mouse events to VNC')
    await id('vnc-control-btn').click()
    await id('computer-screen').getByText('云电脑实时桌面 · 人工接管中').waitFor()
    assert.equal(await id('vnc-control-btn').getAttribute('aria-pressed'), 'true')
    await shot('cloud-live-vnc')
    await vncCanvas.click({ position: { x: 30, y: 30 } })
    await page.waitForFunction(() => true)
    await page.waitForTimeout(80)
    assert.ok(mockVnc.getPointerPackets() > 0, 'interactive takeover must forward mouse events directly to VNC')
    await id('vnc-control-btn').click()
    await id('computer-screen').getByText('云电脑实时桌面 · 观看中').waitFor()
    // 3. Verify direct BYOC takeover URL embeds inline <iframe> directly inside the Cloud Computer panel
    liveStreamMode = 'takeover'
    await page.evaluate(() => window.dispatchEvent(new Event('online')))
    await id('inline-takeover-frame').waitFor()
    await id('computer-screen').getByText('云电脑实时桌面 · 可直接操作').waitFor()
    await shot('cloud-inline-takeover')
    liveStreamMode = 'off'
    await page.evaluate(() => window.dispatchEvent(new Event('online')))
    await id('terminal-screen').waitFor()
    await button('子线程 (1)').click()
    await root.getByText('检索 E2B 与 Daytona 云沙箱架构差异').waitFor()
    await root.getByText('调研结论', { exact: true }).waitFor()
    await shot('cloud-workers')
    await button('事件 (1)').click()
    await id('resize-computer').click()
    await shot('cloud-expanded')
    await id('resize-computer').click()
    await compose.fill('请 @')
    await root.getByRole('listbox', { name: '可引用内容' }).waitFor()
    await shot('mentions')
    await compose.press('Escape')
    assert.equal(await id('toggle-computer').getAttribute('aria-expanded'), 'true')
    await compose.clear()
    await id('toggle-computer').click()
    await compose.focus()
    await page.keyboard.press('Control+k')
    const quick = page.getByRole('combobox', { name: '搜索任务、Bot 或操作' })
    await quick.fill('帮助中心')
    await shot('quick')
    await page.keyboard.press('Enter')
    await id('msg-assistant').getByText('任务记录 帮助中心检查').waitFor()
    await id('bot-composer-input').fill('这个会话的草稿')
    await id('bot-card-分析助手').click()
    await id('msg-assistant').getByText('任务记录 分析主任务').waitFor()
    await id('bot-card-网页巡检助手').click()
    await id('msg-assistant').getByText('任务记录 帮助中心检查').waitFor()
    assert.equal(await id('bot-composer-input').inputValue(), '这个会话的草稿')
    await tab('tasks')
    await button('固定 帮助中心检查').click()
    await button('已固定').click()
    assert.equal(await root.locator('.qb-task').count(), 1)
    await button('全部', root.locator('.qb-tabs')).click()
    await shot('tasks')
    await root.getByLabel('搜索任务', { exact: true }).fill('复核')
    await root.locator('.qb-task-link').click()
    await root.getByText(/已结束的任务只能查看/).waitFor()
    assert.equal(await id('bot-send-btn').count(), 0)
    await button('选择或新建任务').click()
    await root.getByLabel('新任务名称').fill('独立验收')
    await button('新建独立任务').click()
    await id('msg-assistant').getByText('任务记录 独立验收').waitFor()
    await tab('tasks')
    const releaseTask = hold('newTask')
    await root.getByLabel('新任务名称').fill('后台创建')
    await button('新建独立任务').click()
    await tab('memory')
    await tab('tasks')
    const stillCreating = await button('新建独立任务').isDisabled()
    await id('bot-card-分析助手').click()
    await tab('tasks')
    await root.getByLabel('新任务名称').fill('分析助手的草稿')
    assert.ok(await button('新建独立任务').isEnabled())
    await tab('inbox')
    const received = page.waitForResponse(
      (r) => r.url().endsWith('/action') && r.request().postDataJSON().action === 'newTask',
    )
    releaseTask()
    await received
    await root.getByText(/已创建任务「后台创建」/).waitFor()
    assert.equal(
      await id('studio-tab-inbox').getAttribute('aria-current'),
      'page',
      'late task creation stole navigation',
    )
    assert.ok(stillCreating, 'returning to a pending task must prevent double submission')
    await id('bot-card-网页巡检助手').click()
    await id('msg-assistant').getByText('任务记录 独立验收').waitFor()
    await root.locator('.qb-recent').getByText('后台创建').waitFor()
    await id('config-bot-btn-网页巡检助手').click()
    const dialog = page.locator('.qb-bot-dialog[open]')
    await shot('settings')
    await dialog.getByLabel('启用云端浏览器').uncheck()
    await page.keyboard.press('Escape')
    assert.ok(!actions.some((a) => a.action === 'updateBot'))
    await id('config-bot-btn-网页巡检助手').click()
    await dialog.getByLabel('启用云端浏览器').uncheck()
    await button('保存设置', dialog).click()
    await dialog.waitFor({ state: 'hidden' })
    assert.deepEqual(
      actions.find((a) => a.action === 'updateBot'),
      { action: 'updateBot', botId: 'a', expectedVersion: 2, browserEnabled: false },
    )
    await id('open-create-modal-btn').click()
    await shot('create')
    const createDlg = id('create-bot-modal')
    for (let i = 0; i < 16; i++) {
      await page.keyboard.press(i < 12 ? 'Tab' : 'Shift+Tab')
      assert.equal(
        await createDlg.evaluate((dlg) => dlg.contains(document.activeElement)),
        true,
        `Key press #${i + 1} escaped create-bot-modal`,
      )
    }
    await id('create-name-input').fill('分析助手')
    assert.ok(await id('submit-create-bot').isDisabled())
    await id('create-name-input').fill('模拟失败')
    await id('submit-create-bot').click()
    await id('modal-error').getByText('示例名称冲突').waitFor()
    await id('create-name-input').fill('文档助手')
    assert.equal(await id('modal-error').count(), 0)
    await id('tpl-general-coder').click()
    await id('submit-create-bot').click()
    await root.locator('.qb-active').getByText('文档助手').waitFor()
    assert.equal(actions.filter((a) => a.action === 'createBot').length, 2)
    assert.equal(actions.find((a) => a.action === 'createBot' && a.name === '文档助手').approvalMode, 'gated')
    await compose.fill('首次发送')
    await id('bot-send-btn').click()
    await id('bot-send-btn').waitFor()
    await id('config-bot-btn-文档助手').click()
    await dialog.getByLabel('职责说明').fill('校对示例文档')
    await button('保存设置', dialog).click()
    await dialog.waitFor({ state: 'hidden' })
    assert.equal(actions.find((a) => a.action === 'updateBot' && a.botId === 'created-bot').expectedVersion, 2)
    await id('open-team-modal-btn').click()
    await shot('team')
    assert.equal(await id('team-name-input').inputValue(), '')
    assert.ok(await id('submit-create-team').isDisabled())
    await dialog.locator('summary').filter({ hasText: '已有 Bot' }).click()
    await dialog.getByLabel('文档助手', { exact: true }).check()
    await id('submit-create-team').click()
    await root.locator('.qb-active').getByText('dsh-super-squad').waitFor()
    assert.equal(actions.filter((a) => a.action === 'createTeam').length, 1)
    assert.deepEqual(actions.find((a) => a.action === 'createTeam').members, ['created-bot'])
    await id('bot-card-网页巡检助手').click()
    await tab('memory')
    const editor = id('memory-editor-textarea')
    await page.setViewportSize({ width: 1280, height: 800 })
    const editorBox1280 = await editor.boundingBox()
    assert.ok(editorBox1280 && editorBox1280.width >= 700, '1280px memory editor width too narrow: ' + editorBox1280?.width)
    await page.setViewportSize({ width: 1440, height: 900 })
    await editor.fill('## 修改草稿')
    await button('预览').click()
    await root.getByRole('heading', { name: '修改草稿' }).waitFor()
    await button('差异').click()
    await root.locator('.qb-added').waitFor()
    await shot('memory')
    await button('编辑').click()
    const releaseMemory = hold('writeMemory')
    await editor.press('Control+s')
    await tab('tasks')
    await tab('memory')
    await root
      .getByText(/正在同步记忆|保存中…|保存记忆/)
      .first()
      .waitFor()
    const editableWhileSaving = (await editor.count()) && (await editor.isEditable())
    releaseMemory()
    assert.ok(!editableWhileSaving, 'saving must survive leaving and reopening the memory panel')
    await root.getByText('记忆已保存').waitFor()
    await root.getByText('习惯.md · v3').waitFor()
    assert.equal(await editor.inputValue(), '## 修改草稿')
    assert.equal(actions.find((a) => a.action === 'writeMemory').expectedVersion, 2)
    await button('历史版本').click()
    await root.locator('summary').filter({ hasText: '已删除' }).click()
    await root.getByText('此版本内容不可用').waitFor()
    assert.ok(!actions.some((a) => a.action === 'readMemoryVersion'))
    await root.locator('summary').filter({ hasText: '来源未知' }).click()
    await button('版本正文加载失败，重试').click()
    await root.getByText('原始版本', { exact: true }).waitFor()
    assert.deepEqual(actions.find((a) => a.action === 'readMemoryVersion'), {
      action: 'readMemoryVersion', memoryStoreId: 'mem', memoryId: 'first', versionId: 'ver',
    })
    await button('载入为草稿').click()
    assert.equal(await editor.inputValue(), '原始版本')
    await tab('routines')
    await root.getByLabel('执行频率').selectOption('custom')
    await root.getByLabel('Cron 表达式').fill('0 26 * * *')
    await root.locator('.qb-schedule [role=alert]').getByText('小时应为 0–23').waitFor()
    await root.getByLabel('Cron 表达式').fill('0 9 * * 1-5')
    await root.getByLabel('时区').selectOption('UTC')
    await root.getByText(/预计执行时间（UTC）/).waitFor()
    await root.getByLabel('任务名称', { exact: true }).fill('每周汇总')
    await root.getByLabel('任务指令').fill('整理数据')
    const releaseRoutine = hold('createRoutine')
    await button('创建定时任务').click()
    await tab('tasks')
    await tab('routines')
    const stillScheduling = await root.getByLabel('任务指令').isDisabled()
    releaseRoutine()
    assert.ok(stillScheduling, 'returning to a pending schedule must prevent duplicate jobs')
    await button('暂停').click()
    assert.equal(await root.getByLabel('任务指令').inputValue(), '')
    await button('恢复').waitFor()
    assert.equal(actions.find((a) => a.action === 'createRoutine').timezone, 'UTC')
    await button('立即运行').click()
    await page.locator('.qb-confirm').getByText('取消').click()
    assert.ok(!actions.some((a) => a.op === 'run'))
    await shot('routines')
    await tab('inbox')
    await button('查看报告').click()
    await root.getByText('周报结果').waitFor()
    await shot('inbox')
    await id('approve-deny-btn').click()
    await root.getByLabel('拒绝原因').fill('稍后再试')
    await button('确认拒绝').click()
    await id('approval-card').waitFor({ state: 'hidden' })
    assert.equal(actions.find((a) => a.action === 'decideApproval').decision, 'deny')
    await id('inbox-resume-btn').click()
    await id('msg-assistant').getByText('任务记录 周报对话').waitFor()
    await page.setViewportSize({ width: 390, height: 844 })
    await button('展开 Bot 列表').tap()
    await shot('mobile-drawer')
    await id('bot-card-网页巡检助手').click()
    await id('msg-assistant').getByText('任务记录 独立验收').waitFor()
    await shot('mobile-chat')
    await compose.fill('请 @分析')
    await shot('mobile-mentions')
    await root.getByRole('option', { name: /分析助手/ }).tap()
    assert.equal(await compose.inputValue(), '请 @分析助手 ')
    await id('toggle-computer').tap()
    await shot('mobile-computer')
    await button('返回对话').tap()
    assert.equal(await compose.inputValue(), '请 @分析助手 ')
    await compose.clear()
    for (const section of ['tasks', 'routines', 'inbox', 'memory']) {
      await tab(section)
      await root.locator('.qb-page').waitFor()
      await shot('mobile-' + section)
    }
    await tab('tasks')
    const archive = button('归档 帮助中心检查')
    await archive.tap()
    const confirmation = page.locator('.qb-confirm[open]')
    assert.equal(await confirmation.getAttribute('data-window-drag-exclude'), '')
    assert.ok(await button('取消', confirmation).evaluate((el) => el === document.activeElement))
    await page.keyboard.press('Escape')
    await confirmation.waitFor({ state: 'hidden' })
    assert.ok(await archive.isVisible())
    await id('config-bot-btn-网页巡检助手').click()
    await shot('mobile-settings')
    await page.keyboard.press('Escape')
    await tab('workspace')
    auth = false
    await page.evaluate(() => window.dispatchEvent(new Event('online')))
    await root.getByText(/凭证失效，请/).waitFor()
    await shot('auth-error')
    auth = true
    await button('重试').click()
    await root.locator('.qb-error').waitFor({ state: 'hidden' })
    configured = false
    await page.evaluate(() => window.dispatchEvent(new Event('online')))
    await root.getByText('连接 Qoder Cloud', { exact: true }).waitFor()
    assert.equal(await id('goto-pat-page-btn').getAttribute('href'), 'https://qoder.com/account/integrations')
    await shot('unconfigured')
    await id('open-auth-modal-btn').tap()
    const authDialog = id('auth-modal')
    await authDialog.waitFor()
    assert.equal(await id('open-pat-console-link').getAttribute('href'), 'https://qoder.com/account/integrations')
    await authDialog.getByLabel('服务站点').selectOption('https://api.qoder.com.cn/api/v1/cloud')
    assert.equal(await id('open-pat-console-link').getAttribute('href'), 'https://qoder.com.cn/account/integrations')
    await authDialog.getByLabel('服务站点').selectOption('https://api.qoder.com/api/v1/cloud')
    assert.equal(await id('auth-pat-input').getAttribute('type'), 'password')
    await id('toggle-pat-visibility').tap()
    assert.equal(await id('auth-pat-input').getAttribute('type'), 'text')
    await id('toggle-pat-visibility').tap()
    await shot('auth-modal')
    // Submit an invalid token first, then select-all & paste a valid wrapped PAT to verify full-replacement paste auto-connects!
    await id('auth-pat-input').fill('pt-wrong-initial-token')
    await id('submit-auth').tap()
    await id('auth-error').waitFor()
    await id('auth-pat-input').evaluate((el) => {
      el.focus()
      el.setSelectionRange(0, el.value.length)
      const dt = new DataTransfer()
      dt.setData('text/plain', 'export QODER_PAT="pt-valid-ui-token"')
      el.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }))
    })
    await authDialog.waitFor({ state: 'hidden' })
    await root.getByText(/已连接 Qoder Cloud/).waitFor()
    assert.deepEqual(actions.filter((a) => a.action === 'sendBotMessage').map((a) => a.botId), ['created-bot'])
    assert.ok(!actions.some((a) => ['archiveBot', 'archiveTask', 'deleteMemory'].includes(a.action)))
    assert.deepEqual(errors, [])
    assert.deepEqual(violations, [])
    console.log('Extended keyboard, scope, management, mobile and axe checks passed')
  } finally {
    await page.close()
    await mockVnc.close()
  }
}
