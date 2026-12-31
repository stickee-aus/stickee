/**
 * Derive a bills list from OpenAustralia Hansard XML headings and divisions.
 * This is not the official Parliament bills register.
 */

import { decode, stripTags } from './hansard-divisions.mjs'

export function normaliseLegislationText(value) {
  return decode(String(value ?? ''))
    .replace(/[\u2010-\u2015\u2212]/g, '-')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\s+/g, ' ')
    .trim()
}

export function billKey(title) {
  return normaliseLegislationText(title).toLowerCase()
}

export function slugifyBill(title) {
  return billKey(title)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 120)
}

function stripTopicPrefix(title) {
  const match = title.match(/^([^,]+), (.+\bBill\b.*\d{4}.*)$/)
  if (!match) return title
  const prefix = match[1]
  const rest = match[2]
  if (/^(Public Governance|Combatting)\b/i.test(title)) return title
  if (/\b(Amendment|Legislation|Appropriation|Bill)\b/i.test(prefix)) return title
  if (!/\b(Legislation Amendment|Amendment \()/i.test(rest)) return title
  return rest
}

export function extractBillTitles(heading) {
  const text = normaliseLegislationText(stripTags(heading))
  const ending = /\bBill(?:\s+\(No\.\s*\d+\))?(?:\s+\d{4}(?:-\d{2,4})?)?(?:\s*\[No\.\s*\d+\])?/gi
  const titles = []
  let start = 0
  let match
  while ((match = ending.exec(text))) {
    const end = match.index + match[0].length
    const title = normaliseLegislationText(
      text.slice(start, end).replace(/^[\s,;]+/, '').replace(/^(and|&)\s+/i, ''),
    )
    start = end
    if (!/\bBill\b/i.test(title)) continue
    if (!/\d{4}/.test(title)) continue
    titles.push(stripTopicPrefix(title))
  }
  return titles
}

function canonicalStage(title) {
  const text = normaliseLegislationText(stripTags(title))
  if (/^first reading$/i.test(text)) return 'First Reading'
  if (/^second reading$/i.test(text)) return 'Second Reading'
  if (/^third reading$/i.test(text)) return 'Third Reading'
  if (/^consideration in detail$/i.test(text)) return 'Consideration in Detail'
  if (/^committee of the whole$/i.test(text) || /^in committee$/i.test(text)) return 'Committee of the Whole'
  return null
}

function divisionMeta(block, date, index, chamber, url) {
  const outcomeRaw = stripTags(block.match(/<division\.result>[\s\S]*?<\/division\.result>/)?.[0] ?? '')
  const outcome = /agreed to/i.test(outcomeRaw)
    ? 'Passed'
    : /negatived/i.test(outcomeRaw)
      ? 'Negatived'
      : (outcomeRaw || 'Recorded')
  const count = tag => {
    const section = block.match(new RegExp(`<${tag}>[\\s\\S]*?<num\\.votes>(\\d+)<\\/num\\.votes>`))
    return section ? Number(section[1]) : 0
  }
  return {
    id: `${date}-${index + 1}`,
    chamber,
    date,
    ayes: count('ayes'),
    noes: count('noes'),
    outcome,
    url,
  }
}

export function extractBillsFromXml(xml, { date, chamber, url }) {
  const mentions = []
  let currentBills = []
  let divisionIndex = 0
  const re = /<title>([\s\S]*?)<\/title>|<division>[\s\S]*?<\/division>/g
  let match
  while ((match = re.exec(xml))) {
    if (match[1] != null) {
      const title = normaliseLegislationText(stripTags(match[1]))
      const bills = extractBillTitles(title)
      if (bills.length) {
        currentBills = bills
        for (const bill of bills) {
          mentions.push({ title: bill, date, chamber, url, stage: null, division: null })
        }
        continue
      }
      const stage = canonicalStage(title)
      if (stage && currentBills.length) {
        for (const bill of currentBills) {
          mentions.push({ title: bill, date, chamber, url, stage, division: null })
        }
      }
      continue
    }
    divisionIndex += 1
    if (!currentBills.length) continue
    const division = divisionMeta(match[0], date, divisionIndex - 1, chamber, url)
    for (const bill of currentBills) {
      mentions.push({ title: bill, date, chamber, url, stage: null, division })
    }
  }
  return mentions
}

export function absorbPrefixedTitles(bills) {
  const ordered = [...bills].sort((a, b) => a.title.length - b.title.length)
  const kept = []
  for (const bill of ordered) {
    const host = kept.find(candidate => bill.title.toLowerCase().endsWith(`, ${candidate.title.toLowerCase()}`))
    if (!host) {
      kept.push({ ...bill, chambers: [...bill.chambers], divisions: [...bill.divisions] })
      continue
    }
    host.chambers = [...new Set([...host.chambers, ...bill.chambers])].sort()
    if (bill.firstDebated < host.firstDebated) host.firstDebated = bill.firstDebated
    if (bill.lastDebated > host.lastDebated) {
      host.lastDebated = bill.lastDebated
      host.sourceUrl = bill.sourceUrl
    }
    if (bill.stage && (!host.stage || bill.lastDebated >= host.lastDebated)) host.stage = bill.stage
    for (const division of bill.divisions) {
      const already = host.divisions.some(item => item.chamber === division.chamber && item.id === division.id)
      if (!already) host.divisions.push(division)
    }
    host.divisionCount = host.divisions.length
    host.status = host.stage ?? `last debated ${host.lastDebated}`
  }
  return kept.sort((a, b) => b.lastDebated.localeCompare(a.lastDebated) || a.title.localeCompare(b.title))
}

export function mergeBillMentions(mentions) {
  const bills = new Map()
  for (const mention of mentions) {
    const key = billKey(mention.title)
    const existing = bills.get(key) ?? {
      id: slugifyBill(mention.title),
      title: mention.title,
      chambers: new Set(),
      firstDebated: mention.date,
      lastDebated: mention.date,
      latestChamber: mention.chamber,
      latestUrl: mention.url,
      stage: null,
      stageDate: null,
      divisions: [],
    }
    existing.chambers.add(mention.chamber)
    if (mention.date < existing.firstDebated) existing.firstDebated = mention.date
    if (mention.date > existing.lastDebated || (mention.date === existing.lastDebated && mention.chamber !== existing.latestChamber)) {
      existing.lastDebated = mention.date
      existing.latestChamber = mention.chamber
      existing.latestUrl = mention.url
    }
    if (mention.stage && (!existing.stageDate || mention.date >= existing.stageDate)) {
      existing.stage = mention.stage
      existing.stageDate = mention.date
    }
    if (mention.division) {
      const already = existing.divisions.some(division => division.chamber === mention.division.chamber && division.id === mention.division.id)
      if (!already) existing.divisions.push({ ...mention.division, title: mention.title })
    }
    bills.set(key, existing)
  }

  const merged = [...bills.values()]
    .map(bill => ({
      id: bill.id,
      title: bill.title,
      chambers: [...bill.chambers].sort(),
      firstDebated: bill.firstDebated,
      lastDebated: bill.lastDebated,
      divisionCount: bill.divisions.length,
      stage: bill.stage,
      status: bill.stage ?? `last debated ${bill.lastDebated}`,
      sourceUrl: bill.latestUrl,
      divisions: bill.divisions.sort((a, b) => b.date.localeCompare(a.date) || a.chamber.localeCompare(b.chamber)),
    }))
    .sort((a, b) => b.lastDebated.localeCompare(a.lastDebated) || a.title.localeCompare(b.title))

  return absorbPrefixedTitles(merged)
}

function actMatchKey(title) {
  return normaliseLegislationText(title)
    .toLowerCase()
    .replace(/\b(bill|act)\b/g, ' ')
    .replace(/\b(19|20)\d{2}(?:-\d{2,4})?\b/g, ' ')
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function billAsActTitle(billTitle) {
  return normaliseLegislationText(billTitle).replace(/\bBill\b/i, 'Act')
}

function yearsOf(title) {
  return [...normaliseLegislationText(title).matchAll(/\b((?:19|20)\d{2}(?:-\d{2,4})?)\b/g)].map(match => match[1])
}

function yearsCompatible(billTitle, actTitle) {
  const billYears = yearsOf(billTitle)
  const actYears = yearsOf(actTitle)
  if (billYears.join('|') === actYears.join('|')) return true
  if (billYears.length === 1 && actYears.length === 1 && /^\d{4}$/.test(billYears[0]) && /^\d{4}$/.test(actYears[0])) {
    return Number(actYears[0]) === Number(billYears[0]) + 1
  }
  return false
}

export function matchBillToAct(billTitle, acts) {
  const expected = billAsActTitle(billTitle).toLowerCase()
  const exact = acts.filter(act => normaliseLegislationText(act.title).toLowerCase() === expected)
  if (exact.length === 1) return exact[0]
  const stem = actMatchKey(billTitle)
  const stemMatches = acts.filter(act => actMatchKey(act.title) === stem && yearsCompatible(billTitle, act.title))
  if (stemMatches.length === 1) return stemMatches[0]
  return null
}

export function joinActs(bills, acts) {
  const exactActIds = new Set()
  for (const bill of bills) {
    const expected = billAsActTitle(bill.title).toLowerCase()
    const exact = acts.find(act => normaliseLegislationText(act.title).toLowerCase() === expected)
    if (exact) exactActIds.add(exact.id)
  }

  return bills.map(bill => {
    const act = matchBillToAct(bill.title, acts)
    const expected = billAsActTitle(bill.title).toLowerCase()
    const exact = act && normaliseLegislationText(act.title).toLowerCase() === expected
    if (!act || (!exact && exactActIds.has(act.id))) {
      return { ...bill, actId: null, actTitle: null, actUrl: null }
    }
    return {
      ...bill,
      actId: act.id,
      actTitle: act.title,
      actUrl: act.url,
      status: `Passed, became ${act.title}`,
    }
  })
}
