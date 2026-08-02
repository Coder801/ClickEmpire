import { useGameState } from '@/entities/game'
import Clicker from '@/widgets/clicker'
import UpgradeList from '@/widgets/upgradeList'
import './styles/index.css'

function App() {
  const { coins, upgradeCounts, coinsPerClick, coinsPerSecond, click, buyUpgrade } =
    useGameState()

  return (
    <div className="app">
      <Clicker
        coins={coins}
        coinsPerClick={coinsPerClick}
        coinsPerSecond={coinsPerSecond}
        onClick={click}
      />
      <UpgradeList coins={coins} upgradeCounts={upgradeCounts} onBuy={buyUpgrade} />
    </div>
  )
}

export default App
