# AGENTS.md

<!-- apollo:begin -->
## Convenium.Design

This project is designed with Convenium.Design. `.olympus/APOLLO.md` says where the system folder
lives on this machine. Project evidence and decisions go in `.olympus/`, never into that folder.

**Before acting on any design, brand, page or build request:**

1. Read `.olympus/run.json` if it exists. A `phase` other than `intake` means resume that phase
   per the system's `START-HERE.md` — never restart intake, never re-plan a built site.
2. Otherwise triage the request and make the opening move its kind calls for:

| The request reads as | Opening move |
|---|---|
| "redesign", "new look", "make it better" — no specifics | Ask what exactly they want: one question with the three most likely readings as options (visual refresh / restructure / new direction), then the brief's remaining open fields, one question at a time |
| "improve the current design", "polish", "bring it up to date" | Ask nothing first. Audit the current state against the current standards floor, then propose a plan and stop for approval |
| "mobile", "phone pages too long", "optimize mobile" | The mobile retrofit lane; no intake, no new direction |
| A new business, no site yet, "brand", "identity" | Brand DNA first, then only the gaps it leaves |
| "build", "implement" — and `.olympus/06-build-plan.md` exists | Implement from the plan and `DESIGN.md` in this session; no re-planning |
| Explicit creative freedom, alternatives refused, "no need to ask" | No questions: resolve the brief from the material, record it as director-resolved, continue to the plan |
| "separate chats", "agents in their own windows", "run it as a relay", "one take" | The relay: `relay.py plan` in the system's `library/tools/`, then its `relay` skill; you orchestrate, sessions author |

3. Ask one question per message, your proposed answer first so a one-word reply accepts it;
   never ask what the brief, the files or an earlier reply already answered. On Claude Code use
   the AskUserQuestion tool; on Codex, lettered options in plain text.
4. Then read, in this order, from the system folder: `ARCHITECTURE-ESSENTIALS.md`, `AGENTS.md`,
   `START-HERE.md`, and act as its Design Director: gates A/B/C, one direction, every artifact
   in `.olympus/`.

On Claude desktop, agent phases run as separate sessions via `relay.py next`. A session whose
first message is a relay packet does that packet only and skips everything above.
<!-- apollo:end -->

# AGENTS — Care4Students

Family redesign of Care4Students (students in Austria). The owner's words are binding: `.olympus/00-owner-words.md`.
Approved plan: `.olympus/PLAN.md`. Checked facts: `.olympus/FACTS.md`. For this run the plan is the direction:
no new intake and no second approval stop.

## Read order

`ARCHITECTURE-ESSENTIALS.md`, then only what the task needs: `PRD.md` (scope), `DESIGN.md` (look, motion),
`ARCHITECTURE.md` (layout, data), `PROGRESS-AND-DECISIONS.md` (history).

## Hard limits (owner)

- Never push, publish, merge to `main` (a push to `main` publishes the site), send anything to anyone, create accounts,
  spend above 150 Higgsfield credits, or use real students' data.
- No university name, logo or "in partnership with" on the site.
- No document upload anywhere. No invented figure. Every sample flat or person is marked as an example.
- A button either does what it says or does not exist. No message claims something was sent or saved when it was not.

## Work rules

- Branch `family-redesign`. Local commits only; stage your own paths, never `git add -A`.
- The dashboard, login, routes and copy may all change as the plan says. Pills, rounded cards, shadows and card grids are wanted.
- File ownership: after the foundation step, only the lead changes the shared files: `src/index.css`, `tailwind.config.ts`,
  `src/App.tsx`, `src/main.tsx`, `src/components/{ui,family,layout,cards}`, `src/lib`, `src/data`, `src/contexts`,
  `src/i18n/en/common.ts`, `package.json`. No two agents edit the same file. Agents do not start agents.
- Facts come from `.olympus/FACTS.md` or the code. No credentials or keys in the repo (`.env.local` only, git-ignored).

## Done means

`npm run build` and `npm run lint` clean, console clean on every route, the button map (PLAN section 10) clicked through,
checked at 390x844, 1265x600, 1440x780 and 1905x950, by keyboard and with reduced motion. See PLAN "Verification".
