import { createSlice } from "@reduxjs/toolkit";

let orderSlice = createSlice(
    {
        name: "orders",
        initialState : [],
        reducers:{
            addOrders: (state, action) =>{
                return [...state, ...action.payload];
            }
        }
    }
)
export const {addOrders} = orderSlice.actions;
export default orderSlice.reducer;