import { useState } from "react";
import { motion } from "framer-motion";

interface RedactionBarProps {
  width?: string;
  tooltipText?: string;
  animateDraw?: boolean;
  drawDelay?: number;
  className?: string;
}

export default function RedactionBar({
  width = "auto",
  tooltipText = "CLEARANCE LEVEL 2 REQUIRED",
  animateDraw = false,
  drawDelay = 0,
  className = "",
}: RedactionBarProps) {
  const [isHovered, setIsHovered] = useState(false);
  const barWidth = width === "auto" ? "3em" : width;

  const barContent = (
    <span
      className={`relative inline-block align-middle mx-1 ${className}`}
      style={{ width: barWidth, height: "1.2em" }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      role="img"
      aria-label="Classified content redacted"
    >
      <span
        className="absolute inset-0 bg-redaction-ink block"
        aria-hidden="true"
      />
      {isHovered && (
        <>
          <span
            className="absolute inset-0 bg-redaction-ink block"
            style={{
              left: `${Math.random() * 2}px`,
              top: `${Math.random() * 2 - 1}px`,
            }}
            aria-hidden="true"
          />
          <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-nav-chrome text-mono-muted text-xs px-2 py-1 rounded whitespace-nowrap font-mono z-10 border border-[rgba(233,228,216,0.1)]">
            {tooltipText}
          </span>
        </>
      )}
    </span>
  );

  if (animateDraw) {
    return (
      <motion.span
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.3, delay: drawDelay, ease: "easeOut" }}
        style={{ transformOrigin: "left", display: "inline-block" }}
      >
        {barContent}
      </motion.span>
    );
  }

  return barContent;
}
