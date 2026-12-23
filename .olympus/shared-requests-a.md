# Shared-file requests from builder A

1. `src/lib/motion/useHeroEntrance.ts`: SplitText `mask: "lines"` clips descenders (g, y, p) because the line
   boxes are about 1.0 high (`.type-page`, `.type-title`, `.type-hero`). Add a little bottom padding to the masks
   (for example pass `linesClass` and give the mask `padding-bottom: .12em; margin-bottom: -.12em`), or revert the
   split in `onComplete`. Workaround in A's pages: a looser h1 line height. B's pages will need the same fix.
2. `npm run lint` has 2 errors in shared files (`src/components/ui/command.tsx:24`, `textarea.tsx:5`,
   no-empty-object-type). PLAN "done means" asks for a clean lint; turn each interface into a type alias.
