import { hub } from "@/content/hub";
import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = `${hub.name} · ${hub.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// O ImageResponse não lê CSS custom properties: mesmos valores de tokens.css.
const tones = ["#1F4A3D", "#27437A", "#5B2F5E", "#6B4A0E", "#A04A30"];

export default async function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#FAF6F2",
        color: "#171717",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 48, padding: "72px 80px 0" }}>
        <div style={{ fontSize: 40, letterSpacing: "-0.04em" }}>kora.</div>
        <div style={{ fontSize: 80, lineHeight: 1.05, letterSpacing: "-0.04em", maxWidth: 960 }}>
          {hub.headline}
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        {tones.map((color) => (
          <div key={color} style={{ height: 32, background: color }} />
        ))}
      </div>
    </div>,
    { ...size },
  );
}
