import Icon from "../Icon";

const stops = [["Today", "A free 15-minute chat", 12, 82], ["Next", "A plan built around you", 46, 55], ["Ahead", "Your strongest years", 86, 14]];

// The climb: a line draws itself up to a flag, with a marker travelling it.
export default function Summit() {
  return (
    <div className="summit">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path className="summit-fill" d="M0 100 L12 82 L28 74 L46 55 L62 50 L86 14 L100 24 L100 100 Z" />
        <path className="summit-line" d="M0 96 L12 82 L28 74 L46 55 L62 50 L86 14" pathLength="100" />
      </svg>
      <ol>
        {stops.map(([when, what, x, y], i) => (
          <li key={when} style={{ left: `${x}%`, top: `${y}%`, "--i": i }}>
            <span>{i === 2 ? <Icon name="star" size={20} /> : i + 1}</span>
            <p><small>{when}</small>{what}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
