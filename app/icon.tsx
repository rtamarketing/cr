import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";
export const runtime = "edge";

export default function Icon() {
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
          fontSize: 22,
          fontWeight: 600,
          letterSpacing: -1,
        }}
      >
        C
      </div>
    ),
    { ...size }
  );
}
