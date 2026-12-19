"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ROUTES } from "@/lib/routes";

const NAV: [string, string][] = [
  ["work", "Work"],
  ["notes", "Field Notes"],
  ["about", "About"],
  ["coaching", "Coaching"],
  ["contact", "Contact"],
];

/** Which main section a page belongs to, for highlighting the menu. */
function sectionOf(path: string) {
  const match = Object.values(ROUTES).find((r) => r.path === path);
  return match?.nav ?? null;
}

function toggleTheme() {
  const root = document.documentElement;
  const dark = root.dataset.theme
    ? root.dataset.theme === "dark"
    : matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = dark ? "light" : "dark";
  try {
    localStorage.setItem("ea-theme", root.dataset.theme);
  } catch {}
}

export default function Header() {
  const path = usePathname();
  const current = sectionOf(path);
  const [open, setOpen] = useState(false);

  // close the menu whenever the page changes
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const navLink = (key: string, label: string, className: string, extra?: React.ReactNode) => (
    <Link
      key={key}
      className={className}
      href={ROUTES[key as keyof typeof ROUTES].path}
      aria-current={current === key ? "page" : undefined}
    >
      {label}
      {extra}
    </Link>
  );

  return (
    <>
      <header className="site-header">
        <div className="wrap">
          <Link className="wordmark" href="/">
            Emmanuel Adedeji
          </Link>
          <div className="hdr-right">
            <nav className="nav" aria-label="Main">
              {NAV.map(([k, l]) => navLink(k, l, "navlink"))}
            </nav>
            <button
              className="icon-btn"
              aria-label="Switch light or dark theme"
              title="Switch theme"
              onClick={toggleTheme}
            >
              <svg viewBox="0 0 20 20" fill="none">
                <circle cx="10" cy="10" r="7.25" stroke="currentColor" strokeWidth="1.5" />
                <path d="M10 2.75a7.25 7.25 0 0 1 0 14.5z" fill="currentColor" />
              </svg>
            </button>
            <button
              className="icon-btn only-mobile"
              aria-label="Open menu"
              aria-expanded={open}
              onClick={() => setOpen(true)}
            >
              <svg viewBox="0 0 20 20" fill="none">
                <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
            <Link className="btn btn-primary btn-sm hdr-cv" href={ROUTES.cv.path}>
              <span className="long">Download CV</span>
              <span className="short">CV</span>
            </Link>
          </div>
        </div>
      </header>

      <div className="menu" hidden={!open}>
        <div className="menu-top">
          <span className="wordmark">Emmanuel Adedeji</span>
          <button className="icon-btn" aria-label="Close menu" onClick={() => setOpen(false)}>
            <svg viewBox="0 0 20 20" fill="none">
              <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
        </div>
        {NAV.map(([k, l], i) =>
          navLink(
            k,
            l,
            "big",
            <>
              {" "}
              <span className="num">§ 0{i + 1}</span>
            </>,
          ),
        )}
        <div className="actions" style={{ marginTop: 24 }}>
          <Link className="btn btn-primary" href={ROUTES.cv.path}>
            Download CV
          </Link>
          <Link className="btn btn-secondary" href={ROUTES.contact.path}>
            Get in touch
          </Link>
        </div>
      </div>
    </>
  );
}
