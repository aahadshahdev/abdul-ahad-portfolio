import { ImageResponse } from "next/og";

export const alt =
  "Abdul Ahad Shah — Software Engineer (.NET, Angular & Full-Stack)";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#090a0c",
          padding: "64px",
          border: "1px solid rgba(255,255,255,0.12)",
          color: "#f4f4f0",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid rgba(255,255,255,0.1)",
            paddingBottom: "24px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <div
              style={{
                width: "48px",
                height: "48px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "1px solid #e5a93c",
                backgroundColor: "#111318",
                fontSize: 20,
                fontWeight: 700,
              }}
            >
              AAS
            </div>
            <span
              style={{
                fontSize: 20,
                color: "#9ca3af",
              }}
            >
              ABDUL AHAD SHAH · PORTFOLIO
            </span>
          </div>

          <span
            style={{
              fontSize: 18,
              color: "#7dd3fc",
            }}
          >
            PAKISTAN
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: 66,
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
            }}
          >
            I Build Digital Products.
          </div>
          <div
            style={{
              fontSize: 66,
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
              color: "#e5a93c",
            }}
          >
            I Engineer Experiences.
          </div>
          <div
            style={{
              marginTop: "12px",
              fontSize: 26,
              color: "#9ca3af",
              maxWidth: "920px",
              lineHeight: 1.4,
            }}
          >
            Software Engineer working across .NET Core, Angular, React, Node.js,
            PostgreSQL, and AI-powered application systems.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: "24px",
            fontSize: 18,
            color: "#9ca3af",
          }}
        >
          <span>.NET · ANGULAR · FULL-STACK · AI SYSTEMS</span>
          <span style={{ color: "#e5a93c" }}>ahaddev12@gmail.com</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
