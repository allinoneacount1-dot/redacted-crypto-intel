import { motion } from "framer-motion";
import { lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import DossierCard from "@/components/DossierCard";
import { getHeroDossier } from "@/data/dossiers";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const MoodCloudShader = lazy(() => import("@/components/MoodCloudShader"));

export default function Hero() {
  const reducedMotion = useReducedMotion();
  const heroDossier = getHeroDossier();

  return (
    <section className="relative min-h-[calc(100vh-6.5rem)] overflow-hidden">
      {/* Shader Background — lazy loaded with fallback */}
      <div className="absolute inset-0 z-0 bg-war-room">
        <Suspense fallback={null}>
          <MoodCloudShader
            className="absolute inset-0 z-0"
            style={{ width: "100%", height: "100%" }}
          />
        </Suspense>
      </div>

      {/* Content */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[55%_45%] min-h-[calc(100vh-6.5rem)] items-center section-padding max-w-[1280px] mx-auto">
        {/* Left Column — Text */}
        <motion.div
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="font-chrome font-bold text-[clamp(2.5rem,5vw,4.5rem)] text-nav-hover leading-[1.05] tracking-[-0.03em]">
            RIGHT NOW, 2,400 PEOPLE ARE READING SOMETHING YOU CAN'T.
          </h1>
          <p className="font-mono text-[clamp(0.85rem,1.2vw,1rem)] text-nav-text mt-6 leading-[1.6] tracking-[0.02em]">
            AI-generated market dossiers. Issued in real time. Declassified in
            72 hours. Verified in public.
          </p>
          <div className="flex flex-wrap gap-4 mt-10">
            <a
              href="/#clearance"
              className="font-chrome font-semibold text-[0.9rem] tracking-[0.03em] bg-classification-red text-white px-8 py-3.5 hover:bg-cta-hover transition-colors duration-250"
            >
              REQUEST CLEARANCE
            </a>
            <Link
              to="/declassified"
              className="font-chrome font-semibold text-[0.9rem] tracking-[0.03em] text-nav-text border border-[rgba(233,228,216,0.15)] px-8 py-3.5 hover:border-nav-text transition-colors duration-250"
            >
              SEE WHAT DECLASSIFIED YESTERDAY ↓
            </Link>
          </div>
        </motion.div>

        {/* Right Column — Floating Dossier */}
        <motion.div
          className="flex justify-center lg:justify-end mt-12 lg:mt-0"
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
        >
          <div className={reducedMotion ? "" : "animate-float"}>
            <DossierCard
              dossier={heroDossier}
              redacted={true}
              rotation={-2}
              showStamp={true}
              stampVariant="top-secret"
              stampDelay={1.2}
              showCountdown={true}
              className="max-w-[380px]"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
