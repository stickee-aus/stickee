export interface PlayPosition {
  id: string
  marketId: string
  question: string
  direction: 'yes' | 'no'
  amount: number
  probability: number
  createdAt: number
}

export interface PlayWalletState {
  balance: number
  positions: PlayPosition[]
}

export const PLAY_WALLET_KEY = 'stickee:play-wallet'
export const STARTING_PLAY_POINTS = 1000

export function emptyPlayWallet(): PlayWalletState {
  return { balance: STARTING_PLAY_POINTS, positions: [] }
}

export function readPlayWallet(): PlayWalletState {
  try {
    const raw = localStorage.getItem(PLAY_WALLET_KEY)
    if (!raw) return emptyPlayWallet()
    const parsed = JSON.parse(raw) as PlayWalletState
    if (typeof parsed.balance !== 'number' || !Array.isArray(parsed.positions)) return emptyPlayWallet()
    return parsed
  } catch {
    return emptyPlayWallet()
  }
}

export function writePlayWallet(state: PlayWalletState) {
  try {
    localStorage.setItem(PLAY_WALLET_KEY, JSON.stringify(state))
    window.dispatchEvent(new Event('stickee:play-wallet'))
  } catch {
    /* ignore */
  }
}

export function creditPlayPoints(amount: number) {
  const state = readPlayWallet()
  state.balance += amount
  writePlayWallet(state)
  return state
}

export function stakePlayPoints(input: {
  marketId: string
  question: string
  direction: 'yes' | 'no'
  amount: number
  probability: number
}): PlayWalletState | { error: string } {
  const state = readPlayWallet()
  if (input.amount <= 0) return { error: 'Enter a points amount.' }
  if (input.amount > state.balance) return { error: 'Not enough play points.' }
  state.balance -= input.amount
  state.positions.unshift({
    id: `${input.marketId}-${Date.now()}`,
    marketId: input.marketId,
    question: input.question,
    direction: input.direction,
    amount: input.amount,
    probability: input.probability,
    createdAt: Date.now(),
  })
  writePlayWallet(state)
  return state
}
