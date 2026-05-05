import { useGameState } from './hooks/useGameState'
import IntroScreen from './components/IntroScreen'
import EndScreen   from './components/EndScreen'
import GameScreen  from './components/GameScreen'

/**
 * Root component — owns nothing except routing between the 3 screens.
 * All game logic lives in useGameState().
 */
export default function App() {
  const game = useGameState()

  return (
    <>
      {game.screen === 'intro' && (
        <IntroScreen onStart={game.startGame} />
      )}

      {game.screen === 'game' && (
        <GameScreen game={game} />
      )}

      {game.screen === 'end' && (
        <EndScreen state={game.state} onRestart={game.restartGame} />
      )}
    </>
  )
}
