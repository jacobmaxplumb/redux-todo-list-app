import { configureStore } from "@reduxjs/toolkit";
import { TodoFormSlice } from "./todoFormSlice";
import { TodoListApi } from "./todoListApi";

export const store = configureStore({
    reducer: {
        [TodoFormSlice.name]: TodoFormSlice.reducer,
        [TodoListApi.reducerPath]: TodoListApi.reducer
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(TodoListApi.middleware),
})