import type { Metadata } from "next";
import { shareImage } from "@/lib/site";
import Cta from "@/components/Cta";
import Cards from "@/components/Cards";
import FilterChips from "@/components/FilterChips";
import { EXTRAS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Nearly four years building B2B SaaS across RegTech, fintech, AgriTech and government, plus products I've built myself. Each case study separates what I decided…",
  alternates: { canonical: "/work" },
  openGraph: {
    title: "Work",
    description:
      "Nearly four years building B2B SaaS across RegTech, fintech, AgriTech and government, plus products I've built myself. Each case study separates what I decided…",
    url: "/work",
    images: [shareImage()],
  },
  twitter: { card: "summary_large_image", images: [shareImage()] },
};

export default function Page() {
  return (
    <div className="page" data-page="work">
      <section>
        <div className="wrap">
          <div className="intro">
            <p className="eyebrow">Work</p>
            <h1 className="d-l">Products I've shaped</h1>
            <p className="lede">
              Nearly four years building B2B SaaS across RegTech, fintech, AgriTech and government,
              plus products I've built myself. Each case study separates what I decided from what
              the team delivered, and says what I'd do differently, including where things didn't
              work.
            </p>
            <FilterChips />
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <Cards which="all" filterable id="all-w" />
          <div className="also">
            <p className="meta">Beyond the case studies</p>
            <div className="extras">
              {EXTRAS.map((x) => (
                <article className="extra" key={x.t}>
                  <p className="meta">{x.k}</p>
                  <h3>{x.t}</h3>
                  <p className="summary">{x.s}</p>
                  <div className="tags">
                    {x.tags.map((t) => (
                      <span className="tag" key={t}>
                        {t}
                      </span>
                    ))}
                  </div>
                  {x.link ? (
                    <a className="more" href={x.link} target="_blank" rel="noopener">
                      {x.linkLabel ?? "Open"} ↗
                    </a>
                  ) : null}
                </article>
              ))}
            </div>
            <p className="summary">
              Also in the portfolio I led: <strong>Certify Hub</strong>, part of OPEX&apos;s product
              portfolio during my time as Head of Product.
            </p>
          </div>
        </div>
      </section>
      <Cta />
    </div>
  );
}
