// One illustration per story, drawn only from what that client wrote. Decoration: the quote carries the meaning.
const n = (count) => Array.from({ length: count }, (_, i) => i);
const Art = ({ children }) => <svg viewBox="0 0 480 400" aria-hidden="true">{children}</svg>;

// Angela: from rock bottom upwards, 12kg lighter.
export function Climb() {
  const path = "M30 300 C 80 360 130 366 170 330 S 250 250 290 240 S 370 190 440 70";
  return (
    <>
      <p className="cs-count" aria-hidden="true"><b /><span>kg lost</span></p>
      <Art>
        <path className="cs-ground" d={`${path} L440 390 L30 390Z`} />
        <path className="cs-track" d={path} />
        <path className="cs-line cs-draw" d={path} pathLength="100" />
        {[[30, 300], [170, 330], [290, 240], [440, 70]].map(([x, y], i) => <circle key={x} className="cs-pop cs-dot" style={{ "--i": i }} cx={x} cy={y} r="11" />)}
        <g className="cs-wave-flag" transform="translate(440 70)"><path className="cs-pole" d="M0 0v-52" /><path className="cs-accent" d="M0-52l-44 13 44 13Z" /></g>
        <circle className="cs-runner" r="13" style={{ offsetPath: `path("${path}")` }} />
      </Art>
    </>
  );
}

// Simon: the gym comes to the door.
export function Delivery() {
  return (
    <Art>
      <path className="cs-track" d="M10 340h460" />
      <g className="cs-house"><path className="cs-fill" d="M250 190h180v150H250z" /><path className="cs-accent" d="M232 196l108-86 108 86z" /><path className="cs-dark cs-door" d="M318 250h46v90h-46z" /><path className="cs-lit" d="M268 228h32v32h-32zM382 228h32v32h-32z" /></g>
      {[<path key="d" d="M-14 0h28M-18-10v20M-26-6v12M18-10v20M26-6v12" />, <g key="k"><path d="M-9-10c-6-16 24-16 18 0" /><circle cy="4" r="15" /></g>, <g key="m"><rect x="-20" y="-10" width="36" height="20" rx="10" /><circle cx="12" r="10" /></g>].map((art, i) => (
        <g key={i} className="cs-kit" style={{ "--i": i }}><g className="cs-kit-art">{art}</g></g>
      ))}
      <g className="cs-van"><path className="cs-blue" d="M20 250h96l34 38h22v42H20z" /><path className="cs-fill" d="M106 260l26 28h-26z" />{[52, 138].map((x) => <g key={x} transform={`translate(${x} 330)`}><g className="cs-wheel"><circle className="cs-dark" r="18" /><path className="cs-spoke" d="M-9 0h18M0-9v18" /></g></g>)}</g>
    </Art>
  );
}

// Laura: calm, private, and a routine that repeats.
export function Calm() {
  return (
    <Art>
      {n(3).map((i) => <circle key={i} className="cs-breathe" style={{ "--i": i }} cx="240" cy="160" r="112" />)}
      <circle className="cs-fill" cx="240" cy="160" r="88" />
      <g className="cs-person"><circle className="cs-dark" cx="240" cy="116" r="17" /><path d="M240 138v48M240 150c-24 6-36 20-42 38M240 150c24 6 36 20 42 38M240 186c-20 20-48 24-60 12 12 30 56 30 60 8 4 22 48 22 60-8-12 12-40 8-60-12" /></g>
      {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
        <g key={i} transform={`translate(${60 + i * 60} 340)`}>
          <rect className="cs-day" x="-22" y="-28" width="44" height="56" rx="14" />
          <text y="-6">{d}</text>
          {i % 2 === 0 && <path className="cs-tick" style={{ "--i": i / 2 }} d="M-9 11l6 7 12-13" pathLength="100" />}
        </g>
      ))}
    </Art>
  );
}

// Brittany: structure first, confidence on top.
export function Build() {
  const blocks = [["", 60, 310, 360], ["Structure", 95, 240, 290], ["", 130, 170, 220], ["Confidence", 165, 100, 150]];
  return (
    <Art>
      <path className="cs-track" d="M20 376h440" />
      {blocks.map(([word, x, y, w], i) => (
        <g key={y} className="cs-block" style={{ "--i": i }}><rect className={i === 3 ? "cs-accent" : i % 2 ? "cs-blue" : "cs-fill"} x={x} y={y} width={w} height="62" rx="16" /><text className={i % 2 ? "cs-on" : undefined} x={x + w / 2} y={y + 39}>{word}</text></g>
      ))}
      <g className="cs-star" transform="translate(240 50)"><path className="cs-sun" d="M0-34l10 22 24 3-18 16 5 24L0 19l-21 12 5-24-18-16 24-3z" /></g>
    </Art>
  );
}
