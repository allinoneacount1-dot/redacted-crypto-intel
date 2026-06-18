import { motion } from "framer-motion";
import PaperclipSVG from "@/components/PaperclipSVG";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const memos = [
  {
    number: "01",
    title: "COLLECTION",
    body: "31M on-chain events, order books, and social intercepts processed daily by machine field agents.",
  },
  {
    number: "02",
    title: "ANALYSIS",
    body: "Ensemble models grade every signal. Below 75% confidence, the dossier is burned, never issued.",
  },
  {
    number: "03",
    title: "DISTRIBUTION",
    body: "Cleared agents receive dossiers instantly. The public waits 72 hours. The market waits for no one.",
  },
];

const rotations = [-1, 0.5, -0.5];

export default function HowItWorks() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="bg-war-room py-[clamp(6rem,12vh,10rem)] section-padding">
      <div className="max-w-[1280px] mx-auto">
        <motion.h2
          className="font-stamp font-bold text-[clamp(2rem,4vw,3.5rem)] text-nav-hover tracking-[0.05em] uppercase mb-12"
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          HOW THE AGENCY WORKS
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {memos.map((memo, i) => (
            <motion.div
              key={memo.number}
              className="relative"
              initial={
                reducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: i === 0 ? -100 : i === 2 ? 100 : 0, rotate: rotations[i] * 15 }
              }
              whileInView={{ opacity: 1, x: 0, rotate: rotations[i] }}
              viewport={{ once: true }}
              transition={{
                type: "spring",
                stiffness: 100,
                damping: 15,
                delay: i * 0.2,
              }}
            >
              <div
                className="relative bg-paper p-6 max-w-[360px] mx-auto"
                style={{
                  borderRadius: 2,
                  boxShadow: "0 2px 0 #D4CFC4, 0 4px 8px rgba(0,0,0,0.3)",
                }}
              >
                <PaperclipSVG className="absolute -top-2 right-4 w-7 h-7 rotate-[15deg]" />

                <div className="classification-header mb-4">
                  INTERNAL MEMO — [REDACTED] OPERATIONS
                </div>

                <h3 className="font-document font-bold text-[1.1rem] text-typewriter-ink mb-3">
                  MEMO {memo.number} — {memo.title}
                </h3>

                <p className="typewriter-text">{memo.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
