#!/usr/bin/env node
/**
 * Sync current federal bills from the APH Bills and Legislation listing.
 * If that listing is blocked, try ParlInfo once. Do not work around a block.
 *
 * Usage: node scripts/sync-bills.mjs
 */
import path from 'node:path'
import { listingLooksBlocked, parseBillsListing } from './lib/bills-listing.mjs'
import {
  assertBillsDataset,
  fetchText,
  readJson,
  sleep,
  writeDataset,
} from './lib/parliament-dataset.mjs'

const APH_URL = 'https://www.aph.gov.au/Parliamentary_Business/Bills_Legislation'
const PARLINFO_URL = 'https://parlinfo.aph.gov.au/parlInfo/search/display/display.w3p;adv=yes;orderBy=date-eFirst;page=0;query=Dataset%3Abillslst;rec=0;resCount=Default'
const OUT_PATH = path.join(process.cwd(), 'src/data/bills.json')
const REQUEST_GAP_MS = 1500

async function attempt(url) {
  const response = await fetchText(url)
  const blocked = listingLooksBlocked(response.status, response.body)
  return { ...response, blocked }
}

async function main() {
  const previous = await readJson(OUT_PATH)
  const retrievedAt = new Date().toISOString()
  const attempts = []

  const aph = await attempt(APH_URL)
  attempts.push({ url: APH_URL, status: aph.status, blocked: aph.blocked })
  await sleep(REQUEST_GAP_MS)

  let chosen = null
  if (aph.ok && !aph.blocked) {
    chosen = { source: 'Parliament of Australia, Bills and Legislation', url: APH_URL, body: aph.body }
  } else {
    const parlinfo = await attempt(PARLINFO_URL)
    attempts.push({ url: PARLINFO_URL, status: parlinfo.status, blocked: parlinfo.blocked })
    if (parlinfo.ok && !parlinfo.blocked) {
      chosen = { source: 'ParlInfo, Bills and Legislation', url: PARLINFO_URL, body: parlinfo.body }
    }
  }

  if (!chosen) {
    const blocked = {
      provenance: {
        source: 'Parliament of Australia, Bills and Legislation',
        licence: 'CC BY-NC-ND 4.0, Parliament of Australia website, if the listing can be retrieved',
        sourceUrl: APH_URL,
        retrievedAt,
        retrieved: retrievedAt.slice(0, 10),
        dataUpTo: previous?.provenance?.dataUpTo ?? null,
        fetchStatus: 'blocked',
        attempts,
        note: 'APH and ParlInfo refused the listing request. No bill rows were invented.',
      },
      bills: previous?.bills?.length ? previous.bills : [],
    }
    if (previous?.bills?.length) {
      console.error(JSON.stringify({ keptLastGood: true, attempts }, null, 2))
    } else {
      assertBillsDataset(blocked)
      await writeDataset(OUT_PATH, blocked, previous, {
        countOf: data => data.bills?.length ?? 0,
        label: 'Bills',
      })
      console.error(JSON.stringify({ fetchStatus: 'blocked', bills: 0, attempts }, null, 2))
    }
    process.exit(1)
  }

  const bills = parseBillsListing(chosen.body, chosen.url)
  if (bills.length === 0) {
    throw new Error('Bills listing parsed to zero bills; keeping last good data')
  }
  const dates = bills.map(bill => bill.lastUpdated || bill.introduced).filter(Boolean).sort()
  const dataset = {
    provenance: {
      source: chosen.source,
      licence: 'CC BY-NC-ND 4.0, Parliament of Australia website',
      sourceUrl: chosen.url,
      retrievedAt,
      retrieved: retrievedAt.slice(0, 10),
      dataUpTo: dates.at(-1) ?? retrievedAt.slice(0, 10),
      fetchStatus: 'ok',
      billCount: bills.length,
      attempts,
    },
    bills,
  }
  assertBillsDataset(dataset)
  await writeDataset(OUT_PATH, dataset, previous?.provenance?.fetchStatus === 'ok' ? previous : null, {
    countOf: data => data.bills?.length ?? 0,
    label: 'Bills',
  })
  console.log(JSON.stringify({ bills: bills.length, source: chosen.source, dataUpTo: dataset.provenance.dataUpTo }, null, 2))
}

main().catch(error => {
  console.error(error)
  process.exit(1)
})
