#!/usr/bin/env node
/**
 * Sync Acts registered on the Federal Register of Legislation since the
 * 48th Parliament opened. Newest first by asMadeRegisteredAt.
 *
 * Usage: node scripts/sync-acts.mjs
 */
import path from 'node:path'
import { parseActsPayload } from './lib/acts-feed.mjs'
import {
  assertActsDataset,
  fetchText,
  readJson,
  sleep,
  writeDataset,
} from './lib/parliament-dataset.mjs'

const API = 'https://api.prod.legislation.gov.au/v1/Titles'
const START = '2025-07-22T00:00:00'
const OUT_PATH = path.join(process.cwd(), 'src/data/acts.json')
const BILLS_PATH = path.join(process.cwd(), 'src/data/bills.json')
const PAGE_SIZE = 100
const REQUEST_GAP_MS = 400

function pageUrl(skip) {
  const params = new URLSearchParams({
    $filter: `collection eq 'Act' and asMadeRegisteredAt ge ${START}`,
    $orderby: 'asMadeRegisteredAt desc',
    $top: String(PAGE_SIZE),
    $skip: String(skip),
    $count: 'true',
    $select: 'id,name,makingDate,collection,status,originatingBillUri,asMadeRegisteredAt,year,number',
  })
  return `${API}?${params.toString()}`
}

async function main() {
  const previous = await readJson(OUT_PATH)
  const billsFile = await readJson(BILLS_PATH)
  const billsById = Object.fromEntries((billsFile?.bills ?? []).map(bill => [String(bill.id).toLowerCase(), bill]))

  const acts = []
  let skip = 0
  let expected = null
  for (;;) {
    const response = await fetchText(pageUrl(skip), { accept: 'application/json' })
    if (!response.ok) throw new Error(`${response.status} ${pageUrl(skip)}`)
    const payload = JSON.parse(response.body)
    if (expected == null && typeof payload['@odata.count'] === 'number') expected = payload['@odata.count']
    const page = parseActsPayload(payload, billsById)
    acts.push(...page)
    if (page.length < PAGE_SIZE) break
    skip += PAGE_SIZE
    await sleep(REQUEST_GAP_MS)
  }

  if (expected != null && acts.length !== expected) {
    throw new Error(`Acts API count ${expected} but parsed ${acts.length}`)
  }

  const retrievedAt = new Date().toISOString()
  const dataset = {
    provenance: {
      source: 'Federal Register of Legislation, Titles API',
      licence: 'CC BY 4.0',
      sourceUrl: API,
      retrievedAt,
      retrieved: retrievedAt.slice(0, 10),
      dataUpTo: acts[0]?.registeredAt ?? null,
      parliamentFrom: '2025-07-22',
      actCount: acts.length,
      linkedToBill: acts.filter(act => act.originatingBillId).length,
    },
    acts,
  }
  assertActsDataset(dataset)
  await writeDataset(OUT_PATH, dataset, previous, {
    countOf: data => data.acts?.length ?? 0,
    label: 'Acts',
  })
  console.log(JSON.stringify({
    acts: acts.length,
    linkedToBill: dataset.provenance.linkedToBill,
    dataUpTo: dataset.provenance.dataUpTo,
    newest: acts[0]?.title ?? null,
  }, null, 2))
}

main().catch(error => {
  console.error(error)
  process.exit(1)
})
