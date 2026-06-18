import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import DossierCard from "@/components/DossierCard";
import RedactionBar from "@/components/RedactionBar";
import { getPendingDossiers, getDeclassifiedDossiers, type Dossier } from "@/data/dossiers";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const chipAssets = ["BTC", "ETH", "SOL"];

const mockResponses: Record<string, Dossier> = {
  BTC: {
    id: "2026-0612-D",
    codeName: "QUIET HARVEST — LIVE",
    issuedAt: new Date().toISOString(),
    asset: "BTC",
    issuePrice: 97214,
    currentPrice: 0,
    changePct: 0,
    confidence: 89,
    outcome: "PENDING",
    summary: `Whale wallet cluster accumulating via sub-threshold orders. Four dormant addresses reactivated in past 24 hours. Funding rates neutral. Exchange reserves declining. Pattern matches pre-rally accumulation from February 2026.`,
    redactedSummary: `Whale wallet cluster ████████████ via sub-threshold orders. Four dormant addresses ████████████ in past ██ hours. Funding rates ████████. Exchange reserves ████████████. Pattern matches pre-rally accumulation from ████████ ████.`,
    readersCount: 2417,
  },
  ETH: {
    id: "2026-0612-E",
    codeName: "THE TIDE GAUGE — LIVE",
    issuedAt: new Date().toISOString(),
    asset: "ETH",
    issuePrice: 3891,
    currentPrice: 0,
    changePct: 0,
    confidence: 86,
    outcome: "PENDING",
    summary: `Stablecoin inflows to spot exchanges at 45-day high. ETH exchange reserves at 18-month low. Options IV compressed. Large block trades favoring calls at $4,100 strike. Dealer positioning suggests upside dislocation.`,
    redactedSummary: `Stablecoin inflows to spot exchanges at ██-day high. ETH exchange reserves at ██-month low. Options IV ████████████. Large block trades favoring █████ at █████ strike. Dealer positioning suggests ██████ dislocation.`,
    readersCount: 2389,
  },
  SOL: {
    id: "2026-0612-F",
    codeName: "THE CASCADE MAP — LIVE",
    issuedAt: new Date().toISOString(),
    asset: "SOL",
    issuePrice: 213,
    currentPrice: 0,
    changePct: 0,
    confidence: 82,
    outcome: "PENDING",
    summary: `Leverage on SOL perps at 94th percentile. Long liquidation clusters at $208 and $201. Funding rate turning negative. Whale short positioning increasing. Assessment: potential engineered flush.`,
    redactedSummary: `Leverage on SOL perps at ███ percentile. Long liquidation clusters at ███ and ███. Funding rate ████████████. Whale short positioning ████████████. Assessment: potential engineered █████.`,
    readersCount: 2398,
  },
};

type TaskPhase = "idle" | "logging" | "assigned" | "compiling" | "complete";

export default function BriefingRoom() {
  const reducedMotion = useReducedMotion();
  const [selectedDossier, setSelectedDossier] = useState<Dossier | null>(null);
  const [taskPhase, setTaskPhase] = useState<TaskPhase>("idle");
  const [taskedDossier, setTaskedDossier] = useState<Dossier | null>(null);
  const [taskInput, setTaskInput] = useState("");

  const activeDossiers = getPendingDossiers();
  const declassified = getDeclassifiedDossiers();

  const handleChipClick = (asset: string) => {
    setTaskInput(asset);
    submitTask(asset);
  };

  const submitTask = (asset?: string) => {
    const target = (asset || taskInput).toUpperCase();
    if (!target || !mockResponses[target]) return;

    setTaskPhase("logging");
    setTaskedDossier(null);

    setTimeout(() => setTaskPhase("assigned"), 800);
    setTimeout(() => setTaskPhase("compiling"), 1600);
    setTimeout(() => {
      setTaskPhase("complete");
      setTaskedDossier(mockResponses[target]);
    }, 2400);
  };

  return (
    <div className="min-h-screen bg-war-room section-padding pb-20">
      <div className="max-w-[1280px] mx-auto">
        <motion.div
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <h1 className="font-stamp font-bold text-[clamp(2rem,4vw,3.5rem)] text-nav-hover tracking-[0.05em] uppercase">
            BRIEFING ROOM
          </h1>
          <p className="font-chrome text-[1rem] text-nav-text mt-2">
            Active dossiers and live intelligence.
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar — Active Dossier List */}
          <div className="w-full lg:w-80 flex-shrink-0">
            <div className="bg-nav-chrome border border-[rgba(233,228,216,0.06)] rounded overflow-hidden">
              <div className="px-4 py-3 border-b border-[rgba(233,228,216,0.06)]">
                <span className="font-mono text-[0.75rem] text-mono-muted uppercase tracking-wider">
                  Active Dossiers ({activeDossiers.length})
                </span>
              </div>
              <div className="max-h-[500px] overflow-y-auto">
                {activeDossiers.map((d) => (
                  <button
                    key={d.id}
                    className={`w-full text-left px-4 py-3 border-b border-[rgba(233,228,216,0.04)] hover:bg-[rgba(233,228,216,0.03)] transition-colors ${
                      selectedDossier?.id === d.id
                        ? "border-l-2 border-l-classification-red bg-[rgba(208,58,43,0.05)]"
                        : "border-l-2 border-l-transparent"
                    }`}
                    onClick={() => {
                      setSelectedDossier(d);
                      setTaskPhase("idle");
                      setTaskedDossier(null);
                    }}
                  >
                    <div className="font-document font-bold text-[0.85rem] text-nav-hover">
                      {d.codeName}
                    </div>
                    <div className="font-mono text-[0.7rem] text-mono-muted mt-1">
                      ASSET: <RedactionBar width="2.5em" />
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Recently Declassified */}
            <div className="mt-6 bg-nav-chrome border border-[rgba(233,228,216,0.06)] rounded overflow-hidden">
              <div className="px-4 py-3 border-b border-[rgba(233,228,216,0.06)]">
                <span className="font-mono text-[0.75rem] text-mono-muted uppercase tracking-wider">
                  Recently Declassified
                </span>
              </div>
              <div>
                {declassified.slice(0, 3).map((d) => (
                  <div
                    key={d.id}
                    className="px-4 py-3 border-b border-[rgba(233,228,216,0.04)]"
                  >
                    <div className="font-document font-bold text-[0.8rem] text-nav-hover">
                      {d.codeName}
                    </div>
                    <div
                      className={`font-mono text-[0.7rem] mt-1 ${
                        d.outcome === "VERIFIED"
                          ? "text-verified-green"
                          : "text-burned-red"
                      }`}
                    >
                      {d.outcome} {d.changePct > 0 ? `+${d.changePct}` : d.changePct}%
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Main Panel */}
          <div className="flex-1">
            {selectedDossier ? (
              <div>
                <DossierCard
                  dossier={selectedDossier}
                  redacted={true}
                  rotation={0}
                  showStamp={true}
                  stampVariant="top-secret"
                  stampDelay={0.1}
                  showCountdown={true}
                />

                {/* Task the Agency */}
                <div className="mt-10">
                  <h3 className="font-stamp font-bold text-[1.1rem] text-nav-hover uppercase tracking-wider mb-4">
                    TASK THE AGENCY
                  </h3>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {chipAssets.map((asset) => (
                      <button
                        key={asset}
                        onClick={() => handleChipClick(asset)}
                        className="font-mono text-[0.85rem] text-intercept-green bg-phosphor-dim border border-[rgba(57,255,110,0.2)] px-3 py-1.5 hover:bg-[rgba(57,255,110,0.1)] transition-colors"
                      >
                        {asset}
                      </button>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={taskInput}
                      onChange={(e) => setTaskInput(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && submitTask()}
                      placeholder="ENTER ASSET OR SELECT A CHIP ▶"
                      className="flex-1 bg-nav-chrome border border-[rgba(233,228,216,0.1)] font-mono text-[0.9rem] text-intercept-green px-4 py-3 caret-intercept-green placeholder:text-intercept-green/30 focus:outline-none focus:border-[rgba(57,255,110,0.3)]"
                    />
                    <button
                      onClick={() => submitTask()}
                      className="font-chrome font-semibold text-sm bg-classification-red text-white px-6 py-3 hover:bg-cta-hover transition-colors"
                    >
                      SUBMIT
                    </button>
                  </div>

                  {/* Task Response */}
                  <AnimatePresence mode="wait">
                    {taskPhase !== "idle" && taskPhase !== "complete" && (
                      <motion.div
                        key={taskPhase}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="mt-6 font-mono text-intercept-green text-[0.9rem]"
                      >
                        {taskPhase === "logging" && "REQUEST LOGGED..."}
                        {taskPhase === "assigned" && "AGENT ASSIGNED..."}
                        {taskPhase === "compiling" && "COMPILING DOSSIER..."}
                      </motion.div>
                    )}

                    {taskPhase === "complete" && taskedDossier && (
                      <motion.div
                        key="complete"
                        initial={reducedMotion ? { opacity: 0 } : { opacity: 0, x: 100 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="mt-8"
                      >
                        <DossierCard
                          dossier={taskedDossier}
                          redacted={true}
                          rotation={0}
                          showStamp={false}
                        />
                        <div className="mt-6 bg-nav-chrome border border-classification-red/20 p-4 flex items-center justify-between">
                          <span className="font-mono text-[0.85rem] text-nav-text">
                            FULL VERSION REQUIRES LEVEL 2 CLEARANCE
                          </span>
                          <a
                            href="/#clearance"
                            className="font-chrome font-semibold text-sm bg-classification-red text-white px-6 py-2 hover:bg-cta-hover transition-colors"
                          >
                            REQUEST CLEARANCE
                          </a>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center h-[400px] bg-nav-chrome border border-[rgba(233,228,216,0.06)] rounded">
                <p className="font-mono text-mono-muted text-sm">
                  SELECT A DOSSIER FROM THE SIDEBAR TO VIEW
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
