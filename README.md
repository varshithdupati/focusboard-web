# FocusBoard Web (July 2025)

Frontend showcase: a responsive planning board with clean component boundaries, tests, linting, and CI.

## Features
- React + TypeScript board with Todo/Doing/Done columns.
- Inline state transitions for cards.
- Empty-state messaging for clarity.
- Component tests with Vitest and Testing Library.

## Architecture
```
[Vite Entry] --> [App State Container] --> [BoardColumn Components]
                   |                       |
                   +--> [Derived Grouping] +--> [Card Interaction UI]
```

## Setup
```bash
npm install
```

## Usage
```bash
npm run dev
```

## Tests
```bash
npm run test
```

## Demo
```bash
npm run demo
```

## Future Work
- Add drag-and-drop support.
- Persist board state to browser storage.
- Add keyboard accessibility shortcuts.
