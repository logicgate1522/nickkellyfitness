import Icon from "../Icon";

// What happens after the check, as a short drive: the van passes each stop in turn. Fills the space beside the map.
const road = "M120 8 C 230 90, 232 120, 190 175 S 20 265, 52 330 S 200 420, 120 512";
const stops = [["chat", "Free call", "15 minutes", 66, 13], ["pin", "I drive to you", "Kit in the back", 30, 50], ["dumbbell", "We train", "At home or garden", 66, 87]];

export default function RoadTrip() {
  return (
    <div className="trip" aria-label="How a first session comes together" role="group">
      <svg viewBox="0 0 240 520" preserveAspectRatio="none" aria-hidden="true">
        <path className="trip-road" d={road} />
        <path className="trip-lane" d={road} />
      </svg>
      <span className="trip-van" style={{ offsetPath: `path("${road}")` }} aria-hidden="true" />
      <ol>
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
