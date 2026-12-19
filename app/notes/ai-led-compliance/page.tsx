import type { Metadata } from "next";
import { shareImage } from "@/lib/site";
import Link from "next/link";
import PostRail from "@/components/PostRail";
import { NoteArt } from "@/components/Figures";
import { PostFoot } from "@/components/Posts";
import { ASSETS } from "@/lib/content";
import { href } from "@/lib/routes";

export const metadata: Metadata = {
  title: "AI in compliance",
  description:
    "Regulated organisations are cautious about AI, and they have reason to be. They worry about wrong answers, about sensitive data, and about what a…",
  alternates: { canonical: "/notes/ai-led-compliance" },
  openGraph: {
    title: "AI in compliance",
    description:
      "Regulated organisations are cautious about AI, and they have reason to be. They worry about wrong answers, about sensitive data, and about what a…",
    url: "/notes/ai-led-compliance",
    images: [shareImage("ai-led-compliance")],
  },
  twitter: { card: "summary_large_image", images: [shareImage("ai-led-compliance")] },
};

export default function Page() {
  return (
    <div className="page" data-page="post-ai">
      <section>
        <div className="wrap post-head">
          <Link className="btn-link" style={{ justifySelf: "start" }} href={href("notes")}>
            ← Field Notes
          </Link>
          <p className="eyebrow">AI in compliance · 6 min read</p>
          <h1 className="d-l">
            AI won't replace your compliance team. It will show them where to look.
          </h1>
          <p className="h2 take-hl">
            <mark className="hl">
              AI does the searching. Your compliance team does the judging.
            </mark>
          </p>
          <p className="meta">By Emmanuel Adedeji · December 2026</p>
        </div>
      </section>
      <section>
        <div className="wrap">
          <NoteArt name="ai" as="figure" className="note-hero" />
          <div className="post-body">
            <article className="article">
              <p className="body-long">
                Regulated organisations are cautious about AI, and they have reason to be. They
                worry about wrong answers, about sensitive data, and about what a regulator will
                think. So many stick with what they know: compliance done by hand, one document and
                one circular at a time.
              </p>
              <p className="body-long">
                Having built AI into a compliance platform used by hundreds of organisations, I
                think that caution is aimed at the wrong thing. The risk isn't using AI in
                compliance. It's using it badly, or not using it at all while the volume of
                regulation keeps growing.
              </p>
              <h2 className="post-h" id="ai-s1">
                What manual compliance really costs
              </h2>
              <p className="body-long">
                Picture a compliance team's week. Read every new circular and decide whether it
                applies. Compare policies line by line against what regulators expect. Track
                deadlines in a spreadsheet. Work out which risks are covered and which aren't. It is
                slow, it depends on a few experienced people, and gaps that could be spotted early
                are often found weeks or months later, sometimes by an auditor.
              </p>
              <h2 className="post-h" id="ai-s2">
                What AI can do in compliance today
              </h2>
              <p className="body-long">
                These aren't predictions. They are capabilities we built into RegTech365, and they
                are live:
              </p>
              <ul className="results">
                <li>
                  <strong>Find gaps in your documents.</strong> Upload a policy and AI assesses it
                  against compliance expectations, flagging what's missing or weak.
                </li>
                <li>
                  <strong>Tell you which circulars matter.</strong> AI reads new regulatory
                  circulars and shows which are critical for your type of institution, based on what
                  it learned about you at onboarding.
                </li>
                <li>
                  <strong>Flag critical deadlines,</strong> so nothing slips between the circular
                  and the fix.
                </li>
                <li>
                  <strong>Recommend frameworks</strong> your organisation should implement, and{" "}
                  <strong>training</strong> your people should take.
                </li>
                <li>
                  <strong>Spot gaps in your processes and risks,</strong> including risks you
                  haven't recorded yet, and recommend controls.
                </li>
                <li>
                  <strong>Speed up audits.</strong> AI drafts audit questions and preliminary
                  assessments. On our platform, audits fell from three to six months to about two to
                  three days.
                </li>
              </ul>
              <figure
                className="compare"
                aria-label="What AI does compared with what people decide"
              >
                <div className="pro">
                  <p className="meta">AI does</p>
                  <ul>
                    <li>Reads every circular</li>
                    <li>Compares documents against requirements</li>
                    <li>Flags gaps, risks and deadlines</li>
                    <li>Drafts questions and assessments</li>
                    <li>Recommends controls and training</li>
                  </ul>
                </div>
                <div>
                  <p className="meta">People decide</p>
                  <ul>
                    <li>Which risks are real</li>
                    <li>What goes into the register</li>
                    <li>Final audit judgement</li>
                    <li>How to fix each gap</li>
                    <li>What to tell the regulator</li>
                  </ul>
                </div>
              </figure>
              <h2 className="post-h" id="ai-s3">
                What AI should not do
              </h2>
              <p className="body-long">
                AI should not make the final call. In everything we built, people kept the decision.
                Auditors review AI-drafted assessments and keep final judgement. When the system
                identifies a risk, it suggests it for the team to approve; it doesn't silently add
                it. That isn't a limitation. It's what makes the output trustworthy enough to use.
              </p>
              <figure className="shot">
                <img
                  alt="Reg AI assistant answering a regulatory deadline question with its sources cited"
                  src={ASSETS.shot_regai}
                />
                <figcaption>
                  Reg AI answers with its sources, and reminds people to check them. Concept I led;
                  designed by the RegTech365 design team. Sample data.
                </figcaption>
              </figure>
              <h2 className="post-h" id="ai-s4">
                Making AI trustworthy in a regulated setting
              </h2>
              <p className="body-long">
                Three things matter most. First, <strong>context</strong>: AI is only as good as the
                knowledge it works from, so we defined carefully what it should know, what documents
                it receives and what a good answer looks like. Second, <strong>testing</strong>: AI
                features go through the same staging, QA and security testing as everything else
                before release. Third, <strong>human review</strong>, every time the stakes are
                high.
              </p>
              <blockquote className="pull">
                The question isn't whether AI can be trusted with compliance. It's whether your
                process for using it can.
              </blockquote>
              <h2 className="post-h" id="ai-s5">
                How to start
              </h2>
              <ol className="steps-list">
                <li>
                  <strong>Pick one painful, repetitive task,</strong> such as screening new
                  circulars or reviewing policies.
                </li>
                <li>
                  <strong>Keep a person in the loop</strong> for every decision that matters.
                </li>
                <li>
                  <strong>Measure before and after,</strong> in time saved and gaps found.
                </li>
                <li>
                  <strong>Expand only when it has earned trust.</strong>
                </li>
              </ol>
              <p className="body-long">
                AI won't replace your compliance team. It will give them back the time they spend
                searching, so they can spend it on what only they can do.
              </p>
            </article>
            <PostRail
              post={1}
              heads={[
                { id: "ai-s1", text: "What manual compliance really costs" },
                { id: "ai-s2", text: "What AI can do in compliance today" },
                { id: "ai-s3", text: "What AI should not do" },
                { id: "ai-s4", text: "Making AI trustworthy in a regulated setting" },
                { id: "ai-s5", text: "How to start" },
              ]}
            />
          </div>
          <PostFoot me={1} />
        </div>
      </section>
    </div>
  );
}
