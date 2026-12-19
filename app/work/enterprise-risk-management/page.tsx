import type { Metadata } from "next";
import { shareImage } from "@/lib/site";
import Link from "next/link";
import { Stage } from "@/components/Figures";
import { ASSETS } from "@/lib/content";
import { href } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Enterprise Risk Management: from spreadsheet to risk intelligence",
  description:
    'Customers called our first risk management module "a glorified Excel sheet", and analytics showed only 1–3 of 50+ customers using it. Three versions…',
  alternates: { canonical: "/work/enterprise-risk-management" },
  openGraph: {
    title: "Enterprise Risk Management: from spreadsheet to risk intelligence",
    description:
      'Customers called our first risk management module "a glorified Excel sheet", and analytics showed only 1–3 of 50+ customers using it. Three versions…',
    url: "/work/enterprise-risk-management",
    images: [shareImage("enterprise-risk-management")],
  },
  twitter: { card: "summary_large_image", images: [shareImage("enterprise-risk-management")] },
};

export default function Page() {
  return (
    <div className="page" data-page="case-erm">
      <section>
        <div className="wrap">
          <div className="cs-head">
            <Link className="btn-link" style={{ justifySelf: "start" }} href={href("work")}>
              ← All work
            </Link>
            <p className="eyebrow">Case study 02 · GRC · 2025 – 2026</p>
            <h1 className="d-l" style={{ maxWidth: "900px" }}>
              Enterprise Risk Management: from spreadsheet to risk intelligence
            </h1>
            <p className="lede" style={{ maxWidth: "760px" }}>
              Customers called our first risk management module "a glorified Excel sheet", and
              analytics showed only 1–3 of 50+ customers using it. Three versions later, it finds
              risks for customers and recommends the controls to address them.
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
                <dd>Product Manager, then Head of Product</dd>
              </div>
              <div>
                <dt className="meta">Product</dt>
                <dd>Enterprise Risk Management, part of RegTech365</dd>
              </div>
              <div>
                <dt className="meta">Who it serves</dt>
                <dd>Compliance and risk teams in financial institutions</dd>
              </div>
              <div>
                <dt className="meta">Where</dt>
                <dd>Remote, with version 2 built on-site in Lagos</dd>
              </div>
            </dl>
            <div className="snap-metrics">
              <div>
                <div className="figure-num">1–3</div>
                <div className="fig-cap">of 50+ customers used version 1</div>
              </div>
              <div>
                <div className="figure-num">3</div>
                <div className="fig-cap">versions, from register to risk intelligence</div>
              </div>
              <div>
                <div className="figure-num">AI</div>
                <div className="fig-cap">risk analysis and control recommendations</div>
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
                Version 1 was a simple digital risk register. Customers could type their risks in,
                but nothing happened after that: no analysis, no automation, no help deciding what
                to do. One customer summed it up as "a glorified Excel sheet".
              </p>
              <p className="body-long">
                Product analytics confirmed it. Out of more than 50 customers, only one to three
                were using the module.
              </p>
            </div>
          </div>
          <div className="clause-sec">
            <div className="rc">
              <Stage n={1} />
              <h2 className="clause">
                <span className="num">§ 03</span>
                <span className="h2">What discovery showed</span>
              </h2>
              <p className="body-long">
                We went back to auditors and customers. Their problem wasn't recording risks. It was
                finding them in the first place, and knowing which controls would address them. A
                register only helps teams that have already done the hard part.
              </p>
            </div>
            <aside className="mnote">
              <span className="mark">Signal</span>Usage data in product analytics, then
              conversations with auditors and customers.
            </aside>
          </div>
          <div className="clause-sec">
            <div className="rc">
              <Stage n={2} />
              <h2 className="clause">
                <span className="num">§ 04</span>
                <span className="h2">The decision</span>
              </h2>
              <p className="body-long">
                We changed what the product was for: from a place to record risks to a tool that
                helps teams identify them and act. Each version moved more of the work from the
                customer to the system, while people kept the final say on what goes into their
                register.
              </p>
            </div>
          </div>
          <div className="clause-sec">
            <div className="rc">
              <Stage n={3} />
              <h2 className="clause">
                <span className="num">§ 05</span>
                <span className="h2">Three versions</span>
              </h2>
              <ol className="versions">
                <li>
                  <span className="v">v1</span>
                  <div>
                    <p className="h3">Digital register</p>
                    <p className="summary">
                      Customers entered and stored their risks. Simple, manual, and rarely used.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="v">v2</span>
                  <div>
                    <p className="h3">AI analysis and controls</p>
                    <p className="summary">
                      Customers keep their own register; AI analyses the risks they enter and
                      recommends controls to mitigate them. I worked on this version on-site with
                      the team in Lagos.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="v">v3</span>
                  <div>
                    <p className="h3">Risks found for you</p>
                    <p className="summary">
                      The system connects to the organisation's existing tools, identifies risks
                      across departments and pre-fills them for the team to approve. Teams can still
                      add their own and emerging risks. It recommends controls and shows where each
                      risk stands. In late 2026 it was named RegComply ERIS, the Enterprise Risk
                      Intelligence System.
                    </p>
                  </div>
                </li>
              </ol>
              <figure className="shot">
                <img
                  alt="RegComply ERIS risk page with an AI risk analysis rating likelihood and impact"
                  src={ASSETS.shot_eris}
                />
                <figcaption>
                  RegComply ERIS: the AI rates the risk and explains why; the team decides what to
                  do. Concept I led; designed by the RegTech365 design team. Sample data.
                </figcaption>
              </figure>
            </div>
          </div>
          <div className="clause-sec">
            <div className="rc">
              <Stage n={4} />
              <h2 className="clause">
                <span className="num">§ 06</span>
                <span className="h2">What changed</span>
              </h2>
              <ul className="results">
                <li>
                  From a register customers had to fill in, to a system that{" "}
                  <strong>identifies risks</strong> and <strong>recommends controls</strong>.
                </li>
                <li>
                  Risk identification moved from manual entry to{" "}
                  <strong>pre-filled suggestions</strong> drawn from the organisation's own tools.
                </li>
                <li>
                  Teams keep the final decision on every risk, so the AI supports judgement instead
                  of replacing it.
                </li>
              </ul>
            </div>
            <aside className="mnote">
              <span className="mark">Note</span>Usage figures after version 3 aren't available, so
              this case study describes what changed rather than claiming an adoption result.
            </aside>
          </div>
          <div className="clause-sec">
            <div className="rc">
              <h2 className="clause">
                <span className="num">§ 07</span>
                <span className="h2">What I'd do differently</span>
              </h2>
              <p className="body-long">
                I'd engage customers earlier and much more deeply. Because we came from consulting,
                we assumed we already knew the right solution, and we designed risk management the
                way a consultant trained in a standard like ISO 31000 would do it. But most
                organisations don't work that way, and few know in detail what a thorough risk
                assessment involves.
              </p>
              <p className="body-long">
                Next time I'd start by learning how several different businesses actually identify
                and manage risk today, find the simplest version that fits how they work, and
                release it in small steps, letting their feedback shape each one. That understanding
                is what moved us from version 1 to version 3. Getting it sooner would have got us
                there faster.
              </p>
            </div>
          </div>
          <div className="next-cs">
            <p className="meta">Next case study</p>
            <Link className="btn-link" href={href("case-regverify")}>
              RegVerify: automated verification in 3–4 weeks →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
