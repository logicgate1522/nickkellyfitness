import Image from "next/image";

// A real photograph of Nick on the beach, in place of a drawing.
export default function Ahead() {
  return (
    <figure className="ahead ahead-photo">
      <Image src="/images/kettlebell-beach.jpg" alt="Nick Kelly lifting a kettlebell on the beach at sunrise" fill sizes="(min-width: 900px) 40vw, 100vw" quality={80} />
    </figure>
  );
}
