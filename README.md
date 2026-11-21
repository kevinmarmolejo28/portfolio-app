# portfolio-app

Kevin Marmolejo's portfolio: a one-page site built with Next.js 16 (App Router), TypeScript,
Tailwind CSS 3.4, next-intl, next-themes and GSAP.

## Scripts

```bash
pnpm install     # pnpm 11; build-script approvals live in pnpm-workspace.yaml
pnpm dev         # http://localhost:3000
pnpm lint        # ESLint 9 (flat config)
pnpm typecheck
pnpm build
pnpm start
```

## Deploy

The site deploys to Vercel from `main`. Set `NEXT_PUBLIC_SITE_URL` (for example
`https://your-domain.com`) in the project's environment so `robots.txt`, the sitemap and the Open
Graph URLs point at the production domain; without it the site falls back to Vercel's production URL.

## Design

The design system is documented in `STYLE_GUIDE.md` (open `STYLE_GUIDE.html` for the rendered
walkthrough). Copy lives in `messages/en.json`; project and skill data in `src/app/_data/`.
