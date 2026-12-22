import { ImageResponse } from "next/og";
import { directorProfile } from "@/data/director";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#F9F9F7",
          color: "#0D0D0F",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 18,
            fontWeight: 600,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#1E40FF",
          }}
        >
          <span>FILM DIRECTION &amp; CINEMATOGRAPHY</span>
          <span style={{ color: "#5C5C64" }}>{directorProfile.location}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div
            style={{
              fontSize: 110,
              fontWeight: 800,
              letterSpacing: "-0.04em",
              lineHeight: 0.94,
              color: "#0D0D0F",
              display: "flex",
            }}
          >
            {directorProfile.fullName}
            <span style={{ color: "#1E40FF" }}>.</span>
          </div>
          <div style={{ fontSize: 28, color: "#5C5C64", fontWeight: 500 }}>
            {directorProfile.title}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "2px solid rgba(13,13,15,0.1)",
            paddingTop: 24,
            fontSize: 18,
            fontWeight: 600,
            color: "#5C5C64",
          }}
        >
          <span>Selected Motion Pictures · 2026</span>
          <span style={{ color: "#1E40FF" }}>Showreel Available</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
