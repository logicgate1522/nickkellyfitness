import Link from "next/link";
import Icon from "../Icon";

// The five services, short and plain. Each card opens its own page.
// The words and links are the calling block's (home-offer): `data` = { ...data, E } with services [{ title, text, href }];
// the block passes its list tools: `item={(i) => <E.Item path="services" index={i} />}` and `add={<E.Add … />}` (R30).
export default function ServicesGrid({ data, item, add }) {
  const { E } = data;
  return (
    <ul className="svg5">
      {data.services.map((s, i) => (
        <li key={i}>
          {item?.(i)}
          <Link href={s.href}>
            <em>{String(i + 1).padStart(2, "0")}</em>
            <b><E.Text path={`services.${i}.title`} /></b>
            <span><E.Text path={`services.${i}.text`} /></span>
            <Icon name="arrow" size={18} />
            <E.Link path={`services.${i}.href`} />
          </Link>
        </li>
      ))}
      {add}
    </ul>
  );
}
