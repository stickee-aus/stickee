#!/usr/bin/env node
/**
 * Cheap check: do the OpenAustralia House or Senate indexes list a sitting
 * day that is not already stored? Used by the scheduled workflow to skip
 * the full Hansard download when nothing new has been published.
 */
import { appendFile } from 'node:fs/promises'
import path from 'node:path'
import { newSittingFiles } from './lib/hansard-index.mjs'
import { fetchText, readJson } from './lib/parliament-dataset.mjs'

const START_DATE = '2025-07-22'
const CHAMBERS = [
  {
    label: 'House',
    indexUrl: 'https://data.openaustralia.org.au/rewritexml/representatives_debates/',
    dataPath: 'src/data/mp-voting-records.json',
  },
  {
    label: 'Senate',
    indexUrl: 'https://data.openaustralia.org.au/rewritexml/senate_debates/',
    dataPath: 'src/data/senate-voting-records.json',
  },
]

async function main() {
  const found = []
  for (const chamber of CHAMBERS) {
    const dataset = await readJson(path.join(process.cwd(), chamber.dataPath))
    const stored = dataset?.provenance?.sittingDayDates ?? []
    const index = await fetchText(chamber.indexUrl)
    if (!index.ok) throw new Error(`${index.status} ${chamber.indexUrl}`)
    const fresh = newSittingFiles(index.body, stored, START_DATE)
    found.push(...fresh.map(file => `${chamber.label} ${file}`))
  }

  const newFiles = found.length > 0
  console.log(JSON.stringify({ newFiles, files: found }, null, 2))
  if (process.env.GITHUB_OUTPUT) {
    await appendFile(process.env.GITHUB_OUTPUT, `new_files=${newFiles}\n`)
  }
}

main().catch(error => {
  console.error(error)
  process.exit(1)
})
