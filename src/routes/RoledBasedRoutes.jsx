import { Navigate } from "react-router-dom";
import { getState, hasAnyRole } from "../Utility/authUtility";

function RoleBasedRoutes({ children, allowedRoles = [] }) {
  const { isAuthenticated, currentUser } = getState();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!hasAnyRole(allowedRoles)) {
    return (
      <div style={{ textAlign: "center", padding: "40px" }}>
        <h1>Access Denied 🚫</h1>
        <p>You don't have permission to access this page.</p>

        <p>
          Your Role: <strong>{currentUser?.role ?? "N/A"}</strong>
        </p>

        <p>
          Required Roles: <strong>{allowedRoles.join(", ")}</strong>
        </p>

        <button
          onClick={() => window.history.back()}
          className="btn btn-secondary"
        >
          Go Back
        </button>
      </div>
    );
  }

  return children;
}

export default RoleBasedRoutes;
