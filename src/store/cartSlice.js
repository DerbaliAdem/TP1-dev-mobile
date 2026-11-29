import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
  deliveryFee: 10,
};

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    // payload: { product }
    addCartItem: (state, action) => {
      const newProduct = action.payload.product;
      const cartItem = state.items.find((item) => item.product.id === newProduct.id);
      if (cartItem) {
        cartItem.quantity += 1;
      } else {
        state.items.push({
          product: newProduct,
          size: newProduct.sizes?.[0],
          quantity: 1,
        });
      }
    },
    // payload: { productId, amount } -> amount = +1 ou -1
    changeQuantity: (state, action) => {
      const { productId, amount } = action.payload;
      const cartItem = state.items.find((item) => item.product.id === productId);
      if (cartItem) {
        cartItem.quantity += amount;
      }
      // si la quantité arrive à 0, on retire l'article du panier
      if (cartItem && cartItem.quantity <= 0) {
        state.items = state.items.filter((item) => item !== cartItem);
      }
    },
    // payload: productId
    removeCartItem: (state, action) => {
      state.items = state.items.filter((item) => item.product.id !== action.payload);
    },
  },
});

// Selectors
export const selectNumberOfItems = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.quantity, 0);

export const selectSubtotal = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

// pas de frais de livraison si le panier est vide
export const selectDeliveryPrice = (state) =>
  state.cart.items.length === 0 ? 0 : state.cart.deliveryFee;

export const selectTotal = (state) => selectSubtotal(state) + selectDeliveryPrice(state);

export default cartSlice.reducer;
