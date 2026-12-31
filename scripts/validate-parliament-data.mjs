#!/usr/bin/env node
/**
 * Schema-check the static Parliament datasets. Exit non-zero on failure.
 */
import path from 'node:path'
import {
  assertActsDataset,
  assertBillsDataset,
  assertDivisionDataset,
  readJson,
} from './lib/parliament-dataset.mjs'

async function main() {
  const house = await readJson(path.join(process.cwd(), 'src/data/mp-voting-records.json'))
  const senate = await readJson(path.join(process.cwd(), 'src/data/senate-voting-records.json'))
  const bills = await readJson(path.join(process.cwd(), 'src/data/bills.json'))
  const acts = await readJson(path.join(process.cwd(), 'src/data/acts.json'))
  if (!house || !senate || !bills || !acts) {
    throw new Error('One or more Parliament datasets are missing')
  }
  assertDivisionDataset(house, { memberCount: 150, label: 'House' })
  assertDivisionDataset(senate, { memberCount: 76, label: 'Senate' })
  assertBillsDataset(bills)
  assertActsDataset(acts)
  console.log(JSON.stringify({
    houseDivisions: house.divisions.length,
    senateDivisions: senate.divisions.length,
    bills: bills.bills.length,
    billsFetch: bills.provenance.fetchStatus,
    matchedActs: bills.provenance.matchedActs ?? null,
    acts: acts.acts.length,
  }, null, 2))
}

main().catch(error => {
  console.error(error)
  process.exit(1)
})
