import { createSlice } from "@reduxjs/toolkit";

const uiSlice = createSlice({
    name: "ui",

    initialState: {
        darkMode: false,
        role: "user",
    },

    reducers: {
        toggleDarkMode: (state) =>{
            state.darkMode = !state.darkMode
        },

        setRole: (state, action) =>{
            state.role = action.payload
        }
    }
})
export const {toggleDarkMode, setRole} = uiSlice.actions
export default uiSlice.reducer