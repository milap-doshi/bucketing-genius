export type GameMode = 'scored' | 'free'
export type AppView = 'landing' | 'create' | 'play' | 'gameover'

export interface Bucket {
  id: string
  name: string
  color: string
}

export interface Item {
  id: string
  text: string
  correctBucketId?: string
}

export interface UserChoice {
  itemId: string
  bucketId: string
}

export interface GameState {
  mode: GameMode
  buckets: Bucket[]
  items: Item[]
  userChoices: UserChoice[]
  currentItemIndex: number
  isGameStarted: boolean
  isGameOver: boolean
}

export interface GameScore {
  totalItems: number
  correctItems: number
  percentage: number
}
