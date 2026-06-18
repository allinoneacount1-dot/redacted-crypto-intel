import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Briefing Room", path: "/briefing" },
  { label: "Declassified", path: "/declassified" },
  { label: "Clearance", path: "/#clearance" },
  { label: "The Agency", path: "/agency" },
];

export default function Navbar() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (path: string) => {
    if (path.startsWith("/#")) return false;
    return location.pathname === path;
  };

  return (
    <nav className="fixed top-10 left-0 right-0 z-40 h-16 bg-nav-chrome/95 backdrop-blur-sm border-b border-[rgba(233,228,216,0.06)]">
      <div className="max-w-[1280px] mx-auto h-full flex items-center justify-between section-padding">
        {/* Logo */}
        <Link to="/" className="relative group">
          <span className="font-stamp font-bold text-[1.3rem] uppercase tracking-[0.1em] text-nav-hover">
            REDACTED
          </span>
          <span
            className="absolute bottom-[4px] left-0 h-3 bg-redaction-ink transition-transform duration-200 group-hover:translate-x-2"
            style={{ width: "60%" }}
          />
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`font-chrome text-[0.85rem] font-medium transition-colors duration-200 ${
                isActive(link.path)
                  ? "text-nav-hover"
                  : "text-nav-text hover:text-nav-hover"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:block">
          <a
            href="/#clearance"
            className="font-chrome text-[0.8rem] font-semibold text-classification-red border border-classification-red px-5 py-2 hover:bg-classification-red hover:text-white transition-all duration-250"
          >
            REQUEST CLEARANCE
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden text-nav-hover p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <div className="w-5 flex flex-col gap-1.5">
            <span
              className={`block h-[1px] bg-current transition-transform duration-200 ${
                mobileOpen ? "rotate-45 translate-y-[4px]" : ""
              }`}
            />
            <span
              className={`block h-[1px] bg-current transition-opacity duration-200 ${
                mobileOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-[1px] bg-current transition-transform duration-200 ${
                mobileOpen ? "-rotate-45 -translate-y-[4px]" : ""
              }`}
            />
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="md:hidden absolute top-16 left-0 right-0 bg-nav-chrome border-b border-[rgba(233,228,216,0.06)] section-padding py-6"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="font-chrome text-nav-text hover:text-nav-hover transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <a
                href="/#clearance"
                className="font-chrome text-classification-red border border-classification-red px-5 py-2 text-center hover:bg-classification-red hover:text-white transition-all duration-250 mt-2"
                onClick={() => setMobileOpen(false)}
              >
                REQUEST CLEARANCE
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
