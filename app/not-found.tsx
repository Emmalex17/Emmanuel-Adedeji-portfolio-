import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page">
      <section className="sec">
        <div className="wrap" style={{ display: "grid", gap: 16, justifyItems: "start" }}>
          <p className="meta">404</p>
          <h1 className="d-l">This page isn&apos;t here.</h1>
          <p className="summary">
            It may have moved when the site changed address. Try the work or the writing instead.
          </p>
          <div className="actions">
            <Link className="btn btn-primary" href="/work">
              See the work
            </Link>
            <Link className="btn btn-secondary" href="/notes">
              Read Field Notes
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
