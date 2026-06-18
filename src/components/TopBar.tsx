import CountdownTimer from "./CountdownTimer";
import { getDeclassificationTarget } from "@/hooks/useCountdown";
import { getPendingDossiers } from "@/data/dossiers";

export default function TopBar() {
  const pendingDossiers = getPendingDossiers();
  const activeCount = pendingDossiers.length;

  // Next declassification = the earliest pending dossier's target
  const nextTarget = pendingDossiers.length > 0
    ? Math.min(...pendingDossiers.map((d) => getDeclassificationTarget(d.issuedAt)))
    : Date.now() + 72 * 60 * 60 * 1000;

  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-10 bg-top-bar border-b border-[rgba(208,58,43,0.15)] overflow-hidden">
      <div className="animate-marquee flex whitespace-nowrap h-full items-center">
        {[0, 1].map((i) => (
          <span key={i} className="font-stamp text-[0.8rem] text-classification-red tracking-[0.08em] uppercase mx-8 flex items-center gap-2">
            <span>ACTIVE DOSSIERS: {activeCount}</span>
            <span className="text-classification-red/40">·</span>
            <span className="flex items-center gap-2">
              NEXT DECLASSIFICATION IN{" "}
              <CountdownTimer
                targetTimestamp={nextTarget}
                label=""
                variant="red"
                className="text-[0.8rem]"
              />
            </span>
            <span className="text-classification-red/40">·</span>
            <span>CLEARANCE LEVEL 2 — 37 OF 500 SEATS REMAINING</span>
          </span>
        ))}
      </div>
    </div>
  );
}
