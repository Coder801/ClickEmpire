import type { UpgradeCounts } from '@/entities/game'

export type UpgradeListProps = {
  coins: number
  upgradeCounts: UpgradeCounts
  onBuy: (id: string) => void
}
