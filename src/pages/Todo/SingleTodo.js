import axios from "axios";
import { Link, useParams } from "react-router-dom"
import { useFetch } from "../../hooks/useFetch";
import styles from "../../styled.module.css"
import { useEffect, useState } from "react";

const SingleTodo = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [ChengeInput, setChengeInput] = useState("");
  const { id } = useParams();
  const { data, isLoading, error } = useFetch(`todos`);
  const [todoState, setTodoState] = useState(null);

  useEffect(() => {
    const found = data?.find((t) => t.id === id);
    if (found) setTodoState(found);
  }, [data, id]);
  
  const onHandleEditingDescription = async (e) => {
    if (isEditing) {
      const updatedTodo = { ...todoState, description: ChengeInput };

      setTodoState(updatedTodo);
      setIsEditing(false);
      
      await axios.put(`todos/${todoState.id}`, updatedTodo);
    } else {
      setChengeInput(todoState.description);
      setIsEditing(true);
    }
  };

  const onCancelEdit = () => {
    setChengeInput("");
    setIsEditing(false);
  };

  const OnchangeHandler = (e) => {
    const value = e.target.value;
    setChengeInput(value);
  };

  if (isLoading) return <h2>Loading...</h2>;
  if (error) return <h2>Error</h2>;
  if (!todoState) return <h2>Todo not found</h2>;

  return (
    <>
      <div className={styles.SingleTodoAbout}>
        <h1>{todoState.title}</h1>
        <p>
          Description:{" "}
          {isEditing ? (
            <input
              onChange={OnchangeHandler}
              onKeyDown={(e) => {
                if (e.key === "Enter") onHandleEditingDescription();
                if (e.key === "Escape") onCancelEdit();
              }}
              value={ChengeInput}
              autoFocus
            />
          ) : (
            <p
              className={`${styles.text} ${
                todoState.completed ? styles.completed : ""
              }`}
            >
              {todoState.description}
            </p>
          )}
        </p>
        <p>Status: {todoState.checked ? "Already Done" : "Not Done Already"}</p>
        <p>Time planed: {todoState.cretionDate}</p>
        <div className={styles.ItemButtons}>
          <button>Edit Title</button>
          <button onClick={onHandleEditingDescription}>Edit Description</button>
          <Link to="../todo-list" className={styles.link}>
            Save
          </Link>
          {isEditing ? <button onClick={onCancelEdit}>Cancel</button> : null}
        </div>
      </div>
    </>
  );
}

export default SingleTodo