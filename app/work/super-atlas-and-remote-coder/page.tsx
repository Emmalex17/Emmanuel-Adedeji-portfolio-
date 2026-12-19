import type { Metadata } from "next";
import { shareImage } from "@/lib/site";
import Link from "next/link";
import { Fig } from "@/components/Figures";
import { ASSETS } from "@/lib/content";
import { href } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Super Atlas and Remote Coder",
  description:
    "Two ways I put AI to work in product development: building a full-stack demonstration application myself, and shaping the internal platform our team used…",
  alternates: { canonical: "/work/super-atlas-and-remote-coder" },
  openGraph: {
    title: "Super Atlas and Remote Coder",
    description:
      "Two ways I put AI to work in product development: building a full-stack demonstration application myself, and shaping the internal platform our team used…",
    url: "/work/super-atlas-and-remote-coder",
    images: [shareImage("super-atlas-and-remote-coder")],
  },
  twitter: { card: "summary_large_image", images: [shareImage("super-atlas-and-remote-coder")] },
};

export default function Page() {
  return (
    <div className="page" data-page="case-ai">
      <section>
        <div className="wrap">
          <div className="cs-head">
            <Link className="btn-link" style={{ justifySelf: "start" }} href={href("work")}>
              ← All work
            </Link>
            <p className="eyebrow">Case study 05 · AI · Hands-on build</p>
            <h1 className="d-l" style={{ maxWidth: "900px" }}>
              Super Atlas and Remote Coder: building with AI
            </h1>
            <p className="lede" style={{ maxWidth: "760px" }}>
              Two ways I put AI to work in product development: building a full-stack demonstration
              application myself, and shaping the internal platform our team used to turn product
              documents into working code.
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
                <dt className="meta">Super Atlas</dt>
                <dd>Working demo I built myself, then handed to Engineering</dd>
              </div>
              <div>
                <dt className="meta">Remote Coder</dt>
                <dd>Internal AI development platform; I shaped its requirements</dd>
              </div>
              <div>
                <dt className="meta">My stack</dt>
                <dd>Next.js, TypeScript, Supabase, GitHub, Vercel</dd>
              </div>
              <div>
                <dt className="meta">AI tools</dt>
                <dd>Claude, Claude Code, OpenAI Codex</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
      <section style={{ paddingBottom: "64px" }}>
        <div className="wrap">
          <div className="clause-sec">
            <div className="rc">
              <h2 className="clause">
                <span className="num">§ 02</span>
                <span className="h2">Super Atlas: a working demo, built by me</span>
              </h2>
              <p className="body-long">
                Super Atlas is a supervisory platform concept for a regulator. Instead of describing
                it in slides, I built a working full-stack demonstration application: a Next.js
                front end and back end in TypeScript, Supabase for data, GitHub for code and Vercel
                for hosting, with environment configuration and demo data so it could be shown end
                to end.
              </p>
              <p className="body-long">
                I then handed it to Engineering. Because the regulator might need it hosted on their
                own premises, they rebuilt it with Vite, FastAPI and PostgreSQL. A demonstration to
                the regulator was still pending when I left.
              </p>
              <figure className="shot">
                <img
                  alt="Super Atlas supervision dashboard with tasks, organisations, findings and scores by sector"
                  src={ASSETS.shot_superatlas}
                />
                <figcaption>Super Atlas supervision dashboard. Built by me. Demo data.</figcaption>
              </figure>
            </div>
            <aside className="mnote">
              <span className="mark">Status</span>Working demo. Rebuilt by Engineering for potential
              on-premises deployment.
            </aside>
          </div>
          <div className="clause-sec">
            <div className="rc">
              <h2 className="clause">
                <span className="num">§ 03</span>
                <span className="h2">Remote Coder: from PRD to pull request</span>
              </h2>
              <p className="body-long">
                Remote Coder is an internal AI development platform started by our Engineering Lead.
                I shaped how it uses product work: PRDs, Figma designs and the repository's own
                context feed Claude and OpenAI Codex, which generate code, tests and pull requests
                for engineers to review. RegVerify was built through it, from prototype to
                deployment in about three to four weeks.
              </p>
              <figure className="figure">
                <Fig name="coder" />
                <figcaption className="meta">
                  Fig. 1 · How Remote Coder turns product documents into code
                </figcaption>
              </figure>
              <figure className="shot">
                <img
                  alt="ProdBod Studio listing repositories, pull requests and development tasks"
                  src={ASSETS.shot_studio}
                />
                <figcaption>
                  ProdBod Studio, the next version of Remote Coder: code, pull requests and AI
                  models next to the product work. Built with our Engineering Lead. Demo data.
                </figcaption>
              </figure>
            </div>
          </div>
          <div className="clause-sec">
            <div className="rc">
              <h2 className="clause">
                <span className="num">§ 04</span>
                <span className="h2">What it shows</span>
              </h2>
              <ul className="results">
                <li>
                  A product manager who can <strong>build a working application</strong>, not just
                  specify one.
                </li>
                <li>
                  Clear product documents make AI-assisted development faster, because the AI builds
                  from the same <strong>PRD and designs</strong> the team agreed on.
                </li>
                <li>
                  Engineers stay in control: every AI-generated change arrives as a{" "}
                  <strong>pull request for review</strong>.
                </li>
              </ul>
            </div>
          </div>
          <div className="clause-sec">
            <div className="rc">
              <h2 className="clause">
                <span className="num">§ 05</span>
                <span className="h2">Looking back</span>
              </h2>
              <p className="body-long">
                I would still choose Next.js for Super Atlas. It was satisfactory for the job, and
                it can be self-hosted, so an on-premises requirement doesn't by itself call for a
                different stack.
              </p>
            </div>
          </div>
          <div className="next-cs">
            <p className="meta">Next case study</p>
            <Link className="btn-link" href={href("case-leadership")}>
              Leading a remote product organisation →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
