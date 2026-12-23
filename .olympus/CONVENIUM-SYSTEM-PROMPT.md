# Convenium.World: fix the system before using it more

Written 23 Dec 2026 by Caelum in the Care4Students chat. **This run comes first.** The Marketing setup
(`MARKETING-PROMPT.md`, same folder) comes after it.

**Part A** is the brief. **Part B** is the prompt to paste.
Open the new chat in `C:/Users/marij/Projects/Convenium.World` (the folder that holds all the repos), in plan mode.

How sure the facts are: each row says where it comes from. "Review" means the outside review of 23 Dec, which
nobody has checked yet. Check before you build on it.

---

## Part A. Brief

### A1. The system in one picture

| In a restaurant | In Convenium | Repo |
|---|---|---|
| Head waiter | Caelum, the brain: takes the order, picks the kitchen | `convenium-brain` (also the plugin marketplace `convenium-core`) |
| Kitchens | Design, Media, Marketing, Intake | `convenium-design`, `convenium-mediastudio`, `convenium-marketing`, `convenium-intake` |
| Recipe books | skills | inside each tool |
| Pantry | knowledge files | inside each tool; only shared facts in the brain |
| Cooks | agents: planner, builder, reviewer | inside each tool |
| Order book | the hub | `convenium-hq`, `convenium-hub` |

Rule of the house: two levels only (Caelum, then one tool lead, then workers). Tools never talk to each other
directly. The handoff is the project folder. Each fact has one home.

### A2. What is broken or unclear

| # | Finding | Source |
|---|---|---|
| 1 | Marketing is not a plugin and has no `lead` skill, yet the wake skill can route to it | read in the folder, 23 Dec |
| 2 | Intake's `main` has only a README; the work sits on unmerged branches | Review |
| 3 | The startup hook works only if the brain clone sits at one fixed path | Review |
| 4 | `index.md` is partly wrong: HQ listed on a merged branch, three systems "unavailable", Marketing has three workspaces, not two | Review, and read in the folder |
| 5 | `shared/` in the brain (brand, owner rules, glossary) is empty | Review |
| 6 | The write-back rule is not kept: the brain log stops on 18 Dec, Design changed on 23 Dec | Review |
| 7 | Six knowledge folders in four repos, no search across them | Review |
| 8 | Design loads from branch `lean/2026-12-17`; its `main` is 13 commits behind. Media loads from `main` | seen on this machine, 23 Dec |
| 9 | Plugin auto-update is off; a fixed version number in Design blocks updates until it changes | seen on this machine, 23 Dec |
| 10 | Brain commit `9aa6bdf` (a pattern, style line 12, a log line) is local, not pushed | seen on this machine, 23 Dec |
| 11 | Marketing's older docs (Notion, n8n) contradict its current system | read in the folder |
| 12 | A normal session on this machine starts with about 190 skills from about 30 plugins listed, and 24 connectors waiting for sign-in. Most are not Convenium's | seen in this chat, 23 Dec |
| 13 | "Ultracode" forces a multi-agent workflow on every task. One Care4Students roll-out took over 3 hours, about 2 of them slow tests run seven times | seen in this chat, 23 Dec |
| 14 | Hub: catalogue of skills, agents and workflows is empty; contact rules contradict; false visit data | Review. **Not part of this run** (see A4) |

### A3. What the owner wants (his words, 23 Dec)

> first, we need to optimize the workflow itself [...] all the things that it says that are not working correctly,
> like links fixing, we do it first.
>
> we make sure that all plugins like convenient design, marketing, media studio, that they are all working correctly
> and connected to each other, and they are aware of each other.
>
> I also want like the plugin itself to take notes from the all the projects I start using it. Like it should save all
> the projects into one folder and categorize them. Not the projects itself, just the names of them, and each project
> gets its own repository separately inside of GitHub.
>
> Mainly focus on fixing the workflow and the agentic system. Make sure that each agent gets only required skill
> without overloading the context window and not providing unrequired information.
>
> focus in Karpati and Cherny instructions about how to use AI agents, like the latest ones. [...] Claude lately made
> the post that saying that putting too much agents in one workflow is not target oriented.
>
> it should cover all the processes that I do also. Like agent should be able to do all the things without losing the
> quality. The main is the quality first and then the optimized usage.

### A4. Not part of this run

- Hub data: the false visit, the 18 unreviewed drafts, the phone tasks, prices. These are sales data and the owner's.
- New product features in the hub or the phone app.
- Any customer project. Care4Students and Education4Students keep running in their own chats.
- The Marketing setup for the two student businesses (second run).

### A5. A warning to keep in view

The same review says: "you keep improving the system instead of using it", and asks to freeze new features until
the first deal. The owner decided to repair the system first anyway. So this run **repairs and removes**. The only
new thing is the project register he asked for. Anything else new goes on a list for later.

---

## Part B. Prompt for the new chat (paste from here)

You are repairing my agent system, Convenium.World. Read Part A of
`C:/Users/marij/Projects/Care4Students/.olympus/CONVENIUM-SYSTEM-PROMPT.md` first.
**Plan first. Change nothing until I say yes.** Short, simple English. Explain with tables, pictures and everyday
comparisons. Tell me plainly where I am wrong.

### 1. The goal

Every tool (Design, Media, Marketing, Intake) starts correctly, alone and together with the brain. Every link
resolves. Each agent loads only what its job needs. The system keeps a register of all my projects. Quality first,
then lower usage.

### 2. Step 0: sources before opinions

Do not design from memory. Find and read, then quote with link and date:

1. Andrej Karpathy's most recent guidance on working with AI agents.
2. Boris Cherny's most recent guidance on using Claude Code.
3. Anthropic's writing on when to use one agent and when several (including the recent post I mean: too many
   agents in one workflow is not goal-oriented), on context for agents, and on skills.
4. The current Claude Code docs for plugins, marketplaces, skills, subagents and hooks.

If you cannot find the post I mean, ask me for the link. Do not guess what it says. A second agent checks every
quote against its source. Then write one page: the rules we take over, each with its source.

Ideas to test against those sources (mine, not yet checked): one agent is the default; a second agent only for
work that is truly independent, or to keep a large reading out of the main context, or for a review that must not
see the author's reasoning; load a skill when the step starts, not at session start; short always-loaded files;
verify with a real check, not with a report.

### 3. Step 1: audit, read-only

| Check | How |
|---|---|
| Links | A small script that takes every path and skill name mentioned in `index.md`, every `lead` skill, every `SKILL.md`, every agent file and `marketplace.json`, and tests that it exists. List the dead ones |
| Start-up | For each tool: a fresh session with only that plugin, then one with the brain too. Record what loads, what fails, and the status card |
| Context cost | Measure what a session carries before the first task: always-loaded files, hook output, skill list, agent list. Give numbers per source, in tokens or words. Separate Convenium's share from other installed plugins |
| Skill per role | For each tool, a table: role, the skills it really needs for each kind of job, the skills it gets today |
| Agents per workflow | For each default workflow: how many agents, which could be one, where a review is real and where it is ceremony |
| Processes | List every process I run (website, redesign, brand, film, ad, marketing plan, knowledge intake, client work in the hub). For each: is there a route from the brain to a working lead? |
| Review claims | Check each finding in Part A2. Mark it true, false or cannot tell |

Show me the audit as one table: finding, proof, how bad, proposed fix, cost. **Stop for my yes.**

### 4. Step 2: repairs (after my yes, smallest first)

1. Dead links and the wrong map. Make the status lines in `index.md` come from each repo's own progress file by a
   script, not by hand.
2. The fixed path in the start-up hook.
3. One branch rule for all plugins (load from `main`), and auto-update. Tell me each push before you make it.
4. Marketing: a `lead` skill and a plugin entry, built from what already exists there. Remove or mark its old docs.
5. Intake: tell me what is on its branches and propose merge or park. Do not merge without my yes.
6. Each lead gets one short block "the other tools": what each does in one line and how work is handed over
   (through the project folder). It points to `index.md`. No copied knowledge.
7. `shared/` in the brain: fill it only with facts that are true for every tool and already written somewhere.
   Move, do not invent.
8. Write-back: make the wrap-up step hard to skip, and show me how.

### 5. Step 3: the project register

What I want: the system knows every project I start with it, by name and category. Not the project files.

- One folder in the brain, one small entry per project: name, category, GitHub repo, tools used, start date,
  status in one line, where its progress file is.
- The wake step adds a project the first time it sees one. The wrap-up step updates the status line.
- Propose the categories from my existing projects and ask me.
- Each project has its own GitHub repo. Creating a repo needs my yes each time; the system only proposes it.
- The hub already keeps project status. Tell me which place is the one home and which only points to it.
  Do not keep two copies.
- First fill: list the projects you find on this machine and in my GitHub, and show me the list before saving.

### 6. Step 4: leaner agents, same quality

- For each tool, cut the default workflow to the agents that earn their place by the rules from step 0.
- Each agent definition names only the skills and knowledge for its job. Nothing "just in case".
- Keep a quality gate where it catches real faults: a blind review, a real browser check, a source check.
- Proof, not belief: run the same small reference task before and after on each tool. Compare result quality
  (same blind rubric), tokens and time. If quality drops, the cut is undone.
- Tell me what "Ultracode" does to this and what you recommend. Do not change my settings yourself.
- Other installed plugins that fill the context: list them with their cost and recommend which to switch off per
  project. I switch them off myself.

### 7. Hard limits

- Nothing changes in the system without my yes. One phase, one yes.
- Each push is named and approved one by one: which repo, which branch, what it carries. No force push.
- No merge of someone else's branch. Do not touch uncommitted work that is not yours.
- No change to my settings, permissions or hooks without asking. No new accounts. No repo created without my yes.
- Nothing is sent to anyone. No hub writes. Never read Life.
- Never print or copy secret files or their values.
- No new features beyond section 5. Good ideas go on a "later" list, at most three.

### 8. How to work

- You plan, decide and review. Cheaper models do the work from a clear spec. Agents do not start agents.
- Use as few agents as the task needs. Say for each one why it is there.
- A git worktree per agent only when two agents would change the same repo at the same time.
- Every step has a time budget. Look at half time, investigate at double. Time a test before you rely on it,
  run it once per stage, and run long commands in the background with a log.
- A report from an agent is not proof. Open the result yourself before you tell me it works.

### 9. Done means

- The link checker finds no dead link, and it can be run again with one command.
- Each tool starts alone and with the brain, shown by a real status card from a fresh session.
- Every process I run has a route to a working lead, or is listed as missing with a reason.
- The register holds my projects, and a new test project appears in it on wake and updates on wrap-up.
- A before-and-after table per tool: quality score, tokens, time.
- The final report says what was changed, what was pushed, what is not verified, and what I must do myself.
- The brain log and each changed repo's progress file have their entry.
