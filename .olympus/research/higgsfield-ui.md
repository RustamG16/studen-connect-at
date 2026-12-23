HIGGSFIELD UI SCAN (higgsfield.ai, 2026-12-23; redirected to the German /de locale; not signed in; non-essential cookies declined)
Pages seen: home at 1440x780 and 390x844, /pricing at both, /apps at 1440.
CSS sizes are computed values or estimates from screenshots (marked ~).
Type: Inter / Inter Display for body and UI, Space Grotesk uppercase for section heads. Page background #000 on home, near-black on other pages. Accent is acid lime.

**PATTERNS AND HOW TO REBUILD THEM**
1. **Slim flat nav:** ~52px sticky bar, logo tile ~28px, 14px/500 grey text links with the active one white. A tiny "Neu" pill sits inline. Right side has a squircle icon button, a tonal "Enterprise" button, "Preise" with a tilted discount sticker overlapping its bottom edge, and a solid accent CTA (radius ~8-10px).
2. **Promo strip with countdown:** ~40px dismissible bar above the nav, with "ends in" chip, d/h/m/s digits, one-line offer and white pill button. It scrolls away.
3. **Media-first tiles:** 16:9 tiles ~518x290, radius ~12px, 20px gap, caption below in 13-14px bold uppercase. The third tile is cut off to signal a horizontal carousel. The page has 96 `<video>` elements. Hover-to-play: not verified.
4. **Bento row:** one large promo card (~645x265, radius ~24px) beside a 3x2 grid of small feature cards (~235x125, 16px gap). Each small card has a 36px icon tile top-left, a corner badge top-right, a bold 16px title and a one-line truncated grey description.
5. **Feature card + list:** ~760x435 image card with the title over a bottom gradient and "8 min · date" meta. Beside it are rows of 145x80 thumbnail, 20px bold title and read time, separated by hairlines.
6. **Corner badges:** small 11-12px bold rounded rectangles (radius 4-6px): lime "Neu", blue "4K", purple "PRO" and lime "TRENDING" at the bottom-left of thumbnails, pink "Am beliebtesten" chip next to the plan name.
7. **Search + category chips:** search field (~155x38, radius 10px) followed by a horizontally scrolling chip row in one tinted track. The active chip has a filled background, the rest are plain text. Below it are uppercase section heads with a grey subtitle and "view all >" on the right, then a 5-up card grid (~235px, 16px gap, image on top, title in a footer strip).
8. **Pricing:** three columns ~340px wide, ~30px gap, header card radius ~24px, each tinted (charcoal / lime / magenta gradient). Each has a ~34px plan name, struck-through old price next to a ~36px new price, a full-width ~44px button (radius 12px) with an inline savings pill, then a flat feature list with check/cross icons, hairline group dividers and a tree-line credit breakdown. Above are an Individual/Business segmented pill and a Monthly/Yearly switch with "save up to". A floating "choose your plan in 30 s" button sits bottom-right.
9. **Tactile buttons:** white or accent fill with a darker 2-4px bottom edge, radius ~10-12px, icon + label. Mobile header CTA is a full pill.
10. **Mobile:** header is drawer icon, centred title and pill CTA. Then a carousel with dots, 4 shortcuts (~70px squircle icon tiles with two-line labels), underline tabs, and a 2-column thumbnail grid (gap ~3px, radius ~14px) with a count overlaid bottom-left. Drawer items are 44px high, radius 10px.
11. **Footer:** huge solid accent block with 5-6 link columns (grey group labels, ~14px links, ~32px row pitch), then a dark legal bar.

Radii by frequency: 12px, full pill, 16px, 8px, then 4px and 10px. Transitions: mostly 0.4s cubic-bezier(.2,.8,.2,1) for larger moves and 0.1-0.18s for small states. Scroll-reveal animation: not verified.

**TOP 5 TO TRANSFER**

| Pattern | Best for | Why |
|---|---|---|
| 7: chips + search + card grid | Flats listing grid | Fast filtering, scannable cards |
| 10: rounded thumbnails with overlay meta, plus 6 badges | Swipe card deck, flats | Price and "NEW" readable on the photo |
| 8: tinted pricing columns + segmented toggle | Pricing page | Recommended plan is obvious (teal / yellow / off-white) |
| 4: bento with icon + badge cards | Dashboard status cards | One priority card plus small statuses |
| 5: feature card + thumbnail rows | Realtor feed | One highlighted post, compact rest |

Also cheap and friendly: pattern 9, the tactile buttons, in teal with a deep-teal (#316272) edge.

**DO NOT TAKE**
- Black canvas and acid-lime or magenta neon glows. Use #f6f6f3, white cards, ink #283848 and soft shadows.
- Uppercase Space Grotesk heads. Use sentence-case Plus Jakarta Sans.
- Countdown bars, stacked discount stickers, struck-through prices and repeated sale cards. This is pressure selling and wrong for students.
- Wall-to-wall autoplay video, which is heavy on student data plans and distracting.
- 12+ item nav, giant link-farm footer, ~3px mobile grid gaps and low-contrast grey text on dark.

**NOT VERIFIED**
- Hover effects on media cards (my hover landed on the hero).
- The desktop trending grid (lazy loading shifted the scroll position).
- Individual tool generator pages (only the /apps index was viewed).