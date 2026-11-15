import { Navigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import LandingPage from "../landing/LandingPage";

/** /register opens the create-account popup over the landing page. */
export default function RegisterPage() {
  const { user } = useAuth();
  if (user) return <Navigate to="/" replace />;
  return <LandingPage initialMode="register" />;
}
