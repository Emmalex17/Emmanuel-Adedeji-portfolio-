"use client";
import { useState } from "react";

/* Two rows of filters on the Work page: by kind of work and by market.
   Each key must appear in the f field of the cards it should show (lib/content.ts). */
const GROUPS: { label: string; filters: [string, string][] }[] = [
  {
    label: "By skill",
    filters: [
      ["all", "All"],
      ["Strategy", "Strategy & growth"],
      ["AI", "AI"],
      ["Technical", "Technical"],
      ["Leadership", "Leadership"],
    ],
  },
  {
    label: "By market",
    filters: [
      ["RegTech", "RegTech & compliance"],
      ["Fintech", "Fintech & banking"],
      ["AgriTech", "AgriTech & marketplaces"],
      ["Gov", "Government"],
    ],
  },
];

/** Filter buttons on the Work page. They show or hide the cards marked data-filterable. */
export default function FilterChips() {
  const [active, setActive] = useState("all");
  function pick(f: string) {
    setActive(f);
    document.querySelectorAll<HTMLElement>("[data-filterable] .card").forEach((c) => {
      c.hidden = !(f === "all" || (c.dataset.f ?? "").split(" ").includes(f));
    });
  }
  return (
    <div className="chip-groups">
      {GROUPS.map((g) => (
        <div className="chip-group" role="group" aria-label={g.label} key={g.label}>
          <span className="meta chip-label">{g.label}</span>
          <div className="chips">
            {g.filters.map(([f, label]) => (
              <button
                key={f}
                type="button"
                className="chip"
                aria-pressed={active === f}
                data-f={f}
                onClick={() => pick(f)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
