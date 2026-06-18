import { useEffect, useState, useCallback } from "react";
import { getActivityEvents, type ActivityEvent } from "@/data/activity";

export default function AgentTicker() {
  const [events, setEvents] = useState<ActivityEvent[]>(getActivityEvents());

  const rotateEvent = useCallback(() => {
    setEvents((prev) => {
      const next = [...prev];
      const first = next.shift()!;
      next.push(first);
      return next;
    });
  }, []);

  useEffect(() => {
    // Random interval between 3-8 seconds
    const getInterval = () => Math.random() * 5000 + 3000;

    let timeoutId: ReturnType<typeof setTimeout>;

    const scheduleNext = () => {
      timeoutId = setTimeout(() => {
        rotateEvent();
        scheduleNext();
      }, getInterval());
    };

    scheduleNext();
    return () => clearTimeout(timeoutId);
  }, [rotateEvent]);

  // Duplicate events for seamless marquee
  const allEvents = [...events, ...events];

  return (
    <div className="w-full h-12 bg-nav-chrome overflow-hidden flex items-center border-t border-[rgba(233,228,216,0.06)]">
      <div className="animate-marquee-slow flex whitespace-nowrap">
        {allEvents.map((event, i) => (
          <span key={`${event.id}-${i}`} className="font-mono text-[0.75rem] text-mono-muted mx-6">
            {event.text} <span className="text-mono-muted/50">·</span> {event.timeAgo}
          </span>
        ))}
      </div>
    </div>
  );
}
