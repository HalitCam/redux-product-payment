import { createSlice } from "@reduxjs/toolkit";

const budgetSlice = createSlice({
    name: "budget",
    initialState: {
        money: 100000000000,
    },
    reducers: {
        buy: (state, action) => {state.money -= action.payload.price * action.payload.amount},
        sell: (state, action) => {state.money += action.payload.price * action.payload.amount},
    },

})
export const {buy,sell} = budgetSlice.actions;
export default budgetSlice.reducer;
