import { motion } from "framer-motion";
import InterceptFeed from "@/components/InterceptFeed";
import { getInterceptLines } from "@/data/intercepts";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export default function LiveIntercepts() {
  const lines = getInterceptLines();
  const reducedMotion = useReducedMotion();

  return (
    <section className="bg-war-room py-[clamp(6rem,12vh,10rem)] section-padding">
      <motion.div
        className="max-w-[900px] mx-auto"
        initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        {/* CRT Panel */}
        <div className="crt-panel rounded p-8">
          {/* Feed Header */}
          <div className="flex items-center gap-3 mb-6 relative z-[2]">
            <div className="w-2 h-2 rounded-full bg-intercept-green animate-blink" />
            <span className="font-mono text-[0.7rem] text-intercept-green tracking-[0.1em] uppercase">
              LIVE INTERCEPTS
            </span>
          </div>

          {/* Feed */}
          <InterceptFeed lines={lines} />
        </div>

        {/* Below Panel */}
        <p className="font-mono text-[0.8rem] text-mono-muted mt-6 text-center">
          FULL FEED REQUIRES CLEARANCE LEVEL 2.
        </p>
      </motion.div>
    </section>
  );
}
