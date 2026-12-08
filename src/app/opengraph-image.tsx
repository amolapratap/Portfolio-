import { ImageResponse } from "next/og";

export const alt = "Amol Pratap — Full Stack Developer & Software Engineer";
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
          backgroundColor: "#08090b",
          backgroundImage:
            "radial-gradient(circle at 82% 18%, rgba(200, 255, 46, 0.14), transparent 45%), linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 48px 48px, 48px 48px",
          padding: "64px 72px",
          color: "#f4f5f7",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 8,
                border: "1.5px solid #c8ff2e",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 800,
                fontSize: 18,
              }}
            >
              AP
            </div>
            <span
              style={{
                fontSize: 22,
                color: "#a1a7b3",
                letterSpacing: "0.02em",
              }}
            >
              amolpratap.com
            </span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "8px 16px",
              borderRadius: 999,
              border: "1px solid rgba(200, 255, 46, 0.35)",
              backgroundColor: "rgba(200, 255, 46, 0.08)",
              color: "#c8ff2e",
              fontSize: 16,
              fontWeight: 600,
            }}
          >
            Full Stack Developer · Software Engineer
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 72,
              fontWeight: 800,
              letterSpacing: "-0.04em",
              lineHeight: 1.05,
            }}
          >
            Amol Pratap
          </div>
          <div
            style={{
              fontSize: 30,
              color: "#a1a7b3",
              maxWidth: 920,
              lineHeight: 1.35,
            }}
          >
            Building ideas into real-world products. Creator of AlphaResult
            (Web & Android), B.Tech CSE (2023–2027), and IIT Madras Diplomas in
            Data Science & Programming.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: 24,
            fontSize: 18,
            color: "#a1a7b3",
          }}
        >
          <span>Next.js · React Native · TypeScript · Python · FastAPI · MongoDB</span>
          <span style={{ color: "#c8ff2e", fontWeight: 700 }}>
            alpharesult.in
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
