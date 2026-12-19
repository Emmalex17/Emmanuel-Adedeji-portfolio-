import Link from "next/link";
import { CASES, type Case } from "@/lib/content";

function CaseCard({ c }: { c: Case }) {
  return (
    <Link className="card" href={c.href} data-f={c.f}>
      <div className="card-top">
        <span className="clause">
          <span className="num">{c.i}</span>
        </span>
        <span className={`stamp${c.olive ? " olive" : ""}`}>{c.stamp}</span>
      </div>
      <h3>{c.t}</h3>
      <p className="summary">{c.s}</p>
      <div className="tags">
        {c.tags.map((t) => (
          <span className="tag" key={t}>
            {t}
          </span>
        ))}
      </div>
      <span className="more">Read the case study →</span>
    </Link>
  );
}

/** Case-study cards: the first four on Home, all of them on Work (where the filter chips act on them). */
export default function Cards({
  which,
  filterable = false,
  id,
}: {
  which: "featured" | "all";
  filterable?: boolean;
  id?: string;
}) {
  const list = which === "featured" ? CASES.slice(0, 4) : CASES;
  return (
    <div className="cards" id={id} data-filterable={filterable ? "" : undefined}>
      {list.map((c) => (
        <CaseCard c={c} key={c.href} />
      ))}
    </div>
  );
}
