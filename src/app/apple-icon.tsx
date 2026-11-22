import { ImageResponse } from "next/og";

import { loadBrandFonts } from "@/lib/brand-font";

import { BrandMark } from "./_components/brand-mark";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// iOS squares the icon itself, so the disc sits on a graphite tile instead of transparency.
export default async function AppleIcon() {
  const fonts = await loadBrandFonts();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#141517",
        }}
      >
        <BrandMark size={150} fontLoaded={fonts.length === 2} />
      </div>
    ),
    {
      ...size,
      fonts: fonts.length === 2 ? fonts : undefined,
    },
  );
}
