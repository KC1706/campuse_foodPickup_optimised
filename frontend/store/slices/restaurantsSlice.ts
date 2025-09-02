import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type Restaurant = {
  id: string;
  name: string;
  description: string;
  imageUrl?: string;
  queueStatus: string;
  estimatedWaitTime: number;
};

type State = {
  items: Restaurant[];
};

const initialState: State = {
  items: [],
};

const slice = createSlice({
  name: 'restaurants',
  initialState,
  reducers: {
    setRestaurants(state, action: PayloadAction<Restaurant[]>) {
      state.items = action.payload;
    },
    updateRestaurant(state, action: PayloadAction<Partial<Restaurant> & { id: string }>) {
      const idx = state.items.findIndex(r => r.id === action.payload.id);
      if (idx >= 0) state.items[idx] = { ...state.items[idx], ...action.payload } as Restaurant;
    },
  },
});

export const { setRestaurants, updateRestaurant } = slice.actions;
export default slice.reducer;
