import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Logo from "./Logo";

/**
 * The popup shell: backdrop, animation, focus handling, Esc / click-outside to close, and the Sign in / Create account tabs.
 * The forms themselves are passed as children so they can use your AuthContext.
 *   <AuthModal open mode="login" onClose={...} onModeChange={...}> {form} </AuthModal>
 */
export default function AuthModal({ open, mode, onClose, onModeChange, children }) {
  const reduce = useReducedMotion();
  const panel = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => panel.current?.querySelector("input")?.focus(), 80);
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = prev; clearTimeout(t); };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="eu-modal-back" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }} onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
          <motion.div ref={panel} role="dialog" aria-modal="true" aria-label={mode === "login" ? "Sign in" : "Create account"} className="eu-modal"
            initial={reduce ? false : { opacity: 0, y: 28, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.97 }} transition={{ type: "spring", stiffness: 380, damping: 32 }}>
            <button className="eu-modal-x" onClick={onClose} aria-label="Close">×</button>
            <div className="eu-modal-head">
              <Logo />
              <p className="eu-muted" style={{ fontSize: 14, marginTop: 10 }}>
                {mode === "login" ? "Welcome back. Sign in to continue." : "Create your account to get started."}
              </p>
            </div>
            <div className="eu-tabs" role="tablist">
              <button role="tab" aria-selected={mode === "login"} className={mode === "login" ? "on" : ""} onClick={() => onModeChange("login")}>Sign in</button>
              <button role="tab" aria-selected={mode === "register"} className={mode === "register" ? "on" : ""} onClick={() => onModeChange("register")}>Create account</button>
            </div>
            <div>{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
