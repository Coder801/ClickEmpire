import { useReducer, useEffect, useRef } from 'react'
import {
  TICK_MS,
  BASE_COINS_PER_CLICK,
  BASE_COINS_PER_SECOND,
  UPGRADES,
  STORAGE_KEY,
  SAVE_INTERVAL_MS,
} from './constants'
import { computeCoinsPerClick, computeCoinsPerSecond, getUpgradeCost } from './utils'
import { loadState, saveState } from '@/shared/lib/storage'
import type { UpgradeCounts } from './types'

type State = {
  coins: number
  upgradeCounts: UpgradeCounts
}

type Action =
  | { type: 'CLICK' }
  | { type: 'TICK' }
  | { type: 'BUY_UPGRADE'; upgradeId: string }

function applyBuyUpgrade(state: State, upgradeId: string): State {
  const upgrade = UPGRADES.find((u) => u.id === upgradeId)
  if (!upgrade) return state
  const count = state.upgradeCounts[upgradeId] ?? 0
  const cost = getUpgradeCost(upgrade, count)
  if (state.coins < cost) return state
  return {
    coins: state.coins - cost,
    upgradeCounts: { ...state.upgradeCounts, [upgradeId]: count + 1 },
  }
}

function reducer(state: State, action: Action): State {
  const handlers = {
    CLICK: (): State => ({
      ...state,
      coins: state.coins + computeCoinsPerClick(state.upgradeCounts, BASE_COINS_PER_CLICK),
    }),
    TICK: (): State => ({
      ...state,
      coins:
        state.coins +
        computeCoinsPerSecond(state.upgradeCounts, BASE_COINS_PER_SECOND) * (TICK_MS / 1000),
    }),
    BUY_UPGRADE: (): State =>
      applyBuyUpgrade(
        state,
        (action as Extract<Action, { type: 'BUY_UPGRADE' }>).upgradeId,
      ),
  }
  return handlers[action.type]()
}

const EMPTY_STATE: State = { coins: 0, upgradeCounts: {} }

export function useGameState() {
  const [state, dispatch] = useReducer(
    reducer,
    EMPTY_STATE,
    (empty) => loadState<State>(STORAGE_KEY, empty),
  )

  const stateRef = useRef(state)
  stateRef.current = state

  useEffect(() => {
    const id = setInterval(() => dispatch({ type: 'TICK' }), TICK_MS)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    const id = setInterval(
      () => saveState(STORAGE_KEY, stateRef.current),
      SAVE_INTERVAL_MS,
    )
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    const flush = () => saveState(STORAGE_KEY, stateRef.current)
    window.addEventListener('beforeunload', flush)
    return () => window.removeEventListener('beforeunload', flush)
  }, [])

  return {
    coins: state.coins,
    upgradeCounts: state.upgradeCounts,
    coinsPerClick: computeCoinsPerClick(state.upgradeCounts, BASE_COINS_PER_CLICK),
    coinsPerSecond: computeCoinsPerSecond(state.upgradeCounts, BASE_COINS_PER_SECOND),
    click: () => dispatch({ type: 'CLICK' }),
    buyUpgrade: (upgradeId: string) => dispatch({ type: 'BUY_UPGRADE', upgradeId }),
  }
}
