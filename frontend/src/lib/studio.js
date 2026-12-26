// Everything the booking studio and the homepage offer a visitor to choose from, in one place.
export const serviceOptions = [
  { id: "1to1", title: "Private 1-to-1", sub: "At your home or garden", img: "/photos/coast-press.jpg", train: "home", icon: "home" },
  { id: "partner", title: "Partner training", sub: "You and a partner or friend", img: "/photos/partner-medball.jpg", train: "home", icon: "people" },
  { id: "group", title: "Small private group", sub: "Three or four of you", img: "/photos/group-lunges.jpg", train: "home", icon: "people" },
  { id: "circuit", title: "Private circuit class", sub: "Stations built for your group", img: "/photos/group-mats.jpg", train: "home", icon: "bolt" },
  { id: "online", title: "Online consultation", sub: "A personal plan, then a weekly check-in", img: "/media/talk.jpg", train: "online", icon: "screen" },
  { id: "classes", title: "Online classes", sub: "Register your interest", img: "/media/bands.jpg", train: "classes", icon: "calendar" },
  { id: "consult", title: "Just a free chat", sub: "15 minutes, no obligation", img: "/images/nick-real.jpg", train: "unsure", icon: "chat" },
];

export const feelings = [
  { id: "returning", label: "I haven't trained for years", icon: "leaf", goal: "confidence" },
  { id: "stuck", label: "I train, but I've stalled", icon: "bars", goal: "strength" },
  { id: "later", label: "I want strength for the years ahead", icon: "bolt", goal: "mobility" },
  { id: "partner", label: "I'd like to train with someone", icon: "people", goal: "strength" },
  { id: "accountable", label: "I need someone to keep me going", icon: "calendar", goal: "confidence" },
];

export const barriers = [
  ["time", "Not enough time"], ["selfconscious", "Feeling self-conscious"], ["unknown", "Not knowing what to do"],
  ["motivation", "Staying motivated"], ["aches", "Aches and pains"], ["ready", "Nothing, I'm ready"],
];

export const mirror = {
  returning: "Most of the people I coach start exactly here. You don't need to be fit to begin.",
  stuck: "Stalling is usually a planning problem, not an effort problem. A fresh, personal plan changes that.",
  later: "Strength, balance and mobility are what keep you doing the things you love.",
  partner: "Training together is one of the best ways to make it stick, each coached at your own level.",
  accountable: "A fixed appointment with someone who expects you there is the most reliable motivation there is.",
};

export const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
export const slots = [["AM", "Morning", "6 – 12"], ["PM", "Afternoon", "12 – 5"], ["EVE", "Evening", "5 – 8"]];
export const starts = [["week", "This week"], ["month", "Within a month"], ["explore", "Just exploring"]];
export const programmeOptions = [["awaken", "Awaken 30", "1 month"], ["build", "Build 60", "3 months"], ["transform", "Transform 90", "6 months"], ["unsure", "Not sure yet", "We'll choose together"]];
export const callVia = ["Phone call", "Video call"];

// Maps the older train / service hints used by buttons across the site to a studio service.
export function serviceFromHints({ train, service } = {}) {
  const s = (service || "").toLowerCase();
  const exact = serviceOptions.find((o) => o.title.toLowerCase() === s);
  if (exact) return exact.id;
  if (s.includes("partner")) return "partner";
  if (s.includes("small group")) return "group";
  if (s.includes("circuit")) return "circuit";
  if (s.includes("class")) return "classes";
  if (train === "online") return "online";
  if (train === "classes") return "classes";
  if (train === "unsure") return "consult";
  if (train === "home") return "1to1";
  return "";
}
