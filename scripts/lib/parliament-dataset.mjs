import { readFile, writeFile, mkdir } from 'node:fs/promises'
import path from 'node:path'

export const USER_AGENT = 'StickeeParliamentSync/1.0 (civic data sync; contact stickeepolitics@gmail.com)'

export function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

export async function fetchText(url, { accept } = {}) {
  const response = await fetch(url, {
    headers: {
      'User-Agent': USER_AGENT,
      ...(accept ? { Accept: accept } : {}),
    },
  })
  const body = await response.text()
  return { status: response.status, ok: response.ok, body, url }
}

export async function readJson(file) {
  try {
    return JSON.parse(await readFile(file, 'utf8'))
  } catch (error) {
    if (error && error.code === 'ENOENT') return null
    throw error
  }
}

export function requireProvenance(provenance) {
  const missing = ['source', 'licence', 'retrievedAt', 'dataUpTo'].filter(key => !provenance?.[key])
  if (missing.length) throw new Error(`Provenance missing ${missing.join(', ')}`)
}

export function assertDivisionDataset(dataset, { memberCount, label }) {
  requireProvenance(dataset.provenance)
  if (!Array.isArray(dataset.divisions) || dataset.divisions.length === 0) {
    throw new Error(`${label} has no divisions`)
  }
  if (dataset.provenance.divisionCount !== dataset.divisions.length) {
    throw new Error(`${label} divisionCount does not match divisions`)
  }
  for (const division of dataset.divisions) {
    for (const key of ['id', 'date', 'title', 'outcome', 'url']) {
      if (!division[key]) throw new Error(`${label} division missing ${key}`)
    }
    if (typeof division.ayes !== 'number' || typeof division.noes !== 'number') {
      throw new Error(`${label} division ${division.id} has non-numeric counts`)
    }
  }
  const voteIds = Object.keys(dataset.votes ?? {})
  if (voteIds.length < memberCount) {
    throw new Error(`${label} has ${voteIds.length} vote rows, expected at least ${memberCount}`)
  }
  for (const id of voteIds) {
    const encoded = dataset.votes[id]
    if (typeof encoded !== 'string' || encoded.length !== dataset.divisions.length) {
      throw new Error(`${label} vote string for ${id} does not match division count`)
    }
    if (/[^AN-]/.test(encoded)) throw new Error(`${label} vote string for ${id} has an unknown code`)
  }
}

export function assertActsDataset(dataset) {
  requireProvenance(dataset.provenance)
  if (!Array.isArray(dataset.acts) || dataset.acts.length === 0) throw new Error('Acts dataset is empty')
  for (const act of dataset.acts) {
    if (!act.id || !act.title || !act.url || !act.registeredAt) {
      throw new Error(`Act ${act.id ?? '?'} failed schema check`)
    }
  }
}

export function assertBillsDataset(dataset) {
  if (!dataset?.provenance?.source || !dataset?.provenance?.licence || !dataset?.provenance?.retrievedAt) {
    throw new Error('Bills provenance is incomplete')
  }
  if (!Array.isArray(dataset.bills)) throw new Error('Bills dataset is missing bills')
  if (dataset.provenance.fetchStatus === 'blocked') {
    if (dataset.bills.length !== 0) throw new Error('Blocked bills fetch must not invent bills')
    return
  }
  if (dataset.provenance.fetchStatus !== 'derived') {
    throw new Error('Bills dataset must be derived from Hansard')
  }
  if (!dataset.provenance.dataUpTo) throw new Error('Bills provenance missing dataUpTo')
  if (dataset.bills.length === 0) throw new Error('Derived bills dataset is empty')
  for (const bill of dataset.bills) {
    if (!bill.id || !bill.title || !bill.sourceUrl || !bill.firstDebated || !bill.lastDebated) {
      throw new Error(`Bill ${bill.id ?? '?'} failed schema check`)
    }
    if (!Array.isArray(bill.chambers) || bill.chambers.length === 0) {
      throw new Error(`Bill ${bill.id} is missing chambers`)
    }
    if (typeof bill.divisionCount !== 'number' || !bill.status) {
      throw new Error(`Bill ${bill.id} is missing division count or status`)
    }
  }
}

function withoutRetrievalStamp(dataset) {
  const copy = structuredClone(dataset)
  if (copy?.provenance) {
    delete copy.provenance.retrieved
    delete copy.provenance.retrievedAt
    delete copy.provenance.refreshedDays
  }
  return copy
}

export function datasetContentChanged(previous, dataset) {
  if (!previous) return true
  return JSON.stringify(withoutRetrievalStamp(previous)) !== JSON.stringify(withoutRetrievalStamp(dataset))
}

export async function writeDataset(file, dataset, previous, { countOf, label }) {
  if (previous && typeof countOf(previous) === 'number' && countOf(dataset) < countOf(previous)) {
    throw new Error(`${label} shrank from ${countOf(previous)} to ${countOf(dataset)}; keeping last good data`)
  }
  if (!datasetContentChanged(previous, dataset)) {
    console.log(`${label} unchanged`)
    return false
  }
  await mkdir(path.dirname(file), { recursive: true })
  await writeFile(file, JSON.stringify(dataset))
  return true
}
