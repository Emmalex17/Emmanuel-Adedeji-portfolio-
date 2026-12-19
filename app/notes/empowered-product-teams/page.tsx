import type { Metadata } from "next";
import { shareImage } from "@/lib/site";
import Link from "next/link";
import PostRail from "@/components/PostRail";
import { NoteArt } from "@/components/Figures";
import { PostFoot } from "@/components/Posts";
import { href } from "@/lib/routes";

export const metadata: Metadata = {
  title: "A room full of product managers is not a product team",
  description:
    'For a long time, I sat in a room that everyone called "the product team". It was full of product managers, about thirteen of us, spread across several…',
  alternates: { canonical: "/notes/empowered-product-teams" },
  openGraph: {
    title: "A room full of product managers is not a product team",
    description:
      'For a long time, I sat in a room that everyone called "the product team". It was full of product managers, about thirteen of us, spread across several…',
    url: "/notes/empowered-product-teams",
    images: [shareImage("empowered-product-teams")],
  },
  twitter: { card: "summary_large_image", images: [shareImage("empowered-product-teams")] },
};

export default function Page() {
  return (
    <div className="page" data-page="post-teams">
      <section>
        <div className="wrap post-head">
          <Link className="btn-link" style={{ justifySelf: "start" }} href={href("notes")}>
            ← Field Notes
          </Link>
          <p className="eyebrow">Product practice · 7 min read</p>
          <h1 className="d-l">A room full of product managers is not a product team</h1>
          <p className="h2 take-hl">
            <mark className="hl">Give the team a problem, not a feature list.</mark>
          </p>
          <p className="meta">By Emmanuel Adedeji · December 2026</p>
        </div>
      </section>
      <section>
        <div className="wrap">
          <NoteArt name="teams" as="figure" className="note-hero" />
          <div className="post-body">
            <article className="article">
              <p className="body-long">
                For a long time, I sat in a room that everyone called "the product team". It was
                full of product managers, about thirteen of us, spread across several products. Some
                products had two PMs, and it wasn't always clear who owned what. We were busy and
                capable, but a group of product managers, however good, doesn't build a product on
                its own.
              </p>
              <p className="body-long">
                In 2024 I attended the Product Management Masterclass by Silicon Valley Product
                Group at the Inspired Africa Conference, led by Marty Cagan and Christian Idiodi. It
                changed how I saw that room. The change in me was quiet at first. When I became Head
                of Product in 2025, I acted on it deliberately.
              </p>
              <h2 className="post-h" id="teams-s1">
                What a product team actually is
              </h2>
              <p className="body-long">
                A product team has every skill needed to solve the problem in front of it. At its
                core are a product manager, a product designer and engineers. The product lead and
                the engineering lead work as partners, not as a hand-off from one to the other.
                Around that core, the team brings in what the problem needs: data, marketing, and
                later perhaps an AI or data engineer. A team's makeup isn't fixed. As the product
                grows, you upgrade the team.
              </p>
              <p className="body-long">
                When I restructured, I gave each product manager their own product to own. Where a
                product had two PMs, one led and the other supported. Then I stepped back from
                handing down requirements. You own it, I told them. Bring your ideas, manage your
                team, and get the problem solved. One of those PMs led RegPort, which passed 200
                customers in about six months.
              </p>
              <figure
                className="compare"
                aria-label="A feature team compared with an empowered team"
              >
                <div>
                  <p className="meta">Feature team</p>
                  <ul>
                    <li>Given features and a deadline</li>
                    <li>Measured on what ships</li>
                    <li>Stakeholders decide</li>
                    <li>The PRD is the starting point</li>
                  </ul>
                </div>
                <div className="pro">
                  <p className="meta">Empowered team</p>
                  <ul>
                    <li>Given a problem and the context</li>
                    <li>Measured on outcomes</li>
                    <li>The team decides how</li>
                    <li>The PRD records what the team decided</li>
                  </ul>
                </div>
              </figure>
              <h2 className="post-h" id="teams-s2">
                Culture comes before the work
              </h2>
              <p className="body-long">
                Every team needs a clearly defined product culture from the start: what we value,
                how we work, where business input comes in, and where each hand-off happens. Without
                it, teams struggle with things that should be simple. Who talks to the customer?
                When does engineering get involved? Who decides?
              </p>
              <p className="body-long">
                Then comes the vision. Everyone on the team, including the person who joined last
                week, should be able to say what the product is for. Christian Idiodi puts the
                responsibility where it belongs: "leaders are responsible for the context, culture,
                and frameworks we apply."
              </p>
              <h2 className="post-h" id="teams-s3">
                Start with the customer, together
              </h2>
              <p className="body-long">
                The product manager, the designer and the engineers all need to understand the
                customer's pain, and they need to hear it together. That shared listening is what
                makes later conversations easy.
              </p>
              <p className="body-long">
                Many customers can share the same problem without feeling it the same way. So we
                speak to several of them. We aren't taking every word as the answer. We're listening
                for what they all keep returning to: the thing that's loud, even when it sounds
                quiet. That's where strategy comes from.
              </p>
              <p className="body-long">
                We learned this directly at RegTech365. We had been building audit management. Then,
                in 2024, a microfinance bank in Lagos told us plainly what they wanted: show us how
                compliance can benefit our business. That question changed how we thought. We
                stopped asking which framework to implement and started asking how compliance could
                give a business a stronger footing. The team owned that question, and the thinking
                behind it became RegComply ERIS, our Enterprise Risk Intelligence System.
              </p>
              <blockquote className="pull">
                Listen for the pain that's loud, even when it sounds quiet.
              </blockquote>
              <h2 className="post-h" id="teams-s4">
                The PRD is a record, not a starting point
              </h2>
              <p className="body-long">
                Many teams treat the product requirements document as the first step: a problem is
                spotted, so someone writes a PRD. The work that matters comes before it. Validate
                the problem, empathise with the customer, then discover together. Everyone brings
                their input, the team prototypes and tests with customers, and only then builds. The
                PRD captures what the team concluded:{" "}
                <em>we looked at this together, and this is what we decided.</em> It guides the
                team; it doesn't replace the thinking.
              </p>
              <h2 className="post-h" id="teams-s5">
                What "empowered" means day to day
              </h2>
              <p className="body-long">
                Marty Cagan, in <em>Empowered</em>, describes the purpose of team objectives as "to
                empower a team by: (a) giving them a problem to solve rather than a feature to
                build, and (b) ensuring they have the necessary strategic context to understand the
                why and make good decisions."
              </p>
              <p className="body-long">In practice, an empowered team:</p>
              <ul className="results">
                <li>has the basic resources it needs, so it isn't waiting on them;</li>
                <li>can make decisions without escalating every one;</li>
                <li>can experiment, and bring forward solutions nobody asked for;</li>
                <li>decides from customer input and analytics, not opinion;</li>
                <li>is measured on outcomes, not on features shipped.</li>
              </ul>
              <p className="body-long">
                Teams like this own the problem. When the customer's problem is solved, the business
                benefits: you see it in adoption and revenue, and the whole team learns from it.
              </p>
              <h2 className="post-h" id="teams-s6">
                Leaders who serve
              </h2>
              <p className="body-long">
                None of this means leaders step back. Leaders, CEOs and CTOs included, usually know
                the business better than anyone, and they carry its pressure. The shift is in how
                they use that knowledge: from giving answers to giving context, and from directing
                the team to partnering with it.
              </p>
              <p className="body-long">
                For me, this is the oldest idea in leadership. Jesus told his disciples that among
                the rulers of the world, those in authority "lord it over" others, "Not so with you.
                Instead, whoever wants to become great among you must be your servant" (Matthew
                20:25–26). The best leaders I've seen serve their teams. They create an environment
                where the team can do its best work, then trust it to deliver.
              </p>
              <blockquote className="pull">
                "Leadership is about recognizing that there's a greatness in everyone, and your job
                is to create an environment where that greatness can emerge."{" "}
                <span
                  className="meta"
                  style={{ display: "block", marginTop: "8px", fontStyle: "normal" }}
                >
                  Bill Campbell, quoted in Empowered
                </span>
              </blockquote>
              <h2 className="post-h" id="teams-s7">
                Where to start
              </h2>
              <ol className="steps-list">
                <li>
                  <strong>Define your product culture.</strong> Write down your values and how you
                  work, including hand-offs.
                </li>
                <li>
                  <strong>Make the vision clear,</strong> so anyone on the team can repeat it.
                </li>
                <li>
                  <strong>Give each team one product to own,</strong> with one product manager
                  clearly leading it.
                </li>
                <li>
                  <strong>Build the team around the problem.</strong> Bring in design, engineering
                  and whatever else the problem needs, and change the mix as it grows.
                </li>
                <li>
                  <strong>Hear the customer together</strong> before anyone writes a PRD.
                </li>
                <li>
                  <strong>Give problems, not feature lists,</strong> and judge the team on outcomes.
                </li>
              </ol>
              <p className="body-long">
                A product team isn't a room full of product managers. It's a group of people with
                every skill the problem needs, trusted to solve it.
              </p>
            </article>
            <PostRail
              post={3}
              heads={[
                { id: "teams-s1", text: "What a product team actually is" },
                { id: "teams-s2", text: "Culture comes before the work" },
                { id: "teams-s3", text: "Start with the customer, together" },
                { id: "teams-s4", text: "The PRD is a record, not a starting point" },
                { id: "teams-s5", text: 'What "empowered" means day to day' },
                { id: "teams-s6", text: "Leaders who serve" },
                { id: "teams-s7", text: "Where to start" },
              ]}
            />
          </div>
          <PostFoot me={3} />
        </div>
      </section>
    </div>
  );
}
