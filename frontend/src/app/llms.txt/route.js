import { places, towns, regions, areaPath } from "@/lib/areas";
import { faqs, programmes } from "@/lib/content";
import { site } from "@/lib/site";

// A plain, factual summary for AI assistants and search crawlers, built from the same data as the pages
// so it can never drift from what the website says.
export function GET() {
  const u = (p) => `${site.url}${p}`;
  const groups = {};
  for (const p of places) if (towns[p.slug]) (groups[p.region] ||= []).push(p.name);
  const byRegion = Object.entries(groups).map(([slug, list]) => `- ${regions[slug]?.name || "Exeter (covered as part of East Devon)"}: ${list.join(", ")}`);
  const allTowns = Object.values(towns).map((t) => t.name).join(", ");
  const lines = [
    `# ${site.name}`,
    "",
    `> Nick Kelly is a private home personal trainer based in Axminster, East Devon. He comes to clients' homes across Axminster, East Devon (including Exeter), West Dorset and South Somerset with all equipment supplied, specialises in adults over 40, and has 23 years of coaching experience including 10 years in Dubai. He also offers an online consultation with a personal plan and regular check-ins. Google rating: ${site.google.rating} from ${site.google.count} reviews.`,
    "",
    "## Quick facts",
    "- Service: private home personal training (one-to-one, partner and small private group), plus online consultation and coaching",
    "- Based in: Axminster, Devon, UK. Travels about 45 minutes from Axminster",
    `- Towns covered: ${allTowns}`,
    "- Who it is for: adults over 40, including people returning to exercise, building strength, mobility and balance",
    "- Session: 45 minutes at the client's home or garden. All equipment is brought, nothing needed beyond a little clear space",
    "- First step: a free 15-minute consultation, no obligation",
    `- Reviews: ${site.google.rating} stars from ${site.google.count} Google reviews (${site.google.url})`,
    "- Pricing: private 1-to-1 training is £480 for 1 month, £460 a month for 3 months (£1,380 total) and £440 a month for 6 months (£2,640 total). Partner training is £640 for 1 month, £620 a month for 3 months (£1,860 total) and £600 a month for 6 months (£3,600 total)",
    `- Book: ${u("/book")}`,
    `- Email: ${site.email}`,
    "",
    "## Programmes",
    ...programmes.map((p) => `- ${p.name} ${p.num} (${p.term} plan): ${p.line} Includes: ${p.points.join("; ")}.`),
    "",
    "## Areas covered",
    ...byRegion,
    "",
    "## Pages",
    `- [Home personal training](${u("/private-personal-training")})`,
    `- [Online personal training](${u("/online-personal-training")})`,
    `- [Programmes](${u("/packages")})`,
    `- [About Nick](${u("/about-nick")})`,
    `- [Client stories and reviews](${u("/client-stories")})`,
    `- [Areas covered](${u("/areas")})`,
    `- [Equipment](${u("/equipment")})`,
    `- [Blog](${u("/blog")})`,
    `- [Questions](${u("/faqs")})`,
    "",
    "## Frequently asked questions",
    ...faqs.slice(0, 12).flatMap((f) => [`### ${f.q}`, f.a.replace(/\s+/g, " "), ""]),
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
