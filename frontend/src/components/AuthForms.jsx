import { useState } from "react";
import { errorMessage } from "../api/client";
import { useAuth } from "../auth/AuthContext";

/**
 * The real sign-in / create-account forms for the popup.
 * On success AuthContext sets the user; the page above then switches to the dashboard (see HomeRoute / LoginPage).
 */
export default function AuthForms({ mode }) {
  const { login, register } = useAuth();
  const [form, setForm] = useState({ fullName: "", email: "", password: "", role: "STUDENT" });
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const isLogin = mode === "login";

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      if (isLogin) await login(form.email, form.password);
      else await register(form);
    } catch (err) {
      setError(errorMessage(err, isLogin ? "Login failed" : "Registration failed"));
      setBusy(false);
    }
    // on success the component unmounts (user is set), so there is nothing to reset
  };

  return (
    <form onSubmit={submit} key={mode} noValidate={false}>
      {!isLogin && (
        <div className="eu-field">
          <label className="eu-label" htmlFor="eu-name">Full name</label>
          <input id="eu-name" required className="eu-input" value={form.fullName} onChange={set("fullName")} placeholder="Your name" autoComplete="name" />
        </div>
      )}
      <div className="eu-field">
        <label className="eu-label" htmlFor="eu-email">Email</label>
        <input id="eu-email" type="email" required className="eu-input" value={form.email} onChange={set("email")} placeholder="you@example.com" autoComplete="username" />
      </div>
      <div className="eu-field">
        <label className="eu-label" htmlFor="eu-pass">Password</label>
        <div style={{ position: "relative" }}>
          <input id="eu-pass" type={show ? "text" : "password"} required minLength={isLogin ? undefined : 8} maxLength={72} className="eu-input" style={{ paddingRight: 64 }}
            value={form.password} onChange={set("password")} placeholder="••••••••" autoComplete={isLogin ? "current-password" : "new-password"} />
          <button type="button" className="eu-peek" onClick={() => setShow((s) => !s)} aria-label={show ? "Hide password" : "Show password"}>{show ? "Hide" : "Show"}</button>
        </div>
        {!isLogin && <p className="eu-muted" style={{ fontSize: 12, marginTop: 6 }}>At least 8 characters.</p>}
      </div>
      {!isLogin && (
        <div className="eu-field">
          <label className="eu-label" htmlFor="eu-role">I am a</label>
          <select id="eu-role" className="eu-input" value={form.role} onChange={set("role")}>
            <option value="STUDENT">Student</option>
            <option value="TEACHER">Teacher</option>
          </select>
        </div>
      )}
      {error && <div className="eu-error" role="alert">{error}</div>}
      <button type="submit" disabled={busy} className="eu-btn eu-btn-primary" style={{ width: "100%", marginTop: 4 }}>
        {busy ? (isLogin ? "Signing in…" : "Creating account…") : isLogin ? "Sign in" : "Create account"}
      </button>
    </form>
  );
}
