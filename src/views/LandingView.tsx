import React from 'react'
import { motion } from 'framer-motion'
import { Zap } from 'lucide-react'

interface LandingViewProps {
  hasGameData: boolean
  onCreateGame: () => void
  onStartGame: () => void
}

export function LandingView({
  hasGameData,
  onCreateGame,
  onStartGame
}: LandingViewProps) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="mb-8"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full glass mb-6">
            <Zap className="w-10 h-10 text-accent" />
          </div>
        </motion.div>

        <h1 className="text-6xl font-bold mb-4 text-gradient">
          Bucketing Genius
        </h1>

        <p className="text-xl text-gray-400 mb-12 max-w-md mx-auto">
          Sort, strategize, and challenge yourself to master the art of categorization.
        </p>

        <div className="flex gap-4 flex-col sm:flex-row justify-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onCreateGame}
            className="glass px-8 py-4 rounded-xl font-semibold text-lg bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/30 hover:border-primary/60 transition-all"
          >
            Create New Game
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onStartGame}
            disabled={!hasGameData}
            className={`px-8 py-4 rounded-xl font-semibold text-lg transition-all ${
              hasGameData
                ? 'glass bg-gradient-to-r from-accent/20 to-secondary/20 border border-accent/30 hover:border-accent/60'
                : 'glass bg-gray-800 border border-gray-700 text-gray-500 cursor-not-allowed'
            }`}
          >
            Start Game
          </motion.button>
        </div>

        {!hasGameData && (
          <p className="text-sm text-gray-500 mt-4">
            Create a game first to enable this option
          </p>
        )}
      </motion.div>
    </div>
  )
}
