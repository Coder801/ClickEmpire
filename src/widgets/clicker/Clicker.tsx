import styles from './styles.module.scss'
import type { ClickerProps } from './types'

function Clicker({ coins, coinsPerClick, coinsPerSecond, onClick }: ClickerProps) {
  return (
    <div className={styles.container}>
      <div className={styles.meme}>
        <span className={styles.memeEmoji}>🐕</span>
        <p className={styles.memeCaption}>wow. much empire. very coin.</p>
      </div>

      <div className={styles.display}>
        <span className={styles.coins}>{Math.floor(coins).toLocaleString()}</span>
        <span className={styles.label}>🪙 coins</span>
      </div>

      <button className={styles.button} onClick={onClick} type="button">
        <span className={styles.buttonIcon}>click</span>
        <span className={styles.buttonValue}>+{coinsPerClick}</span>
      </button>

      <span className={styles.rate}>{coinsPerSecond.toFixed(1)} / sec</span>
    </div>
  )
}

export default Clicker
