import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Tom Marchal — Développeur web freelance React";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px",
          color: "white",
          background: "linear-gradient(135deg, #18181b 0%, #3b0764 55%, #7c3aed 100%)",
        }}
      >
        <div style={{ display: "flex", color: "#d8b4fe", fontSize: 28, letterSpacing: 4 }}>
          // PORTFOLIO
        </div>
        <div style={{ display: "flex", fontSize: 76, fontWeight: 800, marginTop: 28 }}>
          Tom Marchal
        </div>
        <div style={{ display: "flex", fontSize: 40, marginTop: 16, color: "#e9d5ff" }}>
          Développeur web freelance React
        </div>
        <div style={{ display: "flex", fontSize: 26, marginTop: 42, color: "#d4d4d8" }}>
          Sites modernes, rapides et sur mesure.
        </div>
      </div>
    ),
    size,
  );
}
