export function formatUpdatedAgo(iso: string | null | undefined, now = new Date()): string {
  if (!iso) return 'Update time unavailable'
  const then = Date.parse(iso)
  if (!Number.isFinite(then)) return 'Update time unavailable'
  const minutes = Math.max(0, Math.round((now.getTime() - then) / 60000))
  if (minutes < 1) return 'Updated just now'
  if (minutes === 1) return 'Updated 1 min ago'
  if (minutes < 60) return `Updated ${minutes} min ago`
  const hours = Math.round(minutes / 60)
  if (hours === 1) return 'Updated 1 hour ago'
  if (hours < 48) return `Updated ${hours} hours ago`
  const days = Math.round(hours / 24)
  return `Updated ${days} days ago`
}

export function brisbaneToday(now = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Australia/Brisbane',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now)
}

export function daysUntil(targetIso: string, now = new Date()): number {
  const today = brisbaneToday(now)
  const start = Date.parse(`${today}T00:00:00+10:00`)
  const end = Date.parse(`${targetIso}T00:00:00+10:00`)
  return Math.round((end - start) / 86400000)
}

export function countdownLabel(kind: 'nsw' | 'sitting', days: number): string {
  if (days > 1) return kind === 'nsw' ? `NSW election in ${days} days` : `Parliament sits again in ${days} days`
  if (days === 1) return kind === 'nsw' ? 'NSW election in 1 day' : 'Parliament sits again in 1 day'
  if (days === 0) return kind === 'nsw' ? 'NSW election is today' : 'Parliament sits today'
  return kind === 'nsw' ? 'NSW election date has passed' : 'No further 2027 House sitting is listed'
}
