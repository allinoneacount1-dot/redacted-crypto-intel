import { useCountdown } from "@/hooks/useCountdown";
import { motion } from "framer-motion";

interface CountdownTimerProps {
  targetTimestamp: number;
  label?: string;
  className?: string;
  variant?: "red" | "green" | "muted";
}

export default function CountdownTimer({
  targetTimestamp,
  label = "DECLASSIFIES IN",
  className = "",
  variant = "red",
}: CountdownTimerProps) {
  const { formatted, isExpired } = useCountdown(targetTimestamp);

  const colorClass = {
    red: "text-classification-red",
    green: "text-intercept-green",
    muted: "text-mono-muted",
  }[variant];

  if (isExpired) {
    return (
      <motion.span
        className={`font-mono text-sm ${colorClass} ${className}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0.5, 1] }}
        transition={{ duration: 0.6 }}
      >
        DECLASSIFIED
      </motion.span>
    );
  }

  return (
    <span className={`font-mono text-sm ${colorClass} ${className}`}>
      {label} {formatted}
    </span>
  );
}
