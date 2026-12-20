import { ImageResponse } from "next/og";
export const dynamic = "force-static";
export const alt = "Rashal Jeet Singh — Student Researcher";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(<div style={{ width: "100%", height: "100%", background: "#ffffff", color: "#1f2328", padding: "80px", display: "flex", flexDirection: "column", justifyContent: "center", gap: 20 }}>
    <div style={{ fontSize: 72, fontWeight: 600 }}>Rashal Jeet Singh</div>
    <div style={{ fontSize: 32, color: "#59636e" }}>Student researcher · SRM Institute of Science and Technology</div>
    <div style={{ fontSize: 28, color: "#1a5fb4" }}>Mechanistic interpretability · Multi-agent systems · AI safety</div>
  </div>, size);
}
