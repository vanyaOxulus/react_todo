import { createSelector } from "@reduxjs/toolkit";

const getTodos = (state) => state.todos;

export const todosSelector = createSelector(getTodos, (state) => state);
