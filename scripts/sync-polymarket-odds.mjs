#!/usr/bin/env node
/**
 * Snapshot Polymarket Gamma odds for the Australian events Stickee already shows.
 * Appends each successful snapshot, prunes entries older than 30 days, and writes
 * the repo file only when the stored payload changes. No API key. Does not fetch Kalshi.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

export const POLYMARKET_EVENT_SLUGS = [
  'who-will-be-the-next-prime-minister-of-australia-after-the-next-election-20260610170604224',
  'new-south-wales-parliamentary-election-winner',
  'next-premier-of-new-south-wales',
  'will-labor-win-a-majority-in-the-2027-new-south-wales-state-election',
]

const OUT_DIR = path.join(process.cwd(), 'src/data/odds-history')
const OUT_PATH = path.join(OUT_DIR, 'polymarket.json')
export const MAX_HISTORY_AGE_MS = 30 * 24 * 60 * 60 * 1000
const PLACEHOLDER = /^(candidate|party)\s+[a-z]$/i

export function parseYes(raw) {
  try {
    const prices = typeof raw === 'string' ? JSON.parse(raw) : raw
    if (!Array.isArray(prices) || prices.length === 0) return null
    const yes = Number(prices[0])
    return Number.isFinite(yes) ? Math.round(yes * 1000) / 10 : null
  } catch {
    return null
  }
}

function labelFor(market) {
  const grouped = market.groupItemTitle?.trim()
  if (grouped) return grouped
  return String(market.question ?? 'Outcome').replace(/^Will\s+/i, '').replace(/\?$/, '')
}

export function selectOutcomes(markets) {
  return (markets ?? [])
    .filter(market => !market.closed)
    .map(market => ({
      label: labelFor(market),
      yesPercent: parseYes(market.outcomePrices),
      volume: Number(market.volume ?? 0),
    }))
    .filter(item => item.yesPercent !== null && !PLACEHOLDER.test(item.label) && !(item.volume === 0 && item.yesPercent === 50))
    .sort((a, b) => b.yesPercent - a.yesPercent)
    .slice(0, 4)
    .map(({ label, yesPercent }) => ({ label, yesPercent }))
}

export function pruneHistory(history, nowMs = Date.now(), maxAgeMs = MAX_HISTORY_AGE_MS) {
  const cutoff = nowMs - maxAgeMs
  return (Array.isArray(history) ? history : []).filter(entry => {
    const at = Date.parse(entry?.capturedAt)
    return Number.isFinite(at) && at >= cutoff
  })
}

export function buildNextSnapshot({ existing, events, capturedAt, nowMs = Date.now() }) {
  const history = pruneHistory(existing?.history, nowMs)
  history.push({
    capturedAt,
    events: events.map(event => ({ slug: event.slug, outcomes: event.outcomes })),
  })
  return {
    source: 'Polymarket',
    capturedAt,
    events,
    history,
  }
}

async function fetchEvent(slug) {
  const response = await fetch(`https://gamma-api.polymarket.com/events?slug=${encodeURIComponent(slug)}`, {
    headers: { Accept: 'application/json' },
  })
  if (!response.ok) throw new Error(`Polymarket ${slug} returned ${response.status}`)
  const payload = await response.json()
  const event = Array.isArray(payload) ? payload[0] : null
  if (!event?.title || !event.slug) return null
  const outcomes = selectOutcomes(event.markets)
  if (outcomes.length === 0) return null
  return {
    slug: event.slug,
    title: event.title,
    url: `https://polymarket.com/event/${event.slug}`,
    sourceUpdatedAt: event.updatedAt ?? null,
    outcomes,
  }
}

async function readExisting() {
  try {
    return JSON.parse(await readFile(OUT_PATH, 'utf8'))
  } catch {
    return { source: 'Polymarket', capturedAt: null, events: [], history: [] }
  }
}

export async function syncPolymarketOdds({ now = new Date() } = {}) {
  const capturedAt = now.toISOString()
  const events = []
  for (const slug of POLYMARKET_EVENT_SLUGS) {
    const event = await fetchEvent(slug)
    if (event) events.push(event)
  }

  if (events.length === 0) {
    throw new Error('No Polymarket events returned')
  }

  const existing = await readExisting()
  const next = buildNextSnapshot({ existing, events, capturedAt, nowMs: now.getTime() })
  const serialized = `${JSON.stringify(next, null, 2)}\n`

  await mkdir(OUT_DIR, { recursive: true })
  let previousText = ''
  try {
    previousText = await readFile(OUT_PATH, 'utf8')
  } catch {
    previousText = ''
  }

  if (previousText === serialized) {
    return { changed: false, events: events.length, history: next.history.length }
  }

  await writeFile(OUT_PATH, serialized)
  return { changed: true, events: events.length, history: next.history.length }
}

const isDirectRun = process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href
if (isDirectRun) {
  try {
    const result = await syncPolymarketOdds()
    if (!result.changed) console.log('No odds snapshot change')
    else console.log(`Wrote ${result.events} events, ${result.history} history points`)
  } catch (error) {
    console.error(error instanceof Error ? error.message : 'Polymarket snapshot failed')
    process.exit(1)
  }
}
