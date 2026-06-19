import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ children }) {
  const auth = useAuth();

  // 🔴 SAFETY CHECK (prevents blank screen crash)
  if (!auth) {
    console.error("AuthContext is not available. Check AuthProvider wrapping.");
    return <Navigate to="/admin/login" />;
  }

  const { user } = auth;

  if (!user) {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
}

export default ProtectedRoute;