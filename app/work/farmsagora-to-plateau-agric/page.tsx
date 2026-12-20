import type { Metadata } from "next";
import { shareImage } from "@/lib/site";
import Link from "next/link";
import { Fig, Stage } from "@/components/Figures";
import { ASSETS } from "@/lib/content";
import { href } from "@/lib/routes";

const DESC =
  "Our first AgriTech product didn't find its market. Its ideas became Plateau Agric, a state platform used to distribute fertiliser to more than 200,000 farmers, and the miss taught me why discovery comes before building.";

export const metadata: Metadata = {
  title: "FarmsAgora to Plateau Agric: an AgriTech lesson that paid off",
  description: DESC,
  alternates: { canonical: "/work/farmsagora-to-plateau-agric" },
  openGraph: {
    title: "FarmsAgora to Plateau Agric: an AgriTech lesson that paid off",
    description: DESC,
    url: "/work/farmsagora-to-plateau-agric",
    images: [shareImage("farmsagora-to-plateau-agric")],
  },
  twitter: { card: "summary_large_image", images: [shareImage("farmsagora-to-plateau-agric")] },
};

export default function Page() {
  return (
    <div className="page" data-page="case-agri">
      <section>
        <div className="wrap">
          <div className="cs-head">
            <Link className="btn-link" style={{ justifySelf: "start" }} href={href("work")}>
              ← All work
            </Link>
            <div className="logo-tile cs-logo">
              <img alt="FarmsAgora" src={ASSETS.farmsagora} />
            </div>
            <p className="eyebrow">Case study 02 · AgriTech · Marketplace · Government</p>
            <h1 className="d-l" style={{ maxWidth: "900px" }}>
              FarmsAgora to Plateau Agric: an AgriTech lesson that paid off
            </h1>
            <p className="lede" style={{ maxWidth: "760px" }}>
              Our first AgriTech product didn&apos;t find its market. Its ideas became Plateau
              Agric, a state platform used to distribute fertiliser to more than 200,000 farmers,
              and the miss taught me why discovery comes before building.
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
                <dd>
                  FarmsAgora: Product Intern, then Product Analyst. Plateau Agric: Head of Product
                </dd>
              </div>
              <div>
                <dt className="meta">Products</dt>
                <dd>
                  FarmsAgora, an AgriTech platform for farmer finance, a marketplace and inventory;
                  Plateau Agric, a state government platform
                </dd>
              </div>
              <div>
                <dt className="meta">Users</dt>
                <dd>
                  Agribusinesses and lenders, field agents and farmers; the Plateau State Ministry
                  of Agriculture
                </dd>
              </div>
              <div>
                <dt className="meta">Status</dt>
                <dd>FarmsAgora did not reach adoption. Plateau Agric was deployed in Q4 2026</dd>
              </div>
            </dl>
            <div className="snap-metrics">
              <div>
                <div className="figure-num">200,000+</div>
                <div className="fig-cap">farmers received fertiliser through Plateau Agric</div>
              </div>
              <div>
                <div className="figure-num">3</div>
                <div className="fig-cap">FarmsAgora apps: lender, field agent and farmer</div>
              </div>
              <div>
                <div className="figure-num">
                  ~6<span className="unit">mo</span>
                </div>
                <div className="fig-cap">
                  building FarmsAgora before testing it in the market: the lesson
                </div>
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
                FarmsAgora set out to reduce post-harvest losses by fixing the agricultural value
                chain end to end. Produce grown in surplus regions often doesn&apos;t reach the
                places where it is scarce, and farmers struggle to get the finance and inputs they
                need to grow. The idea was one platform connecting farmers, the companies that
                finance them and the buyers of what they grow, from planting to sale.
              </p>
            </div>
          </div>
          <div className="clause-sec">
            <div className="rc">
              <Stage n={3} />
              <h2 className="clause">
                <span className="num">§ 03</span>
                <span className="h2">What we built</span>
              </h2>
              <p className="body-long">FarmsAgora had four parts:</p>
              <ul className="results">
                <li>
                  <strong>Agri-loan management</strong> for companies financing farmers in cash or
                  in kind, from inputs to tractors, with the return on each loan tracked.
                </li>
                <li>
                  <strong>Three apps</strong>: one for those lenders, one for the field agents who
                  gave out and followed up loans, and one for farmers to request and manage their
                  loans end to end.
                </li>
                <li>
                  <strong>A marketplace</strong> where agribusinesses could list and sell farm
                  products.
                </li>
                <li>
                  <strong>Warehouse inventory</strong> tracked from harvest through to the point of
                  sale.
                </li>
              </ul>
            </div>
          </div>
          <div className="clause-sec">
            <div className="rc">
              <h2 className="clause">
                <span className="num">§ 04</span>
                <span className="h2">My role</span>
              </h2>
              <p className="body-long">
                I joined as a Product Intern writing test cases, and grew into a Product Analyst. I
                owned the corporate agri-loan feature end to end: I wrote the product requirements
                document and user stories, clarified requirements with engineers, and worked with
                designers on the interfaces. I also took on the Scrum Master role for the team,
                running stand-ups, tracking delivery, flagging risks early and reporting progress to
                management. Alongside that I worked on the marketplace and inventory modules, and
                spoke directly with the commercial agribusinesses we hoped would adopt the product.
              </p>
            </div>
            <aside className="mnote">
              <span className="mark">Training</span>I completed a Scrum Master specialisation
              (LearnQuest, May 2023) and the Certified ScrumMaster (Scrum Alliance, December 2023)
              while in this role, and put both to work straight away.
            </aside>
          </div>
          <div className="clause-sec">
            <div className="rc">
              <h2 className="clause">
                <span className="num">§ 05</span>
                <span className="h2">Why it didn&apos;t work</span>
              </h2>
              <p className="body-long">
                We started from a solution, not a problem. We assumed we understood what commercial
                agribusinesses needed, and tried to fit our product to them instead of first
                learning the context they worked in. We built from a list of features rather than a
                validated problem, and spent about six months building before putting anything in
                front of the market. By the time we did, it was clear we hadn&apos;t found
                product–market fit.
              </p>
              <p className="body-long">
                Selling through the marketplace also raised tax and VAT questions we hadn&apos;t
                settled before building, so the sales that did happen were handled manually rather
                than through the platform.
              </p>
            </div>
          </div>
          <div className="clause-sec">
            <div className="rc">
              <Stage n={4} />
              <h2 className="clause">
                <span className="num">§ 06</span>
                <span className="h2">What carried over: Plateau Agric</span>
              </h2>
              <p className="body-long">
                The ideas didn&apos;t go to waste. The Plateau State Ministry of Agriculture wanted
                visibility into how it supported farmers: who received inputs, how they were
                distributed, what was in its warehouses and what was sold. This time the need came
                from the customer, clearly stated. We adapted the FarmsAgora concepts into a
                dedicated platform with a farmer registry, fertiliser and input distribution that
                tracks who received what, warehouse inventory from intake to sale, and sales and
                revenue records.
              </p>
              <figure className="figure">
                <Fig name="agri" />
                <figcaption className="meta">
                  Fig. 1 · What carried over from FarmsAgora into Plateau Agric
                </figcaption>
              </figure>
              <p className="body-long">
                As Head of Product I gave direction, shaped strategy and requirements, identified
                and managed risks, followed up closely with the Product Manager leading it, and made
                sure the team had the resources it needed.
              </p>
              <ul className="results">
                <li>
                  The ministry used Plateau Agric to distribute fertiliser to{" "}
                  <strong>more than 200,000 farmers</strong>.
                </li>
                <li>The distribution ran on the platform without problems.</li>
              </ul>
            </div>
          </div>
          <div className="clause-sec">
            <div className="rc">
              <h2 className="clause">
                <span className="num">§ 07</span>
                <span className="h2">What I&apos;d do differently</span>
              </h2>
              <blockquote className="cs-quote">
                <p>
                  “Discovery before build. Talk to the whole value chain, from farmers and agents to
                  traders and agribusinesses, and isolate the real pain before writing a single
                  feature. Ship something small early, get it validated, and come back. And settle
                  the regulatory questions, such as how tax works for a marketplace, before
                  building, not after.”
                </p>
              </blockquote>
              <p className="body-long" style={{ marginTop: "24px" }}>
                That lesson has shaped how I&apos;ve run products since.{" "}
                <Link href={href("case-regverify")}>RegVerify</Link> went from customer calls to
                launch in 3–4 weeks.
              </p>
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
