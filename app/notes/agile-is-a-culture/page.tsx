import type { Metadata } from "next";
import { shareImage } from "@/lib/site";
import Link from "next/link";
import PostRail from "@/components/PostRail";
import { NoteArt } from "@/components/Figures";
import { PostFoot } from "@/components/Posts";
import { href } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Agile is a culture, not a ceremony",
  description:
    "Almost every organisation I've worked with describes itself as Agile. There are stand-ups, sprints and boards full of tickets. Yet many of the same teams…",
  alternates: { canonical: "/notes/agile-is-a-culture" },
  openGraph: {
    title: "Agile is a culture, not a ceremony",
    description:
      "Almost every organisation I've worked with describes itself as Agile. There are stand-ups, sprints and boards full of tickets. Yet many of the same teams…",
    url: "/notes/agile-is-a-culture",
    images: [shareImage("agile-is-a-culture")],
  },
  twitter: { card: "summary_large_image", images: [shareImage("agile-is-a-culture")] },
};

export default function Page() {
  return (
    <div className="page" data-page="post-agile">
      <section>
        <div className="wrap post-head">
          <Link className="btn-link" style={{ justifySelf: "start" }} href={href("notes")}>
            ← Field Notes
          </Link>
          <p className="eyebrow">Product practice · 7 min read</p>
          <h1 className="d-l">Agile is a culture, not a ceremony</h1>
          <p className="h2 take-hl">
            <mark className="hl">A framework without the culture is waterfall with stand-ups.</mark>
          </p>
          <p className="meta">By Emmanuel Adedeji · December 2026</p>
        </div>
      </section>
      <section>
        <div className="wrap">
          <NoteArt name="agile" as="figure" className="note-hero" />
          <div className="post-body">
            <article className="article">
              <p className="body-long">
                Almost every organisation I've worked with describes itself as Agile. There are
                stand-ups, sprints and boards full of tickets. Yet many of the same teams take a
                year to ship one application, release it all at once, and discover afterwards that
                customers wanted something different.
              </p>
              <p className="body-long">
                I've seen this pattern while training and coaching delivery teams in Nigerian banks
                and fintechs, and while leading a product organisation of my own. My conclusion is
                simple: the framework is rarely the problem. The culture around it is.
              </p>
              <h2 className="post-h" id="agile-s1">
                What it looks like when the culture is missing
              </h2>
              <ul className="results">
                <li>
                  <strong>Everything is a priority.</strong> Every stakeholder wants everything at
                  once, from a very lean team.
                </li>
                <li>
                  <strong>Nobody decides what comes first.</strong> Without real prioritisation,
                  teams switch between requests and finish little.
                </li>
                <li>
                  <strong>Product run as project management.</strong> People without product
                  training are put in charge, so the job becomes tracking tasks and dates rather
                  than finding what customers value.
                </li>
                <li>
                  <strong>No room to learn.</strong> Teams don't test ideas with customers or act on
                  their feedback.
                </li>
                <li>
                  <strong>Big-bang releases.</strong> An idea goes in, months or a year of building
                  follow, and everything ships at once, without a pipeline to release in small
                  pieces.
                </li>
              </ul>
              <figure
                className="compare"
                aria-label="Agile in name compared with the product operating model"
              >
                <div>
                  <p className="meta">Agile in name</p>
                  <ul>
                    <li>Ceremonies and boards</li>
                    <li>Every request is urgent</li>
                    <li>Project managers in product roles</li>
                    <li>Output: features shipped</li>
                    <li>One big release a year</li>
                  </ul>
                </div>
                <div className="pro">
                  <p className="meta">Product operating model</p>
                  <ul>
                    <li>Culture and empowered teams</li>
                    <li>Clear strategy and objectives</li>
                    <li>Skilled product managers</li>
                    <li>Outcomes: problems solved</li>
                    <li>Small, frequent releases</li>
                  </ul>
                </div>
              </figure>
              <h2 className="post-h" id="agile-s2">
                Why the framework isn't enough
              </h2>
              <p className="body-long">
                Agile is often adopted as a set of ceremonies. Teams learn the meetings but keep the
                old way of deciding what to build: a stakeholder has an idea, the team builds it,
                and it goes to market. The ceremonies change. The thinking doesn't.
              </p>
              <p className="body-long">
                Marty Cagan's product operating model, set out in his book <em>Transformed</em>,
                describes what has to change underneath. Teams are given problems to solve rather
                than features to build. Product, design and engineering work together from discovery
                to delivery. Leaders set a clear strategy and objectives, then trust teams to find
                the best way to reach them. It is a different way of working, not a new set of
                meetings.
              </p>
              <blockquote className="pull">
                You can't install a culture. You build it, through who you hire, what you prioritise
                and what you reward.
              </blockquote>
              <h2 className="post-h" id="agile-s3">
                What I recommend
              </h2>
              <ol className="steps-list">
                <li>
                  <strong>Make it a leadership decision.</strong> If leaders don't change how they
                  set priorities, nothing else will.
                </li>
                <li>
                  <strong>Hire and train the right people.</strong> Product management is a distinct
                  skill. Put trained product managers in product roles.
                </li>
                <li>
                  <strong>Set a clear strategy and objectives.</strong> Tell each team what to focus
                  on at each point in time, and what to leave alone.
                </li>
                <li>
                  <strong>Pair each product manager with a strong lead engineer.</strong> Together
                  they decide what is valuable and what is feasible.
                </li>
                <li>
                  <strong>Put the pipeline in place.</strong> Continuous integration and delivery
                  lets teams ship small pieces safely and often.
                </li>
                <li>
                  <strong>Talk to customers continuously.</strong> Test ideas early, and let their
                  feedback change the plan.
                </li>
              </ol>
              <h2 className="post-h" id="agile-s4">
                What this looked like in practice
              </h2>
              <p className="body-long">
                At OPEX and RegTech365, we set quarterly objectives with business leadership and
                reported progress weekly. Releases moved through development, staging, QA and
                security testing before production. When our technology no longer matched our team's
                strengths, we rebuilt the platform, and the redesigned application took about two
                weeks against a projection of three to four months. None of that came from a
                framework. It came from deciding how we wanted to work, and then building the habits
                and tools to support it.
              </p>
              <p className="body-long">
                Agile isn't something you install. It's something you become.
              </p>
            </article>
            <PostRail
              post={2}
              heads={[
                { id: "agile-s1", text: "What it looks like when the culture is missing" },
                { id: "agile-s2", text: "Why the framework isn't enough" },
                { id: "agile-s3", text: "What I recommend" },
                { id: "agile-s4", text: "What this looked like in practice" },
              ]}
            />
          </div>
          <PostFoot me={2} />
        </div>
      </section>
    </div>
  );
}
