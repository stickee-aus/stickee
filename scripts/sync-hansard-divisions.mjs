#!/usr/bin/env node
/**
 * Build Stickee's static House division dataset from OpenAustralia's
 * parsed House of Representatives Hansard XML.
 *
 * Source index:
 * https://data.openaustralia.org.au/rewritexml/representatives_debates/
 *
 * Usage: node scripts/sync-hansard-divisions.mjs
 */
import { mkdir, writeFile, readFile } from 'node:fs/promises'
import path from 'node:path'

const INDEX_URL = 'https://data.openaustralia.org.au/rewritexml/representatives_debates/'
const FILE_BASE = 'https://data.openaustralia.org.au/rewritexml/representatives_debates/'
const START_DATE = '2025-07-22'
const OUT_PATH = path.join(process.cwd(), 'src/data/mp-voting-records.json')
const CACHE_DIR = path.join('/tmp', 'stickee-hansard')
const USER_AGENT = 'StickeeHansardSync/1.0 (civic voting-record sync)'

function decode(text) {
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

function stripTags(html) {
  return decode(html.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim()
}

function parseMps(source) {
  const mps = []
  const re = /\{\s*id:\s*'([^']+)',\s*name:\s*(?:'([^']+)'|"([^"]+)"),\s*party:\s*(?:'([^']+)'|"([^"]+)"),\s*electorate:\s*(?:'([^']+)'|"([^"]+)")/g
  let match
  while ((match = re.exec(source))) {
    mps.push({
      id: match[1],
      name: match[2] ?? match[3],
      party: match[4] ?? match[5],
      electorate: match[6] ?? match[7],
    })
  }
  return mps
}

function surnameOf(name) {
  const parts = name.trim().split(/\s+/)
  return parts[parts.length - 1].replace(/[^A-Za-z'-]/g, '').toLowerCase()
}

function normalizeSurname(value) {
  return value.replace(/[^A-Za-z'-]/g, '').toLowerCase()
}

function firstInitial(name) {
  return name.trim()[0]?.toLowerCase() ?? ''
}

function parseHansardName(raw) {
  const cleaned = raw.replace(/\s*\(Teller\)\s*/i, '').trim()
  const [surnamePart, initialsPart = ''] = cleaned.split(',').map(part => part.trim())
  return {
    surname: normalizeSurname(surnamePart),
    initial: (initialsPart.replace(/[^A-Za-z]/g, '')[0] ?? '').toLowerCase(),
    teller: /\(Teller\)/i.test(raw),
  }
}

// Hansard uses the member's formal given name. Stickee's directory uses the
// name the member is publicly listed under. These aliases are identity
// reconciliations only — they do not infer a vote.
const NAME_ALIASES = {
  'cook|p': 'mp-labor-27', // Patricia Cook, listed as Trish Cook
  "o'brien|e": 'mp-coalition-24', // Edward O'Brien, listed as Ted O'Brien
}

function matchMp(hansardName, mps) {
  const parsed = parseHansardName(hansardName)
  const aliasId = NAME_ALIASES[`${parsed.surname}|${parsed.initial}`]
  if (aliasId) return mps.find(mp => mp.id === aliasId) ?? null
  const candidates = mps.filter(mp => normalizeSurname(surnameOf(mp.name)) === parsed.surname)
  if (candidates.length === 1) return candidates[0]
  const initialMatches = candidates.filter(mp => firstInitial(mp.name) === parsed.initial)
  if (initialMatches.length === 1) return initialMatches[0]
  return null
}

const GENERIC_TITLES = /^(AYES|NOES|PAIRS|BILLS|BUSINESS|COMMITTEES|MOTIONS|QUESTIONS WITHOUT NOTICE|First Reading|Second Reading|Third Reading|Consideration in Detail|Report from Federation Chamber|In Committee|Reference to Committee)$/i

function nearestTitle(xml, divisionIndex) {
  const before = xml.slice(0, divisionIndex)
  const titles = [...before.matchAll(/<title>([\s\S]*?)<\/title>/g)]
    .map(match => stripTags(match[1]))
    .filter(title => title && !/^(AYES|NOES|PAIRS)$/i.test(title))
  const subjectIndex = [...titles].map((title, index) => ({ title, index })).reverse().find(item => !GENERIC_TITLES.test(item.title))
  const stage = subjectIndex
    ? titles.slice(subjectIndex.index + 1).find(title => /^(First Reading|Second Reading|Third Reading|Consideration in Detail|Report from Federation Chamber|In Committee)$/i.test(title))
    : undefined
  if (subjectIndex && stage) return `${subjectIndex.title} — ${stage}`
  return subjectIndex?.title || titles.at(-1) || 'House division'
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

async function fetchText(url) {
  const response = await fetch(url, { headers: { 'User-Agent': USER_AGENT } })
  if (!response.ok) throw new Error(`${response.status} ${url}`)
  return response.text()
}

async function loadXml(file) {
  const cached = path.join(CACHE_DIR, file)
  try {
    return await readFile(cached, 'utf8')
  } catch {
    const xml = await fetchText(FILE_BASE + file)
    await writeFile(cached, xml)
    return xml
  }
}

async function main() {
  await mkdir(CACHE_DIR, { recursive: true })
  await mkdir(path.dirname(OUT_PATH), { recursive: true })

  const indexHtml = await fetchText(INDEX_URL)
  const files = [...indexHtml.matchAll(/href="(20\d{2}-\d{2}-\d{2}\.xml)"/g)]
    .map(match => match[1])
    .filter(file => file.slice(0, 10) >= START_DATE)
    .sort()

  const mpSource = await readFile(path.join(process.cwd(), 'src/lib/mock-data.ts'), 'utf8')
  const mps = parseMps(mpSource)
  if (mps.length !== 150) throw new Error(`Expected 150 MPs, found ${mps.length}`)

  // Former members stay in the vote file under their own id. Their divisions
  // are never copied onto the member who later won the same seat.
  const formerMembers = [
    { id: 'former-sussan-ley', name: 'Sussan Ley', party: 'Coalition', electorate: 'Farrer' },
  ]
  const voteSubjects = [...mps, ...formerMembers]

  const divisions = []
  const votes = Object.fromEntries(voteSubjects.map(mp => [mp.id, []]))
  const unmatched = new Map()

  for (const file of files) {
    const xml = await loadXml(file)
    const date = file.slice(0, 10)
    const blocks = [...xml.matchAll(/<division>[\s\S]*?<\/division>/g)]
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
      const division = {
        id: `${date}-${index + 1}`,
        date,
        title: nearestTitle(xml, match.index ?? 0),
        ayes: voteCount(block, 'ayes'),
        noes: voteCount(block, 'noes'),
        outcome,
        url: `https://www.openaustralia.org.au/debates/?id=${date}`,
      }
      divisions.push(division)

      const voted = new Map()
      for (const name of ayes) {
        const mp = matchMp(name, voteSubjects)
        if (!mp) unmatched.set(name.replace(/\s*\(Teller\)\s*/i, ''), (unmatched.get(name) ?? 0) + 1)
        else voted.set(mp.id, 'A')
      }
      for (const name of noes) {
        const mp = matchMp(name, voteSubjects)
        if (!mp) unmatched.set(name.replace(/\s*\(Teller\)\s*/i, ''), (unmatched.get(name) ?? 0) + 1)
        else voted.set(mp.id, 'N')
      }
      for (const mp of voteSubjects) {
        votes[mp.id].push(voted.get(mp.id) ?? '-')
      }
    })
    process.stdout.write(`${file} divisions ${blocks.length}\n`)
  }

  const compactVotes = Object.fromEntries(
    Object.entries(votes).map(([id, chars]) => [id, chars.join('')])
  )

  const dataset = {
    provenance: {
      source: 'Parliament of Australia House of Representatives Hansard, via OpenAustralia parsed XML',
      indexUrl: INDEX_URL,
      chamber: 'House of Representatives',
      parliament: '48th Parliament',
      from: divisions[0]?.date ?? null,
      to: divisions.at(-1)?.date ?? null,
      sittingDays: files.length,
      divisionCount: divisions.length,
      retrieved: new Date().toISOString().slice(0, 10),
    },
    divisions,
    votes: compactVotes,
  }

  await writeFile(OUT_PATH, JSON.stringify(dataset))

  const holz = mps.find(mp => mp.name === 'Rowan Holzberger')
  const holzVotes = compactVotes[holz.id]
  const recorded = [...holzVotes].filter(vote => vote !== '-').length
  const withVotes = mps.filter(mp => [...compactVotes[mp.id]].some(vote => vote !== '-')).length

  console.log(JSON.stringify({
    files: files.length,
    divisions: divisions.length,
    from: dataset.provenance.from,
    to: dataset.provenance.to,
    holzberger: `${recorded}/${divisions.length}`,
    mpsWithVotes: withVotes,
    unmatched: [...unmatched.entries()].sort((a, b) => b[1] - a[1]).slice(0, 30),
    bytes: JSON.stringify(dataset).length,
  }, null, 2))
}

main().catch(error => {
  console.error(error)
  process.exit(1)
})
