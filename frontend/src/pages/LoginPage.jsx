import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import LandingPage from "../landing/LandingPage";

/** /login now opens the sign-in popup over the landing page. */
export default function LoginPage() {
  const { user } = useAuth();
  const location = useLocation();
  if (user) return <Navigate to={location.state?.from?.pathname || "/"} replace />;
  return <LandingPage initialMode="login" />;
}
