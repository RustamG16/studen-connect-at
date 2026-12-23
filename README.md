<p align="center">
  <img src="public/favicon.svg" alt="Care4Students" height="72">
</p>

<h1 align="center">Care4Students</h1>

<p align="center">A platform in preparation for students in Austria: flats published by realtors, swipe-style roommate matching, a bonus checker, checklists and plain rules, with the dragonfly mascot Libi.</p>

## State

In preparation and in test mode. Nothing can be bought, all prices are proposals, sample flats and people are marked "Example". Nothing here has been checked by a lawyer. This branch is not deployed.

## Run it

```bash
npm ci
```

| Mode | Command | Data |
|---|---|---|
| On-device (default) | `npm run dev` | Stays in the browser ("demo"). Any email and password work |
| Supabase (test data only) | `npm run dev -- --mode supabase` | Keys from `.env.supabase.local` (git-ignored; see `.env.example`) |

The dev server is on http://localhost:8080. `npm run build` writes to `dist/`.

Supabase setup, once, in an EU-region project: run `supabase/schema.sql` in the SQL editor (a project that ran an older version runs `supabase/upgrade-2026-12-23.sql` instead), and add `<site address>/reset-password` to the allowed redirect URLs under Authentication.

## Checks

| Check | Command |
|---|---|
| Build | `npm run build` |
| Lint | `npm run lint` |
| Every button of the plan's button map | `node qa-family/buttons.mjs` |
| Start-to-end journeys | `node qa-family/journeys.mjs` |
| Every route at four sizes | `node qa-family/sweep.mjs` |

The `qa-family` scripts need the on-device server running; see [`qa-family/README.md`](qa-family/README.md).

## Structure

```
src/pages/               routes: public, dashboard/, realtor/
src/components/family/   loader and mascot, shared with Education4Students
src/components/          layout, cards, page parts
src/data/                bonuses, services, plans (every tier and price), sample data
src/data/store/          one interface, two adapters: this device or Supabase
src/i18n/en/             all texts
public/mascot/           Libi: poses, clips, manifest
supabase/                schema with row-level security
qa-family/               Playwright checks
.olympus/                plan, facts, owner's words, monetization model
```

Stack: React 18, TypeScript, Vite 5, Tailwind 3, shadcn/ui, GSAP and Lenis.

Product brief: [`PRODUCT.md`](PRODUCT.md). Design: [`DESIGN.md`](DESIGN.md). Who pays: [`.olympus/MONETIZATION.md`](.olympus/MONETIZATION.md).
