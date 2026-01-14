import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  products: [],
  totalQuantity: 0,
  totalPrice: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action) {
      const newItem = action.payload;
      const existingItem = state.products.find((item) => item.id === newItem.id);

      if (existingItem) {
        existingItem.quantity++;
        existingItem.totalPrice += newItem.price;
      } else {
        state.products.push({
          id: newItem.id,
          title: newItem.title,
          category: newItem.category,
          price: newItem.price,
          quantity: 1,
          totalPrice: newItem.price,
          image: newItem.image,
        });
      }
      state.totalQuantity++;
      state.totalPrice += newItem.price;
    },
    increment(state, action) {
      const id = action.payload;
      const item = state.products.find((item) => item.id === id);
      if (item) {
        item.quantity++;
        item.totalPrice += item.price; 
        state.totalQuantity++;
        state.totalPrice += item.price;
      }
    },
    decrement(state, action) {
      const id = action.payload;
      const item = state.products.find((item) => item.id === id);
      if (item) {
        if (item.quantity === 1) {
          state.products = state.products.filter((i) => i.id !== id);
        } else {
          item.quantity--;
          item.totalPrice -= item.price;
        }
        state.totalQuantity--;
        state.totalPrice -= item.price;
      }
    },
    removeItem(state, action) {
      const id = action.payload;
      const item = state.products.find((i) => i.id === id);
      if (item) {
        state.totalQuantity -= item.quantity;
        state.totalPrice -= item.totalPrice;
        state.products = state.products.filter((i) => i.id !== id);
      }
    }
  },
});

export const { addToCart, increment, decrement, removeItem } = cartSlice.actions;
export default cartSlice.reducer;
