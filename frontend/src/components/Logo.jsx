export default function Logo({ size = 34, text = true }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
      <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
        <defs>
          <linearGradient id="eu-logo-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#009B4D" /><stop offset="0.6" stopColor="#7fc93a" /><stop offset="1" stopColor="#FFCC00" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="36" height="36" rx="11" fill="url(#eu-logo-g)" />
        <path d="M11 14.5 20 10l9 4.5-9 4.5-9-4.5Z" fill="#04130c" />
        <path d="M15 19.2v4.6c0 1.6 2.3 3 5 3s5-1.4 5-3v-4.6l-5 2.5-5-2.5Z" fill="#04130c" />
        <circle cx="30" cy="22" r="1.7" fill="#04130c" />
      </svg>
      {text && <span style={{ font: "800 20px var(--eu-font)", letterSpacing: "-0.02em" }}>Edu<span className="eu-gradient-text">AI</span></span>}
    </span>
  );
}
