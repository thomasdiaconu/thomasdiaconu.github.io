import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Same monogram as icon.svg, opaque and unrounded: iOS applies its own mask.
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
          background: "#171717",
        }}
      >
        <svg width="180" height="180" viewBox="0 0 64 64">
          <path fill="#ffffff" d="M8 18h22v7h-7.5v21h-7V25H8z" />
          <path
            fill="#ffffff"
            fillRule="evenodd"
            d="M34 18h9a14 14 0 0 1 0 28h-9zm7 7v14h2a7 7 0 0 0 0-14z"
          />
        </svg>
      </div>
    ),
    size,
  );
}
