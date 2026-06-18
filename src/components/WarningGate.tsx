import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function WarningGate() {
  const [show, setShow] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const hasSeen = sessionStorage.getItem("redacted_warning_seen");
      if (!hasSeen) {
        setShow(true);
        setVisible(true);
      }
    } catch (e) {
      // sessionStorage may be unavailable in some environments
      setShow(true);
      setVisible(true);
    }
  }, []);

  const handleProceed = () => {
    try {
      sessionStorage.setItem("redacted_warning_seen", "true");
    } catch (e) {
      // ignore
    }
    setVisible(false);
  };

  if (!show) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center px-6"
          style={{ backgroundColor: "#0C0C0C" }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="max-w-2xl w-full">
            <p style={{ color: "#39FF6E", fontFamily: "'IBM Plex Mono', monospace", fontSize: "1.125rem", lineHeight: 1.8 }}>
              UNAUTHORIZED ACCESS DETECTED. LOGGING IP. ...PROCEED ANYWAY?
            </p>
            <button
              onClick={handleProceed}
              className="mt-12 px-8 py-3 border font-chrome text-sm text-white hover:bg-white/5 transition-all"
              style={{ borderColor: "rgba(255,255,255,0.3)" }}
            >
              PROCEED
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
