import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import DossierCard from "@/components/DossierCard";
import {
  getDeclassifiedDossiers,
  getVerifiedDossiers,
  getBurnedDossiers,
  type Dossier,
} from "@/data/dossiers";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type FilterType = "ALL" | "VERIFIED" | "BURNED";
type SortType = "FOMO" | "RECENT" | "MISSES";

export default function DeclassifiedArchive() {
  const reducedMotion = useReducedMotion();
  const [filter, setFilter] = useState<FilterType>("ALL");
  const [sort, setSort] = useState<SortType>("FOMO");
  const [visibleCount, setVisibleCount] = useState(9);

  const allDossiers = getDeclassifiedDossiers();

  const filtered = useMemo(() => {
    let result: Dossier[] = [];
    switch (filter) {
      case "VERIFIED":
        result = getVerifiedDossiers();
        break;
      case "BURNED":
        result = getBurnedDossiers();
        break;
      default:
        result = [...allDossiers];
    }

    switch (sort) {
      case "FOMO":
        // Sort by highest positive change first, then by most negative (misses)
        result.sort((a, b) => {
          if (a.outcome === "VERIFIED" && b.outcome === "VERIFIED") {
            return b.changePct - a.changePct;
          }
          if (a.outcome === "BURNED" && b.outcome === "BURNED") {
            return a.changePct - b.changePct;
          }
          return a.outcome === "VERIFIED" ? -1 : 1;
        });
        break;
      case "RECENT":
        result.sort(
          (a, b) =>
            new Date(b.issuedAt).getTime() - new Date(a.issuedAt).getTime()
        );
        break;
      case "MISSES":
        result.sort((a, b) => a.changePct - b.changePct);
        break;
    }

    return result;
  }, [filter, sort, allDossiers]);

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const tabs: { label: string; value: FilterType }[] = [
    { label: "All", value: "ALL" },
    { label: "Verified", value: "VERIFIED" },
    { label: "Burned", value: "BURNED" },
  ];

  const accuracy = "84.7";
  const totalDossiers = "1,204";

  const emptyMessage =
    filter === "BURNED"
      ? "NO BURNED DOSSIERS IN THIS PERIOD. IT HAPPENS. RARELY."
      : filter === "VERIFIED"
      ? "NO VERIFIED DOSSIERS IN THIS PERIOD. THE AGENCY IS HUMAN. SOMETIMES."
      : "NO DOSSIERS FOUND.";

  const rotations = [-0.5, 0.5, -0.5, 0.5, -0.5, 0.5, -0.5, 0.5, -0.5];

  return (
    <div className="min-h-screen bg-war-room section-padding pb-20">
      <div className="max-w-[1280px] mx-auto">
        {/* Stats Bar */}
        <motion.div
          className="bg-nav-chrome p-4 md:p-6 rounded flex flex-wrap gap-6 md:gap-0 md:justify-between items-center"
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="font-mono text-[0.85rem] font-medium text-intercept-green">
            ACCURACY {accuracy}% (90D)
          </span>
          <span className="font-mono text-[0.85rem] font-medium text-nav-hover">
            {totalDossiers} DOSSIERS
          </span>
          <span className="font-mono text-[0.85rem] font-medium text-classification-red">
            EVERY MISS ON RECORD.
          </span>
        </motion.div>

        {/* Filters and Sort */}
        <div className="flex flex-wrap items-center justify-between gap-4 mt-8">
          <div className="flex gap-6">
            {tabs.map((tab) => (
              <button
                key={tab.value}
                onClick={() => {
                  setFilter(tab.value);
                  setVisibleCount(9);
                }}
                className={`font-chrome text-[0.85rem] font-medium pb-1 border-b-2 transition-colors ${
                  filter === tab.value
                    ? "text-nav-hover border-classification-red"
                    : "text-mono-muted border-transparent hover:text-nav-text"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="font-mono text-[0.7rem] text-mono-muted uppercase">
              Sort by:
            </span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortType)}
              className="bg-nav-chrome border border-[rgba(233,228,216,0.1)] font-mono text-[0.8rem] text-nav-text px-3 py-1.5 focus:outline-none focus:border-[rgba(233,228,216,0.2)]"
            >
              <option value="FOMO">Most Painful to Miss</option>
              <option value="RECENT">Recent</option>
              <option value="MISSES">Biggest Misses</option>
            </select>
          </div>
        </div>

        {/* Dossier Grid */}
        {visible.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
            {visible.map((dossier, i) => (
              <motion.div
                key={dossier.id}
                initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              >
                <DossierCard
                  dossier={dossier}
                  redacted={false}
                  rotation={rotations[i] || 0}
                  showStamp={true}
                  showSparkline={true}
                  stampDelay={0.2}
                  coffeeStain={i % 3 === 1}
                />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="flex items-center justify-center h-[300px]">
            <p className="font-document text-nav-text text-center">
              {emptyMessage}
            </p>
          </div>
        )}

        {/* Load More */}
        {hasMore && (
          <div className="flex justify-center mt-12">
            <button
              onClick={() => setVisibleCount((c) => c + 6)}
              className="font-chrome text-[0.85rem] text-nav-text border border-[rgba(233,228,216,0.1)] px-8 py-3 hover:border-nav-text transition-colors"
            >
              LOAD MORE DOSSIERS
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
