const API_BASE = '/api/qoder-bots'
async function request(path, options) {
  const signal = options.signal ?? AbortSignal.timeout(90000)
  let response, result
  try {
    response = await fetch(API_BASE + path, { credentials: 'same-origin', ...options, signal })
    result = await response.json()
  } catch (err) {
    if (signal.aborted && signal.reason?.name === 'AbortError') throw err
    if (response && !response.ok) throw new Error('请求失败 (HTTP ' + response.status + ')')
    const reason = signal.aborted ? '请求超时' : '未收到有效响应'
    throw new Error(
      options.method === 'POST' && !options.signal
        ? reason + '，请先刷新并核对执行结果，避免重复提交。'
        : reason + '，请检查网络后重试。',
    )
  }
  if (!response.ok || !result || result.ok === false)
    throw new Error(result?.error || '请求失败 (HTTP ' + response.status + ')')
  return result
}
export function apiGet(path, params, signal) {
  return request(path + (params ? '?' + new URLSearchParams(params) : ''), {
    signal,
    headers: { accept: 'application/json' },
  })
}
export function apiAction(action, payload, signal) {
  return request('/action', {
    method: 'POST',
    signal,
    headers: { 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify({ ...payload, action }),
  })
}
export function fileUrl(fileId, filename, inline) {
  const q = new URLSearchParams({ id: fileId })
  if (filename) q.set('name', filename)
  if (inline) q.set('inline', '1')
  return API_BASE + '/file?' + q.toString()
}
export function formatTimeAgo(iso) {
  if (!iso) return ''
  const ms = Date.now() - Date.parse(iso)
  if (!Number.isFinite(ms)) return ''
  const sec = Math.max(0, Math.floor(ms / 1000))
  if (sec < 60) return sec <= 5 ? '刚刚' : sec + ' 秒前'
  const min = Math.floor(sec / 60)
  if (min < 60) return min + ' 分钟前'
  const hr = Math.floor(min / 60)
  if (hr < 24) return hr + ' 小时前'
  return Math.floor(hr / 24) + ' 天前'
}
