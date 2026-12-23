# Marketing setup for Care4Students and Education4Students

**Second in line.** Run `CONVENIUM-SYSTEM-PROMPT.md` (same folder) first. That run may give Marketing a `lead`
skill and a plugin entry; if it did, sections A2 and A5 here are out of date on that point, so follow the new lead.

Written 23 Dec 2026 by Caelum in the Care4Students chat. Two parts:
**Part A** is the brief (facts the agent needs). **Part B** is the prompt to paste into a new chat.
Open the new chat in `C:/Users/marij/Projects/Convenium.World/convenium-marketing`, in plan mode.

How sure these facts are: the Marketing facts come from one read-only pass over that folder on 23 Dec 2026.
The review in A5 was written by another chat agent and is not checked by me. Check anything you build on.

---

## Part A. Brief

### A1. The two businesses

| | Care4Students (C4S) | Education4Students (E4S) |
|---|---|---|
| For whom | students who are already in Austria | people who want to study in Austria, before they arrive (Azerbaijan market) |
| What | flats from realtors, roommate matching, bonuses and aid, paid help | choosing a programme, application, visa steps |
| Language | English, ready for more | to be confirmed (see A6) |
| Live site (old version) | https://rustamg16.github.io/studen-connect-at/ | https://rustamg16.github.io/education-hub-connect/ |
| State | redesigned locally on branch `family-redesign`, not published | redesign not started; prompt is ready |
| Shared | one family look, the dragonfly mascot "Libi", links to each other |

Read these for facts, do not copy guesses:
`C:/Users/marij/Projects/Care4Students/.olympus/00-owner-words.md`, `FACTS.md`, `PLAN.md`, `BUSINESS-PLAN.md`,
`REPORT.md`, `E4S-PROMPT.md` (same folder).

### A2. How Marketing works today

- It is a local folder, **not a plugin**. It has **no `lead` skill**. Do not look for one.
- One business is one **workspace**: `workspaces/<slug>/` with `workspace.md`, `plan.md`, `workflow.md`,
  `brain/` (facts, decisions, learned, open questions), `tasks/`, `out/<role>/`, `handoff/`.
- The path of a business: interview, plan (draft), **owner approves**, crew and workflow built, one stage runs,
  reviewer checks, **owner approves**, push to the hub only on the owner's command.
- A saved workflow is the table in `workspaces/<slug>/workflow.md`: `stage | agent | inputs | outputs | gate`.
- Skills to use: `mkt-new-workspace`, `mkt-open`, `mkt-run`, `mkt-status`, `mkt-approve`. Tool: `node tools/mkt.mjs`.
- Agent types live in `library/agent-types/`. Opus: strategy, content, creative, offer. Sonnet: research, seo,
  analytics, scout, qualifier, closer, acquisition, intake. Global: architect and reviewer.
- Current docs: `CLAUDE.md`, the 25 Nov notes in `AGENTS.md`, `marketing/RULES.md`, `marketing/WORKFLOW.md`.
  **Old, ignore:** `README.md`, `CODEX.md`, `CLAUDE-HANDOFF.md`, `ARCHITECTURE-ESSENTIALS.md` (Notion and n8n setup).
- The agent-team system is marked "pending owner review". The first push to the hub still waits for the owner.

### A3. The eight areas and what is missing

| Area | Plain meaning | Covered today | Missing |
|---|---|---|---|
| SEO | found in Google without paying | seo agent, `marketing:seo-audit`, `azerbaijan-web-copy` (Codex only) | Austria and student knowledge, a source for search numbers |
| AEO | short answers Google can show directly | nothing | everything |
| GEO | being quoted by AI tools | nothing | everything |
| CRO | more requests from the same visitors | nothing (near: `design:ux-copy`) | everything |
| KPI | the few numbers checked weekly | analytics and strategy agents | no counter connected |
| CRM | the record of every request | handoff to the hub | hub is built for business clients, not students |
| SMM | social media | content and creative agents, writing skills | no scheduler, no numbers |
| PPC | paid ads | one ad-test template | no skill, no account |

### A4. When each area belongs

| Phase | Areas | Reason |
|---|---|---|
| While the sites are built (now) | SEO, AEO, GEO, CRO | they are part of the pages |
| At launch | KPI, CRM | visitors must be counted and requests kept from day one |
| After launch | SMM, PPC | inviting people pays only when the site is live and counted |

Neither new site is published. So this run prepares knowledge and plans. It does not start campaigns.

### A5. Lessons from the outside review (score 47 of 100)

| The review says | What it means for this run |
|---|---|
| "You keep improving the system instead of using it." Freeze new features until the first deal | Smallest useful scope. No new agent types, no app work, no plugin work. Every file must be used by one of the two workspaces |
| The brain's `shared/` is empty; knowledge is spread over repos with no search | Put each new file in Marketing's one knowledge home and add one line to its catalogue. No copies |
| The write-back rule is broken (log stops on 18 Dec) | The last step of this run is the write-back (Part B, section 8) |
| Routes lead nowhere: no `lead` skill in Marketing | Work from `CLAUDE.md` and the `mkt-*` skills. Do not build a lead skill in this run |
| Contact rules contradict each other; `check_outreach` says "allowed" without checking consent | This run contacts nobody. Never treat `check_outreach` as consent. Write the Azerbaijan contact rules from sources |
| No approved prices in the hub | No price in any text. Use `{{price:CODE}}` or leave it out |
| The CRM has false data | Push nothing to the hub. Create no companies, contacts or deals |
| The system map is partly wrong | Trust the folder, not `index.md` |

### A6. Open questions for the owner (ask first, one per message)

1. "For the Azerbaijan market": students in Azerbaijan who want to study in Austria? (proposed: yes)
2. Languages per site: C4S English; E4S Azerbaijani, Russian, English? (proposed: Azerbaijani first, English second)
3. One workspace per business, two in total? (proposed: yes, with the shared facts written once and linked)
4. Money for ads in the first three months after launch (proposed: none until the counter shows 100 visitors a week)
5. May `azerbaijan-web-copy` be given to the Claude agents too? (proposed: yes)

---

## Part B. Prompt for the new chat (paste from here)

You are planning a marketing setup in Convenium Marketing for two of my businesses, Care4Students and
Education4Students. **Plan first. Build nothing until I say yes.** Read Part A of
`C:/Users/marij/Projects/Care4Students/.olympus/MARKETING-PROMPT.md` before anything else.

### 1. My words

> also using convenium.marketing (add new skills and knowledge if required) also setup for both businesses to
> optimize everything in screenshot and add new useful information, skills to knowledge base and save the workflow
> (I have no clue how does this work, in which phase it is better to be done)

The screenshot showed eight areas: SEO, PPC, GEO, AEO, SMM, CRM, CRO, KPI.
I am a beginner in marketing. Explain with tables, pictures and everyday comparisons. Short, simple English.

### 2. Read first

In this folder: `CLAUDE.md`, the 25 Nov notes in `AGENTS.md`, `marketing/RULES.md`, `marketing/WORKFLOW.md`,
`.claude/skills/mkt-new-workspace/SKILL.md`, `library/skills.md`, `library/knowledge/workflow-patterns.md`,
`library/knowledge/contact-rules/austria.md`, one existing workspace as an example (`workspaces/homerizz/`).
Then the business files named in Part A1.

### 3. What to plan (and nothing more)

| # | Deliverable | Where |
|---|---|---|
| 1 | Six knowledge files: SEO for student services in Austria, AEO, GEO, CRO, PPC basics, contact rules for Azerbaijan | `library/knowledge/` |
| 2 | One workflow pattern "student services" | `library/knowledge/workflow-patterns.md` |
| 3 | Workspace `care4students` up to a draft `plan.md` | `workspaces/care4students/` |
| 4 | Workspace `education4students` up to a draft `plan.md` | `workspaces/education4students/` |
| 5 | One catalogue row per new file | `library/skills.md` |
| 6 | A one-page checklist of what the two websites need built in (titles, descriptions, question-and-answer blocks, sitemap, fast pages, one clear button per page) | each workspace's `out/` folder, for the site chats to use |

Rules for the knowledge files:
- Each under 600 words: what it is in one sentence, a comparison a beginner understands, what to do, what not to do,
  how to check it worked, sources with link and date.
- **First look at how others do it**: at least three real providers or official guides per file. Then a second
  agent checks every source. Label each fact Observed, Hypothesis or Proposed experiment.
- AI-answer optimisation is young and results cannot be promised. Say so in the file.
- Student data: no personal data in any file. Note where students could be under 18.

Rules for the workspaces:
- Use `mkt-new-workspace`. Fill the interview from the business files yourself. Ask me only what is missing,
  one question per message, your proposed answer first.
- The workflow table has rows for all eight areas, grouped by the three phases in Part A4. Rows for
  "after launch" are written but marked "not before launch".
- Stop at the draft plan. I approve with `mkt-approve`.

**Not in this run:** new agent types, a `lead` skill, a plugin, the app, the hub, Postiz, ad accounts, analytics
accounts, any post, any email, any price, changes to the two websites.

### 4. The plan you show me must contain

1. The file list with one line each.
2. For each of the eight areas: what my business gets, in which phase, and what I must decide or set up myself.
3. The agents you will use, with model and a time budget per step.
4. What you will not verify.
5. One question at the end: go or change.

### 5. Hard limits

- Nothing is pushed, published, posted, sent or bought. No accounts. No spending.
- New branch `student-workspaces`, local commits only. Stage your own paths, never `git add -A`.
- Do not touch: the uncommitted changes already in this folder, the branch `cagri/workspace`, the other
  workspaces, `.claude/worktrees/`.
- Never print or copy secret files (for example `app/hub-engine.local.json`, `.mcp.json` values).
- No invented number, price, client, result or quote. Unknown is written as "unavailable".
- No university name or logo. No real student's data.

### 6. How to work

- Fable plans, decides and reviews. Sonnet writes from a clear spec. Opus does strategy and judging. Haiku does
  searches and inventories. Agents do not start agents.
- One worktree per agent only if two agents would change the same file. Otherwise give each agent its own files.
- Give every step a time budget. Look at half time. Investigate at double.
- Tests: `node tools/mkt.mjs validate` and `node --test tools/`. Time them once first. Run each once per stage,
  not after every edit. Commands over two minutes run in the background with a log.
- A green check is not the proof. Open two of the new files and one workspace yourself before you report.

### 7. Done means

- `validate` passes for both new workspaces and the tests pass.
- Every knowledge file has checked sources and is listed in the catalogue.
- Both `plan.md` drafts wait for my approval. Nothing was run past that gate.
- A report with: what was made, time per step against budget, what is not verified, what I must decide.

### 8. Write back at the end

- One entry in this folder's `PROGRESS-AND-DECISIONS.md`.
- One log line in the brain (`convenium-brain/log.md`), committed locally, not pushed.
- Tell me the one-line project status so I can save it in the hub. Do not write to the hub yourself.
