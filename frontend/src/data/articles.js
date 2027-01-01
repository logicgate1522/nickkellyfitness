import { blogPhoto } from "@/lib/blogPhotos";
import { articles as list } from "@/lib/content";

/* The built-in articles in the kit's article shape (lib/blog.js), shown by the kit's blog tools while the CMS has
   no posts. The site's own pages read lib/content.js through lib/articles.js. */
export const articles = list.map((a) => ({
  slug: a.slug,
  title: a.title,
  description: a.description,
  author: "Nick Kelly",
  category: a.category,
  image: blogPhoto(a.slug),
  imageAlt: "",
  date: a.date || "",
  read: `${a.minutes} min read`,
  body: (a.sections || []).map(([heading, text], i) => ({ id: `section-${i + 1}`, eyebrow: "", heading, text: [text] })),
}));
