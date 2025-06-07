import { configureStore } from '@reduxjs/toolkit';
import { gameSlice } from '../features/game/gameSlice';
import { setupListeners } from '@reduxjs/toolkit/query';
import { gameApi } from '../features/game/gameApi';

export const store = configureStore({
  reducer: {
    [gameApi.reducerPath]: gameApi.reducer,
    game: gameSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(gameApi.middleware),
});

setupListeners(store.dispatch);