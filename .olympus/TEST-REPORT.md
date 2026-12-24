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

## Fix round after blind review

Model: claude-sonnet-5-6. Blind review score before this round: 78/100 (no caps applied). Not re-scored.

After the changes: buttons.mjs 186 PASS / 0 FAIL / 0 console errors, journeys.mjs 32 PASS / 0 FAIL, sweep.mjs 0 failures, `npm run build` ok, `npm run lint` 0 errors (12 fast-refresh warnings). Changed screens were looked at at 1440x780 and 390x844. The last change to the room drawing (wider canvas) came before the final buttons run.

QA scripts changed with the site: `buttons.mjs` opens the new phone "Filters" button first; `sweep.mjs` now allows a file input in two places (profile photo, flat photos) and fails on any input that takes more than images.

| Review point | What changed, or why not |
|---|---|
| Flats without pictures | Six drawn room scenes in code, different per listing, marked "Illustration" (and "Example" for samples). No Higgsfield credits used, no invented photos |
| Big empty placeholder on detail | 200 px on phone, 260 px on desktop when there is no photo |
| "Link to a photo" | Upload of up to 6 pictures, shrunk in the browser; remove one; thumbnails on detail. Pictures only, no documents. With Supabase they are stored inside the listing row: fine for testing, move to storage before launch (not run against Supabase) |
| Phone: first flat at y=818 | One "Filters" button with active count; first card at y=341 |
| Phone: contact not sticky | Price, rooms, size, date under the title; fixed bar with price and "Contact realtor" |
| Budget chip cut off | Chip rows wrap |
| Chips teal vs navy | Bonus chips use the same teal |
| "Say hello" without address | No longer the main button then ("Add to my group" is); labelled "(no address yet)"; link to add your own contact; profile says why. No in-app contact request (new feature, not this round) |
| Group: missing budget gives 0 flats | Price filter is left off while a budget is missing, and said so; "Add your budget" link |
| "R(" avatar | Fixed |
| Bonus error off screen | Jumps to the first open question; every open one is marked |
| Age error as toast over Next | Under the checkbox; contact error under its field |
| German native message on sign-up | Own English messages on sign-up, log in, forgot password |
| Heart leads to a generic sign-up | "Sign up to save this flat" (also group, bonus, service) |
| Long bonus page | Card shows name, status, amount, next window; rest under "Details and conditions". Phone, with results: 9494 to about 5945 px |
| Long services page | Comparisons and reasons fold open. Phone: 9774 to about 7863 px |
| "Proposal" repeated | Once per section on Services, once less on Home. For realtors left as it is |
| Legal help long | First point shown, rest folds open |
| "Ask a partner lawyer" | Now asks "Is there a partner lawyer yet?" |
| Bonus cards miss "Next step" | Tracker cards show Now (which step), Done so far, Next step |
| For universities orphan card, empty union card | Fifth card spans the row; union card spans its own row |
| Jagged mascot on flats and match | Still pictures there |
| Nothing says Austria; same header everywhere | Drawn Klagenfurt, Graz, Vienna on Services, How it works, For universities |
| Blank sections before fade-up | Reveal starts as soon as a block enters the screen, shorter |
| Splash on every hard load | Kept: the shared family loader is in the plan and the owner's words |
| Undo ignored while a card is flying | Not changed: it works once the card lands |
| Company details, privacy notice, terms missing | Owner input needed; not invented |

## Finish round

Model: claude-sonnet-5-6. After the changes: buttons.mjs 186 PASS / 0 FAIL / 0 console errors, journeys.mjs 32 PASS / 0 FAIL, sweep.mjs 0 failures, a11y.mjs 34 PASS / 0 FAIL, `npm run build` ok, `npm run lint` 0 errors (12 fast-refresh warnings). Changed screens were looked at in screenshots at 1440x780 and 390x844, flats and match dialog also at 1265x600.

| Item | What changed | How checked |
|---|---|---|
| Ticked steps | No sample data ticks anything. The roommate tracker was ticked by the app (profile, first swipe, add to group, open group flats, and also "Say hello" on opening an email). Opening an email no longer ticks. The other four stay, each now says why; the dashboard card counts them. "A few students" became "a student". Home and How it works text match | Dashboard screenshots after profile, swipes and group |
| /roommates signed in | No "You need an account"; "Create my profile" or "Go to the deck" | Screenshots |
| For universities | 64 px under the hero | Screenshots |
| Match dialog | Two columns from tablet width, title at display size; no contact: a note, no email button. No note flashes before the match is loaded | Overflow 0 px at all three sizes, with and without contact; mailto links read |
| Flat form | Own inline errors, focus on the first bad field, wording error at its field, energy rule in one line (rule unchanged) | Empty, wording and energy submits: focus ids read, screenshots |
| Toasts on phone | Top of the screen, clear of listing buttons and tab bar | Screenshot after publishing |
| Flats | "District or city"; one filter row from tablet width (drop-downs), chips stay on phone; four compact cards per row | First row ends at 611 of 780 and 596 of 600 |
| Proposal note | For realtors: once in the price section. Services already said it once per section | Screenshots |
| c.txt | Deleted | git status |

QA scripts changed with the site: `buttons.mjs` picks the city from the drop-down on desktop and accepts a "no contact" note (never an email without a recipient); `a11y.mjs` uses the drop-down for the Flip check and now expects the still picture on the match screen (the clip was removed in the previous fix round, after that script's last run).

## Round 2: all pages adapted to the home design (23 Dec 2026)

Model: claude-sonnet-5-6. Branch family-redesign after merging the public-pages and app-pages branches (no conflicts).
On-device mode, the dev server on http://localhost:8080.

| Check | Result |
|---|---|
| `npm run build` | ok (the chunk over 500 kB warning remains) |
| `npm run lint` | 0 errors, 12 fast-refresh warnings (`.claude` worktree copies are now ignored) |
| `buttons.mjs` 1440 and 390, run one size at a time | 93 + 93 PASS, 0 console error routes |
| `journeys.mjs` | 32 PASS, 0 FAIL |
| `sweep.mjs`, 35 routes at 1265, 1440, 1905, 390 | 0 failures |
| `a11y.mjs` | 34 PASS, 0 failures |
| 8 main routes at 390, 1265, 1440, 1905, 2560 | no horizontal scroll, no console errors or warnings, still with reduced motion, no focus target without a focus style, no example photo without "Example" |

### Content width (share of the viewport)

| Width | `/` | Public pages | Dashboard, realtor |
|---|---|---|---|
| 1265 | 100% (full-bleed bands) | 89.9% | 96.2% |
| 1440 | 100% | 92% | 96.6% |
| 1905 | 100% | 92% (1753 px) | 96.5% |
| 2560 | 100% | 87.5% (2240 px), was 75% (1920 px) | 96.4% |
| 390 | 100% | 89.7% | 91.8% |

Keyboard: the only targets Tab did not reach are the links inside the closed "Photo credits" box on /flats.
Opening the box is a normal Tab stop.

### Fixed in this pass

- Content cap raised from 1920 px to 2240 px (`--content-max`), so pages fill 2560 screens. No change below about 2087 px.
- Dashboard of a new account: Libi's line was unreadable on the dark panel, and the orange circle ran under the text at 1265.
- A stored request for the removed package showed its raw id; it now says "A service we no longer offer".
- QA scripts: removed the "Study start" button check, accepted the new Not Found wording, one browser per size in
  `sweep.mjs` (in one long-lived browser the pages crashed at the last size; alone, 390 had 0 failures).

### Still open

- The sweep crash is most likely memory in the test browser; this is not proven.
- One phone run of `buttons.mjs` reported "no h1" on /dashboard once. Six repeat loads and a full rerun passed.
- /reset-password exists only with Supabase, so its new layout was not seen.
- Libi's teal is weak on teal tiles; the same example photos repeat on wide screens; most heroes share one shape.
- The link to Education4Students is in the desktop menu only from 1700 px (footer and cards always have it).
- Owner decision: keep "Help with grant or permit forms" and the residence permit texts (read here as legal information).
- `art/RoomScene.tsx` is no longer used.

## Round 2 fix round (after the blind review, 82/100)

Model: claude-sonnet-5-6. Each problem was looked at in the browser or the code before the fix. Home page concept, service split and honesty rules unchanged.

| # | Problem | Fixed? | What was done, or why not |
|---|---|---|---|
| 1 | "No photo yet" behind the price; note says all flats are examples | Yes | No-photo picture is an icon; on small tiles the words are for screen readers only. Note now says only flats marked "Example" are made up |
| 2 | Libi covers "Roommate profile" and "Ready" | Yes | Mascots removed from the small status cards; the priority card circle is smaller on wide screens |
| 3 | "Say hello" is a dead end | Yes | Each match card says what was shared and has "Say hello" only when there is a contact. With no contact the next step is "Add your match to your group"; the tracker step reads "Say hello, if a match shared a contact" |
| 4 | Checker overclaims; travel prices shown as bonus amounts | Yes | "May be open to you", "Unclear, ask first". Travel tickets sit under "Discounts, not money for you", with "Price" and "Your age fits" |
| 5 | "Only for women." published without a warning | Yes | Gender wording is blocked with its own message, which names the shared-flat exception and says this site cannot check it |
| 6 | Loader on every full load | Partly | Shown once per tab (first load) at the family's 1.4 s. Not removed: the shared loader is an owner requirement. The first load on the dev server is still slower than a built site |
| 7 | Too many mascots in dashboard and realtor area | Yes | One Libi per screen on the dashboard and realtor pages checked (hero or priority card); side cards use icons. Public pages keep their poses |
| 8 | Content starts too low on /flats and /bonuses | Yes | Low hero on Flats; on short desktop screens the large tile shows price and title at its top. Bonuses has a "Start the check" button and a lower scene; the checker still starts below the first screen at 780 high |
| 9 | Repeated flat photos; letter-only roommate cards | Partly | New covers for three flats; one photo is still a cover twice (12 flats, 11 usable pictures). Deck cards show a drawn room, initials and habit icons. No faces were made up |
| 10a | Paired fields at different heights | Yes | Labels stretch, inputs sit on one line |
| 10b | Preview unlike the board | Yes | Preview is a photo tile like the board |
| 10c | "Edit my filters" opens a wizard | Yes | Now "Edit my profile" |
| 10d | "Start swiping" with an empty deck | Yes | Now "Open the deck" |
| 10e | Toast typeface | Yes | Toasts use the site font |
| 10f | Carinthia housing aid not checked | No | No official page has been read (FACTS.md). The site says so rather than guess |

| Check after the fixes | Result |
|---|---|
| `npm run build` | ok (the chunk over 500 kB warning remains) |
| `npm run lint` | 0 errors, 12 fast-refresh warnings |
| `buttons.mjs` 1440 / 390 | 93 PASS 0 FAIL / 93 PASS 0 FAIL, 0 console error routes |
| `journeys.mjs` | 32 PASS, 0 FAIL |
| `sweep.mjs` | 0 failures |
| `a11y.mjs` | 34 PASS, 0 failures |

## Round 2b: fast tests and filter fix (23 Dec 2026)

Full suite, `node qa-family/all.mjs`, one run, total 288.3 s (4 min 48 s):

| Script | Passed | Failed | Seconds |
|---|---|---|---|
| a11y | 34 | 0 | 40.8 |
| journeys (now with the flats filter check) | 48 | 0 | 122.8 |
| buttons | 186 | 0 | 244.8 |
| sweep | 152 | 0 | 244.5 |
| All | 420 | 0 | 288.3 |

Filter and sort fix (72157b5): cards on /flats stayed at opacity 0 after a filter. The old scripts missed it.

New check (`journeys.mjs`, `flats-filters-1440` and `-390`, motion on): filter by city, sort, clear, typed search, empty search. Fails if a card is below full opacity or has no box 2 s after the change.

| Code | Result |
|---|---|
| Before 72157b5 | fails at "filter by city": 2 of 4 (1440) and 3 of 4 (390) cards at opacity 0.00 |
| After 72157b5 | failed 3 of 3 runs at "change sort": the first card stayed at 0.93 to 0.99 |
| After 68ce72d | 16 of 16 in 3 runs, and in the full suite |

The second bug: a sort during the reveal animation left a tween alive, and the glide then restored its half value. `useFlipList` now finishes that tween.

Wide screens (screenshots `look/round2/wide-*`; cap `--content-max` 2240 px left unchanged):

| Route | Width | Content px | % of viewport | Longest text line (characters) | Empty grid cells |
|---|---|---|---|---|---|
| home | 1920 | 1766 | 92.0 | 77 | none |
| home | 2560 | 2240 | 87.5 | 80 | none |
| flats | 1920 | 1766 | 92.0 | 76 | none |
| flats | 2560 | 2240 | 87.5 | 76 | none |
| services | 1920 | 1766 | 92.0 | 98 | none |
| services | 2560 | 2240 | 87.5 | 98 | none |
| dashboard | 1920 | 1532 | 79.8 | 73 | none |
| dashboard | 2560 | 2095 | 81.8 | 73 | none |

Opinion: 2240 px holds up (no holes, lines stay readable), but some wide tiles (flats "News from realtors", services "Universities") are mostly empty; the owner should decide.

Not checked: the full suite ran once, so flakiness is unknown; screenshots were looked at for 2560 only; the home full-page shot has a long blank area under "You always see your next step" (probably the pinned scroll space, not checked by scrolling); no Firefox, Safari or touch device.

## Round 2c: review 3 fixes (23 Dec 2026)

Commits: `cc2a72e` (bonus facts), `f0c25f1` (one next-step function, contact choice), `935f717` (forms, mascots, flat covers),
`9a80b44` (new checks), then the commit with this section. All local, nothing pushed.

### New checks in `qa-family/journeys.mjs`, each shown failing once

| Check | How it was made to fail (temporary edit, reverted) | Failure shown |
|---|---|---|
| Next step: main card and progress card agree and are possible after every action | `nextStep.ts`: "Say hello" always possible | "Say hello to your match" shown although no match shared a contact |
| No two example flats share a cover | `sample.ts`: f02 given f01's cover | sample-f01 and sample-f02 share the cover |
| A typed contact without the tick cannot move on silently (Next and Skip) | `RoommateProfile.tsx`: the question switched off | "Step 2 of 6" not shown |

The next-step check covers the roommate search only (one progress card). It does not cover flat, bonus or service cards.

### Full suite (`node qa-family/all.mjs`, run once)

| Script | Passed | Failed | Seconds |
|---|---|---|---|
| a11y | 34 | 0 | 58 |
| journeys | 86 | 0 | 219 |
| buttons | 186 | 0 | 490 |
| sweep, inside the run | no result | hung, stopped by hand | 1776 |
| sweep, re-run alone with `--jobs=2` | 152 | 0 | 322 |
| Total of the full run | | | **1835, far over 300** |

In the full run every 1905x950 page load timed out (30 s), then sweep wrote nothing for over 20 minutes and I stopped its process.
Alone it passed. The cause is not confirmed (about 4 GB memory was free; three scripts run side by side).
`all.mjs` now stops any script after 15 minutes. That guard was syntax-checked, not triggered.
Even without the hang, buttons took 490 s here (204 s in the earlier table), so the run was not under 300 s.

### Stale or weak test code fixed

- `lib.mjs` `createProfile`: leaves the contact field empty; waits for the wizard and its "Step n of 6" line
  (at 1440 the first step could be read before the form had loaded, so it counted 7 steps).

### Copy fix

FAQ and /roommates said both people must have shared a contact to write. In the app you can write to a match who shared one.

### Visible mascot images per public page, 1920x1080 (not Home)

| Page | Whole page | Most on one screen |
|---|---|---|
| /feed | **4** | 3 |
| /how-it-works | **4** | 3 |
| /services, /roommates, /for-realtors, /for-universities, /legal-help, /faq, /contact | 3 | 1 to 2 |
| /flats, /flats/sample-f01, /legal | 2 | 1 to 2 |
| /bonuses, /login, /signup, /forgot-password, not-found | 1 | 1 |

### Not verified

Supabase mode; a real email app behind "Say hello"; a real screen reader; "Add to my dashboard" for the Carinthia entry;
`src/components/cards/TrackerCard.tsx` is now unused and was left in place.

## Round 2d: wording check and test runner (23 Dec 2026)

`node qa-family/all.mjs`, run once after `npm run build` and `npm run lint` (both clean; lint 0 errors, 12 warnings).
No hang. 4.3 GB memory free at the start.

| Script | Passed | Failed | Seconds |
|---|---|---|---|
| wording.test | 153 | 0 | 1 |
| a11y | 34 | 0 | 50 |
| journeys | 102 | 0 | 184 |
| sweep | 152 | 0 | 383 |
| buttons | 186 | 0 | 420 |
| Total (sweep, journeys, buttons run side by side) | 627 | 0 | **470, goal of 300 not met** |

The run before this one (test runner, commit `cdf8f03`) took 425 s. One run each, so the difference says little.

**Earlier hang** (diagnosis of the test runner work, not reproduced again here): Playwright's own headless browser was not
installed, so full Google Chrome was used, up to seven at once with little free memory; some browser calls had no time limit,
so a stalled browser left the script waiting for ever. The exact stuck call was not pinned down.

**New journey `wording-1440` / `wording-390`** (16 checks): the flat form and the post form reject "Nice room. No Muslims please."
and "No Turks.", show a reason on screen that quotes the phrase, and publish "Bright room, no smokers, Turkish bakery next door".
Shown to fail at 1440 by temporary edits, then reverted: with the discrimination screen off all four "rejects" checks failed;
with the neutral text blocked both "accepts" checks failed.

**Not verified**

- The wording check is a word list. Seen passing in a probe: "We don't take Muslims", "Muslims: no."
- The new journey types the phrases into the description and post body only, not the other fields.
- The "reason is on screen" and "quotes the phrase" assertions were not each broken on their own.
- The 600 s / 900 s stops, the stall retry and per-check limits were not triggered in this run.
- Supabase mode, a real screen reader, a second full run.

## Round 3: search basics (23 Dec 2026)

Checked on `npm run build:site` output, served from this machine the way GitHub Pages serves it, read with plain `fetch`.
Every public route: status 200, one title, one description (all 13 differ), canonical equal to the sitemap address,
all JSON-LD parses, one h1 in the HTML, no inline `opacity: 0`.

| Route | Desc. length | JSON-LD | Text characters |
|---|---|---|---|
| / | 132 | WebSite, Organization | 3394 |
| /services | 142 | BreadcrumbList | 9209 |
| /bonuses | 138 | BreadcrumbList | 11925 |
| /flats | 141 | BreadcrumbList | 4512 |
| /feed | 140 | BreadcrumbList | 3068 |
| /roommates | 135 | BreadcrumbList | 2008 |
| /for-realtors | 132 | BreadcrumbList | 4614 |
| /for-universities | 136 | BreadcrumbList | 2578 |
| /legal-help | 138 | BreadcrumbList | 7673 |
| /how-it-works | 130 | BreadcrumbList | 2407 |
| /faq | 138 | FAQPage, BreadcrumbList | 7010 |
| /contact | 137 | BreadcrumbList | 1375 |
| /legal | 139 | BreadcrumbList | 2814 |

Text characters count the whole body, including closed blocks and phone-only or desktop-only copies.
Sample flat pages answer 200 with `noindex` and are not in the sitemap. Login, signup, password, dashboard, realtor
and unknown addresses answer 404 with `noindex`. `sitemap.xml` lists exactly the 13 routes, `robots.txt` points to it,
`llms.txt` exists. No Offer, Product, Review, rating, address or telephone markup.

In a browser (three prerendered pages): no console error or warning, the snapshot was never visible, the City filter on
/flats went from 12 to 4 flats, and title, description, canonical and JSON-LD followed in-app navigation.

Fixed in this round: canonical without the trailing slash, sample flats indexable, no `noindex` on the 404 page,
address also written in `vite.config.ts` and `robots.txt`.

`npm run lint`: 0 errors, 12 warnings. `node qa-family/all.mjs` (dev server), once:

| Script | Passed | Failed | Seconds |
|---|---|---|---|
| wording.test | 153 | 0 | 1 |
| a11y | 34 | 0 | 37 |
| journeys | 102 | 0 | 121 |
| sweep | 152 | 0 | 204 |
| buttons | 186 | 0 | 222 |
| Total | 627 | 0 | 259 |

**Not verified**

- Nothing was tested against real Google, Bing or an AI tool: the site is not published. No rich-result test.
- The CI run and the real GitHub Pages server.
- While the site sits in a folder of github.io, crawlers do not read its `robots.txt`: submit the sitemap by hand.
- The qa-family scripts run on the dev server, not on the built pages.
- Without JavaScript the small mascot beside "Hi, I am Libi" was reported missing; not looked at again.
- A build with Supabase keys, and a real screen reader.

## Round 4: review 4 fixes

Run on 2026-12-24 at the dev server, after commits 6de7506, ab3bf2b and eca084d.

- `npm run lint`: 0 errors, 12 warnings.
- `npm run build:site`: passed, 26 pages prerendered (12 sample flats), sitemap 14 addresses.
- `node qa-family/all.mjs`, one run, 282.3 s, all passed:

| Script | Passed | Failed | Seconds |
|---|---|---|---|
| wording.test | 310 | 0 | 2.0 |
| a11y | 34 | 0 | 35.2 |
| journeys | 102 | 0 | 140.9 |
| sweep | 152 | 0 | 220.8 |
| buttons | 190 | 0 | 245.1 |

No site defect was found in this run.

Added to `qa-family/buttons.mjs` afterwards (new buttons of this round that had no check); only these rows were run again,
each passed at 390x844 and 1440x780:

- Footer: the "Your first weeks" link.
- Dashboard: the "Your first weeks" button of a new account.
- Match screen: "Add your email or phone" on a match without contact opens profile step 2.
- Matches: "Keep looking" in the profile dialog returns to the deck.
- New row: "Show N flats" closes the phone filter panel and is absent on desktop.

Still open: the wording check is a word list and will not catch everything ("I study Arabic, not German" is flagged
wrongly); the owner has to confirm that hello@care4students.at exists before launch, since reports go there; the unsettled
points listed as open in FACTS.md.
