import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "./AuthContext";
import { Splash } from "../landing/HomeRoute";

/** Usage: <ProtectedRoute roles={["TEACHER","ADMIN"]}>...</ProtectedRoute>  (roles optional) */
export default function ProtectedRoute({ roles, children }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <Splash />;
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />;
  return children;
}
