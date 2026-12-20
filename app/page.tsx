import type { Metadata } from "next";
import { shareImage, DESCRIPTION, HOME_TITLE } from "@/lib/site";
import Link from "next/link";
import Cta from "@/components/Cta";
import Cards from "@/components/Cards";
import { MethodLine } from "@/components/Figures";
import { PostList } from "@/components/Posts";
import { Testimonials, Quotes } from "@/components/Testimonials";
import { ASSETS, MARKETS } from "@/lib/content";
import { href } from "@/lib/routes";

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: HOME_TITLE,
    description: DESCRIPTION,
    url: "/",
    images: [shareImage()],
  },
  twitter: { card: "summary_large_image", images: [shareImage()] },
};

export default function Page() {
  return (
    <div className="page" data-page="home">
      <section className="hero">
        <div className="wrap">
          <div className="hero-copy">
            <p className="eyebrow">
              Head of Product · B2B SaaS, Marketplaces &amp; AI · Remote from Abuja
            </p>
            <h1 className="d-xl">
              I turn complex problems into products people{" "}
              <mark className="hl">actually adopt.</mark>
            </h1>
            <p className="lede">
              Product leader for B2B SaaS, marketplaces and AI. I&apos;ve built products across
              RegTech, fintech, AgriTech, EdTech and government, led largely remote teams of 40+,
              and grew a compliance platform into an ecosystem used by 300+ organisations.
            </p>
            <p className="status-line">
              <span className="dot" aria-hidden="true" />
              Open to Senior Product Manager and Technical Product Manager roles · remote work and
              travel
            </p>
            <div className="actions">
              <Link className="btn btn-primary" href={href("work")}>
                See my work
              </Link>
              <Link className="btn btn-secondary" href={href("cv")}>
                Download CV
              </Link>
            </div>
          </div>
          <div className="hero-visual">
            <div className="studio" aria-hidden="true" />
            <img
              className="portrait-blend"
              alt="Emmanuel Adedeji in a white shirt and oxblood tie, arms folded"
              src={ASSETS.formal}
            />{" "}
            <span className="stamp hero-stamp">Head of Product · Abuja</span>
          </div>
        </div>
      </section>
      <section>
        <div className="wrap">
          <div className="figures six">
            <div>
              <div className="figure-num">300+</div>
              <div className="fig-cap">organisations onboarded on RegTech365</div>
            </div>
            <div>
              <div className="figure-num">~₦50m</div>
              <div className="fig-cap">
                revenue by end of 2025, from a first paying customer in 2024
              </div>
            </div>
            <div>
              <div className="figure-num">40–45</div>
              <div className="fig-cap">people in the product organisation I led</div>
            </div>
            <div>
              <div className="figure-num">
                44 → 10<span className="unit">min</span>
              </div>
              <div className="fig-cap">average customer onboarding time</div>
            </div>
            <div>
              <div className="figure-num">200,000+</div>
              <div className="fig-cap">farmers reached through Plateau Agric, a state platform</div>
            </div>
            <div>
              <div className="figure-num">200+</div>
              <div className="fig-cap">RegPort customers within about six months of launch</div>
            </div>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <p className="meta" style={{ marginBottom: "16px" }}>
            Products I&apos;ve led
          </p>
          <div className="logos small">
            <div className="logo-tile">
              <img alt="RegTech365" src={ASSETS.regtech365} />
            </div>
            <div className="logo-tile ink">
              <img alt="RegComply" src={ASSETS.regcomply} />
            </div>
            <div className="logo-tile">
              <img alt="RegPort" src={ASSETS.regport} />
            </div>
            <div className="logo-tile">
              <img alt="RegWatch" src={ASSETS.regwatch} />
            </div>
            <div className="logo-tile">
              <img alt="RegLearn" src={ASSETS.reglearn} />
            </div>
            <div className="logo-tile">
              <img alt="FarmsAgora" src={ASSETS.farmsagora} />
            </div>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <h2 className="h1">Markets I&apos;ve built for</h2>
          <div className="markets">
            {MARKETS.map(([t, p]) => (
              <div className="market" key={t}>
                <h3>{t}</h3>
                <p>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <div className="sec-head">
            <h2 className="h1">Selected work</h2>
            <Link className="btn-link" href={href("work")}>
              All seven case studies →
            </Link>
          </div>
          <Cards which="featured" />
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <h2 className="h1">How I work</h2>
          <MethodLine captions />
          <div className="principles">
            <div className="principle">
              <h3 className="h3">Start with the people who live with it</h3>
              <p>
                Customer Support told us sign-up was where we lost people. Fixing that one flow took
                onboarding from 44 minutes to about 10.
              </p>
            </div>
            <div className="principle">
              <h3 className="h3">Write it down plainly</h3>
              <p>
                PRDs, acceptance criteria and specifications clear enough for engineers to build
                from and compliance officers to sign off.
              </p>
            </div>
            <div className="principle">
              <h3 className="h3">Let signals settle arguments</h3>
              <p>
                When analytics showed only 1–3 of 50+ customers using our risk module, that, not
                opinion, reset its direction.
              </p>
            </div>
          </div>
        </div>
      </section>
      <Testimonials where="home">
        <div className="wrap">
          <h2 className="h1" style={{ marginBottom: "24px" }}>
            What colleagues say
          </h2>
          <Quotes where="home" />
        </div>
      </Testimonials>
      <section className="sec">
        <div className="wrap">
          <div className="sec-head">
            <h2 className="h1">Field Notes</h2>
            <Link className="btn-link" href={href("notes")}>
              All notes →
            </Link>
          </div>
          <PostList ids={[4, 3, 0]} />
        </div>
      </section>
      <Cta />
    </div>
  );
}
