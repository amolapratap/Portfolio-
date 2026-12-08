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
          backgroundColor: "#08090b",
          borderRadius: 36,
          border: "4px solid #c8ff2e",
          color: "#f4f5f7",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 72,
            fontWeight: 800,
            letterSpacing: "-0.05em",
            lineHeight: 1,
          }}
        >
          AP
        </div>
        <div
          style={{
            marginTop: 8,
            width: 44,
            height: 4,
            backgroundColor: "#c8ff2e",
            borderRadius: 2,
          }}
        />
      </div>
    ),
    { ...size }
  );
}
