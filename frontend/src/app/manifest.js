import { site } from "@/lib/site";

export default function manifest() {
  return {
    name: site.name,
    short_name: "NK Fitness",
    start_url: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
