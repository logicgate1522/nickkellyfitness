import Icon from "../Icon";

// What happens after the check, as a short drive: the van passes each stop in turn. Fills the space beside the map.
const road = "M120 8 C 230 90, 232 120, 190 175 S 20 265, 52 330 S 200 420, 120 512";
const stops = [["chat", "Free call", "15 minutes", 66, 13], ["pin", "I drive to you", "Kit in the back", 30, 50], ["dumbbell", "We train", "At home or garden", 66, 87]];

// the same drive laid on its side, for phones and tablets where the page is stacked and there is no tall column for it
const wave = "M10 60 C 70 10, 110 10, 180 60 S 290 110, 350 60";
const waveStops = [17, 26, 50, 50, 83, 74];

export default function RoadTrip() {
  return (
    <div className="trip" aria-label="How a first session comes together" role="group">
      <svg viewBox="0 0 240 520" preserveAspectRatio="none" aria-hidden="true">
        <path className="trip-road" d={road} />
        <path className="trip-lane" d={road} />
      </svg>
      <span className="trip-van" style={{ offsetPath: `path("${road}")` }} aria-hidden="true" />
      <div className="trip-h" aria-hidden="true">
        <svg viewBox="0 0 360 120">
          <path className="trip-road" d={wave} />
          <path className="trip-lane" d={wave} />
          <g className="trip-van-h" style={{ offsetPath: `path("${wave}")` }}>
            <rect x="-20" y="-11" width="40" height="22" rx="5" />
            <rect x="9" y="-7" width="8" height="14" rx="2" />
          </g>
        </svg>
        <ol>
          {stops.map(([icon, title, , ], i) => (
            <li key={title} style={{ left: `${waveStops[i * 2]}%`, top: `${waveStops[i * 2 + 1]}%`, "--i": i }}>
              <span><Icon name={icon} size={18} /></span>
              <p><b>{title}</b></p>
            </li>
          ))}
        </ol>
      </div>
      <ol className="trip-d">
        {stops.map(([icon, title, sub, x, y], i) => (
          <li key={title} style={{ left: `${x}%`, top: `${y}%`, "--i": i }}>
            <span><Icon name={icon} size={22} /></span>
            <p><b>{title}</b><small>{sub}</small></p>
          </li>
        ))}
      </ol>
    </div>
  );
}
