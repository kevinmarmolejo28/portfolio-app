// Monogram for the generated icons: a bold K and a light M, as in the wordmark, on an accent disc.
// Rendered by next/og outside the app's CSS, so the B palette is written as literal hex on purpose.
export function BrandMark({ size, fontLoaded }: { size: number; fontLoaded: boolean }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "50%",
        background: "#FC900D",
        color: "#141517",
        fontFamily: fontLoaded ? "Space Grotesk" : "sans-serif",
        fontSize: size * 0.54,
        lineHeight: 1,
        paddingBottom: size * 0.03,
      }}
    >
      <span style={{ fontWeight: 700 }}>K</span>
      <span style={{ fontWeight: 300, marginLeft: size * -0.03 }}>M</span>
    </div>
  );
}
