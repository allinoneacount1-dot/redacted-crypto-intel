import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type StampVariant = "top-secret" | "declassified" | "verified" | "burned" | "eyes-only" | "pending";

const stampConfig: Record<
  StampVariant,
  { color: string; rotation: number }
> = {
  "top-secret": { color: "#D03A2B", rotation: -12 },
  declassified: { color: "#D03A2B", rotation: -8 },
  verified: { color: "#2D8A4E", rotation: 10 },
  burned: { color: "#8B1A1A", rotation: -6 },
  "eyes-only": { color: "#D03A2B", rotation: 6 },
  pending: { color: "#B8860B", rotation: 4 },
};

interface StampBadgeProps {
  variant: StampVariant;
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export default function StampBadge({
  variant,
  children,
  className = "",
  delay = 0.2,
}: StampBadgeProps) {
  const config = stampConfig[variant];
  const reducedMotion = useReducedMotion();

  return (
    <div className="inline-block pointer-events-none">
      <motion.div
        className={`font-stamp font-bold uppercase tracking-[0.12em] text-2xl md:text-3xl border-[3px] px-4 py-2 ${className}`}
        style={{
          color: config.color,
          borderColor: config.color,
          textShadow: `2px 2px 0px ${config.color}40`,
          boxShadow: `3px 3px 0px ${config.color}30`,
          transform: `rotate(${config.rotation}deg)`,
        }}
        initial={
          reducedMotion
            ? { scale: 1, opacity: 1, rotate: config.rotation }
            : { scale: 2.5, opacity: 0, rotate: config.rotation + 20 }
        }
        whileInView={{ scale: 1, opacity: 1, rotate: config.rotation }}
        viewport={{ once: true }}
        transition={{
          type: "spring",
          stiffness: 250,
          damping: 12,
          delay,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
