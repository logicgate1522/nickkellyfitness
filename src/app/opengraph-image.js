import { ImageResponse } from "next/og";

export const alt = "Nick Kelly Fitness: private personal training in East Devon and online";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#080808", color: "#fff" }}>
        <div style={{ fontSize: 30, letterSpacing: 8, color: "#008cff" }}>NICK KELLY FITNESS</div>
        <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.1, marginTop: 30, maxWidth: 900 }}>Your strongest years are still ahead.</div>
        <div style={{ fontSize: 30, color: "#c3c9d1", marginTop: 36 }}>Private coaching for over-40s · East Devon and online</div>
      </div>
    ),
    size,
  );
}
