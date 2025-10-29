import { FC, useEffect } from "react";
import "./App.css";
import { useAppDispatch, useAppSelector } from "./app/hooks";
import ToDoList from "./components/ToDoList/ToDoList";
import ToDoPanel from "./components/ToDoPanel/ToDoPanel";
import { setTodoList } from "./features/ToDoSlice/ToDoSlice";

const App: FC = () => {
  const todoList = useAppSelector((state) => state.todoList.todoList);

  const dispatch = useAppDispatch();

  useEffect(() => {
    if (todoList.length > 0) {
      localStorage.setItem("todoList", JSON.stringify(todoList));
    }
  }, [todoList]);

  useEffect(() => {
    const LocalTodo = JSON.parse(localStorage.getItem("todoList") || "[]");
    dispatch(setTodoList(LocalTodo));
  }, [dispatch]);

  return (
    <div className="App">
      <div className="container">
        <ToDoPanel />
        <ToDoList TodoList={todoList} />
      </div>
    </div>
  );
}

export default App;
