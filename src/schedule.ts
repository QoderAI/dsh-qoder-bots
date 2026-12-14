import { Cron } from 'croner'

// Parsing and preview are local. Only Qoder Cloud schedules runs.
export function nextRuns(expression: string, timezone: string, from = new Date()) {
  const value = expression.trim()
  if (value.startsWith('@')) throw new Error('shortcut is not supported · 请填写五段 Cron')
  if (value.split(/\s+/).length !== 5)
    throw new Error('expected a 5-field POSIX cron expression · 请依次填写分、时、日、月、星期')
  const withoutNames = value.replace(
    /JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC|SUN|MON|TUE|WED|THU|FRI|SAT/gi,
    '',
  )
  if (/[^0-9*/ ,\-\s]/.test(withoutNames))
    throw new Error('special characters are not supported · 请使用标准五段 Cron')
  new Intl.DateTimeFormat('zh-CN', { timeZone: timezone })
  const job = new Cron(value.replace(/\s+/g, ' '), { timezone, paused: true })
  const dates = job.nextRuns(3, from)
  if (!dates.length) throw new Error('此表达式没有可执行的日期')
  return dates
}
