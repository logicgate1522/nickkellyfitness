import Image from "next/image";

// Hero animation for /blog: an article is read line by line, and each highlighted line raises a skill.
// Pure CSS and decorative, so it needs no client code.
const skills = [
  ["Strength", 86],
  ["Mobility", 22],
  ["Healthy ageing", 40],
  ["Mindset", 92],
];
const lines = [86, 100, 82, 96, 70, 58];

export default function HeroReading({ img }) {
  return (
    <div className="kh" aria-hidden="true">
      <div className="kh-page">
        <p className="kh-bar"><b>3 min read</b><i /></p>
        <div className="kh-body">
          <span className="kh-ph"><Image src={img} alt="" fill sizes="120px" /></span>
          <span className="kh-ls">
            {lines.map((w, n) => <span key={n} className="kh-l" style={{ "--w": `${w}%`, "--n": n }} />)}
          </span>
        </div>
      </div>
      <ul className="kh-skills">
        {skills.map(([name, lv], n) => (
          <li key={name} style={{ "--lv": lv / 100, "--n": n }}>
            <span>{name}<em>+</em></span>
            <i><u /></i>
          </li>
        ))}
      </ul>
    </div>
  );
}
