import { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import Logo from "../components/Logo";
import AuthModal from "../components/AuthModal";
import AuthForms from "../components/AuthForms";
import "./landing.css";

/* Edit these two to show your name / college in the footer (leave "" to hide). */
const OWNER = "";
const COLLEGE = "";

const I = {
  doc: <path d="M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6" />,
  shield: <path d="M12 3 4 6v6c0 5 3.4 8.2 8 9 4.6-.8 8-4 8-9V6zM9 12l2 2 4-4" />,
  bolt: <path d="M13 2 4 14h7l-1 8 9-12h-7z" />,
  chart: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />,
  link: <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />,
  target: <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 12h.01" />,
};
const Icon = ({ name }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{I[name]}</svg>
);

const PILLARS = [
  { n: "01", t: "Create", d: "Upload notes or type a topic. EduAI reads the material and writes exam questions from it: MCQ, true/false, fill in the blank, short and long answers, match the following and case based." },
  { n: "02", t: "Conduct", d: "Students take a timed exam in a secure browser. The camera watches for missing faces and extra people, and tab switches are caught. All of it is flagged as it happens." },
  { n: "03", t: "Understand", d: "Objective answers are marked instantly. Teachers mark written answers, then see score spreads, weak topics and what each student should revise next." },
];

const FEATURES = [
  { i: "doc", t: "Questions grounded in your material", d: "Retrieval-augmented generation (RAG) writes every question from real passages, and each one carries a source citation. Nothing is invented from thin air." },
  { i: "link", t: "Upload a file or search a topic", d: "Start from PDF, DOCX, PPT or TXT, or type a topic and EduAI pulls and cleans fresh web sources into the same pipeline." },
  { i: "shield", t: "AI proctoring in the browser", d: "Face presence, multiple faces, looking away, tab switches, full-screen exits and copy-paste are watched on the student's device." },
  { i: "bolt", t: "Live teacher dashboard", d: "Flags stream over Kafka and WebSockets, so a teacher sees risk scores and events the moment they happen." },
  { i: "chart", t: "Analytics that teach", d: "Score distribution, hardest questions and a topic-by-topic breakdown show the class what to re-teach." },
  { i: "target", t: "Personal revision advice", d: "Each student gets their weak topics and the sources to revisit, built from their own answers, not guesswork." },
];

const STEPS = [
  { t: "Upload or search", d: "Add study material or enter a topic." },
  { t: "AI writes questions", d: "Easy, medium and hard, each with a citation." },
  { t: "Review and publish", d: "Edit, approve and build the paper." },
  { t: "Students take it", d: "Timed, autosaved and proctored." },
  { t: "Results and insight", d: "Instant marks, analytics and advice." },
];

const STACK = ["React", "Spring Boot", "FastAPI", "PostgreSQL + pgvector", "Apache Kafka", "WebSockets", "MediaPipe", "LangChain", "Docker"];

function Reveal({ children, delay = 0, className = "", as = "div" }) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag className={className} initial={reduce ? false : { opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.55, delay, ease: [0.2, 0.7, 0.2, 1] }}>{children}</Tag>
  );
}

function MockDashboard() {
  const rows = [
    { n: "Aarav Sharma", s: "Face missing · 6s", p: 62, r: "med", l: "MEDIUM · 8" },
    { n: "Diya Patel", s: "All clear", p: 88, r: "low", l: "LOW · 0" },
    { n: "Rohan Verma", s: "Tab switch ×3", p: 41, r: "high", l: "HIGH · 17" },
  ];
  const bars = [30, 52, 78, 100, 70, 46, 24];
  return (
    <div className="eu-mock">
      <div className="eu-mock-bar"><i /><i /><i /><b>Live</b></div>
      {rows.map((r) => (
        <div className="eu-mock-row" key={r.n}>
          <div><div className="nm">{r.n}</div><div className="sub">{r.s}</div></div>
          <div className="eu-mock-prog"><i style={{ width: `${r.p}%` }} /></div>
          <span className={`eu-risk ${r.r}`}>{r.l}</span>
        </div>
      ))}
      <div className="eu-mock-chart">{bars.map((h, i) => <i key={i} style={{ height: `${h}%`, animationDelay: `${0.2 + i * 0.08}s` }} />)}</div>
      <motion.div className="eu-float a" animate={{ y: [0, -7, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}>⚠ Multiple faces detected</motion.div>
      <motion.div className="eu-float b" animate={{ y: [0, 7, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>✓ 10 questions generated · cited</motion.div>
    </div>
  );
}

/** initialMode: "login" | "register" opens the popup straight away (used by the /login and /register routes). */
export default function LandingPage({ initialMode = null }) {
  const navigate = useNavigate();
  const [modal, setModal] = useState({ open: Boolean(initialMode), mode: initialMode || "login" });
  const open = (mode) => setModal({ open: true, mode });
  const close = useCallback(() => {
    setModal((m) => ({ ...m, open: false }));
    if (initialMode) navigate("/", { replace: true });   // leaving /login or /register goes back to the plain landing page
  }, [initialMode, navigate]);
  const go = (id) => (e) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); };

  return (
    <div className="eu-root">
      <div className="eu-aurora"><div className="eu-grid" /></div>

      <header className="eu-nav">
        <div className="eu-wrap eu-nav-in">
          <a href="#top" aria-label="EduAI home"><Logo /></a>
          <nav className="eu-nav-links" aria-label="Sections">
            <a href="#what" onClick={go("what")}>What it does</a>
            <a href="#features" onClick={go("features")}>Features</a>
            <a href="#how" onClick={go("how")}>How it works</a>
            <a href="#stack" onClick={go("stack")}>Built with</a>
          </nav>
          <div className="eu-nav-cta">
            <button className="eu-btn eu-btn-ghost eu-btn-sm" onClick={() => open("login")}>Sign in</button>
            <button className="eu-btn eu-btn-primary eu-btn-sm" onClick={() => open("register")}>Get started</button>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="eu-wrap eu-hero">
          <div>
            <motion.span className="eu-chip" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>✦ AI-powered exams, end to end</motion.span>
            <motion.h1 initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08, duration: 0.6 }}>
              Exams that write themselves, <span className="eu-gradient-text">and keep themselves fair.</span>
            </motion.h1>
            <motion.p className="lead" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18, duration: 0.6 }}>
              Turn any study material into cited exam questions, run them in a proctored browser, and learn from every result. One platform for teachers and students.
            </motion.p>
            <motion.div className="eu-hero-cta" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.28, duration: 0.6 }}>
              <button className="eu-btn eu-btn-primary eu-btn-lg" onClick={() => open("register")}>Create free account →</button>
              <button className="eu-btn eu-btn-ghost eu-btn-lg" onClick={() => open("login")}>Sign in</button>
            </motion.div>
            <motion.div className="eu-hero-points" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
              <span>Every question cited</span><span>Live proctoring</span><span>Instant analytics</span>
            </motion.div>
          </div>
          <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.7 }}>
            <MockDashboard />
          </motion.div>
        </section>

        <section id="what" className="eu-sec">
          <div className="eu-wrap">
            <Reveal className="eu-sec-head"><span className="eu-chip">What we do</span><h2>From a pile of notes to a finished exam, and what comes after it</h2>
              <p>EduAI covers the whole loop so a teacher spends time teaching, not typing questions and policing screens.</p></Reveal>
            <div className="eu-pillars">
              {PILLARS.map((p, i) => (
                <Reveal key={p.n} delay={i * 0.1} className="eu-card eu-card-hover eu-pillar"><div className="num">{p.n}</div><h3>{p.t}</h3><p>{p.d}</p></Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="features" className="eu-sec">
          <div className="eu-wrap">
            <Reveal className="eu-sec-head center"><span className="eu-chip">Features</span><h2>Built for real exam day</h2>
              <p>Every part is wired to the others, so a flag raised in the browser reaches the teacher's screen in about a second.</p></Reveal>
            <div className="eu-feats">
              {FEATURES.map((f, i) => (
                <Reveal key={f.t} delay={(i % 3) * 0.08} className="eu-card eu-card-hover eu-feat"><div className="eu-ico"><Icon name={f.i} /></div><h3>{f.t}</h3><p>{f.d}</p></Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="how" className="eu-sec">
          <div className="eu-wrap">
            <Reveal className="eu-sec-head center"><span className="eu-chip">How it works</span><h2>Five steps, one platform</h2></Reveal>
            <div className="eu-steps">
              {STEPS.map((s, i) => (
                <Reveal key={s.t} delay={i * 0.07} className="eu-card eu-step"><div className="n">{i + 1}</div><h3>{s.t}</h3><p>{s.d}</p></Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="stack" className="eu-sec">
          <div className="eu-wrap">
            <Reveal className="eu-sec-head center"><span className="eu-chip">Built with</span><h2>A real multi-service system</h2>
              <p>Not a mock-up: a Spring Boot backend, a Python AI service, an event pipeline and a live front end, all running together.</p></Reveal>
            <Reveal className="eu-stack">{STACK.map((s) => <span key={s}>{s}</span>)}</Reveal>
          </div>
        </section>

        <section className="eu-sec" style={{ paddingTop: 20 }}>
          <div className="eu-wrap">
            <Reveal className="eu-cta">
              <h2>Ready to run your next exam <span className="eu-gradient-text">the smarter way?</span></h2>
              <p>Create an account as a teacher or a student and try it in minutes.</p>
              <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
                <button className="eu-btn eu-btn-primary eu-btn-lg" onClick={() => open("register")}>Get started →</button>
                <button className="eu-btn eu-btn-ghost eu-btn-lg" onClick={() => open("login")}>I already have an account</button>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="eu-foot">
        <div className="eu-wrap eu-foot-in">
          <Logo size={26} />
          <span>MCA major project{OWNER ? ` · ${OWNER}` : ""}{COLLEGE ? ` · ${COLLEGE}` : ""}</span>
        </div>
      </footer>

      <AuthModal open={modal.open} mode={modal.mode} onClose={close} onModeChange={(m) => setModal({ open: true, mode: m })}>
        <AuthForms mode={modal.mode} />
      </AuthModal>
    </div>
  );
}
