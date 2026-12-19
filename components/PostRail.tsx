"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { CASES, POSTS } from "@/lib/content";
import { ROUTES } from "@/lib/routes";

/** Side panel on each post (desktop only): section links, related case studies, CV. */
export default function PostRail({
  post,
  heads,
}: {
  post: number;
  heads: { id: string; text: string }[];
}) {
  const p = POSTS[post];
  const cases = p.cs.map((h) => CASES.find((c) => c.href === h)!).filter(Boolean);
  const [current, setCurrent] = useState<string | null>(null);

  // highlight the section being read
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id)),
      { rootMargin: "-90px 0px -65% 0px" },
    );
    heads.forEach((h) => {
      const el = document.getElementById(h.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [heads]);

  return (
    <aside className="post-rail" aria-label="On this page and related work">
      <div className="rail-block">
        <p className="meta">On this page</p>
        <ol className="rail-toc">
          {heads.map((h) => (
            <li key={h.id}>
              <button
                type="button"
                aria-current={current === h.id ? "true" : undefined}
                onClick={() =>
                  document.getElementById(h.id)?.scrollIntoView({ behavior: "smooth" })
                }
              >
                {h.text}
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div className="rail-block">
        <p className="meta">From the work</p>
        {cases.map((c) => (
          <Link className="rail-case" href={c.href} key={c.href}>
            <span>{c.t}</span>
            <span className="more">Read the case study →</span>
          </Link>
        ))}
      </div>
      <Link className="btn btn-secondary" href={ROUTES.cv.path} style={{ justifySelf: "start" }}>
        Download CV
      </Link>
    </aside>
  );
}
