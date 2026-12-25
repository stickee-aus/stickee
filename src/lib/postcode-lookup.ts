import mapping from '@/lib/postcode-electorates.json'

export interface PostcodeRecord {
  s: string
  e: string[]
  l?: Record<string, string[]>
}

export interface PostcodeLookupResult {
  postcode: string
  state: string
  electorates: string[]
  localities: { locality: string; electorates: string[] }[]
  source: string
}

const SOURCE =
  'Australian Electoral Commission locality-to-electorate list for the electorates represented in the current House of Representatives.'

export function normalizePostcode(raw: unknown): string | null {
  if (typeof raw !== 'string' && typeof raw !== 'number') return null
  let digits = String(raw).replace(/\D/g, '')
  if (digits.length === 3 && /^[89]/.test(digits)) digits = digits.padStart(4, '0')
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
        .map(([locality, electorates]) => ({ locality, electorates }))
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

export function electoratesForLocality(result: PostcodeLookupResult, locality: string): string[] {
  const match = result.localities.find(item => item.locality.toLowerCase() === locality.trim().toLowerCase())
  return match?.electorates ?? []
}
