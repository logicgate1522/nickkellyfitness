export const site = {
  name: "Nick Kelly Fitness",
  url: "https://nickkellyfitness.com",
  tagline: "Fitness · Mindset · Wellbeing",
  // Shows the Manrope / Poppins comparison bar. Set to false once Nick has chosen.
  fontCompare: true,
  phoneDisplay: "07729 547724",
  phoneHref: "tel:+447729547724",
  phoneIntl: "+447729547724",
  whatsapp: "447729547724",
  instagram: "https://www.instagram.com/nickkellyfitness",
  facebook: "https://www.facebook.com/nickkellyfitness",
  // Google reviews. Fill in rating and count from the real Google Business profile and the badge shows them;
  // while they are null it shows only a link, so no number is ever invented.
  google: { url: "https://www.google.com/search?q=Nick+Kelly+Fitness+Axminster+reviews", rating: null, count: null },
  description:
    "Private at-home personal training for over-40s across East Devon, West Dorset and South Somerset, plus online coaching. 23 years' experience, including 10 in Dubai.",
};

export function waLink(message) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const waMessages = {
  default: "Hi Nick, I found your website and I'd love to discuss my fitness goals.",
  private: "Hi Nick, I'm interested in your private personal training. I'd love to discuss my goals and find out how you could help.",
  online: "Hi Nick, I'm interested in online coaching. Could we have a chat about how it works?",
  classes: "Hi Nick, I'd like to register my interest in your online fitness classes.",
  consultation: "Hi Nick, I'd like to request an online consultation.",
};

export const primaryNav = [
  { href: "/private-personal-training", label: "Private training" },
  { href: "/online-personal-training", label: "Online coaching" },
  { href: "/coaching-programmes", label: "Programmes" },
  { href: "/about-nick", label: "About Nick" },
  { href: "/areas", label: "Areas" },
];
