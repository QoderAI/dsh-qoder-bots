import assert from 'node:assert/strict'
import { test } from 'node:test'
import { startMockQoder } from './mock-server.ts'
import {
  BotManager,
  QoderCloudClient,
  QoderCloudError,
  DreamManager,
  RoutineManager,
  LiveSessionTracker,
  createBotApiHandlers,
  enrichThreadsFromEvents,
  projectSessionEventsToMessages,
} from '../src/index.ts'
import { renderMarkdown } from '../src/ui/markdown.js'
import {
  archiveBotWarningText,
  botItems,
  formatQuoteText,
} from '../src/ui/workbench.js'
import {
  connectionLabel,
  connectionTone,
  extractPatToken,
  groupEnvironments,
  isPatToken,
  patConsoleUrl,
  rosterSummary,
  taskStatus,
} from '../src/ui/status.js'

test('unknown credentials, no Bot and idle are different states', () => {
  const dash = { configured: true }
  assert.equal(connectionLabel(dash, null, null, '401 invalid pt-token'), '凭证失效')
  assert.equal(connectionLabel(dash, null, null), '未选择 Bot')
  assert.equal(connectionLabel(dash, {}, {}), '未绑定')
  assert.equal(connectionLabel(dash, {}, { remoteSession: { status: 'idle' } }), '空闲')
  assert.equal(connectionLabel(dash, {}, { environment: { runtime: { status: 'sleeping' } } }), '已休眠')
  const envs = [
    { id: 'env_a', name: '重复' },
    { id: 'env_b', name: '重复' },
  ]
  assert.deepEqual(groupEnvironments(envs, 'env_b', [], 'env_a'), [['其他环境', [envs[0]]]])
})

test('ordinary images never become screenshots during a live run or replay', () => {
  const tracker = new LiveSessionTracker()
  tracker.recordToolUse('s', 'u', 'browser_navigate', {}, '')
  tracker.recordArtifact('s', { fileId: 'img', filename: 'portrait.png' })
  assert.equal(tracker.getComputer('s')?.latestBrowserFrame, undefined)
  projectSessionEventsToMessages(
    ['chart.png', 'viewport-1.png', 'viewport-2.png', 'picture.png'].map((name, i) => ({
      id: String(i),
      type: 'agent.artifact_delivered',
      file_id: String(i),
      original_filename: name,
      processed_at: new Date(1000 * i).toISOString(),
    })),
    's',
    tracker,
  )
  assert.equal(tracker.getComputer('s')?.latestBrowserFrame?.filename, 'viewport-2.png')
})

test('automatic links end before Chinese punctuation without altering code or explicit URLs', () => {
  const output = renderMarkdown(
    '页面 https://iana.org/help/example-domains，未访问该目标。另见 https://example.org/中文。',
  )
  assert.match(output, /href="https:\/\/iana.org\/help\/example-domains"/)
  assert.ok(output.includes('</a>，未访问该目标。'))
  assert.ok(output.includes('href="https://example.org/%E4%B8%AD%E6%96%87"'))
  assert.equal((renderMarkdown('https://a.com/，https://b.com/。').match(/<a /g) || []).length, 2)
  assert.ok(renderMarkdown('[链接](https://example.org/甲，乙)').includes('%EF%BC%8C'))
  assert.ok(renderMarkdown('`https://a.com，文本`').includes('<code>https://a.com，文本</code>'))
})

test('screenshots with localized or opaque names are recognized live and after replay', () => {
  const live = new LiveSessionTracker()
  live.recordToolUse('s', '1', 'browser_screenshot', {}, '')
  live.recordToolUse('s', '2', 'DeliverArtifacts', { files: [{}] }, '')
  assert.equal(live.recordArtifact('s', { fileId: 'f', filename: 'test-asset.png' }).isBrowserFrame, true)
  assert.equal(live.recordArtifact('s', { fileId: 'g', filename: 'chart.png' }).isBrowserFrame, false)
  const replay = new LiveSessionTracker()
  projectSessionEventsToMessages(
    [
      { id: '1', type: 'agent.tool_use', name: 'browser_screenshot' },
      { id: '2', type: 'agent.tool_use', name: 'DeliverArtifacts', input: { files: [{}] } },
      { id: '3', type: 'agent.artifact_delivered', file_id: 'f', original_filename: 'test-asset.png' },
      { id: '4', type: 'agent.artifact_delivered', file_id: 'g', original_filename: 'example-首页首屏.png' },
      { id: '5', type: 'agent.tool_use', name: 'browser_screenshot' },
      { id: '6', type: 'user.message', content: [{ type: 'text', text: '画图' }] },
      { id: '7', type: 'agent.artifact_delivered', file_id: 'h', original_filename: 'chart.png' },
    ],
    's',
    replay,
  )
  assert.deepEqual(
    replay.getComputer('s')?.artifacts.map((a) => a.isBrowserFrame),
    [true, true, false],
  )
})

test('Chinese names round-trip with safe disposition for both preview and download', async (t) => {
  const { api, client } = await fixture(t)
  client.downloadFile = async () => new Uint8Array([137, 80, 78, 71])
  const filename = 'example-首页首屏.png'
  for (const inline of [0, 1]) {
    const res = await api.handleFileFetch(
      new Request(
        'http://localhost/api/qoder-bots/file?id=f&name=' +
          encodeURIComponent(filename) +
          '&inline=' +
          inline,
      ),
    )
    assert.equal(res.status, 200)
    const value = res.headers.get('content-disposition')!
    assert.ok(value.startsWith(inline ? 'inline;' : 'attachment;'))
    assert.equal(decodeURIComponent(value.split("filename*=UTF-8''")[1]!), filename)
    assert.equal(res.headers.get('content-type'), 'image/png')
  }
})

test('status and roster reflect the selected session and separate background work', () => {
  const bot = { id: 'A' }
  const view = {
    computer: { status: 'idle' },
    remoteSessionId: 'one',
    remoteSession: { status: 'rescheduling' },
  }
  const label = () => connectionLabel({ configured: true }, bot, view)
  assert.equal(label(), '重新调度中')
  assert.equal(taskStatus(view), 'rescheduling')
  view.remoteSession.status = 'running'
  assert.equal(label(), '执行中')
  assert.equal(taskStatus({ ...view, pendingApprovals: [{}] }), 'needs_approval')
  view.remoteSession.status = 'idle'
  const stale = { botId: 'A', remoteSessionId: 'one', status: 'running' }
  assert.equal(rosterSummary(bot, [stale], view, label()).label, '空闲')
  const other = { ...stale, remoteSessionId: 'two', taskTitle: '核对明细' }
  assert.equal(rosterSummary(bot, [stale, other], view, label()).title, '核对明细')
  view.computer.status = 'running'
  view.remoteSession.status = 'needs_approval'
  assert.equal(label(), '待审批')
  view.remoteSession.status = 'terminated'
  assert.equal(label(), '已结束')
})

test('reject concurrent and busy sends before posting and release the lock on failure', async (t) => {
  const { act, botId, client } = await fixture(t)
  const { remoteSessionId } = await act('newTask', { botId, title: '同时发送' })
  const send = () => act('sendBotMessage', { botId, remoteSessionId, text: '测试' })
  const session = await client.getSession(remoteSessionId)
  let status = 'rescheduling'
  client.getSession = async () => ({ ...session, status })
  const entered = Promise.withResolvers<void>()
  const release = Promise.withResolvers<void>()
  let posts = 0
  client.sendEvents = async () => {
    posts++
    entered.resolve()
    await release.promise
    throw new Error('模拟提交失败')
  }
  assert.match((await send()).error, /调度/)
  status = 'running'
  assert.match((await send()).error, /仍在执行/)
  assert.equal(posts, 0)
  status = 'idle'
  const first = send()
  await entered.promise
  try {
    assert.match((await send()).error, /仍在执行/)
  } finally {
    release.resolve()
  }
  assert.match((await first).error, /模拟提交失败/)
  assert.match((await send()).error, /模拟提交失败/)
  assert.equal(posts, 2)
})

async function fixture(t: import('node:test').TestContext) {
  const mock = await startMockQoder({ environments: [], stream: async () => {} })
  t.after(mock.close)
  const client = new QoderCloudClient({ baseURL: mock.baseURL, token: 'pt-test' })
  const persist = async () => true
  const manager = new BotManager({
    configured: () => ({}),
    defaultBotName: 'test',
    defaultTemplateId: 'web-operator',
    defaultModel: 'ultimate',
    autoMemory: true,
    entryId: 'qoder-bots',
    persist,
  })
  const tracker = new LiveSessionTracker()
  const api = createBotApiHandlers({
    manager,
    client: async () => client,
    baseURL: mock.baseURL,
    persist,
    cwd: () => process.cwd(),
    tracker,
    dreams: new DreamManager(manager),
    routines: new RoutineManager({
      manager,
      repositoryMode: 'none',
      gitToken: async () => undefined,
      gitTokenEnv: 'QODER_GIT_TOKEN',
      environmentVariables: {},
    }),
  })
  const act = async (action: string, params = {}) =>
    (await (
      await api.handleAction(
        new Request('http://localhost/api/qoder-bots/action', {
          method: 'POST',
          body: JSON.stringify({ action, ...params }),
        }),
      )
    ).json()) as any
  await act('provisionCloudComputer')
  const { bot } = await act('createBot', { name: 'first' })
  return { mock, api, act, botId: bot.id, store: bot.memoryStoreId, client, tracker }
}

test('separate tasks do not replace primary, wrong Bot cannot resume, incremental reads use a cursor', async (t) => {
  const { act, botId, api, mock, client } = await fixture(t)
  const main = await act('openBotComputer', { botId })
  const second = await act('newTask', { botId, title: 'other' })
  assert.ok(second.remoteSessionId, second.error)
  assert.notEqual(second.remoteSessionId, main.remoteSessionId)
  assert.equal((await act('openBotComputer', { botId })).remoteSessionId, main.remoteSessionId)
  assert.equal((await act('listTasks', { botId })).tasks.length, 2)
  const other = (await act('createBot', { name: 'second' })).bot
  const bad = { botId: other.id, remoteSessionId: main.remoteSessionId }
  const result = await act('sendBotMessage', { ...bad, text: 'should not be sent' })
  assert.equal(result.ok, false)
  assert.match(result.error, /不匹配/)
  const read = (params: Record<string, string>) =>
    api.handleComputerStatus(
      new Request('http://localhost/api/qoder-bots/computer?' + new URLSearchParams(params)),
    )
  assert.equal((await read(bad)).ok, false)
  const i = mock.requests.length
  const cursors: (string | undefined)[] = []
  client.listSessionEvents = async (_id, _signal, after) => {
    cursors.push(after)
    return {
      data: after ? [] : [{ id: 'evt_1', type: 'user.message', content: [{ type: 'text', text: 'hello' }] }],
    }
  }
  assert.ok((await read({ botId })).ok)
  const next = (await (await read({ botId })).json()) as any
  assert.deepEqual(cursors, [undefined, 'evt_1'])
  assert.equal(next.messages[0].text, 'hello')
  assert.equal(
    mock.requests.slice(i).some((r) => r.path === '/agents'),
    false,
  )
})

test('archive only an idle independent task belonging to the selected Bot', async (t) => {
  const { act, botId, client, mock } = await fixture(t)
  const main = await act('openBotComputer', { botId })
  const { remoteSessionId } = await act('newTask', { botId, title: '独立任务' })
  const other = (await act('createBot', { name: '另一位助手' })).bot
  const archive = (owner: string, id: string) => act('archiveTask', { botId: owner, remoteSessionId: id })
  assert.equal((await archive(botId, main.remoteSessionId)).ok, false)
  assert.equal((await archive(other.id, remoteSessionId)).ok, false)
  const read = client.getSession.bind(client)
  for (const status of ['rescheduling', 'running', 'needs_approval', 'terminated']) {
    client.getSession = async (id) => ({ ...(await read(id)), status })
    assert.equal((await archive(botId, remoteSessionId)).ok, false)
  }
  client.getSession = read
  assert.ok((await archive(botId, remoteSessionId)).ok)
  assert.equal((await archive(botId, remoteSessionId)).ok, false)
  assert.equal((await client.getSession(remoteSessionId)).status, 'terminated')
  assert.deepEqual(
    mock.requests.filter((r) => r.path.endsWith('/archive')).map((r) => r.path),
    ['/sessions/' + remoteSessionId + '/archive'],
  )
})

test('a cloud approval still blocks sending, resetting and archiving after a local restart', async (t) => {
  const { act, botId, client, mock } = await fixture(t)
  const { remoteSessionId } = await act('openBotComputer', { botId })
  const session = { ...(await client.getSession(remoteSessionId)), status: 'needs_approval' }
  client.getSession = async () => session
  client.listSessions = async () => ({ data: [session] })
  client.sendEvents = async () => {
    throw new Error('unexpected send')
  }
  assert.match((await act('sendBotMessage', { botId, remoteSessionId, text: '请继续' })).error, /审批/)
  assert.match((await act('openBotComputer', { botId, reset: true })).error, /审批/)
  assert.match((await act('archiveBot', { botId })).error, /审批/)
  assert.ok(!mock.requests.some((r) => r.path.endsWith('/archive')))
})

test('a missing approval can be stopped only for its own Bot without submitting a decision', async (t) => {
  const { act, botId, client, mock } = await fixture(t)
  const { remoteSessionId } = await act('openBotComputer', { botId })
  const other = (await act('createBot', { name: 'other' })).bot
  const session = { ...(await client.getSession(remoteSessionId)), status: 'needs_approval' }
  client.getSession = async () => session
  const start = mock.requests.length
  assert.equal((await act('interruptBotTurn', { botId: other.id, remoteSessionId })).ok, false)
  assert.ok((await act('interruptBotTurn', { botId, remoteSessionId })).ok)
  assert.deepEqual(
    mock.requests.slice(start).filter((r) => r.method === 'POST').map((r) => r.path),
    ['/sessions/' + remoteSessionId + '/cancel'],
  )
})

test('stale, missing or cross-session decisions cannot approve a tool twice', async (t) => {
  const { act, tracker, botId, mock } = await fixture(t)
  const { remoteSessionId } = await act('newTask', { botId, title: '审批用例' })
  const record = {
    remoteSessionId,
    botId,
    toolUseId: 'review',
    botName: 'first',
    toolName: 'Write',
    botAvatar: '',
    rawInput: {},
    inputSummary: 'review',
    createdAt: new Date().toISOString(),
  }
  const result = tracker.registerPendingApproval(record)
  const payload = { toolUseId: record.toolUseId, remoteSessionId }
  const count = mock.requests.length
  assert.equal((await act('decideApproval', payload)).ok, false)
  assert.equal(
    (await act('decideApproval', { ...payload, decision: 'allow', remoteSessionId: 'different' })).ok,
    false,
  )
  assert.equal(tracker.listPendingApprovals().length, 1)
  assert.equal(
    (await act('decideApproval', { ...payload, decision: 'deny', denyMessage: '不执行' })).ok,
    true,
  )
  assert.equal((await result).denyMessage, '不执行')
  assert.equal((await act('decideApproval', { ...payload, decision: 'allow' })).ok, false)
  assert.equal(mock.requests.length, count)
})

test('first messages from two tabs can only open one primary session', async (t) => {
  const { act, botId, client } = await fixture(t)
  const entered = Promise.withResolvers<void>(),
    release = Promise.withResolvers<void>()
  let opened = 0
  client.createSession = async () => {
    opened++
    entered.resolve()
    await release.promise
    throw new Error('创建超时')
  }
  const payload = { botId, text: '首条请求' }
  const first = act('sendBotMessage', payload)
  await entered.promise
  try {
    assert.match((await act('sendBotMessage', payload)).error, /正在打开主任务/)
  } finally {
    release.resolve()
  }
  assert.match((await first).error, /创建超时/)
  assert.equal(opened, 1)
  assert.match((await act('sendBotMessage', payload)).error, /创建超时/)
  assert.equal(opened, 2)
})

test('idle polls reuse history and concurrent reads preserve newly received events', async (t) => {
  const { act, botId, client, api } = await fixture(t)
  const { remoteSessionId } = await act('newTask', { botId, title: '读取顺序' })
  const read = async () =>
    (await (
      await api.handleComputerStatus(
        new Request(
          'http://localhost/api/qoder-bots/computer?' + new URLSearchParams({ botId, remoteSessionId }),
        ),
      )
    ).json()) as any
  const event = (id: string) => ({ id, type: 'user.message', content: [{ type: 'text', text: id }] })
  client.listSessionEvents = async () => ({ data: [event('1')] })
  assert.equal((await read()).messages.length, 1)
  const entered = Promise.withResolvers<void>(),
    release = Promise.withResolvers<void>()
  client.listSessionEvents = async () => {
    entered.resolve()
    await release.promise
    return { data: [event('2')] }
  }
  const slow = read()
  await entered.promise
  client.listSessionEvents = async () => ({ data: [event('2'), event('3')] })
  try {
    assert.equal((await read()).messages.length, 3)
  } finally {
    release.resolve()
  }
  assert.equal((await slow).messages.length, 3)
  client.listSessionEvents = async (_id, _signal, after) => {
    assert.equal(after, '3')
    return { data: [] }
  }
  assert.deepEqual(
    (await read()).messages.map((m: any) => m.text),
    ['1', '2', '3'],
  )
})

test('settings and deletion reject stale versions and preserve newer server data', async (t) => {
  const { act, botId, store, client } = await fixture(t)
  const version = (await client.getAgent(botId)).version
  const update = await act('updateBot', { botId, expectedVersion: version, description: '保留设置' })
  assert.ok(update.ok, update.error)
  assert.equal((await act('updateBot', { botId, expectedVersion: version, description: '过时' })).ok, false)
  assert.equal((await client.getAgent(botId)).description, '保留设置')
  const { entry } = await act('writeMemory', { botId, path: 'fresh.md', content: 'draft', createOnly: true })
  const request = { botId, expectedStore: store, expectedVersion: entry.version, pathOrId: entry.id }
  assert.equal((await act('deleteMemory', { ...request, expectedStore: 'other' })).ok, false)
  const next = await act('writeMemory', { botId, path: 'fresh.md', content: 'changed' })
  assert.equal((await act('deleteMemory', request)).ok, false)
  assert.equal((await client.getMemory(store, entry.id)).content, 'changed')
  assert.ok((await act('deleteMemory', { ...request, expectedVersion: next.entry.version })).ok)
})

test('an unavailable primary session does not create a replacement or hide a failed reset', async (t) => {
  const { act, botId, client } = await fixture(t)
  const main = await act('openBotComputer', { botId })
  const get = client.getSession.bind(client)
  client.getSession = async () => {
    throw new Error('读取超时')
  }
  assert.match((await act('openBotComputer', { botId })).error, /读取超时/)
  client.getSession = get
  client.archiveSession = async () => {
    throw new Error('归档失败')
  }
  assert.match((await act('openBotComputer', { botId, reset: true })).error, /归档失败/)
  assert.equal((await act('openBotComputer', { botId })).remoteSessionId, main.remoteSessionId)
})

test('history retrieves full content only for the requested version of the right file', async (t) => {
  const { act, botId, store, mock } = await fixture(t)
  const params = { botId, path: 'history.md' }
  const { entry } = await act('writeMemory', { ...params, content: 'original' })
  await act('writeMemory', { ...params, content: 'updated' })
  const target = { memoryStoreId: store, memoryId: entry.id }
  const { versions } = await act('memoryVersions', target)
  assert.equal(versions.length, 2)
  assert.equal(versions[1].content, undefined)
  const requests = () => mock.requests.filter((r) => r.path.includes('/memory_versions'))
  assert.equal(requests().length, 1)
  const versionId = versions[1].id
  const result = await act('readMemoryVersion', { ...target, versionId })
  assert.equal(result.content, 'original')
  assert.equal(requests()[1]?.path, '/memory_stores/' + store + '/memory_versions/' + versionId + '?view=full')
  assert.equal((await act('readMemoryVersion', { ...target, versionId, memoryId: 'other' })).ok, false)
  assert.equal((await act('readMemoryVersion', target)).ok, false)
})

test('the HTTP write carries the original digest and a concurrent edit wins over a stale save', async (t) => {
  const { act, botId, store, client, mock } = await fixture(t)
  const params = { botId, path: 'race.md' }
  const { entry } = await act('writeMemory', { ...params, content: 'old' })
  const expectedHash = entry.content_sha256
  assert.match(expectedHash, /^[a-f0-9]{64}$/)
  const update = await act('writeMemory', { ...params, content: 'new', expectedHash })
  assert.equal(update.ok, true)
  const posted = mock.requests.findLast((r) => r.method === 'POST' && r.path.endsWith('/memories/' + entry.id))
  assert.equal(posted?.body.content_sha256, expectedHash)
  assert.equal(posted?.body.precondition.content_sha256, expectedHash)
  await assert.rejects(
    client.updateMemory(store, entry.id, { content: 'stale', contentSha256: expectedHash }),
    { status: 409 },
  )
  assert.equal((await client.getMemory(store, entry.id)).content, 'new')
})

test('reject duplicate memory paths, changed versions and stale Dream previews', async (t) => {
  const { act, botId, store, client } = await fixture(t)
  const params = { botId, path: 'note.md', content: 'one' }
  const saved = await act('writeMemory', params)
  assert.ok(saved.ok, saved.error)
  assert.equal((await act('writeMemory', { ...params, createOnly: true })).ok, false)
  assert.equal((await act('writeMemory', { ...params, expectedVersion: -1 })).ok, false)
  const result = await act('startDream', { botId, previewOnly: true, waitMs: 0 })
  assert.equal(result.outcome.switched, false)
  await client.getDream(result.outcome.dream.id)
  const preview = await act('previewDream', { botId })
  assert.ok(preview.ok, preview.error)
  assert.equal((await act('inspectMemories', { botId })).store.id, store)
  const select = {
    botId,
    dreamId: preview.id,
    paths: ['consolidated-summary.md'],
    revision: preview.revision,
  }
  await act('writeMemory', { ...params, content: 'changed' })
  assert.equal((await act('applyDream', select)).ok, false)
  const current = await act('previewDream', { botId })
  const apply = await act('applyDream', { ...select, revision: current.revision })
  assert.ok(apply.outcome?.switched, apply.error)
  const state = await act('inspectMemories', { botId })
  const entry = state.entries.find((item: any) => item.path === 'note.md')
  assert.equal((await client.getMemory(state.store.id, entry.id)).content, 'changed')
  assert.equal((await act('rollbackDream', { botId })).ok, true)
  assert.equal((await act('inspectMemories', { botId })).store.id, store)
})

test('offline, auth failure and unconfigured states never display a green running tone, and writeMemory requires explicit botId', async (t) => {
  const runningView = {
    configured: true,
    remoteSession: { status: 'running' },
    computer: { status: 'running' },
  }
  assert.equal(connectionLabel({ configured: true }, { id: 'a' }, runningView, null, false, false), '网络已断开')
  assert.equal(connectionTone({ configured: true }, runningView, 'running', null, false), 'failed')
  assert.equal(connectionLabel({ configured: true }, { id: 'a' }, runningView, 'Qoder Cloud 401 api_error: token is not active'), '凭证失效')
  assert.equal(connectionTone({ configured: true }, runningView, 'running', 'Qoder Cloud 401 api_error: token is not active'), 'failed')
  assert.equal(connectionTone({ configured: false }, null, undefined, null, true), 'offline')

  const { act, store } = await fixture(t)
  // Missing explicit botId must be rejected so switching Bot A -> B cannot fall back to currentSelection
  const missingBot = await act('writeMemory', { path: 'leak.md', content: 'from A', expectedStore: store })
  assert.equal(missingBot.ok, false)
  assert.match(missingBot.error, /Bot/)
})

test('enrichThreadsFromEvents and /computer correlate sub-thread delegated tasks and execution results, and configureAuth connects without restart', async (t) => {
  const enriched = enrichThreadsFromEvents(
    [
      { id: 'sthr_root', session_id: 'sess_1', parent_thread_id: null, status: 'idle', agent: { name: 'dsh-team-coord' } },
      { id: 'sthr_1', session_id: 'sess_1', parent_thread_id: 'sthr_root', status: 'idle', agent: { name: 'dsh-bot-researcher' } },
    ],
    [
      {
        id: 'e0',
        type: 'session.thread_status_idle',
        session_thread_id: 'sthr_root',
        stop_reason: { type: 'end_turn' },
      },
      {
        id: 'e1',
        type: 'agent.thread_message_sent',
        to_session_thread_id: 'sthr_1',
        content: [{ type: 'text', text: '对比云沙箱冷启动延迟' }],
      },
      {
        id: 'e2',
        type: 'agent.thread_message_received',
        from_session_thread_id: 'sthr_1',
        content: [{ type: 'text', text: 'E2B 平均 150ms，已完成基准测试。' }],
      },
      {
        id: 'e3',
        type: 'session.thread_status_idle',
        session_thread_id: 'sthr_1',
        stop_reason: { type: 'end_turn' },
      },
    ],
  )
  assert.equal(enriched.length, 1)
  assert.equal(enriched[0]?.task, '对比云沙箱冷启动延迟')
  assert.equal(enriched[0]?.result, 'E2B 平均 150ms，已完成基准测试。')
  assert.equal(enriched[0]?.stopReason, 'end_turn')

  // Verify configureAuth transitions unconfigured API handlers to live configured state immediately
  const mock = await startMockQoder({
    environments: [{ id: 'env_live', name: 'Live Computer', config: { type: 'cloud' } }],
    stream: async () => {},
  })
  t.after(mock.close)
  let runtimeToken = ''
  const manager = new BotManager({
    configured: () => ({}),
    defaultBotName: 'test',
    defaultTemplateId: 'general-coder',
    defaultModel: 'ultimate',
    autoMemory: false,
    entryId: 'qoder-bots',
    persist: async () => true,
  })
  const api = createBotApiHandlers({
    baseURL: () => mock.baseURL,
    client: async () => (runtimeToken ? new QoderCloudClient({ baseURL: mock.baseURL, token: runtimeToken, maxRetries: 0 }) : 'no Qoder PAT'),
    configureAuth: async ({ token }) => {
      const probe = new QoderCloudClient({ baseURL: mock.baseURL, token: token.trim(), maxRetries: 0 })
      await probe.listEnvironments()
      runtimeToken = token.trim()
      return { persisted: true, baseURL: mock.baseURL }
    },
    manager,
    routines: new RoutineManager({
      manager,
      repositoryMode: 'none',
      gitToken: async () => undefined,
      gitTokenEnv: 'QODER_GIT_TOKEN',
      environmentVariables: {},
    }),
    dreams: new DreamManager(manager),
    tracker: new LiveSessionTracker(),
    persist: async () => true,
    cwd: () => process.cwd(),
  })

  const dashBefore = (await (await api.handleDashboard(new Request('http://localhost/api/qoder-bots/dashboard'))).json()) as any
  assert.equal(dashBefore.configured, false)

  const badAuth = (await (
    await api.handleAction(
      new Request('http://localhost/api/qoder-bots/action', {
        method: 'POST',
        body: JSON.stringify({ action: 'configureAuth', token: 'pt-wrong' }),
      }),
    )
  ).json()) as any
  assert.equal(badAuth.ok, false)

  const goodAuth = (await (
    await api.handleAction(
      new Request('http://localhost/api/qoder-bots/action', {
        method: 'POST',
        body: JSON.stringify({ action: 'configureAuth', token: 'pt-test' }),
      }),
    )
  ).json()) as any
  assert.equal(goodAuth.ok, true)
  assert.equal(goodAuth.persisted, true)

  const dashAfter = (await (await api.handleDashboard(new Request('http://localhost/api/qoder-bots/dashboard'))).json()) as any
  assert.equal(dashAfter.configured, true)
})

test('status matching ignores 401/403 inside IDs, reused sub-threads clear stale results, 404 reset recovers, and concurrent memory writes/deletes serialize', async (t) => {
  const dash = { configured: true }
  const idleView = { configured: true, remoteSession: { status: 'idle' } }
  assert.equal(
    connectionLabel(dash, { id: 'a' }, idleView, 'Session sess_00yj401zwn400ser403x not found (404)'),
    '同步失败',
  )
  assert.equal(connectionLabel(dash, { id: 'a' }, idleView, 'HTTP 403 Forbidden'), '凭证失效')

  // Event-only thread transitions running -> idle, and a second assignment clears the previous result until answered
  const step1 = enrichThreadsFromEvents([], [
    { id: 'e1', type: 'session.thread_created', session_thread_id: 'sthr_ev', agent_name: 'dsh-member' },
    { id: 'e2', type: 'agent.thread_message_sent', to_session_thread_id: 'sthr_ev', content: [{ type: 'text', text: '任务一' }] },
    { id: 'e3', type: 'agent.thread_message_received', from_session_thread_id: 'sthr_ev', content: [{ type: 'text', text: '结果一' }] },
    { id: 'e4', type: 'session.thread_status_idle', session_thread_id: 'sthr_ev', stop_reason: { type: 'end_turn' } },
  ])
  assert.equal(step1[0]?.status, 'idle')
  assert.equal(step1[0]?.result, '结果一')

  const step2 = enrichThreadsFromEvents([], [
    { id: 'e1', type: 'session.thread_created', session_thread_id: 'sthr_ev', agent_name: 'dsh-member' },
    { id: 'e2', type: 'agent.thread_message_sent', to_session_thread_id: 'sthr_ev', content: [{ type: 'text', text: '任务一' }] },
    { id: 'e3', type: 'agent.thread_message_received', from_session_thread_id: 'sthr_ev', content: [{ type: 'text', text: '结果一' }] },
    { id: 'e4', type: 'session.thread_status_idle', session_thread_id: 'sthr_ev', stop_reason: { type: 'end_turn' } },
    { id: 'e5', type: 'agent.thread_message_sent', to_session_thread_id: 'sthr_ev', content: [{ type: 'text', text: '任务二' }] },
  ])
  assert.equal(step2[0]?.status, 'running')
  assert.equal(step2[0]?.task, '任务二')
  assert.equal(step2[0]?.result, null)
  assert.deepEqual(step2[0]?.results, ['结果一'])

  // Resetting a primary session that was already deleted on Qoder Cloud (404) clears the dangling binding and provisions a fresh primary session
  const { act, botId, client, store } = await fixture(t)
  const opened = await act('openBotComputer', { botId })
  const origGetSession = client.getSession.bind(client)
  client.getSession = async (id, sig) => {
    if (id === opened.remoteSessionId) throw new QoderCloudError(404, 'not_found', 'session not found')
    return origGetSession(id, sig)
  }
  const recovered = await act('openBotComputer', { botId, reset: true })
  assert.equal(recovered.ok, true)
  assert.notEqual(recovered.remoteSessionId, opened.remoteSessionId)
  client.getSession = origGetSession

  // Concurrent writeMemory + stale-hash deleteMemory serialize per Bot so the newer write is never deleted
  const seeded = await act('writeMemory', { botId, path: 'race.md', content: 'v1' })
  const [writeRes, delRes] = await Promise.all([
    act('writeMemory', {
      botId,
      path: 'race.md',
      content: 'v2',
      expectedStore: store,
      expectedVersion: seeded.entry.version,
      expectedHash: seeded.entry.content_sha256,
    }),
    act('deleteMemory', {
      botId,
      pathOrId: seeded.entry.id,
      expectedStore: store,
      expectedVersion: seeded.entry.version,
      expectedHash: seeded.entry.content_sha256,
    }),
  ])
  assert.equal(writeRes.ok, true)
  assert.equal(delRes.ok, false)
  const readAfter = await act('readMemory', { memoryStoreId: store, memoryId: seeded.entry.id })
  assert.equal(readAfter.entry?.content, 'v2')
})

test('patConsoleUrl follows region and extractPatToken normalizes raw, quoted, Bearer and shell export lines', () => {
  assert.equal(patConsoleUrl(), 'https://qoder.com/account/integrations')
  assert.equal(patConsoleUrl('https://api.qoder.com/api/v1/cloud'), 'https://qoder.com/account/integrations')
  assert.equal(patConsoleUrl('https://api.qoder.com.cn/api/v1/cloud'), 'https://qoder.com.cn/account/integrations')

  assert.equal(extractPatToken('  pt-abc123456789_xyz  '), 'pt-abc123456789_xyz')
  assert.equal(extractPatToken('pt-abc123456789-'), 'pt-abc123456789-')
  assert.equal(extractPatToken('"pt-abc123456789-"'), 'pt-abc123456789-')
  assert.equal(extractPatToken('dGVzdA=='), 'dGVzdA==')
  assert.equal(extractPatToken('export QODER_PERSONAL_ACCESS_TOKEN="pt-abc123456789_xyz"'), 'pt-abc123456789_xyz')
  assert.equal(extractPatToken('QODER_PAT=pt-abc123456789_xyz'), 'pt-abc123456789_xyz')
  assert.equal(extractPatToken('Bearer pt-abc123456789_xyz'), 'pt-abc123456789_xyz')

  assert.equal(isPatToken('pt-abc123456789-'), true)
  assert.equal(isPatToken('my-unrelated-clipboard-secret'), false)
  assert.equal(isPatToken('dGVzdA=='), false)
})

test('Qoder Bot alignment: /dashboard models, pause/resume lifecycle, delegate_to_bot cross-Bot handoff, pin sorting, selection quoting & release warnings', async (t) => {
  let turn = 0
  const mock = await startMockQoder({
    environments: [{ id: 'env_shared', name: '共享云电脑', config: { type: 'cloud', runtime_mode: 'shared' } }],
    models: [
      { id: 'auto', display_name: 'Auto', is_enabled: true, is_default: true },
      { id: 'ultimate', display_name: 'Ultimate', is_enabled: true },
      { id: 'disabled-legacy', display_name: 'Legacy', is_enabled: false },
    ],
    stream: async (s) => {
      turn += 1
      if (turn === 1) {
        // Primary Bot calls `delegate_to_bot` to hand off checklist verification to `code-reviewer`
        const callId = s.emit({
          type: 'agent.custom_tool_use',
          name: 'delegate_to_bot',
          input: {
            target_bot: 'code-reviewer',
            task: '核对发布清单中的并发锁与回滚步骤',
            title: '核对发布检查清单',
          },
        })
        s.emit({ type: 'session.status_idle', stop_reason: { type: 'requires_action', event_ids: [callId] } })
        const toolResult = await s.waitFor('user.custom_tool_result')
        assert.equal(toolResult.is_error, false)
        const payload = JSON.parse(toolResult.content[0].text)
        assert.equal(payload.ok, true)
        assert.equal(payload.target_bot_name, 'dsh-bot-reviewer')
        s.emit({
          type: 'agent.message',
          content: [{ type: 'text', text: `已完成清单初稿并转交 ${payload.target_bot_name} 核对：${payload.response}` }],
        })
        s.emit({ type: 'session.status_idle', stop_reason: { type: 'end_turn' } })
      } else {
        // Receiving Bot (`dsh-bot-reviewer`) runs inside its own isolated task session
        s.emit({
          type: 'agent.message',
          content: [{ type: 'text', text: '审查通过：并发锁与回滚路径完整。' }],
        })
        s.emit({ type: 'session.status_idle', stop_reason: { type: 'end_turn' } })
      }
    },
  })
  t.after(mock.close)

  const client = new QoderCloudClient({ baseURL: mock.baseURL, token: 'pt-test' })
  let saved: Record<string, string | undefined> = {}
  const persist = async (sel: Record<string, string | undefined>) => {
    saved = { ...saved, ...sel }
    return true
  }
  const manager = new BotManager({
    configured: () => saved,
    defaultBotName: 'dsh-bot-coder',
    defaultTemplateId: 'general-coder',
    autoMemory: true,
    entryId: 'qoder-bots',
    persist,
  })
  const tracker = new LiveSessionTracker()
  const routines = new RoutineManager({
    manager,
    repositoryMode: 'none',
    gitToken: async () => undefined,
    gitTokenEnv: 'QODER_GIT_TOKEN',
    environmentVariables: {},
  })
  const workspace = new (await import('../src/index.ts')).BotWorkspaceRunner({
    client: async () => client,
    manager,
    tracker,
    toolConfirmation: 'allow',
    customToolHandler: async (call, sig) =>
      (await routines.handleCustomToolCall(client, call, process.cwd(), sig))
      ?? (await (await import('../src/index.ts')).handleDelegateToBotToolCall(client, call, {
        manager,
        tracker,
        toolConfirmation: 'allow',
      }, sig)),
  })
  const api = createBotApiHandlers({
    manager,
    client: async () => client,
    baseURL: mock.baseURL,
    persist,
    cwd: () => process.cwd(),
    tracker,
    workspace,
    dreams: new DreamManager(manager),
    routines,
  })
  const act = async (action: string, params: Record<string, unknown> = {}) =>
    (await (
      await api.handleAction(
        new Request('http://localhost/api/qoder-bots/action', {
          method: 'POST',
          body: JSON.stringify({ action, ...params }),
        }),
      )
    ).json()) as any

  // 1. Create Bot defaults to `auto` and `/dashboard` returns enabled models only
  const createdRes = await act('createBot', { name: '资料助手', templateId: 'general-coder' })
  assert.equal(createdRes.ok, true)
  assert.equal(createdRes.bot.model, 'auto')

  const dashJson = (await (await api.handleDashboard(new Request('http://localhost/api/qoder-bots/dashboard'))).json()) as any
  assert.deepEqual(
    dashJson.models.map((m: { id: string }) => m.id),
    ['auto', 'ultimate'],
  )

  // 2. Cross-Bot handoff (`delegate_to_bot`) auto-provisions `dsh-bot-reviewer`, runs in an isolated task session, and enriches step link metadata
  const sendRes = await act('sendBotMessage', {
    botId: createdRes.bot.id,
    text: '整理发布清单并转交 @code-reviewer 核对',
  })
  assert.equal(sendRes.ok, true)
  for (let i = 0; i < 60 && workspace.isRunning(sendRes.remoteSessionId); i++) {
    await new Promise((r) => setTimeout(r, 25))
  }
  const compJson = (await (
    await api.handleComputerStatus(
      new Request(`http://localhost/api/qoder-bots/computer?botId=${encodeURIComponent(createdRes.bot.id)}`),
    )
  ).json()) as any
  const asstMsg = compJson.messages.find((m: any) => m.role === 'assistant')
  assert.ok(asstMsg.text.includes('审查通过：并发锁与回滚路径完整'))
  const handoffStep = asstMsg.steps.find((s: any) => s.kind === 'handoff')
  assert.ok(handoffStep, 'expected enriched handoff step')
  assert.equal(handoffStep.title, '已转给 dsh-bot-reviewer')
  assert.ok(handoffStep.handoffTargetBot.startsWith('agent_'))
  assert.ok(handoffStep.handoffSessionId && handoffStep.handoffSessionId !== sendRes.remoteSessionId)

  // Receiving Bot's task list contains the handed-off task without overwriting its primarySessionId
  const reviewerBot = (await manager.listBots(client)).find((b) => b.name === 'dsh-bot-reviewer')!
  assert.equal(reviewerBot.primarySessionId, undefined)
  const reviewerTasks = await act('listTasks', { botId: reviewerBot.id })
  assert.equal(reviewerTasks.tasks.some((tk: any) => tk.id === handoffStep.handoffSessionId), true)

  // 3. Bot pause / resume pauses active 24/7 routines, blocks new sends while preserving history, and restores active routines on resume
  const activeRoutine = await act('createRoutine', {
    botId: createdRes.bot.id,
    name: '每日晨检',
    cronExpression: '0 9 * * 1-5',
    taskPrompt: '检查告警',
  })
  const manuallyPausedRoutine = await act('createRoutine', {
    botId: createdRes.bot.id,
    name: '手动暂停巡检',
    cronExpression: '0 18 * * 1-5',
    taskPrompt: '晚报',
  })
  await act('controlRoutine', { deploymentId: manuallyPausedRoutine.deployment.id, op: 'pause' })

  const pausedRes = await act('pauseBot', { botId: createdRes.bot.id })
  assert.equal(pausedRes.ok, true)
  assert.equal(pausedRes.bot.paused, true)
  assert.deepEqual(pausedRes.pausedRoutineIds, [activeRoutine.deployment.id])
  assert.equal(connectionLabel({ configured: true }, pausedRes.bot, {}), '已暂停')
  assert.equal(connectionTone({ configured: true }, {}, 'idle', '', true, pausedRes.bot), 'paused')
  assert.equal(rosterSummary(pausedRes.bot, [], {}, '空闲').paused, true)

  const blockedSend = await act('sendBotMessage', { botId: createdRes.bot.id, text: '暂停期间误发' })
  assert.equal(blockedSend.ok, false)
  assert.match(blockedSend.error, /已暂停/)

  const resumedRes = await act('resumeBot', { botId: createdRes.bot.id })
  assert.equal(resumedRes.ok, true)
  assert.equal(Boolean(resumedRes.bot.paused), false)
  assert.deepEqual(resumedRes.resumedRoutineIds, [activeRoutine.deployment.id])
  // Routine that was already manually paused before `pauseBot` stays paused!
  const afterRoutines = await routines.listRoutines(client, createdRes.bot.id)
  assert.equal(afterRoutines.find((d) => d.id === activeRoutine.deployment.id)?.status, 'active')
  assert.equal(afterRoutines.find((d) => d.id === manuallyPausedRoutine.deployment.id)?.status, 'paused')

  // 4. UI pure helpers: botItems pinning, selection-first quoting & last-bot cloud computer release warnings
  const sorted = botItems(
    [
      { id: 'b1', name: 'Alpha' },
      { id: 'b2', name: 'Beta' },
      { id: 'b3', name: 'Gamma' },
    ],
    'b3',
  )
  assert.deepEqual(sorted.map((b: any) => [b.id, b.pinned]), [
    ['b3', true],
    ['b1', false],
    ['b2', false],
  ])

  assert.equal(formatQuoteText('  仅引用划词选中的第二段结论  ', '整篇长回复全文'), '「仅引用划词选中的第二段结论」')
  assert.equal(formatQuoteText('   ', '无选区时回退原回复'), '「无选区时回退原回复」')

  const multiWarn = archiveBotWarningText(
    { id: 'b1' },
    [{ id: 'b1' }, { id: 'b2' }],
    [{ id: 'env_shared', config: { type: 'cloud', runtime_mode: 'shared' } }],
    'env_shared',
  )
  assert.ok(!multiWarn.includes('最后一个托管 Bot'))

  const lastManagedWarn = archiveBotWarningText(
    { id: 'b1' },
    [{ id: 'b1' }],
    [{ id: 'env_shared', config: { type: 'cloud', runtime_mode: 'shared' } }],
    'env_shared',
  )
  assert.ok(lastManagedWarn.includes('最后一个托管 Bot'))
  assert.ok(lastManagedWarn.includes('30 天'))

  const lastByocWarn = archiveBotWarningText(
    { id: 'b1' },
    [{ id: 'b1' }],
    [{ id: 'env_byoc', config: { type: 'self_hosted' } }],
    'env_byoc',
  )
  assert.ok(lastByocWarn.includes('自托管（BYOC）'))
  assert.ok(lastByocWarn.includes('不会自动释放'))
})
