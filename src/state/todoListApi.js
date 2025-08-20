import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const TodoListApi = createApi({
    reducerPath: 'todoList',
    baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:9000/todos'}),
    endpoints: (builder) => ({
        getTodos: builder.query({
            query: () => '',
            providesTags: ['Todo'],
        }),
        addTodo: builder.mutation({
            query: (newTodo) => ({
                url: '',
                method: 'POST',
                body: newTodo,
            }),
            invalidatesTags: ['Todo'],
        }),
        markTodoAsCompleted: builder.mutation({
            query: (id) => ({
                url: `/${id}`,
                method: 'PATCH',
                body: { completed: true },
            }),
            invalidatesTags: ['Todo'],
        })
    })
})

export const { useGetTodosQuery, useAddTodoMutation, useMarkTodoAsCompletedMutation } = TodoListApi;