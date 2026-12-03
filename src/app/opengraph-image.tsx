import { ImageResponse } from "next/og";

// Required by `output: "export"`; a no-op for the Node build.
export const dynamic = "force-static";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "IntaGrit Technology — SAP, Security, Integration & Software";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#0E1116",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 9999,
              background: "#ffffff",
              color: "#0E1116",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 18,
              fontWeight: 700,
            }}
          >
            IN
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 28, fontWeight: 600 }}>IntaGrit</div>
            <div style={{ fontSize: 18, color: "rgba(255,255,255,0.5)" }}>Technology</div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ fontSize: 58, fontWeight: 500, letterSpacing: -2, lineHeight: 1.15 }}>
            SAP, security, and software,
          </div>
          <div
            style={{
              fontSize: 58,
              fontWeight: 500,
              letterSpacing: -2,
              lineHeight: 1.15,
              display: "flex",
              gap: 16,
            }}
          >
            <span
              style={{
                backgroundImage: "linear-gradient(90deg, #3D5CFF, #9B4DFF)",
                backgroundClip: "text",
                color: "transparent",
                fontStyle: "italic",
              }}
            >
              integrated
            </span>
            <span>around your business.</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.15)",
            paddingTop: 28,
            fontSize: 20,
            color: "rgba(255,255,255,0.55)",
          }}
        >
          <div>SAP · Security · Integration · Software · AI</div>
          <div>intagrit.com</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
