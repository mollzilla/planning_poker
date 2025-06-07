# README.md

# Planning Poker

Planning Poker is a collaborative estimation tool for Agile teams. This application allows team members to estimate the effort required for tasks using a fun and interactive card game format.

## Features

- Create and join rooms for collaborative estimation.
- Choose between T-shirt sizes and Fibonacci numbers for voting.
- Real-time updates for players joining, leaving, and voting.
- Visual representation of votes with the ability to reveal results.

## Project Structure

```
planning-poker
├── src
│   ├── app.tsx
│   ├── components
│   │   ├── Card.tsx
│   │   ├── CreateRoom.tsx
│   │   ├── JoinRoom.tsx
│   │   ├── Room.tsx
│   │   └── VoteButtons.tsx
│   ├── features
│   │   └── game
│   │       ├── gameSlice.ts
│   │       └── gameApi.ts
│   ├── types
│   │   └── index.ts
│   ├── utils
│   │   └── constants.ts
│   ├── store
│   │   └── index.ts
│   └── main.tsx
├── db.json
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── .gitignore
└── README.md
```

## Getting Started

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd planning-poker
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:3000` to view the application.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License

This project is licensed under the MIT License.