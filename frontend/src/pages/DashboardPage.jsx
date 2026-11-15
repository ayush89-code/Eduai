import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import api, { errorMessage } from "../api/client";
import { useAuth } from "../auth/AuthContext";
import Logo from "../components/Logo";

const ICONS = {
  sources: <path d="M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6" />,
  exams: <path d="M9 4h6a1 1 0 0 1 1 1v1H8V5a1 1 0 0 1 1-1zM6 6h12v15H6zM9 11h6M9 15h4" />,
  student: <path d="M3 8l9-4 9 4-9 4-9-4zM7 10.5V15c0 1.5 2.2 3 5 3s5-1.5 5-3v-4.5" />,
  chart: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />,
};
const Icon = ({ name }) => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[name]}</svg>
);

const ACTIONS = {
  TEACHER: [
    { to: "/sources", icon: "sources", title: "Study sources", desc: "Upload material or enter a topic to build your question bank" },
    { to: "/exams", icon: "exams", title: "Exams", desc: "Build papers and mock exams from approved questions, publish, monitor live and see analytics" },
  ],
  STUDENT: [
    { to: "/student/exams", icon: "student", title: "My exams", desc: "See the exams open for you, take them and view your results" },
    { to: "/student/progress", icon: "chart", title: "My progress", desc: "Your score history, weak topics and what to revise next" },
  ],
};
ACTIONS.ADMIN = ACTIONS.TEACHER;

const COMING = { ADMIN: ["User management", "Platform overview"], TEACHER: [], STUDENT: [] };

function AdminUsers() {
  const [users, setUsers] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/api/admin/users").then((r) => setUsers(r.data)).catch((e) => setError(errorMessage(e)));
  }, []);

  if (error) return <p className="eu-error">{error}</p>;
  if (!users) return <p className="eu-muted" style={{ fontSize: 14 }}>Loading users…</p>;
  return (
    <div className="eu-card eu-tablewrap">
      <table className="eu-table">
        <thead><tr><th>Name</th><th>Email</th><th>Role</th></tr></thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.fullName}</td>
              <td className="eu-muted">{u.email}</td>
              <td><span className={`eu-role ${u.role.toLowerCase()}`}>{u.role}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const first = user.fullName.split(" ")[0];
  const actions = ACTIONS[user.role] || [];
  const coming = COMING[user.role] || [];
  const blurb = user.role === "STUDENT" ? "Ready for your next exam?" : "Turn your material into exams in a few clicks.";

  return (
    <div className="eu-root eu-themable">
      <div className="eu-aurora"><div className="eu-grid" /></div>

      <header className="eu-dash-head">
        <div className="eu-wrap eu-dash-head-in">
          <Link to="/" aria-label="EduAI home"><Logo /></Link>
          <div className="eu-dash-user">
            <span className="eu-dash-name">{user.fullName}</span>
            <span className={`eu-role ${user.role.toLowerCase()}`}>{user.role}</span>
            <button onClick={logout} className="eu-btn eu-btn-ghost eu-btn-sm">Log out</button>
          </div>
        </div>
      </header>

      <main className="eu-wrap eu-dash-main">
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 className="eu-dash-h1">Welcome back, <span className="eu-gradient-text">{first}</span></h1>
          <p className="eu-muted" style={{ marginTop: 8 }}>{blurb} <span style={{ opacity: 0.7 }}>· {user.email}</span></p>
        </motion.div>

        <div className="eu-actions">
          {actions.map((a, i) => (
            <motion.div key={a.to} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 + i * 0.08, duration: 0.5 }}>
              <Link to={a.to} className="eu-card eu-card-hover eu-action">
                <div className="eu-ico"><Icon name={a.icon} /></div>
                <div style={{ flex: 1 }}>
                  <div className="eu-action-t">{a.title}</div>
                  <div className="eu-muted eu-action-d">{a.desc}</div>
                </div>
                <span className="eu-action-go" aria-hidden="true">→</span>
              </Link>
            </motion.div>
          ))}
        </div>

        {user.role === "ADMIN" && (
          <section style={{ marginTop: 40 }}>
            <h2 className="eu-dash-h2">All users</h2>
            <AdminUsers />
          </section>
        )}

        {coming.length > 0 && (
          <section style={{ marginTop: 40 }}>
            <h2 className="eu-dash-h2">Coming next</h2>
            <div className="eu-coming">{coming.map((c) => <div key={c} className="eu-soon">{c}</div>)}</div>
          </section>
        )}
      </main>
    </div>
  );
}
