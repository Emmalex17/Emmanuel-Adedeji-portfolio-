import type { Metadata } from "next";
import { shareImage } from "@/lib/site";
import Link from "next/link";
import { NoteArt } from "@/components/Figures";
import { PostList } from "@/components/Posts";
import { href } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Field Notes",
  description:
    "Writing on compliance as a business advantage, AI in regulated work, and how product teams actually work in Nigeria.",
  alternates: { canonical: "/notes" },
  openGraph: {
    title: "Field Notes",
    description:
      "Writing on compliance as a business advantage, AI in regulated work, and how product teams actually work in Nigeria.",
    url: "/notes",
    images: [shareImage()],
  },
  twitter: { card: "summary_large_image", images: [shareImage()] },
};

export default function Page() {
  return (
    <div className="page" data-page="notes">
      <section>
        <div className="wrap">
          <div className="intro">
            <p className="eyebrow">Field Notes</p>
            <h1 className="d-l">Notes from inside regulated products</h1>
            <p className="lede">
              Writing on compliance as a business advantage, AI in regulated work, and how product
              teams actually work in Nigeria.
            </p>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <Link
            className="featured"
            style={{ color: "var(--ink)", textDecoration: "none" }}
            href={href("post-teams")}
          >
            <div className="featured-text">
              <p className="meta">Latest · Product practice · 7 min read</p>
              <h2 className="d-l" style={{ fontSize: "clamp(30px, 5vw, 44px)", lineHeight: "1.1" }}>
                A room full of product managers is not a product team
              </h2>
              <p className="h3" style={{ fontWeight: "500" }}>
                <mark className="hl">Give the team a problem, not a feature list.</mark>
              </p>
              <p className="summary" style={{ maxWidth: "66ch" }}>
                Why a group of product managers isn't a product team, and what changes when
                cross-functional teams own problems and leaders serve them.
              </p>
              <span className="btn-link" style={{ justifySelf: "start" }}>
                Read the note →
              </span>
            </div>
            <NoteArt name="teams" className="featured-art" thumb />
          </Link>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <h2 className="h1" style={{ marginBottom: "24px" }}>
            All notes
          </h2>
          <PostList ids={[3, 0, 1, 2]} />
        </div>
      </section>
    </div>
  );
}
