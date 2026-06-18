import { useState, useEffect, useCallback } from "react";

function getRemaining(target: number): number {
  return Math.max(0, target - Date.now());
}

function formatTime(ms: number): string {
  if (ms <= 0) return "DECLASSIFIED";
  const totalSeconds = Math.floor(ms / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export function useCountdown(targetTimestamp: number) {
  const [remaining, setRemaining] = useState(() => getRemaining(targetTimestamp));

  const recalc = useCallback(() => {
    setRemaining(getRemaining(targetTimestamp));
  }, [targetTimestamp]);

  useEffect(() => {
    recalc();
    const interval = setInterval(recalc, 1000);
    return () => clearInterval(interval);
  }, [recalc]);

  return {
    remaining,
    formatted: formatTime(remaining),
    isExpired: remaining <= 0,
  };
}

export function useDeclassificationCountdown(issuedAt: string): string {
  const target = new Date(issuedAt).getTime() + 72 * 60 * 60 * 1000;
  const { formatted } = useCountdown(target);
  return formatted;
}

export function getDeclassificationTarget(issuedAt: string): number {
  return new Date(issuedAt).getTime() + 72 * 60 * 60 * 1000;
}
