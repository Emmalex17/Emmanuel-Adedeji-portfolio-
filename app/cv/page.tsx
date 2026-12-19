import type { Metadata } from "next";
import { shareImage } from "@/lib/site";
import { ASSETS } from "@/lib/content";

export const metadata: Metadata = {
  title: "CV",
  description:
    "Head of Product · Senior and Technical Product Manager · Enterprise SaaS, RegTech & AI",
  alternates: { canonical: "/cv" },
  openGraph: {
    title: "CV",
    description:
      "Head of Product · Senior and Technical Product Manager · Enterprise SaaS, RegTech & AI",
    url: "/cv",
    images: [shareImage()],
  },
  twitter: { card: "summary_large_image", images: [shareImage()] },
};

export default function Page() {
  return (
    <div className="page" data-page="cv">
      <section>
        <div className="wrap">
          <div className="intro">
            <p className="eyebrow">Curriculum vitae · Updated Dec 2026</p>
            <h1 className="d-l">Emmanuel Adedeji</h1>
            <p className="lede">
              Head of Product · Senior and Technical Product Manager · Enterprise SaaS, RegTech
              &amp; AI
            </p>
            <p className="meta" style={{ overflowWrap: "anywhere" }}>
              Abuja, Nigeria · open to remote work and travel · emmanueladedeji67@gmail.com
            </p>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <div className="cv-choices">
            <div className="offer">
              <p className="meta">For Senior Product Manager roles</p>
              <h2 className="h2">Product leadership CV</h2>
              <p className="summary">
                Leads with strategy, portfolio leadership, commercial growth and customer outcomes:
                RegTech365's growth, ₦50m revenue, onboarding and audit results, and the risk
                management redesign.
              </p>
              <div className="actions">
                <a
                  className="btn btn-primary"
                  download="Emmanuel_Adedeji_CV_Senior_Product_Manager.pdf"
                  href={ASSETS.cv_senior_pdf}
                >
                  Download PDF
                </a>
                <a
                  className="btn btn-secondary"
                  download="Emmanuel_Adedeji_CV_Senior_Product_Manager.docx"
                  href={ASSETS.cv_senior_docx}
                >
                  Word
                </a>
              </div>
            </div>
            <div className="offer">
              <p className="meta">For Technical Product Manager roles</p>
              <h2 className="h2">Technical product CV</h2>
              <p className="summary">
                Leads with architecture, APIs and integrations, AI product specification, release
                governance, and what I've built myself with Next.js, Supabase and AI-assisted tools.
              </p>
              <div className="actions">
                <a
                  className="btn btn-primary"
                  download="Emmanuel_Adedeji_CV_Technical_Product_Manager.pdf"
                  href={ASSETS.cv_tech_pdf}
                >
                  Download PDF
                </a>
                <a
                  className="btn btn-secondary"
                  download="Emmanuel_Adedeji_CV_Technical_Product_Manager.docx"
                  href={ASSETS.cv_tech_docx}
                >
                  Word
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
