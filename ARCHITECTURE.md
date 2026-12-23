# ARCHITECTURE — Care4Students

The target of the family redesign (`.olympus/PLAN.md`); parts are still being built.

## Stack

Vite 5, React 18, TypeScript, Tailwind 3, shadcn/ui (Radix), react-router 6, GSAP 3.15 + `@gsap/react`, Lenis,
`lottie-react`, `@supabase/supabase-js`. npm (`package-lock.json`). Playwright is a dev dependency. Dev server on port 8080.

## Layout

```
src/pages/                       one file per route
src/components/ui/               shadcn primitives
src/components/{family,layout,cards}  loader + mascot, menu/footer/tab bars, shared cards
src/data/                        content and sample data; store/ is the data layer
src/contexts/AuthContext.tsx     account state
src/i18n/en/                     texts (common.ts is shared)
supabase/schema.sql              database
public/mascot/                   Libi pictures and clips
media-src/                       separate Remotion project of the earlier design; reads design.json
```

## Routes

Public: `/`, `/services`, `/bonuses`, `/flats`, `/flats/:id`, `/feed`, `/roommates`, `/for-realtors`, `/legal-help`,
`/how-it-works`, `/faq`, `/contact`, `/legal`, `/login`, `/signup`, `/forgot-password`, `*`.
Student: `/dashboard`, `/dashboard/{bonuses,flats,services,checklist,help,settings,roommates,roommates/profile,roommates/matches,roommates/group}`.
Realtor: `/realtor`, `/realtor/flats/new`, `/realtor/flats/:id/edit`, `/realtor/posts`, `/realtor/posts/new`, `/realtor/posts/:id/edit`.
Redirects: PLAN section 10.

## Data

```
pages -> src/data/store/index.ts  (flats, posts, profiles, likes, matches, groups, saved, reports, progress)
           |- localStore.ts     default: this device, sample data, "demo" labels
           `- supabaseStore.ts  used when VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY exist
```

Supabase: row-level security, EU region, one photo bucket, email + password, test data only. Without keys, login is a mock.

## Build and deploy

`npm ci`, `npm run dev`, `npm run build`, `npm run lint`, `npm run preview`. Production base is `/studen-connect-at/`
(`vite.config.ts`). `.github/workflows/deploy.yml` publishes GitHub Pages on a push to `main`; do not push.
