import { ImageResponse } from "next/og";

export const alt = "Samgyupbob Unlimited - Unlimited K-BBQ in Santa Rosa, Laguna";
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
          background: "#2A1D17",
          color: "#FFFDF9",
        }}
      >
        <div style={{ fontSize: 34, color: "#D4B483", letterSpacing: 4 }}>UNLIMITED K-BBQ</div>
        <div style={{ fontSize: 104, fontWeight: 800, marginTop: 16, lineHeight: 1.05 }}>SAMGYUPBOB</div>
        <div style={{ fontSize: 104, fontWeight: 800, color: "#C84B31", lineHeight: 1.05 }}>UNLIMITED</div>
        <div style={{ fontSize: 36, marginTop: 36, color: "#E8D5B5" }}>Brgy. Dila, Santa Rosa, Laguna</div>
      </div>
    ),
    size,
  );
}