# Security decisions — portfolio-app

| Date | Decision | Why | Rule |
| --- | --- | --- | --- |
| 2026-11-21 | No API routes, auth, database or uploads exist; nothing in `src/app/api/`. No rate-limit ruleset is configured because there is no endpoint to bound. Add the `/api/` backstop the day the first route appears. | Static one-page site; every link is `mailto:` or an external URL. | security-review §8 |
| 2026-11-21 | `src/lib/env.ts` is the only reader of `process.env` and exposes public values only (`NEXT_PUBLIC_SITE_URL`, `VERCEL_PROJECT_PRODUCTION_URL`). It is imported from server files (`layout.tsx`, `robots.ts`, `sitemap.ts`) only. | No secret exists in this project; nothing may be added to `env.ts` with a `NEXT_PUBLIC_` prefix unless it is publishable. | nextjs-conventions, security-review §1 |
| 2026-11-21 | The Firebase client SDK and `controller/client.js` were removed. The web API key it carried is a client key by design and the Firebase project is unusable on the Spark plan (Storage returns 402), but it remains in git history (`4854235`). | Rotate or delete the `kev-portfolio` Firebase project if it is ever reused. | security-review §1 |
| 2026-11-21 | Every external link opens with `target="_blank" rel="noreferrer"`. | Blocks `window.opener` access and referrer leakage from the portfolio. | security-review §5 |
