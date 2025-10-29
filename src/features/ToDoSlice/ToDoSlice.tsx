import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface Todo {
  id: string;
  task: string;
  checked?: boolean;
}

export interface TodoState {
  todoList: Todo[];
}

const initialState: TodoState = {
  todoList: [],
};

const todoSlice = createSlice({
  name: "todoList",
  initialState,
  reducers: {
    setTodoList: (state, action: PayloadAction<Todo[]>) => {
      state.todoList = action.payload;
    },
    pushTask: (state, action: PayloadAction<Todo>) => {
      state.todoList.push({
        task: action.payload.task,
        id: action.payload.id,
        checked: action.payload.checked
      })
    },
    updateTask: (state, action:PayloadAction<Todo>) => {
      const index = state.todoList.findIndex((todo) => todo.id === action.payload.id)
      state.todoList[index].task = action.payload.task
    },
    taskChecked: (state, action: PayloadAction<string>) => {
      const index = state.todoList.findIndex((todo) => todo.id === action.payload)
      state.todoList[index].checked = !state.todoList[index].checked
    },

  },
});

export const { setTodoList, pushTask, taskChecked, updateTask } = todoSlice.actions;

export default todoSlice.reducer;
