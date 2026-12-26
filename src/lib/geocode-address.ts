export interface GeocodeMatch {
  lat: number
  lng: number
  label: string
  postcode: string | null
}

interface NominatimResult {
  lat: string
  lon: string
  display_name: string
  address?: { postcode?: string; country_code?: string }
}

const NOMINATIM_URL = 'https://nominatim.openstreetmap.org/search'
const USER_AGENT = 'StickeeElectorateLookup/1.0 (https://stickee.apps.grok.bot; civic electorate lookup)'

export async function geocodeAustralianAddress(query: string, postcode?: string | null): Promise<GeocodeMatch | null> {
  const trimmed = query.trim()
  if (trimmed.length < 3 || trimmed.length > 180) return null

  const search = postcode && !trimmed.includes(postcode) ? `${trimmed}, ${postcode}, Australia` : `${trimmed}, Australia`
  const url = new URL(NOMINATIM_URL)
  url.searchParams.set('q', search)
  url.searchParams.set('format', 'json')
  url.searchParams.set('addressdetails', '1')
  url.searchParams.set('countrycodes', 'au')
  url.searchParams.set('limit', '5')

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 8000)
  try {
    const response = await fetch(url, {
      headers: { 'User-Agent': USER_AGENT, Accept: 'application/json' },
      signal: controller.signal,
      cache: 'no-store',
    })
    if (!response.ok) return null
    const results = (await response.json()) as NominatimResult[]
    if (!Array.isArray(results) || results.length === 0) return null

    const preferred = postcode
      ? results.find(item => item.address?.postcode === postcode) ?? results[0]
      : results[0]
    const lat = Number(preferred.lat)
    const lng = Number(preferred.lon)
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null
    if (preferred.address?.country_code && preferred.address.country_code !== 'au') return null

    return {
      lat,
      lng,
      label: preferred.display_name,
      postcode: preferred.address?.postcode ?? null,
    }
  } catch {
    return null
  } finally {
    clearTimeout(timer)
  }
}
