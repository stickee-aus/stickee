/**
 * Parse OpenAustralia rewritten Hansard XML into division records.
 * Shared by the sync script and unit tests.
 */

export function decode(text) {
  return text
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, num) => String.fromCharCode(Number(num)))
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
}

export function stripTags(html) {
  return decode(html.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim()
}

export function normalizeSurname(value) {
  return value.replace(/[^A-Za-z' -]/g, '').replace(/\s+/g, ' ').trim().toLowerCase()
}

export function parseHansardName(raw) {
  const cleaned = raw.replace(/\s*\(Teller\)\s*/i, '').trim()
  const [surnamePart, initialsPart = ''] = cleaned.split(',').map(part => part.trim())
  return {
    surname: normalizeSurname(surnamePart),
    initial: (initialsPart.replace(/[^A-Za-z]/g, '')[0] ?? '').toLowerCase(),
    teller: /\(Teller\)/i.test(raw),
    vacancy: /^vacancy$/i.test(surnamePart),
  }
}

export function surnameKeys(name) {
  const parts = name.trim().split(/\s+/)
  const keys = new Set()
  if (parts.length >= 1) keys.add(normalizeSurname(parts[parts.length - 1]))
  if (parts.length >= 2) keys.add(normalizeSurname(parts.slice(-2).join(' ')))
  if (parts.length >= 3) keys.add(normalizeSurname(parts.slice(1).join(' ')))
  return keys
}

export function firstInitial(name) {
  return name.trim()[0]?.toLowerCase() ?? ''
}

export function matchMember(hansardName, members, aliases = {}) {
  const parsed = parseHansardName(hansardName)
  if (parsed.vacancy || !parsed.surname) return null
  const aliasId = aliases[`${parsed.surname}|${parsed.initial}`]
  if (aliasId) return members.find(member => member.id === aliasId) ?? null
  const candidates = members.filter(member => surnameKeys(member.name).has(parsed.surname))
  if (candidates.length === 1) return candidates[0]
  const initialMatches = candidates.filter(member => firstInitial(member.name) === parsed.initial)
  if (initialMatches.length === 1) return initialMatches[0]
  return null
}

const GENERIC_TITLES = /^(AYES|NOES|PAIRS|BILLS|BUSINESS|COMMITTEES|MOTIONS|QUESTIONS WITHOUT NOTICE|First Reading|Second Reading|Third Reading|Consideration in Detail|Report from Federation Chamber|In Committee|Reference to Committee)$/i

export function nearestTitle(xml, divisionIndex, fallback) {
  const before = xml.slice(0, divisionIndex)
  const titles = [...before.matchAll(/<title>([\s\S]*?)<\/title>/g)]
    .map(match => stripTags(match[1]))
    .filter(title => title && !/^(AYES|NOES|PAIRS)$/i.test(title))
  const subjectIndex = [...titles].map((title, index) => ({ title, index })).reverse().find(item => !GENERIC_TITLES.test(item.title))
  const stage = subjectIndex
    ? titles.slice(subjectIndex.index + 1).find(title => /^(First Reading|Second Reading|Third Reading|Consideration in Detail|Report from Federation Chamber|In Committee)$/i.test(title))
    : undefined
  if (subjectIndex && stage) return `${subjectIndex.title} — ${stage}`
  return subjectIndex?.title || titles.at(-1) || fallback
}

function namesIn(block, tag) {
  const section = block.match(new RegExp(`<${tag}>[\\s\\S]*?<\\/${tag}>`))
  if (!section) return []
  return [...section[0].matchAll(/<name>([\s\S]*?)<\/name>/g)].map(match => decode(match[1]).trim())
}

function voteCount(block, tag) {
  const section = block.match(new RegExp(`<${tag}>[\\s\\S]*?<num\\.votes>(\\d+)<\\/num\\.votes>`))
  return section ? Number(section[1]) : 0
}

export function parseDivisions(xml, date, options) {
  const { members, aliases = {}, chamberLabel, urlForDate } = options
  const blocks = [...xml.matchAll(/<division>[\s\S]*?<\/division>/g)]
  const divisions = []
  const votes = Object.fromEntries(members.map(member => [member.id, []]))
  const unmatched = new Map()

  blocks.forEach((match, index) => {
    const block = match[0]
    const ayes = namesIn(block, 'ayes')
    const noes = namesIn(block, 'noes')
    const outcomeRaw = stripTags(block.match(/<division\.result>[\s\S]*?<\/division\.result>/)?.[0] ?? '')
    const outcome = /agreed to/i.test(outcomeRaw)
      ? 'Passed'
      : /negatived/i.test(outcomeRaw)
        ? 'Negatived'
        : (outcomeRaw || 'Recorded')
    divisions.push({
      id: `${date}-${index + 1}`,
      date,
      title: nearestTitle(xml, match.index ?? 0, `${chamberLabel} division`),
      ayes: voteCount(block, 'ayes'),
      noes: voteCount(block, 'noes'),
      outcome,
      url: urlForDate(date),
    })

    const voted = new Map()
    for (const name of ayes) {
      const member = matchMember(name, members, aliases)
      if (!member) {
        if (!parseHansardName(name).vacancy) {
          unmatched.set(name.replace(/\s*\(Teller\)\s*/i, ''), (unmatched.get(name) ?? 0) + 1)
        }
      } else voted.set(member.id, 'A')
    }
    for (const name of noes) {
      const member = matchMember(name, members, aliases)
      if (!member) {
        if (!parseHansardName(name).vacancy) {
          unmatched.set(name.replace(/\s*\(Teller\)\s*/i, ''), (unmatched.get(name) ?? 0) + 1)
        }
      } else voted.set(member.id, 'N')
    }
    for (const member of members) {
      votes[member.id].push(voted.get(member.id) ?? '-')
    }
  })

  return { divisions, votes, unmatched, divisionCount: blocks.length }
}

export function indexSittingFiles(indexHtml, startDate) {
  return [...indexHtml.matchAll(/href="(20\d{2}-\d{2}-\d{2}\.xml)"/g)]
    .map(match => match[1])
    .filter(file => file.slice(0, 10) >= startDate)
    .sort()
}

export function filesToFetch(files, existingDates, revisionDays = 14) {
  if (!existingDates || existingDates.size === 0) return files
  const latest = files.at(-1)?.slice(0, 10)
  if (!latest) return []
  const cutoffDate = new Date(`${latest}T00:00:00Z`)
  cutoffDate.setUTCDate(cutoffDate.getUTCDate() - revisionDays)
  const cutoff = cutoffDate.toISOString().slice(0, 10)
  return files.filter(file => {
    const date = file.slice(0, 10)
    return !existingDates.has(date) || date >= cutoff
  })
}

export function mergeDivisionDays(existing, refreshedByDate, members) {
  const refreshDates = new Set(refreshedByDate.keys())
  const kept = []
  if (existing?.divisions?.length) {
    existing.divisions.forEach((division, index) => {
      if (refreshDates.has(division.date)) return
      const votes = {}
      for (const member of members) {
        votes[member.id] = existing.votes?.[member.id]?.[index] ?? '-'
      }
      kept.push({ division, votes })
    })
  }
  for (const day of refreshedByDate.values()) {
    day.divisions.forEach((division, index) => {
      const votes = {}
      for (const member of members) votes[member.id] = day.votes[member.id]?.[index] ?? '-'
      kept.push({ division, votes })
    })
  }
  kept.sort((a, b) => a.division.date.localeCompare(b.division.date) || a.division.id.localeCompare(b.division.id, undefined, { numeric: true }))
  const divisions = kept.map(item => item.division)
  const votes = Object.fromEntries(members.map(member => [member.id, kept.map(item => item.votes[member.id] ?? '-').join('')]))
  return { divisions, votes }
}
