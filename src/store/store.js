import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../redux/counter/counterSlice"
import usersReducer from "../redux/users/userSlice"
import todosReducer from "../redux/Todos/todosSlice"

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    users: usersReducer,
    todos: todosReducer,
  },
});
