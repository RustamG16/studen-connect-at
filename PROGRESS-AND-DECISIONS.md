# PROGRESS AND DECISIONS

Append concise dated entries. Preserve earlier entries; correct them with a later entry.

## 2026-10-30 to 2026-11-04 — "Bright Ledger" redesign (superseded)

Public pages redesigned on branch `redesign-2026` with routes, copy, dashboard and auth frozen; media pass and hero added
(commit `f829871`). Its rules no longer apply.

## 2026-12-23 — Family redesign approved

- The owner's new words replace every older rule (`.olympus/00-owner-words.md`); plan in `.olympus/PLAN.md`.
- Freeze on dashboard, login, routes and copy lifted. Pills, rounded cards, shadows and card grids allowed.
- Look: Education4Students family, light and homely; mascot "Libi" (proposal); Higgsfield cap 150 credits.
- Data: basic database with Supabase, test data only; on-device without keys. English, ready for more.
- `CARE4STUDS_CODEPILOT_STYLE_MIGRATION_GUIDE.md` stays superseded.
- Setup step: old `qa/` scripts (copy, hero, media, mobile, pages-base) removed, since they checked old routes, copy and DOM
  or `origin/main`. `design.json` kept: `media-src/scripts/sync-inputs.mjs` reads it.
- Open: prices, mascot name, company details, proof for old figures, rights to the dragonfly logo.
