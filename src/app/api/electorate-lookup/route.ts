import { NextRequest } from 'next/server'
import { lookupPostcode, normalizePostcode } from '@/lib/postcode-lookup'
import { lookupDivision } from '@/lib/division-lookup'
import { lookupStateDistrict, stateDistrictUnavailable } from '@/lib/state-district-lookup'
import { geocodeAustralianAddress } from '@/lib/geocode-address'

function postcodeResponse(raw: unknown) {
  const postcode = normalizePostcode(raw)
  if (!postcode) {
    return Response.json({ error: 'Enter a 4-digit Australian postcode.' }, { status: 400 })
  }
  const result = lookupPostcode(postcode)
  if (!result) {
    return Response.json({ error: 'Postcode not found in the AEC locality list.' }, { status: 404 })
  }
  return Response.json(result)
}

function divisionResponse(lat: number, lng: number) {
  const match = lookupDivision(lat, lng)
  if (!match) {
    return Response.json({ error: 'No federal electorate matched that location.' }, { status: 404 })
  }
  const stateDistrict = lookupStateDistrict(lat, lng, match.state)
  return Response.json({
    ...match,
    lat,
    lng,
    stateDistrict,
    stateDistrictUnavailable: stateDistrict ? null : stateDistrictUnavailable(match.state),
  })
}

export async function GET(request: NextRequest) {
  const lat = request.nextUrl.searchParams.get('lat')
  const lng = request.nextUrl.searchParams.get('lng')
  if (lat !== null && lng !== null) {
    return divisionResponse(Number(lat), Number(lng))
  }
  return postcodeResponse(request.nextUrl.searchParams.get('postcode'))
}

export async function POST(request: NextRequest) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return Response.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const payload = body as Record<string, unknown>
  if (payload.postcode !== undefined && payload.address === undefined && payload.lat === undefined) {
    return postcodeResponse(payload.postcode)
  }

  if (typeof payload.address === 'string') {
    const postcode = typeof payload.postcode === 'string' ? normalizePostcode(payload.postcode) : null
    const geocoded = await geocodeAustralianAddress(payload.address, postcode)
    if (!geocoded) {
      return Response.json({ error: 'Stickee could not find that address.' }, { status: 404 })
    }
    const match = lookupDivision(geocoded.lat, geocoded.lng)
    if (!match) {
      return Response.json({ error: 'No federal electorate matched that address.' }, { status: 404 })
    }
    if (postcode) {
      const locality = lookupPostcode(postcode)
      if (locality && !locality.electorates.includes(match.electorate)) {
        return Response.json({ error: 'That address did not match this postcode.' }, { status: 422 })
      }
    }
    const stateDistrict = lookupStateDistrict(geocoded.lat, geocoded.lng, match.state)
    return Response.json({
      ...match,
      lat: geocoded.lat,
      lng: geocoded.lng,
      label: geocoded.label,
      postcode: geocoded.postcode ?? postcode,
      stateDistrict,
      stateDistrictUnavailable: stateDistrict ? null : stateDistrictUnavailable(match.state),
    })
  }

  const lat = payload.lat
  const lng = payload.lng
  if (typeof lat !== 'number' || typeof lng !== 'number') {
    return Response.json({ error: 'lat and lng required' }, { status: 400 })
  }
  return divisionResponse(lat, lng)
}
