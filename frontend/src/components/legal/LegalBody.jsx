"use client";

import Link from "next/link";
import { Fragment } from "react";

import { useCms } from "@/components/cms/useCms";
import { legalPages } from "@/lib/blocks/legal";

/* /privacy, /terms, /cookies: one block per page ("legal-<page>", lib/blocks/legal.js). `email` is the contact
   email from Settings → Contact (read by the server page); without one the "Contact: …" sentence is left out (R27). */
export default function LegalBody({ page, email }) {
  const { name, label, defaults } = legalPages[page];
  const { data, hidden, E, editButton } = useCms(name, defaults, { label });
  if (hidden) return null;
  return (
    <>
      {editButton}
      {data.sections.map((section, s) => (
        <section key={s} className="section">
          <div className="wrap narrow prose">
            {s === 0 ? (
              <>
                <h1><E.Text path="title" /></h1>
                <p className="notice" style={{ marginTop: "1.5rem" }}><E.Text path="notice" multiline /></p>
              </>
            ) : null}
            {(section.parts || []).map((part, j) => {
              const base = `sections.${s}.parts.${j}`;
              const paras = part.paras || [];
              return (
                <Fragment key={j}>
                  <h2><E.Text path={`${base}.heading`} /><E.Item path={`sections.${s}.parts`} index={j} /></h2>
                  {paras.map((_, k) => (
                    <p key={k}>
                      <E.Text path={`${base}.paras.${k}`} multiline />
                      {k === paras.length - 1 && part.contact && email ? <> <E.Text path={`${base}.contact`} /> {email}.</> : null}
                      {k === paras.length - 1 && part.moreLink ? <> <E.Text path={`${base}.more`} /> <Link href={part.moreHref}><E.Text path={`${base}.moreLink`} /><E.Link path={`${base}.moreHref`} /></Link>.</> : null}
                      <E.Item path={`${base}.paras`} index={k} />
                    </p>
                  ))}
                  <E.Add path={`${base}.paras`} label="Add paragraph" />
                </Fragment>
              );
            })}
            <E.Add path={`sections.${s}.parts`} label="Add heading" />
          </div>
          <E.Item path="sections" index={s} />
        </section>
      ))}
      <E.Add path="sections" label="Add section" />
    </>
  );
}
