import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  YouTube: { x: 200, y: -50 },
  Notes: { x: 500, y: 100 },
  Spotify: { x: 1350, y: -700 },
  Timer: { x: 750, y: -750 },
};

const cardPositionsSlice = createSlice({
  name: 'cardPositions',
  initialState,
  reducers: {
    setCardPosition: (state, action) => {
      const { id, x, y } = action.payload;
      state[id] = { x, y };
    },
  },
});

export const { setCardPosition } = cardPositionsSlice.actions;

export default cardPositionsSlice.reducer;
