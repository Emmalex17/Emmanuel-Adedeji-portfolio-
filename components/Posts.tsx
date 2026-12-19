import Link from "next/link";
import { ASSETS, POSTS, type Post } from "@/lib/content";
import { ROUTES } from "@/lib/routes";
import { NoteArt } from "./Figures";

/** One row in a Field Notes list. */
export function PostRow({ p }: { p: Post }) {
  return (
    <Link className="post" href={p.h}>
      <span className="date">Dec 2026</span>
      <div style={{ minWidth: 0 }}>
        <h3 className="h3">{p.t}</h3>
        <p className="take">{p.k}</p>
        <div className="pmeta">
          <span className="tag">{p.p}</span>
          <span>{p.r}</span>
        </div>
      </div>
      <span className="post-art" aria-hidden="true">
        <NoteArt name={p.n} as="span" thumb />
      </span>
    </Link>
  );
}

/** A list of posts by their position in POSTS, e.g. ids={[3, 0, 1]}. */
export function PostList({ ids }: { ids: number[] }) {
  return (
    <div>
      {ids.map((i) => (
        <PostRow p={POSTS[i]} key={POSTS[i].h} />
      ))}
    </div>
  );
}

/** Author box and "Keep reading" list at the end of each post (newest first, without the current post). */
export function PostFoot({ me }: { me: number }) {
  const others = POSTS.map((_, i) => POSTS.length - 1 - i).filter((i) => i !== me);
  return (
    <div className="postfoot">
      <div className="author">
        <img
          className="portrait"
          src={ASSETS.casual}
          alt="Emmanuel Adedeji in a RegTech365 t-shirt"
        />
        <div style={{ display: "grid", gap: 6, minWidth: 0 }}>
          <p className="h3">Emmanuel Adedeji</p>
          <p className="summary">
            Product leader for enterprise RegTech and AI, and former Head of Product at OPEX
            Consulting and RegTech365. Writes about compliance, AI and how product teams work.
          </p>
          <Link className="btn-link" href={ROUTES.about.path} style={{ justifySelf: "start" }}>
            More about me →
          </Link>
        </div>
      </div>
      <h2 className="h1" style={{ margin: "48px 0 16px" }}>
        Keep reading
      </h2>
      {others.map((i) => (
        <PostRow p={POSTS[i]} key={POSTS[i].h} />
      ))}
    </div>
  );
}
