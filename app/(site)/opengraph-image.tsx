import { ImageResponse } from "next/og";

export const alt = "Samgyupbob - Eat all you can grilled pork, chicken and beef in Santa Rosa, Laguna";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "#341410",
          color: "#FFFDF9",
        }}
      >
        <div style={{ fontSize: 120, fontWeight: 800, lineHeight: 1.05 }}>SAMGYUPBOB</div>
        <div style={{ fontSize: 72, fontWeight: 800, marginTop: 12, color: "#D4B483", lineHeight: 1.05 }}>Eat All You Can!</div>
        <div style={{ fontSize: 36, marginTop: 40, color: "#E8D5B5" }}>Brgy. Dila, Santa Rosa, Laguna</div>
      </div>
    ),
    size,
  );
}