import type { Upgrade, UpgradeCounts } from './types'
import { UPGRADES } from './constants'

export const getUpgradeCost = (upgrade: Upgrade, count: number): number =>
  Math.floor(upgrade.baseCost * Math.pow(upgrade.costMultiplier, count))

export const computeCoinsPerClick = (counts: UpgradeCounts, base: number): number =>
  UPGRADES.filter((u) => u.effect.type === 'perClick').reduce(
    (acc, u) => acc + u.effect.value * (counts[u.id] ?? 0),
    base,
  )

export const computeCoinsPerSecond = (counts: UpgradeCounts, base: number): number =>
  UPGRADES.filter((u) => u.effect.type === 'perSecond').reduce(
    (acc, u) => acc + u.effect.value * (counts[u.id] ?? 0),
    base,
  )
