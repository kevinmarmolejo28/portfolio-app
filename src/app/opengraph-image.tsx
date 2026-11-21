import { ImageResponse } from "next/og";

import { site } from "@/lib/site";

export const alt = "Kevin Marmolejo — Multimedia Engineer & Full-Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Rendered outside the app's CSS: literal colours are the one allowed exception (the B palette).
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: 72,
          background: "#141517",
          color: "#F3F4F6",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ width: 96, height: 6, background: "#FC900D", marginBottom: 32 }} />
        <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>
          {site.name}
        </div>
        <div style={{ fontSize: 32, color: "#B4B9C2", marginTop: 24 }}>
          Multimedia Engineer · Full-Stack Developer
        </div>
      </div>
    ),
    size,
  );
}
