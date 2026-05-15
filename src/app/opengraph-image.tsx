import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt = "Krishnanjali — Where tradition takes form.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background:
            "radial-gradient(ellipse at 50% 45%, #5e0f0f 0%, #3a0808 60%, #1a0606 100%)",
          fontFamily: "Georgia, serif",
          color: "#e0b73d",
          padding: 80,
          position: "relative",
        }}
      >
        {/* Gold frame */}
        <div
          style={{
            position: "absolute",
            inset: 40,
            border: "1.5px solid rgba(224,183,61,0.35)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 52,
            border: "0.75px solid rgba(224,183,61,0.18)",
            display: "flex",
          }}
        />

        {/* Eyebrow */}
        <div
          style={{
            fontSize: 26,
            letterSpacing: "0.4em",
            textTransform: "uppercase",
            color: "#f0d365",
            opacity: 0.8,
            display: "flex",
          }}
        >
          Est. 1993 · Kerala
        </div>

        {/* Title */}
        <div
          style={{
            fontSize: 200,
            fontWeight: 500,
            marginTop: 32,
            color: "#fbf0c4",
            letterSpacing: "-0.02em",
            display: "flex",
            textShadow: "0 0 40px rgba(224,183,61,0.25)",
          }}
        >
          Krishnanjali
        </div>

        {/* Gold dot divider */}
        <div
          style={{
            marginTop: 28,
            display: "flex",
            alignItems: "center",
            gap: 16,
          }}
        >
          <div style={{ width: 90, height: 1, background: "rgba(224,183,61,0.7)" }} />
          <div
            style={{
              width: 8,
              height: 8,
              background: "#e0b73d",
              transform: "rotate(45deg)",
            }}
          />
          <div style={{ width: 90, height: 1, background: "rgba(224,183,61,0.7)" }} />
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontSize: 46,
            fontStyle: "italic",
            marginTop: 32,
            color: "#fbf0c4",
            opacity: 0.92,
            display: "flex",
          }}
        >
          Where tradition takes form.
        </div>
      </div>
    ),
    { ...size },
  );
}
