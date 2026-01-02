import { useState, useCallback, useMemo } from 'react'
import { GameState, GameMode, Bucket, Item, UserChoice, GameScore } from '../types'

export function useGameState() {
  const [appView, setAppView] = useState<'landing' | 'create' | 'play' | 'gameover'>('landing')
  const [gameState, setGameState] = useState<GameState>({
    mode: 'scored',
    buckets: [],
    items: [],
    userChoices: [],
    currentItemIndex: 0,
    isGameStarted: false,
    isGameOver: false
  })

  const createGame = useCallback(
    (mode: GameMode, buckets: Bucket[], items: Item[]) => {
      setGameState({
        mode,
        buckets,
        items,
        userChoices: [],
        currentItemIndex: 0,
        isGameStarted: false,
        isGameOver: false
      })
      setAppView('create')
    },
    []
  )

  const startGame = useCallback(() => {
    setGameState((prev: GameState) => ({
      ...prev,
      isGameStarted: true,
      isGameOver: false,
      currentItemIndex: 0,
      userChoices: []
    }))
    setAppView('play')
  }, [])

  const selectBucket = useCallback((itemId: string, bucketId: string) => {
    setGameState((prev: GameState) => {
      const newChoices = prev.userChoices.filter((c: UserChoice) => c.itemId !== itemId)
      newChoices.push({ itemId, bucketId })
      return { ...prev, userChoices: newChoices }
    })
  }, [])

  const nextItem = useCallback(() => {
    setGameState((prev: GameState) => {
      const nextIndex = prev.currentItemIndex + 1
      if (nextIndex >= prev.items.length) {
        return { ...prev, isGameOver: true, isGameStarted: false }
      }
      return { ...prev, currentItemIndex: nextIndex }
    })
  }, [])

  const getCurrentItem = useCallback(() => {
    if (gameState.currentItemIndex < gameState.items.length) {
      return gameState.items[gameState.currentItemIndex]
    }
    return null
  }, [gameState.items, gameState.currentItemIndex])

  const getGameScore = useCallback((): GameScore => {
    if (gameState.mode !== 'scored') {
      return { totalItems: 0, correctItems: 0, percentage: 0 }
    }

    let correctCount = 0
    gameState.userChoices.forEach((choice: UserChoice) => {
      const item = gameState.items.find((i: Item) => i.id === choice.itemId)
      if (item && item.correctBucketId === choice.bucketId) {
        correctCount++
      }
    })

    return {
      totalItems: gameState.items.length,
      correctItems: correctCount,
      percentage: Math.round((correctCount / gameState.items.length) * 100)
    }
  }, [gameState.mode, gameState.items, gameState.userChoices])

  const restartGame = useCallback(() => {
    setGameState((prev: GameState) => ({
      ...prev,
      userChoices: [],
      currentItemIndex: 0,
      isGameStarted: true,
      isGameOver: false
    }))
  }, [])

  const createNewGame = useCallback(() => {
    setAppView('landing')
    setGameState({
      mode: 'scored',
      buckets: [],
      items: [],
      userChoices: [],
      currentItemIndex: 0,
      isGameStarted: false,
      isGameOver: false
    })
  }, [])

  const hasGameData = useMemo(
    () => gameState.buckets.length > 0 && gameState.items.length > 0,
    [gameState.buckets, gameState.items]
  )

  return {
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
  }
}
