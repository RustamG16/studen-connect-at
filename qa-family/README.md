# qa-family

Start the site without Supabase keys (on-device mode), then run from the repository root:

```
node qa-family/all.mjs          # everything, with a result table (about 7 minutes on a loaded machine)
node qa-family/buttons.mjs      # PLAN section 10: every route and button row, 1440 and 390
node qa-family/journeys.mjs     # student and realtor journeys, 1440 and 390, with screenshots
node qa-family/sweep.mjs        # every route at 1265x600, 1440x780, 1905x950, 390x844; loader test
node qa-family/a11y.mjs         # keyboard, dialogs, reduced motion, GSAP motion
```

A base URL may be given (default `http://localhost:8080`). Screenshots and the logs of `all.mjs` go to `qa-family/shots/`.
Requests to Supabase are blocked on purpose. First run on a machine: `npx playwright install chromium`.
Email and phone links are blocked in the test browser (`lib.mjs`, `open`), so a click never opens the owner's mail app;
the address lands on `window.__blockedMailto`. Make every new browser context through `open`.
Every script prints its total time and exits 1 on a failure, or when the filters match nothing.

## Filters

| Argument | Or variable | Meaning |
|---|---|---|
| `--route=/flats` | `QA_ROUTE` | checks that visit exactly this route |
| `--route=swipe` | `QA_ROUTE` | checks whose name or code contains the word |
| `--size=390` or `--size=390x844` | `QA_SIZE`, `QA_WIDTH` | one size |
| `--jobs=2` | `QA_JOBS` | checks run at once in one script (default 4; a11y at most 4) |

Git Bash rewrites arguments that start with `/`; the scripts undo that for `--route`.
On a busy machine or with little free memory, use a smaller `--jobs`.

## How it stays fast

- No waiting for network idle (pages with looping clips never reach it): the scripts wait until the page stops adding elements.
- The brand loader is skipped by setting the app's own once-per-tab key in the test browser. `sweep.mjs` keeps the loader for its
  own test (name shown, moves, still with reduced motion, goes away); that test stretches the 1.4 s timer so a busy machine cannot miss it.
- Rows, routes, sizes and journeys run side by side, each in its own browser context. `all.mjs` runs a11y alone first
  (it measures motion), then the other three together with 6 checks at once over all of them (`QA_SLOTS`).
- `sweep.mjs` opens the browser of a size when first needed and closes it with that size's last check.

## No hang

- The hang (sweep, 2026-12-23): this Playwright version's own headless shell is not installed, so every script silently used
  full Google Chrome, up to seven browsers at once on a machine with about 1 GB free. The 1905 browser stopped answering
  (every page load timed out), and new page, page evaluate and context close had no time limit, so the script waited for ever.
- Now: the newest headless shell already on disk is used; every check has a hard time limit; a stalled sweep visit is run
  once more in a fresh browser and says so ("stalled, running again"); closing is never waited for longer than 5 s.
- `all.mjs` stops a script and its browsers after 900 s (`QA_GUARD_S`) and exits 1. Test it with a script that only sleeps:
  `QA_SCRIPTS=<path without .mjs> QA_GUARD_S=5 node qa-family/all.mjs`.

## Times in seconds (8-core Windows laptop, 16 GB, dev server, other work running on the machine)

| Script | Before the fix, in `all.mjs` | After, in `all.mjs` |
|---|---|---|
| a11y | 58 | 64 |
| journeys | 219 | 213 |
| sweep | 1776 (hung) | 336 |
| buttons | 490 | 360 |
| All | 1835 | 425 (all passed) |

The goal of 300 s is not reached: the machine also runs other work and had about 1 GB of free memory. Times of single
scripts were not measured again after the fix.
