import { Link } from "react-router-dom";

const features = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="3" y="4" width="22" height="20" rx="3" stroke="currentColor" strokeWidth="2"/>
        <path d="M8 10h12M8 14h12M8 18h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    title: "Edit Everything",
    desc: "Company details, dates, line items, notes — all inline.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="14" r="10" stroke="currentColor" strokeWidth="2"/>
        <path d="M10 14.5l2.5 2.5L18 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Instant PDF",
    desc: "Download a print-ready PDF in one click. No watermarks.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 4v20M8 8l6-4 6 4M8 20l6 4 6-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Multi-Currency",
    desc: "USD, EUR, GBP, INR, CAD, AUD — with auto tax calc.",
  },
];

export default function LandingPage() {
  return (
    <div className="landing">
      {/* Nav */}
      <nav className="nav">
        <div className="nav-logo">
          <svg width="28" height="28" viewBox="0 0 32 32">
            <rect width="32" height="32" rx="6" fill="#7241FA"/>
            <path d="M9 8h14v2H9zm0 5h14v1H9zm0 3h14v1H9zm0 3h8v1H9zm10 3h4v2h-4z" fill="#fff" opacity="0.9"/>
          </svg>
          <span>Invoice Builder</span>
        </div>
        <Link to="/builder" className="nav-cta">
          Open App →
        </Link>
      </nav>

      {/* Hero */}
      <section className="hero">
        <div className="hero-badge">Free &amp; Open Source</div>
        <h1 className="hero-title">
          Create invoices<br />
          <span className="hero-accent">in seconds.</span>
        </h1>
        <p className="hero-sub">
          No signup. No watermarks. Just a clean, professional invoice —
          <br className="hide-mobile" />
          ready to download as PDF.
        </p>
        <Link to="/builder" className="hero-cta" id="hero-cta-button">
          Start Building — It's Free
        </Link>
      </section>

      {/* Preview */}
      <section className="preview-section">
        <div className="preview-window">
          <div className="preview-dots">
            <span /><span /><span />
          </div>
          <img
            src="/preview.png"
            alt="Invoice Builder Preview — Professional invoice template with editable fields"
            className="preview-img"
          />
        </div>
      </section>

      {/* Features */}
      <section className="features" id="features">
        {features.map((f, i) => (
          <div className="feature-card" key={i}>
            <div className="feature-icon">{f.icon}</div>
            <h3 className="feature-title">{f.title}</h3>
            <p className="feature-desc">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* CTA Band */}
      <section className="cta-band">
        <h2 className="cta-title">Ready to invoice?</h2>
        <Link to="/builder" className="cta-btn" id="bottom-cta-button">
          Open Invoice Builder →
        </Link>
      </section>

      {/* Footer */}
      <footer className="footer">
        <span className="footer-copy">© {new Date().getFullYear()} Invoice Builder</span>
        <a
          href="https://github.com/rethinkwithroy/invoice-builder"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-gh"
        >
          GitHub
        </a>
      </footer>
    </div>
  );
}
