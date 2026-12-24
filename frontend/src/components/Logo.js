import Image from "next/image";

// The real Nick Kelly Fitness marks (public/brand). The circled NK sits beside the name in the header;
// the full lockup, with its tagline, is used on dark grounds such as the footer.
export function Mark({ size = 48, dark = false }) {
  return (
    <Image src={dark ? "/brand/logo-icon-dark.png" : "/brand/logo-icon-light.png"} alt="" width={size} height={size} priority className="logo-mark" />
  );
}

export function FullLogo({ dark = false, width = 220 }) {
  return (
    <Image src={dark ? "/brand/logo-full-dark.png" : "/brand/logo-full-light.png"} alt="Nick Kelly Fitness: Fitness, Mindset, Wellbeing" width={width} height={Math.round(width * (dark ? 0.602 : 0.581))} className="logo-full" />
  );
}

export default function Logo() {
  return (
    <span className="logo">
      <Mark size={48} />
      <span className="logo-text">
        <strong>NICK KELLY</strong>
        <em>FITNESS</em>
      </span>
    </span>
  );
}
