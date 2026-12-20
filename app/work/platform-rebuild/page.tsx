import type { Metadata } from "next";
import { shareImage } from "@/lib/site";
import Link from "next/link";
import { Fig, Stage } from "@/components/Figures";
import { href } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Rebuilding the platform: PHP to Next.js",
  description:
    "RegTech365 was built as a PHP monolith, which didn't match our engineers' strengths. I made the case for moving to Next.js and a microservices-oriented…",
  alternates: { canonical: "/work/platform-rebuild" },
  openGraph: {
    title: "Rebuilding the platform: PHP to Next.js",
    description:
      "RegTech365 was built as a PHP monolith, which didn't match our engineers' strengths. I made the case for moving to Next.js and a microservices-oriented…",
    url: "/work/platform-rebuild",
    images: [shareImage("platform-rebuild")],
  },
  twitter: { card: "summary_large_image", images: [shareImage("platform-rebuild")] },
};

export default function Page() {
  return (
    <div className="page" data-page="case-platform">
      <section>
        <div className="wrap">
          <div className="cs-head">
            <Link className="btn-link" style={{ justifySelf: "start" }} href={href("work")}>
              ← All work
            </Link>
            <p className="eyebrow">Case study 05 · Architecture · May 2024 – 2025</p>
            <h1 className="d-l" style={{ maxWidth: "900px" }}>
              Rebuilding the platform: PHP to Next.js
            </h1>
            <p className="lede" style={{ maxWidth: "760px" }}>
              RegTech365 was built as a PHP monolith, which didn't match our engineers' strengths. I
              made the case for moving to Next.js and a microservices-oriented design. The rebuilt
              application took about two weeks against a 3–4 month projection on the old stack.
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
                <dd>Product lead who championed the change</dd>
              </div>
              <div>
                <dt className="meta">From</dt>
                <dd>PHP monolith</dd>
              </div>
              <div>
                <dt className="meta">To</dt>
                <dd>Next.js, microservices-oriented, connected by APIs</dd>
              </div>
              <div>
                <dt className="meta">Timeline</dt>
                <dd>Raised May 2024, approved April 2025</dd>
              </div>
            </dl>
            <div className="snap-metrics">
              <div>
                <div className="figure-num">
                  ~2<span className="unit">wks</span>
                </div>
                <div className="fig-cap">to build the redesigned application</div>
              </div>
              <div>
                <div className="figure-num">
                  3–4<span className="unit">mo</span>
                </div>
                <div className="fig-cap">projected on the old stack</div>
              </div>
              <div>
                <div className="figure-num">
                  ~1<span className="unit">yr</span>
                </div>
                <div className="fig-cap">from first discussion to decision</div>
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
                The decision to build RegTech365 in PHP was made before I joined the product. PHP
                suits smaller projects, but our engineering strength was JavaScript and Next.js, and
                RegTech365 was growing into five connected solutions. One monolith meant that a
                problem in one place could take the whole system down.
              </p>
            </div>
          </div>
          <div className="clause-sec">
            <div className="rc">
              <Stage n={1} />
              <h2 className="clause">
                <span className="num">§ 03</span>
                <span className="h2">Making the case</span>
              </h2>
              <p className="body-long">
                I raised the question in May 2024, soon after moving onto RegTech365. I built the
                case around customer impact and scalability, got technical validation from a senior
                engineering leader, and took it to management, who approved the move in April 2025.
              </p>
            </div>
          </div>
          <div className="clause-sec">
            <div className="rc">
              <Stage n={2} />
              <h2 className="clause">
                <span className="num">§ 04</span>
                <span className="h2">The design</span>
              </h2>
              <p className="body-long">
                Before any code was written we planned the service boundaries and how services would
                talk to each other through APIs. The five solutions share sign-in, onboarding and
                data ownership rules, and moved from one shared database to separate data stores, so
                customers can start with one product and add others.
              </p>
              <figure className="figure">
                <Fig name="arch" />
                <figcaption className="meta">
                  Fig. 1 · From one monolith to connected services
                </figcaption>
              </figure>
            </div>
          </div>
          <div className="clause-sec">
            <div className="rc">
              <Stage n={3} />
              <h2 className="clause">
                <span className="num">§ 05</span>
                <span className="h2">The result</span>
              </h2>
              <ul className="results">
                <li>
                  The redesigned application was built in <strong>about two weeks</strong>, against
                  a <strong>3–4 month</strong> projection on the old stack.
                </li>
                <li>
                  <strong>Less system-wide downtime</strong>, because a problem in one service no
                  longer takes everything down.
                </li>
                <li>
                  An architecture that matched the team's strengths and the product's direction.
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
                I'd push for the decision much earlier. We first discussed rebuilding in May 2024,
                but the decision didn't come until April 2025, almost a year later. Had we moved to
                our real strengths sooner, the product and the business would have grown faster.
              </p>
            </div>
          </div>
          <div className="next-cs">
            <p className="meta">Next case study</p>
            <Link className="btn-link" href={href("case-ai")}>
              Super Atlas and Remote Coder: building with AI →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
