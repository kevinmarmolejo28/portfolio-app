# Style Guide — Kevin Marmolejo portfolio

> Status: **implemented**. See §9 for what is missing.
> Contrast figures are measured (WCAG 2.1, relative luminance formula), not estimated.
> Visual walkthrough with a live light/dark toggle: open [`STYLE_GUIDE.html`](STYLE_GUIDE.html) in a browser.
> Approved on 2026-11-21 from proposal `.claude/design/proposals/b-studio-v2.html`.

---

## 1. The governing principle

**The figure and the work are the content; graphite is the stage, orange only points.**

The site is a one-page portfolio read by recruiters and clients arriving from LinkedIn. The cut-out
portrait and the projects carry the page; the dark graphite surface keeps them in front, and the
orange that was the old site's button colour is demoted to an accent that marks where to look
(overlines, links, the reading-progress line, the arc behind the figure). Dark is the default; light
mode exists for people who prefer it.

Rules that come out of it:

1. The primary action (Email me) is `primary`: light on dark, dark on light. Never orange.
2. Orange (`accent`) informs: overlines, links, focus ring, the arc, the progress line. It never fills a button or a card.
3. Surfaces are flat: hairline borders, no shadows, one radius (6px). Emphasis comes from type size and the accent, not from elevation.

---

## 2. Palette

One system, two modes. Dark is the default (`next-themes`, class strategy, no system detection).

### 2.1 Dark (default)

| Token                              | Hex               | HSL                                 | Contrast                                  | Use                                                       |
| ---------------------------------- | ----------------- | ----------------------------------- | ----------------------------------------- | --------------------------------------------------------- |
| `background`                       | #141517           | 220 7% 8.4%                         | —                                         | Page.                                                     |
| `card`                             | #1C1E21           | 216 8.2% 12%                        | —                                         | Error panels, media placeholders.                         |
| `foreground`                       | #F3F4F6           | 220 14.3% 95.9%                     | **16.60:1** on background                 | Text, the name.                                           |
| `muted`                            | #24272B           | 214.3 8.9% 15.5%                    | —                                         | The disc behind the figure, tech chips, media background. |
| `muted-foreground`                 | #B4B9C2           | 218.6 10.3% 73.3%                   | **9.27:1** on background · 8.48:1 on card | Lead, descriptions, marquee.                              |
| `border` / `input`                 | #2E3237           | 213.3 8.9% 19.8%                    | —                                         | Every hairline.                                           |
| `primary`                          | #F3F4F6           | 220 14.3% 95.9%                     | **16.60:1** with its foreground           | Primary CTA.                                              |
| `primary-foreground`               | #141517           | 220 7% 8.4%                         | —                                         |                                                           |
| `accent`                           | #FC900D           | 32.9 97.6% 52%                      | **7.95:1** on background                  | Overlines, links, arc, progress, focus. Never the CTA.    |
| `accent-soft`                      | #3A2708           | 37.2 75.8% 12.9%                    | 6.20:1 with accent                        | Accent badge background.                                  |
| `success` / `success-soft`         | #4ADE80 / #122B1C | 141.9 69.2% 58% / 144 41% 12%       | 8.68:1                                    | Reserved (no success state on the site today).            |
| `warning` / `warning-soft`         | #FCD34D / #342B0C | 45.9 96.7% 64.5% / 46.5 62.5% 12.5% | 9.73:1                                    | Reserved.                                                 |
| `destructive` / `destructive-soft` | #F87171 / #3D1A1A | 0 90.6% 70.8% / 0 40.2% 17.1%       | 5.58:1                                    | Reserved.                                                 |
| `ring`                             | #FC900D           | 32.9 97.6% 52%                      | —                                         | Focus ring.                                               |

### 2.2 Light

| Token                | Hex               | HSL              | Contrast                                  | Use                                                                                   |
| -------------------- | ----------------- | ---------------- | ----------------------------------------- | ------------------------------------------------------------------------------------- |
| `background`         | #F6F7F8           | 210 12.5% 96.9%  | —                                         | Page.                                                                                 |
| `card`               | #FFFFFF           | 0 0% 100%        | —                                         |                                                                                       |
| `foreground`         | #141517           | 220 7% 8.4%      | **17.03:1** on background                 |                                                                                       |
| `muted`              | #ECEEF0           | 210 11.8% 93.3%  | —                                         |                                                                                       |
| `muted-foreground`   | #525860           | 214.3 7.9% 34.9% | **6.70:1** on background · 7.18:1 on card |                                                                                       |
| `border` / `input`   | #DDE0E4           | 214.3 11.5% 88%  | —                                         |                                                                                       |
| `primary`            | #141517           | 220 7% 8.4%      | **17.03:1** with its foreground           | Primary CTA.                                                                          |
| `primary-foreground` | #F6F7F8           | 210 12.5% 96.9%  | —                                         |                                                                                       |
| `accent`             | #8F4B00           | 31.5 100% 28%    | **6.17:1** on background                  | The brand orange #FC900D gives 2.4:1 on white and fails AA, so light mode darkens it. |
| `accent-soft`        | #FFE9CF           | 32.5 100% 90.6%  | 5.61:1 with accent                        |                                                                                       |
| `success` / soft     | #166534 / #DCFCE7 |                  | 6.49:1                                    | Reserved.                                                                             |
| `warning` / soft     | #92400E / #FEF3C7 |                  | 6.37:1                                    | Reserved.                                                                             |
| `destructive` / soft | #B91C1C / #FEE2E2 |                  | 5.30:1                                    | Reserved.                                                                             |
| `ring`               | #8F4B00           | 31.5 100% 28%    | —                                         |                                                                                       |

### 2.3 Colour usage rules

- `accent` points, it never acts: no orange buttons, no orange fills behind content.
- The portrait sits on `muted` (the disc), never on `accent`: the black vest would otherwise merge with the graphite background.
- Any semantic state that appears later is text + icon, never colour alone.

---

## 3. Typography

### 3.1 Display — **Space Grotesk**

Headlines, the name, project titles, the contact statement, stat values. Weights 500/600/700 via
`next/font/google` (`--font-display`). Technical without being generic. Never below 20px except the
project number (14px, bold, tracked).

### 3.2 UI and body — **Inter**

Everything else, weights 400/500/600 (`--font-sans`). Stat values and any future price or code use
`tabular`. Tech chips and the marquee use the system monospace stack (`font-mono`).

### 3.3 Scale

| Role                | Size                        | Family        | Weight | Line height | Tracking                   |
| ------------------- | --------------------------- | ------------- | ------ | ----------- | -------------------------- |
| name (hero)         | clamp(3.4rem, 11vw, 8.2rem) | Space Grotesk | 700    | 0.92        | -0.045em                   |
| statement (contact) | 2.6rem / 4.6rem (lg)        | Space Grotesk | 700    | 1           | -0.04em                    |
| `h1`                | 3rem                        | Space Grotesk | 700    | 1.1         | -0.02em                    |
| `h2`                | 1.75rem                     | Space Grotesk | 600    | 1.2         | -0.02em                    |
| project title       | 1.5rem                      | Space Grotesk | 600    | 1.25        | —                          |
| `h3`                | 1.25rem                     | Inter         | 600    | 1.3         | —                          |
| `body-lg`           | 1.125rem                    | Inter         | 400    | 1.6         | —                          |
| `body`              | 1rem                        | Inter         | 400    | 1.6         | —                          |
| `body-sm`           | 0.875rem                    | Inter         | 400    | 1.5         | —                          |
| `caption`           | 0.8125rem                   | Inter         | 400    | 1.4         | —                          |
| `overline`          | 0.75rem                     | Inter / mono  | 600    | 1.2         | 0.1em, uppercase, `accent` |

**Measure width:** running text never exceeds 65ch; project descriptions 48ch.

---

## 4. Shape, border and elevation

### 4.1 Radii

| Token                            | Value | Use                                                                                |
| -------------------------------- | ----- | ---------------------------------------------------------------------------------- |
| `--radius` (`rounded-lg` / `md`) | 6px   | Buttons, media, panels.                                                            |
| `sm`                             | 4px   | Tech chips.                                                                        |
| `--radius-photo`                 | 2px   | Reserved for user images on a white mat; the portrait is a cut-out and needs none. |

### 4.2 Shadows

None. Hairline borders (`border-border`, 1px) are the whole edge. Buttons and controls are flat.

### 4.3 Spacing

Section padding 36px (mobile) / 64px (lg); 16px side gutters on mobile, container max 1240px.
Rows inside Skills and Projects are separated by hairlines, not by cards.

### 4.4 Control height

Default control 44px; nothing interactive below 36px (the nav's LinkedIn button is 36px, in a row made only of controls).

---

## 5. Motion

GSAP 3 + ScrollTrigger, everything inside `gsap.matchMedia("(prefers-reduced-motion: no-preference)")`
so reduced-motion users get a static page with every element visible.

| What             | Values                                                                                                                                       |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Hero entrance    | overline → name → figure (y 28 → 0, 0.9s) → arc (scale 0.92 → 1, 1.2s) → lead, CTAs, stats (stagger 0.07s) → scroll hint; ease `power3.out`. |
| Section reveals  | y 18 → 0, opacity 0 → 1, 0.6s `power3.out`, once, trigger at 90% of the viewport; siblings staggered 70ms.                                   |
| Figure parallax  | 6% of the hero height, scrubbed.                                                                                                             |
| Reading progress | 2px `accent` line under the nav, `scaleX` scrubbed over the whole page.                                                                      |
| Marquee          | 40s linear loop, pauses on hover, static for reduced motion (`motion-safe:`).                                                                |
| Hover            | Colour only, 180ms. No translate, no scale, no shadow.                                                                                       |

---

## 6. Implementation

The tokens live in the code; this document explains them.

| What                                                    | Where                                    |
| ------------------------------------------------------- | ---------------------------------------- |
| Colour tokens, radii                                    | `src/app/globals.css` (outside `@layer`) |
| Class mapping, type scale, marquee keyframes, `tabular` | `tailwind.config.ts`                     |
| Fonts, theme provider, viewport                         | `src/app/layout.tsx`                     |
| GSAP registration and the reduced-motion query          | `src/lib/gsap.ts`                        |
| Primitives (shadcn)                                     | `src/components/ui/*`                    |
| Copy                                                    | `messages/en.json` (US English, formal)  |
| Home data (projects, skill groups, marquee)             | `src/app/_data/*`                        |

---

## 7. Components and patterns

- **Buttons:** `primary` (CTA), `outline` (secondary). Flat, colour-shift hover, never disabled.
- **Tech chips:** `TechBadge` — `muted` background, monospace, 4px radius, no border.
- **Section head:** `h2` + muted lead, then hairline rows.
- **Projects:** numbered `01`–`05` in accent, media and copy in two columns from lg, media side alternating.
- **Media error:** muted panel with the message and an outline "Open site" button when a site exists.
- **Reveal:** wrap any block in `Reveal` (`src/app/_components/reveal.tsx`); pass `delay` to stagger siblings.

## 8. Alternatives considered and discarded

**A — Paper.** Light warm paper, Fraunces + Inter, ink CTA and amber accent. Discarded: Kevin wanted
to keep the graphite + orange identity the site already had.

**C — Bento.** Cool neutral palette, blue CTA, teal accent, Manrope + IBM Plex Sans, everything on a
grid of tiles. Discarded: the tiles shrank the project videos and the grid lost its point on mobile.

**B (v1).** Same palette as the final, but the photo framed in a light mat beside the text and the
sections as stacked cards. Discarded for v2, which composes the page around the cut-out figure and
replaces cards with hairline rows and numbered projects.

## 9. What is missing

- A production domain: `NEXT_PUBLIC_SITE_URL` must be set on Vercel for `robots.txt`, the sitemap and Open Graph URLs.
- The old "4 years developing websites" claim was dropped from the copy pending an up-to-date figure.
- Success / warning / destructive tokens are defined but unused; they are there for future states.
