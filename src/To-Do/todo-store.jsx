import { configureStore } from "@reduxjs/toolkit"
import TodoSlice from "./todo-slice"

export const TodoStore=configureStore({
    reducer:TodoSlice,
    
})