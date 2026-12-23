# Shared requests from builder B

1. `useHeroEntrance` / `.type-page`: the SplitText line mask with `line-height: 1` cuts descenders ("Realtor posts").
   Give `.type-page` and `.type-hero` headlines room inside the mask (line-height 1.15 or padding-bottom on the mask).
   Worked around on /flats and /feed with `[&_h1]:leading-[1.15]`.
2. Sample profiles have no email address, so "Say hello" opens a mail draft without a recipient. With Supabase, a
   contact field (opt-in) on the profile would be needed for real contact.
3. `npm run lint` fails on 2 errors in shared files: `components/ui/command.tsx:24`, `components/ui/textarea.tsx:5` (no-empty-object-type).
