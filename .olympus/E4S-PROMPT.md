# Prompt for the Education4Students chat

How to use it (for the owner): open a new Claude Code chat in your Education4Students folder and paste everything below the line.
`C:/Users/marij/Projects/Edu4Students` exists but was empty on 23 Dec 2026. That is fine, step 0 covers it.

---

# Redesign Education4Students as the sister of Care4Students

Shorthand: **E4S** = Education4Students, this project. **C4S** = Care4Students, the finished sister site on this computer.

| | E4S (you change this) | C4S (read only, never change it) |
|---|---|---|
| Repo | `RustamG16/education-hub-connect` | `RustamG16/studen-connect-at` |
| Folder | the folder this chat is open in | `C:/Users/marij/Projects/Care4Students`, branch `family-redesign` |
| Live | https://rustamg16.github.io/education-hub-connect/ | https://rustamg16.github.io/studen-connect-at/ (still the OLD C4S until I publish) |
| Local | `npm run dev -- --port 8081` | `npm run dev`, port 8080 |

Everything marked "checked" was read in the code or on the live site on 23 Dec 2026. Check again before you rely on it.

## 0. Start

1. If this folder is empty, clone `https://github.com/RustamG16/education-hub-connect.git` into it. If it holds something else, stop and ask me.
2. Make a branch `family-redesign`. Run `npm ci`, `npm run build` and `npm run lint`, and write down what fails before you change anything.
3. Read E4S: `README.md`, `.olympus/*.md` (an older phone pass, keep these files), `src/index.css`, `src/mobile.css`, `src/App.tsx`, `src/components/`, `src/contexts/LanguageContext.tsx`.
4. Read C4S: `DESIGN.md`, `ARCHITECTURE-ESSENTIALS.md`, `src/index.css`, `src/pages/Index.tsx`, `src/components/{family,home,public,layout}`. Look at `.olympus/look/round2/home-*.png`. I approved that home page.

## 1. Goal and my words

E4S and C4S must look like one family: same mascot, colours and loader, different mood. They must link to each other, and each must stay with its own part of the student's way. My words:

> ui should be similar to education-hub-connect (they should represent the same family but with different styles but with same mascot and colors and loader as well, only change text care4student and education4students)

> provide the prompt for eduction4students and make connection between them

> picking study program anyhting before arrival is handled by education4students

About the approved C4S home page I said: "HOMEPAGE LOOKS GREAT, adapt other pages to it".

## 2. Who does what

```
  AT HOME (Azerbaijan)                      ARRIVAL                     IN AUSTRIA
  E4S: study choice, applications,  --- "Got your place?" --->  C4S: flats, roommates,
  admission steps, permit papers                                bonuses, settling in
                                    <-- "Not in Austria yet?" --
```

Think of a relay race: E4S runs first and hands the baton to C4S.

- Everything before arrival stays on E4S: programmes, universities, documents, applications, admission, and preparing the residence permit.
- Everything from arrival on goes to C4S. E4S does not explain flats, roommates or bonuses in detail, it links.
- Today E4S mixes in C4S topics: the "Pre-Arrival Planning" card (housing, insurance) and "After Arrival in Austria" on `/visa`. Turn both into hand-over links.

**Links from E4S to C4S.** Keep the address in ONE file, like C4S does in `src/data/family.ts`:

```ts
export const sisterSite = { name: "Care4Students", url: "https://rustamg16.github.io/studen-connect-at/" } as const;
```

| Place | Text (English) |
|---|---|
| Desktop menu and phone menu | "Already in Austria?" |
| Footer | "Part of the same family: Care4Students" |
| Hand-over block on home, after the last step | "Got your place? Continue at Care4Students" |
| End of the residence permit page, and the old planning card | the same hand-over |

- All of them open the C4S home page. Do not link to deeper pages such as `/flats`: the new pages are not live yet.
- Mark them as external links and tell screen readers that a new tab opens.
- C4S already links back here in its menu, footer, questions page and a "Not in Austria yet?" card. Nothing to do there. If my E4S address ever changes, tell me: it is stored in C4S `src/data/family.ts`.

## 3. What to copy from C4S

Copy the files, then adapt them. Do not import across folders. All paths are inside `C:/Users/marij/Projects/Care4Students`.

| What | From | Watch out |
|---|---|---|
| Colours, radii, shadows, section grounds | `src/index.css`, `tailwind.config.ts` | primary `#18b1bf`, depth `#316272`, warm `#f6bd13`, ink `#283848`, canvas `#f6f6f3`; base radius 12 px, cards 20 to 24 px, buttons are pills |
| Type roles | `.type-hero`, `.type-page`, `.type-title`, `.type-subtitle`, `.type-lead` in `src/index.css` | they replace the E4S `text-section-title` classes and solve problem 6 in section 5 |
| Font | Plus Jakarta Sans 400 to 800 | keep the E4S `@fontsource` package. The C4S font files are Latin only. Check that Azerbaijani (ə, ğ, ı, ş) and Russian letters really come from this font. If not, propose a fallback |
| Fluid width | `--content-width`, `--content-max`, `.page-shell`, `.nav-shell` and the root `font-size` rule at 1440 px, all in `src/index.css` | rule: `min(92vw, cap)`. The cap was 1920 px and was raised to 2240 px so that 2560 screens look full. Take the value that is in the file now. Menu, content and footer share one width |
| Family components | `src/components/family/`: `Mascot` (+ `MascotClip`), `PinnedSteps`, `PoseSwap`, `FloatingChip`, `useSceneMotion`, `Marquee`, `StatusNote`, `LibiLine`, `FamilyLoader`, `AppLoader` | they also need `src/lib/asset.ts` and `src/lib/motion/`. Their texts come from C4S `src/i18n/en/common.ts`; take them from the E4S language system instead |
| Section and page hero | `src/components/layout/SectionShell.tsx` (tones canvas, surface, accent, warm, sun, lagoon, depth), `src/components/public/PageHero.tsx` | tune them to the darker E4S mood |
| Button | `src/components/ui/button.tsx` | every size is a pill |
| Logo | `src/components/layout/Logo.tsx`, `src/assets/logo-256.webp` (13 KB) | same dragonfly, name "Education4Students" |
| Mascot files | `public/mascot/` with `manifest.json` | see below |
| Backdrops | `public/scenes/` with `manifest.json`: `desk-window`, `old-town`, `student-room` | use `desk-window` and `old-town`. `student-room` belongs to C4S |

**Loader.** Use `FamilyLoader` with `name="Education4Students"`: same `src/assets/loading.json` (identical in both repos), name below, 1.4 s on the first full page load in a tab (not on every load), still picture with reduced motion. Today the E4S loader has no name and no reduced-motion version. C4S uses `lottie-react` 3.1 (`LottieLight`, `src`), E4S has 2.4 (`Lottie`, `animationData`), so the file will not work unchanged. Put your choice in the plan: upgrade and move the menu and footer logo too (my preference), or adapt the component to 2.4.

**Contrast.** Ink text on primary (4.62:1). Never white on primary (2.6:1). E4S does this wrong today in default buttons, active city tabs, service card hover and the contact panel.

**Motion.**
- GSAP, `@gsap/react` and Lenis are already installed. All motion runs inside `gsap.matchMedia()`.
- With reduced motion everything stands still and all content is visible.
- Animate transform and opacity only. Lighter on phones. No scroll hijack.
- E4S already has its own `src/lib/scroll.ts` and three motion hooks. End with one motion system, not two.

### Libi, the mascot

Libi is the teal dragonfly student with a graduation cap. In C4S Libi carries a house key. **E4S wants the plain scroll, no key.**

| Group | Files |
|---|---|
| No key, ready to use | poses `think`, `checklist`, `celebrate`, `peek`, `legal`, `rest`, `portrait`, `laptop`, `suitcase`, `high-five`, `coin`, `phone`, `map`, `point-down`, `box`; clip `celebrate` |
| Shows a key, do NOT use here | poses `welcome`, `explain`, `key`; clips `welcome-loop`, `idle-loop`, `fly-across`, `key` |

So a keyless picture of Libi **holding a scroll does not exist yet**. Start with the ready poses. In the plan, list the few new pictures you want (for example wave with scroll, explain with scroll), and ask me for a Higgsfield budget first. For comparison, in C4S a picture cost 0.75 credits and a 5 second clip 10 credits. Use C4S `.olympus/look/libi-sheet.png` and the existing poses as reference so Libi stays the same. Never draw Libi by hand as SVG, and do not paint the key away.

The clips have a light canvas background and only work on light grounds (`.clip-cutout`). On dark grounds use the transparent WebP poses and move them gently with GSAP.

| E4S page or section | Pose (rest, and swap on hover) |
|---|---|
| Home hero | `high-five` for now, small beside the headline, never over a face in the video |
| Study choice | `think`, swaps to `celebrate` |
| Universities, city filter | `map` |
| One university page | `laptop` |
| Documents and applications | `checklist` |
| Residence permit | `legal` |
| Costs and scholarships | `coin` |
| How it works, four steps | `think`, `laptop`, `checklist`, `celebrate` |
| About | `portrait` |
| Contact | `phone` |
| Hand-over to C4S | `suitcase`, swaps to `box` |
| Not found | `peek` |

## 4. What stays E4S

| | E4S | C4S |
|---|---|---|
| Mood | dark, cinematic, "the journey starts" | light, homely, "you have arrived" |
| Hero | full-screen video | Libi in a bright student room |
| Panels | few and large, photo or film led | many small product cards |
| Grounds | starts and ends on `depth`, with light sections between | mostly light, one `depth` band |

Same family, different person: two sisters in the same colours, one dressed for the evening, one at home. Do not turn E4S into a copy of C4S. Keep the video hero, the slow hero zoom, the line-by-line headline, the magnetic button and the wing flap on the logo.

What I learned with C4S, so do it right the first time:

1. **Use the full width on big screens.** My first complaint was empty sides. Check 1920 and 2560 early.
2. **Change the ground from section to section.** Never two neighbours with the same one. Rounded tops slide over the section above.
3. **Libi is part of the page.** Every page gets its own scene and pose, not a small sticker.
4. **Bento, not rows of equal cards.** One big card with a picture, smaller ones around it.
5. **One slim status note per page** if something is not ready, not many small ones.

## 5. Known problems to fix

**Checked in the code or on the live site:**

| # | Problem | Where |
|---|---|---|
| 1 | The Documents and Visa cards use `window.location.href = "/documents"` and `"/visa"`, so they lose the `/education-hub-connect/` part. https://rustamg16.github.io/documents and `/visa` give 404. The pages exist. Use router links | `src/components/ServicesSection.tsx` |
| 2 | The planning card opens `https://care4students.netlify.app/`, an old copy. Use the address in section 2 | same file |
| 3 | Labels stay English in all four languages: "Learn more", "Austria", "Process", "Contact", form examples, the toast, "Back", "Austria, made clearer.", chat tooltips. The whole About, Documents, Visa, Vienna and Not Found pages too. Some texts already exist in the language file but are not used | `ServicesSection`, `HowItWorksSection`, `UniversitiesSection`, `ContactSection`, `FounderSection`, `WhatsAppButton`, `AboutSection`, `layout/PageShell`, `src/pages/` |
| 4 | The menu, footer and founder section load a 1.5 MB logo PNG | `src/assets/logo.png` |
| 5 | Button radius bug: size `default` and `sm` contain `rounded-lg` and override the pill | `src/components/ui/button.tsx` |
| 6 | Section headings lose their size (about 16 px on desktop), because `tailwind-merge` takes `text-section-title` for a colour. Phones have a workaround in `src/mobile.css` | `src/components/layout/SectionHeader.tsx`, `.olympus/07-qa.md` |
| 7 | "34 universities we advise on", but the data has 22 in Austria (35 in all, 13 in other countries that are not listed on the home page) | `LanguageContext.tsx`, `src/data/universities.ts` |
| 8 | "Get your degree for free", but the site's own data says about €726 per semester for non-EU students | same files |
| 9 | "Trusted university network" and "We work with ..." sound like partnerships | `AboutSection.tsx` |
| 10 | Direct links such as `/about` show the app through a fallback page but answer with status 404, which is bad for search and link previews | GitHub Pages, `scripts/create-spa-fallback.mjs` |

For 7, 8 and 9, propose honest new texts in the plan. The number must come from the data, not be typed by hand.

**Not checked, please verify:**

- University pages scrolling sideways on desktop (about 1680 px wide at 1280). An older test report says so and the grid code fits it, but nobody measured it again. Fix: `minmax(0,1fr)`.
- Quality of the Azerbaijani, Turkish and Russian texts. I need to read them or ask a native speaker.
- Every price, deadline, requirement and living cost in `src/data/universities.ts`.
- "Free consultation" and "No hidden fees": ask me if both are still true.
- Photo rights. `src/assets/universities/austria/CREDITS.md` covers some pictures. Find the ones without a source. Some photos are 5 to 10 MB, so make them smaller too.
- Files that look unused: `Hero_video.mp4` (39 MB), `logo1.png`, `DestinationsSection.tsx`, `EarlyStoriesSection.tsx`, `framer-motion`. Search first, then propose. Do not delete without my yes.
- Whether the phone number, email, WhatsApp and Instagram are current. Ask me.

## 6. Hard limits

- **Never push, publish or merge to `main` without my clear yes.** A push to `main` publishes the site by itself. Show me the local page first.
- Never send anything to anyone. Never create accounts. Never use real students' data.
- No invented figures, reviews, success rates or student stories. The stories section stays hidden until there are real ones with written consent.
- University profiles may name universities as information. Never call one a partner, never use its logo, never write "in partnership with".
- Never promise a place, a permit or a scholarship.
- Every example is marked "Example". Every button goes somewhere real. No text says something was sent or saved when it was not. The contact form only opens an email draft, so it must say that.
- No document upload.
- **Facts for people from Azerbaijan need their own check** with official sources and a date: tuition, scholarships, permit, documents, embassy, and the rules in Azerbaijan for advising students and showing prices. Do not copy C4S facts as they are. C4S `.olympus/FACTS.md` has some starting points on tuition and scholarships for Azerbaijan. Use them as hints only. Leave out what you cannot confirm.
- No new mascot pictures or clips before I give a Higgsfield budget.
- No new packages without my yes, except the `lottie-react` upgrade if I approve it in the plan.
- No passwords or keys in the repo.

## 7. How to work

1. **Plan first, then stop.** Write `.olympus/family/PLAN.md`: page list, ground and Libi pose for each section, what moves to C4S, new texts for the wrong claims, new pictures with their cost, and your questions with a proposed answer. Show it to me with a table or a picture. **Wait for my yes.**
2. **Home page first, as a sample.** Build the shared parts and the home page only. Show me the local page and screenshots. **Wait for my yes.**
3. **Then the other pages:** university page, documents, residence permit, Vienna, about, not found.
4. **Languages:** write English first in short, simple words. Then Azerbaijani, Turkish and Russian, marked for a native check. The layout must hold with the longer texts. Keep the language switch.
5. **Who does what:** the stronger model plans, decides and reviews. Sonnet agents build from clear tasks. Each agent that changes files gets its own git worktree, and no two agents edit the same file. Only the lead changes shared files (`index.css`, `tailwind.config.ts`, `App.tsx`, `LanguageContext.tsx`, family components, `package.json`).
6. **Blind review at the end, same benchmark as C4S:** a fresh agent on the stronger model that did not build anything gets only the local address, sections 1, 4 and 6 and the list in section 9. It uses the site like a student: every button, every filter, search, sort and language switch without reloading, at 390x844, 1440x780 and 1920x1080, with motion on. It scores out of 100: Design 40, Usability 30, Creativity 20, Content 10. Hard caps: a dead button or a false "sent/saved" message caps the total at 70, sideways scroll or a broken layout at 75, a console error on a main page at 80. Tell me the score as it comes out, also when it is bad. One fix round, one more review. The bar: no cap applied and at least 82, the best C4S score so far.
7. Small local commits. Stage only your own files, never `git add -A`.

## 8. Tests and time (mistakes made on C4S, do not repeat them)

On C4S one roll-out took over 3 hours. About 2 of them were test scripts: 93 button checks that reloaded the page for every click, run seven times in three different steps, and three runs died at the 10 minute command limit. After all that the scripts still missed the worst bug: on the flats page, cards stayed invisible after a filter, search or sort, because the scroll-reveal animation did not run again for new cards. The blind review found it and the score fell from 82 to 75.

Like a kitchen: taste the soup once when it is done, not after every spoon of salt, and taste the soup, not the pot.

| Rule | How |
|---|---|
| Time the tests before any agent gets them | The full set, all scripts and sizes, runs in under 5 minutes. If not, make it faster first |
| No slow waits | Wait for a thing on the page. Never for "network idle" (the video never goes quiet) and never a fixed sleep |
| One page load per page | Run all checks for that page on it. Reload only when a check changed something. Run sizes side by side |
| A test switch skips the loader | One own test proves the loader still shows its name |
| Each test set runs once per stage | A builder runs build, lint and the checks for its own pages. The lead runs the full set once after the merge. A fix round re-runs only what failed and what it touched, then the full set once at the end |
| Nothing waits for a cut-off | A command that could pass 5 minutes starts in the background with a log |
| Every step has a time budget | Write it in the plan. Look at half time. At double the budget, find the reason, do not wait |
| Test the main task, with motion on | Change the city filter, the search, the sort and the language without reloading. After each, every card on the page must be visible (opacity 1) within 2 seconds. Content that appears after a click must never depend on a scroll animation that already ran |
| A green test is not the proof | The blind review is. Tell me both |
| Never open the owner's apps | Test browsers must never hand email or phone links to the computer (it opens the owner's mail app). Read the link's address instead of clicking, or block it in the test browser |

C4S has fast test scripts you may copy as a start: `C:/Users/marij/Projects/Care4Students/qa-family/` (read its `README.md` first). The quality bar does not drop: all checks in section 9 stay, they only run faster and once.

## 9. Done means

- [ ] Checked at 390x844, 1440x780, 1920x1080 and 2560x1440. No sideways scroll. The page looks full on the two big sizes.
- [ ] All four languages checked at 390 and 1440. No English left over in the other three.
- [ ] Everything works by keyboard, with a visible focus ring and a menu that closes with Escape.
- [ ] Reduced motion: nothing moves, no video plays, all content is visible, the loader is a still picture with the name.
- [ ] Text contrast at least 4.5:1, also over the video. No white text on primary.
- [ ] `npm run build` and `npm run lint` are clean. The console is clean on every page. `qa/mobile.test.mjs` passes, or is updated with a reason.
- [ ] Every button and link was clicked, also in a production build under `/education-hub-connect/`.
- [ ] The links to C4S work from the menu, phone menu, footer, home hand-over and permit page.
- [ ] No key in any Libi picture. No invented number. Every fact has a source and a date.
- [ ] Both sites side by side at 1440 and 390 look like one family: same colours, font, menu pill, buttons, logo, Libi and loader. Still, you can tell at once which one is which. Show me these screenshots.
- [ ] The full test set ran in under 5 minutes, and the blind review gave at least 82 with no cap. Both numbers are in the report.
- [ ] A short report: what changed, what is open, what I must decide, and how long each step took against its budget. Nothing is pushed.

Start now with step 0, then write the plan and stop.
