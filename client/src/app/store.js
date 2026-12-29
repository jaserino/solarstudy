import { configureStore } from '@reduxjs/toolkit';
import cardsReducer from '../app/activeCard/ActiveCard';
import cardPositionsReducer from '../app/cardPositions/CardPositions';

export const store = configureStore({
  reducer: {
    cards: cardsReducer,
    cardPositions: cardPositionsReducer,
  },
});
