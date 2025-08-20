import { createSlice } from "@reduxjs/toolkit";

export const TodoFormSlice = createSlice({
    name: 'todoForm',
    initialState: {
        text: ''
    },
    reducers: {
        setText: (state, action) => {
            state.text = action.payload;
        },
        clearText: (state) => {
            state.text = '';
        }
    }
})

export const { setText, clearText } = TodoFormSlice.actions;