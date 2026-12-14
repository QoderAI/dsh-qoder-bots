import test from 'node:test'
import { apiAction, apiGet } from '../src/ui/api.js'
import { nextRuns } from '../src/schedule.ts'
import { validatePosixCron5 } from '../src/routines.ts'
import assert from 'node:assert/strict'
import {
  createPanelRegistry,
  availableName,
  latestBot,
  matchMessages,
  taskItems,
  filterInbox,
  mergeApprovals,
  credits,
  formatDate,
} from '../src/ui/workbench.js'
import { fileKind, previewText } from '../src/ui/file-types.js'

test('uncertain writes are never repeated and cancellations stay distinguishable', async (t) => {
  const fetch = t.mock.method(globalThis, 'fetch', async () => {
    throw Error('connection lost')
  })
  await assert.rejects(apiAction('newTask', { botId: 'a' }), /核对执行结果/)
  assert.equal(fetch.mock.callCount(), 1)
  await assert.rejects(apiGet('/dashboard'), /请检查网络/)
  const controller = new AbortController()
  controller.abort()
  await assert.rejects(apiGet('/dashboard', {}, controller.signal), /connection lost/)
})

test('message search returns bounded recent text with the original message IDs', () => {
  const messages = Array.from({ length: 30 }, (_, i) => ({
    id: String(i),
    text: '前面'.repeat(20) + 'CSV 正文',
    role: 'assistant',
  }))
  assert.equal(matchMessages(messages, '').length, 0)
  const results = matchMessages(messages, ' csv ')
  assert.equal(results.length, 20)
  assert.equal(results[0]?.id, '29')
  assert.match(results[0]!.excerpt, /^….*CSV 正文/)
})

test('default Bot and team names skip existing names regardless of case and stay within 64 characters', () => {
  assert.equal(availableName('worker', []), 'worker')
  assert.equal(availableName('worker', [{ name: 'Worker' }, { name: 'WORKER-2' }]), 'worker-3')
  const name = 'a'.repeat(64)
  assert.equal(availableName(name, [{ name }]), 'a'.repeat(62) + '-2')
})

test('settings keep the newest version of the selected Bot before the next dashboard poll', () => {
  const initial = { id: 'a', version: 1 }
  const bound = { id: 'a', version: 2, primarySessionId: 'session-a' }
  assert.equal(latestBot(initial, bound), bound)
  assert.equal(latestBot(bound, initial), bound)
  assert.equal(latestBot(bound, { id: 'b', version: 3 }), bound)
  assert.equal(latestBot(bound, undefined), bound)
  assert.equal(latestBot(undefined, bound), undefined)
})

test('panel registrations must be unique and renderable', () => {
  const x = { id: 'history', label: '历史', render: () => null }
  assert.equal(createPanelRegistry([x])[0], x)
  assert.throws(() => createPanelRegistry([x, x]), /重复/)
  assert.throws(() => createPanelRegistry([{ ...x, render: null }]), /无效/)
})
test('tasks support pinned, busy, usage and search filters without changing server rows', () => {
  const tasks = [
    { id: 'a', status: 'idle' },
    { id: 'b', title: '复核', status: 'running', usage: { total_credits: 3 } },
    { id: 'c', status: 'rescheduling', updated_at: '2026-01-01', usage: { total_credits: 0 } },
  ]
  const ids = (...args: string[]) =>
    taskItems(tasks, ...args)
      .map((t: any) => t.id)
      .join('')
  assert.equal(ids('a'), 'acb')
  assert.equal(ids('a', '', 'pinned'), 'a')
  assert.equal(ids('a', '', 'running'), 'cb')
  assert.equal(ids('', ' B '), 'b')
  assert.equal(ids('', '复核'), 'b')
  assert.equal(ids('', '', 'all', 'usage'), 'bca')
  assert.equal('pinned' in tasks[0]!, false)
  assert.equal(credits(0), '0 Credits')
  assert.equal(credits(null), '用量未知')
  assert.equal(formatDate('bad'), '—')
})
test('approval count uses fresh active-session data and preserves other sessions', () => {
  const a = { remoteSessionId: 'a' },
    b = { remoteSessionId: 'b' },
    dash = { pendingApprovals: [a, b] }
  assert.deepEqual(mergeApprovals(dash, { remoteSessionId: 'a', pendingApprovals: [] }), [b])
  assert.deepEqual(mergeApprovals(dash, null), [a, b])
  const runs = [
    { id: 'x', routineName: '晚报' },
    { id: 'y', error: { message: 'error' } },
  ]
  assert.deepEqual(filterInbox(runs, new Set(['x']), '未读', ''), [runs[1]])
  assert.deepEqual(filterInbox(runs, new Set(), '全部', '晚报'), [runs[0]])
  assert.deepEqual(filterInbox(runs, new Set(), '待审批', ''), [])
})
test('schedule previews honour timezones, weekdays and five-field cron ranges', () => {
  const from = new Date('2026-12-11T01:00:01.000Z')
  assert.deepEqual(
    nextRuns('0 9 * * 1-5', 'Asia/Shanghai', from).map((t) => t.toISOString()),
    ['2026-12-14T01:00:00.000Z', '2026-12-15T01:00:00.000Z', '2026-12-16T01:00:00.000Z'],
  )
  assert.equal(nextRuns('0 9 * * 1-5', 'UTC', from)[0]?.toISOString(), '2026-12-11T09:00:00.000Z')
  for (const expr of [
    '60 9 * * *',
    '-1 9 * * *',
    '0 25 * * *',
    '0 9 * 14 *',
    '0 9 31 2 *',
    '0 9 * * 8',
    '0 */0 * * *',
    '@daily',
  ])
    assert.ok(validatePosixCron5(expr), expr)
  assert.ok(validatePosixCron5('0 9 * * *', 'Bad/Zone'))
  assert.equal(validatePosixCron5('0 9 * * WED'), undefined)
})

test('file previews handle missing extensions and oversized numbers without losing data', () => {
  assert.equal(fileKind('回复.CSV'), 'table')
  assert.equal(fileKind('sheet.tsv'), 'table')
  assert.equal(fileKind('file_123', 'image/png'), 'image')
  assert.equal(fileKind('page.html'), 'text')
  assert.equal(fileKind('page.svg', 'image/svg+xml'), 'download')
  assert.equal(fileKind('secret.bin'), 'download')
  const json = '{"id":1234567890123456789}'
  assert.equal(previewText('json', json), json)
  assert.equal(previewText('json', 'bad'), 'bad')
  assert.equal(previewText('json', '[1]'), '[\n  1\n]')
})
