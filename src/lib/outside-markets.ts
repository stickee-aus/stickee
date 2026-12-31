export interface OutsideOutcome {
  label: string
  yesPercent: number
}

export interface OutsideMarketEvent {
  source: 'Polymarket'
  title: string
  url: string
  updatedAt: string | null
  outcomes: OutsideOutcome[]
}

const POLYMARKET_EVENTS = [
  'who-will-be-the-next-prime-minister-of-australia-after-the-next-election-20260610170604224',
  'new-south-wales-parliamentary-election-winner',
  'next-premier-of-new-south-wales',
  'will-labor-win-a-majority-in-the-2027-new-south-wales-state-election',
] as const

const PLACEHOLDER = /^(candidate|party)\s+[a-z]$/i

function parsePrices(raw: unknown): number | null {
  try {
    const prices = typeof raw === 'string' ? JSON.parse(raw) : raw
    if (!Array.isArray(prices) || prices.length === 0) return null
    const yes = Number(prices[0])
    if (!Number.isFinite(yes)) return null
    return Math.round(yes * 1000) / 10
  } catch {
    return null
  }
}

function outcomeLabel(market: { groupItemTitle?: string; question?: string }): string {
  const grouped = market.groupItemTitle?.trim()
  if (grouped) return grouped
  return (market.question ?? 'Outcome').replace(/^Will\s+/i, '').replace(/\?$/, '')
}

export function selectOutsideOutcomes(
  markets: Array<{
    groupItemTitle?: string
    question?: string
    outcomePrices?: unknown
    volume?: number | string | null
    closed?: boolean
  }>,
): OutsideOutcome[] {
  return markets
    .filter(market => !market.closed)
    .map(market => {
      const label = outcomeLabel(market)
      const yesPercent = parsePrices(market.outcomePrices)
      const volume = Number(market.volume ?? 0)
      return { label, yesPercent, volume }
    })
    .filter(item => item.yesPercent !== null && !PLACEHOLDER.test(item.label) && !(item.volume === 0 && item.yesPercent === 50))
    .sort((a, b) => (b.yesPercent ?? 0) - (a.yesPercent ?? 0))
    .slice(0, 4)
    .map(item => ({ label: item.label, yesPercent: item.yesPercent as number }))
}

async function fetchPolymarketEvent(slug: string): Promise<OutsideMarketEvent | null> {
  const response = await fetch(`https://gamma-api.polymarket.com/events?slug=${encodeURIComponent(slug)}`, {
    next: { revalidate: 600 },
    headers: { Accept: 'application/json' },
  })
  if (!response.ok) return null
  const payload = await response.json() as Array<{
    title?: string
    slug?: string
    updatedAt?: string
    markets?: Array<{
      groupItemTitle?: string
      question?: string
      outcomePrices?: unknown
      volume?: number | string | null
      closed?: boolean
    }>
  }>
  const event = Array.isArray(payload) ? payload[0] : null
  if (!event?.title || !event.slug) return null
  const outcomes = selectOutsideOutcomes(event.markets ?? [])
  if (outcomes.length === 0) return null
  return {
    source: 'Polymarket',
    title: event.title,
    url: `https://polymarket.com/event/${event.slug}`,
    updatedAt: event.updatedAt ?? null,
    outcomes,
  }
}

export async function getOutsideMarketEvents(): Promise<{
  events: OutsideMarketEvent[]
  fetchedAt: string
  error: string | null
}> {
  const fetchedAt = new Date().toISOString()
  try {
    const results = await Promise.all(POLYMARKET_EVENTS.map(slug => fetchPolymarketEvent(slug).catch(() => null)))
    return {
      events: results.filter((event): event is OutsideMarketEvent => event !== null),
      fetchedAt,
      error: null,
    }
  } catch {
    return { events: [], fetchedAt, error: 'Outside market odds could not be loaded.' }
  }
}
