// PLACEHOLDER forms for the design preview. They get replaced with the real ones (using your AuthContext) once I see AuthContext.jsx / LoginPage.jsx.
export default function AuthForms({ mode }) {
  return (
    <form onSubmit={(e) => e.preventDefault()}>
      {mode === "register" && (
        <div className="eu-field"><label className="eu-label">Full name</label><input className="eu-input" placeholder="Your name" /></div>
      )}
      <div className="eu-field"><label className="eu-label">Email</label><input className="eu-input" type="email" placeholder="you@example.com" /></div>
      <div className="eu-field"><label className="eu-label">Password</label><input className="eu-input" type="password" placeholder="••••••••" /></div>
      <button className="eu-btn eu-btn-primary" style={{ width: "100%", marginTop: 6 }}>{mode === "login" ? "Sign in" : "Create account"}</button>
    </form>
  );
}
