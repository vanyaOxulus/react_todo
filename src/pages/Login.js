import { Link, useNavigate } from "react-router-dom";
import styles from "../styled.module.css";
import axios from "axios";
import { useState } from "react";
import { useSelector } from "react-redux";

const Login = ({ setLoginUser, setIsAuth }) => {

  const allUsers = useSelector((state) => state.users.users);

  const [LoginedUser, setLoginedUser] = useState({
    login: "",
    password: "",
  });

  const navigate = useNavigate();

  const onLoginHandle = async (e) => {
    e.preventDefault();

    try {

      const foundUser = allUsers.find((u) => u.login === LoginedUser.login);

      if (!foundUser) {
        alert("User not found");
        return;
      }

      if (foundUser.password !== LoginedUser.password) {
        alert("Wrong password");
        return;
      }

      setIsAuth(true);
      setLoginUser({ username: foundUser.login, password: foundUser.password });
      navigate("/");
    } catch (error) {
      console.error(error);
      alert("Login error");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setLoginedUser((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <>
      <h1>Login please</h1>
      <form onSubmit={onLoginHandle} className={styles.loginform}>
        <label htmlFor="login">
          Your Login
          <input
            onChange={handleChange}
            value={LoginedUser.login}
            name="login"
            id="login"
            placeholder="login"
          />
        </label>
        <label htmlFor="password">
          Your Password
          <input
            onChange={handleChange}
            value={LoginedUser.password}
            name="password"
            type="password"
            id="password"
            placeholder="password"
          />
        </label>
        <button type="submit">Login</button>
      </form>
      <Link to="/registration" className={styles.link}>
        Haven't account? Registr please!
      </Link>
    </>
  );
};

export default Login;
