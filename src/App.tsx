import React, { useEffect } from 'react'
import { useGameState } from './hooks/useGameState'
import { LandingView } from './views/LandingView'
import { CreateGameView } from './views/CreateGameView'
import { PlayGameView } from './views/PlayGameView'
import { GameOverView } from './views/GameOverView'
import { GameMode, Bucket, Item } from './types'

export function App() {
  const {
    appView,
    setAppView,
    gameState,
    createGame,
    startGame,
    selectBucket,
    nextItem,
    getCurrentItem,
    getGameScore,
    restartGame,
    createNewGame,
    hasGameData
  } = useGameState()

  const currentItem = getCurrentItem()
  const gameScore = getGameScore()

  // Auto-transition to game over when game is complete
  useEffect(() => {
    if (gameState.isGameOver && appView === 'play') {
      setAppView('gameover')
    }
  }, [gameState.isGameOver, appView, setAppView])

  const handleCreateGame = (mode: GameMode, buckets: Bucket[], items: Item[]) => {
    createGame(mode, buckets, items)
    startGame()
  }

  const handleStartGame = () => {
    startGame()
  }

  return (
    <div className="dark">
      {appView === 'landing' && (
        <LandingView
          hasGameData={hasGameData}
          onCreateGame={() => setAppView('create')}
          onStartGame={handleStartGame}
        />
      )}

      {appView === 'create' && (
        <CreateGameView
          onGameCreate={handleCreateGame}
          onCancel={() => setAppView('landing')}
        />
      )}

      {appView === 'play' && (
        <PlayGameView
          gameState={gameState}
          currentItem={currentItem}
          onSelectBucket={selectBucket}
          onNextItem={nextItem}
        />
      )}

      {appView === 'gameover' && (
        <GameOverView
          gameState={gameState}
          score={gameScore}
          onRestartGame={() => {
            restartGame()
            setAppView('play')
          }}
          onCreateNewGame={() => {
            createNewGame()
            setAppView('landing')
          }}
        />
      )}
    </div>
  )
}

export default App
