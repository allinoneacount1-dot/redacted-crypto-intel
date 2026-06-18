import { motion } from "framer-motion";
import StampBadge from "@/components/StampBadge";
import DossierCard from "@/components/DossierCard";
import { getDeclassifiedForHome } from "@/data/dossiers";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export default function DeclassifiedSection() {
  const dossiers = getDeclassifiedForHome();
  const reducedMotion = useReducedMotion();
  const rotations = [-1, 0.5, -0.5];

  return (
    <section className="bg-war-room py-[clamp(6rem,12vh,10rem)] section-padding">
      <div className="max-w-[1280px] mx-auto">
        {/* Header */}
        <div className="mb-4">
          <StampBadge variant="declassified" delay={0.1}>
            DECLASSIFIED
          </StampBadge>
        </div>
        <motion.h2
          className="font-chrome font-semibold text-[clamp(1.5rem,3vw,2.5rem)] text-nav-hover mt-4"
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Every dossier goes public after 72 hours.
          <br />
          Here is what you missed.
        </motion.h2>

        {/* Dossier Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-16">
          {dossiers.map((dossier, i) => (
            <motion.div
              key={dossier.id}
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
            >
              <DossierCard
                dossier={dossier}
                redacted={false}
                rotation={rotations[i]}
                showStamp={true}
                showSparkline={true}
                stampDelay={0.3 + i * 0.15}
                coffeeStain={i === 1}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
