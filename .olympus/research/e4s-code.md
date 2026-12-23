Source: `RustamG16/education-hub-connect` @ `main` (public). Read-only, nothing written by me; live-site parity with HEAD not verified.

## Gotchas
- **Button:** size classes follow variant classes in `cn()`, so default/`sm` size overrides `rounded-full` with `rounded-lg`, and overrides pill padding. Pills need `size="lg"|"xl"`.
- **SectionHeader:** `cn("... text-section-title text-ink")` drops the size class (tailwind-merge), so h2s render at 16px on desktop (`.olympus/07-qa.md:58-61`). The phone fix is `src/mobile.css:95`. Fix with a twMerge config, or keep the size class outside `cn`.

## 1. Tokens (`src/index.css:11-63`)
| Token | HSL | Hex |
|---|---|---|
| background/canvas | 60 6% 96% | #f5f5f4 (brand.json #f6f6f3) |
| foreground/ink | 210 28% 22% | #283848 |
| primary/ring | 185 78% 42% | #18b1bf |
| secondary/depth | 195 40% 32% | #316272 |
| warm | 45 93% 52% | #f6be13 |
| muted / muted-fg | 60 4% 94% / 210 12% 42% | #f0f0ef / #5e6b78 |
| accent | 185 45% 94% | #e9f5f7 |
| border,input / line | 0 0% 88% / 210 16% 88% | #e0e0e0 / #dce0e5 |
| card,surface | 0 0% 100% | #fff |
| destructive | 0 84% 60% | #ef4343 |

- Gradient: `linear-gradient(145deg, hsl(195 45% 38%), hsl(185 78% 42%))`
- `--shadow-card: 0 2px 8px hsl(0 0% 0% / .06)`
- `--shadow-card-hover: 0 8px 32px hsl(0 0% 0% / .12)`
- `--shadow-button: 0 4px 16px -4px hsl(45 93% 42% / .45)`
- `--radius:.75rem`; Tailwind sm 8, md 10, lg 12, xl 16, 2xl 20px; 3xl 1.5rem; 4xl 2rem; pill 9999 (`tailwind.config.ts:87-96`)
- Type: `--text-hero: clamp(3rem,6.67vw,8rem)`; hero-panel `clamp(3rem,5.4vw,5.5rem)`; section `clamp(2rem,3vw,4rem)` (lh .88, ls -.04em); subsection `clamp(1.5rem,1.72vw,2.25rem)` (1, -.03em); lead `clamp(1.125rem,1.04vw,1.25rem)` (1.5)
- Spacing: `--pad-inline: clamp(1.25rem,2.5vw,3rem)`; `--section-y: clamp(5rem,10vh,9rem)` (48px under 768, `mobile.css:23`)
- Width: `.page-shell` max 1920px; navbar 1200px; container 2xl 1920
- Font: Plus Jakarta Sans 400-800 via `@fontsource` (sans and display). Headings `font-display font-bold tracking-tight`.
- `.section-eyebrow`: `text-xs font-semibold uppercase tracking-[0.16em] text-primary`
- Plugin: `tailwindcss-animate`; `fade-in .7s cubic-bezier(.22,1,.36,1)`, from y24

## 2. `src/components/Navbar.tsx`
- Scroll: on >80, off <40, rAF-throttled (19-51). Pill shows when `scrolled || pathname!=="/"`.
- Header: `fixed top-0 left-0 right-0 z-[60] pointer-events-none px-4 pt-3 md:pt-4`; wrapper `pointer-events-auto mx-auto max-w-[1200px]`
- Nav: `relative isolate flex items-center justify-between gap-4 rounded-full px-4 md:px-6 py-2.5 md:py-3`
- Surface span (only it fades): `absolute inset-0 -z-10 rounded-full border bg-depth/85 shadow-lg backdrop-blur-xl transition-[opacity,border-color] duration-300 ease-out`; on `opacity-100 border-white/15`, off `opacity-0 border-transparent`
- Links: `py-3 text-sm font-medium hover:text-white text-white/75` (`/80` without pill)
- Logo flap: PNG `h-10 md:h-12` cross-fades (200ms) to Lottie `h-8 w-8 md:h-10 md:w-10`; hover `play()`, leave `stop()`; mobile autoplays once
- Mobile menu (213): `bg-depth/95 backdrop-blur-xl border border-white/15 rounded-2xl animate-fade-in`; scroll lock, Escape/outside close
- Non-home spacer `h-20 md:h-24`
- Deps: `lottie-react`, router, `LanguageContext`, `setScrollLocked`, `use-mobile`

## 3. `src/components/ui/button.tsx`
Base: `inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-bold ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 active:scale-[0.98]`

Variants:
- default: `bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg hover:shadow-md`
- destructive: `bg-destructive text-destructive-foreground hover:bg-destructive/90 rounded-lg`
- outline: `border border-input bg-background hover:bg-accent hover:text-accent-foreground rounded-lg`
- secondary: `bg-secondary text-secondary-foreground hover:bg-secondary/80 rounded-lg`
- ghost: `hover:bg-accent hover:text-accent-foreground rounded-lg`
- link: `text-primary underline-offset-4 hover:underline`
- hero: `bg-card text-secondary hover:bg-card/90 hover:-translate-y-0.5 hover:shadow-lg rounded-lg`
- heroOutline: `border-2 border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 rounded-lg`
- warm: `bg-warm text-ink hover:bg-warm/90 hover:-translate-y-0.5 shadow-button rounded-full`
- pill-light: `bg-white text-ink hover:bg-white/90 rounded-full shadow-card hover:-translate-y-0.5 text-base px-8 py-4`
- pill-dark: `bg-depth text-white hover:bg-depth/90 rounded-full shadow-card hover:-translate-y-0.5 text-base px-8 py-4`

Sizes: default `h-11 px-5 py-2 rounded-lg`; sm `h-9 rounded-lg px-4 text-sm`; lg `h-14 rounded-full px-10 text-base`; xl `h-16 rounded-full px-12 text-lg`; icon `h-11 w-11 rounded-lg`

## 4. Cards and stacking
- Services featured (`ServicesSection.tsx:68-85`): `rounded-3xl overflow-hidden min-h-[min(60vh,640px)] mb-4`; image `duration-700 group-hover:scale-[1.04]`; overlay `bg-gradient-to-t from-depth/80 via-depth/35 to-depth/15`; padding `p-8 md:p-12 lg:p-16`
- Services small (95): `group bg-surface rounded-2xl p-8 md:p-10 min-h-[min(30vh,320px)] hover:bg-primary hover:text-white transition-colors duration-400 flex flex-col justify-between`; icon turns warm; arrow fades in; grid `m-rail md:grid-cols-3 gap-4`. `duration-400` is not a default Tailwind step, so it likely has no effect.
- HowItWorks (95): `flex gap-6 md:gap-10 items-start p-6 md:p-8 min-h-[140px] bg-surface rounded-2xl border border-line shadow-card border-l-2 border-l-primary/40 hover:border-l-primary transition-colors duration-300`; number `text-[clamp(2.5rem,5vw,4rem)] text-primary/25`; grid `md:grid-cols-2 gap-4 md:gap-5 xl:gap-6`
- University (`UniversitiesSection.tsx:21`): `rounded-2xl overflow-hidden bg-surface hover:shadow-card-hover`; image 16/10, scale 1.03
- Stack: `.rounded-stack-top{@apply rounded-t-[2rem] md:rounded-t-[2.5rem];}` (`index.css:116`). `SectionShell roundedStack` adds that plus `min-h-svh`; base `relative section-fluid-y overflow-hidden`. Only HowItWorks uses it: `className="relative mt-[-2rem] z-10"` (no min-height on phones, `mobile.css:101`).

## 5. Loader (`lottie-react` 2.4.1, lottie-web 5.13.0)
`LoadingScreen.tsx`:
```tsx
import Lottie from "lottie-react";
import loadingAnimation from "@/assets/loading.json";
export function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background" role="status" aria-label="Loading">
      <div className="h-56 w-56 md:h-80 md:w-80"><Lottie animationData={loadingAnimation} loop /></div>
    </div>
  );
}
```
`AppLoader.tsx`:
```tsx
import { useState, useEffect } from "react";
import { LoadingScreen } from "@/components/LoadingScreen";
import App from "../App";
const MIN_LOADING_MS = 1400;
export default function AppLoader() {
  const [showLoading, setShowLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setShowLoading(false), MIN_LOADING_MS);
    return () => clearTimeout(t);
  }, []);
  if (showLoading) return <LoadingScreen />;
  return <App />;
}
```

## 6. Hooks
All use GSAP, not framer-motion (installed, but code search found it only in package files).
- `useMagneticButton.ts`: strength .35, .4s power2.out, return `elastic.out(1,0.5)`
- `useGsapReveal.ts`: `[data-reveal]`, y32, stagger .08, `top 85%`; also `useGsapMountReveal`
- `useSplitTextReveal.ts`: `[data-split-lines]`, y48; rewrites `innerHTML` (needs `.anim-text-line*` CSS)
- All import `src/lib/scroll.ts` (Lenis 1.1s + ScrollTrigger, reduced-motion aware); copy it too
- Extras: `src/mobile.css` + `MobileTabBar.tsx` (phone tab bar, `.m-rail`)

## 7. Versions (lockfile)
React 18.3.1, Vite 5.4.19 (plugin-react-swc), Tailwind 3.4.17, TS ^5.8.3, gsap 3.15.0, @gsap/react 2.1.2, lenis 1.3.25, framer-motion 12.34.0, cva 0.7.1, tailwind-merge 2.6.0, router 6.30.1, radix slot 1.2.3, lucide 0.462.0. Alias `@` = `src`; Pages base `/education-hub-connect/`. Copies cleanly into React 18 + Tailwind 3; Tailwind 4 needs config conversion.

## 8. Dragonfly assets (PNGs have alpha)
| Path | What |
|---|---|
| `src/assets/logo.png` | 1024², teal (~#3ed3dd) dragonfly with cap and diploma; navbar, footer, founder. 1.5 MB |
| `src/assets/logo1.png` | 1536x1024, same plus navy "Education4Students"; no code references found |
| `src/assets/loading.json` | 512², 30fps, 3 layers, wings rotate (-117° and 113° to 0), images base64-embedded; used by loader, navbar, footer. 167 KB |
| `src/assets/animation/` | unpacked dotLottie source of it (`a/Main Scene.json`, `i/*`, `manifest.json`); appears unused |
| `public/icon_tab.png` | 500² favicon, referenced in `index.html` |
| `public/icon_tab1.png` | 32², tiny variant; no code references found |