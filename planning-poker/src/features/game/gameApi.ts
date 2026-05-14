import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { Player, Room, Vote } from '../../types';

export const gameApi = createApi({
  reducerPath: 'gameApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:3001' }),
  tagTypes: ['Room', 'Players'],
  endpoints: (builder) => ({
    getRoom: builder.query<Room, string>({
      query: (roomId) => `rooms/${roomId}`,
      providesTags: ['Room'],
    }),
    getPlayers: builder.query<Player[], string>({
      query: (roomId) => `rooms/${roomId}/players`,
      providesTags: ['Players'],
    }),
    submitVote: builder.mutation<Vote, { roomName: string; vote: Vote }>({
      query: ({ roomName, vote }) => ({
        url: `rooms/${roomName}/votes`,
        method: 'POST',
        body: vote,
      }),
      invalidatesTags: ['Room'],
    }),
    createRoom: builder.mutation<Room, Partial<Room>>({
      query: (newRoom) => ({
        url: 'rooms',
        method: 'POST',
        body: newRoom,
      }),
      invalidatesTags: ['Room'],
    }),
  }),
});

export const { useGetRoomQuery, useGetPlayersQuery, useSubmitVoteMutation, useCreateRoomMutation } = gameApi;