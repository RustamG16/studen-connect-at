All paths below are relative to `C:/Users/marij/.claude/plugins/cache/convenium-core/convenium-design/0.4.1`.

**1. Rubric**
- **No dedicated `site-critic` rubric file found.** The agent scores "out of 100 against a rubric it is given". It expects that rubric to include a measurement procedure, hard caps and an output format. I found no file in the plugin that has all three, so the planner must write the brief's rubric.
- The closest weighted rubric is `.agents/skills/award-rubric/SKILL.md:17-30`, also under `extended/skills/` and `library/skills/08-qa-review/`. It is not one of the core `.claude/skills`, and the files do not say `site-critic` uses it.

| Category | Points | Covers (short) |
|---|---|---|
| Design | 40 | hierarchy, composition, typography, color/material, consistency, art direction, responsive intent |
| Usability | 30 | comprehension, task flow, navigation, states, accessibility, mobile |
| Creativity | 20 | concept originality, brand specificity, interaction innovation |
| Content | 10 | narrative, message hierarchy, proof, tone, CTA coherence |

- Delivery risk is scored separately (low, medium, high, fatal).
- Anchors are in `references/scoring-anchors.md`: 90-100 exceptional, 75-89 strong with weaknesses, 60-74 generic or risky, 40-59 major problems, below 40 fails the brief.
- The same /100 split is in `templates/03-critique.md:9` and `templates/10-finish-review.md:27`.

**2. Agent `.claude/agents/site-critic.md`** (copy in `library/agents/verbatim/site-critic.md`)
- Frontmatter: `model: opus`, `omitClaudeMd: true`, browser tools only, no file access.
- The brief gives "a rubric, one or two URLs and a few plain facts. That is all you know."
- **Login is not mentioned.** The only related rule is "Do not submit real data in forms". How it reaches a logged-in dashboard is not verified.
- Must not be told: anything else about the project or its makers. It must not "look for, ask for or assume" more.
- It returns a table (category, score, max, evidence), every cap applied, the total /100, and the top five fixes by recoverable points.

**3. `library/registry/WORK-TYPES.md`**, best-fit row:

> | Redesign of an existing site or page | `redesign` | standard | full / `ss-full-run` | brand-strategist, visual-analyst, design-engineer, independent-critic | `ux-evidence-audit`, `reference-deconstruction`, `concept-studio`, `impeccable`, `mobile-web-app`, `visual-qa` | marketing-site, cinematic-site | **end-to-end** | [map](SKILL-MAP.md#by-kind-of-design) |

No single row covers site, app and mascot together. The neighbouring rows are "Web app or product UI" (`new-app`, partial), "Dashboard or data-heavy interface" (`dashboard`, gap) and "Brand identity, logo, mascot (no website build)" (`new-brand`, partial). A redesign that keeps the codebase keeps its stack.

**4. `AGENTS.md:328-345`, Default loadout**

| Stage | Skills |
|---|---|
| App/dashboard surface | `ui-ux` |
| Frontend | `taste-skill`, `emil-design-eng`, `impeccable` |
| Phone-first | `mobile-web-app` |
| Animation | `gsap-*` |
| Smooth scroll | `cinematic-gsap-lenis-motion-system` |
| 3D | `webgl-experience`, `threejs-build` |
| Assets | `asset-director` (production in `../convenium-mediastudio`) |
| Logo/mascot | `brand-identity-studio` (Gate S before paid generation; "never hand-coded SVG options") |
| Video | `video`, Remotion skills |
| QA | `visual-qa` |

**5. `.claude/skills/higgsfield-generate/SKILL.md`**
- Character or cartoon work: Nano Banana 2, Lite for simple reference edits, Pro for hard cases (lines 55, 72). Logo or vector mark: Recraft V4.1 (line 69).
- Reference image: `--image <path-or-id>`, local files auto-upload (lines 104, 117). Most image models take several, often up to 8; Lite takes up to 14 (`references/media-inputs.md:36-37`, `:62`).
- Character sheet: no rule in this skill. The Higgsfield MCP instructions say to call `get_preset_instructions` with `/character-sheet` first.
- Transparent background: not mentioned. The MCP has a `remove_background` tool.
- Saved outputs: no local save rule. It delivers the result URL (line 107), and history is available through `higgsfield generate list/get` (line 109).
- Cost: line 30 says not to pre-estimate unless asked, and `generate cost <jst>` gives an estimate without submitting (`references/troubleshooting.md:32`). **`AGENTS.md:96` conflicts and is stricter:** "Quote before every paid batch, owner's yes required."
- The skill wraps the `higgsfield` CLI. Whether it is installed or logged in is not verified.
- `.claude/skills/asset-director/SKILL.md` requires manifest approval after Gate B, then the smallest representative batch first.

**6. Owner words file:** yes. `AGENTS.md:199-201`: "`.olympus/00-owner-words.md` ... holds every owner instruction verbatim ... `verify.py --project` requires it." The template is `templates/00-owner-words.md`.