**Repo `RustamG16/studen-connect-at`, `main` @ f829871 (2026-11-06)**

**1. Stack and deploy**
- React ^18.3.1, Vite ^5.4.19 (SWC), TS ^5.8.3, react-router-dom ^6.30.1, Tailwind ^3.4.17 with animate and typography, shadcn/Radix, TanStack Query (no data use seen).
- Motion: gsap 3.15.0, @gsap/react 2.1.2, lenis 1.3.27. No lottie or three dependency.
- Test tool: playwright ^1.64.1.
- Scripts: `dev` (port 8080), `build`, `build:dev`, `lint`, `preview`, `qa:{mobile,copy,media,hero,pages}`.
- Base path: `/studen-connect-at/` in production, `/` otherwise (`vite.config.ts`). The router uses `basename=BASE_URL`; public files go through `src/lib/asset.ts`.
- `.github/workflows/deploy.yml`: push to `main` or manual; Node 20, `npm ci`, build, copy `index.html` to `404.html`, deploy-pages. A push to `main` publishes. No lint or tests in CI.
- `index.html` hardcodes absolute Pages URLs for the OG and Twitter images.

**2. Branches:** default `main`; one other, `archive/pre-redesign-2026` (1 commit behind `main`).

**3. Routes (`src/App.tsx`, all lazy)**
- Public: `/` Index, `/bonuses` Bonuses, `/how-it-works` HowItWorks, `/housing` Housing, `/find-buddy` FindBuddy, `/faq` FAQ, `/contact` Contact, `/legal` Legal, `/blog` Blog, `/login` Login, `/signup` Signup, `*` NotFound.
- Protected: `/dashboard` Dashboard; `/dashboard/{bonuses,housing,buddy,documents,support,settings}` → `Dashboard{Bonuses,Housing,Buddy,Documents,Support,Settings}`.
- Page files are `src/pages/<Name>.tsx`.

**4. `src/`**
- `pages` 19; `components` root 9, `ui` 49, `home` 10, `ledger` 4, `media` 3, `page` 5, `brand` 1.
- `contexts` 1, `data` 4, `hooks` 2, `lib` 5; `assets` (hero-pass models and photos, old PNG and Lottie files).
- `index.css` (30.9 KB): HSL tokens from line 27, shadcn aliases, motion variables, self-hosted `@font-face`. `mobile.css`: phone shell and tab bar. `tailwind.config.ts` maps the tokens.
- Shared: `Navbar` (labels Home, Bonuses, Housing, Find Buddy, Guide, FAQ), `Footer`, `PageShell`, `MobileTabBar` (hidden on dashboard), `DashboardSidebar`, `LoadingScreen` (Suspense fallback), `ProtectedRoute` (redirects to `/login`), `AuthCta` (`/signup` or `/dashboard`), `lib/ledger.ts`, `data/bonuses.ts` (6 bonuses).

**5. Freezing docs** (these record the previous redesign run; whether they bind the new one is for the user to say)

| File (size) | Freezes or forbids |
|---|---|
| `PRD.md` (5.2 KB) | L40-43 copy strings, Netlify, no push; L47-52 no dashboard redesign, backend, or route/label/copy changes; amendments L56-74 allow capped media |
| `PRODUCT.md` (7.8 KB) | L43-44 routes and copy; L47 dashboard tokens only; L49 no push; L50 no invented claims; L57 family palette |
| `AGENTS.md` (5.3 KB) | L47 branch `redesign-2026`, never push or touch `main`; L48 routes, copy, labels, auth; L50 no dashboard, backend, paid media |
| `DESIGN.md` (65.8 KB, plus `design.json` 44.9 KB) | "Bright Ledger": L741 radius 0/4 px, no pills; L1049-1060 no card grid, video, glass, gamification, scroll-hijack, or GSAP on phones; amendments from L944 relax media |
| `ARCHITECTURE.md` (5.1 KB, partly stale) | L37 freezes AuthContext, ProtectedRoute, route table, dashboard |
| `ARCHITECTURE-ESSENTIALS.md` (1.1 KB) | L6 same, plus `ui` internals and copy; L8 quality gates |
| `CLAUDE.md` (11 B) | only `@AGENTS.md` |
| `CODEX.md` (1.4 KB) | L31-33 do-not-touch list; L10 never push |
| `PROGRESS-AND-DECISIONS.md` (1.4 KB) | L14 same non-goals |

- The docs say Netlify, but the live deploy is GitHub Pages.
- `.olympus/`, which they cite, is not in the repo.
- `CARE4STUDS_..._MIGRATION_GUIDE.md` is marked superseded.

**6. Reuse**
- Keep: `lib/ledger.ts` (private facts, total, "still" setting), `lib/storageGuard.ts` (must stay the first import in `main.tsx`), `lib/asset.ts`, `AuthContext`, `ProtectedRoute`, `data/bonuses.ts`.
- Keep: `lib/scroll.ts` (Lenis, ScrollTrigger, reduced-motion and coarse-pointer guards), `MediaLoop` poster fallback (reduced motion, saveData, slow network, still setting), `public/fonts`, `DragonflyMark`, the deploy workflow.
- Replace (visual layer): tokens and CSS, `components/{home,page}`, Navbar, Footer, tab bar, public page layouts.
- Data issues: 2025 deadlines are past; the docs call €5,040 stale and the headline stats unsourced.
- Bug: `DashboardSidebar` "Logout" never calls `logout()`, it only reloads the base URL, so the user stays signed in.
- Likely dead: `src/assets/{animation,loading.json,logo.png,dragonfly*.png}` (no import found by grep).

**7. Storage, tests, lint, rename risks**
- localStorage: `user`, `c4s.ledger.v1` (`{v:1,facts}`), `c4s.ledger.still`, `c4s.seen`, `c4s.probe` (temporary).
- Tests: no unit runner; five Playwright or Node scripts in `qa/`, plus `media-budget.json`.
  - `copy.test` compares strings against `origin/main`, so any rewrite fails it.
  - `hero.test` diffs frozen files against commit `9be5e18` (presence in the remote not verified).
  - `mobile`, `media` and `hero` hardcode routes.
- Lint: ESLint 9 flat config, ignores `dist` and `media-src`. Baseline is 2 errors and 8 warnings per README, 3 and 8 per AGENTS; not verified.
- Renaming routes would hit `App.tsx`, Navbar, Footer, MobileTabBar (including `startsWith("/dashboard")`), DashboardSidebar, Dashboard links, AuthCta, `navigate("/dashboard")` in Login and Signup, ProtectedRoute's `/login`, `media-budget.json` and the qa route lists. Old deep links would 404.
- Not verified: live site behaviour, latest Actions run, local build.