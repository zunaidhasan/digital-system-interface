import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Zunaid Hasan — AI Engineer & Full-Stack Developer";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#000000",
          color: "#ffffff",
          padding: 64,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 24,
            letterSpacing: 6,
            textTransform: "uppercase",
          }}
        >
          <span>ZUNAID HASAN / ZH-001</span>
          <span>SYS_AUTH ● ACTIVE</span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 96,
            fontWeight: 700,
            lineHeight: 1,
            letterSpacing: -4,
          }}
        >
          <span>AI ENGINEER</span>
          <span>FULL-STACK</span>
          <span>DEVELOPER</span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 22,
            letterSpacing: 4,
            textTransform: "uppercase",
          }}
        >
          <span>BUILDING DIGITAL SYSTEMS</span>
          <span>DHAKA / BD — 2026</span>
        </div>
      </div>
    ),
    size,
  );
}
