import boundaries from '@/lib/division-boundaries.json'

export interface DivisionMatch {
  electorate: string
  state: string
}

interface DivisionBoundary {
  name: string
  state: string
  bbox: [number, number, number, number]
  rings: [number, number][][]
}

const DIVISIONS = boundaries.divisions as DivisionBoundary[]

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

function pointInDivision(lng: number, lat: number, division: DivisionBoundary): boolean {
  const [minLng, minLat, maxLng, maxLat] = division.bbox
  if (lng < minLng || lng > maxLng || lat < minLat || lat > maxLat) return false
  let inside = false
  for (const ring of division.rings) {
    if (pointInRing(lng, lat, ring)) inside = !inside
  }
  return inside
}

export function lookupDivision(lat: number, lng: number): DivisionMatch | null {
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null
  if (lat < -44 || lat > -9 || lng < 96 || lng > 168) return null

  const matches = DIVISIONS.filter(division => pointInDivision(lng, lat, division))
  if (matches.length !== 1) return null
  return { electorate: matches[0].name, state: matches[0].state }
}

export const DIVISION_BOUNDARY_SOURCE = boundaries.source
export const DIVISION_BOUNDARY_SOURCE_URL = boundaries.sourceUrl
