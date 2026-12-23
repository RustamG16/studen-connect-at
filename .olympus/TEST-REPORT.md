# Test report (step 7)

Model: claude-sonnet-5-6. Run on the on-device mode (no Supabase keys), branch family-redesign, http://localhost:8080, installed browser.

## Summary

| Check | Result |
|---|---|
| Button map and page map, two sizes | 93 + 93 checks, 0 FAIL, 0 console errors |
| Journeys a (student) and b (realtor), two sizes | 32 steps PASS |
| Sweep, every route at 4 sizes | 0 failures |
| Keyboard, dialogs, reduced motion, GSAP motion (`qa-family/a11y.mjs`, new) | 34 checks PASS |
| Text contrast (computed on 21 routes, desktop, flat backgrounds only) | no text below WCAG AA after fixes |
| `npm run build` / `npm run lint` | ok / 0 errors, 10 fast-refresh warnings |

## Routes, access and redirects

| Row | 1440x780 | 390x844 |
|---|---|---|
| page / | PASS | PASS |
| page /services | PASS | PASS |
| page /bonuses | PASS | PASS |
| page /flats | PASS | PASS |
| page /flats/sample-f01 | PASS | PASS |
| page /feed | PASS | PASS |
| page /roommates | PASS | PASS |
| page /for-realtors | PASS | PASS |
| page /for-universities | PASS | PASS |
| page /legal-help | PASS | PASS |
| page /how-it-works | PASS | PASS |
| page /faq | PASS | PASS |
| page /contact | PASS | PASS |
| page /legal | PASS | PASS |
| page /login | PASS | PASS |
| page /signup | PASS | PASS |
| page /forgot-password | PASS | PASS |
| page /dashboard | PASS | PASS |
| page /dashboard/bonuses | PASS | PASS |
| page /dashboard/flats | PASS | PASS |
| page /dashboard/services | PASS | PASS |
| page /dashboard/checklist | PASS | PASS |
| page /dashboard/help | PASS | PASS |
| page /dashboard/settings | PASS | PASS |
| page /dashboard/roommates | PASS | PASS |
| page /dashboard/roommates/profile | PASS | PASS |
| page /dashboard/roommates/matches | PASS | PASS |
| page /dashboard/roommates/group | PASS | PASS |
| page /realtor | PASS | PASS |
| page /realtor/flats/new | PASS | PASS |
| page /realtor/posts | PASS | PASS |
| page /realtor/posts/new | PASS | PASS |
| access /dashboard signed out | PASS | PASS |
| access /dashboard/bonuses signed out | PASS | PASS |
| access /dashboard/flats signed out | PASS | PASS |
| access /dashboard/services signed out | PASS | PASS |
| access /dashboard/checklist signed out | PASS | PASS |
| access /dashboard/help signed out | PASS | PASS |
| access /dashboard/settings signed out | PASS | PASS |
| access /dashboard/roommates signed out | PASS | PASS |
| access /dashboard/roommates/profile signed out | PASS | PASS |
| access /dashboard/roommates/matches signed out | PASS | PASS |
| access /dashboard/roommates/group signed out | PASS | PASS |
| access /realtor signed out | PASS | PASS |
| access /realtor/flats/new signed out | PASS | PASS |
| access /realtor/posts signed out | PASS | PASS |
| access /realtor/posts/new signed out | PASS | PASS |
| page /realtor/flats/:id/edit | PASS | PASS |
| page /realtor/posts/:id/edit | PASS | PASS |
| redirect /housing -> /flats | PASS | PASS |
| redirect /find-buddy -> /roommates | PASS | PASS |
| redirect /blog -> /feed | PASS | PASS |
| redirect /dashboard/buddy -> /dashboard/roommates | PASS | PASS |
| redirect /dashboard/documents -> /dashboard/checklist | PASS | PASS |
| redirect /dashboard/support -> /dashboard/help | PASS | PASS |
| redirect /dashboard/housing -> /dashboard/flats | PASS | PASS |
| page * Not Found | PASS | PASS |

## Buttons (PLAN section 10)

| Row | 1440x780 | 390x844 |
|---|---|---|
| Menu: logo and links | PASS | PASS |
| Menu: log in, sign up, dashboard, log out | PASS | PASS |
| Menu: View as Student/Realtor | PASS | PASS |
| Footer: links and email | PASS | PASS |
| Home: four entry buttons | PASS | PASS |
| Services: start free and ask buttons | PASS | PASS |
| Services: legal cases and partner search | PASS | PASS |
| Bonuses: chips, show results, change answers | PASS | PASS |
| Bonuses item: official page, add, ask | PASS | PASS |
| Flats: search, chips, clear, sort | PASS | PASS |
| Flats card: heart and card | PASS | PASS |
| Flat detail: contact, save, group, report, back | PASS | PASS |
| Feed: post flat link and report | PASS | PASS |
| Roommates public: create my profile | PASS | PASS |
| For realtors: publish first flat, ask pricing | PASS | PASS |
| Legal help: union, official links, partner lawyer | PASS | PASS |
| Contact: write to us | PASS | PASS |
| Login/Signup/Forgot: buttons and return path | PASS | PASS |
| Dashboard overview: starts, next step, tracker cards | PASS | PASS |
| Tracker: tick, untick, official, remove | PASS | PASS |
| Checklist: tick, where to get it | PASS | PASS |
| Profile steps: next, back, skip, photo add/remove, finish | PASS | PASS |
| Swipe: like, pass, undo, drag, keys, report, block, edit | PASS | PASS |
| End of stack: edit filters, see matches | PASS | PASS |
| Match screen: say hello, add to group, keep swiping | PASS | PASS |
| Matches: open profile, add, block, report | PASS | PASS |
| Group: see flats, remove member, leave | PASS | PASS |
| Help: legal help, FAQ, email | PASS | PASS |
| Settings: save, hide, delete profile, delete account, log out | PASS | PASS |
| Realtor area: publish, edit, first here, posts, remove, view as student | PASS | PASS |
| Footer: For universities | PASS | PASS |
| For universities: talk to us | PASS | PASS |
| For realtors: start free, ask about Pro and Agency | PASS | PASS |
| Flats: How we sort | PASS | PASS |
| Realtor area: Boost for 7 days | PASS | PASS |
| Not Found: take me home | PASS | PASS |

Email-app buttons are checked by their `mailto:` link, not clicked. External links are checked for https, official host and new tab, not loaded.

## Journeys (both sizes)

| Journey | Steps | Result |
|---|---|---|
| a | sign up; 6-step profile without photo; pass by button; undo; swipe by key; drag (tilt and stamp) then Z; match; add to group; "See flats for our group" opens /flats?budget=..&rooms=.. | PASS |
| b | realtor publishes a flat with energy details; writes a linked post; switches to student; flat on /flats; post on /feed links to the flat | PASS |

Screenshots in `qa-family/shots/` (git-ignored) were looked at.

## Sweep

| Viewport | Horizontal scroll | Console | File input only on photo step | Banned strings | Loader still with reduced motion |
|---|---|---|---|---|---|
| 1265x600 | PASS | PASS | PASS | PASS | PASS |
| 1440x780 | PASS | PASS | PASS | PASS | PASS |
| 1905x950 | PASS | PASS | PASS | PASS | PASS |
| 390x844 | PASS | PASS | PASS | PASS | PASS |

Full-page screenshots of every route at 1440x780 and 390x844 were looked at.

## Keyboard only

| Where | Result |
|---|---|
| Home, services, bonus checker, flats, flat detail, login, dashboard, swipe deck, profile step 1, realtor flat form: visible focus on every tab stop | PASS |
| Report and block dialogs: trap, Escape, focus returns | PASS |
| Match dialog: trap, Escape, focus goes to the Like button | PASS (fixed) |
| Phone menu (a disclosure, not a modal): Enter opens, Tab enters, Escape closes, focus returns | PASS |
| Swipe deck: left, right, Z | PASS |

## Reduced motion (emulated)

No entrance or reveal styles, no stacked-section slide, no magnetic pull, no Flip, no tick pop, no video on home or match screen, loader still. Drag, keys and buttons still work.

## Motion table (motion on)

| Motion | Result |
|---|---|
| Hero entrance, reveals | present, checked |
| Libi float on home | added |
| Magnetic button | present, checked |
| Stacked sections slide | added (desktop and tablet only) |
| Flip on flat filters | present, checked |
| Swipe drag, tilt, stamps, fly-back | present, checked |
| Match timeline and clip | present, clip checked |
| Tracker rail; ticked step pops | rail present; pop added, checked |
| Menu pill fade, logo flap, route fade | present in code, seen in screenshots only for the pill |

Smoothness (frame rate) was not measured.

## Family check (live Education4Students against local Care4Students)

Same font (Plus Jakarta Sans), ink and canvas colours (differ by 1 to 3 RGB steps), floating teal pill menu after scroll, pill buttons, rounded cards, same dragonfly Lottie. Care4Students shows its name under the loader; Education4Students has no name line yet (planned for its own redesign). Compared at 1440 and 390; no family trait needed a change.

## Fixes made

| Problem | Fix |
|---|---|
| Phone: "Saved" toast covered the bottom tab bar | toast sits above the bar; success toasts hidden while a dialog is open |
| Flats, flat detail, feed: last card touched or slid under the footer | bottom padding |
| Libi clip showed a box on match screen, flats and for-realtors | soft edge mask |
| "You stay in control" filled only half the width on desktop | full width, two columns |
| Text under the match "Say hello" broke inside words | normal word breaking |
| Match dialog returned focus to nowhere | focus goes to Like |
| Contrast below AA: menu links, role switch, footer small text, yellow labels on dark teal | solid-er menu pill, white text, yellow chips |
| Missing motions | stacked slide, home float, tick pop |

Test script changes (no check was weakened): profile helper now presses Next, not Skip (before, every filled value was thrown away); drag step added to journey a; `QA_WIDTH` filter; new `a11y.mjs`.

## Still open or not verified

- Supabase mode, including /reset-password and cross-user visibility of flats and posts: not tested (no keys).
- Real phone, real touch drag, Safari and Firefox, screen reader, 200% zoom: not tested.
- Real email app opening and external pages: not opened.
- On phone, "Contact realtor" sits below the flat details, so it takes a scroll to reach.
- Feed post chips shorten long flat titles with "..." on phone.
- Sample flats have no photos (placeholder house icon), so the board and feed look plain.
- Build warns about a chunk over 500 kB.
