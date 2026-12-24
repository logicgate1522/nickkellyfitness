// One picture per article, shared by the library and the article pages.
const photos = {
  "personal-trainer-cost-devon": "/photos/nick-courtyard.jpg",
  "balance-exercises-for-older-adults": "/photos/nick-older-client.jpg",
  "best-exercise-for-over-60s": "/photos/nick-suspension-client.jpg",
  "fitness-after-50": "/photos/client-overhead.jpg",
  "no-gym-membership-needed": "/photos/kit-garden.jpg",
  "how-to-choose-a-personal-trainer": "/photos/nick-client-portrait.jpg",
  "getting-back-into-exercise-after-years-away": "/photos/client-bosu.jpg",
  "personal-trainer-east-devon-what-to-expect": "/photos/client-window.jpg",
  "building-consistency-when-motivation-disappears": "/photos/coast-press.jpg",
  "effective-training-without-a-home-gym": "/photos/coast-bands.jpg",
  "online-personal-training-how-it-works": "/photos/client-pushup-home.jpg",
  "couples-and-partner-personal-training-at-home": "/photos/partner-medball.jpg",
  "balance-and-mobility-for-over-50s": "/photos/client-mobility.jpg",
  "from-scotland-to-dubai-to-devon": "/images/nick-real.jpg",
  "what-happens-on-a-free-fitness-consultation": "/photos/coast-look.jpg",
};

export const blogPhoto = (slug) => photos[slug] ?? "/photos/coast-lift.jpg";
