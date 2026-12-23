# Text check (step 6), 23 Dec 2026

Sources: the three checked decks in `.olympus/copy/`, `FACTS.md`, `MONETIZATION.md`. Where the plan and FACTS.md disagree, FACTS.md wins. Official pages were not opened again.

## Counts

"Strings" are text literals in the file (keys and ids in quotes included), before and after this step.

| File | Before | After | New or changed |
|---|---|---|---|
| `src/i18n/en/public.ts` | 374 | 583 | 419 |
| `src/i18n/en/app.ts` | 374 | 405 | 207 |
| `src/i18n/en/common.ts` | 168 | 205 | 52 |
| `src/data/bonuses.ts` | 241 | 410 | 287 |
| `src/data/services.ts` | 90 | 101 | 66 |
| `src/data/legalHelp.ts` | 20 | 46 | 33 |

Hard-coded texts moved out of code: the checker's 5 questions and 19 answers (`lib/ledger.ts`), 3 tracker titles, 14 step labels and their buttons (`data/trackers.ts`), "Close" in the dialog and the sheet, the fallback name "Student", the loader name. The script finds no other hard-coded sentence in a used `.tsx` file. Unused shadcn components (carousel, pagination, breadcrumb, sidebar) keep their English screen-reader labels: no page loads them.

Programme, service, contact and sample texts stay in `src/data/`, because they are content with facts and links, not labels.

## Script result

| Check | Result |
|---|---|
| banned claims (`completely free`, `5,000+`, `1,200+`, `2,400+`, `3,000+`, `8,640`, `95% match`, `2 weeks`, `Alex M`, `7,200`) in `src`, `dist`, `index.html` | 0 hits |
| euro and pound amounts and URLs in `src/data` and `src/i18n` | 97 checked, all found in FACTS.md, PLAN.md or MONETIZATION.md |
| dates | 27, read one by one; all in FACTS.md |
| exclamation marks in texts | 0 |
| sample flats, posts, people | every item gets `isExample: true`; flat card, flat page, feed, profile card and match screen show the badge |
| `index.html` title and description | no claim, unchanged |

Not matched on purpose: rents, deposits and budgets in `src/data/sample.ts` (invented, badged) and the filter steps €400, €600, €1000, €1500 on the flats board.

Left out because the sums are only ours: "€78 per month for three flats" and the "€1,350 group budget" example from the public deck.

## Factual lines changed

| Where | Before | Now | Source in FACTS.md |
|---|---|---|---|
| Services, Arrival coaching and consulting hour | €90 per hour consultation | €90 for a 1-hour talk about housing; not known if it can be booked alone | Prices (1), line 29-30 |
| Services, Arrival coaching | bundles €780 to €2,995 | €1,490 to €3,350, the lowest is a reduced price | Prices (1) line 29, (5) line 69 |
| Services, permit help | from €905 | from €900 | Prices (4), line 59 |
| Services, flat search | "two of three sources old" | years named (2026, 2023, 2021), highest price without VAT, first-client rule | Prices (1), lines 29-38 |
| Services, tenant association | €124.37 | plus "at least 2 years", joining fee possible | Prices (4), line 63 |
| Services, items we do not sell | showed "Proposal, owner decides" | no price label, "We do not sell this" | Legal limits, lines 201-214 |
| Services, student union comparison | Russian and Azerbaijani as our extra | removed; the contact card says Russian is offered, Azerbaijani is not listed | Prices (3) and (4), line 46 |
| Services, "What we do not sell" | fines of €16,000 and €3,600 | removed from the page (they concern us, not students) | Legal limits, lines 203, 214 |
| Studienbeihilfe | maximums without a note | "we added up these maximums"; without child and disability additions; age exceptions to 38 | Student money, lines 114-119 |
| ÖH social fund | "€1,400" | "in the guidelines from 2022, which the ÖH still links"; all conditions | lines 142-145 |
| ÖH Uni Wien fund | "check current dates" | "we found no date; rules are for 2026" | lines 146-147 |
| Leistungsstipendium | "figures for Uni Wien" | one university in Vienna, 2025/26; exception for a finished degree; thesis mark; study time | lines 130-131, 168 |
| Wohnbeihilfe | one card for all provinces | three cards: Vienna, Upper Austria, Styria; the others "not checked yet" | lines 148-153, 161 |
| Vienna, five years | "third-country nationals", rule applied loosely | only citizens of countries outside the EU and EEA; EU citizens "Maybe, ask here" | line 148 |
| Upper Austria | no amount, EU citizens like others | at most €300, table €166.50 for one person, minimum income €551.10; EU citizens "Maybe, ask here" | lines 150-151 |
| Styria | "more than five years" | plus: a student permit is not on the list; amount not checked | lines 152-153 |
| Familienbeihilfe | "no application window" | "not checked yet"; €271.30 together; own-claim rule | lines 134-141 |
| Vienna youth pass | €294 or €300 | plus monthly payment €309 or €315 | lines 156-157 |
| Legal help, flat rules | tenant pays "only if the tenant hired the broker" | must have hired the broker first, and the exceptions | lines 38, 221-226 |
| Legal help, permits | "as a rule in person" | in person; €218 state fee, not paid back | lines 61-62 |
| Legal help, contacts | 5 | 8: Vienna Law Clinics, Mieterschutzverband and "a lawyer" added, joining fees shown | lines 53-66, 387 |
| Checklist | bank statements, passport, u:space, employer | only papers FACTS.md supports; "Where to get it" only where an official page exists | lines 114-157 |
| Flat page | no commission line | "Commission: none for you" | line 221 |

## Checker rules that changed with the texts

- Age now has 26 to 32 and 33 or older; years has "I am not there yet" and "5 years or less"; study has "I do not study yet"; place is the province.
- The University of Klagenfurt was removed as an answer: no fund depends on it, and no university may be named otherwise.
- Provincial aid and the Vienna pass appear only for the matching place. Old answers in a browser that no longer fit are asked again.

## Where the deck was not followed

| Text | Why |
|---|---|
| "Say hello" and "we do not share email addresses" | the profile now has an opt-in contact for matches; the text says that |
| "bonus answers stay after Delete account" | the code clears them; the texts say so |
| EEB "write it in the description" | the form has an EEB field now |
| "sign in to contact the realtor" | the button works without an account |
| one realtor price | the three plans of MONETIZATION.md stay; deck wording around them |
| "who sends the bill" table on Home, consent box for a university, copy-address button | not built: `/services` answers the first, no partner exists for the second, plain text for the third |

## Still depends on the owner

| Line | Open point |
|---|---|
| `hello@care4students.at` (footer, contact, legal, every email button) | does the mailbox exist? (`src/config.ts`) |
| Legal page, company details | name, address, register, trade registration |
| Legal page, privacy, terms, withdrawal | texts from a lawyer |
| €0, €60, €149, €390 (coaching) | prices |
| €39, €99, €19 (listings, boost), €6,000 (university) | prices, and a lawyer before charging |
| "we have not decided yet how VAT is shown" | VAT |
| "Proposal" label | the site said "Proposal, owner decides"; now "Proposal" with an explanation on `/services` |
| ÖH Uni Wien fund and the answer "University of Vienna" | your rule says no university name. Kept only because it is that union's own fund. To remove it: delete `oeh-uniwien` in `src/data/bonuses.ts` and the option in `public.ts` |
| "First listing free" | read as: every further active listing costs €39 |
| Unit "kWh per m² and year" for HWB and EEB | usual unit, not in FACTS.md; compare with a real certificate |
| Libi | name of the mascot, used in one greeting on Home |
