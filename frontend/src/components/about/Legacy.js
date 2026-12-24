// Twenty-three years, drawn as effort: the "23" fills from the bottom like a lift being completed, the calendar runs 2003 to today
// with a mark lighting for each year, It holds, then goes again.
export default function Legacy() {
  return (
    <div className="lg" role="img" aria-label="23 years of coaching since 2003, ten of them in Dubai.">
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
      </div>
    </div>
  );
}
