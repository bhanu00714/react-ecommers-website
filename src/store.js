import { configureStore } from "@reduxjs/toolkit";
import cartReducers from "./CartSlice"
import ordersReducers from "./OrderSlice"
const store = configureStore(
    {
        reducer:{
        cart: cartReducers,
        orders: ordersReducers,
    }
    }
)
export default store;