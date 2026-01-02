import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, CheckCircle } from 'lucide-react'
import { GameState, Item } from '../types'

interface PlayGameViewProps {
  gameState: GameState
  currentItem: Item | null
  onSelectBucket: (itemId: string, bucketId: string) => void
  onNextItem: () => void
}

export function PlayGameView({
  gameState,
  currentItem,
  onSelectBucket,
  onNextItem
}: PlayGameViewProps) {
  const [selectedBucket, setSelectedBucket] = useState<string | null>(null)
  const [showFeedback, setShowFeedback] = useState(false)

  const progress = ((gameState.currentItemIndex + 1) / gameState.items.length) * 100

  const handleSelectBucket = (bucketId: string) => {
    if (currentItem) {
      setSelectedBucket(bucketId)
      onSelectBucket(currentItem.id, bucketId)
      setShowFeedback(true)

      // Auto-advance after 800ms
      setTimeout(() => {
        onNextItem()
        setSelectedBucket(null)
        setShowFeedback(false)
      }, 800)
    }
  }

  if (!currentItem) {
    return null
  }

  return (
    <div className="min-h-screen flex flex-col justify-between p-6">
      {/* Header with Progress */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-6xl mx-auto w-full"
      >
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold text-gradient">Bucketing Genius</h1>
          <span className="text-sm text-gray-400">
            Item {gameState.currentItemIndex + 1} of {gameState.items.length}
          </span>
        </div>
        <div className="w-full h-1 bg-gray-700 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-primary to-secondary"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
          ></motion.div>
        </div>
      </motion.div>

      {/* Item Card */}
      <motion.div
        className="flex-1 flex items-center justify-center px-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentItem.id}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 100 }}
            className="max-w-xl w-full"
          >
            <div className="glass p-12 rounded-3xl text-center">
              <p className="text-5xl font-bold text-gradient mb-4">
                {currentItem.text}
              </p>
              <p className="text-gray-400">
                {showFeedback ? '✨ Great! Moving to next item...' : 'Select a bucket below'}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Buckets Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="max-w-6xl mx-auto w-full"
      >
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {gameState.buckets.map((bucket, idx) => (
            <motion.button
              key={bucket.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleSelectBucket(bucket.id)}
              disabled={showFeedback}
              className={`glass p-4 rounded-xl font-semibold transition-all relative overflow-hidden ${
                selectedBucket === bucket.id
                  ? 'border-2 ring-2 ring-accent/50'
                  : 'border border-gray-700 hover:border-gray-600'
              } ${showFeedback ? 'opacity-70' : ''}`}
              style={{
                borderColor: selectedBucket === bucket.id ? bucket.color : undefined
              }}
            >
              <div
                className="w-2 h-2 rounded-full mx-auto mb-2"
                style={{ backgroundColor: bucket.color }}
              ></div>
              <span className="text-sm block">{bucket.name}</span>

              {selectedBucket === bucket.id && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute inset-0 flex items-center justify-center bg-black/20"
                >
                  <CheckCircle className="w-6 h-6 text-accent" />
                </motion.div>
              )}
            </motion.button>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
