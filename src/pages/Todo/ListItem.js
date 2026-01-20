import axios from "axios";
import styles from "../../styled.module.css";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { todosSelector } from "../../redux/Todos/todosSelector";
import { fetchTodos } from "../../redux/Todos/todosSlice";
import { useState } from "react";

const ListItem = (props) => {
  const dispatch = useDispatch();
  const alltodos = useSelector(todosSelector);
  const todo = alltodos.todos.find((todo) => todo.id === props.id)
  const [isDeleteLoading, setIsDeleteLoading] = useState(false);

  const checkboxId = `iscompleted-${todo.id}`;
  const onHandleCompleted = async () => {
    const updatedTodo = {
      id: todo.id,
      title: todo.title,
      description: todo.description,
      checked: !todo.checked,
      cretionDate: todo.cretionDate,
    };
    await axios.put(`todos/${todo.id}`, updatedTodo);
    dispatch(fetchTodos());
  };

  const DeleteItem = async (deletedID) => {
    setIsDeleteLoading(true);
    await axios.delete(`todos/${deletedID}`);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsDeleteLoading(false);
    dispatch(fetchTodos());
  };

  return (
    <>
      <li className={styles.item} key={`${todo.description}${todo.id}`}>
        <p
          className={`${styles.title} ${todo.checked ? styles.completed : ""}`}
        >
          {todo.title}
        </p>
        <p className={`${styles.text} ${todo.checked ? styles.completed : ""}`}>
          Task: {todo.description}
        </p>

        <div className={styles.ItemButtons}>
          <button
            disabled={isDeleteLoading}
            onClick={() => DeleteItem(todo.id)}
          >
            {isDeleteLoading ? "Loading..." : "Delete"}
          </button>
          <Link to={`${todo.id}`} className={styles.link}>
            Edit
          </Link>
        </div>
        <div>
          <label style={{ fontSize: 24 }} htmlFor={checkboxId}>
            done
          </label>
          <input
            type="checkbox"
            checked={todo.checked}
            onChange={onHandleCompleted}
            id={checkboxId}
          />
        </div>
      </li>
    </>
  );
};

export default ListItem;
