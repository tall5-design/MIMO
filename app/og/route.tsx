import { ImageResponse } from "next/og";

export const runtime = "edge";

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#0a0a0a",
          color: "#fafafa",
          padding: "80px",
          fontFamily: "Inter",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            fontSize: 24,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#05ce78",
            fontWeight: 600,
          }}
        >
          <svg width="40" height="40" viewBox="0 0 32 32" fill="none">
            <path
              d="M7 24 L7 11 L16 18.5 L25 11 L25 24"
              stroke="#fafafa"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M16 16 L16 6 M12.5 9.5 L16 6 L19.5 9.5"
              stroke="#05ce78"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          MIMO · Premium Kickstarter launch partner
        </div>
        <div
          style={{
            marginTop: "auto",
            fontSize: 96,
            lineHeight: 1,
            letterSpacing: "0",
            fontWeight: 700,
            display: "flex",
            flexWrap: "wrap",
          }}
        >
          Win backers before{" "}
          <span style={{ color: "#05ce78", marginLeft: 16 }}>they scroll past.</span>
        </div>
        <div
          style={{
            marginTop: 40,
            fontSize: 28,
            color: "#a1a1aa",
            display: "flex",
            gap: 24,
          }}
        >
          <span>$8K full-service package</span>
          <span>·</span>
          <span>EN + 中文 copy</span>
          <span>·</span>
          <span>Hong Kong</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    },
  );
}
