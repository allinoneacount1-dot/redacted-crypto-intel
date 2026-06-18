import { motion } from "framer-motion";
import type { Dossier } from "@/data/dossiers";
import type { Outcome } from "@/data/dossiers";
import RedactionBar from "./RedactionBar";
import StampBadge from "./StampBadge";
import PaperclipSVG from "./PaperclipSVG";
import PriceSparkline from "./PriceSparkline";
import CountdownTimer from "./CountdownTimer";
import { getDeclassificationTarget } from "@/hooks/useCountdown";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type StampVariant = "top-secret" | "declassified" | "verified" | "burned" | "eyes-only" | "pending";

interface DossierCardProps {
  dossier: Dossier;
  variant?: "dossier" | "memo" | "manifesto" | "clearance" | "pricing";
  redacted?: boolean;
  rotation?: number;
  showStamp?: boolean;
  stampVariant?: StampVariant;
  stampDelay?: number;
  showCountdown?: boolean;
  showSparkline?: boolean;
  coffeeStain?: boolean;
  className?: string;
  children?: React.ReactNode;
  featureList?: string[];
  price?: string;
  priceNote?: string;
  seatCount?: number;
  seatTotal?: number;
}

function getStampForOutcome(outcome: Outcome): StampVariant {
  switch (outcome) {
    case "VERIFIED":
      return "verified";
    case "BURNED":
      return "burned";
    case "PENDING":
      return "pending";
  }
}

function getSparklineColor(outcome: Outcome): string {
  switch (outcome) {
    case "VERIFIED":
      return "#2D8A4E";
    case "BURNED":
      return "#8B1A1A";
    case "PENDING":
      return "#B8860B";
  }
}

export default function DossierCard({
  dossier,
  variant = "dossier",
  redacted = false,
  rotation = 0,
  showStamp = false,
  stampVariant,
  stampDelay = 0.2,
  showCountdown = false,
  showSparkline = false,
  coffeeStain = false,
  className = "",
  children,
  featureList,
  price,
  priceNote,
  seatCount,
  seatTotal,
}: DossierCardProps) {
  const reducedMotion = useReducedMotion();
  const actualStamp = stampVariant || getStampForOutcome(dossier.outcome);
  const displayRotation = variant === "memo" ? rotation : variant === "dossier" ? rotation - 0.5 : rotation;

  const isDossier = variant === "dossier" || variant === "pricing";
  const isMemo = variant === "memo";
  const isManifesto = variant === "manifesto";

  const renderText = (text: string) => {
    if (!redacted) {
      return <span className="typewriter-text whitespace-pre-line">{text}</span>;
    }
    const parts = text.split(/(█+)/g);
    return (
      <span className="typewriter-text">
        {parts.map((part, i) => {
          if (part.startsWith("█")) {
            const width = `${part.length * 0.6}em`;
            return <RedactionBar key={i} width={width} animateDraw drawDelay={i * 0.1} />;
          }
          return <span key={i}>{part}</span>;
        })}
      </span>
    );
  };

  const classificationHeader = dossier.issuedAt
    ? `TS//CRYPTO//NOFORN — DOSSIER ${dossier.id} — ${new Date(dossier.issuedAt).toISOString().slice(11, 19)} UTC`
    : `TS//CRYPTO//NOFORN — DOSSIER ${dossier.id}`;

  return (
    <motion.div
      className={`relative ${className}`}
      initial={
        reducedMotion
          ? { opacity: 0 }
          : { opacity: 0, y: 40, rotate: displayRotation - 5 }
      }
      whileInView={{ opacity: 1, y: 0, rotate: displayRotation }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      style={{ transformOrigin: "center center" }}
    >
      <div
        className={`relative bg-paper ${isManifesto ? "p-12" : isMemo ? "p-6" : "p-8"}`}
        style={{
          borderRadius: 2,
          boxShadow: isManifesto
            ? "0 3px 0 #D4CFC4, 0 8px 24px rgba(0,0,0,0.4)"
            : "0 2px 0 #D4CFC4, 0 4px 8px rgba(0,0,0,0.3)",
          maxWidth: isManifesto ? 720 : isMemo ? 360 : 420,
        }}
      >
        {/* Punch holes */}
        {isDossier && (
          <div className="absolute left-3 top-8 flex flex-col gap-5">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-2 h-2 rounded-full border border-typewriter-ink/30 bg-transparent"
              />
            ))}
          </div>
        )}

        {/* Paperclip */}
        {isDossier && (
          <PaperclipSVG className="absolute -top-2 -right-2 w-8 h-8 rotate-[15deg]" />
        )}

        {/* Coffee ring stain */}
        {coffeeStain && (
          <div
            className="absolute pointer-events-none"
            style={{
              width: 80,
              height: 80,
              border: "2px solid rgba(139, 119, 89, 0.08)",
              borderRadius: "50%",
              bottom: 20,
              right: 25,
              transform: "rotate(12deg)",
            }}
          >
            <div
              className="absolute"
              style={{
                width: 50,
                height: 50,
                border: "1px solid rgba(139, 119, 89, 0.05)",
                borderRadius: "50%",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
              }}
            />
          </div>
        )}

        {/* Classification header */}
        {!isManifesto && !isMemo && (
          <div className="classification-header mb-4 pl-4">
            {classificationHeader}
          </div>
        )}
        {isMemo && (
          <div className="classification-header mb-4">
            INTERNAL MEMO — [REDACTED] OPERATIONS
          </div>
        )}
        {isManifesto && (
          <div className="classification-header mb-6 text-center">
            {dossier.asset}
          </div>
        )}

        {/* Content */}
        <div className={isDossier ? "pl-4" : ""}>
          {/* Code name */}
          {(isDossier || isMemo) && (
            <h3 className="font-document font-bold text-[1.1rem] text-typewriter-ink mb-3">
              {dossier.codeName}
            </h3>
          )}

          {/* Body text */}
          {isManifesto ? (
            children
          ) : (
            <div className="mb-4">
              {renderText(redacted ? dossier.redactedSummary : dossier.summary)}
            </div>
          )}

          {/* Footer data */}
          {isDossier && dossier.outcome !== "PENDING" && dossier.issuedAt && (
            <div className="font-mono text-[0.75rem] text-mono-muted mb-3">
              ISSUED: {(() => {
                try {
                  return new Date(dossier.issuedAt).toUTCString().slice(5, 22).toUpperCase();
                } catch {
                  return "UNKNOWN";
                }
              })()} UTC — at ${
                dossier.issuePrice < 1
                  ? dossier.issuePrice.toFixed(3)
                  : dossier.issuePrice.toLocaleString()
              }
            </div>
          )}

          {/* Sparkline */}
          {showSparkline && dossier.sparklineData && (
            <div className="mb-3">
              <PriceSparkline
                data={dossier.sparklineData}
                color={getSparklineColor(dossier.outcome)}
              />
            </div>
          )}

          {/* Countdown */}
          {showCountdown && dossier.outcome === "PENDING" && (
            <div className="mb-3">
              <CountdownTimer
                targetTimestamp={getDeclassificationTarget(dossier.issuedAt)}
              />
            </div>
          )}

          {/* Outcome stamp */}
          {showStamp && dossier.outcome !== "PENDING" && (
            <div className="mt-4 mb-3">
              <StampBadge variant={actualStamp} delay={stampDelay}>
                {dossier.outcome === "VERIFIED"
                  ? `VERIFIED +${dossier.changePct}%`
                  : `BURNED ${dossier.changePct}%`}
              </StampBadge>
            </div>
          )}

          {/* Pricing variant extras */}
          {variant === "pricing" && featureList && (
            <div className="mt-4">
              {price && (
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="font-stamp font-bold text-2xl text-typewriter-ink">
                    {price}
                  </span>
                  {priceNote && (
                    <span className="font-document text-sm text-mono-muted">
                      {priceNote}
                    </span>
                  )}
                </div>
              )}
              <ul className="space-y-2 mb-4">
                {featureList.map((feature, i) => (
                  <li
                    key={i}
                    className="font-document text-sm text-typewriter-ink"
                  >
                    + {feature}
                  </li>
                ))}
              </ul>
              {seatCount !== undefined && seatTotal !== undefined && (
                <div className="mb-4">
                  <div className="font-mono text-sm text-classification-red mb-1">
                    {seatCount} OF {seatTotal} SEATS REMAIN
                  </div>
                  <div className="w-full h-1 bg-classification-red/15 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-classification-red rounded-full"
                      style={{ width: `${(seatCount / seatTotal) * 100}%` }}
                    />
                  </div>
                </div>
              )}
              <button className="w-full py-3 px-4 border border-classification-red text-classification-red font-chrome font-semibold text-sm tracking-wide hover:bg-classification-red hover:text-white transition-all duration-250">
                REQUEST CLEARANCE
              </button>
            </div>
          )}

          {/* Footer line */}
          {isDossier && dossier.outcome !== "PENDING" && (
            <div className="font-mono text-[0.75rem] text-mono-muted mt-4 pt-3 border-t border-typewriter-ink/10">
              {dossier.readersCount.toLocaleString()} cleared agents read this
              72 hours before you.
            </div>
          )}
        </div>

        {/* Stamp badge — positioned absolute */}
        {showStamp && isDossier && (
          <div className="absolute top-6 right-6">
            <StampBadge variant={actualStamp} delay={stampDelay}>
              {dossier.outcome === "VERIFIED"
                ? `VERIFIED +${dossier.changePct}%`
                : dossier.outcome === "BURNED"
                ? `BURNED ${dossier.changePct}%`
                : "PENDING"}
            </StampBadge>
          </div>
        )}
      </div>
    </motion.div>
  );
}
