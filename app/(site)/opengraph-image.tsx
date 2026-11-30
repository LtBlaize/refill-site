import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const alt = "Samgyupbob - Eat all you can grilled pork, chicken and beef in Santa Rosa, Laguna";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const file = await readFile(path.join(process.cwd(), "public", "logo.png"));
  // PNG header: width at byte 16, height at byte 20 (big-endian)
  const logoW = file.readUInt32BE(16);
  const logoH = file.readUInt32BE(20);
  const scale = Math.min(700 / logoW, 330 / logoH);
  const w = Math.round(logoW * scale);
  const h = Math.round(logoH * scale);
  const src = `data:image/png;base64,${file.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#F4F1DA",
          color: "#341410",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} width={w} height={h} alt="" />
          <div style={{ fontSize: 68, fontWeight: 800, marginTop: 28, lineHeight: 1.05 }}>Eat All You Can!</div>
        </div>
        <div
          style={{
            height: 96,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#341410",
            color: "#E8D5B5",
            fontSize: 36,
          }}
        >
          Brgy. Dila, Santa Rosa, Laguna
        </div>
      </div>
    ),
    size,
  );
}