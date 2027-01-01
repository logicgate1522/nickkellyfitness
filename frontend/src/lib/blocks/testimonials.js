import { testimonials } from "@/lib/content";

/* The four client testimonials: ONE CMS block, "testimonials" (R26: quoted as published, one source).
   Edited in place on /client-stories (the page's stories component) and on the home page (journey/Stories);
   the enquiry form's quote reads the published block with useSharedBlock(). lib/content.js is the seed. */
export const TESTIMONIALS = "testimonials";

export const testimonialsDefaults = {
  items: testimonials.map(({ name, tag, quote }) => ({ name, tag, quote })),
};
