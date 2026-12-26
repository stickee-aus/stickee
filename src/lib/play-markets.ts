export interface PlayMarket {
  id: string
  category: string
  question: string
  probability: number
  pool: number
  resolvesBy: string
  resolution: string
}

// Sample play markets for free-points forecasting. Probabilities are
// illustrative sample figures, not verified forecasts or betting odds.
export const PLAY_MARKETS: PlayMarket[] = [
  {
    id: 'housing-supply-2027',
    category: 'Housing',
    question: 'Will Parliament pass a national housing supply package before 1 July 2027?',
    probability: 58,
    pool: 12400,
    resolvesBy: '1 July 2027',
    resolution: 'Resolves Yes if a federal housing supply bill receives royal assent before 1 July 2027, according to the Parliament of Australia bills record.',
  },
  {
    id: 'rba-cut-mid-2027',
    category: 'Economy',
    question: 'Will the RBA cash rate be lower on 30 June 2027 than it is today?',
    probability: 46,
    pool: 9800,
    resolvesBy: '30 June 2027',
    resolution: 'Resolves Yes if the Reserve Bank cash rate target on 30 June 2027 is below the rate published on the day this sample market opened.',
  },
  {
    id: 'federal-election-by-may-2028',
    category: 'Elections',
    question: 'Will the next federal election be held on or before 20 May 2028?',
    probability: 81,
    pool: 15600,
    resolvesBy: '20 May 2028',
    resolution: 'Resolves Yes if the AEC polling day for the House of Representatives is on or before 20 May 2028.',
  },
  {
    id: 'stage-three-review',
    category: 'Tax',
    question: 'Will the government announce a further personal income tax change before the next federal budget?',
    probability: 39,
    pool: 7200,
    resolvesBy: 'Next federal budget night',
    resolution: 'Resolves Yes if Budget Paper No. 1 or a Treasurer’s announcement before the next budget includes a new personal income tax measure.',
  },
  {
    id: 'ndis-legislation-2027',
    category: 'NDIS',
    question: 'Will a further NDIS amendment bill pass both houses before 31 December 2027?',
    probability: 52,
    pool: 6400,
    resolvesBy: '31 December 2027',
    resolution: 'Resolves Yes if an NDIS amendment bill passes the House and Senate and receives royal assent by 31 December 2027.',
  },
  {
    id: 'closing-the-gap-report',
    category: 'Closing the Gap',
    question: 'Will the next Closing the Gap annual report show improvement on more targets than the previous year?',
    probability: 44,
    pool: 5100,
    resolvesBy: 'Next annual report',
    resolution: 'Resolves Yes if the Productivity Commission Closing the Gap dashboard reports more improved targets than the prior annual release.',
  },
]
