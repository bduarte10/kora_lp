import { hero } from "@/content/hero";
import { site } from "@/content/site";
import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = `${site.name} · ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "radial-gradient(80% 70% at 80% 85%, #4E1B0A 0%, #09090B 62%, #000000 100%)",
        padding: 76,
        color: "#F5F5F7",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: 999,
            background: "radial-gradient(circle at 30% 25%, #E07843 0%, #B84E21 55%, #4E1B0A 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 22,
            fontWeight: 700,
            color: "#FBFBFD",
          }}
        >
          K
        </div>
        <div
          style={{
            fontSize: 24,
            fontWeight: 600,
            letterSpacing: "0.24em",
            color: "#F5F5F7",
          }}
        >
          {site.brandName}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {hero.headlineLines.map((line, i) => (
          <div
            key={line}
            style={{
              fontSize: 74,
              fontWeight: 600,
              lineHeight: 1.04,
              letterSpacing: "-0.04em",
              color: i === hero.headlineLines.length - 1 ? "#EE8E5E" : "#F5F5F7",
            }}
          >
            {line}
          </div>
        ))}
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "1px solid rgba(255,255,255,0.12)",
          paddingTop: 24,
          fontSize: 22,
          color: "#B4B4BC",
        }}
      >
        <span>{site.tagline}</span>
        <span style={{ color: "#EE8E5E" }}>koraintelligence.com.br</span>
      </div>
    </div>,
    { ...size },
  );
}
