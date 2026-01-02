# Bucketing Genius

A professional React game application featuring glassmorphism design, smooth animations, and two exciting game modes.

## Features

- **Two Game Modes**
  - **Scored Play**: Categorize items with predefined correct buckets and receive a score
  - **Free Play**: Assign items to buckets freely with no scoring
  
- **Professional UI**
  - Glassmorphism design with frosted-glass cards
  - Dark mode color palette with modern accents
  - Smooth Framer Motion animations
  - Fully responsive and accessible

- **Core Views**
  - Landing page with game creation and start buttons
  - Game creation interface with bucket and item management
  - Immersive play view with item cards and bucket selection
  - Results dashboard with radial score chart (Scored Mode)
  - Game summary (Free Play Mode)

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icons
- **Vite** - Build tool

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will open in your browser at `http://localhost:5173`

### Production Build

```bash
npm run build
npm run preview
```

## How to Play

1. **Create New Game** - Define custom buckets and items
   - Choose between Scored or Free Play mode
   - Add buckets with custom names
   - Add items and (in Scored Mode) assign correct buckets

2. **Start Game** - Begin categorizing items
   - Items appear one at a time
   - Select a bucket for each item
   - Receive instant visual feedback
   - Auto-advance to the next item

3. **Game Over** - View your results
   - **Scored Mode**: See your percentage score and review which answers were correct
   - **Free Play**: See a summary of all your categorizations
   - Restart the same game or create a new one

## Design Highlights

- **Glassmorphism**: Frosted-glass effect on all cards with subtle blur
- **Smooth Animations**: Framer Motion powers item transitions, hover effects, and feedback
- **Color System**: Professional palette with gradient accents
- **Responsive Grid**: Bento-style layout that adapts to all screen sizes
- **Accessibility**: Semantic HTML, keyboard support, and clear visual feedback

## Project Structure

```
src/
├── views/
│   ├── LandingView.tsx       # Initial landing page
│   ├── CreateGameView.tsx    # Game setup interface
│   ├── PlayGameView.tsx      # Game play screen
│   └── GameOverView.tsx      # Results dashboard
├── hooks/
│   └── useGameState.ts       # Game state management
├── types.ts                  # TypeScript type definitions
├── App.tsx                   # Main app component
├── main.tsx                  # Entry point
└── index.css                 # Global styles
```

## State Management

The app uses a custom `useGameState` hook to manage:
- Game mode and configuration
- Buckets and items
- User choices and scoring
- Navigation between views
- Session-persistent state

## Future Enhancements

- Save/load games locally
- Multiplayer mode
- Leaderboards
- Custom themes
- Undo/redo functionality
- Sound effects

---

Built with ❤️ using React, TypeScript, and Tailwind CSS
