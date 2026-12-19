import type { Metadata } from "next";
import { shareImage } from "@/lib/site";
import Link from "next/link";
import { MethodLine } from "@/components/Figures";
import { Testimonials, Quotes } from "@/components/Testimonials";
import { href } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Coaching",
  description:
    "Since August 2023 I've trained aspiring product managers at PORA Tech Academy, remotely, in the same discovery, strategy and delivery practice I use at work.",
  alternates: { canonical: "/coaching" },
  openGraph: {
    title: "Coaching",
    description:
      "Since August 2023 I've trained aspiring product managers at PORA Tech Academy, remotely, in the same discovery, strategy and delivery practice I use at work.",
    url: "/coaching",
    images: [shareImage()],
  },
  twitter: { card: "summary_large_image", images: [shareImage()] },
};

export default function Page() {
  return (
    <div className="page" data-page="coaching">
      <section>
        <div className="wrap">
          <div className="intro" style={{ maxWidth: "none" }}>
            <p className="eyebrow">Coaching &amp; teaching</p>
            <h1 className="d-l" style={{ maxWidth: "860px" }}>
              Training the next generation of product managers
            </h1>
            <p className="lede" style={{ maxWidth: "760px" }}>
              Since August 2023 I've trained aspiring product managers at PORA Tech Academy,
              remotely, in the same discovery, strategy and delivery practice I use at work.
            </p>
            <MethodLine />
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <h2 className="h1">What I teach at PORA Tech Academy</h2>
          <div className="offers">
            <div className="offer">
              <p className="meta">Discovery</p>
              <h3 className="h3" style={{ fontSize: "22px" }}>
                Finding the right problem
              </h3>
              <p className="summary">
                Customer research, problem definition, and turning what people say into evidence a
                team can act on.
              </p>
            </div>
            <div className="offer">
              <p className="meta">Strategy</p>
              <h3 className="h3" style={{ fontSize: "22px" }}>
                Deciding what to build
              </h3>
              <p className="summary">
                Requirements, PRDs and prioritisation, and how to explain trade-offs to
                stakeholders.
              </p>
            </div>
            <div className="offer">
              <p className="meta">Delivery</p>
              <h3 className="h3" style={{ fontSize: "22px" }}>
                Shipping with a team
              </h3>
              <p className="summary">
                Agile and Scrum in practice: working with engineers, QA and design from first sprint
                to release.
              </p>
            </div>
          </div>
        </div>
      </section>
      <Testimonials where="coaching">
        <div className="wrap">
          <h2 className="h1" style={{ marginBottom: "12px" }}>
            What learners say
          </h2>
          <p className="summary" style={{ maxWidth: "66ch", marginBottom: "32px" }}>
            One of the product managers I trained at PORA joined OPEX as an intern and went on to
            lead RegPort.
          </p>
          <Quotes where="coaching" />
        </div>
      </Testimonials>
      <section className="sec">
        <div className="wrap">
          <h2 className="h1" style={{ marginBottom: "16px" }}>
            Past work: Agile training for banks
          </h2>
          <p className="summary" style={{ maxWidth: "66ch" }}>
            From March 2024 to November 2026, as Agile &amp; Technology Consultant with OPEX
            Consulting, I delivered remote Agile and Scrum training and coaching, including PSM I
            preparation, and ran Agile process audits and CMMI-DEV gap assessments.
          </p>
          <div className="orgs" style={{ marginTop: "20px" }}>
            <span>Access Bank</span>
            <span>Fidelity Bank</span>
            <span>TeamApt</span>
            <span>Polaris Bank</span>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <div className="cta">
            <h2 className="h1">Want me to teach or run a workshop?</h2>
            <p className="summary">
              For workshops or product management training, email me. I reply within two working
              days.
            </p>
            <div className="actions">
              <Link className="btn btn-primary" href={href("contact")}>
                Get in touch
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
