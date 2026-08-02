import clsx from 'clsx'
import { UPGRADES, getUpgradeCost } from '@/entities/game'
import styles from './styles.module.scss'
import type { UpgradeListProps } from './types'

function UpgradeList({ coins, upgradeCounts, onBuy }: UpgradeListProps) {
  return (
    <div className={styles.container}>
      <p className={styles.title}>Upgrades</p>
      <ul className={styles.list}>
        {UPGRADES.map((upgrade) => {
          const count = upgradeCounts[upgrade.id] ?? 0
          const cost = getUpgradeCost(upgrade, count)
          const canAfford = coins >= cost

          return (
            <li key={upgrade.id} className={styles.item}>
              <span className={styles.emoji}>{upgrade.emoji}</span>

              <div className={styles.info}>
                <span className={styles.name}>{upgrade.name}</span>
                <span className={styles.description}>{upgrade.description}</span>
              </div>

              {count > 0 && <span className={styles.count}>{count}</span>}

              <button
                className={clsx(styles.buy, !canAfford && styles.locked)}
                onClick={() => onBuy(upgrade.id)}
                disabled={!canAfford}
                type="button"
              >
                {cost.toLocaleString()}
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default UpgradeList
