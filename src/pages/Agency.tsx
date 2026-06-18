import { motion } from "framer-motion";
import { manifestoTitle, manifestoClassification, manifestoParagraphs, manifestoSignature } from "@/data/manifesto";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export default function Agency() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="min-h-screen bg-war-room section-padding py-20">
      <motion.div
        className="max-w-[720px] mx-auto"
        initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <div
          className="relative bg-paper p-8 md:p-12"
          style={{
            borderRadius: 2,
            boxShadow: "0 3px 0 #D4CFC4, 0 8px 24px rgba(0,0,0,0.4)",
          }}
        >
          {/* Classification header */}
          <div className="classification-header mb-8 text-center">
            {manifestoClassification}
          </div>

          {/* Title */}
          <h1 className="font-stamp font-bold text-[1.5rem] text-typewriter-ink uppercase tracking-[0.08em] text-center mb-10">
            {manifestoTitle}
          </h1>

          {/* Body with drop cap */}
          <div className="space-y-6">
            {manifestoParagraphs.map((paragraph, i) => (
              <p
                key={i}
                className="font-document text-[1.05rem] leading-[1.8] text-typewriter-ink"
              >
                {i === 0 ? (
                  <>
                    <motion.span
                      className="float-left text-[4rem] leading-[0.8] mr-2 mt-1 font-document"
                      initial={reducedMotion ? {} : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.2, duration: 0.4 }}
                    >
                      E
                    </motion.span>
                    {paragraph.slice(1)}
                  </>
                ) : (
                  paragraph
                )}
              </p>
            ))}
          </div>

          {/* Signature */}
          <div className="mt-12 pt-8 border-t border-typewriter-ink/15">
            <p className="font-document text-[1.1rem] text-typewriter-ink italic">
              — {manifestoSignature}.
            </p>
            <div className="mt-3 inline-block">
              <span
                className="inline-block bg-redaction-ink"
                style={{ width: "8em", height: "1.2em" }}
              />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
