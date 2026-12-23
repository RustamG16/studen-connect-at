# ARCHITECTURE ESSENTIALS — Care4Students

Derived from `ARCHITECTURE.md`; keep it that way.

1. **Source of truth:** branch `family-redesign`; `.olympus/00-owner-words.md`, `.olympus/PLAN.md`, `.olympus/FACTS.md`.
2. **Stack:** Vite 5 + React 18 + TS + Tailwind 3 + shadcn + react-router 6 + GSAP/Lenis/Lottie. Port 8080.
3. **Data:** one interface `src/data/store/`; device storage by default, Supabase when keys are in `.env.local`.
4. **Ownership:** after the foundation step, shared files change only through the lead (list in `AGENTS.md`).
5. **Gates:** phone first, no horizontal scroll, 44 px targets, WCAG AA, visible focus, reduced motion, console clean.
6. **Never:** push, publish, merge to `main`, send, create accounts, upload documents, invent figures, name a university.
