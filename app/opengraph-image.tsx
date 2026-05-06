import { ImageResponse } from "next/og";

export const alt = "Creative Remodeling and Design — Three generations of craftsmen, in Cherry Hill, NJ";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const runtime = "edge";

export default async function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#FAF7F1",
          color: "#1F1B16",
          fontFamily: "serif",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontSize: 18,
            letterSpacing: 2,
            textTransform: "uppercase",
            color: "#5C5447",
            fontFamily: "sans-serif",
            fontWeight: 500,
          }}
        >
          <span style={{ display: "flex", width: 56, height: 1, background: "#A67B2A" }} />
          Creative Remodeling &amp; Design · Cherry Hill, NJ
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 24,
          }}
        >
          <div
            style={{
              fontSize: 84,
              lineHeight: 1.04,
              letterSpacing: -1,
              fontWeight: 500,
              color: "#1F1B16",
            }}
          >
            Three generations of craftsmen.
          </div>
          <div
            style={{
              fontSize: 60,
              lineHeight: 1.05,
              fontStyle: "italic",
              color: "#A67B2A",
            }}
          >
            One team — from concept to completion.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 18,
            color: "#5C5447",
            fontFamily: "sans-serif",
            letterSpacing: 1.5,
            textTransform: "uppercase",
          }}
        >
          <span>Family-Owned · Since 2007</span>
          <span style={{ color: "#A67B2A" }}>creativerd.com</span>
        </div>

        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            width: 220,
            height: 220,
            borderRight: "1px solid rgba(166,123,42,0.4)",
            borderTop: "1px solid rgba(166,123,42,0.4)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            width: 220,
            height: 220,
            borderLeft: "1px solid rgba(166,123,42,0.4)",
            borderBottom: "1px solid rgba(166,123,42,0.4)",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
