import { configureStore, ThunkAction, Action } from "@reduxjs/toolkit";
import ToDoSlice from "../features/ToDoSlice/ToDoSlice";

export const store = configureStore({
  reducer: {
    todoList: ToDoSlice,
  },
});

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
export type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>;
