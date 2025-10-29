import { ChangeEvent, useState } from 'react';
import styles from './ToDoPanel.module.scss'
import { useAppDispatch } from '../../app/hooks';
import { pushTask } from '../../features/ToDoSlice/ToDoSlice';
import { nanoid } from 'nanoid'

const ToDoPanel = () => {
    const [task, setTask] = useState<string>('')

    const dispatch = useAppDispatch()

    const onChangeTask = (event: ChangeEvent<HTMLInputElement>) => {
        setTask(event.target.value)
    }

    const addTask = () => {
        if(task){
            dispatch(pushTask({id: nanoid(), task: task, checked: false}))
        }
        setTask('')
    }

    return (
        <div className={styles.ToDoPanel}>
            <input type="text" placeholder='Создайте новую задачу' value={task} onChange={onChangeTask}/>
            <button onClick={addTask} >Добавить</button>
        </div>
    );
};

export default ToDoPanel;