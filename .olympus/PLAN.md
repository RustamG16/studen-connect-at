# Care4Students redesign: the plan

## Context

Care4Students (`RustamG16/studen-connect-at`) looks unrelated to its sister Education4Students, promises things it cannot keep ("completely free", wrong grant amounts, invented numbers), and its dashboard is a static mock-up where almost every button is a dead end. You want one family look with a shared dragonfly mascot and loader, honest services and prices, a dashboard that shows *now / done / next*, swipe-style roommate matching, and a flats board that realtors publish to. This plan covers Care4Students only. Facts come from `C:/Users/marij/Projects/scopg/.olympus/care4students/FACTS.md` (not repeated here).

Analogy for the whole job: today the site is a shop window with painted-on doors. After this run every door opens, and the price tags are real.

---

## Page one

### What you get in the morning

| # | Thing | Where |
|---|---|---|
| 1 | Care4Students rebuilt in the Education4Students family look, own light and homely style | local page `http://localhost:8080` |
| 2 | Mascot "Libi" (name proposal): 10 poses + 3 short clips, Bao-style 3D | `public/mascot/` |
| 3 | One shared loader component (dragonfly Lottie + name line + still version) | `src/components/family/` |
| 4 | Services and prices page, honest bonus checker, "Get legal help" page | public pages |
| 5 | Dashboard with now / done / next, no uploads, works on a phone | `/dashboard/*` |
| 6 | Roommates: profile steps, swipe, match, group with joint budget | `/dashboard/roommates*` |
| 7 | Flats board + feed for students, publishing area for realtors, "For realtors" page | `/flats`, `/feed`, `/realtor/*` |
| 8 | Basic database: Supabase schema + adapter. Runs on-device when no keys are set | `supabase/schema.sql`, `src/data/store/` |
| 9 | Test report, blind review score, list of anything missing against your words | `.olympus/REPORT.md` |

### What it costs

| Item | Cost |
|---|---|
| Higgsfield | hard cap **150 credits** (planned about 95). Live prices read today: picture 0.5 to 0.75, 5 s Happy Wan 720p clip 10. Account: the connected private workspace (Ultra, 2,790 credits), which you confirmed is Sonnwerk |
| Supabase | 0 (free plan: 500 MB database, 1 GB files, pauses after 1 week without use) |
| New packages | `lottie-react`, `@supabase/supabase-js` (free). GSAP, Lenis and Playwright are already in the repository |

### What you must decide (nothing blocks the run; all are marked "proposal, owner decides" on the site)

1. Every price in section 3.
2. The mascot name "Libi" (from *Libelle*, German for dragonfly).
3. Real company details for the Legal page (today placeholders; the build writes "in preparation").
4. Whether the three testimonials and "5,000+ / 1,200+ / €2,400+ / 2 weeks" have proof. Without it they stay removed.

### Where I disagree with you

| Your idea | Problem | What the plan does instead |
|---|---|---|
| Sell "legal work" | Reserved to lawyers; even *offering* it risks a fine up to €16,000 | Free plain explanations + one "Get legal help" page. Individual cases go to the student union (free), later the university (free), or a partner lawyer who bills the student himself |
| Sell house finding | Licensed trade (broker). Without licence: fine up to €3,600 | Never in our packages. Flats on the platform cost students nothing. A licensed partner realtor can run a personal search and bills it himself |
| "Eligible bonuses" for your students | Most cash aid is **not** open to a student from Azerbaijan on a student permit | The checker asks status first and says so honestly. Realistic items: OeH social funds and age-based transport tickets |
| University does the legal part (Klagenfurt) | No law clinic and no student legal service was found at Klagenfurt; its legal office serves staff. It has a law institute and a Business and Law bachelor | Plan the university as a *free information and welcome partner*; a supervised clinic would have to be founded. Talk notes in section 9 |
| Database open for real use | Nothing is registered, no privacy notice, no lawyer check | Supabase for you and invited testers with sample people only (your choice) |
| No stop before building | Your own rule "show me a picture first" is off for this run | I pick the mascot against a written checklist. All poses sit behind one component, so a miss costs a re-generation, not a rebuild |
| Dragonfly artwork | Your answer did not settle who owns the logo | The mascot is a new 3D character, only inspired by the silhouette. The Lottie loader keeps using the existing logo. Rights stay an open point in the report before anything goes public |
| "Completely free" | Stops being true with paid coaching | Replaced everywhere by "Free to start. Coaching is paid, flats never cost you commission" |

---

## 1. Family look

Shared with Education4Students (E4S), copied from its code:

| Element | Value (source in E4S) |
|---|---|
| Colours | primary `#18b1bf`, depth `#316272`, warm `#f6bd13`, ink `#283848`, canvas `#f6f6f3`, surface white (`src/index.css:11-63`) |
| Font | Plus Jakarta Sans 400-800 (already self-hosted in C4S `public/fonts`). Instrument Serif is dropped |
| Radii | base 12 px; cards 20 to 24 px; pill 9999 (`tailwind.config.ts:87-96`) |
| Menu | floating rounded pill, max 1200 px, `bg-depth/85` + blur, on above 80 px scroll, off below 40 (`Navbar.tsx`) |
| Buttons | pill buttons: `warm`, `pill-dark`, `pill-light`, sizes `lg`/`xl` (`ui/button.tsx`). Known E4S bug avoided: size classes must not override `rounded-full` |
| Cards | white, rounded-2xl/3xl, `--shadow-card`, hover `--shadow-card-hover` |
| Sections | stacked rounded tops: `.rounded-stack-top` + `mt-[-2rem]` (`index.css:116`) |
| Contrast | ink on primary (4.62:1), never white on primary (2.6:1) |

Own style inside the family:

| | Education4Students | Care4Students |
|---|---|---|
| Mood | dark, cinematic, video hero | **light and homely**: canvas ground, white cards, warm yellow accents, Libi in the room |
| Hero | full-bleed film | big sentence-case headline left, Libi waving right, three entry cards (Flats, Roommates, Bonuses) |
| Density | few large panels | more product UI: chips, grids, status cards |

Taken from Higgsfield's site as inspiration (pattern only, in our colours): search + chip row + card grid (flats), rounded photo tiles with price and "First here" badge on the photo (flats, swipe cards), three tinted price columns with a segmented switch (services), bento of one priority card + small status cards (dashboard), featured card + thumbnail rows (feed), tactile buttons with a darker lower edge. **Not taken:** black ground, neon, countdown bars, struck-through prices, autoplay video walls.

Loader: one component `FamilyLoader` (`name: "Care4Students" | "Education4Students"`), playing the existing `src/assets/loading.json` (byte-identical in both repositories) through `lottie-react`, name line below, shown on full page load for 1.4 s like E4S. Reduced motion: a still frame (wings open) + name, no animation. Colour note: the Lottie artwork is brighter cyan than the brand; it is kept as is so both sites stay identical.

Motion (GSAP 3.15 + `@gsap/react` + Lenis, all already installed; `gsap.matchMedia()` switches everything off for reduced motion; no scroll hijack; light on phones):

| Where | Motion |
|---|---|
| Menu | pill fades in on scroll; logo wing flap on hover (Lottie) |
| Hero | line-by-line headline entrance, Libi floats gently, magnetic main button (port `useMagneticButton`) |
| Sections and grids | staggered reveal on scroll (port `useGsapReveal`), stacked rounded sections slide over each other |
| Flats filters, saved flats | GSAP Flip so cards glide to their new place |
| Swipe deck | GSAP Draggable with throw, card tilts with the drag, like/pass stamps fade in, undo flies the card back |
| Match | short timeline: two photos meet, Libi celebrate clip, confetti dots in brand colours |
| Dashboard | progress rail draws in, a ticked step pops (0.97 press feedback kept from C4S) |
| Route change | 200 ms fade/raise |

## 2. Mascot

- **Name proposal:** Libi. **Personality:** the older student who has done all this before: calm, curious, a little cheeky, never bossy.
- **Look:** a 3D rendered character in the quality and realism of Bao (soft fur-free skin, real materials, studio light, transparent cut-out), built from the E4S logo: same silhouette, round head, two antennae, graduation cap, four wings (translucent teal), scroll. Body `#18b1bf` family, cap ink, tassel and small details warm yellow. In Care4Students Libi carries a small house key on the scroll ribbon; Education4Students uses the plain scroll.
- **Made with:** Higgsfield, model `nano_banana_3` (2k, transparent PNG, `src/assets/logo.png` as reference), clips with `happy_wan` 720p, no audio. Never hand-drawn SVG. First a character sheet (front, side, back, face), then every pose uses the sheet as reference so Libi stays the same.

| # | Pose | Used at |
|---|---|---|
| 1 | Welcome wave | home hero, sign-up |
| 2 | Pointing / explaining | services and prices, how it works |
| 3 | Thinking, hand on chin | bonus checker questions, "maybe, ask here" |
| 4 | Holding a key | flats board, For realtors |
| 5 | Clipboard with a tick | dashboard next step, checklist page |
| 6 | Celebrating | match, step done |
| 7 | Peeking from the edge | empty states, Not Found |
| 8 | Holding a law book, friendly | Get legal help |
| 9 | Resting on a cushion | end of swipe stack, "nothing new today" |
| 10 | Head portrait | avatar for tips, small help bubble |
| Clip A | welcome loop, 5 s | home hero (poster = pose 1) |
| Clip B | celebrate, 5 s | match screen |
| Clip C | key spin, 5 s | flats hero |

One component `Mascot pose="…"` serves WebP at 600 and 1200 px, clips as MP4 + poster; reduced motion or data-saver shows the poster only.

**Credit plan (cap 150, stop at the cap, never above):** sheet 6 pictures ≈ 5; poses 10 × up to 3 tries × 0.75 ≈ 23; four screen pictures × 2 × 0.5 = 4; clips 3 × up to 2 tries × 10 = 60. Total ≈ 92. The agent reads the live quote before each batch and logs spend in `.olympus/mascot-spend.md`.

Selection checklist (replaces your stop 2): same silhouette and cap as the logo; brand teal; readable at 64 px; no extra limbs or text; transparent edge clean; friendly, not childish.

## 3. Services and prices

One page `/services`. Status line at the top: "Care4Students is in preparation. Nothing can be bought yet. Prices are proposals." Every button on it opens the visitor's email app with a filled-in request.

**Packages (max three), all "proposal, owner decides":**

| Package | Included | Our price | Market found | Why |
|---|---|---|---|---|
| **Start** | bonus checker, checklists, rules explained, flats board, roommate matching, legal help directory | **€0** | student union help is free | free alternatives exist; we charge for time, not for access |
| **Arrival coaching** | one 60 min call, personal 30-day plan (registration, bank, insurance, transport, housing search plan), checklist review, 30 days of follow-up questions | **€149** | consultation €90 per hour (one Vienna agency, 2026); bundles €780 to €2,995 (Vienna, 2026) | sold as time; no admission or permit work, so far below agencies |
| **Study start** | Arrival coaching + three sessions on study choice and admission steps (you file everything yourself) | **€390** | admission only €1,200 to €1,875 (two Vienna agencies, 2026) | "advice on study places" is a free trade; we explain, we do not file |

**Single services:**

| Service | What it is | Who does it | Our price | Market found (place, age) |
|---|---|---|---|---|
| Consulting hour | one call on study or settling in | us | €60 | €90 per hour (Vienna, 2026) |
| Roommate matching | profile, swipe, match, group | the platform | free | €13.90 to €20.90 per month (WG-Gesucht Plus, **Germany**, undated) |
| Flats on the platform | browse, save, contact the realtor | the platform | free, **no commission, no fee to unlock a contact** | n/a (law: tenant pays only a broker the tenant hired first) |
| Personal flat search | viewings, search on your behalf | **licensed partner realtor, who contracts with and bills you** | not ours | €780 to €2,900 (Vienna; two of three sources from 2021 and 2023). Legal cap: 1 to 2 gross monthly rents + VAT |
| Bonus check | which programmes may be open to you, next window, official link | the platform | free | free in Austria; €39.99 to €49.99 per application (**Germany** only) |
| Help with grant or permit forms | | | **not for sale until a lawyer confirms** | permit help €905 to €1,800 (Vienna) + €218 state fee |
| Rules explained (flat, roommates, bonuses, permits) | short general explanations | us, free | free | student union: free |
| An individual legal case | advice, letters, representation | student union today (free); university partner once agreed (free); partner lawyer when someone must act for you, **billed by the lawyer** | not ours | lawyer first talk €180 to €240 (Vienna, undated); tenant association €124.37 per year (Vienna, 2027 rate) |
| Realtor listing | publish flats and posts | the platform | first listing free, then €39 per month per active listing | €49.90 + VAT per month for one listing (WG-Gesucht Pro, **Germany**) |

Notes shown on the page: no Klagenfurt or Graz price was found for any service; VAT is mixed in the sources. What we do better than the free student union: one place for flats + roommates + checklists, a guided next step, and (if you offer it) Azerbaijani and Russian, which the union does not list.

"Completely free" is replaced in `Why.tsx:13`, `FAQ.tsx:18`, `FindBuddy.tsx:68` and wherever else it appears.

## 4. Bonuses and programmes

- Checker asks first: citizenship or permit type (Austrian / EU-EEA / third country with long-term title "Daueraufenthalt-EU" / third country student permit / other), years in Austria, age, city, university. Then each programme shows one of **"Open to you"**, **"Maybe, ask here"**, **"Usually not open to you"**. A line under every result: "No grant is guaranteed."
- `src/data/bonuses.ts` is rewritten to the new shape: `amount`, `conditions[]`, `nextWindow`, `officialUrl`, `authority`, `checkedOn` (23 Dec 2026), `openTo` rules, `steps[]` (feeds the dashboard). The existing ledger (`src/lib/ledger.ts`) is kept and extended with the new questions; the yearly total is removed.

| Programme | Correction (from FACTS.md) |
|---|---|
| Studienbeihilfe | €451 per month basic; up to €787 under 24 living away, €1,111 from 24, €1,151 from 27 (calculated). Windows 20 Sep to 15 Dec and 20 Feb to 15 May; next opens 20 Feb 2027. Needs Austrian citizenship or equal status; student permit alone: usually not open |
| Wohnbeihilfe | no general amount; by province; about five years of residence needed for third-country nationals. Vienna, Upper Austria, Styria only; other provinces "not checked yet" |
| Familienbeihilfe | €200.40 + €70.90 per month from 19; normally claimed by parents; third-country student: "maybe, ask the tax office", never a promise |
| "Stipendium der Universität Wien" €7,200 | **removed** (no source) |
| OeH Sozialfonds | max €1,400 per academic year, no deadline, once every 12 months, 16 ECTS or 8 SWS; no nationality condition: **open** |
| OeH Uni Wien social fund | max €750, Uni Wien students only |
| Leistungsstipendium | €750 to €1,500, average 1.70 or better, 40 ECTS, equal status; dates per university |
| Transport | KlimaTicket Jugend and Vienna youth pass by age; 2027 prices marked "changes 1 Jan 2027, check the official page" |

## 5. Dashboard

How these services normally work (your question): this is **guidance and application coaching**, not financial consulting. The student files every application personally (for permits the law requires it), so only the student knows the status. Therefore: **the student ticks the steps.** Steps of a paid coaching show "confirmed by Care4Students"; a staff screen for that comes with the real launch, not now.

One pattern for every item (bonus, flat search, roommate search, service): a **tracker card** = where it stands now, what is done so far (ticked list with dates), the next step with one button that goes to the real place (official link, the flats board, the swipe deck).

| Page | Shows |
|---|---|
| Overview | greeting with the real name; one "next step" priority card; small tracker cards; empty state with Libi and three starts ("Check bonuses", "Find a flat", "Find roommates") for a new user. No invented figures |
| My bonuses | trackers for programmes the student added from the checker |
| My flats | saved flats, flat-search tracker, group search |
| Roommates | swipe deck, matches, group (section 6) |
| My services | requested coaching, status |
| Checklist (was Documents) | what is needed for each programme and **where to get it**; tick boxes only; no upload anywhere |
| Help (was Support) | links to Get legal help, FAQ, email us; no fake chat |
| Settings | name, city, university saved for real; hide/delete profile; delete account; logout that logs out |

Phone: sidebar becomes a bottom tab bar (Overview, Flats, Roommates, Bonuses, More). Dead ends fixed per FACTS.md "Dead ends": `/forgot-password` route added, sidebar logout calls `logout()`, `ProtectedRoute` remembers the wanted page, `AuthCta` carries the clicked item through sign-up, Contact opens the email app instead of a fake send, Blog removed (route redirects to `/feed`), no toast may claim something was sent or saved when it was not.

## 6. Roommates, swipe style

- Profile in 6 short steps: photo, about me, habits, budget, city, move-in date. Photo and personal details optional; the profile works with initials. 18+ confirmation at the start. No origin or nationality field or filter. Optional fields are empty by default.
- Deck: drag, Like / Pass buttons, keyboard (← pass, → like, Z undo), undo of the last card, end-of-stack state with Libi resting.
- Two likes = match. Match screen, then the match list. Contact = email app with filled-in text (no chat).
- Group: invite matches, the group adds up budgets and "See flats for our group" opens the flats board filtered to that total and room count.
- Safety: hide profile, delete profile (photo included), block, report on every profile.
- Sample students are marked "Example profile"; in on-device mode some like back so a match can happen.

## 7. Offers from realtors

- Students: `/flats` (search, chips for city, rent, rooms, move-in, "First here"), saved flats, `/flats/:id` detail (photos, costs, energy details, realtor), "Contact realtor" (email app), "Look for this with my group", report. `/feed`: realtor posts in a simple feed, each links to its flats, each can be reported.
- Realtors: `/realtor` area: my flats, publish a flat (required: title, city, rent, costs, size, rooms, available from, **HWB, fGEE or energy class, or one exemption from a fixed list**, realtor trader details), mark "First here", edit, remove, write/edit/remove posts. Listing text is checked for discriminatory or "finder fee" wording before saving.
- Public page `/for-realtors`: what they get, how "first here" works, price proposal (first listing free; €39 per month after, market reference about €50), owner decides. A note: paid listings need a lawyer's confirmation before charging.
- Role switch "View as: Student / Realtor" visible in the menu while the platform is in test mode. Sample flats marked "Example".
- On-device mode says "saved on this device (demo)". With Supabase keys set, a realtor's flat and post are visible to every signed-in tester.

**Data layer (the "basic database")**

```
pages ──> src/data/store/index.ts  (one interface: flats, posts, profiles, likes, matches, groups, saved, reports, progress)
                 ├── localStore.ts     default: this device, sample data, "demo" labels
                 └── supabaseStore.ts  used when VITE_SUPABASE_URL + VITE_SUPABASE_ANON_KEY exist
```

`supabase/schema.sql`: tables with row-level security (a user edits only own rows; flats and posts readable by signed-in users; likes private; a match row is created when two likes meet), one photo bucket, EU region. Auth: `AuthContext` keeps its shape; the Supabase adapter uses email + password. No keys = today's mock login.

## 8. Trust

Removed unless you bring proof: "5,000+ students", "€2,400+", "2 weeks", "1,200+ students", "€3,000+ annually", the three quotes, "95% match". Legal page: placeholders replaced by "Company details follow before launch" + the open list for you; the sentence about encrypted uploaded documents is removed. Every sample flat and person carries an "Example" badge.

## 9. University partner

Nothing is agreed. No university name, logo or "in partnership with" anywhere. The Get legal help page has a neutral slot ("University partner: coming") that is filled from one config file later, without a redesign. No student data goes to a university without a separate, unticked consent.

| Task | We do | University could do | Lawyer / realtor does | Who pays |
|---|---|---|---|---|
| General rules explained | write and maintain | review the texts | lawyer checks once | us |
| Individual legal question | pass on, never answer | free consultation hours (welcome office, student union, later a supervised clinic) | lawyer when someone must act | free for students; lawyer bills the student |
| Flats | run the board | tell new students about it | realtor publishes; partner realtor does personal search and bills it | students nothing; realtors a listing fee |
| Roommates | run the matching | announce it at welcome days | none | free |
| Bonuses | checker and checklists | confirm university-specific dates | none | free |

Notes for your first talk (Klagenfurt):

- **What we need:** a contact in the international office; permission to be named later; a yearly check of university-specific facts; a channel to new international students; clarity whether the Business and Law institute would supervise student advisers together with a law firm.
- **What they get:** a free settling-in tool for their international students in their language, fewer repeated questions at the office, anonymous numbers on what new students struggle with, their own services shown first.
- **Known gaps:** no law clinic found at Klagenfurt; whether a university may work with a commercial platform this way, liability and data roles must be asked. The union (ÖH Klagenfurt) was not confirmed as offering legal advice: ask them directly.

The pitch page for the university is a separate job.

## 10. Page and button map (the test list)

**Pages**

| Route | Page | Access |
|---|---|---|
| `/` | Home | public |
| `/services` | Services and prices | public |
| `/bonuses` | Bonus checker and list | public |
| `/flats`, `/flats/:id` | Flats board, flat detail | public (save and contact need sign-in) |
| `/feed` | Realtor posts | public |
| `/roommates` | How roommate matching works | public |
| `/for-realtors` | For realtors | public |
| `/for-universities` | For universities (no university named) | public |
| `/reset-password` | set a new password after a reset link (Supabase mode only) | account |
| `/legal-help` | Get legal help | public |
| `/how-it-works`, `/faq`, `/contact`, `/legal` | as named | public |
| `/login`, `/signup`, `/forgot-password` | account | public |
| `/dashboard` | Overview | student |
| `/dashboard/bonuses`, `/flats`, `/services`, `/checklist`, `/help`, `/settings` | as in section 5 | student |
| `/dashboard/roommates`, `/roommates/profile`, `/roommates/matches`, `/roommates/group` | swipe, profile, matches, group | student |
| `/realtor`, `/realtor/flats/new`, `/realtor/flats/:id/edit`, `/realtor/posts`, `/realtor/posts/new`, `/realtor/posts/:id/edit` | realtor area | realtor |
| `/housing` → `/flats`, `/find-buddy` → `/roommates`, `/blog` → `/feed`, `/dashboard/buddy` → `/dashboard/roommates`, `/dashboard/documents` → `/dashboard/checklist`, `/dashboard/support` → `/dashboard/help`, `/dashboard/housing` → `/dashboard/flats` | redirects | |
| `*` | Not Found with Libi and a way home | public |

**Buttons**

| Where | Button | Does | Leads to |
|---|---|---|---|
| Menu | logo; Flats; Roommates; Bonuses; Services; Legal help | navigates | `/`, `/flats`, `/roommates`, `/bonuses`, `/services`, `/legal-help` |
| Menu | Log in / Sign up; (signed in) Dashboard, Log out | navigates; ends the session | `/login`, `/signup`, `/dashboard`, `/` |
| Menu (test mode) | View as: Student / Realtor | switches role | `/dashboard` or `/realtor` |
| Footer | How it works, FAQ, Contact, For realtors, Legal, email address | navigates; email opens the email app | named routes |
| Home | Find a flat; Find roommates; Check bonuses; See services | navigates | `/flats`, `/roommates`, `/bonuses`, `/services` |
| Services | Start free; Ask about Arrival coaching; Ask about Study start; Ask about a consulting hour | sign-up; email app with filled text | `/signup`; mail |
| Services | Who handles legal cases; Partner realtor search | navigates | `/legal-help`; `/for-realtors#partners` |
| Bonuses | answer chips; Show my results; Change answers | filters the list on the page | stays |
| Bonuses, each item | Official page; Add to my dashboard; Ask about this | opens the authority site in a new tab; adds a tracker (after sign-in, item kept); link | external; `/dashboard/bonuses`; `/legal-help` |
| Flats | search, filter chips, Clear filters, Sort | filters the grid | stays |
| Flats card | heart (save); card | saves (sign-in keeps the flat); opens detail | stays; `/flats/:id` |
| Flat detail | Contact realtor; Save; Look for this with my group; Report; Back to flats | email app; saves; adds to group list; report form saved; navigates | mail; stays; `/dashboard/roommates/group`; stays; `/flats` |
| Feed | post; flat link in a post; Report | opens the post's flats | `/flats/:id`; stays |
| Roommates (public) | Create my profile | navigates (after sign-in) | `/dashboard/roommates/profile` |
| For realtors | Publish your first flat; Ask about pricing | navigates as realtor; email app | `/realtor/flats/new`; mail |
| Legal help | Student union advice; each official link; Ask a partner lawyer (shows "no partner yet" text, no dead button) | external links | external |
| Contact | Write to us; phone/address shown only if real | email app | mail |
| Login / Sign up / Forgot | Log in; Create account; Forgot password; Send reset link (Supabase) or plain explanation (on-device) | signs in and returns to the wanted page | wanted page or `/dashboard` |
| Dashboard overview | next-step button; each tracker card; three empty-state starts | navigates to the real place | named page |
| Tracker (all) | tick step; untick; Official page; Remove from dashboard | saves progress | stays; external |
| Checklist | tick item; Where to get it | saves; external link | stays; external |
| Profile steps | Next; Back; Skip; Add photo; Remove photo; Finish | saves the step | next step; `/dashboard/roommates` |
| Swipe | Like; Pass; Undo; drag; ← → Z; Report; Block; Edit my profile | as named | stays; profile |
| End of stack | Edit my filters; See my matches | navigates | profile; matches |
| Match screen | Say hello (email app); Add to my group; Keep swiping | as named | mail; group; deck |
| Matches | open profile; Add to group; Block; Report | as named | stays |
| Group | Remove member; Leave group; See flats for our group | as named | `/flats?budget=…&rooms=…` |
| Help | Get legal help; FAQ; Email us | navigates; email app | named |
| Settings | Save; Hide my roommate profile; Delete roommate profile; Delete account; Log out | saves for real; confirms before deleting | stays; `/` |
| Realtor area | Publish a flat; Edit; Remove; Mark "First here"; Write a post; Edit post; Remove post; Save; Cancel; View as student | as named, with confirm on remove | named realtor routes; `/flats/:id` |
| Not Found | Take me home | navigates | `/` |
| Footer | For universities | navigates | `/for-universities` |
| For universities | Talk to us | email app with filled text | mail |
| For realtors | Start free; Ask about Pro; Ask about Agency | navigates as realtor; email app | `/realtor` (after sign-in); mail |
| Flats | How we sort | opens / closes the explanation of the order | stays |
| Realtor area | Boost for 7 days (test build) | sets the flag only, says nothing is charged; the flat sorts first, badge "Sponsored" | stays |

---

## How the run goes

| Step | Who (model) | Result |
|---|---|---|
| **1. Confirmations, while you are here** | Fable | every prompt the run can raise is triggered once: clone, new branch, `npm install`, local server, Playwright opens the local page, the built-in browser opens it, one Higgsfield reference upload + one test picture (under 1 credit), one git worktree created and removed. Supabase: you create the project and paste URL + anon key, I show you where; skip it and the run stays on-device. After this, nothing asks you again |
| 2. Setup | one Sonnet 5.6 agent | repository in `C:/Users/marij/Projects/Care4Students`, branch `family-redesign`; `.olympus/00-owner-words.md` (your words verbatim) and `.olympus/FACTS.md` (copy); `PRD.md`, `PRODUCT.md`, `AGENTS.md`, `DESIGN.md`, `ARCHITECTURE.md`, `ARCHITECTURE-ESSENTIALS.md`, `CODEX.md`, `PROGRESS-AND-DECISIONS.md` rewritten to this plan (freeze lifted, pills and rounded cards allowed); old `qa/` scripts that compare against `origin/main` retired |
| 3. Mascot and look | one Opus 5.6 agent | Libi sheet, 10 poses, 3 clips, four screen pictures (home, prices, dashboard, swipe) in `.olympus/look/`; spend log; **no stop** |
| 4. Foundation | one Sonnet 5.6 agent | tokens, shapes, menu, footer, phone tab bars, `FamilyLoader`, `Mascot`, shared cards (tracker, flat, profile, price), motion helpers, data store with both adapters, schema file, sample data, all routes with placeholder pages. After this only Fable changes shared files |
| 5. Build | two Sonnet 5.6 agents, each in its own git worktree | **A:** home, services, bonuses, legal help, how it works, FAQ, contact, legal, for-realtors, account pages. **B:** dashboard, roommates, flats, feed, realtor area. Fable merges both |
| 6. Texts | one Opus 5.6 agent | all texts on the merged branch, checked line by line against FACTS.md |
| 7. Test and review | one Sonnet 5.6 agent tests and fixes; `convenium-design:site-critic` (Opus 5.6) reviews blind | button map clicked through, four screen sizes, keyboard, reduced motion; one round of fixes; second look; real score |
| 8. Report | Fable | `.olympus/REPORT.md`: score, your words compared line by line, what is missing, open decisions; local server left running |

Rules for the run:

- Steps 2 to 8 run as one Workflow script (ultracode), one after the other without pauses; Fable only plans, reviews, merges. Fast mode is switched on for the session if the app allows it; if not, the report says so.
- Every agent call sets `model: "opus"` or `"sonnet"`; each agent's first line reports its model id; if it is not 5.6 the report says so.
- General-purpose agents for steps 2 to 7; only the reviewer comes from the plugin. The reviewer gets the local address, a test login (on-device mode), the rubric and plain facts, nothing about our intentions. The plugin has no ready reviewer rubric file, so the brief carries the plugin's own weights (Design 40, Usability 30, Creativity 20, Content 10, with its scoring anchors).
- Each builder gets your exact words for its part, its file list, its skills and what "done" looks like. No two agents edit the same file. No agents starting agents.

| Agent | Model | Skills | Tools |
|---|---|---|---|
| Setup | Sonnet 5.6 | `superpowers:using-git-worktrees` | gh, git, npm |
| Mascot and look | Opus 5.6 | `convenium-design:higgsfield-generate`, `convenium-design:asset-director`, `ai-video-director` | Higgsfield connector |
| Foundation | Sonnet 5.6 | `frontend-design`, `impeccable`, `gsap-core`, `gsap-react`, `convenium-design:mobile-web-app` | npm, local server |
| Builder A / B | Sonnet 5.6 | `frontend-design`, `emil-design-eng`, `gsap-react`, `gsap-scrolltrigger`, `gsap-plugins` (B: Draggable, Flip) | npm, Playwright |
| Texts | Opus 5.6 | `design:ux-copy`, `marketing:brand-review` | files only |
| Tester | Sonnet 5.6 | `convenium-design:visual-qa`, `design:accessibility-review` | Playwright |
| Reviewer | Opus 5.6 | (blind) `site-critic` | browser only |

### Permissions your yes covers (exactly this list)

Clone `RustamG16/studen-connect-at` into the empty folder; read `RustamG16/education-hub-connect` through `gh`; new branch and local commits; git worktrees; `npm install` incl. `lottie-react` and `@supabase/supabase-js`; local dev server; browser and Playwright checks on localhost; downloading our own generated files from Higgsfield; uploading the dragonfly logo and generated pictures to Higgsfield; Higgsfield credits up to **150**; switching fast mode on; if you give the keys in step 1: writing them to a local, git-ignored `.env.local` and running `supabase/schema.sql` in your project.

**Not covered:** pushing, publishing, merging to `main` (a push to `main` publishes the site at once), sending anything to anyone, creating accounts, any spend above 150 credits, real students' data.

## Verification (done means)

1. `npm run build` and `npm run lint` clean; browser console clean on every route.
2. Playwright walks the button map above: every button clicked, result matches the table; no route unreachable.
3. Checked at 1265x600, 1440x780, 1905x950 and 390x844, by keyboard only, and with reduced motion.
4. Played through start to end: create profile, swipe, match, form a group, see group flats; as realtor publish a flat and write a post; switch to student and see both.
5. Searches over the code find no file input, no removed figure, no sample item without an "Example" badge, no "completely free".
6. Side by side with Education4Students: same colours, mascot and loader.
7. Your words compared line by line with the result in `.olympus/REPORT.md`; anything missing is named.

## What Education4Students takes over later (own plan)

1. `src/components/family/` (`FamilyLoader`, `Mascot`) with the name "Education4Students"; it gains the name line and the reduced-motion still it lacks today.
2. Libi's pictures and clips (scroll variant, without the key).
3. The contrast rule (ink on primary) and the lighter logo file instead of the 1.5 MB PNG.
4. Fixes for its own dead ends (`/documents`, `/visa`, the Netlify link) and untranslated labels.
5. Its own legal and price review for Azerbaijan: the Austrian facts do not carry over.
