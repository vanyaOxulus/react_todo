import { Navigate } from "react-router-dom"

const PrivateRoutes = ({ children, isAuth }) => {
  if (!isAuth) {
    return <Navigate to="/login" replace={true} />;
  }
  return children;
}

export default PrivateRoutes;