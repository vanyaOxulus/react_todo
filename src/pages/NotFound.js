import { Link } from "react-router-dom";
import styles from "../styled.module.css"
const NotFound = () => {
  return (
    <>
      <h1>This page not found</h1>
      <Link className={styles.link} to="/">return to Home page</Link>
    </>
  );
};

export default NotFound;
