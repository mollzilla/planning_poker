import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Player, Room, Vote } from '../../types';

interface GameState {
  room: Room | null;
  players: Player[];
  votes: Vote[];
}

const initialState: GameState = {
  room: null,
  players: [],
  votes: [],
};

const gameSlice = createSlice({
  name: 'game',
  initialState,
  reducers: {
    setRoom(state, action: PayloadAction<Room>) {
      state.room = action.payload;
    },
    addPlayer(state, action: PayloadAction<Player>) {
      state.players.push(action.payload);
    },
    removePlayer(state, action: PayloadAction<string>) {
      state.players = state.players.filter(player => player.id !== action.payload);
    },
    castVote(state, action: PayloadAction<Vote>) {
      const existingVote = state.votes.find(vote => vote.playerId === action.payload.playerId);
      if (existingVote) {
        existingVote.value = action.payload.value;
      } else {
        state.votes.push(action.payload);
      }
    },
    clearVotes(state) {
      state.votes = [];
    },
  },
});

export const { setRoom, addPlayer, removePlayer, castVote, clearVotes } = gameSlice.actions;

export default gameSlice.reducer;