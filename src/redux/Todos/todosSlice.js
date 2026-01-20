import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getAllTodos } from "../../api/api";

export const fetchTodos = createAsyncThunk(
  "Todos",
  getAllTodos,
);

const initialState = {
  todos: [],
  loading: false,
  error: null,
};
const todosSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchTodos.pending, (state, action) => {
      state.loading = true;
    });
    builder.addCase(fetchTodos.fulfilled, (state, action) => {
      state.loading = false;
      state.todos = action.payload;
    });
    builder.addCase(fetchTodos.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message;
    });
  },
});

export default todosSlice.reducer;
