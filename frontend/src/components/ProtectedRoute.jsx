import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, token }) {

  if (!sessionStorage.getItem(token)) {
    return <Navigate to="/" />;
  }

  return children;
}

export default ProtectedRoute;