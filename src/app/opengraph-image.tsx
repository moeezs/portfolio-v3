import { ImageResponse } from "next/og";

/* link preview card (linkedin, imessage, discord...) */

export const alt = "moeez · software engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          padding: "96px 104px",
          background: "#161616",
          backgroundImage: "radial-gradient(ellipse 90% 60% at 50% -10%, rgba(200, 184, 168, 0.12), transparent 70%)",
          color: "#e8e4df",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, letterSpacing: -2 }}>moeez</div>
          <div style={{ fontSize: 40, color: "#9a9590", marginTop: 12 }}>software engineer</div>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 28,
            color: "#5a554f",
            borderTop: "2px solid rgba(90, 85, 79, 0.4)",
            paddingTop: 28,
          }}
        >
          moeezs.com
        </div>
      </div>
    ),
    size,
  );
}
