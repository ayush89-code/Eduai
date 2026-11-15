import { useAuth } from "../auth/AuthContext";
import DashboardPage from "../pages/DashboardPage";
import Logo from "../components/Logo";
import LandingPage from "./LandingPage";

export function Splash() {
  return <div className="eu-splash"><div><Logo size={44} /><span>Loading…</span></div></div>;
}

/** "/" : visitors see the landing page, signed-in users see their dashboard. */
export default function HomeRoute() {
  const { user, loading } = useAuth();
  if (loading) return <Splash />;
  return user ? <DashboardPage /> : <LandingPage />;
}
