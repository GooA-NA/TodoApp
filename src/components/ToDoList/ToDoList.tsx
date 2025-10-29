import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import {
  setTodoList,
  updateTask,
  taskChecked,
  Todo,
} from "../../features/ToDoSlice/ToDoSlice";
import styles from "./ToDoList.module.scss";
import { useAppDispatch } from "../../app/hooks";
import { ChangeEvent, useState } from "react";

export interface ToDoListProps {
  TodoList: Todo[];
}

const ToDoList = (props: ToDoListProps) => {
  const { TodoList } = props;
  const dispatch = useAppDispatch();

  const [editId, setEditId] = useState<string>("");
  const [task, setTask] = useState<string>("");

  const changeChecked = (id: string) => {
    dispatch(taskChecked(id));
  };

  const taskDeleted = (id: string) => {
    const updateTodoList = TodoList.filter((todo) => {
      return todo.id !== id;
    });
    dispatch(setTodoList(updateTodoList));
  };

  const editTaskId = (todo: Todo) => {
    setTask(todo.task);
    setEditId(todo.id);
  };

  const onChangeTask = (event: ChangeEvent<HTMLInputElement>) => {
    setTask(event.target.value);
  };

  const changeTask = (id: string) => {
    if (task) {
      dispatch(updateTask({ id: id, task: task }));
      setEditId("");
    }
    setEditId(task);
  };

  return (
    <div>
      {TodoList.map((todo) => {
        if (todo.id === editId) {
          return (
            <div key={todo.id} className={styles.editTask}>
              <input type="text" value={task} onChange={onChangeTask} />
              <button onClick={() => changeTask(todo.id)}>Изменить</button>
            </div>
          );
        }
        return (
          <div
            key={todo.id}
            className={`${styles.ToDoList} ${
              todo.checked ? styles.checked : ""
            }`}
          >
            <div className={styles.task}>{todo.task}</div>
            <input
              type="checkbox"
              name=""
              id=""
              checked={todo.checked}
              onChange={() => changeChecked(todo.id)}
            />
            <DeleteOutlined
              className={styles.icon}
              onClick={() => taskDeleted(todo.id)}
            />
            <EditOutlined
              className={styles.icon}
              onClick={() => editTaskId(todo)}
            />
          </div>
        );
      })}
    </div>
  );
};

export default ToDoList;
