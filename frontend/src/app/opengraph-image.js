import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Nick Kelly Fitness: home personal training in East Devon and online";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const logo = `data:image/png;base64,${(await readFile(join(process.cwd(), "public/brand/logo-icon-dark.png"))).toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", padding: "60px 70px", background: "#080808", color: "#fff" }}>
        <img src={logo} width={280} height={280} alt="" />
        <div style={{ display: "flex", flexDirection: "column", marginLeft: 56, flex: 1 }}>
          <div style={{ fontSize: 28, letterSpacing: 8, color: "#008cff" }}>NICK KELLY FITNESS</div>
          <div style={{ fontSize: 56, fontWeight: 700, lineHeight: 1.12, marginTop: 24 }}>Home personal trainer who comes to you.</div>
          <div style={{ fontSize: 28, color: "#cacaca", marginTop: 28 }}>Fitness · Mindset · Wellbeing · East Devon and online</div>
        </div>
      </div>
    ),
    size,
  );
}
