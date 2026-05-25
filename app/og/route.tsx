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
            gap: "12px",
            fontSize: 24,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#05ce78",
            fontWeight: 600,
          }}
        >
          <span style={{ width: 10, height: 10, borderRadius: 9999, background: "#05ce78", display: "block" }} />
          MIMO · Crowdfunding agency
        </div>
        <div
          style={{
            marginTop: "auto",
            fontSize: 96,
            lineHeight: 1,
            letterSpacing: "-0.04em",
            fontWeight: 700,
            display: "flex",
            flexWrap: "wrap",
          }}
        >
          We launch hardware that{" "}
          <span style={{ color: "#05ce78", marginLeft: 16 }}>actually funds.</span>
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
          <span>$30M+ raised</span>
          <span>·</span>
          <span>100+ campaigns</span>
          <span>·</span>
          <span>Since 2016</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    },
  );
}
