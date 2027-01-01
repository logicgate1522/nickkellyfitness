import Image from "next/image";

// A real photograph of Nick on the beach, in place of a drawing.
// The photo is the calling block's (home-end): `data` = { ...data, E } with aheadImage and aheadAlt.
export default function Ahead({ data }) {
  const { E } = data;
  return (
    <figure className="ahead ahead-photo">
      <Image src={data.aheadImage} alt={data.aheadAlt} fill sizes="(min-width: 900px) 40vw, 100vw" quality={80} />
      <E.Image path="aheadImage" />
    </figure>
  );
}
