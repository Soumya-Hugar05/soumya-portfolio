import { ImageResponse } from "next/og";
import { profile } from "@/content/portfolio";

export const alt = `${profile.name}, ${profile.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#0b0b0a",
          color: "#f0ede6",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28, color: "#9b968b" }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: "#ff6b2c" }} />
          {profile.location}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 120, fontWeight: 700, letterSpacing: -5, lineHeight: 1 }}>{profile.name}</div>
          <div style={{ marginTop: 28, fontSize: 36, color: "#9b968b" }}>{profile.headline}</div>
        </div>
      </div>
    ),
    size,
  );
}
