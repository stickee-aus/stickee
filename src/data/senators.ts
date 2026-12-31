// Current senators of the 48th Parliament.
// Source: Parliament of Australia, List of Senators, 48th Parliament, as at 17 December 2026.
// https://www.aph.gov.au/-/media/03_Senators_and_Members/31_Senators/contacts/los.pdf
// Retrieved 31 December 2026.
// Names use the preferred name printed on that list. Party and state are the list's own fields.

export const SENATOR_LIST_PROVENANCE = {
  source: 'Parliament of Australia, List of Senators, 48th Parliament',
  sourceUrl: 'https://www.aph.gov.au/-/media/03_Senators_and_Members/31_Senators/contacts/los.pdf',
  asAt: '2026-12-17',
  retrieved: '2026-12-31',
  count: 76,
} as const

export type SenatorState = 'NSW' | 'VIC' | 'QLD' | 'WA' | 'SA' | 'TAS' | 'ACT' | 'NT'

export interface SenatorRecord {
  id: string
  name: string
  party: string
  partyCode: string
  state: SenatorState
}

export const STATE_LABEL: Record<SenatorState, string> = {
  NSW: 'New South Wales',
  VIC: 'Victoria',
  QLD: 'Queensland',
  WA: 'Western Australia',
  SA: 'South Australia',
  TAS: 'Tasmania',
  ACT: 'the Australian Capital Territory',
  NT: 'the Northern Territory',
}

export const SENATE_STATES: SenatorState[] = ['NSW', 'VIC', 'QLD', 'WA', 'SA', 'TAS', 'ACT', 'NT']

export const SENATORS: SenatorRecord[] = [
  { id: 'sen-allman-payne', name: 'Penny Allman-Payne', party: 'Australian Greens', partyCode: 'AG', state: 'QLD' },
  { id: 'sen-ananda-rajah', name: 'Michelle Ananda-Rajah', party: 'Australian Labor Party', partyCode: 'ALP', state: 'VIC' },
  { id: 'sen-antic', name: 'Alex Antic', party: 'Liberal Party of Australia', partyCode: 'LP', state: 'SA' },
  { id: 'sen-ayres', name: 'Tim Ayres', party: 'Australian Labor Party', partyCode: 'ALP', state: 'NSW' },
  { id: 'sen-babet', name: 'Ralph Babet', party: 'United Australia Party', partyCode: 'UAP', state: 'VIC' },
  { id: 'sen-bell', name: 'Sean Bell', party: "Pauline Hanson's One Nation", partyCode: 'ON', state: 'NSW' },
  { id: 'sen-bleyer', name: 'Vanessa Bleyer', party: 'Australian Greens', partyCode: 'AG', state: 'TAS' },
  { id: 'sen-blyth', name: 'Leah Blyth', party: "Pauline Hanson's One Nation", partyCode: 'ON', state: 'SA' },
  { id: 'sen-bragg', name: 'Andrew Bragg', party: 'Liberal Party of Australia', partyCode: 'LP', state: 'NSW' },
  { id: 'sen-brockman', name: 'Slade Brockman', party: 'Liberal Party of Australia', partyCode: 'LP', state: 'WA' },
  { id: 'sen-brown', name: 'Carol Brown', party: 'Australian Labor Party', partyCode: 'ALP', state: 'TAS' },
  { id: 'sen-cadell', name: 'Ross Cadell', party: 'The Nationals', partyCode: 'NATS', state: 'NSW' },
  { id: 'sen-canavan', name: 'Matthew Canavan', party: 'The Nationals', partyCode: 'NATS', state: 'QLD' },
  { id: 'sen-cash', name: 'Michaelia Cash', party: 'Liberal Party of Australia', partyCode: 'LP', state: 'WA' },
  { id: 'sen-chandler', name: 'Claire Chandler', party: 'Liberal Party of Australia', partyCode: 'LP', state: 'TAS' },
  { id: 'sen-chisholm', name: 'Anthony Chisholm', party: 'Australian Labor Party', partyCode: 'ALP', state: 'QLD' },
  { id: 'sen-ciccone', name: 'Raff Ciccone', party: 'Australian Labor Party', partyCode: 'ALP', state: 'VIC' },
  { id: 'sen-colbeck', name: 'Richard Colbeck', party: 'Liberal Party of Australia', partyCode: 'LP', state: 'TAS' },
  { id: 'sen-collins', name: 'Jessica Collins', party: 'Liberal Party of Australia', partyCode: 'LP', state: 'NSW' },
  { id: 'sen-courtney', name: 'Sarah Courtney', party: 'Liberal Party of Australia', partyCode: 'LP', state: 'TAS' },
  { id: 'sen-cox', name: 'Dorinda Cox', party: 'Australian Labor Party', partyCode: 'ALP', state: 'WA' },
  { id: 'sen-darmanin', name: 'Lisa Darmanin', party: 'Australian Labor Party', partyCode: 'ALP', state: 'VIC' },
  { id: 'sen-dolega', name: 'Josh Dolega', party: 'Australian Labor Party', partyCode: 'ALP', state: 'TAS' },
  { id: 'sen-dowling', name: 'Richard Dowling', party: 'Australian Labor Party', partyCode: 'ALP', state: 'TAS' },
  { id: 'sen-farrell', name: 'Don Farrell', party: 'Australian Labor Party', partyCode: 'ALP', state: 'SA' },
  { id: 'sen-faruqi', name: 'Mehreen Faruqi', party: 'Australian Greens', partyCode: 'AG', state: 'NSW' },
  { id: 'sen-gallagher', name: 'Katy Gallagher', party: 'Australian Labor Party', partyCode: 'ALP', state: 'ACT' },
  { id: 'sen-gatenby', name: 'Chris Gatenby', party: 'Liberal Party of Australia', partyCode: 'LP', state: 'TAS' },
  { id: 'sen-ghosh', name: 'Varun Ghosh', party: 'Australian Labor Party', partyCode: 'ALP', state: 'WA' },
  { id: 'sen-green', name: 'Nita Green', party: 'Australian Labor Party', partyCode: 'ALP', state: 'QLD' },
  { id: 'sen-grogan', name: 'Karen Grogan', party: 'Australian Labor Party', partyCode: 'ALP', state: 'SA' },
  { id: 'sen-hanson', name: 'Pauline Hanson', party: "Pauline Hanson's One Nation", partyCode: 'ON', state: 'QLD' },
  { id: 'sen-hanson-young', name: 'Sarah Hanson-Young', party: 'Australian Greens', partyCode: 'AG', state: 'SA' },
  { id: 'sen-henderson', name: 'Sarah Henderson', party: 'Liberal Party of Australia', partyCode: 'LP', state: 'VIC' },
  { id: 'sen-hodgins-may', name: 'Steph Hodgins-May', party: 'Australian Greens', partyCode: 'AG', state: 'VIC' },
  { id: 'sen-hume', name: 'Jane Hume', party: 'Liberal Party of Australia', partyCode: 'LP', state: 'VIC' },
  { id: 'sen-kovacic', name: 'Maria Kovacic', party: 'Liberal Party of Australia', partyCode: 'LP', state: 'NSW' },
  { id: 'sen-lambie', name: 'Jacqui Lambie', party: 'Jacqui Lambie Network', partyCode: 'JLN', state: 'TAS' },
  { id: 'sen-liddle', name: 'Kerrynne Liddle', party: 'Liberal Party of Australia', partyCode: 'LP', state: 'SA' },
  { id: 'sen-lines', name: 'Sue Lines', party: 'Australian Labor Party', partyCode: 'ALP', state: 'WA' },
  { id: 'sen-mcallister', name: 'Jenny McAllister', party: 'Australian Labor Party', partyCode: 'ALP', state: 'NSW' },
  { id: 'sen-mccarthy', name: 'Malarndirri McCarthy', party: 'Australian Labor Party', partyCode: 'ALP', state: 'NT' },
  { id: 'sen-mcdonald', name: 'Susan McDonald', party: 'Liberal National Party of Queensland', partyCode: 'LNP', state: 'QLD' },
  { id: 'sen-mcgrath', name: 'James McGrath', party: 'Liberal National Party of Queensland', partyCode: 'LNP', state: 'QLD' },
  { id: 'sen-mckenzie', name: 'Bridget McKenzie', party: 'The Nationals', partyCode: 'NATS', state: 'VIC' },
  { id: 'sen-mckim', name: 'Nick McKim', party: 'Australian Greens', partyCode: 'AG', state: 'TAS' },
  { id: 'sen-mclachlan', name: 'Andrew McLachlan', party: 'Liberal Party of Australia', partyCode: 'LP', state: 'SA' },
  { id: 'sen-mulholland', name: 'Corinne Mulholland', party: 'Australian Labor Party', partyCode: 'ALP', state: 'QLD' },
  { id: 'sen-nampijinpa-price', name: 'Jacinta Nampijinpa Price', party: 'Country Liberal Party', partyCode: 'CLP', state: 'NT' },
  { id: 'sen-oneill', name: "Deborah O'Neill", party: 'Australian Labor Party', partyCode: 'ALP', state: 'NSW' },
  { id: 'sen-osullivan', name: "Matt O'Sullivan", party: 'Liberal Party of Australia', partyCode: 'LP', state: 'WA' },
  { id: 'sen-paterson', name: 'James Paterson', party: 'Liberal Party of Australia', partyCode: 'LP', state: 'VIC' },
  { id: 'sen-payman', name: 'Fatima Payman', party: "Australia's Voice", partyCode: 'AV', state: 'WA' },
  { id: 'sen-pocock-barbara', name: 'Barbara Pocock', party: 'Australian Greens', partyCode: 'AG', state: 'SA' },
  { id: 'sen-pocock-david', name: 'David Pocock', party: 'Independent', partyCode: 'IND', state: 'ACT' },
  { id: 'sen-polley', name: 'Helen Polley', party: 'Australian Labor Party', partyCode: 'ALP', state: 'TAS' },
  { id: 'sen-roberts', name: 'Malcolm Roberts', party: "Pauline Hanson's One Nation", partyCode: 'ON', state: 'QLD' },
  { id: 'sen-ruston', name: 'Anne Ruston', party: 'Liberal Party of Australia', partyCode: 'LP', state: 'SA' },
  { id: 'sen-scarr', name: 'Paul Scarr', party: 'Liberal Party of Australia', partyCode: 'LP', state: 'QLD' },
  { id: 'sen-sharma', name: 'Dave Sharma', party: 'Liberal Party of Australia', partyCode: 'LP', state: 'NSW' },
  { id: 'sen-sheldon', name: 'Tony Sheldon', party: 'Australian Labor Party', partyCode: 'ALP', state: 'NSW' },
  { id: 'sen-shoebridge', name: 'David Shoebridge', party: 'Australian Greens', partyCode: 'AG', state: 'NSW' },
  { id: 'sen-smith-dean', name: 'Dean Smith', party: 'Liberal Party of Australia', partyCode: 'LP', state: 'WA' },
  { id: 'sen-smith-marielle', name: 'Marielle Smith', party: 'Australian Labor Party', partyCode: 'ALP', state: 'SA' },
  { id: 'sen-steele-john', name: 'Jordon Steele-John', party: 'Australian Greens', partyCode: 'AG', state: 'WA' },
  { id: 'sen-sterle', name: 'Glenn Sterle', party: 'Australian Labor Party', partyCode: 'ALP', state: 'WA' },
  { id: 'sen-stewart', name: 'Jana Stewart', party: 'Australian Labor Party', partyCode: 'ALP', state: 'VIC' },
  { id: 'sen-thorpe', name: 'Lidia Thorpe', party: 'Independent', partyCode: 'IND', state: 'VIC' },
  { id: 'sen-tyrrell', name: 'Tammy Tyrrell', party: 'Australian Labor Party', partyCode: 'ALP', state: 'TAS' },
  { id: 'sen-walker', name: 'Charlotte Walker', party: 'Australian Labor Party', partyCode: 'ALP', state: 'SA' },
  { id: 'sen-walsh', name: 'Jess Walsh', party: 'Australian Labor Party', partyCode: 'ALP', state: 'VIC' },
  { id: 'sen-waters', name: 'Larissa Waters', party: 'Australian Greens', partyCode: 'AG', state: 'QLD' },
  { id: 'sen-watt', name: 'Murray Watt', party: 'Australian Labor Party', partyCode: 'ALP', state: 'QLD' },
  { id: 'sen-whiteaker', name: 'Ellie Whiteaker', party: 'Australian Labor Party', partyCode: 'ALP', state: 'WA' },
  { id: 'sen-whitten', name: 'Tyron Whitten', party: "Pauline Hanson's One Nation", partyCode: 'ON', state: 'WA' },
  { id: 'sen-wong', name: 'Penny Wong', party: 'Australian Labor Party', partyCode: 'ALP', state: 'SA' },
]

export const SENATOR_INDEX: Record<string, SenatorRecord> = Object.fromEntries(
  SENATORS.map(senator => [senator.id, senator]),
)
