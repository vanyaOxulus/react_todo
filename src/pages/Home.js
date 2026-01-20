import { Link } from "react-router-dom";
import styles from "../styled.module.css";

const Home = () => {
  return (
    <>
      <h1>Home</h1>
      <br />
      <p>
        Hello, It's your personal Todo List. Make Your Day More Easy - MYDME
      </p>
      <br />
      <Link className={styles.link} to="/todo-list">
        Let's start
      </Link>
    </>
  );
};

export default Home;
