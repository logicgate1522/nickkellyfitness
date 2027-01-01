import SectionCta from "./SectionCta";

// A direct answer to the question people actually type, short enough to be quoted. Every word comes from the
// calling block as editable nodes (<E.Text …/>).
export function Answer({ q, children, ctaText, ctaLabel }) {
  return (
    <section className="tr-answer">
      <div className="wrap">
        <div>
          <h2>{q}</h2>
          <p>{children}</p>
          <SectionCta text={ctaText} label={ctaLabel} />
        </div>
      </div>
    </section>
  );
}

export { default as Credentials } from "./blocks/Credentials";
