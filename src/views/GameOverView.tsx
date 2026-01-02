import React, { useMemo } from 'react'
import { motion } from 'framer-motion'
import { RotateCcw, Home, Trophy, CheckCircle, XCircle, ArrowRight } from 'lucide-react'
import { GameState, GameScore } from '../types'

interface GameOverViewProps {
  gameState: GameState
  score: GameScore
  onRestartGame: () => void
  onCreateNewGame: () => void
}

export function GameOverView({
  gameState,
  score,
  onRestartGame,
  onCreateNewGame
}: GameOverViewProps) {
  const userChoiceMap = useMemo(() => {
    const map = new Map<string, string>()
    gameState.userChoices.forEach(choice => {
      map.set(choice.itemId, choice.bucketId)
    })
    return map
  }, [gameState.userChoices])

  const results = useMemo(() => {
    return gameState.items.map(item => ({
      item,
      selected: gameState.buckets.find(b => b.id === userChoiceMap.get(item.id)),
      correct: gameState.buckets.find(b => b.id === item.correctBucketId),
      isCorrect: userChoiceMap.get(item.id) === item.correctBucketId
    }))
  }, [gameState, userChoiceMap])

  const RadialScore = () => (
    <div className="relative w-40 h-40 mx-auto mb-8">
      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
        <circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="8"
        />
        <motion.circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          stroke="url(#scoreGradient)"
          strokeWidth="8"
          strokeDasharray={`${(score.percentage / 100) * 283} 283`}
          initial={{ strokeDasharray: '0 283' }}
          animate={{ strokeDasharray: `${(score.percentage / 100) * 283} 283` }}
          transition={{ duration: 2, ease: 'easeOut' }}
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1.5, type: 'spring' }}
          className="text-center"
        >
          <p className="text-4xl font-bold text-gradient">{score.percentage}%</p>
          <p className="text-sm text-gray-400">
            {score.correctItems}/{score.totalItems}
          </p>
        </motion.div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto"
      >
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 100 }}
            className="inline-flex items-center justify-center w-16 h-16 rounded-full glass mb-6"
          >
            <Trophy className="w-8 h-8 text-accent" />
          </motion.div>
          <h1 className="text-4xl font-bold mb-2 text-gradient">
            {gameState.mode === 'scored' ? 'Game Results' : 'Final Summary'}
          </h1>
          <p className="text-gray-400">
            {gameState.mode === 'scored'
              ? `You scored ${score.correctItems} out of ${score.totalItems} correct!`
              : `You categorized ${gameState.items.length} items`}
          </p>
        </div>

        {/* Score Display */}
        {gameState.mode === 'scored' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="glass p-12 rounded-3xl text-center mb-8"
          >
            <RadialScore />
            <p className="text-lg text-gray-300">
              {score.percentage >= 80
                ? '🌟 Outstanding performance!'
                : score.percentage >= 60
                ? '👏 Great job!'
                : score.percentage >= 40
                ? '💪 Good effort!'
                : '🎯 Keep practicing!'}
            </p>
          </motion.div>
        )}

        {/* Results Summary Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-8"
        >
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="inline-block w-1 h-1 rounded-full bg-gradient-to-r from-primary to-secondary mr-2"></span>
            {gameState.mode === 'scored' ? 'Answer Summary' : 'Categorization Summary'}
          </h2>

          <div className="grid gap-3 max-h-96 overflow-y-auto">
            {results.map((result, idx) => (
              <motion.div
                key={result.item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                className={`glass p-5 rounded-xl border-l-4 transition-all hover:border-l-8 ${
                  result.isCorrect
                    ? 'border-l-emerald-500/70 hover:bg-emerald-500/10'
                    : gameState.mode === 'free'
                    ? 'border-l-gray-600 hover:bg-gray-700/20'
                    : 'border-l-red-500/70 hover:bg-red-500/10'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    {/* Item Name */}
                    <p className="font-semibold text-base mb-3 text-white break-words">
                      {result.item.text}
                    </p>

                    {/* Assignment Info */}
                    <div className="space-y-2">
                      {result.selected && (
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
                            Your Choice:
                          </span>
                          <div
                            className="px-3 py-1.5 rounded-md text-sm font-medium flex items-center gap-2"
                            style={{
                              backgroundColor: `${result.selected.color}20`,
                              borderLeft: `3px solid ${result.selected.color}`
                            }}
                          >
                            <div
                              className="w-2.5 h-2.5 rounded-full"
                              style={{ backgroundColor: result.selected.color }}
                            ></div>
                            {result.selected.name}
                          </div>
                        </div>
                      )}

                      {/* Correct Answer (Scored Mode Only) */}
                      {gameState.mode === 'scored' && result.correct && !result.isCorrect && (
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
                            Correct Answer:
                          </span>
                          <div
                            className="px-3 py-1.5 rounded-md text-sm font-medium flex items-center gap-2"
                            style={{
                              backgroundColor: `${result.correct.color}20`,
                              borderLeft: `3px solid ${result.correct.color}`
                            }}
                          >
                            <div
                              className="w-2.5 h-2.5 rounded-full"
                              style={{ backgroundColor: result.correct.color }}
                            ></div>
                            {result.correct.name}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Status Icon */}
                  <div className="flex-shrink-0 pt-1">
                    {result.isCorrect ? (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 200 }}
                      >
                        <CheckCircle className="w-6 h-6 text-emerald-400" />
                      </motion.div>
                    ) : gameState.mode === 'scored' ? (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 200 }}
                      >
                        <XCircle className="w-6 h-6 text-red-400" />
                      </motion.div>
                    ) : null}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex gap-4 flex-col sm:flex-row justify-center w-full"
        >
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={onRestartGame}
            className="flex-1 glass px-8 py-5 rounded-xl font-semibold flex items-center justify-center gap-3 bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/40 hover:border-primary/70 transition-all shadow-lg hover:shadow-primary/20"
          >
            <RotateCcw className="w-5 h-5" />
            <div className="text-left">
              <p className="text-sm font-semibold">Replay Same Game</p>
              <p className="text-xs text-gray-400">Try again with same config</p>
            </div>
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={onCreateNewGame}
            className="flex-1 glass px-8 py-5 rounded-xl font-semibold flex items-center justify-center gap-3 bg-gradient-to-r from-accent/20 to-secondary/20 border border-accent/40 hover:border-accent/70 transition-all shadow-lg hover:shadow-accent/20"
          >
            <Home className="w-5 h-5" />
            <div className="text-left">
              <p className="text-sm font-semibold">Create New Game</p>
              <p className="text-xs text-gray-400">Start with new configuration</p>
            </div>
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  )
}
