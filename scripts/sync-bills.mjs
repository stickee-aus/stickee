#!/usr/bin/env node
/**
 * Derive the Stickee bills list from OpenAustralia House and Senate Hansard XML.
 * APH and ParlInfo bill listings returned 403, so this does not fetch them.
 *
 * Usage: node scripts/sync-bills.mjs
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { indexSittingFiles } from './lib/hansard-divisions.mjs'
import { extractBillsFromXml, joinActs, mergeBillMentions } from './lib/hansard-bills.mjs'
import {
  assertBillsDataset,
  fetchText,
  readJson,
  sleep,
  writeDataset,
} from './lib/parliament-dataset.mjs'

const START_DATE = '2025-07-22'
const REQUEST_GAP_MS = 400
const CACHE_DIR = path.join('/tmp', 'stickee-hansard')
const OUT_PATH = path.join(process.cwd(), 'src/data/bills.json')
const ACTS_PATH = path.join(process.cwd(), 'src/data/acts.json')

const CHAMBERS = [
  {
    key: 'house',
    label: 'House of Representatives',
    indexUrl: 'https://data.openaustralia.org.au/rewritexml/representatives_debates/',
    urlForDate: date => `https://www.openaustralia.org.au/debates/?id=${date}`,
  },
  {
    key: 'senate',
    label: 'Senate',
    indexUrl: 'https://data.openaustralia.org.au/rewritexml/senate_debates/',
    urlForDate: date => `https://www.openaustralia.org.au/senate/?id=${date}`,
  },
]

async function loadXml(chamber, file) {
  const cached = path.join(CACHE_DIR, `${chamber.key}-${file}`)
  try {
    return await readFile(cached, 'utf8')
  } catch {
    const response = await fetchText(chamber.indexUrl + file)
    if (!response.ok) throw new Error(`${response.status} ${chamber.indexUrl + file}`)
    await writeFile(cached, response.body)
    await sleep(REQUEST_GAP_MS)
    return response.body
  }
}

async function main() {
  await mkdir(CACHE_DIR, { recursive: true })
  const previous = await readJson(OUT_PATH)
  const actsFile = await readJson(ACTS_PATH)
  if (!actsFile?.acts?.length) throw new Error('Acts dataset is required before deriving bills')

  const mentions = []
  let sittingDays = 0
  for (const chamber of CHAMBERS) {
    const index = await fetchText(chamber.indexUrl)
    if (!index.ok) throw new Error(`${index.status} ${chamber.indexUrl}`)
    const files = indexSittingFiles(index.body, START_DATE)
    if (files.length === 0) throw new Error(`${chamber.label} index contained no sitting days`)
    sittingDays += files.length
    for (const file of files) {
      const xml = await loadXml(chamber, file)
      const date = file.slice(0, 10)
      mentions.push(...extractBillsFromXml(xml, {
        date,
        chamber: chamber.label,
        url: chamber.urlForDate(date),
      }))
    }
  }

  const bills = joinActs(mergeBillMentions(mentions), actsFile.acts)
  if (bills.length === 0) throw new Error('Hansard bill extraction produced no bills; keeping last good data')

  const retrievedAt = new Date().toISOString()
  const dataset = {
    provenance: {
      source: 'Derived from OpenAustralia parsed House and Senate Hansard XML',
      licence: 'Parliamentary material: Copyright Commonwealth of Australia, CC BY-NC-ND. OpenAustralia parsed XML index.',
      sourceUrl: 'https://data.openaustralia.org.au/rewritexml/',
      retrievedAt,
      retrieved: retrievedAt.slice(0, 10),
      dataUpTo: bills.reduce((latest, bill) => bill.lastDebated > latest ? bill.lastDebated : latest, bills[0].lastDebated),
      fetchStatus: 'derived',
      label: 'Derived from Hansard; not the official bills register',
      billCount: bills.length,
      matchedActs: bills.filter(bill => bill.actId).length,
      sittingDays,
      officialListing: 'APH and ParlInfo bills listings returned HTTP 403 and were not used',
    },
    bills,
  }

  assertBillsDataset(dataset)
  const previousDerived = previous?.provenance?.fetchStatus === 'derived' ? previous : null
  await writeDataset(OUT_PATH, dataset, previousDerived, {
    countOf: data => data.bills?.length ?? 0,
    label: 'Bills',
  })
  console.log(JSON.stringify({
    bills: bills.length,
    matchedActs: dataset.provenance.matchedActs,
    dataUpTo: dataset.provenance.dataUpTo,
    example: bills.find(bill => bill.actId) ?? bills[0],
  }, null, 2))
}

main().catch(error => {
  console.error(error)
  process.exit(1)
})
