import { createSlice } from '@reduxjs/toolkit';

export const CartSlice = createSlice({
  name: 'cart',

  initialState: {
    items: [],
  },

  reducers: {

    // 1. Add item to cart
    addItem: (state, action) => {
      const { name, image, cost } = action.payload;

      const existingItem = state.items.find(
        item => item.name === name
      );

      if (existingItem) {
        existingItem.quantity++;
      } else {
        state.items.push({
          name,
          image,
          cost,
          quantity: 1
        });
      }
    },

    // 2. Remove item from cart
    removeItem: (state, action) => {
      state.items = state.items.filter(
        item => item.name !== action.payload
      );
    },

    // 3. Update item quantity
    updateQuantity: (state, action) => {
      const { name, quantity } = action.payload;

      const itemToUpdate = state.items.find(
        item => item.name === name
      );

      if (itemToUpdate && Number.isInteger(quantity) && quantity >= 1) {
        itemToUpdate.quantity = quantity;
      }
    },

  },
});

// Export actions
export const {
  addItem,
  removeItem,
  updateQuantity
} = CartSlice.actions;

// Export reducer
export default CartSlice.reducer;