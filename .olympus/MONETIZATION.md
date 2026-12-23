# Care4Students: who pays (model v2, 23 Dec 2026)

Every price here is a **proposal, owner decides**. Sources and checks: `.olympus/research/monetization-platforms.md`, `monetization-university.md`, `monetization-partners.md`. General information, not legal advice.

## The model in one picture

```
                 students: FREE (flats, roommates, bonus checker, checklists)
                                   │  optional: coaching
        ┌──────────────────────────┼───────────────────────────┐
   UNIVERSITY                 REALTORS, RESIDENCES          PARTNERS, EMPLOYERS
   yearly licence             listings, boosts,             labelled offers,
   for an arrival and         referral fee for a            job ads (phase 2)
   housing service            personal search
```

Analogy: a campus notice board. Students read it for free. The people who pin things on it, and the campus that wants it to exist, pay for it.

## Revenue lines, best first

| # | Line | Who pays | Proposal | Reference found (place, age) | Why this rank | Open check |
|---|---|---|---|---|---|---|
| 1 | **University licence: arrival and housing service** | university | free pilot for one semester, then **€6,000 per year** | Studapart school subscription about €3,000 to €4,500 (France, 2015, period not stated); HousingAnywhere €2,000 to €5,000 per year (2015); a recruitment tool cost one UK university £41,441 for 10 months (2024). **No current price for a housing licence was found** | one contract carries the base cost; brings trust and access to every new student | procurement and data roles: ask the university; lawyer for the contract |
| 2 | **Realtor and residence listings** | realtor, dorm operator | Free: 1 active listing. Pro: **€39 per month** per further active listing. Agency: **€99 per month** for up to 10 | WG-Gesucht Pro from €49.90 + VAT per month for 1 listing (Germany) | recurring, starts small, no licence needed for advertising as far as checked | lawyer: do paid listings count as brokerage or address bureau |
| 3 | **Boost** ("top of the list for 7 days") | realtor | **€19** per boost, shown as "Sponsored" | WG-Gesucht boost from €35.58 (Germany) | cheap to build, pure margin | paid ranking must be labelled and the sorting explained (UWG annex Z 11a) |
| 4 | **Coaching** (Arrival €149, Study start €390, hour €60) | student, optional | as in the plan | see plan section 3 | the only student-paid line; free alternatives cap it | lawyer: scope of "advice on study places" |
| 5 | **Referral fee for a personal flat search** | licensed partner realtor, never the student | agreed in writing per realtor, no figure in the model | none found for student rentals | high per case, but needs partners first | lawyer: contract; more than one realtor client |
| 6 | **Job ads for student jobs** (phase 2, not built now) | employer | **€99 + VAT** for 30 days | €180 + VAT (Uni Innsbruck), €199 + VAT (unijobs.at), €399 (Uni Wien Basic) | the only partner line with solid public prices | whether matching candidates becomes job placement |
| 7 | **Partner offers** (moving, energy, bank) | partner, per lead | **€0 in the base case** until a written offer exists | Sirelo: 50% of lead revenue; durchblicker and N26: fee per deal, amount unpublished | free for students, but no published euro figure | trade authority: free trade for naming customers; label as advertising; never compare or rank bank or insurance products |

**Not doing**

| Idea | Why not |
|---|---|
| Booking fee from students (Studapart €179 to €500, HousingAnywhere 25 to 40%) | paid flat finding is a licensed trade in Austria; students pay nothing for flats on the platform |
| Commission from landlords per signed lease (HousingAnywhere 8%) | looks like brokerage; kept out until a lawyer clears it |
| Bank and mobile referral bonuses | those found pay private customers, not a company |
| Selling student data | never; nothing goes to a partner or university without the student's own separate consent |

## The university side

What the research says about Klagenfurt (see the research file for sources and what was not opened):

- The student union reports up to **250 missing dorm places** per semester.
- The university's own plan calls housing a key attractiveness factor, but says it is not directly responsible for it.
- About 13,300 students, about 22% international by headcount.
- The university warns of cuts from 2028: expect a careful buyer.
- **ÖH Klagenfurt already offers free flatmate matching, listing mails and guides.** It is a partner to win, not a rival to beat.

| The university wants | What the licence gives it |
|---|---|
| International students who arrive and stay | one link to send before arrival: flats, roommates, checklists, in the student's language |
| Fewer repeated questions at the international office | the checklist and "Get legal help" pages answer them, with the university's own services shown first |
| To know what new students struggle with | an anonymous yearly report (only groups large enough to stay anonymous) |
| No responsibility for housing itself | we run the board; the university only points to it |
| Its student union and career centre respected | ÖH contacts listed first for individual cases; job ads passed on to the career centre, not competed with |

Offer shape: a free pilot for one semester with two or three agreed measures (students reached, flats listed, questions saved), then a yearly licence. Keep the yearly value far below €50,000 excl. VAT so the duty to collect three offers does not apply.

**Start-up money, not revenue:** vor.GRÜNDEN (a university programme in Klagenfurt: a 9-month university job plus a grant; the 2026 call is closed), build! (about €10,000 to €12,000 of external services), aws Preseed (up to €89,000, about 10% succeed). Applying through the university's own founder programme is also the strongest way into the university.

## What it could add up to (arithmetic on the proposals, not a forecast)

| Line | Assumption | Per year |
|---|---|---|
| University licence | 1 university after the pilot | €6,000 |
| Listings | 15 paid listings × €39 × 12 | €7,020 |
| Boosts | 10 per month × €19 × 12 | €2,280 |
| Coaching | 30 × €149 | €4,470 |
| **Total** | | **€19,770** |

Every assumption in that table is mine. No demand figure was found.

## What changes on the site

| Where | Change |
|---|---|
| `/services` | a strip "Who pays for Care4Students": students free; universities, realtors and partners pay; coaching optional |
| `/for-realtors` | three tiers (Free, Pro, Agency), the boost, the referral note, "paid listings start after a lawyer's confirmation" |
| `/for-universities` (new, footer link, no university named) | what a university gets, the pilot, the measures, the data rule, the price proposal, "Talk to us" (email app) |
| Flats board | boosted flats carry "Sponsored"; a line "How we sort" explains the order |
| Dashboard | a "Settling-in offers" slot, labelled as advertising, hidden while no partner exists |
| `/legal-help` | the student union first |
| Data | `src/data/plans.ts` holds every tier and price in one place |

New rows for the button map: footer "For universities" → `/for-universities`; "Talk to us" → email app; "Start free" / "Ask about Pro" / "Ask about Agency" on `/for-realtors` → realtor area / email app; "How we sort" → opens the explanation on the page.

## Needs a lawyer or the trade authority before any of it is charged

1. Paid listings, "first here" and boosts: advertising, brokerage or address bureau?
2. The realtor referral contract, and that no part of a fee reaches the student.
3. The university contract: procurement, data roles, where help inside a licence becomes reserved legal advice.
4. Partner links: which free trade to register; wording of ad labels.
5. Job ads: where an advertising service becomes job placement.
