# Winpeer Mines

A modern, responsive mining game built with React, TypeScript, and Vite. Test your luck by revealing tiles in a 5x5 grid while avoiding hidden mines!

## Features

- 🎮 **Interactive Gameplay**: 5x5 grid with customizable mine counts (3-24 mines)
- 💰 **Betting System**: Place bets in INR with predefined quick amounts (₹10, ₹100, ₹1.0k, ₹10.0k)
- 📈 **Dynamic Multipliers**: Win multipliers increase as you reveal more tiles safely
- 💸 **Cash Out Feature**: Secure your winnings at any time during gameplay
- 📱 **Responsive Design**: Fully optimized for mobile and desktop devices
- 🌙 **Dark Theme**: Sleek dark UI with purple accent colors
- 🎯 **Demo Mode**: Play with ₹0 to practice without betting

## Tech Stack

- **React 19** with TypeScript
- **Vite** for fast development and optimized builds
- **Tailwind CSS** for styling
- **React Compiler** enabled for optimized performance

## Getting Started

### Prerequisites

- Node.js 16+ and npm (or yarn/pnpm)

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── App.tsx              # Main application component
├── main.tsx             # React entry point
├── index.css            # Global styles
├── components/
│   └── Tile.tsx        # Individual tile component
├── utils/
│   └── generateBoard.ts # Board generation logic
└── assets/              # Images and static files
```

## How to Play

1. **Set Your Bet**: Enter an amount or use quick amount buttons
2. **Choose Mines**: Adjust the mine count (3-24) using the slider
3. **Click Bet**: Start the game with your chosen settings
4. **Reveal Tiles**: Click tiles to reveal them safely or hit a mine
5. **Cash Out**: Secure your winnings before hitting a mine
6. **Win/Lose**: Winnings increase with each safe tile, lose all if you hit a mine

## Development

### Available Scripts

- `npm run dev` - Start Vite dev server with HMR
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

### TypeScript Configuration

The project uses strict TypeScript settings in development. For more information, see [tsconfig.app.json](./tsconfig.app.json).

## License

This project is part of the Websultanate Task series.
