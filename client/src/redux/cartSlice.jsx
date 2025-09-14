import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name: "addtoCart",
  initialState: {
    cart: [],
  },
  reducers: {
    addCartData: (state, action) => {
      const isProductInCart = state.cart.some((item) => item.id === action.payload.id);

      if (isProductInCart) {
        alert("Product already added!");
      } else {
        state.cart.push(action.payload);
        alert("Item added successfully!!");
      }
    },
    itemInc: (state, action) => {
      for (var i = 0; i < state.cart.length; i++) {
        if (state.cart[i].id == action.payload.id) {
          state.cart[i].qnty++;
        }
      }
    },

    itemDec: (state, action) => {
      for (var i = 0; i < state.cart.length; i++) {
        if (state.cart[i].id == action.payload.id) {
          if (state.cart[i].qnty <= 1) {
            state.cart = state.cart.filter(
              (item) => item.id != action.payload.id
            );
            alert("Item Successfully removed!!");
          } else {
            state.cart[i].qnty--;
          }
        }
      }
    },
    itemDel: (state, action) => {
      state.cart = state.cart.filter((item) => item.id != action.payload.id);
      alert("Item Successfully removed!!");
    },
  },
});
export const {addCartData,itemInc,itemDec,itemDel} = counterSlice.actions;
export default counterSlice.reducer;