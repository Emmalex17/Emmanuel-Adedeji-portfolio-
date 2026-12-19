import type { ReactNode } from "react";
import { TESTIMONIALS, type Testimonial } from "@/lib/content";

/** A testimonials section. It only appears when TESTIMONIALS has an entry for this page. */
export function Testimonials({
  where,
  children,
}: {
  where: Testimonial["w"];
  children: ReactNode;
}) {
  if (!TESTIMONIALS.some((t) => t.w === where)) return null;
  return <section className="sec">{children}</section>;
}

/** The quotes themselves: full width with one entry, two columns with more. */
export function Quotes({ where }: { where: Testimonial["w"] }) {
  const list = TESTIMONIALS.filter((t) => t.w === where);
  return (
    <div className={`quotes${list.length === 1 ? " single" : ""}`}>
      {list.map((x) => (
        <figure className="quote" key={x.n + x.c}>
          <p className="quote-hl">“{x.h}”</p>
          <div className="quote-body">
            <blockquote>
              {x.q.map((t) => (
                <p key={t.slice(0, 40)}>{t}</p>
              ))}
            </blockquote>
            <figcaption>
              <span className="quote-name">{x.n}</span>
              <span className="quote-role">{x.r}</span>
              <span className="meta">{x.c}</span>
            </figcaption>
          </div>
        </figure>
      ))}
    </div>
  );
}
