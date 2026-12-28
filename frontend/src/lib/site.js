export const site = {
  name: "Nick Kelly Fitness",
  // One codebase, two websites: the Dockerfile builds it once per domain with this variable set.
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://nickkellyfitness.com",
  tagline: "Fitness · Mindset · Wellbeing",
  // Nick chose Poppins: the font comparison bar is off.
  fontCompare: false,
  instagram: "https://www.instagram.com/nickkellyfitness",
  facebook: "https://www.facebook.com/nickkellyfitnesspage",
  // Google reviews: figures from the Business Profile on 20 December 2026. Update them as new reviews arrive.
  linkedin: "https://www.linkedin.com/in/nickkellyfitness/",
  email: "info@nickkellyfitness.com",
  // Nick's telephone number, in international form (e.g. "+447700900123"). Shown as a click-to-call link in the footer, contact page and business data once set.
  phone: "",
  google: { url: "https://www.google.com/maps?cid=2620445676163143119", rating: "5.0", count: 42 },
  description:
    "Private home personal training in Axminster, East Devon and Exeter, plus West Dorset and Somerset. Nick comes to you with all equipment. 23 years' experience, including 10 in Dubai.",
};

export const primaryNav = [
  { href: "/private-personal-training", label: "Private training" },
  { href: "/online-personal-training", label: "Online coaching" },
  { href: "/packages", label: "Programmes" },
  { href: "/about-nick", label: "About Nick" },
  { href: "/areas", label: "Areas" },
];
