/**
 * Normalise Federal Register of Legislation Title records into Stickee Act rows.
 */

export function billIdFromOriginatingUri(uri) {
  if (!uri) return null
  const match = String(uri).match(/billhome(?:%2F|\/|%2f)([a-z]?\d+)/i)
  return match ? match[1].toLowerCase() : null
}

export function normaliseAct(record, billsById = {}) {
  const registered = record.asMadeRegisteredAt ? String(record.asMadeRegisteredAt).slice(0, 10) : null
  const billId = billIdFromOriginatingUri(record.originatingBillUri)
  const bill = billId ? billsById[billId] : null
  return {
    id: record.id,
    title: record.name,
    collection: record.collection,
    status: record.status ?? null,
    makingDate: record.makingDate ? String(record.makingDate).slice(0, 10) : null,
    registeredAt: registered,
    year: record.year ?? null,
    number: record.number ?? null,
    url: `https://www.legislation.gov.au/${record.id}`,
    originatingBillUri: record.originatingBillUri ?? null,
    originatingBillId: billId,
    originatingBillTitle: bill?.title ?? null,
    originatingBillUrl: bill?.url ?? record.originatingBillUri ?? null,
  }
}

export function parseActsPayload(payload, billsById = {}) {
  const rows = Array.isArray(payload?.value) ? payload.value : []
  return rows
    .filter(record => record?.collection === 'Act' && record.id && record.name)
    .map(record => normaliseAct(record, billsById))
}
