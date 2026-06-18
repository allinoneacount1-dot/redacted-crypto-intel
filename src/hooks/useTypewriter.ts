import { useState, useEffect, useCallback } from "react";
import { useReducedMotion } from "./useReducedMotion";

export function useTypewriter(text: string, speed: number = 45) {
  const [displayed, setDisplayed] = useState("");
  const [isComplete, setIsComplete] = useState(false);
  const reducedMotion = useReducedMotion();

  const start = useCallback(() => {
    if (reducedMotion) {
      setDisplayed(text);
      setIsComplete(true);
      return;
    }
    setDisplayed("");
    setIsComplete(false);
    let i = 0;
    const interval = setInterval(() => {
      i++;
      if (i <= text.length) {
        setDisplayed(text.slice(0, i));
      } else {
        setIsComplete(true);
        clearInterval(interval);
      }
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed, reducedMotion]);

  useEffect(() => {
    const cleanup = start();
    return cleanup;
  }, [start]);

  return { displayed, isComplete, restart: start };
}
