import { ImageResponse } from "next/og";
import { PROFILE } from "./data/portfolio";

export const alt = `${PROFILE.name} — Software Engineer`;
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
          backgroundColor: "#090909",
          color: "#eae7e0",
          padding: "72px 84px",
          border: "1px solid #1f1f1d",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              fontSize: 28,
              fontWeight: 300,
              letterSpacing: "0.2em",
            }}
          >
            <span>RS</span>
            <span style={{ color: "#bdd964" }}>.</span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 15,
              color: "#7d7c78",
              letterSpacing: "0.24em",
            }}
          >
            MIT-WPU PUNE · B.TECH CSE &apos;27
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 78,
              fontWeight: 300,
              lineHeight: 0.96,
              letterSpacing: "0.04em",
            }}
          >
            RISHANT SINGH
          </div>
          <div
            style={{
              fontSize: 18,
              color: "#9a9891",
              letterSpacing: "0.28em",
            }}
          >
            SOFTWARE ENGINEER
          </div>
          <div
            style={{
              fontSize: 22,
              color: "#7d7c78",
              maxWidth: "780px",
              lineHeight: 1.5,
              marginTop: 8,
            }}
          >
            Backend engineering, AI-powered applications, and practical software systems.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #1f1f1d",
            paddingTop: 24,
            fontSize: 16,
            color: "#666560",
            letterSpacing: "0.1em",
          }}
        >
          <span>github.com/rzzant</span>
          <span>singhrishant10@gmail.com</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
