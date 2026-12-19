import type { Metadata } from "next";
import { shareImage } from "@/lib/site";
import Link from "next/link";
import { Fig, Stage } from "@/components/Figures";
import { ASSETS } from "@/lib/content";
import { href } from "@/lib/routes";

export const metadata: Metadata = {
  title: "RegVerify: automated verification in 3–4 weeks",
  description:
    "Customers were checking people and businesses by hand. I spotted the demand, specified an automated verification service, and we took it from prototype to…",
  alternates: { canonical: "/work/regverify" },
  openGraph: {
    title: "RegVerify: automated verification in 3–4 weeks",
    description:
      "Customers were checking people and businesses by hand. I spotted the demand, specified an automated verification service, and we took it from prototype to…",
    url: "/work/regverify",
    images: [shareImage("regverify")],
  },
  twitter: { card: "summary_large_image", images: [shareImage("regverify")] },
};

export default function Page() {
  return (
    <div className="page" data-page="case-regverify">
      <section>
        <div className="wrap">
          <div className="cs-head">
            <Link className="btn-link" style={{ justifySelf: "start" }} href={href("work")}>
              ← All work
            </Link>
            <div className="logo-tile cs-logo">
              <img alt="RegPort" src={ASSETS.regport} />
            </div>
            <p className="eyebrow">Case study 03 · AML · Part of RegPort</p>
            <h1 className="d-l" style={{ maxWidth: "900px" }}>
              RegVerify: automated verification in 3–4 weeks
            </h1>
            <p className="lede" style={{ maxWidth: "760px" }}>
              Customers were checking people and businesses by hand. I spotted the demand, specified
              an automated verification service, and we took it from prototype to deployment with a
              new customer in about 3–4 weeks, against an estimated three months for conventional
              development.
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
                <dd>Product Manager: opportunity, specification and delivery</dd>
              </div>
              <div>
                <dt className="meta">Product</dt>
                <dd>RegVerify, a feature inside RegPort</dd>
              </div>
              <div>
                <dt className="meta">Checks</dt>
                <dd>Identity and NIN, PEP, sanctions, KYC and KYB</dd>
              </div>
              <div>
                <dt className="meta">Status</dt>
                <dd>Deployed with customers</dd>
              </div>
            </dl>
            <div className="snap-metrics">
              <div>
                <div className="figure-num">
                  3–4<span className="unit">wks</span>
                </div>
                <div className="fig-cap">prototype to deployment with a new customer</div>
              </div>
              <div>
                <div className="figure-num">
                  ~3<span className="unit">mo</span>
                </div>
                <div className="fig-cap">estimated with conventional development</div>
              </div>
              <div>
                <div className="figure-num">0</div>
                <div className="fig-cap">critical issues after launch</div>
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
                <span className="h2">The opportunity</span>
              </h2>
              <p className="body-long">
                Financial institutions have to verify who they are dealing with: check identities,
                screen against politically exposed persons (PEP) and sanctions lists, and complete
                KYC and KYB on customers and businesses. Done by hand, that is slow and easy to get
                wrong.
              </p>
            </div>
          </div>
          <div className="clause-sec">
            <div className="rc">
              <Stage n={1} />
              <h2 className="clause">
                <span className="num">§ 03</span>
                <span className="h2">How I found it</span>
              </h2>
              <p className="body-long">
                The demand showed up in two places at once: in product analytics (Google Analytics
                and Microsoft Clarity), and in conversations with customers who kept asking for
                automated checks.
              </p>
            </div>
          </div>
          <div className="clause-sec">
            <div className="rc">
              <Stage n={2} />
              <h2 className="clause">
                <span className="num">§ 04</span>
                <span className="h2">The specification</span>
              </h2>
              <p className="body-long">
                I specified the service end to end: the data going in and coming out, required
                fields, validation rules and error messages, the integrations with external
                providers for identity, NIN, PEP, sanctions and KYC/KYB checks, and FATF grey-list
                reference data. Customers can configure their own verification forms, and the system
                reports a verification result and notifies them where something needs attention.
              </p>
              <figure className="figure">
                <Fig name="verify" />
                <figcaption className="meta">Fig. 1 · How a RegVerify check works</figcaption>
              </figure>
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
                RegVerify was built end to end within the RegPort codebase through Remote Coder, our
                internal AI development platform, then tested and released through our normal
                process. It went from prototype to deployment with a new customer in about three to
                four weeks.
              </p>
            </div>
          </div>
          <div className="clause-sec">
            <div className="rc">
              <Stage n={4} />
              <h2 className="clause">
                <span className="num">§ 06</span>
                <span className="h2">What worked and why</span>
              </h2>
              <p className="body-long">
                It launched without critical issues and kept performing well. Three things made that
                possible: a precise specification, so engineering and the AI tooling built the right
                thing first time; configurable forms, so each customer could fit it to their own
                process; and testing before release rather than after.
              </p>
            </div>
          </div>
          <div className="next-cs">
            <p className="meta">Next case study</p>
            <Link className="btn-link" href={href("case-platform")}>
              Rebuilding the platform: PHP to Next.js →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
