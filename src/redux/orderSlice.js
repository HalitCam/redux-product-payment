import { createSlice } from "@reduxjs/toolkit";

const orderSlice = createSlice({
    name: "order",
    initialState: {
        order: [],
    },
    reducers: {
        add: (state, action) => {
            const { name, amount} = action.payload;
            const existingItem= state.order.find(item=>item.name === name)
            if(existingItem){
                existingItem.amount += amount
            }else {
                state.order.push({name, amount})
            }
                
        },
         remove: (state, action) => {
            const { name, amount} = action.payload;
            const existingItem= state.order.find(item=>item.name === name)
            if(existingItem){
                existingItem.amount -= amount
            }else {
                return
            }
                
        },
        
    }
})

export const {add, remove} = orderSlice.actions;
export default orderSlice.reducer;