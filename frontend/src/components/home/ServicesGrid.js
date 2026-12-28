import Link from "next/link";
import Icon from "../Icon";

// The five services, short and plain. Each card opens its own page.
const list = [
  ["Private 1-to-1 Personal Training", "Just you and me, at your home or garden, with every piece of equipment.", "/home-personal-training"],
  ["Partner Training", "Train alongside a partner or friend, with coaching built around you both.", "/partner-training"],
  ["Small Group PT", "Maximum 4. Coached together at home, with the energy of a group.", "/small-group-training"],
  ["Private Circuit Classes", "Maximum 10. Stations built for your group, in your own space.", "/private-circuit-classes"],
  ["Online Coaching", "A personal plan from me and a weekly check-in, wherever you are.", "/online-personal-training"],
];

export default function ServicesGrid() {
  return (
    <ul className="svg5">
      {list.map(([title, text, href], i) => (
        <li key={title}>
          <Link href={href}>
            <em>{String(i + 1).padStart(2, "0")}</em>
            <b>{title}</b>
            <span>{text}</span>
            <Icon name="arrow" size={18} />
          </Link>
        </li>
      ))}
    </ul>
  );
}
