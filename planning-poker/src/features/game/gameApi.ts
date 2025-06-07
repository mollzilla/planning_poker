import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { Player, Room, Vote } from '../../types';

export const gameApi = createApi({
  reducerPath: 'gameApi',
  baseQuery: fetchBaseQuery({ baseUrl: '/' }),
  endpoints: (builder) => ({
    getRoom: builder.query<Room, string>({
      query: (roomName) => `rooms/${roomName}`,
      pollingInterval: 600,
    }),
    getPlayers: builder.query<Player[], string>({
      query: (roomName) => `rooms/${roomName}/players`,
      pollingInterval: 1000,
    }),
    submitVote: builder.mutation<Vote, { roomName: string; vote: Vote }>({
      query: ({ roomName, vote }) => ({
        url: `rooms/${roomName}/votes`,
        method: 'POST',
        body: vote,
      }),
    }),
    createRoom: builder.mutation<Room, Partial<Room>>({
      query: (newRoom) => ({
        url: 'rooms',
        method: 'POST',
        body: newRoom,
      }),
    }),
  }),
});

export const { useGetRoomQuery, useGetPlayersQuery, useSubmitVoteMutation, useCreateRoomMutation } = gameApi;