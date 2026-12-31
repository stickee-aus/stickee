import datasetJson from '@/data/state-districts.json'

export interface StateDistrictMatch {
  state: string
  district: string
  region: string | null
  upperHouse: string | null
  note: string | null
  source: string
  sourceUrl: string
  licence: string
  retrieved: string
}

interface DistrictBoundary {
  name: string
  region?: string
  bbox: [number, number, number, number]
  rings: [number, number][][]
}

interface StateBlock {
  source: string
  sourceUrl: string
  licence: string
  note?: string
  upperHouse?: string
  districts: DistrictBoundary[]
}

interface StateDistrictDataset {
  retrieved: string
  states: Record<string, StateBlock>
  unavailable: Record<string, string>
}

let cached: StateDistrictDataset | null = null

function loadDataset(): StateDistrictDataset {
  if (!cached) cached = datasetJson as unknown as StateDistrictDataset
  return cached
}

function pointInRing(lng: number, lat: number, ring: [number, number][]): boolean {
  let inside = false
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i]
    const [xj, yj] = ring[j]
    const intersects = yi > lat !== yj > lat && lng < ((xj - xi) * (lat - yi)) / (yj - yi) + xi
    if (intersects) inside = !inside
  }
  return inside
}

function pointInDistrict(lng: number, lat: number, district: DistrictBoundary): boolean {
  const [minLng, minLat, maxLng, maxLat] = district.bbox
  if (lng < minLng || lng > maxLng || lat < minLat || lat > maxLat) return false
  let inside = false
  for (const ring of district.rings) {
    if (pointInRing(lng, lat, ring)) inside = !inside
  }
  return inside
}

export function stateDistrictUnavailable(state: string): string | null {
  return loadDataset().unavailable[state] ?? null
}

export function lookupStateDistrict(lat: number, lng: number, state: string): StateDistrictMatch | null {
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null
  const dataset = loadDataset()
  const block = dataset.states[state]
  if (!block) return null
  const matches = block.districts.filter(district => pointInDistrict(lng, lat, district))
  if (matches.length !== 1) return null
  return {
    state,
    district: matches[0].name,
    region: matches[0].region ?? null,
    upperHouse: block.upperHouse ?? null,
    note: block.note ?? null,
    source: block.source,
    sourceUrl: block.sourceUrl,
    licence: block.licence,
    retrieved: dataset.retrieved,
  }
}
