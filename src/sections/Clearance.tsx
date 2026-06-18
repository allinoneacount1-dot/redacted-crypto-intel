import { motion } from "framer-motion";
import DossierCard from "@/components/DossierCard";
import { clearanceLevels } from "@/data/dossiers";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// Create dummy dossiers for clearance cards
const clearanceDossier = {
  id: "CLEARANCE",
  codeName: "APPLICATION",
  issuedAt: "2026-06-17T00:00:00Z",
  asset: "TS//CRYPTO//NOFORN — CLEARANCE APPLICATION FORM",
  issuePrice: 0,
  currentPrice: 0,
  changePct: 0,
  confidence: 0,
  outcome: "PENDING" as const,
  summary: "",
  redactedSummary: "",
  readersCount: 0,
};

export default function Clearance() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="clearance"
      className="bg-war-room py-[clamp(6rem,12vh,10rem)] section-padding"
    >
      <div className="max-w-[1280px] mx-auto">
        <motion.div
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-stamp font-bold text-[clamp(2rem,4vw,3.5rem)] text-nav-hover tracking-[0.05em] uppercase">
            CLEARANCE
          </h2>
          <p className="font-chrome text-[1.25rem] text-nav-text mt-3">
            Three levels. One decision.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {clearanceLevels.map((level, i) => (
            <motion.div
              key={level.level}
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <DossierCard
                dossier={clearanceDossier}
                variant="pricing"
                rotation={rotations[i]}
                price={level.price}
                priceNote={level.priceNote}
                featureList={level.features}
                seatCount={level.seatCount}
                seatTotal={level.seatTotal}
                showStamp={!!level.stamp}
                stampVariant={level.stamp === "TOP SECRET" ? "top-secret" : level.stamp === "EYES ONLY" ? "eyes-only" : undefined}
                stampDelay={0.3}
              >
                <div className="flex items-baseline gap-2 mb-6">
                  <span className="font-stamp font-bold text-[1.5rem] text-typewriter-ink uppercase tracking-[0.05em]">
                    LEVEL {level.level} — {level.name}
                  </span>
                </div>
              </DossierCard>
            </motion.div>
          ))}
        </div>

        <motion.p
          className="font-mono text-[0.8rem] text-mono-muted mt-8 text-center"
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          Seats are capped to protect signal integrity. When Level 2 fills, the
          waitlist opens. The waitlist is long.
        </motion.p>
      </div>
    </section>
  );
}

const rotations = [-0.5, 0.5, -0.5];
