import { ImageResponse } from "next/og";

import { loadBrandFont } from "@/lib/brand-font";

import { BrandMark } from "./_components/brand-mark";

export const contentType = "image/png";

const SIZES = [32, 192, 512] as const;

export function generateImageMetadata() {
  return SIZES.map((size) => ({ id: String(size), size: { width: size, height: size }, contentType }));
}

// Next 16 hands `id` over as a promise.
export default async function Icon({ id }: { id: Promise<string> }) {
  const size = Number(await id);
  const font = await loadBrandFont();
  return new ImageResponse(<BrandMark size={size} fontLoaded={font !== null} />, {
    width: size,
    height: size,
    fonts: font ? [{ name: "Space Grotesk", data: font, weight: 700, style: "normal" }] : undefined,
  });
}
