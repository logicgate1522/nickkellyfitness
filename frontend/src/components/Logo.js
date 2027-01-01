import Image from "next/image";

// The real Nick Kelly Fitness marks (public/brand). The circled NK sits beside the name in the header;
// the full lockup, with its tagline, is used on dark grounds such as the footer.
export function Mark({ size = 48, dark = false }) {
  return (
    <Image src={dark ? "/brand/logo-icon-dark.png" : "/brand/logo-icon-light.png"} alt="" width={size} height={size} priority className="logo-mark" />
  );
}

// `src` / `alt`: the footer block's own (replaceable) logo; the brand files are the defaults.
export function FullLogo({ dark = false, width = 220, src, alt = "Nick Kelly Fitness: Fitness, Mindset, Wellbeing" }) {
  return (
    <Image src={src || (dark ? "/brand/logo-full-dark.png" : "/brand/logo-full-light.png")} alt={alt} width={width} height={Math.round(width * (dark ? 0.602 : 0.581))} className="logo-full" />
  );
}

// The wordmark's two lines come from the header block (editable in place).
export default function Logo({ name, tag }) {
  return (
    <span className="logo">
      <Mark size={48} />
      <span className="logo-text">
        <strong>{name}</strong>
        <em>{tag}</em>
      </span>
    </span>
  );
}
