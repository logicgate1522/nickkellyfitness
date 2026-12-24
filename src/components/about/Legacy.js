import Image from "next/image";

const shots = [
  ["/photos/nick-boxing.jpg", "Boxercise", "50% 30%"],
  ["/photos/nick-suspension-client.jpg", "TRX", "50% 35%"],
  ["/photos/nick-medball.jpg", "Conditioning", "50% 30%"],
];

// Twenty-three years, drawn as effort: the "23" fills from the bottom like a lift being completed, the calendar runs 2003 to today
// with a mark lighting for each year, and three frames of the work take the spotlight in turn. It holds, then goes again.
export default function Legacy() {
  return (
    <div className="lg" role="img" aria-label="23 years of coaching since 2003, ten of them in Dubai. Boxercise, TRX and conditioning.">
      <div className="lg-col" aria-hidden="true">
      <div className="lg-panel">
        <div className="lg-head">
          <span className="lg-23"><b>23</b><b>23</b></span>
          <p><small>years of coaching</small><span className="lg-year" /></p>
        </div>
        <div className="lg-rule">
          <div className="lg-ticks">{Array.from({ length: 24 }, (_, k) => <i key={k} style={{ "--k": k }} />)}<u className="lg-run" /></div>
          <p><span>2003</span><em>10 of them in Dubai</em><span>Today</span></p>
        </div>
        </div>
        <ul className="lg-shots">
          {shots.map(([src, tag, pos], i) => (
            <li key={tag} style={{ "--i": i }}>
              <Image src={src} alt="" fill sizes="(max-width: 899px) 30vw, 110px" style={{ objectPosition: pos }} />
              <span>{tag}</span>
            </li>
          ))}
        </ul>
      </div>
      <svg className="lg-ecg" viewBox="0 0 1200 60" preserveAspectRatio="none" fill="none" aria-hidden="true">
        <path d="M0 34H260l14-6 12 8 16-30 16 50 14-26 10 4H620l14-6 12 8 16-30 16 50 14-26 10 4H1200" />
      </svg>
    </div>
  );
}
