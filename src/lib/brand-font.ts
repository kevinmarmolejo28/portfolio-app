// Space Grotesk 700 as TTF for next/og renderers (satori cannot read woff2). Fetched at build time;
// when Google Fonts is unreachable the renderer falls back to its bundled sans.
const CSS_URL = "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@700&text=KM";

export async function loadBrandFont(): Promise<ArrayBuffer | null> {
  try {
    // A UA without woff2 support makes Google return a TTF source.
    const css = await fetch(CSS_URL, { headers: { "User-Agent": "Mozilla/5.0 (compatible; satori)" } }).then(
      (r) => r.text(),
    );
    const url = css.match(/src: url\(([^)]+)\) format\('(?:truetype|opentype)'\)/)?.[1];
    if (!url) return null;
    return await fetch(url).then((r) => r.arrayBuffer());
  } catch {
    return null;
  }
}
