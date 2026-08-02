export type UpgradeEffect = {
  type: 'perClick' | 'perSecond'
  value: number
}

export type Upgrade = {
  id: string
  name: string
  description: string
  emoji: string
  baseCost: number
  costMultiplier: number
  effect: UpgradeEffect
}

export type UpgradeCounts = Record<string, number>
