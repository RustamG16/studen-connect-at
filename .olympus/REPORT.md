# Care4Students redesign: morning report

23 Dec 2026. Branch `family-redesign`, 14 local commits, last one `1c9eed1`. **Nothing was pushed, published, merged to `main` or sent to anyone.** The live site is unchanged.

Open it: http://localhost:8080 (the local server is running). If it is down: `npm run dev` in this folder.

## 1. The result in one table

| Thing | State | How it was checked |
|---|---|---|
| Family look (colours, font, pill menu, pill buttons, rounded cards, loader) | built | tester compared with live Education4Students; I looked at 6 pages myself |
| Mascot Libi: 10 poses, 3 clips, 4 screen pictures | built | pictures viewed; clips checked as sampled frames only |
| Services and prices, bonus checker, Get legal help | built | texts checked line by line against FACTS.md by a second agent |
| Dashboard: now / done / next, no document upload | built | button test, both journeys |
| Roommates: 6-step profile, swipe, match, group, joint budget | built | journey test; both blind reviewers played it through |
| Flats board, feed, realtor area, For realtors | built | journey test; reviewers published a flat and saw it on the board |
| Who-pays model (your last request) | built | `/for-universities`, tiers on `/for-realtors`, strip on `/services`, "Sponsored" + "How we sort" |
| Database (Supabase) | **written, never run** | the schema has not been run in your project |

## 2. Review score (blind, real)

The reviewer saw only the browser and a plain fact sheet, nothing about our intentions.

| Round | Score | Design /40 | Usability /30 | Creativity /20 | Content /10 |
|---|---|---|---|---|---|
| First look | 78 | 31 | 23 | 15 | 9 |
| After one fix round | **81** | 32 | 25 | 16 | 8 |

No hard cap applied in either round (no dead button, no sideways scroll on a phone, no console error, no invented proof).

After the 81 a second, short fix round ran on the reviewer's concrete findings (section 5). **That last round was not re-scored.** So 81 is the last measured number, not the final state.

What still holds the score down, in the reviewer's words: long pages of similar cards (`/services`, `/bonuses`), the same mascot-plus-bubble on almost every page, flats shown as drawn rooms instead of photos, mostly one kind of motion (fade on scroll), and so many "in preparation / proposal" notes that the offer sounds weak.

## 3. Tests (last run, after the final fix round)

| Check | Result |
|---|---|
| `npm run build` | passes (I ran it myself; one warning: main file 938 kB) |
| `npm run lint` | 0 errors, 12 warnings (I ran it myself) |
| Button map, 1440x780 and 390x844 | 186 pass, 0 fail (agent's run) |
| Two journeys (student, realtor) | 32 steps pass (agent's run) |
| Sweep at 1265x600, 1440x780, 1905x950, 390x844 | 0 failures, console clean (agent's run) |
| Keyboard, dialogs, reduced motion, motion | 34 pass (agent's run) |
| Search: document upload, "completely free", removed figures, "in partnership with" | 0 hits (I ran it myself) |

Not tested by anyone: Supabase mode (login, reset password, photos, the schema itself), a real phone and touch dragging, Safari, Firefox, a screen reader, 200% zoom. Email buttons were checked by their link, no mail app was opened.

## 4. Your words, line by line

| You said | Result | Missing or different |
|---|---|---|
| Redesign with the dragonfly mascot, start with studen-connect-at | done | Education4Students is not started (own plan, handover list at the end of PLAN.md) |
| Pricing and services properly explained, best solutions and average prices | done: `/services`, market prices with place and year | all our prices are proposals; no Klagenfurt or Graz price was found for any service |
| House finding, roommate finding, bonuses, legal work, consulting | done, with two limits | **we do not sell flat finding or legal work**: both are licensed trades in Austria. Flats are free for students, legal cases go to the student union or a lawyer |
| Dashboard without dead ends | done | a step is ticked by the student; four roommate steps are ticked by the site when you do them, and it says so |
| Tinder-style roommate finding, profile with photo and optional details | done | no chat: contact is by email, only if the other person chose to share an address |
| Look for bigger houses together | done: group adds the budgets and opens the flats board filtered | |
| Platform where students see all offers; realtors publish and make posts | done | works on one device only until the database runs |
| No dead ends for the buttons | 186 button rows pass | |
| No uploads for the documents (bonuses); show state, next step, done so far | done: tick boxes only | **photo** pickers exist (profile photo, up to 6 flat photos, images only). Your rule was about documents; say if you want these gone too |
| UI like education-hub-connect, same mascot, colours and loader, only the name changes | done | E4S itself still has the old look until its own run |
| Together with a university | page `/for-universities` and the partner slot, no name, no logo | nobody was contacted; nothing is agreed. No law clinic was found at Klagenfurt |
| Do not overcomplicate | one tracker pattern everywhere | the info pages are still long |
| Find more effective ways to monetize, mind the university | `.olympus/MONETIZATION.md` and on the site | every paid line needs a lawyer's yes before anything is charged |

## 5. What the last fix round changed (after the 81)

| Finding | Fix |
|---|---|
| Tracker showed "3 of 5 done" before the student ticked anything | cause: the site ticked roommate steps as you used it, and ticked "Say hello" just for opening an email. That one is removed; the others now say why they are ticked |
| "Say hello" opened an email with no recipient | now a plain note, no button, when the match shared no address |
| Match dialog overflowed at 1440x780 | two columns, fits |
| Flat form used the browser's own error bubbles (German on an English site) | the site's own inline errors, focus on the first bad field |
| `/flats` showed almost no flats in the first screen | one filter row; first row of cards visible |
| `/for-universities` button cut by the next section; toast over buttons on a phone; `/roommates` said "you need an account" when signed in | fixed |

## 6. Who did what

| Step | Model (as each agent reported) |
|---|---|
| Plan, merges, checks, this report | Fable 5.2 |
| Setup, foundation, both builders, integration, tester, three fix rounds | claude-sonnet-5-6 |
| Mascot and look, copy decks and fact checks, final texts, both blind reviews | claude-opus-5-6 |

- **Fast mode was off** the whole run (`sdk_opt_in_required`: only your own toggle can switch it on). Speed came from parallel agents.
- **Higgsfield: 52.75 of 150 credits** (log: `.olympus/mascot-spend.md`). The fix rounds spent nothing; room and city pictures are drawn in code.

## 7. Where I disagreed with the plan or with you

| Point | What happened |
|---|---|
| "Proposal, owner decides" on every price | shortened to "Proposal", explained once on `/services` |
| University of Klagenfurt as a checker answer | removed: no fund depends on it and no university may be named |
| "University of Vienna" | still appears once, only as the name of its student union's own fund. Your rule says no university name: your call |
| Fines (€16,000, €3,600) on the services page | removed: they concern you, not students |
| Plan said €90 per hour is "consulting" | it is a housing consultation; agency bundles are €1,490 to €3,350; corrected from FACTS.md |

## 8. What you must decide or do

| # | Item |
|---|---|
| 1 | Run `supabase/schema.sql` in the Supabase SQL editor, then `npm run dev -- --mode supabase`. Until then everything is saved on the device only. Add `<site>/reset-password` to the allowed redirect URLs |
| 2 | All prices: coaching €149 / €390 / €60; listings €39 / €99; boost €19; university €6,000 a year |
| 3 | Does `hello@care4students.at` exist? Every email button uses it |
| 4 | Company details, privacy notice, terms for the Legal page (today "in preparation") |
| 5 | A lawyer or the trade authority on: paid listings and boosts, the referral contract, the university contract, coaching scope |
| 6 | Mascot name "Libi"; who owns the dragonfly artwork |
| 7 | Keep or remove the photo pickers (section 4) |
| 8 | VAT on your own prices; "first listing free" once or always |
| 9 | Proof for the removed numbers and quotes, or they stay removed |

## 9. Known weak points (not fixed)

- Flat photos are stored inside the listing row. Move them to file storage before real use.
- Clip backgrounds are 1 to 3 colour steps off the page colour; the celebrate clip ends mid-air.
- Main script file is 938 kB (slow first load on a weak phone).
- Carinthia housing aid is "not checked yet", although Klagenfurt is your first city: it is not in FACTS.md.
- `media-src/` (old video tool) points at a removed folder; `README.md` still describes the old site.
- Left over from the run: worktrees `Care4Students-wt-a` and `-wt-b`, branches `build-a` and `build-b` (already merged, safe to remove), folder `.playwright-mcp/` (ignored by git).

## Round 2 (23 Dec 2026)

Done, local commits on `family-redesign`, nothing pushed: fluid width up to 2240 px, new Libi poses and scenes, home page approved by the owner, home style on all pages, real Unsplash flat photos with credits (`.olympus/photo-credits.md`), "Study start" removed (before arrival belongs to Education4Students), family links, fast test scripts, `.olympus/E4S-PROMPT.md`, `.olympus/BUSINESS-PLAN.md`.

| Blind review (Opus, site-critic) | Score | Note |
|---|---|---|
| Round 1 end | 81 | |
| Round 2, first | 82 | no cap |
| Round 2, after fix round | 75 | capped: flat cards invisible after filter, search or sort |
| Round 2b, after the filter fix | 78 | no cap |

Tests: `node qa-family/all.mjs`, 420 passed, 0 failed, 288 s (before: about 30 minutes). It now checks that cards are visible after filter, sort and search.

Open from review 3, not fixed: dashboard next step wrong or contradicting after "I have done this"; contact typed without the tick is dropped silently; error reason off screen on the publish form; false "fields without optional are required" line; pinned steps too long; too many Libis per page; empty tiles on wide screens ("News from realtors", "Photo credits"); one photo used for two flats; Carinthia housing aid not checked.

Incident: the roll-out took over 3 hours, about 2 of them slow test scripts run seven times. Rule added to the Design plugin (0.4.2, `visual-qa`: "Keep the test run short").

Not verified: the fast suite ran once after the last fix (flakiness unknown), Supabase mode, a real phone, Safari, Firefox, a screen reader.

## Round 2c (23 Dec 2026)

Fix round on the ten problems from review 3. Local commits `cc2a72e`, `f0c25f1`, `935f717`, `9a80b44`, `77e1160`. Nothing pushed.

| Blind review (Opus, site-critic) | Score | Note |
|---|---|---|
| Review 3 | 78 | no cap |
| Review 4, after this round | 78 | no cap; Usability 22 to 23, Content 8 to 7 |

Fixed: one function for the dashboard next step, contact choice in the roommate profile, six example roommates per city (some with a contact), publish form errors in view, fewer Libis, short steps row on /roommates, no photo used twice, filled empty tiles, Carinthia and Styria housing aid from the official pages.

New problems from review 4, not fixed:
1. The wording check lets "No Muslims please" and "No Turks." through (religion and nationalities are not covered). Fix before any realtor uses the site.
2. No free "first weeks" path (address registration, insurance, bank), although the home page promises four steps.
3. Flat search: "Wien" finds nothing; no "Show N flats" button in the phone filter; label covered on the no-photo first card.
4. Checklist and bonus tracker do not share their ticks.
5. A match without a contact is a dead end; no warning when group members want different cities.
6. /services and /legal-help show internal notes ("So we changed the plan").

Tests: a11y 34/0, journeys 86/0, buttons 186/0, sweep 152/0. The full run took 1835 s, not under 300 s: sweep hung at 1905x950 inside the full run (cause not confirmed, passed alone in 322 s), buttons took 490 s. `all.mjs` now stops a script after 15 minutes (only syntax-checked). The under-5-minutes goal is not met at the moment.

Not verified: Supabase mode, a real phone, Safari, Firefox, a screen reader, the Carinthia and Styria figures by a second reader, `/feed` and `/how-it-works` have 4 Libis on the whole page (3 on one screen). Unused file left: `src/components/cards/TrackerCard.tsx`.

## Round 2d (23 Dec 2026)

Local commits `868a15f`, `57330c2`, `cdf8f03`, `020abb5`. Nothing pushed.

Wording check (`src/data/listingCheck.ts`, one function for flats and posts, every free text field): now covers religion, origin, skin colour, age, disability, sexual orientation and family status in English and German. Quick test `node qa-family/wording.test.mjs`: 97 must-block and 55 must-pass phrases, all correct. An Opus tester with 40 new phrases got 26 through the first version; 23 of those are now blocked, 3 are left to human review. It stays a word list: "We don't take Muslims" still passes. A "Report" button exists, but nobody can yet read reports or take a listing down. That is needed before any realtor uses the site.

Test run: the hang is fixed. Cause as read from the evidence (exact stuck call not found): the light test browser was missing, so up to 7 full Chrome windows ran at once on little memory, and some browser calls had no time limit. Now every check has a time limit, 6 checks run at once at most, and the guard really stops a stuck script (shown with a fake script).

| Full run | Passed | Failed | Seconds |
|---|---|---|---|
| Before | hung | | 1835 |
| After, run 1 | 458 | 0 | 425 |
| After, run 2 (with the new wording checks) | 627 | 0 | 470 |

The 300 s goal is not met. Both runs shared the machine with other test browsers, so the true time on a free machine is unknown.

Not verified: a fresh blind test of the wording check, the wording check on roommate profiles and groups (not covered), Supabase mode, a real phone, Safari, Firefox, a screen reader. No new blind review was run this round.

## Round 3: search basics (23 Dec 2026)

Local commits `987eed4`, `abdc2f9`, `ea34252`, `490f3f8`. Nothing pushed. Nothing visible changed on any page.

- Each of the 13 public pages has its own description (130 to 142 characters, all different), canonical link, share-preview tags and breadcrumb label. Home: WebSite and Organization (name, address of the site, logo only). FAQ: 23 questions labelled as questions and answers.
- `npm run build:site` writes a real HTML file per public page (about 17 s extra), so a direct link answers 200 and the text is readable without JavaScript. `sitemap.xml` (13 addresses), `robots.txt`, `llms.txt`.
- Login, dashboard, realtor area, unknown addresses and the sample flat pages are marked "do not index". The sample flats must be opened again for search when real flats exist.
- The live address is set in one file, `src/siteUrl.ts`.
- Tests at stage end: 627 passed, 0 failed, 259 s (under the 5-minute goal for the first time).

Not verified: real Google, Bing or an AI tool (site not published); the build on GitHub; on the github.io folder address crawlers do not read `robots.txt`, so the sitemap must be submitted by hand or the site needs its own domain; the small Libi beside the greeting on the home page may be missing without JavaScript. Still missing from the eight areas: visitor counter, record of requests (both need the owner's decisions), social and ads (after launch).

## Round 4: review 4 fixes (24 Dec 2026)

Local commits `ab3bf2b`, `6de7506`, `eca084d`, `dc0bc14`. Not pushed. The live site still shows round 3.

Fixed, each checked by a second agent in a real browser at 1440x780 and 390x844:
free page `/first-weeks` (address registration, health insurance, bank account, official sources in FACTS.md);
"Wien" and other city spellings in the flat search; "Show N flats" button in the phone filter; label on a flat card
without a photo; shared ticks between checklist and bonus tracker; a next step after a match without contact;
a warning for groups from different cities; internal notes removed from Services and Legal help; a clear first step
for a new account; wording check on roommate profiles and groups, and whole refusing sentences in English and German;
Report now opens an email draft the visitor sends, and says so.

Checks: lint 0 errors, build passes (14 public addresses), full test set once: 788 passed, 0 failed, 282 s.
Blind review 5: **86** (Design 35, Usability 25, Creativity 17, Content 9), no cap. Review 4 was 78.

Open after review 5: login accepts an unknown email; group shortlist ignores the budget; arrival steps cannot be ticked;
opposite habits can both be chosen; "Say hello" email does not use the profile; a self-published test flat is not
marked as local; student/realtor view is stored per device, not per account; no postcode search; budget error in the
browser's own style; repeated hero layout and long phone pages.

Not verified: `hello@care4students.at` exists (reports go there); the wording check is still a word list; the open
facts listed in FACTS.md (2027 insurance price, basic account fee); real phone, Safari, Firefox, screen reader.
