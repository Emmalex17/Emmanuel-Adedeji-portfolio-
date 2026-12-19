"use client";
import { useEffect, useState } from "react";

const ABUJA_OFFSET = 60; // minutes ahead of UTC. Nigeria (WAT) has no daylight saving, so this never changes.

/** "4 hours", "1 hour 30 min", "30 min" */
function span(min: number) {
  const h = Math.floor(min / 60),
    m = min % 60;
  const hours = h ? `${h} hour${h === 1 ? "" : "s"}` : "";
  const mins = m ? `${m} min` : "";
  return [hours, mins].filter(Boolean).join(" ");
}

/** How Abuja's clock compares with the visitor's, worked out in their own browser. */
function difference() {
  const visitor = -new Date().getTimezoneOffset();
  const diff = ABUJA_OFFSET - visitor;
  if (diff === 0) return "same time as you";
  return `${span(Math.abs(diff))} ${diff > 0 ? "ahead of" : "behind"} you`;
}

const clock = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Africa/Lagos",
});

/**
 * Emmanuel's local time and how it compares with the visitor's, e.g.
 * "12:10 in Abuja (WAT, UTC+1) · 1 hour ahead of you".
 * The page is built ahead of time, so the time and difference fill in once it opens in the browser.
 */
export default function LocalTime({ className }: { className?: string }) {
  const [now, setNow] = useState<{ time: string; diff: string } | null>(null);
  useEffect(() => {
    const tick = () => setNow({ time: clock.format(new Date()), diff: difference() });
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className={className}>
      {now ? `${now.time} in Abuja` : "Abuja"} (WAT, UTC+1)
      {now && ` · ${now.diff}`}
    </span>
  );
}
