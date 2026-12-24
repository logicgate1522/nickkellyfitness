// One picture per article, shared by the library and the article pages.
const photos = {
  "balance-exercises-for-older-adults": "/photos/client-mobility.jpg",
  "best-exercise-for-over-60s": "/photos/client-overhead.jpg",
  "fitness-after-50": "/photos/client-overhead.jpg",
  "no-gym-membership-needed": "/photos/kit-garden.jpg",
  "how-to-choose-a-personal-trainer": "/photos/coast-look.jpg",
  "getting-back-into-exercise-after-years-away": "/photos/client-bosu.jpg",
  "personal-trainer-east-devon-what-to-expect": "/photos/client-window.jpg",
  "building-consistency-when-motivation-disappears": "/photos/coast-press.jpg",
  "effective-training-without-a-home-gym": "/photos/coast-bands.jpg",
  "couples-and-partner-personal-training-at-home": "/photos/partner-medball.jpg",
  "balance-and-mobility-for-over-50s": "/photos/client-mobility.jpg",
  "from-scotland-to-dubai-to-devon": "/images/nick-real.jpg",
  "what-happens-on-a-free-fitness-consultation": "/photos/coast-look.jpg",
};

export const blogPhoto = (slug) => photos[slug] ?? "/photos/coast-lift.jpg";
