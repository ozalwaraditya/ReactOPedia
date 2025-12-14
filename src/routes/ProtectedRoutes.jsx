import { Navigate } from "react-router-dom";
import { getState } from "../Utility/authUtility";

function ProtectedRoutes({ children }) {
  const { isAuthenticated, currentUser } = getState();
  // children here is nothing but a component
  if (isAuthenticated) {
    return <Navigate to="/login" />;
  }
  return children;
}

export default ProtectedRoutes;
