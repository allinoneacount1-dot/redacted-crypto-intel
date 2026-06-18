import { Link } from "react-router-dom";

const footerLinks = [
  { label: "Briefing Room", path: "/briefing" },
  { label: "Declassified", path: "/declassified" },
  { label: "Clearance", path: "/#clearance" },
  { label: "The Agency", path: "/agency" },
];

export default function Footer() {
  return (
    <footer className="bg-war-room border-t border-[rgba(233,228,216,0.06)] section-padding py-12">
      <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row justify-between gap-8">
        {/* Left */}
        <div>
          <Link to="/" className="relative inline-block mb-4">
            <span className="font-stamp font-bold text-[1rem] uppercase tracking-[0.1em] text-nav-hover">
              REDACTED
            </span>
            <span
              className="absolute bottom-[3px] left-0 h-[10px] bg-redaction-ink"
              style={{ width: "60%" }}
            />
          </Link>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {footerLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="font-mono text-[0.7rem] text-mono-muted hover:text-nav-text transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Right */}
        <div className="max-w-md">
          <p className="font-mono text-[0.7rem] text-mono-muted leading-[1.8]">
            [REDACTED] provides AI-generated analysis, not financial advice.
            Dossiers may be wrong; outcomes are published either way. Trading
            crypto can destroy capital. This page will deny everything.
          </p>
        </div>
      </div>
    </footer>
  );
}
