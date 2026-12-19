// The animated scenes that live in the space between (or beside) the two halves of a section.
// Each one is used exactly once. They are decoration only: hidden from assistive tech, CSS-driven,
// and laid out by bridges.css.
import Image from "next/image";
import Icon from "../Icon";

const n = (count) => Array.from({ length: count }, (_, i) => i);

function Scene({ name, box = "0 0 160 520", children, className = "" }) {
  return (
    <div className={`br br-${name} ${className}`} aria-hidden="true">
      <svg viewBox={box}>{children}</svg>
    </div>
  );
}

/* ---------- /areas ---------- */
const flight = "M14 500 C 150 440, 10 330, 90 260 S 150 180, 70 130 S 60 60, 146 26";
export const PaperPlane = () => (
  <Scene name="plane">
    <path className="br-trail" d={flight} />
    {[[14, 500], [90, 260], [146, 26]].map(([x, y], i) => (
      <g key={y} transform={`translate(${x} ${y})`}><circle className="br-ping" r="12" style={{ "--i": i }} /><circle className="br-fill-cta" r="6" /></g>
    ))}
    <g className="br-fly" style={{ offsetPath: `path("${flight}")` }}><path d="M18 0L-14-13-6 0-14 13Z" /><path className="br-crease" d="M18 0H-6" /></g>
  </Scene>
);

export const Compass = () => (
  <span className="br-seal br-seal-compass" aria-hidden="true">
    <svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" /><g className="br-needle"><path className="br-fill-cta" d="M50 16l9 34H41z" /><path className="br-fill-white" d="M50 84l-9-34h18z" /></g><circle className="br-fill-navy" cx="50" cy="50" r="5" /></svg>
  </span>
);
export const Swell = () => (
  <span className="br-seal br-seal-swell" aria-hidden="true">
    <svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" /><circle className="br-fill-sun br-bob" cx="50" cy="36" r="10" />{n(3).map((i) => <path key={i} className="br-swell" style={{ "--i": i }} d={`M18 ${54 + i * 11}q8-8 16 0t16 0 16 0 16 0`} />)}</svg>
  </span>
);
export const Market = () => (
  <span className="br-seal br-seal-market" aria-hidden="true">
    <svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" /><path className="br-fill-white" d="M30 48h40v28H30z" /><path className="br-fill-cta" d="M24 50l26-22 26 22z" /><path className="br-fill-navy br-door" d="M44 58h12v18H44z" /><path className="br-flag br-fill-sun" d="M50 28V14l16 5-16 5" /></svg>
  </span>
);

export const Radar = () => (
  <Scene name="radar" box="0 0 200 420">
    {[30, 55, 80].map((r) => <circle key={r} className="br-faint" cx="100" cy="120" r={r} />)}
    <g className="br-sweep"><path d="M100 120L180 120A80 80 0 0 0 157 63Z" /></g>
    {[[140, 90], [62, 150], [112, 180], [70, 76]].map(([x, y], i) => <circle key={x} className="br-blip" style={{ "--i": i }} cx={x} cy={y} r="6" />)}
    <path className="br-mast" d="M100 120L66 390M100 120L134 390M77 300h46M87 225h26M77 300l36-75M123 300l-36-75" />
    <circle className="br-fill-cta br-beat" cx="100" cy="120" r="9" />
  </Scene>
);

const lane = "M100 410 C 10 340, 190 280, 100 210 S 30 90, 100 20";
export const Drive = () => (
  <Scene name="drive" box="0 0 200 420">
    <path className="br-road" d={lane} /><path className="br-lane" d={lane} />
    <g className="br-drive" style={{ offsetPath: `path("${lane}")` }}><rect className="br-fill-cta" x="-16" y="-9" width="32" height="18" rx="6" /><rect className="br-fill-white" x="4" y="-6" width="7" height="12" rx="2" /></g>
    {[[40, 300], [160, 230], [38, 120], [162, 70]].map(([x, y], i) => <g key={y} transform={`translate(${x} ${y})`}><g className="br-sway" style={{ "--i": i }}><path className="br-fill-green" d="M0-30l18 34h-36z" /><path d="M0 4v12" /></g></g>)}
  </Scene>
);

export const Finder = () => (
  <Scene name="finder" box="0 0 420 180">
    {[[50, 130], [130, 60], [210, 140], [290, 50], [370, 120]].map(([x, y], i) => (
      <g key={x} transform={`translate(${x} ${y})`}><g className="br-hop" style={{ "--i": i }}><path className="br-fill-blue" d="M0 0c-14-16-18-22-18-30a18 18 0 0 1 36 0c0 8-4 14-18 30z" /><circle className="br-fill-white" cy="-30" r="6" /></g></g>
    ))}
    <g className="br-lens"><circle cx="0" cy="0" r="34" /><path d="M25 25l24 24" /></g>
  </Scene>
);

export const CallMock = () => (
  <div className="br br-call" aria-hidden="true">
    <div className="br-screen">
      <Image src="/images/card-online.jpg" alt="" fill sizes="520px" />
      <span className="br-live">Live session</span>
      <span className="br-eq">{n(7).map((i) => <i key={i} style={{ "--i": i }} />)}</span>
    </div>
    {["Ready when you are", "Two more reps!", "Great work today"].map((t, i) => <p key={t} style={{ "--i": i }}>{t}</p>)}
  </div>
);

/* ---------- Axminster ---------- */
export const Footsteps = () => (
  <Scene name="steps">
    {n(10).map((i) => (
      <g key={i} transform={`translate(${70 + (i % 2) * 28 + Math.sin(i / 1.6) * 24} ${495 - i * 46}) rotate(${Math.cos(i / 1.6) * 16})`}>
        <g className="br-print" style={{ "--i": i }}><ellipse cy="-4" rx="8" ry="13" /><circle cy="16" r="6" /></g>
      </g>
    ))}
    <g transform="translate(96 34)"><circle className="br-ping" r="16" style={{ "--i": 0 }} /><circle className="br-fill-cta" r="10" /></g>
  </Scene>
);

export function Clock({ hour }) {
  return (
    <Scene name="clock" box="0 0 160 420">
      <path className="br-chain" d="M80 0v92" />
      <circle className="br-face" cx="80" cy="160" r="68" />
      {n(12).map((i) => <path key={i} d="M80 100v9" transform={`rotate(${i * 30} 80 160)`} />)}
      <path className="br-hand" d="M80 160v-36" style={{ rotate: `${hour * 30}deg` }} />
      <path className="br-hand br-min" d="M80 160v-54" style={{ rotate: `${hour * 360}deg` }} />
      <circle className="br-fill-cta" cx="80" cy="160" r="6" />
      <g className="br-pendulum"><path d="M80 228v120" /><circle className="br-fill-sun" cx="80" cy="362" r="20" /></g>
    </Scene>
  );
}

export const Cottage = () => (
  <Scene name="cottage" box="0 0 220 460">
    {n(3).map((i) => <circle key={i} className="br-smoke" style={{ "--i": i }} cx="145" cy="250" r="13" />)}
    <path className="br-fill-navy" d="M136 262h20v45h-20z" />
    <path className="br-fill-white" d="M45 330h130v100H45z" /><path className="br-fill-cta" d="M30 335l80-70 80 70z" />
    <path className="br-fill-blue" d="M95 375h30v55H95z" /><path className="br-window br-fill-sun" d="M58 355h24v24H58zM138 355h24v24h-24z" />
    <g className="br-sway" style={{ "--i": 1 }}><path d="M22 430v-60" /><circle className="br-fill-green" cx="22" cy="355" r="22" /></g>
    <path d="M0 430h220" />
  </Scene>
);

export const Windmill = () => (
  <Scene name="mill" box="0 0 220 460">
    {[[40, 90, 0], [120, 50, 1]].map(([x, y, i]) => <g key={i} className="br-cloud" style={{ "--i": i }}><path className="br-fill-white br-nostroke" d={`M${x} ${y}h70a16 16 0 0 0-10-28a24 24 0 0 0-44-2a16 16 0 0 0-16 30z`} /></g>)}
    <path className="br-fill-white" d="M80 430l14-230h32l14 230z" />
    <g className="br-blades">{[0, 90, 180, 270].map((a) => <path key={a} className="br-fill-blue" d="M110 200l-10-100h22z" transform={`rotate(${a} 110 200)`} />)}<circle className="br-fill-cta" cx="110" cy="200" r="10" /></g>
    <path d="M0 430h220" />
  </Scene>
);

export const Week = () => (
  <Scene name="week">
    {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
      <g key={i} transform={`translate(80 ${52 + i * 68})`}>
        {i < 6 && <path className="br-faint" d="M0 26v16" />}
        <g className="br-day" style={{ "--i": i }}>
          <rect x="-26" y="-26" width="52" height="52" rx="16" />
          <text y="6">{d}</text>
          {i % 2 === 0 && <g className="br-done"><circle className="br-fill-cta" cx="24" cy="-22" r="13" /><path className="br-tick" d="M18-22l4 4 8-8" /></g>}
        </g>
      </g>
    ))}
  </Scene>
);

export const Chatter = () => (
  <Scene name="chatter">
    {[["?", 60, 440], ["!", 105, 340], ["?", 52, 240], ["✓", 100, 140], ["?", 70, 50]].map(([mark, x, y], i) => (
      <g key={y} transform={`translate(${x} ${y})`}>
        <g className="br-rise" style={{ "--i": i }}>
          <path className={i % 2 ? "br-fill-blue" : "br-fill-white"} d="M-32-26h64a12 12 0 0 1 12 12v28a12 12 0 0 1-12 12h-38l-18 16v-16h-8a12 12 0 0 1-12-12v-28a12 12 0 0 1 12-12z" />
          <text className={i % 2 ? "br-on-blue" : undefined} y="10">{mark}</text>
        </g>
      </g>
    ))}
  </Scene>
);

/* ---------- Honiton ---------- */
export const Balloon = () => (
  <Scene name="balloon" box="0 0 180 300">
    <g className="br-float">
      <path className="br-fill-cta" d="M90 20c48 0 70 34 70 70 0 44-40 68-56 96H76C60 158 20 134 20 90c0-36 22-70 70-70z" />
      <path className="br-fill-white br-nostroke" d="M90 20c20 0 30 34 30 70 0 44-14 68-18 96H78c-4-28-18-52-18-96 0-36 10-70 30-70z" />
      <path d="M76 186l6 34M104 186l-6 34" /><path className="br-fill-navy" d="M74 220h32l-4 28H78z" />
    </g>
  </Scene>
);

export const Birds = () => (
  <Scene name="birds" box="0 0 200 240">
    {[[50, 60], [110, 110], [70, 160], [150, 50]].map(([x, y], i) => (
      <g key={y} transform={`translate(${x} ${y})`}><g className="br-glide" style={{ "--i": i }}><path className="br-wing" d="M-22 0q11-14 22 0q11-14 22 0" /></g></g>
    ))}
  </Scene>
);

export const Altimeter = () => (
  <Scene name="alt" box="0 0 110 460">
    <rect className="br-tube" x="40" y="30" width="30" height="400" rx="15" />
    <rect className="br-level" x="46" y="36" width="18" height="388" rx="9" />
    {n(9).map((i) => <path key={i} className="br-faint" d={`M78 ${50 + i * 45}h${i % 2 ? 10 : 20}`} />)}
    <g className="br-climber"><circle className="br-fill-white" cx="22" cy="424" r="15" /><path d="M16 428l6-9 6 9" /></g>
    <text x="55" y="16">TOP</text><text x="55" y="452">START</text>
  </Scene>
);

export const Tractor = () => (
  <div className="br br-tractor" aria-hidden="true">
    <svg viewBox="0 0 150 90">
      <path className="br-fill-cta" d="M20 30h50V8h36l8 30h22v30H20z" /><path className="br-fill-white" d="M76 14h26l6 22H76z" /><path d="M128 38V18" />
      {[[42, 66, 22], [122, 72, 15]].map(([x, y, r]) => <g key={x} transform={`translate(${x} ${y})`}><g className="br-spin"><circle className="br-fill-navy" r={r} /><path className="br-spoke" d={`M${-r + 5} 0h${2 * r - 10}M0 ${-r + 5}v${2 * r - 10}`} /></g></g>)}
    </svg>
  </div>
);

export const Sapling = () => (
  <Scene name="tree">
    <path className="br-trunk" d="M80 500C80 400 66 340 84 260S74 120 82 60" pathLength="100" />
    {[[78, 420, -1], [80, 350, 1], [80, 290, -1], [82, 220, 1], [78, 160, -1], [80, 100, 1], [82, 58, -1]].map(([x, y, s], i) => (
      <g key={y} transform={`translate(${x} ${y}) scale(${s} 1)`}><g className="br-leaf" style={{ "--i": i }}><path d="M0 0l24-16" /><path className="br-fill-green" d="M22-14c4-26 30-34 46-26-2 22-22 38-46 26z" /></g></g>
    ))}
    <path d="M30 502h100" />
  </Scene>
);

export const Lace = () => (
  <Scene name="lace" box="0 0 180 180">
    {[0, 1].map((k) => (
      <g key={k} className={`br-doily br-doily${k}`}>
        {n(12).map((i) => <path key={i} pathLength="100" d={k ? "M90 90c-9-16-9-30 0-42 9 12 9 26 0 42z" : "M90 42c-22-8-20-32 0-34 20 2 22 26 0 34z"} transform={`rotate(${i * 30 + k * 15} 90 90)`} />)}
      </g>
    ))}
    <circle cx="90" cy="90" r="10" className="br-fill-cta br-beat" />
  </Scene>
);

/* ---------- Sidmouth ---------- */
export const Lookout = () => (
  <div className="br br-lookout" aria-hidden="true">
    {[["home", "Home or garden"], ["dumbbell", "All kit supplied"], ["chat", "Free first call"]].map(([icon, text], i) => <p key={text} style={{ "--i": i }}><span><Icon name={icon} size={22} /></span>{text}</p>)}
    <svg viewBox="0 0 320 120">{[[50, 40], [160, 70], [250, 30]].map(([x, y], i) => <g key={x} transform={`translate(${x} ${y})`}><g className="br-glide" style={{ "--i": i }}><path className="br-wing" d="M-24 0q12-14 24 0q12-14 24 0" /></g></g>)}</svg>
  </div>
);

export const Regatta = () => (
  <div className="br br-regatta" aria-hidden="true">
    {[0, 1, 2].map((i) => (
      <span key={i} style={{ "--i": i }}><svg viewBox="0 0 80 70"><path className="br-fill-white" d="M38 6v44H12z" /><path className={i === 1 ? "br-fill-cta" : "br-fill-blue"} d="M42 2v48h30z" /><path className="br-fill-navy" d="M6 54h70l-10 14H18z" /></svg></span>
    ))}
  </div>
);

export const Lighthouse = () => (
  <Scene name="light" box="0 0 180 360">
    <g className="br-beam"><path d="M90 70L-40 30V110Z" /><path d="M90 70L220 30V110Z" /></g>
    <path className="br-fill-white" d="M68 310l10-222h24l10 222z" /><path className="br-fill-cta br-nostroke" d="M75 156h30l2 40H73zM71 236h38l2 40H69z" />
    <rect className="br-fill-sun br-beat" x="76" y="56" width="28" height="30" /><path className="br-fill-navy" d="M70 58l20-22 20 22z" />
    <path className="br-fill-green" d="M20 330c20-30 50-28 70-20 30-18 58-4 70 20z" />
    {n(2).map((i) => <path key={i} className="br-swell" style={{ "--i": i }} d={`M0 ${342 + i * 12}q12-10 25 0t25 0 25 0 25 0 25 0 25 0 25 0`} />)}
  </Scene>
);

export const Tide = () => (
  <Scene name="tide">
    <defs><clipPath id="br-glass"><rect x="30" y="30" width="100" height="460" rx="50" /></clipPath></defs>
    <rect className="br-glassbg" x="30" y="30" width="100" height="460" rx="50" />
    <g clipPath="url(#br-glass)">
      <g className="br-water"><path className="br-wave" d="M-130 230q32-22 65 0t65 0 65 0 65 0 65 0 65 0V560H-130z" />
        <g className="br-bob"><circle className="br-fill-cta" cx="80" cy="220" r="20" /><path d="M80 200v-24l18 8-18 8" /></g>
        {n(5).map((i) => <circle key={i} className="br-bubble" style={{ "--i": i }} cx={52 + ((i * 23) % 60)} cy="470" r={4 + (i % 3) * 2} />)}
      </g>
    </g>
    <rect className="br-rim" x="30" y="30" width="100" height="460" rx="50" />
  </Scene>
);

export const Anchor = () => (
  <Scene name="anchor">
    <g className="br-swing">
      {n(9).map((i) => <ellipse key={i} cx="80" cy={14 + i * 26} rx={i % 2 ? 4 : 10} ry="17" />)}
      <g transform="translate(80 250)"><circle r="18" /><path className="br-heavy" d="M0 18v150M-34 48h68M-58 112c4 40 30 56 58 56s54-16 58-56M-70 126l12-18 16 14M70 126l-12-18-16 14" /></g>
    </g>
    {n(4).map((i) => <circle key={i} className="br-up" style={{ "--i": i }} cx={30 + i * 32} cy="500" r={5 + (i % 2) * 3} />)}
  </Scene>
);

/* ---------- Lyme Regis ---------- */
export const Bubbles = () => (
  <Scene name="bubbles">
    {n(12).map((i) => <circle key={i} className="br-up" style={{ "--i": i }} cx={24 + ((i * 47) % 112)} cy="500" r={6 + ((i * 5) % 13)} />)}
    <g transform="translate(80 260)"><g className="br-swim"><path className="br-fill-blue" d="M-30 0c16-22 44-22 60 0-16 22-44 22-60 0z" /><path className="br-fill-blue" d="M-30 0l-20-15v30z" /><circle className="br-fill-white" cx="16" cy="-4" r="4" /></g></g>
  </Scene>
);

export const Pulse = () => (
  <Scene name="pulse">
    <path className="br-fill-cta br-heart" d="M80 120C20 80 24 26 56 26c14 0 22 10 24 18 2-8 10-18 24-18 32 0 36 54-24 94z" />
    <path className="br-ecg" d="M80 140v50l-34 16 68 24-90 26 108 22-70 20 36 18-18 14v40l-20 14 40 20-20 12v64" pathLength="100" />
    <g transform="translate(80 500)"><circle className="br-ping" r="14" style={{ "--i": 0 }} /><circle className="br-fill-cta" r="8" /></g>
  </Scene>
);

export const Key = () => (
  <Scene name="key">
    <path className="br-trail" d="M80 10v150M80 340v170" />
    <circle className="br-fill-white" cx="80" cy="250" r="62" />
    <circle className="br-ping" cx="80" cy="250" r="62" style={{ "--i": 0 }} />
    <g className="br-turn"><circle cx="80" cy="226" r="17" className="br-heavy" /><path className="br-heavy" d="M80 243v48M80 272h16M80 290h12" /></g>
    {[60, 120, 390, 450].map((y, i) => <path key={y} className="br-chev" style={{ "--i": i < 2 ? i : i - 2 }} d={`M62 ${y}l18 18 18-18`} />)}
  </Scene>
);

export const Scales = () => (
  <Scene name="scales">
    <path className="br-fill-navy" d="M40 500h80l-12-26H52z" /><path className="br-heavy" d="M80 474V190" />
    <g className="br-tip">
      <path className="br-heavy" d="M22 190h116" />
      {[[22, "br-fill-blue"], [138, "br-fill-cta"]].map(([x, c]) => <g key={x} className="br-pan"><path d={`M${x} 190l-18 60M${x} 190l18 60`} /><path className={c} d={`M${x - 22} 250h44a22 16 0 0 1-44 0z`} /></g>)}
    </g>
    <circle className="br-fill-sun" cx="80" cy="186" r="12" />
    {n(3).map((i) => <g key={i} transform={`translate(${44 + i * 36} 90)`}><g className="br-hop" style={{ "--i": i }}><path d="M-9-8a9 9 0 0 1 18 0" /><circle className="br-fill-blue" cy="4" r="14" /></g></g>)}
  </Scene>
);

export const Dig = () => (
  <Scene name="dig">
    {[90, 260, 420].map((y, k) => {
      const d = "M" + n(70).map((i) => { const t = i / 5; const r = 2.6 * Math.exp(0.21 * t); return `${(80 + r * Math.cos(t + k * 2)).toFixed(1)} ${(y + r * Math.sin(t + k * 2)).toFixed(1)}`; }).join("L");
      return <path key={y} className="br-fossil" style={{ "--i": k }} d={d} pathLength="100" />;
    })}
    <g transform="translate(120 180)"><g className="br-hammer"><path className="br-heavy" d="M0 0l-40 40" /><path className="br-fill-navy" d="M-12-18l30 30-12 12-30-30z" /></g></g>
  </Scene>
);
