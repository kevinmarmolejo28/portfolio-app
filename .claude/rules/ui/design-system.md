---
paths:
  - "src/app/globals.css"
  - "tailwind.config.ts"
  - "src/app/layout.tsx"
  - "src/components/ui/*.tsx"
  - "**/*.tsx"
---

<!-- Written by /web-standards:design-system on 2026-11-21 from proposal b-studio-v2. Keep under 60 lines:
the why lives in STYLE_GUIDE.md. -->

# Design system — `STYLE_GUIDE.md` is authoritative

The palette, type scale, radii and motion rules live in `STYLE_GUIDE.md`, with a rendered
walkthrough in `STYLE_GUIDE.html` (open it in a browser). Read the guide before adding UI; a new screen
goes through `/web-standards:screen-design`. The governing principle: **the figure and the work are
the content; graphite is the stage, orange only points.**

## Styling rules

- Tailwind utility classes ONLY. No CSS modules, no styled-components, no inline styles.
- Use `cn()` from `src/lib/utils.ts` for conditional classes.

## Rules that are not negotiable

- **Never hardcode a colour.** Tokens by role: `background`, `foreground`, `card`, `muted`,
  `muted-foreground`, `border`, `input`, `primary`, `primary-foreground`, `accent`, `accent-soft`,
  `success`, `warning`, `destructive` (each with `-soft`), `ring`. The only literal hex lives in
  `src/app/opengraph-image.tsx`, the generated icons (`icon.tsx`, `apple-icon.tsx`, `_components/brand-mark.tsx`) and the `themeColor` entries of `layout.tsx`.
- **Colour tokens live OUTSIDE `@layer` in `src/app/globals.css`**, as HSL channels, in `:root` (light) and `.dark`.
- **`accent` (orange, #FC900D dark / #8F4B00 light) is NOT the primary CTA.** The CTA is `primary`
  (light on dark, dark on light). Orange only points: overlines, links, focus, the arc, the progress line.
- **Semantic state is text + icon, never colour alone.**
- **Stat values, prices and codes get `tabular`.**
- The portrait sits on `muted` (the disc), never on `accent`. User images, if they ever appear, use `rounded-photo` (2px) on a white mat.
- Display type (`font-display`, Space Grotesk) is for the name, headings, project titles and statement numbers only, never below 20px (exception: the 14px project number).
- Buttons and controls are flat (no shadow, no gradient), 44px default, never disabled; hover is a colour shift only. `Switch` green on / grey off if one is ever added.
- One radius: 6px (`rounded-lg`/`md`); chips 4px. No shadows anywhere.

## Motion

- GSAP 3 + ScrollTrigger from `src/lib/gsap.ts`; every tween inside `gsap.matchMedia(MOTION_OK)` so
  reduced motion gets a static, fully visible page. CSS animations use `motion-safe:`.
- Reveals: `Reveal` wrapper, y 18 → 0 + fade, 600ms `power3.out`, once, siblings staggered 70ms.
- No scale, bounce or translate on hover. Nothing moves faster than 180ms or slower than 1.2s.

## Fonts

**Inter** (`font-sans`, `--font-sans`) + **Space Grotesk** (`font-display`, `--font-display`),
via `next/font/google`. Dark mode: class-based via next-themes, dark by default, no system detection.

## Screens and patterns already defined

- Home: sticky nav + progress line, hero with the cut-out figure on a `muted` disc and an accent arc,
  tech marquee, Skills as sticky intro + hairline rows, Projects as a numbered list with alternating
  media, Contact as a statement + large email link, hairline footer.
- Copy lives in `messages/en.json` (US English, formal); home data in `src/app/_data/*`.

The generic rules: `/web-standards:design-tokens`.
