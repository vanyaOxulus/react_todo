import ListComponent from "./pages/Todo/ListComponent.js";
import "./App.css";
import { Route, Routes, NavLink, useNavigate } from "react-router-dom";
import { lazy, Suspense, useEffect, useState } from "react";
import PrivateRoutes from "./pages/PrivateRoutes.js";
import styles from "./styled.module.css";
import { useDispatch } from "react-redux";
import { fetchUsers } from "./redux/users/userSlice.js";

const Home = lazy(() => import("./pages/Home.js"));
const About = lazy(() => import("./pages/About.js"));
const NotFound = lazy(() => import("./pages/NotFound.js"));
const SingleTodo = lazy(() => import("./pages/Todo/SingleTodo.js"));
const Login = lazy(() => import("./pages/Login.js"));
const Registration = lazy(() => import("./pages/Registration.js"))

function App() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [loginUser, setLoginUser] = useState({ username: null, password: null });
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    const auth = localStorage.getItem("isAuth");
    if (auth === "true") setIsAuth(true);
  }, []);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch])

  useEffect(() => {
    localStorage.setItem("isAuth", isAuth);
  }, [isAuth]);

  return (
    <div className="App">
      <header className="App-header">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? styles.activeLink : styles.link
          }
        >
          Home
        </NavLink>
        {isAuth ? (
          <>
            <NavLink
              to="/todo-list"
              className={({ isActive }) =>
                isActive ? styles.activeLink : styles.link
              }
            >
              Todo List
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive ? styles.activeLink : styles.link
              }
            >
              About
            </NavLink>
          </>
        ) : (
          <NavLink
            to="/login"
            className={({ isActive }) =>
              isActive ? styles.activeLink : styles.link
            }
          >
            Login
          </NavLink>
        )}

        {isAuth ? (
          <>
            <p>{loginUser.username}</p>
            <button
              onClick={() => {
                setIsAuth(false);
                navigate("/login");
              }}
            >
              Log Out
            </button>
          </>
        ) : null}
      </header>
      <main className="main">
        <Suspense fallback={<div>Loading...</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/todo-list"
              element={
                <PrivateRoutes isAuth={isAuth}>
                  <ListComponent />
                </PrivateRoutes>
              }
            />
            <Route
              path="todo-list/:id"
              element={
                <PrivateRoutes isAuth={isAuth}>
                  <SingleTodo />
                </PrivateRoutes>
              }
            />
            <Route
              path="/login"
              element={
                <Login setLoginUser={setLoginUser} setIsAuth={setIsAuth} />
              }
            />
            <Route path="/registration" element={<Registration />} />
            <Route
              path="/about"
              element={
                <PrivateRoutes isAuth={isAuth}>
                  <About />
                </PrivateRoutes>
              }
            />
            <Route path="/*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
    </div>
  );
}

export default App;
