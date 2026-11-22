// Space Grotesk as TTF for next/og renderers (satori cannot read woff2): 700 for the K, 300 for the M.
// Fetched at build time; when Google Fonts is unreachable the renderer falls back to its bundled sans.
type Weight = 300 | 700;

export interface BrandFont {
  name: string;
  data: ArrayBuffer;
  weight: Weight;
  style: "normal";
}

async function fetchWeight(weight: Weight, text: string): Promise<BrandFont | null> {
  try {
    const cssUrl = `https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@${weight}&text=${text}`;
    // A UA without woff2 support makes Google return a TTF source.
    const css = await fetch(cssUrl, { headers: { "User-Agent": "Mozilla/5.0 (compatible; satori)" } }).then(
      (r) => r.text(),
    );
    const url = css.match(/src: url\(([^)]+)\) format\('(?:truetype|opentype)'\)/)?.[1];
    if (!url) return null;
    const data = await fetch(url).then((r) => r.arrayBuffer());
    return { name: "Space Grotesk", data, weight, style: "normal" };
  } catch {
    return null;
  }
}

export async function loadBrandFonts(): Promise<BrandFont[]> {
  const fonts = await Promise.all([fetchWeight(700, "K"), fetchWeight(300, "M")]);
  return fonts.filter((font): font is BrandFont => font !== null);
}
