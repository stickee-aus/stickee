// Election dates included only where an electoral commission page, opened on
// 31 December 2026, states the date or the fixed rule used to identify it.

export const ELECTION_CALENDAR_RETRIEVED = '2026-12-31'

export interface ElectionCalendarEntry {
  jurisdiction: string
  election: string
  dateLabel: string
  certainty: 'Fixed date' | 'Fixed-cycle date' | 'Due by'
  isoDate: string | null
  source: string
  sourceUrl: string
}

export const FEDERAL_ELECTION_WINDOW = {
  label: 'August 2027 to May 2028',
  start: '2027-08-01',
  end: '2028-05-31',
  source: 'Australian Electoral Commission, 23 July 2026',
  sourceUrl: 'https://aec.gov.au/media/2026/07-23.htm',
  note: 'No date has been set. The Prime Minister chooses the date. The AEC does not set it.',
} as const

export const STATE_AND_TERRITORY_ELECTIONS: ElectionCalendarEntry[] = [
  {
    jurisdiction: 'New South Wales',
    election: 'NSW state election',
    dateLabel: 'Saturday 13 March 2027',
    certainty: 'Fixed date',
    isoDate: '2027-03-13',
    source: 'NSW Electoral Commission',
    sourceUrl: 'https://elections.nsw.gov.au/elections/state-elections/2027-nsw-state-election',
  },
  {
    jurisdiction: 'Northern Territory',
    election: 'Northern Territory Legislative Assembly election',
    dateLabel: 'Saturday 26 August 2028',
    certainty: 'Fixed-cycle date',
    isoDate: '2028-08-26',
    source: 'NT Electoral Commission: next Legislative Assembly election scheduled for August 2028; fourth Saturday in August every 4 years',
    sourceUrl: 'https://ntec.nt.gov.au/about-us',
  },
  {
    jurisdiction: 'Australian Capital Territory',
    election: 'ACT Legislative Assembly election',
    dateLabel: 'Saturday 21 October 2028',
    certainty: 'Fixed date',
    isoDate: '2028-10-21',
    source: 'Elections ACT',
    sourceUrl: 'https://www.elections.act.gov.au/elections/our-electoral-system/electorate-boundaries/redistributions/20262027-redistribution',
  },
  {
    jurisdiction: 'Queensland',
    election: 'Queensland state general election',
    dateLabel: 'Saturday 28 October 2028',
    certainty: 'Fixed-cycle date',
    isoDate: '2028-10-28',
    source: 'Electoral Commission of Queensland: state general elections every four years on the last Saturday in October; 2024 election held 26 October 2024',
    sourceUrl: 'https://www.ecq.qld.gov.au/elections/election-events',
  },
  {
    jurisdiction: 'Western Australia',
    election: 'Western Australian state election',
    dateLabel: 'Saturday 10 March 2029',
    certainty: 'Fixed-cycle date',
    isoDate: '2029-03-10',
    source: 'Western Australian Electoral Commission: last election 8 March 2025; state general elections on the second Saturday in March every four years',
    sourceUrl: 'https://www.elections.wa.gov.au/elections/state',
  },
  {
    jurisdiction: 'Tasmania',
    election: 'Tasmanian House of Assembly election',
    dateLabel: 'Due by August 2029',
    certainty: 'Due by',
    isoDate: null,
    source: 'Tasmanian Electoral Commission: last election 19 July 2025; term up to 4 years; date not fixed',
    sourceUrl: 'https://www.tec.tas.gov.au/house-of-assembly/',
  },
  {
    jurisdiction: 'South Australia',
    election: 'South Australian state election',
    dateLabel: 'Saturday 16 March 2030',
    certainty: 'Fixed-cycle date',
    isoDate: '2030-03-16',
    source: 'Electoral Commission of South Australia: 2026 election held 21 March 2026; House of Assembly Candidate Guide says polling day is the third Saturday in March every fourth year',
    sourceUrl: 'https://www.ecsa.sa.gov.au/images/Compliance%20branch/Forms%20and%20guides/Guides/SE2026/RO%2016%20Candidate%20Guide%20HA.pdf',
  },
  {
    jurisdiction: 'Victoria',
    election: 'Victorian state election',
    dateLabel: 'Saturday 30 November 2030',
    certainty: 'Fixed date',
    isoDate: '2030-11-30',
    source: 'Victorian Electoral Commission',
    sourceUrl: 'https://www.vec.vic.gov.au/voting/types-of-elections/state-elections',
  },
]

export const FEDERAL_BY_ELECTION_NOTE = {
  text: 'No federal by-election is listed as scheduled. The most recent House by-election on the AEC list is Farrer, held on 9 May 2026.',
  source: 'Australian Electoral Commission, by-elections and supplementary elections',
  sourceUrl: 'https://www.aec.gov.au/elections/supplementary_by_elections/',
} as const
