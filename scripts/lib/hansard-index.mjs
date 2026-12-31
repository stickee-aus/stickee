import { indexSittingFiles } from './hansard-divisions.mjs'

export function newSittingFiles(indexHtml, storedDates, startDate) {
  const stored = new Set(storedDates ?? [])
  return indexSittingFiles(indexHtml, startDate).filter(file => !stored.has(file.slice(0, 10)))
}
