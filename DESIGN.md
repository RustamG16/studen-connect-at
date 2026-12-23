---
name: Care4Students
description: The Education4Students family in a light, homely version with the mascot in the room.
colors:
  primary: "#18b1bf"
  depth: "#316272"
  warm: "#f6bd13"
  ink: "#283848"
  canvas: "#f6f6f3"
  surface: "#ffffff"
---

# DESIGN

Source: `.olympus/PLAN.md` sections 1 and 2.

## Family (shared with Education4Students)

| Element | Value |
|---|---|
| Colours | primary `#18b1bf`, depth `#316272`, warm `#f6bd13`, ink `#283848`, canvas `#f6f6f3`, surface white |
| Font | Plus Jakarta Sans 400-800, self-hosted. No Instrument Serif |
| Radii | base 12 px; cards 20-24 px; pill 9999 |
| Menu | floating rounded pill, as wide as the content column (`min(92vw, 2240px)` from 1280 px), `bg-depth/85` + blur, on above 80 px scroll, off below 40 |
| Buttons | pills: `warm`, `pill-dark`, `pill-light`; sizes `lg`/`xl` must not override `rounded-full`; darker lower edge |
| Cards | white, rounded-2xl/3xl, `--shadow-card`, hover `--shadow-card-hover` |
| Sections | stacked rounded tops (`.rounded-stack-top`, `mt-[-2rem]`) |
| Contrast | ink on primary (4.62:1), never white on primary (2.6:1) |

## Own style

Light and homely: canvas ground, white cards, warm yellow accents, more product UI (chips, grids, status cards).
Hero: large sentence-case headline left, Libi waving right, three entry cards (Flats, Roommates, Bonuses).
Patterns: search + chips + card grid (flats); photo tiles with price and "First here" badge; three tinted price columns with a
segmented switch; bento of one priority card + small status cards (dashboard); featured card + thumbnail rows (feed).
Phone: bottom tab bar in the dashboard. Not used: black ground, neon, countdowns, struck-through prices, autoplay video walls.

## Mascot and loader

- `Mascot pose="…"`: WebP 600 / 1200, clips as MP4 + poster; reduced motion or data-saver shows the poster. Generated, never hand-drawn SVG.
- Poses and clips: PLAN section 2.
- `FamilyLoader name="Care4Students"`: `src/assets/loading.json` via `lottie-react`, name below, 1.4 s on the first full load in a tab;
  reduced motion shows a still frame + name. The artwork's cyan is kept so both sites match.

## Motion

GSAP 3.15, `@gsap/react`, Lenis. `gsap.matchMedia()` switches all of it off for reduced motion. No scroll hijack; light on phones.

| Where | Motion |
|---|---|
| Menu | pill fades in on scroll; logo wing flap on hover (Lottie) |
| Hero | line-by-line headline entrance, Libi floats, magnetic main button |
| Sections and grids | staggered reveal on scroll; stacked sections slide over each other |
| Flats filters, saved flats | GSAP Flip |
| Swipe deck | Draggable with throw, tilt, like/pass stamps, undo flies back |
| Match | photos meet, celebrate clip, brand-colour confetti |
| Dashboard | progress rail draws in, ticked step pops (0.97 press feedback) |
| Route change | 200 ms fade/raise |
