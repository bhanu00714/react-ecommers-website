import { createSlice } from "@reduxjs/toolkit";
//creating slice for cart 1 name 1 initial state and multiple reducers
let cartSlice = createSlice({
    name: "cart",

    initialState: [],

    reducers: {

        // Add item to cart
        addToCart: (state, action) => {

            let existingItem = state.find(
                item => item.name === action.payload.name
            );

            if (existingItem) {
                existingItem.quantity += 1;
            }
            else {
                let finalObject = {
                    ...action.payload,
                    quantity: 1
                };

                state.push(finalObject);
            }
        },

        // Remove complete item from cart
        removeFromCart: (state, action) => {

            let itemindex = state.findIndex(
                item => item.name === action.payload.name
            );

                state.splice(itemindex, 1);
            
        },

        // Clear entire cart
        clearCart: () => [],

        // Increase quantity
        incrementCart: (state, action) => {

            let itemindex = state.findIndex(
                item => item.name === action.payload.name
            );

                state[itemindex].quantity+=1;
            
        },

        // Decrease quantity
        decrementCart: (state, action) => {

            let itemindex = state.findIndex(
                item => item.name === action.payload.name
            );


                state[itemindex].quantity-=1;

                if (state[itemindex].quantity === 0) {
                    state.splice(itemindex, 1);
                }
            
        }
    }
});

export const {
    addToCart,
    removeFromCart,
    clearCart,
    incrementCart,
    decrementCart
} = cartSlice.actions;

export default cartSlice.reducer;