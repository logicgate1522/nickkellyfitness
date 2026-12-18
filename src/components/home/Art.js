// Decorative gym drawings. All are positioned absolutely so they never add height.

export function Barbell({ className = "", length = 300 }) {
  return (
    <svg className={`fx-barbell ${className}`} viewBox={`0 0 ${length} 50`} aria-hidden="true">
      <rect className="bar" x="6" y="23" width={length - 12} height="4" rx="2" />
      {[[46, 8, 34], [34, 10, 44], [23, 8, 26]].map(([x, w, h], i) => (
        <g key={x} style={{ "--i": i }}>
          <rect className="plate left" x={x} y={25 - h / 2} width={w} height={h} rx="2.5" />
          <rect className="plate right" x={length - x - w} y={25 - h / 2} width={w} height={h} rx="2.5" />
        </g>
      ))}
    </svg>
  );
}

// A heart-rate trace.
export function Pulse({ className = "" }) {
  const beat = "h90l12-10 12 10h14l10 14 14-52 16 70 12-32h60";
  return (
    <svg className={`fx-pulse ${className}`} viewBox="0 0 1500 100" preserveAspectRatio="none" aria-hidden="true">
      <path pathLength="100" d={`M0 62${beat.repeat(6)}`} />
    </svg>
  );
}

// A battle rope: one wave every 120 units, so it loops seamlessly.
export function Rope({ className = "" }) {
  return (
    <svg className={`fx-rope ${className}`} viewBox="0 0 600 40" preserveAspectRatio="none" aria-hidden="true">
      <path d={`M-120 20${" q30 -30 60 0 t60 0".repeat(7)}`} />
    </svg>
  );
}

export function Plate({ className = "" }) {
  return (
    <svg className={`fx-plate ${className}`} viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="100" cy="100" r="96" />
      <circle cx="100" cy="100" r="74" />
      <circle cx="100" cy="100" r="18" />
      {[0, 120, 240].map((a) => <rect key={a} x="88" y="38" width="24" height="30" rx="11" transform={`rotate(${a} 100 100)`} />)}
    </svg>
  );
}

// A barbell whose bar is a live heartbeat: plates at each end, the trace running between them.
export function Heartbar({ className = "" }) {
  const trace = "M64 30H150L162 20L174 30H196L208 46L224 6L240 54L252 30H496";
  return (
    <svg className={`hb ${className}`} viewBox="0 0 560 60" aria-hidden="true">
      {[[44, 8, 32], [32, 10, 44], [20, 8, 24]].map(([x, w, h], i) => (
        <g key={x} style={{ "--i": i }}>
          <rect className="plate l" x={x} y={30 - h / 2} width={w} height={h} rx="2.5" />
          <rect className="plate r d" x={560 - x - w} y={30 - h / 2} width={w} height={h} rx="2.5" />
        </g>
      ))}
      <path className="track" d={trace} pathLength="100" />
      <path className="run" d={trace} pathLength="100" />
    </svg>
  );
}
