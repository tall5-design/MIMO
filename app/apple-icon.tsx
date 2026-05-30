import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// MIMO rocket mark on the dark brand square, rendered at apple-touch size.
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0a0a0a",
        }}
      >
        <svg width="120" height="120" viewBox="0 0 32 32">
          <path d="M11 16.4 L6.8 22 L11 21.2 Z" fill="#036c41" />
          <path d="M21 16.4 L25.2 22 L21 21.2 Z" fill="#036c41" />
          <path d="M13.6 21 L18.4 21 L17.4 23.4 L14.6 23.4 Z" fill="#036c41" />
          <path
            d="M16 2.8 C12.3 6.4 11 11.2 11 15.8 L11 20.4 C11 21.1 11.5 21.6 12.2 21.6 L19.8 21.6 C20.5 21.6 21 21.1 21 20.4 L21 15.8 C21 11.2 19.7 6.4 16 2.8 Z"
            fill="#05ce78"
          />
          <circle cx="16" cy="12" r="2.7" fill="#04231a" />
        </svg>
      </div>
    ),
    { ...size },
  );
}
