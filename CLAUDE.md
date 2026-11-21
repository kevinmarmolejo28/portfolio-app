# portfolio-app

One-page portfolio for Kevin Marmolejo Solis (multimedia engineer, full-stack developer).
Next.js 16 App Router, TypeScript, Tailwind 3.4, next-intl (single `en` locale, no routing),
next-themes (dark by default), GSAP 3 + ScrollTrigger, shadcn/ui primitives.

## Market and copy

- The site is written for a **US audience in a formal register**. Every visible string lives in
  `messages/en.json`; technology names (proper nouns) stay in `src/app/_data/*`.

## Tooling

- **pnpm 11** (`packageManager` in `package.json`). pnpm 11 fails the install when a dependency's
  build script is not approved; the approvals live in `pnpm-workspace.yaml` under `allowBuilds`
  (`@parcel/watcher`, `@swc/core`). Add new ones with `pnpm approve-builds <pkg>` so Vercel installs cleanly.
- Dependency ranges use `~` (patch-only).
- Scripts: `pnpm dev`, `pnpm build`, `pnpm start`, `pnpm lint` / `pnpm lint:fix` (ESLint 9 flat config;
  `next lint` no longer exists in Next 16), `pnpm typecheck`, `pnpm format`.
- Every change passes `pnpm lint` and `pnpm build` before it is done.

## Git flow

- `main` is production. Vercel deploys from `main`; there is no staging branch.
- Commit messages carry the `[Claude]` prefix when written by Claude; no attribution footers.

## Where things live

- Tokens: `src/app/globals.css` (outside `@layer`) mapped in `tailwind.config.ts`. Rule: `.claude/rules/ui/design-system.md`; the why: `STYLE_GUIDE.md`.
- Env: `src/lib/env.ts` only (`NEXT_PUBLIC_SITE_URL` sets the canonical URL for robots, sitemap and Open Graph).
- Home-only components: `src/app/_components/`; home data: `src/app/_data/`; site-wide: `src/components/`; shadcn: `src/components/ui/`.
- Design proposals: `.claude/design/proposals/`.

## Rules

- New UI goes through `/web-standards:screen-design` first; colours only as tokens; the accent is never the CTA.
- Public pages follow `/web-standards:seo-public-pages` (`robots.ts` is deny-by-default; `sitemap.ts` dates are content dates).
