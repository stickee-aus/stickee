#!/usr/bin/env node
/**
 * Build Stickee's static House and Senate division datasets from OpenAustralia
 * parsed Hansard XML.
 *
 * Indexes:
 * https://data.openaustralia.org.au/rewritexml/representatives_debates/
 * https://data.openaustralia.org.au/rewritexml/senate_debates/
 *
 * Incremental: fetch sitting days that are not already stored, and re-check
 * sitting days in the 14 days up to the newest indexed sitting day.
 *
 * Usage: node scripts/sync-hansard-divisions.mjs
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import {
  filesToFetch,
  indexSittingFiles,
  mergeDivisionDays,
  parseDivisions,
} from './lib/hansard-divisions.mjs'
import {
  USER_AGENT,
  assertDivisionDataset,
  fetchText,
  readJson,
  sleep,
  writeDataset,
} from './lib/parliament-dataset.mjs'

const START_DATE = '2025-07-22'
const REVISION_DAYS = 14
const REQUEST_GAP_MS = 400
const CACHE_DIR = path.join('/tmp', 'stickee-hansard')

const HOUSE_ALIASES = {
  'cook|p': 'mp-labor-27',
  "o'brien|e": 'mp-coalition-24',
}

const CHAMBERS = {
  house: {
    label: 'House of Representatives',
    indexUrl: 'https://data.openaustralia.org.au/rewritexml/representatives_debates/',
    outPath: path.join(process.cwd(), 'src/data/mp-voting-records.json'),
    memberCount: 150,
    cachePrefix: 'house',
    urlForDate: date => `https://www.openaustralia.org.au/debates/?id=${date}`,
  },
  senate: {
    label: 'Senate',
    indexUrl: 'https://data.openaustralia.org.au/rewritexml/senate_debates/',
    outPath: path.join(process.cwd(), 'src/data/senate-voting-records.json'),
    memberCount: 76,
    cachePrefix: 'senate',
    urlForDate: date => `https://www.openaustralia.org.au/senate/?id=${date}`,
  },
}

function parseQuotedRecords(source, pattern) {
  const records = []
  let match
  while ((match = pattern.exec(source))) records.push(match)
  return records
}

async function loadHouseMembers() {
  const source = await readFile(path.join(process.cwd(), 'src/lib/mock-data.ts'), 'utf8')
  const mps = parseQuotedRecords(
    source,
    /\{\s*id:\s*'([^']+)',\s*name:\s*(?:'([^']+)'|"([^"]+)"),\s*party:\s*(?:'([^']+)'|"([^"]+)"),\s*electorate:\s*(?:'([^']+)'|"([^"]+)")/g,
  ).map(match => ({
    id: match[1],
    name: match[2] ?? match[3],
    party: match[4] ?? match[5],
    electorate: match[6] ?? match[7],
  }))
  if (mps.length !== 150) throw new Error(`Expected 150 MPs, found ${mps.length}`)
  return [
    ...mps,
    { id: 'former-sussan-ley', name: 'Sussan Ley', party: 'Coalition', electorate: 'Farrer' },
  ]
}

async function loadSenators() {
  const source = await readFile(path.join(process.cwd(), 'src/data/senators.ts'), 'utf8')
  const senators = parseQuotedRecords(
    source,
    /\{\s*id:\s*'([^']+)',\s*name:\s*(?:'([^']+)'|"([^"]+)"),\s*party:\s*(?:'([^']+)'|"([^"]+)")/g,
  ).map(match => ({
    id: match[1],
    name: match[2] ?? match[3],
    party: match[4] ?? match[5],
  }))
  if (senators.length !== 76) throw new Error(`Expected 76 senators, found ${senators.length}`)
  return senators
}

async function loadXml(chamber, file, refresh) {
  const cached = path.join(CACHE_DIR, `${chamber.cachePrefix}-${file}`)
  if (!refresh) {
    try {
      return await readFile(cached, 'utf8')
    } catch {
      // Cache miss falls through to the network.
    }
  }
  const response = await fetchText(chamber.indexUrl + file)
  if (!response.ok) throw new Error(`${response.status} ${chamber.indexUrl + file}`)
  await writeFile(cached, response.body)
  await sleep(REQUEST_GAP_MS)
  return response.body
}

function existingDates(dataset) {
  if (Array.isArray(dataset?.provenance?.sittingDayDates) && dataset.provenance.sittingDayDates.length > 0) {
    return new Set(dataset.provenance.sittingDayDates)
  }
  return new Set((dataset?.divisions ?? []).map(division => division.date))
}

async function syncChamber(key, members, aliases) {
  const chamber = CHAMBERS[key]
  const previous = await readJson(chamber.outPath)
  const index = await fetchText(chamber.indexUrl)
  if (!index.ok) throw new Error(`${index.status} ${chamber.indexUrl}`)
  const files = indexSittingFiles(index.body, START_DATE)
  if (files.length === 0) throw new Error(`${chamber.label} index contained no sitting days`)

  const refreshFiles = filesToFetch(files, existingDates(previous), REVISION_DAYS)
  const refreshSet = new Set(refreshFiles)
  const refreshedByDate = new Map()
  const unmatched = new Map()

  for (const file of refreshFiles) {
    const xml = await loadXml(chamber, file, true)
    const date = file.slice(0, 10)
    const parsed = parseDivisions(xml, date, {
      members,
      aliases,
      chamberLabel: chamber.label,
      urlForDate: chamber.urlForDate,
    })
    refreshedByDate.set(date, parsed)
    for (const [name, count] of parsed.unmatched) {
      unmatched.set(name, (unmatched.get(name) ?? 0) + count)
    }
    process.stdout.write(`${key} ${file} divisions ${parsed.divisionCount}\n`)
  }

  // Days outside the refresh window stay as stored. A first run refreshes every day.
  if (previous && refreshFiles.length !== files.length) {
    const storedDates = existingDates(previous)
    for (const file of files) {
      const date = file.slice(0, 10)
      if (!storedDates.has(date) && !refreshSet.has(file)) {
        throw new Error(`${chamber.label} is missing stored sitting day ${date}`)
      }
    }
  }

  const merged = previous && refreshFiles.length !== files.length
    ? mergeDivisionDays(previous, refreshedByDate, members)
    : mergeDivisionDays(null, refreshedByDate, members)

  // A sitting day can be indexed before any division is recorded. Keep the day
  // in provenance even when it contributes no division rows.
  const sittingDays = files.length
  const retrievedAt = new Date().toISOString()
  const dataset = {
    provenance: {
      source: `Parliament of Australia ${chamber.label} Hansard, via OpenAustralia parsed XML`,
      licence: 'Parliamentary material: Copyright Commonwealth of Australia, CC BY-NC-ND. OpenAustralia parsed XML index.',
      indexUrl: chamber.indexUrl,
      chamber: chamber.label,
      parliament: '48th Parliament',
      from: merged.divisions[0]?.date ?? null,
      to: merged.divisions.at(-1)?.date ?? null,
      dataUpTo: merged.divisions.at(-1)?.date ?? files.at(-1)?.slice(0, 10) ?? null,
      sittingDays,
      sittingDayDates: files.map(file => file.slice(0, 10)),
      divisionCount: merged.divisions.length,
      retrieved: retrievedAt.slice(0, 10),
      retrievedAt,
      revisionDays: REVISION_DAYS,
      refreshedDays: refreshFiles.length,
    },
    divisions: merged.divisions,
    votes: merged.votes,
  }

  assertDivisionDataset(dataset, { memberCount: chamber.memberCount, label: chamber.label })
  const previousCount = previous?.divisions?.length ?? 0
  await writeDataset(chamber.outPath, dataset, previous, {
    countOf: data => data.divisions?.length ?? 0,
    label: chamber.label,
  })

  return {
    chamber: chamber.label,
    sittingDays,
    refreshedDays: refreshFiles.length,
    divisions: merged.divisions.length,
    previousDivisions: previousCount,
    newDivisions: merged.divisions.length - previousCount,
    from: dataset.provenance.from,
    to: dataset.provenance.to,
    unmatched: [...unmatched.entries()].sort((a, b) => b[1] - a[1]).slice(0, 20),
  }
}

async function main() {
  await mkdir(CACHE_DIR, { recursive: true })
  const houseMembers = await loadHouseMembers()
  const senators = await loadSenators()
  const house = await syncChamber('house', houseMembers, HOUSE_ALIASES)
  const senate = await syncChamber('senate', senators, {})
  console.log(JSON.stringify({ userAgent: USER_AGENT, house, senate }, null, 2))
}

main().catch(error => {
  console.error(error)
  process.exit(1)
})
