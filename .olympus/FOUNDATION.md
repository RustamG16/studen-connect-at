# Foundation: what the builders use

## Rules
- Write only your page files (below), your own new components (in `src/components/public/` for A, `src/components/app/` for B) and your text file (`src/i18n/en/public.ts` for A, `app.ts` for B).
- No edits to shared files (everything listed here, `index.css`, `tailwind.config.ts`, `App.tsx`, `common.ts`, `src/data`, `src/lib`). Ask in `.olympus/shared-requests-A.md` / `-B.md`.
- No hard-coded user text in shared parts; your pages take text from your i18n file (`export const publicText = { home: { ... } } as const;`) and `common`.
- No document upload. No claim that something was sent. "Saved" only after the store resolved (`isDemo ? common.demo.saved : common.demo.savedRemote`). Sample items always badged.

## Page files
- A: `src/pages/{Index,Services,Bonuses,LegalHelp,HowItWorks,FAQ,Contact,Legal,ForRealtors,Roommates,Login,Signup,ForgotPassword,NotFound}.tsx`
- B: `src/pages/{Flats,FlatDetail,Feed}.tsx`, `src/pages/dashboard/{Overview,MyBonuses,MyFlats,MyServices,Checklist,Help,Settings,RoommatesDeck,RoommateProfile,Matches,Group}.tsx`, `src/pages/realtor/{RealtorHome,FlatForm,PostsList,PostForm}.tsx`
- Each starts as `PagePlaceholder`; replace it. Public pages (incl. Flats, FlatDetail, Feed) wrap in `PageShell`. Dashboard and realtor pages render content only (AppShell is a layout route).

## Look
- Colours: `bg-background` (canvas), `bg-card/surface`, `text-ink`, `text-ink-2`, `bg-primary` (ink text on it, never white), `bg-depth`, `bg-warm`, `bg-accent`, `bg-muted`, `text-primary-text` (teal as text).
- Type: `type-hero`, `type-page`, `type-title`, `type-subtitle`, `type-lead`. Layout: `page-shell`, `section-y`, `rounded-stack-top`, `surface-card`, `bg-family-gradient`, `tactile`, `m-rail` (phone rail), `on-dark`.
- Radii `rounded-2xl/3xl`; shadows `shadow-card`, `shadow-card-hover`, `shadow-button`.
- `Button`: variants `default outline ghost link destructive warm pill-dark pill-light`; sizes `sm default lg xl icon`. Always pills.

## Components
| Import | Props |
|---|---|
| `layout/PageShell` | `title?`, `flush?` (no top padding: home hero), `className?`. Menu, footer, smooth scroll, route fade |
| `layout/SectionShell` | `tone?` canvas/surface/accent/warm/depth, `stacked?` (slides over the one above), `contained?`, section attrs |
| `layout/PageHeader` | `title`, `lead?`, `actions?`, `aside?` (has `data-split`, `data-hero-fade`) |
| `layout/AuthCta` | link: `to?` (default /dashboard), `intent?`; use with `<Button asChild>`. Signed out: sign-up, item kept |
| `layout/usePageTitle` | `usePageTitle(title)` for app pages |
| `family/Mascot` | `Mascot`: `pose` welcome/explain/think/key/checklist/celebrate/peek/legal/rest/portrait, `size?`, `className?`, `priority?`, `alt?`. `MascotClip`: `name` welcome-loop/celebrate/key, `size?`, `className?` |
| `family/FamilyLoader` | `name` |
| `cards/TrackerCard` | `tracker`, `removable?`, `compact?`. Ticks, unticks, removes through the store itself |
| `cards/FlatCard` | `flat`, `saved?`, `onToggleSave?` (default handles save/sign-up), `className?`. Has `data-reveal`, `data-flip-id`. Also `FlatPhoto` |
| `cards/ProfileCard` | `profile`, `variant?` deck/row, `actions?`. Also `ProfilePhoto` |
| `cards/PriceCard` | `name`, `price`, `features[]`, `tone?` teal/warm/plain, `description?`, `footnote?`, `action`, `note?` |
| `cards/StatusBadge` | `status` open/maybe/closed, `label?` |
| `cards/ExampleBadge` | `kind?` flat/profile/post |
| `cards/EmptyState` | `title`, `text?`, `pose?`, children = buttons |
| `cards/ReportDialog` | `targetType` flat/post/profile, `targetId`, `trigger?` |
| `cards/ConfirmDialog` | `trigger`, `title`, `description`, `confirmLabel?`, `destructive?`, `onConfirm` |
| `cards/MailtoButton` | `subject`, `body`, `to?`, `variant?`, `size?`, `onOpen?`, children. Helper `mailtoHref` (`lib/mailto`), address `CONTACT_EMAIL` (`config`) |

(all under `@/components/`)

## Auth
`useAuth()`: `user {id,email,name}`, `isAuthenticated`, `loading`, `login(email,pw)`, `signup(email,pw,name)` -> `{needsConfirmation}`, `logout()` (navigate first, then call), `role`, `setRole`, `resetPassword(email)` -> `"sent" | "unavailable"`, `updateName(name)`.
- Login/Signup: `const returnTo = useReturnTo()` (`@/hooks/useReturnTo`), then `navigate(returnTo, { replace: true })`. The pending item is applied automatically (`IntentRunner`).
- Buttons needing an account: `useAuthIntent()(intent, returnTo)` or `AuthCta`. Intents: `add-bonus`, `add-service`, `save-flat`, `group-flat` with `id`.

## Store
`import { useStore, useStoreQuery } from "@/data/store/hooks"`; `import { isDemo, store, ListingError, monthlyTotal } from "@/data/store"`.
`const { data, loading, error, reload } = useStoreQuery((s) => s.flats.list(filters), [deps])` reloads after any write. Writes throw `SignInRequired` signed out. Full signatures: `src/data/store/api.ts`; types: `src/data/types.ts`.

| Group | Methods |
|---|---|
| flats | `list(FlatFilters{q,city,maxTotal,rooms,moveInBy,firstHere,ownerId,sort})`, `get`, `create`, `update`, `remove` (create/update throw `ListingError.issues`; texts in `common.listingIssues`) |
| posts | `list({ownerId})`, `get`, `create`, `update`, `remove` |
| saved | `list()` ids, `toggle(flatId)` |
| profiles | `mine`, `get`, `save(patch)`, `setHidden`, `remove` (photo: `imageToDataUrl(file)` from `lib/image`) |
| deck | `list({city,minBudget,maxBudget})`, `like` -> `{match}`, `pass`, `undo` -> id |
| matches | `list()` -> `{match, profile}[]` |
| groups | `mine` -> `{group, members, totalBudget, size}`, `create`, `addMember`, `removeMember`, `leave`, `addFlat`, `removeFlat` |
| reports / blocks | `add`, `list` / `list`, `add`, `remove` |
| trackers | `list`, `add(NewTracker)`, `tick`, `untick`, `remove`. Builders: `data/trackers` (`trackerFromBonus`, `trackerFromService`, `flatSearchTracker`, `roommateTracker`) |
| checklist | `all()`, `set(itemId, done)` |
| services | `list`, `add(serviceId)` (status `email-opened`, never "sent"), `remove` |
| account | `get`, `save({name,city,university,role})`, `deleteAccount` (then `logout()`) |

On-device demo: sample students with `likesBack` match when liked (Alex, Sam, Kim, Jo, Toni, Charlie). Keys `c4s.v2.*`.

## Content data
- `data/bonuses`: `bonuses[]` (`amount`, `conditions`, `nextWindow`, `officialUrl`, `checkedOn`, `check(answers)`, `steps`, `documents` for the Checklist page), `getBonus`.
- `lib/ledger`: `QUESTIONS`, `useLedger()` -> `{answers, answer(id,v), clear, complete, results:[{bonus,result:{status,note}}]}`. Show `common.noGuarantee`.
- `data/services`: `SERVICES_STATUS`, `packages`, `singleServices`, `SERVICE_NOTES`, `getService`.
- `data/legalHelp`: `legalContacts` (`free` flag), `universityPartner` (null), `partnerLawyer` (null).
- `data/sample`: example flats, posts, profiles (read through the store). Sample realtor addresses are `@example.com`: do not offer "Contact realtor" as if it reaches someone; say it is an example.
- `data/listingCheck`: `checkListing(input)` for live form hints. `data/types`: `CITIES`, `ENERGY_CLASSES`, `ENERGY_EXEMPTIONS`, `HABITS`.
- `lib/format`: `formatDate(iso)`.

## Motion (`@/lib/motion`)
`gsap, useGSAP, ScrollTrigger, Draggable, Flip, SplitText, MOTION_OK` (registered once; put every tween inside `gsap.matchMedia().add(MOTION_OK, ...)`).
- `useGsapReveal(deps?, {y,stagger,start,selector})` -> ref; children `[data-reveal]`.
- `useHeroEntrance()` -> ref; `[data-split]` lines rise, `[data-hero-fade]` follow. Once per page.
- `useMagneticButton({strength})` -> ref (main button only). `useFloat()` -> ref (Libi).
- `useFlipList(deps, selector?)` -> `{ref, capture}`; call `capture()` before the state change.
- `lib/scroll`: `scrollToElement`, `setScrollLocked`. Scrollable overlays need `data-lenis-prevent`.

Done already: route fade, menu pill, logo wing flap, tracker rail.
