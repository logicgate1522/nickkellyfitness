import Link from "next/link";
import { EnquireButton } from "../Enquiry";
import Icon from "../Icon";

// Presentational pieces shared by the area pages (and the client stories page). They hold no words of their own:
// the calling block passes its editable nodes (<E.Text path="…" />).

// `items` = [[name, href], …]; `home` = the first crumb's words.
export function Crumbs({ items, home = "Home" }) {
  return (
    <nav className="ar-crumbs" aria-label="Breadcrumb">
      <ol>
        <li><Link href="/">{home}</Link></li>
        {items.map(([name, href], i) => <li key={i}>{i === items.length - 1 ? <span aria-current="page">{name}</span> : <Link href={href}>{name}</Link>}</li>)}
      </ol>
    </nav>
  );
}

export function Head({ kicker, title, children, mid, id }) {
  return (
    <div className={`ar-head${mid ? " ar-mid" : ""}`} data-a="up">
      <p className="ar-kicker">{kicker}</p>
      <h2 id={id}>{title}</h2>
      {children && <p className="ar-sub">{children}</p>}
    </div>
  );
}

// The hero's booking button: `label` is the block's own copy of the primary call to action.
export function HeroActions({ town, label }) {
  return (
    <div className="ar-actions">
      <EnquireButton className="x-btn x-btn-primary" train="home" town={town} service={`Home personal training in ${town}`}>{label} <Icon name="arrow" size={18} /></EnquireButton>
    </div>
  );
}

// An area block's crumbs as <Crumbs> items, every label edited in place. `data` = { ...data, E }.
export const crumbItems = (data) => (data.crumbs || []).map((c, i) => [<data.E.Text key={i} path={`crumbs.${i}.label`} />, c.href]);
