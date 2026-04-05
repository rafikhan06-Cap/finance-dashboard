import { configureStore } from "@reduxjs/toolkit";
import transactionsReducer  from "../transactions/transactionSlice"
import uiReducer from "../transactions/uiSlice"

export const store = configureStore({
    reducer: {
        transactions: transactionsReducer,
        ui: uiReducer,
    }
})