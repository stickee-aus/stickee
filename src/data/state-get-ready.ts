// Voting notes included only where an electoral commission page was opened on 31 December 2026.

export const STATE_GET_READY: Record<string, { points: string[]; source: string; sourceUrl: string }> = {
  QLD: {
    points: [
      'Voting is compulsory if you are enrolled.',
      'A state election uses full preferential voting: number every box.',
      'You can vote without a Voter Information Card. Photo ID is not required to be marked off the roll.',
      'Early voting and postal voting are available once an election is underway.',
      'Check or update enrolment with the AEC, which keeps the Queensland roll.',
    ],
    source: 'Electoral Commission of Queensland',
    sourceUrl: 'https://www.ecq.qld.gov.au/how-to-vote/voting-systems/full-preferential-voting',
  },
  NSW: {
    points: [
      'Voting is compulsory at NSW state elections.',
      'You can vote on election day, vote early, or apply for a postal vote. Eligibility rules apply to some options.',
      'The 2027 election timetable published by the NSW Electoral Commission lists the roll close for candidate checks as 22 February 2027.',
    ],
    source: 'NSW Electoral Commission, 2027 NSW State election',
    sourceUrl: 'https://elections.nsw.gov.au/elections/state-elections/2027-nsw-state-election',
  },
  VIC: {
    points: [
      'You must enrol and vote if you are 18 or older, an Australian citizen, and have lived in Victoria for longer than a month.',
      'Early voting, postal voting, and overseas or interstate voting are available.',
    ],
    source: 'Victorian Electoral Commission',
    sourceUrl: 'https://www.vec.vic.gov.au/voting/types-of-elections/state-elections',
  },
  WA: {
    points: [
      'Voting in a WA state election is compulsory.',
      'If you cannot vote on election day, you can vote early up to 11 days before, or apply to vote by post.',
      'Update your enrolment if your address changes.',
    ],
    source: 'Western Australian Electoral Commission',
    sourceUrl: 'https://www.elections.wa.gov.au/sites/default/files/ed%20centre/Resources/Fact%20Sheets/WAEC%20FS%20How%20do%20I%20enrol%20and%20vote.pdf',
  },
  TAS: {
    points: [
      'House of Assembly elections use Hare-Clark proportional representation with partial preferential voting.',
      'Enrolment is compulsory for Australian citizens aged 18 and over who have lived at their current address for one month or more.',
      'How-to-vote cards are not permitted on polling day.',
    ],
    source: 'Tasmanian Electoral Commission',
    sourceUrl: 'https://www.tec.tas.gov.au/info/VotingSystems.html',
  },
  ACT: {
    points: [
      'ACT Legislative Assembly elections use the Hare-Clark voting system.',
      'Check the Elections ACT site for enrolment, early voting, and postal voting once the election timetable is published.',
    ],
    source: 'Elections ACT',
    sourceUrl: 'https://www.elections.act.gov.au/elections/our-electoral-system',
  },
  SA: {
    points: [
      'The next South Australian state election date follows the fixed cycle. A current election timetable has not been published.',
      'Check or update enrolment before the roll closes for that election.',
    ],
    source: 'Electoral Commission of South Australia',
    sourceUrl: 'https://www.ecsa.sa.gov.au/elections',
  },
  NT: {
    points: [
      'Voting is compulsory in the Northern Territory, including by-elections.',
      'The next Legislative Assembly election is scheduled for August 2028.',
    ],
    source: 'NT Electoral Commission',
    sourceUrl: 'https://ntec.nt.gov.au/elections/about-elections/legislative-assembly-elections/legislation',
  },
}
