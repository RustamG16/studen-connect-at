# qa-family

Start the site without Supabase keys (on-device mode), then run from the repository root:

```
node qa-family/all.mjs          # everything, with a result table (about 4 to 5 minutes)
node qa-family/buttons.mjs      # PLAN section 10: every route and button row, 1440 and 390
node qa-family/journeys.mjs     # student and realtor journeys, 1440 and 390, with screenshots
node qa-family/sweep.mjs        # every route at 1265x600, 1440x780, 1905x950, 390x844; loader test
node qa-family/a11y.mjs         # keyboard, dialogs, reduced motion, GSAP motion
```

A base URL may be given (default `http://localhost:8080`). Screenshots and the logs of `all.mjs` go to `qa-family/shots/`.
Requests to Supabase are blocked on purpose. First run on a machine: `npx playwright install chromium`.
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
  (it measures motion), then the other three together.

## Times in seconds (8-core Windows laptop, dev server, 2026-12-23, other work running on the machine)

| Script | Before | After, alone | After, inside `all.mjs` |
|---|---|---|---|
| buttons (both sizes) | 960 to 1200 (8 to 10 min per size, observed) | 169 | 204 |
| sweep (four sizes) | over 600 (124 for 1440 alone) | 149 | 216 |
| journeys | 96 | 21 | 79 |
| a11y | 287 | 47 | 39 |
| All | about 1800 | | 255 |

The "before" runs of journeys, sweep (one size) and a11y were timed while running at the same time, so they are a little high.
