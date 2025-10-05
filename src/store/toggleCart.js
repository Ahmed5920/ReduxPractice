import { createSlice } from "@reduxjs/toolkit";

const initialToggle = { showCart: false, notification: null };

const toggleCartSlice = createSlice({
  name: "toggleCart",
  initialState: initialToggle,
  reducers: {
    toggle(state) {
      state.showCart = !state.showCart;
    },
    showNotification(state, action) {
      state.notification = {
        status: action.payload.status,
        title: action.payload.title,
        message: action.payload.message,
      };
    },
  },
});

export const toggleCartActions = toggleCartSlice.actions;
export default toggleCartSlice.reducer;
