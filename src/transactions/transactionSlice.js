import { createSlice } from "@reduxjs/toolkit";
import { transactions } from "../data/transactions";

const transactionsSlice = createSlice({
    name: "transactions",

    initialState: {
        list: transactions,
    },

    reducers: {
        addTransaction: (state, action) => {
            state.list.push(action.payload)
        },

        deleteTransaction: (state, action) =>{
            state.list = state.list.filter((f) => f.id !== action.payload)
        }
    }
})
export const {addTransaction, deleteTransaction} = transactionsSlice.actions
export default transactionsSlice.reducer