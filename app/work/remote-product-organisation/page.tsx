import type { Metadata } from "next";
import { shareImage } from "@/lib/site";
import Link from "next/link";
import { Team } from "@/components/Figures";
import { ASSETS } from "@/lib/content";
import { href } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Leading a remote product organisation",
  description:
    "As Head of Product I led about 40–45 people across four products, most of us working remotely. Here is how the organisation was set up, how it ran, and…",
  alternates: { canonical: "/work/remote-product-organisation" },
  openGraph: {
    title: "Leading a remote product organisation",
    description:
      "As Head of Product I led about 40–45 people across four products, most of us working remotely. Here is how the organisation was set up, how it ran, and…",
    url: "/work/remote-product-organisation",
    images: [shareImage("remote-product-organisation")],
  },
  twitter: { card: "summary_large_image", images: [shareImage("remote-product-organisation")] },
};

export default function Page() {
  return (
    <div className="page" data-page="case-leadership">
      <section>
        <div className="wrap">
          <div className="cs-head">
            <Link className="btn-link" style={{ justifySelf: "start" }} href={href("work")}>
              ← All work
            </Link>
            <p className="eyebrow">Case study 07 · Leadership · May 2025 – Nov 2026</p>
            <h1 className="d-l" style={{ maxWidth: "900px" }}>
              Leading a remote product organisation
            </h1>
            <p className="lede" style={{ maxWidth: "760px" }}>
              As Head of Product I led about 40–45 people across four products, most of us working
              remotely. Here is how the organisation was set up, how it ran, and what I'd change.
            </p>
          </div>
        </div>
      </section>
      <section>
        <div className="wrap cs-narrow">
          <h2 className="clause">
            <span className="num">§ 01</span>
            <span className="h2">Snapshot</span>
          </h2>
          <div className="snapshot">
            <dl className="snap-facts">
              <div>
                <dt className="meta">My role</dt>
                <dd>Head of Product, OPEX Consulting and RegTech365</dd>
              </div>
              <div>
                <dt className="meta">Products</dt>
                <dd>RegTech365, FarmsAgora, Certify Hub, Plateau Agric</dd>
              </div>
              <div>
                <dt className="meta">Working model</dt>
                <dd>Mostly remote from Abuja, on-site in Lagos when needed</dd>
              </div>
              <div>
                <dt className="meta">Tools</dt>
                <dd>Google Meet, Zoom, WhatsApp; ClickUp, then ProdBod</dd>
              </div>
            </dl>
            <div className="snap-metrics">
              <div>
                <div className="figure-num">40–45</div>
                <div className="fig-cap">people in the product organisation</div>
              </div>
              <div>
                <div className="figure-num">4</div>
                <div className="fig-cap">products in the portfolio</div>
              </div>
              <div>
                <div className="figure-num">3</div>
                <div className="fig-cap">PMs I developed now in PM roles elsewhere</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section style={{ paddingBottom: "64px" }}>
        <div className="wrap">
          <div className="clause-sec">
            <div className="rc">
              <h2 className="clause">
                <span className="num">§ 02</span>
                <span className="h2">The team</span>
              </h2>
              <Team />
              <p className="fig-cap">Ranges show how team size changed over the period.</p>
            </div>
          </div>
          <div className="clause-sec">
            <div className="rc">
              <h2 className="clause">
                <span className="num">§ 03</span>
                <span className="h2">How we ran</span>
              </h2>
              <p className="body-long">
                I set product vision, quarterly objectives and annual focus with business
                leadership, turned revenue targets into roadmaps, and sent management a written
                progress report every week. I held regular one-to-ones with each Product Manager on
                delivery, capability gaps and career growth.
              </p>
              <p className="body-long">
                Most of the team worked remotely, so we ran on Google Meet, Zoom and WhatsApp.
                Product work started in ClickUp. I then initiated ProdBod, an internal platform for
                portfolio, backlog, OKRs, support SLAs, billing, revenue and role-based permissions,
                built with our Engineering Lead, to replace costly external tools and give the whole
                team one view of the work. When it mattered, I travelled: version 2 of our risk
                management module was built on-site with the team in Lagos.
              </p>
              <figure className="shot">
                <img
                  alt="ProdBod objectives page with business, department and product objectives and their progress"
                  src={ASSETS.shot_objectives}
                />
                <figcaption>
                  Objectives in ProdBod: business, department and product goals in one shared view.
                  Built with our Engineering Lead. Demo data.
                </figcaption>
              </figure>
              <blockquote className="cs-quote">
                <p>
                  “…significantly improved our internal workflows, providing better visibility,
                  coordination and efficiency across product, engineering, support and quality
                  assurance.”
                </p>
                <footer className="meta">Joseph Ojih · Head of Engineering, RegTech365</footer>
              </blockquote>
            </div>
          </div>
          <div className="clause-sec">
            <div className="rc">
              <h2 className="clause">
                <span className="num">§ 04</span>
                <span className="h2">Plateau Agric: product leadership for government</span>
              </h2>
              <p className="body-long">
                Plateau Agric is a government agricultural intervention platform, deployed in
                Plateau State in Q4 2026 and reported to cover more than 200,000 farmers. As Head of
                Product I received updates and gave direction, shaped strategy and requirements,
                identified and documented risks and made sure they were addressed, followed up
                closely with the Product Manager leading it, and made sure the team had the
                resources it needed. How it grew out of FarmsAgora is its own{" "}
                <Link href={href("case-agri")}>case study</Link>.
              </p>
            </div>
            <aside className="mnote">
              <span className="mark">Scale</span>200,000+ farmers, as reported for the deployment in
              Plateau State.
            </aside>
          </div>
          <div className="clause-sec">
            <div className="rc">
              <h2 className="clause">
                <span className="num">§ 05</span>
                <span className="h2">Outcome</span>
              </h2>
              <ul className="results">
                <li>
                  Four products delivered by one largely remote organisation of about{" "}
                  <strong>40–45 people</strong>.
                </li>
                <li>
                  One shared view of the work through <strong>ProdBod</strong>, in place of external
                  tools.
                </li>
                <li>
                  <strong>Three Product Managers</strong> I developed have moved on to product roles
                  at other companies and are doing very well.
                </li>
                <li>
                  One of the product managers I trained at PORA joined OPEX as an intern and went on
                  to lead <strong>RegPort</strong>, which passed 200 customers in about six months.
                </li>
              </ul>
            </div>
          </div>
          <div className="clause-sec">
            <div className="rc">
              <h2 className="clause">
                <span className="num">§ 06</span>
                <span className="h2">What I'd do differently</span>
              </h2>
              <p className="body-long">
                I'd invest in resourcing from day one. Remote teams lose time to poor internet,
                power cuts and people being hard to reach. Making sure everyone has a good laptop,
                reliable data and stable power removes most of those excuses. With that in place, my
                job is to build enough trust that anyone in the team can reach anyone and get a
                response.
              </p>
            </div>
          </div>
          <div className="next-cs">
            <p className="meta">Back to the start</p>
            <Link className="btn-link" href={href("case")}>
              RegTech365: from audit tool to compliance ecosystem →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
