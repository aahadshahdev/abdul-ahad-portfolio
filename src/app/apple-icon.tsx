import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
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
          backgroundColor: "#090a0c",
          border: "6px solid #e5a93c",
          color: "#f4f4f0",
          fontSize: 64,
          fontWeight: 700,
          letterSpacing: "-0.05em",
        }}
      >
        AAS
      </div>
    ),
    { ...size }
  );
}
