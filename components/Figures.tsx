/* Diagrams on the page. The drawing code lives in lib/figures.ts and returns SVG markup;
   these components place it, so the visuals stay identical to the design. */
import { FIGS, NOTE_ART, methodLine, stageMarker } from "@/lib/figures";
import { TEAM, type NoteName } from "@/lib/content";
import LightPlay from "./LightPlay";

/** A case-study figure: wide version for desktop, compact version for phones. */
export function Fig({ name }: { name: keyof typeof FIGS }) {
  const [wide, compact] = FIGS[name];
  return <div className="art" dangerouslySetInnerHTML={{ __html: wide() + compact() }} />;
}

/** The "How I work" line. Without captions it shows the stages only. */
export function MethodLine({ captions = false }: { captions?: boolean }) {
  let html = methodLine(captions);
  if (!captions) html = html.replace(/class="ml /g, 'class="ml no-cap ');
  return <LightPlay html={html} />;
}

/** Progress marker at the top of each case-study section (0 = Problem … 4 = Impact). */
export function Stage({ n }: { n: number }) {
  return (
    <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: stageMarker(n) }} />
  );
}

/** Field Notes concept drawing: full size with labels, or a thumbnail without. */
export function NoteArt({
  name,
  as: Tag = "div",
  className,
  thumb = false,
}: {
  name: NoteName;
  as?: "div" | "figure" | "span";
  className?: string;
  thumb?: boolean;
}) {
  return <Tag className={className} dangerouslySetInnerHTML={{ __html: NOTE_ART[name](!thumb) }} />;
}

/** Team make-up bars on the leadership case study. */
export function Team() {
  return (
    <div className="team">
      {TEAM.map(([label, low, high]) => (
        <div className="trow" key={label}>
          <span className="tl">{label}</span>
          <span className="tbar">
            <i style={{ width: `${(high / 15) * 100}%` }} />
          </span>
          <span className="tn">{low === high ? low : `${low}–${high}`}</span>
        </div>
      ))}
    </div>
  );
}
