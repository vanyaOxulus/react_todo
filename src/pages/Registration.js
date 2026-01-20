import { useState } from "react";
import styles from "../styled.module.css";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers } from "../redux/users/userSlice";
import { useNavigate } from "react-router-dom";

axios.defaults.baseURL = "http://localhost:3030/";


const Registration = () => {
  const [issuccesfull, setIsSuccesfull] = useState();
  const navigate = useNavigate();

  const dispatch = useDispatch();
  const users = useSelector((state) => state.users.users);

  const [user, setUser] = useState({
    login: "",
    email: "",
    password: "",
  });

  const onRegisterHandle = async (e) => {
    e.preventDefault();

    try {
      const isLoginExist = users.some((u) => u.login === user.login);

      const isEmailExist = users.some((u) => u.email === user.email);

      if (isLoginExist) {
        alert("Login already exists");
        return;
      }

      if (isEmailExist) {
        alert("Email already exists");
        return;
      }

      await axios.post("auth", user);
      alert("Registration successful!");
      setIsSuccesfull(true);
      dispatch(fetchUsers());
    } catch (error) {
      console.error(error);
      alert("Server error");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setUser((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const GotoLogin = () => {
    setIsSuccesfull(false);
    navigate("/login");
  }

  return (
    <>
      <h1>Regisrt please</h1>
      <form onSubmit={onRegisterHandle} className={styles.loginform}>
        <label htmlFor="login">
          Your Login
          <input
            name="login"
            value={user.login}
            onChange={handleChange}
            id="login"
            placeholder="login"
          />
        </label>
        <label htmlFor="email">
          Your Email
          <input
            name="email"
            value={user.email}
            onChange={handleChange}
            type="email"
            id="email"
            placeholder="email"
          />
        </label>
        <label htmlFor="password">
          Your Password
          <input
            name="password"
            type="password"
            value={user.password}
            onChange={handleChange}
            id="password"
            placeholder="password"
          />
        </label>
        <button type="submit">Create account</button>
        {issuccesfull ? (
          <button onClick={() => GotoLogin()}>
            Wow! Now, You can login!
          </button>
        ) : null}
      </form>
    </>
  );
};

export default Registration;
