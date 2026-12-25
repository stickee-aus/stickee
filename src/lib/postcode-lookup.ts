import mapping from '@/lib/postcode-electorates.json'

export interface PostcodeRecord {
  s: string
  e: string[]
  l?: Record<string, string>
}

export interface PostcodeLookupResult {
  postcode: string
  state: string
  electorates: string[]
  localities: { locality: string; electorate: string }[]
  source: string
}

const SOURCE =
  'Australian Electoral Commission locality-to-electorate list for the electorates represented in the current House of Representatives.'

export function normalizePostcode(raw: unknown): string | null {
  if (typeof raw !== 'string' && typeof raw !== 'number') return null
  const digits = String(raw).replace(/\D/g, '')
  if (digits.length !== 4) return null
  return digits
}

export function lookupPostcode(raw: unknown): PostcodeLookupResult | null {
  const postcode = normalizePostcode(raw)
  if (!postcode) return null
  const record = (mapping as Record<string, PostcodeRecord>)[postcode]
  if (!record) return null

  const localities = record.l
    ? Object.entries(record.l)
        .map(([locality, electorate]) => ({ locality, electorate }))
        .sort((a, b) => a.locality.localeCompare(b.locality, 'en-AU'))
    : []

  return {
    postcode,
    state: record.s,
    electorates: record.e,
    localities,
    source: SOURCE,
  }
}
