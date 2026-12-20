import type { Metadata } from "next";
import { shareImage } from "@/lib/site";
import Cta from "@/components/Cta";
import { MethodLine } from "@/components/Figures";
import { ASSETS } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "I'm a product leader for B2B SaaS, marketplaces and AI. As Head of Product at OPEX Consulting and RegTech365, I led products across RegTech, AgriTech and government…",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About",
    description:
      "I'm a product leader for B2B SaaS, marketplaces and AI. As Head of Product at OPEX Consulting and RegTech365, I led products across RegTech, AgriTech and government…",
    url: "/about",
    images: [shareImage()],
  },
  twitter: { card: "summary_large_image", images: [shareImage()] },
};

export default function Page() {
  return (
    <div className="page" data-page="about">
      <section className="about-intro">
        <div className="wrap">
          <div className="intro-row">
            <figure className="about-visual">
              <div className="studio" aria-hidden="true" />
              <img
                className="portrait-blend"
                alt="Emmanuel Adedeji in a RegTech365 t-shirt"
                src={ASSETS.casual}
              />
              <figcaption className="stamp about-stamp">Abuja · working remotely</figcaption>
            </figure>
            <div style={{ display: "grid", gap: "20px", minWidth: "0" }}>
              <p className="eyebrow">About</p>
              <h1 className="d-l">Hi, I'm Emmanuel.</h1>
              <p className="lede">
                I'm a product leader for B2B SaaS, marketplaces and AI. As Head of Product at OPEX
                Consulting and its subsidiary RegTech365 Limited, I led products across RegTech,
                AgriTech, EdTech and government, working mostly remotely from Abuja.
              </p>
              <p className="summary">
                I studied English Education, and I still think product work is mostly clear writing
                and careful listening. I joined OPEX as a Product Intern on FarmsAgora in February
                2023, became a Product Analyst, moved fully onto RegTech365 in April 2024, and grew
                into Head of Product. In September 2026 I was promoted to the Senior Product Manager
                grade, in recognition of my contributions and performance. Alongside that, I train
                new product managers at PORA Tech Academy, and I build products of my own:
                Storehaus, a web app for church programme treasurers, is live.
              </p>
              <div className="tags">
                <span className="tag">B2B SaaS</span>
                <span className="tag">RegTech &amp; GRC</span>
                <span className="tag">Fintech</span>
                <span className="tag">AgriTech &amp; marketplaces</span>
                <span className="tag">AI-enabled products</span>
                <span className="tag">Remote leadership</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <h2 className="h1">How I think about product</h2>
          <MethodLine />
          <div className="beliefs">
            <div className="principle">
              <h3 className="h3">Find the problem before the feature</h3>
              <p>
                My first product, FarmsAgora, was built for about six months before it met the
                market, and it never found its fit. Now discovery comes first, and we ship small to
                learn early.
              </p>
            </div>
            <div className="principle">
              <h3 className="h3">Constraints are product inputs</h3>
              <p>
                Regulation, tax rules and how a ministry or a bank actually works set the floor.
                Whether people use the product every day is a design and product question, and that
                is where I spend my time.
              </p>
            </div>
            <div className="principle">
              <h3 className="h3">The best PRD is the one people read</h3>
              <p>
                I write requirements engineers can build from and compliance officers can sign off,
                because misreading costs more than writing well.
              </p>
            </div>
            <div className="principle">
              <h3 className="h3">Ship, measure, admit, fix</h3>
              <p>
                Our first risk management module was called "a glorified Excel sheet", and only 1–3
                of 50+ customers used it. Two versions later it finds risks for customers and
                recommends controls.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <h2 className="h1">How I lead remote teams</h2>
          <div className="lead-grid">
            <p className="body-long">
              I led a product organisation of about 40–45 people (13 Product Managers, 4 Product
              Designers, 12–15 Software Engineers, 4–5 QA, 5–6 Data Engineers and 2 DevOps
              Engineers), most of us working remotely. We ran on Google Meet, Zoom and WhatsApp,
              with weekly written progress reports to management, and moved our product work from
              ClickUp to ProdBod, an internal platform I initiated so the whole team had one view of
              the work. I travelled to Lagos when it mattered, for example to build the second
              version of our risk management module on-site with the team.
            </p>
            <div className="lead-facts">
              <div>
                <div className="figure-num">3</div>
                <div className="fig-cap">
                  product managers I developed now in PM roles at other companies
                </div>
              </div>
              <div className="lead-note">
                <p className="meta">What I've learned</p>
                <p className="summary">
                  Remote work succeeds on resourcing and trust. Give every team member a good
                  laptop, reliable data and stable power, and you remove the usual excuses. Then
                  build enough trust that anyone can reach anyone and get a response.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <h2 className="h1" style={{ marginBottom: "24px" }}>
            Career
          </h2>
          <div className="tl-item">
            <p className="meta">Dec 2026 – now</p>
            <div>
              <p className="role">Founder &amp; builder</p>
              <p className="org">Storehaus · independent product</p>
              <p>
                A web app for church programme treasurers: gifts, spending and final reports,
                offline-first. Designed and built with Claude Code in 3–4 days; live and piloted.
              </p>
            </div>
          </div>
          <div className="tl-item">
            <p className="meta">May 2025 – Nov 2026</p>
            <div>
              <p className="role">Head of Product</p>
              <p className="org">OPEX Consulting Ltd · RegTech365 Limited</p>
              <p>
                Led product across RegTech365, FarmsAgora, Certify Hub and Plateau Agric, with a
                team of about 40–45, through RegPort's launch, RegVerify and the risk management
                redesign.
              </p>
              <p className="tl-note">
                Formal grade: Product Manager from July 2025; promoted to Senior Product Manager in
                September 2026. RegTech365 grew quickly from a startup, and formal job grades were
                introduced after the roles themselves.
              </p>
            </div>
          </div>
          <div className="tl-item">
            <p className="meta">Mar 2024 – Nov 2026</p>
            <div>
              <p className="role">Agile &amp; Technology Consultant</p>
              <p className="org">OPEX Consulting Ltd</p>
              <p>
                Remote Agile and Scrum training for teams at Access Bank, Fidelity Bank, TeamApt and
                Polaris Bank, plus CMMI-DEV gap assessments.
              </p>
            </div>
          </div>
          <div className="tl-item">
            <p className="meta">Aug 2023 – now</p>
            <div>
              <p className="role">Product Management Trainer</p>
              <p className="org">PORA Tech Academy</p>
              <p>
                Teaching discovery, strategy and delivery to aspiring product managers, remotely.
              </p>
            </div>
          </div>
          <div className="tl-item">
            <p className="meta">Jul 2023 – Jul 2025</p>
            <div>
              <p className="role">Product Analyst</p>
              <p className="org">OPEX Consulting Ltd</p>
              <p>
                FarmsAgora from July 2023: owned the agri-loan feature (PRD, user stories) and acted
                as Scrum Master. RegTech365 from April 2024: discovery, requirements, QA and
                wireframing.
              </p>
            </div>
          </div>
          <div className="tl-item">
            <p className="meta">Feb – Jul 2023</p>
            <div>
              <p className="role">Product Intern</p>
              <p className="org">OPEX Consulting Ltd · FarmsAgora</p>
              <p>
                First product role, on an AgriTech platform for farmer finance, a marketplace and
                inventory: test cases first, then requirements and design.
              </p>
            </div>
          </div>
          <div className="tl-item">
            <p className="meta">2021</p>
            <div>
              <p className="role">B.A. (Ed.) English Education</p>
              <p className="org">Ekiti State University</p>
              <p>Where the writing habit started.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <h2 className="h1">Certifications</h2>
          <div className="creds">
            <div className="cred">
              <p className="meta">Apr 2026</p>
              <p className="name">Professional Scrum Master I</p>
              <p className="fig-cap">Scrum.org</p>
            </div>
            <div className="cred">
              <p className="meta">Dec 2025</p>
              <p className="name">Certified Scrum Product Owner</p>
              <p className="fig-cap">Scrum Alliance</p>
            </div>
            <div className="cred">
              <p className="meta">Dec 2023</p>
              <p className="name">Certified ScrumMaster</p>
              <p className="fig-cap">Scrum Alliance</p>
            </div>
            <div className="cred">
              <p className="meta">May 2023</p>
              <p className="name">Scrum Master Certification Specialisation</p>
              <p className="fig-cap">LearnQuest</p>
            </div>
            <div className="cred">
              <p className="meta">Apr 2023</p>
              <p className="name">Software Product Management</p>
              <p className="fig-cap">University of Alberta · Coursera</p>
            </div>
            <div className="cred">
              <p className="meta">Apr 2023</p>
              <p className="name">Software Product Management</p>
              <p className="fig-cap">OPEX Academy</p>
            </div>
          </div>
          <p className="summary" style={{ marginTop: "24px" }}>
            <span className="meta" style={{ marginRight: "12px" }}>
              Also
            </span>
            Attended the Product Management Masterclass by Silicon Valley Product Group (SVPG), led
            by Marty Cagan and Christian Idiodi · Inspired Africa Conference, 2024 · Member of
            Product Buddies and Product Management Africa (PMA Africa)
          </p>
        </div>
      </section>
      <Cta />
    </div>
  );
}
