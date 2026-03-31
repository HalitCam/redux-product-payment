import {configureStore} from "@reduxjs/toolkit";
import budgetReducer from "./budgetSlice.js";
import orderReducer from './orderSlice.js'


export const store = configureStore({
    reducer:{
        budget : budgetReducer,
        order : orderReducer,
    }
})
