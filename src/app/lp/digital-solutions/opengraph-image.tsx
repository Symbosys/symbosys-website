import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Symbosys — Custom software, websites and mobile apps";

export default function CampaignImage() {
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", flexDirection: "column", justifyContent: "center",
      padding: 86, color: "#10132b", background: "linear-gradient(120deg, #fff 10%, #f2efff 65%, #b6acff)" }}>
      <div style={{ fontSize: 36, fontWeight: 700, color: "#4b2bee", letterSpacing: 6, marginBottom: 50 }}>SYMBOSYS</div>
      <div style={{ fontSize: 86, fontWeight: 700, lineHeight: 1.1, letterSpacing: -4 }}>Custom software, websites & apps</div>
      <div style={{ fontSize: 86, fontWeight: 700, color: "#6435ef", letterSpacing: -4 }}>for your business.</div>
    </div>, size
  );
}
