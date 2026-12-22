import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#F9F9F7",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 7,
          border: "1px solid rgba(13,13,15,0.12)",
          color: "#0D0D0F",
          fontSize: 16,
          fontWeight: 800,
          fontFamily: "sans-serif",
        }}
      >
        K
        <span style={{ color: "#1E40FF" }}>.</span>
      </div>
    ),
    { ...size }
  );
}
