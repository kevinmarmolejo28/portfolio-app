// Monogram for the generated icons: graphite "KM" on an accent disc. Rendered by next/og outside the
// app's CSS, so the B palette is written as literal hex here on purpose.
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
        fontWeight: 700,
        fontSize: size * 0.5,
        letterSpacing: size * -0.04,
        lineHeight: 1,
        paddingBottom: size * 0.02,
      }}
    >
      KM
    </div>
  );
}
