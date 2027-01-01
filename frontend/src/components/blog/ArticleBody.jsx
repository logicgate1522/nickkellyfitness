"use client";

import { useMemo } from "react";

import CtaAside from "@/components/blog/CtaAside";
import Rail from "@/components/blog/Rail";
import SectionCta from "@/components/SectionCta";
import { ARTICLE_TEXT as T } from "@/lib/blocks/articles";

/* The body of a CMS blog post that is still a draft (components/cms/DraftPreview.jsx), in the live article's
   design: contents rail, each section as its heading and paragraphs (and points), the booking card. `article` is
   the kit's shape (lib/blog.js postToArticle). */
export default function ArticleBody({ article }) {
  const body = useMemo(() => article.body || [], [article.body]);
  const ids = useMemo(() => body.map((s) => s.id), [body]);
  const last = body.length - 1;
  return (
    <article className="kba-body">
      <div className="wrap kba-grid">
        <Rail ids={ids} heading={(i) => body[i]?.heading} title={T.railTitle} ask={T.railAsk} cta={T.cta} />
        <div className="kba-text">
          {article.goodToKnow ? <div className="kba-quick"><h2>{T.answerTitle}</h2><p>{article.goodToKnow}</p></div> : null}
          {body.map((s, i) => (
            <section key={i} id={s.id} className="kba-part kbl-ch" data-flip={i % 2 ? "" : undefined}>
              <h2>{s.heading}</h2>
              {s.eyebrow ? <p className="kbl-lead">{s.eyebrow}</p> : null}
              {(s.text || []).map((t, k) => <div key={k} className="kbl-pg"><p className={k === 0 ? "kbl-first" : undefined}>{t}</p></div>)}
              {s.bullets?.length ? (
                <ul className="kbl-points">
                  {s.bullets.map((b, n) => <li key={n}><i aria-hidden="true">{n + 1}</i><b>{b}</b></li>)}
                </ul>
              ) : null}
              <SectionCta text={i === last ? T.lastChapterCta : T.chapterCta} label={T.cta} />
            </section>
          ))}
          <p className="kba-note">{T.note}</p>
        </div>
        <CtaAside
          service={article.title}
          image={T.sideImage}
          imageAlt={T.sideImageAlt}
          kicker={T.sideKicker}
          title={T.sideTitle}
          titleEm={T.sideTitleEm}
          points={T.sidePoints}
          cta={T.cta}
        />
      </div>
    </article>
  );
}
