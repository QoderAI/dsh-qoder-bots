// Store drafts only for the lifetime of the tab. Keep working if storage is blocked.
export function makeHooks(React) {
  const cache = new Map()
  function writeDraft(key, value) {
    cache.set(key, value)
    const storageKey = 'qoder.bots.' + key
    try {
      if (value == null) sessionStorage.removeItem(storageKey)
      else sessionStorage.setItem(storageKey, value)
    } catch {}
  }
  function useDraft(key, initial = '') {
    const [, render] = React.useReducer((n) => n + 1, 0)
    const storageKey = 'qoder.bots.' + key
    if (!cache.has(key)) {
      try {
        cache.set(key, sessionStorage.getItem(storageKey))
      } catch {
        cache.set(key, null)
      }
    }
    const update = React.useCallback(
      (value) => {
        writeDraft(key, typeof value === 'function' ? value(cache.get(key) ?? initial) : value)
        render()
      },
      [key, initial],
    )
    return [cache.get(key) ?? initial, update, cache.get(key) != null]
  }

  // A write outlives its panel. A reopened editor must wait for it before reading the saved version.
  const writes = new Map()
  const listeners = new Set()
  function subscribe(listener) {
    listeners.add(listener)
    return () => listeners.delete(listener)
  }
  function usePending(key) {
    const instance = React.useRef(null)
    const owner = React.useSyncExternalStore(subscribe, () => writes.get(key))
    function setPending(value) {
      if (value) writes.set(key, instance)
      else if (writes.get(key) === instance) writes.delete(key)
      for (const listener of listeners) listener()
    }
    return [!!owner, setPending, !!owner && owner !== instance]
  }

  // Each request belongs to one selection. Cancel superseded reads, including on unmount.
  function usePolling(key, read, interval) {
    const [result, set] = React.useState({})
    const current = React.useRef()
    const reader = React.useRef(read)
    React.useLayoutEffect(() => {
      reader.current = read
    })
    const refresh = React.useCallback(async () => {
      if (!key || current.current?.key !== key) return
      // Read and commit only while this key is the visible selection.
      const state = current.current
      state.request?.abort()
      const request = (state.request = new AbortController())
      try {
        const data = await reader.current(AbortSignal.any([request.signal, AbortSignal.timeout(30000)]))
        if (!request.signal.aborted) set({ key, data, at: Date.now() })
      } catch (err) {
        if (!request.signal.aborted)
          set((prev) => ({ ...(prev.key === key ? prev : {}), key, error: err.message }))
      } finally {
        if (state.request === request) state.request = null
      }
    }, [key])
    React.useEffect(() => {
      if (!key) return
      const state = (current.current = { key })
      const sync = () => {
        if (!document.hidden && !state.request) void refresh()
      }
      // Initial reads and explicit changes must work in a background tab too.
      void refresh()
      document.addEventListener('visibilitychange', sync)
      window.addEventListener('online', sync)
      return () => {
        current.current = null
        state.request?.abort()
        document.removeEventListener('visibilitychange', sync)
        window.removeEventListener('online', sync)
      }
    }, [refresh])
    const view = result.key === key ? result : {}
    const ms = interval(view.data)
    React.useEffect(() => {
      if (!key || !ms) return
      const timer = setInterval(() => {
        if (!document.hidden && !current.current?.request) void refresh()
      }, ms)
      return () => clearInterval(timer)
    }, [ms, refresh])
    return [view.data, refresh, view.error, view.at]
  }
  return { useDraft, usePolling, usePending, writeDraft }
}
