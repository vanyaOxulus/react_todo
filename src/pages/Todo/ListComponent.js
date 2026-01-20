import { useEffect, useState } from "react";
import ListItem from "./ListItem";
import styles from "../../styled.module.css";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { fetchTodos } from "../../redux/Todos/todosSlice";
import { todosSelector } from "../../redux/Todos/todosSelector";

axios.defaults.baseURL = "http://localhost:3030/";

const ListComponent = () => {
  const dispatch = useDispatch();
  const alltodos = useSelector(todosSelector);
  const [input, setInput] = useState("");
  const [isTodoLoading, setIsTodoLoading] = useState(false);

  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);

  const onClickHandler = async (input) => {
    setIsTodoLoading(true);
    const now = new Date();
    const payload = {
      title: `todo ${Date.now()}`,
      description: input,
      checked: false,
      cretionDate: `${
        now.getMonth() + 1
      }.${now.getDate()} ${now.getHours()}:${now.getMinutes()}`,
    };
    await axios.post("todos", payload);
    setInput("");
    await new Promise((resolve) => setTimeout(resolve, 1000));
    dispatch(fetchTodos());
    setIsTodoLoading(false);
  };

  const handleKeyDown = (e) => {
    if (!isTodoLoading) {
      if (e.key === "Enter") {
        onClickHandler(input);
      }
    }
  };

  const OnchangeHandler = (e) => {
    const value = e.target.value;
    setInput(value);
  };

  const clearAll = async () => {
    await Promise.all(
      alltodos.todos.map((t) => axios.delete(`/todos/${t.id}`)),
    );
    dispatch(fetchTodos());
  };

  if (alltodos.error) {
    return <div>something went wrong {alltodos.error}</div>;
  }

  return (
    <>
      <label className={styles.newtodo} htmlFor="newtodo">
        New Todo
      </label>
      <br />
      <input
        className={styles.todoInput}
        onKeyDown={handleKeyDown}
        onChange={OnchangeHandler}
        value={input}
        id="newtodo"
      />
      {/* <p>{alltasks.length}</p> */}
      {alltodos.todos ? (
        <ul className={styles.tasklist}>
          {alltodos.todos.map((element) => (
            <ListItem
              key={element.id}
              id={element.id}
            />
          ))}
        </ul>
      ) : (
        <div>Немає наявних завдань</div>
      )}
      <div className={styles.TodosButtons}>
        <button disabled={isTodoLoading} onClick={() => onClickHandler(input)}>
          {isTodoLoading ? "Loading..." : "Add Todo"}
        </button>
        <button onClick={clearAll}>Clear ToDo List</button>
      </div>
    </>
  );
};

export default ListComponent;
