import type { Metadata } from "next";
import { shareImage } from "@/lib/site";
import Link from "next/link";
import { Fig, Stage } from "@/components/Figures";
import { ASSETS } from "@/lib/content";
import { href } from "@/lib/routes";

export const metadata: Metadata = {
  title: "RegTech365: from audit tool to compliance ecosystem",
  description:
    "RegTech365 started as an audit management tool. Over two and a half years we grew it into five connected compliance solutions that 300+ organisations…",
  alternates: { canonical: "/work/regtech365" },
  openGraph: {
    title: "RegTech365: from audit tool to compliance ecosystem",
    description:
      "RegTech365 started as an audit management tool. Over two and a half years we grew it into five connected compliance solutions that 300+ organisations…",
    url: "/work/regtech365",
    images: [shareImage("regtech365")],
  },
  twitter: { card: "summary_large_image", images: [shareImage("regtech365")] },
};

export default function Page() {
  return (
    <div className="page" data-page="case">
      <section>
        <div className="wrap">
          <div className="cs-head">
            <Link className="btn-link" style={{ justifySelf: "start" }} href={href("work")}>
              ← All work
            </Link>
            <div className="logo-tile cs-logo">
              <img alt="RegTech365" src={ASSETS.regtech365} />
            </div>
            <p className="eyebrow">Case study 01 · RegTech · Apr 2024 – Nov 2026</p>
            <h1 className="d-l" style={{ maxWidth: "900px" }}>
              RegTech365: from audit tool to compliance ecosystem
            </h1>
            <p className="lede" style={{ maxWidth: "760px" }}>
              RegTech365 started as an audit management tool. Over two and a half years we grew it
              into five connected compliance solutions that 300+ organisations signed up to, and
              that earned about ₦50m by the end of 2025.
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
                <dd>Product Analyst (from Apr 2024), Product Manager, then Head of Product</dd>
              </div>
              <div>
                <dt className="meta">Product</dt>
                <dd>RegTech365: RegComply, RegPort, RegWatch, RegLearn, RegGuard</dd>
              </div>
              <div>
                <dt className="meta">Team</dt>
                <dd>About 40–45 across product, design, engineering, QA, data and DevOps</dd>
              </div>
              <div>
                <dt className="meta">Customers</dt>
                <dd>Microfinance banks, fintechs, payment service providers, commercial banks</dd>
              </div>
            </dl>
            <div className="snap-metrics">
              <div>
                <div className="figure-num">300+</div>
                <div className="fig-cap">organisations onboarded</div>
              </div>
              <div>
                <div className="figure-num">~200+</div>
                <div className="fig-cap">active customers</div>
              </div>
              <div>
                <div className="figure-num">~₦50m</div>
                <div className="fig-cap">revenue by end of 2025</div>
              </div>
              <div>
                <div className="figure-num">200+</div>
                <div className="fig-cap">RegPort customers within ~6 months</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section style={{ paddingBottom: "64px" }}>
        <div className="wrap">
          <div className="clause-sec">
            <div className="rc">
              <Stage n={0} />
              <h2 className="clause">
                <span className="num">§ 02</span>
                <span className="h2">The problem</span>
              </h2>
              <p className="body-long">
                RegTech365 began as an audit management tool, used on a Central Bank of Nigeria
                audit engagement with about ten auditors. Audits took three to six months from start
                to final report.
              </p>
              <p className="body-long">
                Customers needed more than audits. They had AML obligations to meet, customers to
                verify, risks to manage and a steady stream of new regulatory circulars to keep up
                with. Each need could easily have become a separate tool with its own sign-up and
                its own copy of the data, which is exactly how compliance software ends up bought
                for the regulator and ignored by the team.
              </p>
            </div>
          </div>
          <div className="clause-sec">
            <div className="rc">
              <Stage n={1} />
              <h2 className="clause">
                <span className="num">§ 03</span>
                <span className="h2">What the signals showed</span>
              </h2>
              <p className="body-long">
                Three sources shaped the roadmap. Customer Support told us sign-up was where we lost
                people: onboarding averaged 44 minutes. Product analytics in Google Analytics and
                Microsoft Clarity showed which modules customers used and which they ignored. And
                every new CBN circular created a group of institutions that suddenly needed help to
                comply.
              </p>
              <p className="body-long">
                That last signal became a go-to-market method. With Sales, we tracked each new
                circular, mapped it to the institutions it affected and the product capabilities
                that addressed it, and went to those organisations first.
              </p>
            </div>
            <aside className="mnote">
              <span className="mark">Tools</span>Google Analytics and Microsoft Clarity for usage,
              Customer Support conversations for friction, CBN circulars for demand.
            </aside>
          </div>
          <div className="clause-sec">
            <div className="rc">
              <Stage n={2} />
              <h2 className="clause">
                <span className="num">§ 04</span>
                <span className="h2">The decisions</span>
              </h2>
              <p className="body-long">
                <strong>One ecosystem, not five tools.</strong> The five solutions share sign-in,
                onboarding and data, so a customer can start with one product and add others without
                starting again.
              </p>
              <p className="body-long">
                <strong>Packaging that matches how customers buy.</strong> Three tiers (SME Starter,
                Growth and Enterprise), with a hybrid subscription-plus-usage model for RegPort, so
                smaller institutions could start small and grow into the platform.
              </p>
              <p className="body-long">
                <strong>Earn the expansion.</strong> We ran early pilots with three to five
                organisations, then grew AML customers into audit management and ISO 27001, and
                explored entry into Ghana and Liberia.
              </p>
            </div>
          </div>
          <div className="clause-sec">
            <div className="rc">
              <Stage n={3} />
              <h2 className="clause">
                <span className="num">§ 05</span>
                <span className="h2">How it shipped</span>
              </h2>
              <p className="body-long">
                As Head of Product I set the vision, quarterly objectives and roadmap with business
                leadership, and reported progress to management weekly. Releases moved through
                development, staging, QA and security testing before production, with compliance
                officers confirming regulatory suitability.
              </p>
              <p className="body-long">
                Two changes made the biggest difference to customers. We cut sign-up to the
                essential details and moved everything else into progressive profile completion,
                keeping the fields the AI needs to categorise each institution and recommend
                relevant circulars. And we added AI-generated audit questions and preliminary
                assessments, with auditors keeping final judgement.
              </p>
              <figure className="figure">
                <Fig name="family" />
                <figcaption className="meta">Fig. 1 · One platform, connected products</figcaption>
              </figure>
              <figure className="shot">
                <img
                  alt="RegTech365 group home showing RegComply, RegPort, RegGuard and RegLearn scores for a parent bank and its subsidiaries"
                  src={ASSETS.shot_ecosystem}
                />
                <figcaption>
                  RegTech365 group home: every product's score for each entity on one screen.
                  Concept I led; designed by the RegTech365 design team. Sample data.
                </figcaption>
              </figure>
            </div>
          </div>
          <div className="clause-sec">
            <div className="rc">
              <Stage n={4} />
              <h2 className="clause">
                <span className="num">§ 06</span>
                <span className="h2">Outcome</span>
              </h2>
              <ul className="results">
                <li>
                  <strong>300+</strong> organisations registered and onboarded, with about{" "}
                  <strong>200+</strong> active customers.
                </li>
                <li>
                  Revenue grew from a first paying audit customer in 2024 to about{" "}
                  <strong>₦50m</strong> by the end of 2025. Customers came mainly from microfinance
                  banks, alongside capital market operators, fintechs and enterprise users of audit
                  management.
                </li>
                <li>
                  <strong>RegPort</strong>, the AML solution, launched at the end of Q3 2025 and
                  passed <strong>200 customers by March 2026</strong>, bringing new customers into
                  the wider ecosystem.
                </li>
                <li>
                  Average onboarding fell from <strong>44 minutes to about 10</strong>.
                </li>
                <li>
                  Audit completion fell from <strong>3–6 months to about 2–3 days</strong>, from
                  initiation to report.
                </li>
              </ul>
              <figure className="shot">
                <img
                  alt="RegComply ISO/IEC 27001 audit showing the audit plan, checklist, response monitoring and report steps with clause scores"
                  src={ASSETS.shot_audit}
                />
                <figcaption>
                  RegComply audit: plan, checklist, response monitoring and report in one flow.
                  Concept I led; designed by the RegTech365 design team. Sample data.
                </figcaption>
              </figure>
            </div>
            <aside className="mnote">
              <span className="mark">Note</span>Revenue is an approximate end-2025 figure.
              Onboarding times are reported averages across 200+ customers.
            </aside>
          </div>
          <div className="clause-sec">
            <div className="rc">
              <h2 className="clause">
                <span className="num">§ 07</span>
                <span className="h2">What I'd do differently</span>
              </h2>
              <p className="body-long">
                I'd go after large commercial banks through partnership, not just sales. Our push
                toward bigger enterprises would have moved faster with one tier-1 bank as a design
                partner: they validate RegTech365 in their own environment, we earn a reference the
                rest of the market trusts, and pricing moves to enterprise level. Several banks had
                heard about the platform and asked for demos before I left, but we never made that
                partnership the strategy.
              </p>
            </div>
          </div>
          <div className="clause-sec">
            <div className="rc">
              <h2 className="clause">
                <span className="num">§ 08</span>
                <span className="h2">Artefacts</span>
              </h2>
              <figure className="figure">
                <Fig name="prd" />
                <figcaption className="meta">
                  Fig. 2 · How I structure a PRD · illustrative
                </figcaption>
              </figure>
              <figure className="figure" style={{ marginTop: "24px" }}>
                <Fig name="flow" />
                <figcaption className="meta">
                  Fig. 3 · Enter once, use everywhere · illustrative
                </figcaption>
              </figure>
            </div>
          </div>
          <div className="next-cs">
            <p className="meta">Next case study</p>
            <Link className="btn-link" href={href("case-erm")}>
              Enterprise Risk Management: from spreadsheet to risk intelligence →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
