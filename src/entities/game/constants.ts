import type { Upgrade } from './types'

export const TICK_MS = 100
export const BASE_COINS_PER_CLICK = 1
export const BASE_COINS_PER_SECOND = 0
export const STORAGE_KEY = 'clickempire:save'
export const SAVE_INTERVAL_MS = 5000

export const UPGRADES: Upgrade[] = [
  {
    id: 'cursor',
    name: 'Better Cursor',
    description: '+1 per click',
    emoji: '🖱️',
    baseCost: 10,
    costMultiplier: 1.15,
    effect: { type: 'perClick', value: 1 },
  },
  {
    id: 'autoclicker',
    name: 'Auto Clicker',
    description: '+1 per second',
    emoji: '🤖',
    baseCost: 100,
    costMultiplier: 1.15,
    effect: { type: 'perSecond', value: 1 },
  },
  {
    id: 'farm',
    name: 'Farm',
    description: '+5 per second',
    emoji: '🌾',
    baseCost: 500,
    costMultiplier: 1.15,
    effect: { type: 'perSecond', value: 5 },
  },
  {
    id: 'mine',
    name: 'Mine',
    description: '+20 per second',
    emoji: '⛏️',
    baseCost: 2000,
    costMultiplier: 1.15,
    effect: { type: 'perSecond', value: 20 },
  },
  {
    id: 'factory',
    name: 'Factory',
    description: '+100 per second',
    emoji: '🏭',
    baseCost: 10000,
    costMultiplier: 1.15,
    effect: { type: 'perSecond', value: 100 },
  },
]
