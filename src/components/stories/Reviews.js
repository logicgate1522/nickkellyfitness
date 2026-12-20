import { site } from "@/lib/site";
import Icon from "../Icon";

// Word-for-word extracts from public Google reviews (collected 20 December 2026).
const reviews = [
  ["Julian Raby", "September 2025", "Nick has made a huge difference to my strength and general health. We work out twice a week and the improvements have been marked in a little over two months."],
  ["Jacqueline Murray", "February 2025", "I was nervous to get back into exercise but Nick has been thoroughly supportive."],
  ["Guy Langston", "November 2024", "Great trainer! Flexible options - trained both my wife and I in our barn. Lots of experience and a varied, fun training programme."],
  ["Louise Def", "April 2025", "Nick has been a really supportive and motivating trainer for me."],
  ["Amanda Lockyer", "November 2024", "Nick is an excellent trainer very knowledgeable and patient."],
  ["Chris Kelly", "February 2025", "Can't recommend Nick highly enough."],
  ["Mónika Dobor", "September 2025", "Nick is very professional and motivating personal trainer who always listen to my goals."],
  ["Paul Hansen", "November 2024", "Despite being nervous about getting a personal trainer, I found Nick to be an absolute professional, with empathy and understanding in regard to my own personal situation."],
  ["Pip Kalsi", "March 2025", "Nick was great at tailoring my sessions to support my goal. With the right mix of strength and cardio, each session was different and engaging."],
];

export default function Reviews() {
  const g = site.google;
  return (
    <section className="ar-sec gr" aria-labelledby="gr-h">
      <div className="wrap">
        <header className="gr-head">
          <p className="gr-score">{g.rating}</p>
          <div>
            <span className="gr-stars" role="img" aria-label="5 out of 5 stars">{[0, 1, 2, 3, 4].map((n) => <Icon key={n} name="star" size={22} />)}</span>
            <h2 id="gr-h">{g.count} reviews on <em>Google.</em></h2>
          </div>
          <a href={g.url} target="_blank" rel="noopener noreferrer">Read them all <Icon name="arrow" size={16} /></a>
        </header>
        <ul className="gr-wall">
          {reviews.map(([name, when, text]) => (
            <li key={name}>
              <blockquote><p>&ldquo;{text}&rdquo;</p></blockquote>
              <p><i aria-hidden="true">{name[0]}</i><span><b>{name}</b><small>Google review · {when}</small></span></p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
