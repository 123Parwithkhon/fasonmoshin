import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column",
      justifyContent: "center", padding: 80, background: "#202326", color: "#fff" }}>
      <div style={{ fontSize: 110 }}>FasonMoshin</div>
      <div style={{ width: 220, height: 14, background: "#ffc61a" }} />
    </div>,
    size,
  );
}