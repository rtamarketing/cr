import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";
export const runtime = "edge";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#1F1B16",
          color: "#A67B2A",
          fontFamily: "serif",
          fontSize: 120,
          fontWeight: 500,
          letterSpacing: -4,
        }}
      >
        C
      </div>
    ),
    { ...size }
  );
}
