import { motion } from "framer-motion";
import DossierCard from "@/components/DossierCard";
import CountdownTimer from "@/components/CountdownTimer";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export default function FinalCTA() {
  const reducedMotion = useReducedMotion();
  const nextDossierTime = Date.now() + 2 * 60 * 60 * 1000 + 14 * 60 * 1000 + 8 * 1000;

  const quoteDossier = {
    id: "QUOTE",
    codeName: "THE DIVIDE",
    issuedAt: "2026-06-17T00:00:00Z",
    asset: "TS//CRYPTO//NOFORN — FIELD TRANSMISSION",
    issuePrice: 0,
    currentPrice: 0,
    changePct: 0,
    confidence: 0,
    outcome: "PENDING" as const,
    summary:
      "There are two kinds of people in this market.\nThose who read the dossier,\nand those who read the news.",
    redactedSummary:
      "There are two kinds of people in this market.\nThose who read the ████████,\nand those who read the ████.",
    readersCount: 0,
  };

  return (
    <section className="bg-war-room min-h-[calc(100vh-6.5rem)] flex flex-col items-center justify-center section-padding py-20">
      <motion.div
        initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 30, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-[600px]"
      >
        <DossierCard
          dossier={quoteDossier}
          variant="dossier"
          redacted={false}
          rotation={0}
        />
      </motion.div>

      <motion.div
        className="mt-10 flex flex-col items-center gap-6"
        initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <a
          href="/#clearance"
          className="font-chrome font-semibold text-[0.9rem] tracking-[0.03em] bg-classification-red text-white px-10 py-4 hover:bg-cta-hover transition-colors duration-250"
        >
          REQUEST CLEARANCE
        </a>

        <CountdownTimer
          targetTimestamp={nextDossierTime}
          label="NEXT DOSSIER ISSUES IN"
          variant="red"
          className="text-[0.9rem]"
        />
      </motion.div>
    </section>
  );
}
