import type { Metadata } from "next";
import { shareImage } from "@/lib/site";
import Link from "next/link";
import PostRail from "@/components/PostRail";
import { NoteArt } from "@/components/Figures";
import { PostFoot } from "@/components/Posts";
import { href } from "@/lib/routes";

const TITLE = "One thing is needful: the power of prioritisation in product teams";
const DESCRIPTION =
  "Every software product company has more opportunities than people. The problem starts when an organisation treats all of them as compulsory.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/notes/one-thing-is-needful" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/notes/one-thing-is-needful",
    images: [shareImage("one-thing-is-needful")],
  },
  twitter: { card: "summary_large_image", images: [shareImage("one-thing-is-needful")] },
};

export default function Page() {
  return (
    <div className="page" data-page="post-focus">
      <section>
        <div className="wrap post-head">
          <Link className="btn-link" style={{ justifySelf: "start" }} href={href("notes")}>
            ← Field Notes
          </Link>
          <p className="eyebrow">Product practice · 7 min read</p>
          <h1 className="d-l">
            One thing is needful: the power of prioritisation in product teams
          </h1>
          <p className="h2 take-hl">
            <mark className="hl">If everything is a priority, nothing is.</mark>
          </p>
          <p className="meta">By Emmanuel Adedeji · December 2026</p>
        </div>
      </section>
      <section>
        <div className="wrap">
          <NoteArt name="focus" as="figure" className="note-hero" />
          <div className="post-body">
            <article className="article">
              <p className="body-long">
                Every software product company I&apos;ve worked with has had the same happy problem:
                more opportunities than people. A product can grow in many directions, customers
                keep asking for more, and new business opportunities keep appearing. None of that is
                the problem. The problem starts when an organisation treats all of it as compulsory.
              </p>

              <h2 className="post-h" id="focus-s1">
                When everything is compulsory
              </h2>
              <p className="body-long">
                When every opportunity is marked &quot;must do&quot; and every item is &quot;high
                priority&quot;, product managers lose sight of what they&apos;re pursuing. So do
                their teams. What are we doing now? Why this, and not the other thing? What does
                success look like? People end up working on different things at the same time, no
                single piece of work gets enough attention to show its value, and the team stops
                performing at its best.
              </p>
              <p className="body-long">
                I learned this the hard way. At one point, a lean team I led started with three or
                four promising opportunities. Within a short time they had become eight objectives,
                spread across several products: some shared between products, some entirely new.
                Every one of them was marked important, and we decided to pursue them all at once.
              </p>
              <p className="body-long">
                We made progress on many of them and finished very few. None got the attention, the
                people or the time it needed to succeed, and opportunities that a focused team could
                have won slipped away. It made one thing very clear to me: prioritisation isn&apos;t
                an administrative exercise. It decides whether anything gets done at all.
              </p>
              <figure
                className="compare"
                aria-label="Everything being a priority compared with one clear objective"
              >
                <div>
                  <p className="meta">Everything is a priority</p>
                  <ul>
                    <li>Many objectives at once</li>
                    <li>People split across them</li>
                    <li>Progress everywhere, finished nowhere</li>
                    <li>Opportunities slip away</li>
                  </ul>
                </div>
                <div className="pro">
                  <p className="meta">One clear objective</p>
                  <ul>
                    <li>The team knows what and why</li>
                    <li>Full attention and resources</li>
                    <li>Finished, then the next</li>
                    <li>Faster results</li>
                  </ul>
                </div>
              </figure>

              <h2 className="post-h" id="focus-s2">
                Priority was meant to be singular
              </h2>
              <p className="body-long">
                Greg McKeown points out in <em>Essentialism</em> that the word itself was never
                meant to be plural: &quot;The word priority came into the English language in the
                1400s. It was singular. It meant the very first or prior thing. It stayed singular
                for the next five hundred years. Only in the 1900s did we pluralize the term and
                start talking about priorities.&quot;
              </p>
              <p className="body-long">
                Marty Cagan sees the same pattern in product organisations. In <em>Empowered</em>,
                he writes: &quot;The sheer number of things they believe are critically important,
                and that need to happen this quarter, or this year, are often an order of magnitude
                too many. I mean that literally. Instead of 2–3 truly important things, they have at
                least 20–30.&quot; A line often attributed to Jim Collins puts it more bluntly:
                &quot;If you have more than three priorities, you don&apos;t have any.&quot;
              </p>

              <h2 className="post-h" id="focus-s3">
                Frameworks rank lists; focus is a decision
              </h2>
              <p className="body-long">
                When teams feel overwhelmed, they often reach for a framework: MoSCoW, RICE, a
                scoring sheet. These are useful. They help rank a list. But they don&apos;t create
                focus on their own. The team still has to decide, together, what matters most right
                now.
              </p>
              <p className="body-long">
                The question I find most useful is simple:{" "}
                <strong>
                  which one thing, if we finish it, brings us closest to the revenue and outcomes
                  we&apos;re aiming for?
                </strong>{" "}
                Product strategy, as Marty Cagan frames it, is about identifying the critical
                problems that take you towards your vision and pay the bills along the way. Answer
                that question as a team, commit to it, get it done, then move to the next.
              </p>
              <blockquote className="pull">If everything is a priority, nothing is.</blockquote>

              <h2 className="post-h" id="focus-s4">
                One team, one objective
              </h2>
              <p className="body-long">
                There&apos;s a fear that a team given one thing to focus on will relax and take its
                time. My experience is the opposite. An empowered team with a clear focus moves
                faster.
              </p>
              <p className="body-long">
                I&apos;ve seen this too. When we set out to take a product beyond its original
                scope, the objective was clearly defined, and the team understood exactly what was
                needed. They pursued it and got there. On another occasion, a team was given one
                product and one problem to solve, and nothing else. They weren&apos;t distracted by
                anything. They shipped a first version within weeks, and the first two versions
                together took under two months to reach the market.
              </p>
              <p className="body-long">
                This is where OKRs earn their place: a clear business objective, a clear product
                objective, and key results that show when you&apos;ve arrived. When everyone knows
                the objective, everyone can bring their contribution, in the shortest possible time.
              </p>
              <p className="body-long">
                Steve Jobs said it at Apple&apos;s developer conference in 1997: &quot;You think,
                &apos;Well, focusing is saying yes.&apos; No, focusing is about saying no.&quot;
                Years later he described focus as &quot;saying no to the hundred other good
                ideas.&quot;
              </p>

              <h2 className="post-h" id="focus-s5">
                When two things truly matter, resource both deliberately
              </h2>
              <p className="body-long">
                Sometimes two or three opportunities really are critical at the same time. Then the
                answer isn&apos;t to stretch one team across all of them. It&apos;s to resource
                deliberately: more people, and a dedicated team for each opportunity, so each team
                knows exactly what it&apos;s focusing on. That&apos;s a real investment decision,
                and the business needs to make it on purpose.
              </p>
              <p className="body-long">
                I won&apos;t pretend this is easy from the inside. As a senior product manager or
                head of product, you&apos;re always juggling several things at once. But it becomes
                far more manageable when there&apos;s a clear objective, a clear focus, and everyone
                knows what we&apos;re pursuing.
              </p>

              <h2 className="post-h" id="focus-s6">
                &quot;One thing is needful&quot;
              </h2>
              <p className="body-long">
                I often draw on scripture to explain ideas like this one. In Luke 10, Martha is busy
                with many things while her sister Mary sits listening to Jesus. When Martha
                complains, Jesus answers her: &quot;Martha, Martha, you are worried and troubled
                about many things. But one thing is needed, and Mary has chosen that good part,
                which will not be taken away from her.&quot; (Luke 10:41–42)
              </p>
              <p className="body-long">
                One thing is always needful. Spotting that one thing, for your team and for this
                moment, is the work.
              </p>
              <p className="body-long">
                I also notice how Jesus moved through his ministry: one place, one purpose at a
                time, finishing his work there before moving on. When he met the Samaritan woman at
                the well, his disciples came back urging him to eat. He didn&apos;t try to do both.
                He told them, &quot;My meat is to do the will of him that sent me, and to finish his
                work&quot; (John 4:34). His focus was clear, and he didn&apos;t let it be divided.
              </p>

              <h2 className="post-h" id="focus-s7">
                Where to start
              </h2>
              <p className="body-long">
                For African tech businesses, from startups to the technology teams inside banks,
                here&apos;s what I&apos;d suggest:
              </p>
              <ol className="steps-list">
                <li>
                  <strong>List every opportunity, then choose one.</strong> Ask which single
                  objective brings you closest to the revenue and outcomes you need right now.
                </li>
                <li>
                  <strong>Decide it together.</strong> Use frameworks to rank the list, but make the
                  final call as a team, so everyone understands why.
                </li>
                <li>
                  <strong>Write it as an OKR:</strong> a clear objective and key results everyone
                  can see.
                </li>
                <li>
                  <strong>Say no, or &quot;not yet&quot;, to the rest,</strong> and tell people when
                  you&apos;ll revisit them.
                </li>
                <li>
                  <strong>Finish, then move on.</strong> Strategy isn&apos;t putting many things on
                  your plate. It&apos;s getting the right thing done first.
                </li>
                <li>
                  <strong>If two things truly matter, resource both deliberately,</strong> with a
                  dedicated team for each.
                </li>
              </ol>
              <p className="body-long">
                One thing is needful. Find it, focus on it, finish it, then find the next one.
              </p>
            </article>
            <PostRail
              post={4}
              heads={[
                { id: "focus-s1", text: "When everything is compulsory" },
                { id: "focus-s2", text: "Priority was meant to be singular" },
                { id: "focus-s3", text: "Frameworks rank lists; focus is a decision" },
                { id: "focus-s4", text: "One team, one objective" },
                {
                  id: "focus-s5",
                  text: "When two things truly matter, resource both deliberately",
                },
                { id: "focus-s6", text: '"One thing is needful"' },
                { id: "focus-s7", text: "Where to start" },
              ]}
            />
          </div>
          <PostFoot me={4} />
        </div>
      </section>
    </div>
  );
}
