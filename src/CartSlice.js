// import { createSlice } from "@reduxjs/toolkit";

// let cartSlice = createSlice({
//     name : "cart",
//     initialState : [],
//     reducers:{
//         addToCart:(state,action)=>{
//             let itemState = state.find(item => item.name == action.payload.name);
//             if(itemState){
//                 item = item.quantity +1;
//             }else{
//                 state.push({...product, quantity:1});
//             }
//         }
//     }
// })
// export const {addToCart} = cartSlice.action;
// export default cartSlice.reducers;
import { createSlice } from "@reduxjs/toolkit";

let cartSlice = createSlice({
    name: "cart",
    initialState: [], 
    reducers: {
        addToCart: (state, action) => {
           let existingItem = state.find( item => item.name === action.payload.name)
            if(existingItem)
            {   existingItem.quantity += 1; 
            }
            else{
                let finalObject = {...action.payload,quantity:1};
                state.push(finalObject);
            }
        }
    }
});

export const {addToCart} = cartSlice.actions; 

//Export the slice then imported by store 
export default cartSlice.reducer