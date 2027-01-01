import snapshot from '@/data/odds-history/polymarket.json'
import type { OutsideMarketEvent, OutsideOutcome } from '@/lib/outside-markets'

export interface HistoryPoint {
  capturedAt: string
  events: Array<{
    slug: string
    outcomes: OutsideOutcome[]
  }>
}

export interface OddsSnapshotFile {
  source: string
  capturedAt: string | null
  events: Array<{
    slug?: string
    title: string
    url: string
    source?: 'Polymarket'
    updatedAt?: string | null
    sourceUpdatedAt?: string | null
    outcomes: OutsideOutcome[]
  }>
  history: HistoryPoint[]
}

export interface OutcomeMovement {
  label: string
  yesPercent: number
  changePts: number | null
  sparkline: number[]
}

export interface SnapshotMarketEvent extends OutsideMarketEvent {
  slug: string
  movement: OutcomeMovement[]
  historyReady: boolean
}

const DAY_MS = 24 * 60 * 60 * 1000

export function findPastOutcome(
  history: HistoryPoint[],
  slug: string,
  label: string,
  capturedAt: string,
): number | null {
  const target = Date.parse(capturedAt) - DAY_MS
  let best: { at: number; value: number } | null = null
  for (const point of history) {
    const at = Date.parse(point.capturedAt)
    if (!Number.isFinite(at) || at > target) continue
    const event = point.events.find(item => item.slug === slug)
    const outcome = event?.outcomes.find(item => item.label === label)
    if (!outcome) continue
    if (!best || at > best.at) best = { at, value: outcome.yesPercent }
  }
  return best?.value ?? null
}

export function sparklineFor(history: HistoryPoint[], slug: string, label: string): number[] {
  return history
    .map(point => point.events.find(item => item.slug === slug)?.outcomes.find(item => item.label === label)?.yesPercent)
    .filter((value): value is number => typeof value === 'number')
}

export function formatChangePts(changePts: number | null): string {
  if (changePts === null) return 'Not enough history yet'
  if (changePts === 0) return 'Unchanged over 24 hours'
  const arrow = changePts > 0 ? '▲' : '▼'
  const amount = Math.abs(changePts)
  const shown = Number.isInteger(amount) ? String(amount) : amount.toFixed(1)
  return `${arrow} ${shown} pts`
}

export function buildOddsSnapshotView(data: OddsSnapshotFile): {
  capturedAt: string | null
  events: SnapshotMarketEvent[]
} {
  const capturedAt = data.capturedAt
  const history = Array.isArray(data.history) ? data.history : []
  const events = (data.events ?? []).map(event => {
    const slug = event.slug ?? event.url.split('/').pop() ?? event.title
    const movement = event.outcomes.map(outcome => {
      const past = capturedAt ? findPastOutcome(history, slug, outcome.label, capturedAt) : null
      const sparkline = sparklineFor(history, slug, outcome.label)
      return {
        label: outcome.label,
        yesPercent: outcome.yesPercent,
        changePts: past === null ? null : Math.round((outcome.yesPercent - past) * 10) / 10,
        sparkline,
      }
    })
    return {
      source: 'Polymarket' as const,
      title: event.title,
      url: event.url,
      updatedAt: capturedAt,
      outcomes: event.outcomes,
      slug,
      movement,
      historyReady: movement.some(item => item.changePts !== null && item.sparkline.length >= 2),
    }
  })
  return { capturedAt, events }
}

export function getOddsSnapshot() {
  return buildOddsSnapshotView(snapshot as unknown as OddsSnapshotFile)
}
