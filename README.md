# WouldAPeasant.com

One-page Next.js humor tool: type a modern thing, get a deterministic “medieval peasant” reaction card. **No external AI APIs**—only local templates, keyword categories, and a seeded hash.

## Requirements

- Node 20+ recommended
- npm (ships with Node)

## Scripts

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm start
npm test         # Vitest (generator + safety + copy formatting)
npm run lint
```

## Product & QA docs

- [docs/product-plan.md](docs/product-plan.md)

## Releases & rollback

- **Baseline (pre–medieval-UX overhaul):** tag `baseline-pre-medieval-ux` — rollback or diff with  
  `git checkout baseline-pre-medieval-ux` (detached HEAD) or  
  `git checkout -b rollback-ux baseline-pre-medieval-ux`.
- Feature work landed on branch `feature/medieval-ux-gamification`; merge to `main` when satisfied.
- **After a big UX merge**, optional milestone tag e.g. `medieval-ux-v1`.

```bash
git fetch --tags
git diff baseline-pre-medieval-ux..main --stat   # compare to baseline
```

## Deploy

The app is static-friendly and can go to **Vercel** or **Cloudflare Pages** like any Next.js site. **Do not deploy production** until the domain + host are explicitly approved with whoever owns the project.

## Legal-ish

Entertainment only. See [disclaimer](app/disclaimer/page.tsx) and [privacy](app/privacy/page.tsx) routes on the live site.
