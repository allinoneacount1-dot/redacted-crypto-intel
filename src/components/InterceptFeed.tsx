import { useState, useEffect, useRef } from "react";
import RedactionBar from "./RedactionBar";
import type { InterceptLine } from "@/data/intercepts";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface InterceptFeedProps {
  lines: InterceptLine[];
  speed?: number;
  maxLines?: number;
}

export default function InterceptFeed({
  lines,
  speed = 45,
  maxLines = 8,
}: InterceptFeedProps) {
  const [displayedLines, setDisplayedLines] = useState<
    { id: string; text: string; timestamp: string }[]
  >([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [displayedLines]);

  useEffect(() => {
    if (reducedMotion) {
      setDisplayedLines(
        lines.slice(0, maxLines).map((l) => ({
          id: l.id,
          text: l.rawText,
          timestamp: l.timestamp,
        }))
      );
      return;
    }

    if (currentLineIndex >= lines.length) {
      // Loop back after a pause
      const timeout = setTimeout(() => {
        setCurrentLineIndex(0);
        setCurrentCharIndex(0);
        setDisplayedLines([]);
      }, 5000);
      return () => clearTimeout(timeout);
    }

    const currentLine = lines[currentLineIndex];

    if (currentCharIndex <= currentLine.rawText.length) {
      const timeout = setTimeout(() => {
        const partialText = currentLine.rawText.slice(0, currentCharIndex + 1);
        setDisplayedLines((prev) => {
          const filtered = prev.filter((l) => l.id !== currentLine.id);
          return [
            ...filtered,
            { id: currentLine.id, text: partialText, timestamp: currentLine.timestamp },
          ].slice(-maxLines);
        });
        setCurrentCharIndex(currentCharIndex + 1);
      }, speed);
      return () => clearTimeout(timeout);
    } else {
      // Line complete, pause then start next
      const timeout = setTimeout(() => {
        setCurrentLineIndex(currentLineIndex + 1);
        setCurrentCharIndex(0);
      }, 300);
      return () => clearTimeout(timeout);
    }
  }, [currentLineIndex, currentCharIndex, lines, speed, maxLines, reducedMotion]);

  const renderLineText = (line: InterceptLine, typedText: string) => {
    // Re-apply redaction to the typed portion
    let result: React.ReactNode[] = [];
    let lastIndex = 0;

    // Sort redacted indices
    const sortedIndices = [...line.redactedIndices].sort((a, b) => a[0] - b[0]);

    for (const [start, end] of sortedIndices) {
      if (start < typedText.length) {
        // Add text before redaction
        if (start > lastIndex) {
          result.push(
            <span key={`${line.id}-pre-${start}`}>
              {typedText.slice(lastIndex, start)}
            </span>
          );
        }
        // Add redaction bar for the overlap
        const redactedLength = Math.min(end, typedText.length) - start;
        if (redactedLength > 0) {
          result.push(
            <RedactionBar
              key={`${line.id}-redact-${start}`}
              width={`${redactedLength * 0.55}em`}
            />
          );
        }
        lastIndex = end;
      }
    }

    // Add remaining typed text
    if (lastIndex < typedText.length) {
      result.push(
        <span key={`${line.id}-post`}>{typedText.slice(lastIndex)}</span>
      );
    }

    // If nothing was processed (beginning of line), show what's typed
    if (result.length === 0) {
      result.push(<span key={`${line.id}-all`}>{typedText}</span>);
    }

    return result;
  };

  return (
    <div
      ref={scrollRef}
      className="h-[280px] overflow-y-auto font-mono text-[0.85rem] leading-[1.8] text-intercept-green relative z-[2] scrollbar-hide"
    >
      {displayedLines.map((displayed, i) => {
        const originalLine = lines.find((l) => l.id === displayed.id);
        if (!originalLine) return null;

        return (
          <div
            key={`${displayed.id}-${i}`}
            className="mb-1 opacity-90"
            style={{
              opacity: i < displayedLines.length - maxLines + 3 ? 0.3 : 0.9,
            }}
          >
            <span className="text-intercept-green/60 mr-2">
              {displayed.timestamp}
            </span>
            <span>{`> `}</span>
            {renderLineText(originalLine, displayed.text)}
          </div>
        );
      })}
    </div>
  );
}
