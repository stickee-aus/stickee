import sittingCalendar from '@/data/sitting-calendar-2027.json'
import { countdownLabel, daysUntil } from '@/lib/market-freshness'

export const NSW_ELECTION = {
  date: '2027-03-13',
  source: 'NSW Electoral Commission',
  sourceUrl: 'https://elections.nsw.gov.au/elections/state-elections/2027-nsw-state-election',
} as const

export function getMarketCountdowns(now = new Date()) {
  const nswDays = daysUntil(NSW_ELECTION.date, now)
  const today = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Australia/Brisbane',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now)
  const nextSitting = sittingCalendar.houseSittingDays.find(day => day >= today) ?? null
  const sittingDays = nextSitting ? daysUntil(nextSitting, now) : -1

  return {
    nsw: {
      label: countdownLabel('nsw', nswDays),
      days: nswDays,
      source: NSW_ELECTION.source,
      sourceUrl: NSW_ELECTION.sourceUrl,
    },
    sitting: {
      label: countdownLabel('sitting', sittingDays),
      days: sittingDays,
      nextSitting,
      source: sittingCalendar.source,
      sourceUrl: sittingCalendar.sourceUrl,
    },
  }
}
