/**
 * Parse an APH Bills and Legislation listing, or a ParlInfo bills result page.
 * The live pages are fetched by the sync script. Tests use fixtures.
 */

import { decode, stripTags } from './hansard-divisions.mjs'

function absoluteUrl(href, base) {
  try {
    return new URL(decode(href), base).toString()
  } catch {
    return null
  }
}

function billIdFromUrl(url) {
  const aph = url.match(/[?&]bId=([^&]+)/i)
  if (aph) return aph[1]
  const parlinfo = url.match(/billhome(?:%2F|\/)([a-z]?\d+)/i)
  if (parlinfo) return parlinfo[1]
  return null
}

function field(block, label) {
  const re = new RegExp(`${label}\\s*:?\\s*</[^>]+>\\s*<[^>]+>([\\s\\S]*?)</`, 'i')
  const tagged = block.match(re)
  if (tagged) return stripTags(tagged[1])
  const plain = block.match(new RegExp(`${label}\\s*:\\s*([^<\\n]+)`, 'i'))
  return plain ? stripTags(plain[1]) : ''
}

export function parseBillsListing(html, pageUrl) {
  const bills = []
  const seen = new Set()
  const anchors = [...html.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi)]

  for (const match of anchors) {
    const url = absoluteUrl(match[1], pageUrl)
    if (!url) continue
    const id = billIdFromUrl(url)
    if (!id || seen.has(id)) continue
    const title = stripTags(match[2])
    if (!title || title.length < 4) continue
    seen.add(id)

    const block = html.slice(match.index, match.index + match[0].length + 800)
    bills.push({
      id,
      title,
      chamber: field(block, 'Chamber') || field(block, 'Originating chamber') || null,
      introduced: field(block, 'Introduced') || field(block, 'Date introduced') || null,
      sponsor: field(block, 'Sponsor') || field(block, 'Introduced by') || null,
      stage: field(block, 'Stage') || field(block, 'Status') || field(block, 'Current stage') || null,
      lastUpdated: field(block, 'Last updated') || field(block, 'Updated') || null,
      url,
    })
  }

  return bills
}

export function listingLooksBlocked(status, body) {
  if (status === 403 || status === 429 || status === 503) return true
  return /WAF Block Page|Azure WAF|Page Blocked by WAF/i.test(body ?? '')
}
