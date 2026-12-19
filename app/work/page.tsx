import type { Metadata } from "next";
import { shareImage } from "@/lib/site";
import Cta from "@/components/Cta";
import Cards from "@/components/Cards";
import FilterChips from "@/components/FilterChips";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Nearly four years building enterprise SaaS for regulated markets: compliance, risk, audit, agriculture and government. Each case study separates what I…",
  alternates: { canonical: "/work" },
  openGraph: {
    title: "Work",
    description:
      "Nearly four years building enterprise SaaS for regulated markets: compliance, risk, audit, agriculture and government. Each case study separates what I…",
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
              Nearly four years building enterprise SaaS for regulated markets: compliance, risk,
              audit, agriculture and government. Each case study separates what I decided from what
              the team delivered, and says what I'd do differently.
            </p>
            <FilterChips />
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <Cards which="all" filterable id="all-w" />
          <div className="also">
            <p className="meta">Also in the portfolio I led</p>
            <p className="summary">
              <strong>FarmsAgora</strong>, an AgriTech platform for marketplace, inventory and
              farmer financing, where I started as Product Intern and Product Analyst in 2023.{" "}
              <strong>Certify Hub</strong>, part of OPEX's product portfolio during my time as Head
              of Product.
            </p>
          </div>
        </div>
      </section>
      <Cta />
    </div>
  );
}
