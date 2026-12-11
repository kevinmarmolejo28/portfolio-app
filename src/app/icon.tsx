import { ImageResponse } from "next/og";

import { loadBrandFonts } from "@/lib/brand-font";

import { BrandMark } from "./_components/brand-mark";

export const contentType = "image/png";

const SIZES = [32, 192, 512] as const;

export function generateImageMetadata() {
  return SIZES.map((size) => ({
    id: String(size),
    size: { width: size, height: size },
    contentType,
  }));
}

// Next 16 hands `id` over as a promise.
export default async function Icon({ id }: { id: Promise<string> }) {
  const size = Number(await id);
  const fonts = await loadBrandFonts();
  return new ImageResponse(<BrandMark size={size} fontLoaded={fonts.length === 2} />, {
    width: size,
    height: size,
    fonts: fonts.length === 2 ? fonts : undefined,
  });
}
