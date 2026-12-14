import Link from "next/link";

export default function NotFound() {
  return (
    <div className="section">
      <div className="wrap narrow section-head center">
        <p className="eyebrow">Page not found</p>
        <h1>That page has moved.</h1>
        <p className="lead">Let&apos;s get you back on track.</p>
        <div className="actions" style={{ justifyContent: "center" }}>
          <Link className="btn btn-primary" href="/">Home</Link>
          <Link className="btn btn-ghost" href="/areas">Areas covered</Link>
          <Link className="btn btn-ghost" href="/contact">Contact</Link>
        </div>
      </div>
    </div>
  );
}
