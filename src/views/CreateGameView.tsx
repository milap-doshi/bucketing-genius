import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Trash2, Plus, ArrowRight } from 'lucide-react'
import { GameMode, Bucket, Item } from '../types'

interface CreateGameViewProps {
  onGameCreate: (mode: GameMode, buckets: Bucket[], items: Item[]) => void
  onCancel: () => void
}

const BUCKET_COLORS = [
  { name: 'Indigo', value: '#6366f1' },
  { name: 'Purple', value: '#8b5cf6' },
  { name: 'Pink', value: '#ec4899' },
  { name: 'Emerald', value: '#10b981' },
  { name: 'Cyan', value: '#06b6d4' },
  { name: 'Orange', value: '#f97316' }
]

export function CreateGameView({
  onGameCreate,
  onCancel
}: CreateGameViewProps) {
  const [mode, setMode] = useState<GameMode>('scored')
  const [buckets, setBuckets] = useState<Bucket[]>([
    { id: '1', name: 'Bucket 1', color: BUCKET_COLORS[0].value }
  ])
  const [items, setItems] = useState<Item[]>([])
  const [newBucketName, setNewBucketName] = useState('')
  const [newItemText, setNewItemText] = useState('')
  const [newItemCorrectBucket, setNewItemCorrectBucket] = useState('')

  const addBucket = () => {
    if (newBucketName.trim()) {
      const newBucket: Bucket = {
        id: Date.now().toString(),
        name: newBucketName,
        color: BUCKET_COLORS[buckets.length % BUCKET_COLORS.length].value
      }
      setBuckets([...buckets, newBucket])
      setNewBucketName('')
    }
  }

  const removeBucket = (id: string) => {
    if (buckets.length > 1) {
      setBuckets(buckets.filter(b => b.id !== id))
    }
  }

  const addItem = () => {
    if (newItemText.trim() && (mode === 'free' || newItemCorrectBucket)) {
      const newItem: Item = {
        id: Date.now().toString(),
        text: newItemText,
        correctBucketId: mode === 'scored' ? newItemCorrectBucket : undefined
      }
      setItems([...items, newItem])
      setNewItemText('')
      setNewItemCorrectBucket('')
    }
  }

  const removeItem = (id: string) => {
    setItems(items.filter(i => i.id !== id))
  }

  const canCreateGame = buckets.length > 0 && items.length > 0

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-2 text-gradient">Create New Game</h1>
          <p className="text-gray-400">Set up your game with custom buckets and items</p>
        </motion.div>

        {/* Mode Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass p-6 mb-8"
        >
          <label className="text-sm font-semibold text-gray-300 block mb-4">
            Game Mode
          </label>
          <div className="flex gap-4">
            {(['scored', 'free'] as const).map(m => (
              <motion.button
                key={m}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setMode(m)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                  mode === m
                    ? 'glass-sm bg-gradient-to-r from-primary/40 to-secondary/40 border-primary/60'
                    : 'glass-sm border-gray-700 text-gray-400'
                }`}
              >
                {m === 'scored' ? '🎯 Scored Play' : '🎨 Free Play'}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Buckets Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="glass p-6"
          >
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-primary"></div>
              Buckets ({buckets.length})
            </h2>

            <div className="space-y-3 mb-6">
              {buckets.map((bucket, idx) => (
                <motion.div
                  key={bucket.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="glass-sm p-3 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-4 h-4 rounded"
                      style={{ backgroundColor: bucket.color }}
                    ></div>
                    <span className="font-medium">{bucket.name}</span>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => removeBucket(bucket.id)}
                    disabled={buckets.length === 1}
                    className="p-2 hover:bg-red-500/20 rounded transition-all disabled:opacity-50"
                  >
                    <Trash2 className="w-4 h-4 text-red-400" />
                  </motion.button>
                </motion.div>
              ))}
            </div>

            <div className="space-y-2">
              <input
                type="text"
                value={newBucketName}
                onChange={e => setNewBucketName(e.target.value)}
                onKeyPress={e => e.key === 'Enter' && addBucket()}
                placeholder="Bucket name..."
                className="w-full glass-sm px-4 py-2 bg-gray-800/50 placeholder-gray-500 outline-none focus:border-primary/60"
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={addBucket}
                className="w-full glass-sm py-2 font-semibold text-primary border-primary/30 hover:border-primary/60 flex items-center justify-center gap-2"
              >
                <Plus className="w-4 h-4" /> Add Bucket
              </motion.button>
            </div>
          </motion.div>

          {/* Items Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="glass p-6"
          >
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-secondary"></div>
              Items ({items.length})
            </h2>

            <div className="space-y-2 mb-6 max-h-64 overflow-y-auto">
              {items.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="glass-sm p-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <p className="font-medium text-sm">{item.text}</p>
                      {mode === 'scored' && item.correctBucketId && (
                        <p className="text-xs text-gray-400 mt-1">
                          Correct: {buckets.find(b => b.id === item.correctBucketId)?.name}
                        </p>
                      )}
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => removeItem(item.id)}
                      className="p-2 hover:bg-red-500/20 rounded transition-all"
                    >
                      <Trash2 className="w-4 h-4 text-red-400" />
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="space-y-2">
              <input
                type="text"
                value={newItemText}
                onChange={e => setNewItemText(e.target.value)}
                onKeyPress={e => e.key === 'Enter' && addItem()}
                placeholder="Item text..."
                className="w-full glass-sm px-4 py-2 bg-gray-800/50 placeholder-gray-500 outline-none focus:border-primary/60"
              />
              {mode === 'scored' && (
                <select
                  value={newItemCorrectBucket}
                  onChange={e => setNewItemCorrectBucket(e.target.value)}
                  className="w-full glass-sm px-4 py-2 bg-gray-800/50 outline-none focus:border-primary/60"
                >
                  <option value="">Select correct bucket...</option>
                  {buckets.map(b => (
                    <option key={b.id} value={b.id}>{b.name}</option>
                  ))}
                </select>
              )}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={addItem}
                disabled={!newItemText.trim() || (mode === 'scored' && !newItemCorrectBucket)}
                className="w-full glass-sm py-2 font-semibold text-secondary border-secondary/30 hover:border-secondary/60 flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Plus className="w-4 h-4" /> Add Item
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex gap-4 mt-8 justify-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onCancel}
            className="glass px-8 py-3 rounded-xl font-semibold border-gray-700 hover:border-gray-600"
          >
            Cancel
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onGameCreate(mode, buckets, items)}
            disabled={!canCreateGame}
            className={`px-8 py-3 rounded-xl font-semibold flex items-center gap-2 transition-all ${
              canCreateGame
                ? 'glass bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/30 hover:border-primary/60'
                : 'glass bg-gray-800 border border-gray-700 text-gray-500 cursor-not-allowed'
            }`}
          >
            Continue <ArrowRight className="w-4 h-4" />
          </motion.button>
        </motion.div>
      </div>
    </div>
  )
}
