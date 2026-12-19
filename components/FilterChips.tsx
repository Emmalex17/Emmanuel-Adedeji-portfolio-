"use client";
import { useState } from "react";

const FILTERS: [string, string][] = [
  ["all", "All"],
  ["Strategy", "Strategy & growth"],
  ["AI", "AI"],
  ["Technical", "Technical"],
  ["Leadership", "Leadership"],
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
    <div className="chips">
      {FILTERS.map(([f, label]) => (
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
  );
}
