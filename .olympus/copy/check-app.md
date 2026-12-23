# Check of the app copy deck

Checked 23 Dec 2026 against `FACTS.md`, `PLAN.md`, the owner's hard limits and, where a line describes behaviour, the store code as it was that day. Numbers after FACTS are lines in that file; numbers after PLAN are sections. Official pages were not opened again.

## Changed lines

| line key | what was wrong | source | new text |
|---|---|---|---|
| services.who.flats | Realtors usually broker flats, they do not own them. "Rents them out" was wrong. | FACTS 213; PLAN 7 | Flats: the realtor publishes them. You write to the realtor directly. |
| services.who.legal | "That is a lawyer" was too absolute (a tenant association can represent members). It also hid that no partner lawyer exists. | FACTS 65, 201-202 | Legal cases: not ours. The students' union (ÖH) advises for free. If someone must act for you, you may need a lawyer, who bills you directly. We have no partner lawyer yet. |
| bonuses.studienbeihilfe.amount | Maximums were given without saying that additions for children or a disability come on top. | FACTS 114-115 | €451 per month is the basic rate. Up to €787 if you are under 24 and live away from your parents, €1,111 from 24, €1,151 from 27. We calculated these maximums, without the additions for children or a disability. Your sum depends on income. |
| bonuses.studienbeihilfe.who | Age, need and study progress were missing. | FACTS 100, 116-119 | Austrian citizens and people with equal status, for example with the title Daueraufenthalt-EU or as a recognised refugee. A student permit alone is not enough. Income, study progress and age also count: you must normally start a bachelor's degree before you are 33. |
| bonuses.studienbeihilfe.window | The closing date had no year. | FACTS 118-119 | The next window is 20 February to 15 May 2027. The winter window closed on 15 December 2026. |
| bonuses.oeh-sozialfonds.amount | The age of the figure was missing. It comes from guidelines of 2022. | FACTS 144-145, 170 | Up to €1,400 per academic year (guidelines from December 2022, still linked by the ÖH). |
| bonuses.oeh-sozialfonds.who | Main conditions were missing: costs above income, study progress, cooperating university. | FACTS 142-143 | ÖH members in financial need who did not cause it themselves and whose costs are higher than their income. After your first semester you also need study progress. Your university must work with the fund. The fund's page names no nationality condition. There is no right to the money. |
| bonuses.oeh-uniwien.amount | The year of the guidelines was missing. | FACTS 146 | Up to €750 per academic year (2026 guidelines). |
| bonuses.oeh-uniwien.who | The need condition was missing. | FACTS 147 | Only for students of the university in the name of the fund, in a difficult situation as the guidelines define it. The guidelines name no nationality condition. There is no right to the money. |
| bonuses.leistungsstipendium.amount | The study year of the figure was missing. | FACTS 130 | €750 to €1,500 at the one university we checked, in Vienna (call for 2025/26). Yours may differ. |
| bonuses.leistungsstipendium.window | The only window we checked is closed; the card did not say so. | FACTS 105, 130 | Each university sets its own dates. At the university we checked, the last window closed on 3 November 2026. |
| bonuses.wohnbeihilfe.who | Left out that a student permit is not on Styria's list, and that Upper Austria also asks for proof of German. | FACTS 148-153 | Vienna asks citizens of non-EU countries for long-term status and 5 years of residence. Styria asks everyone for more than 5 years of unbroken main residence in Austria, and a student permit is not on its list. Upper Austria asks citizens of countries outside the EEA for more than 5 years of unbroken main residence, years of taxed income and proof of German. There are more conditions. We have not checked the other provinces. |
| bonuses.familienbeihilfe.window | "We found no window" is not in FACTS.md. Nobody checked this point. | No line; FACTS 134-141 are silent | Application dates: not checked yet. Ask the tax office (Finanzamt). |
| checklist.leistungsstipendium.grades.need | Read as a rule for every university. | FACTS 131, 168 | Grade record. At the university we checked: average of 1.70 or better and at least 40 ECTS. |
| checklist.wohnbeihilfe.upperAustria.where | Address was shorter than the checked one. | FACTS 150 | www.land-oberoesterreich.gv.at/wohnbeihilfe.htm |
| checklist.klimaticket-jugend.price.need | Date had no year. | FACTS 157 | The price for 2027. It changes on 1 January 2027. |
| checklist.vienna-youth-pass.price.need | Date had no year. | FACTS 157 | The price for 2027. It changes on 1 January 2027. |
| help.legal.title | "A contract" could mean a job contract. The ÖH source covers leases, permits and grants. | FACTS 45 | A question about a lease, a permit or a grant |
| myFlats.saved.gone | States a cause we do not know (a deleted account also removes flats). | Code: localStore.ts deleteAccount | This flat is no longer here. |
| settings.name.help | Saving this name also changes the name on the roommate profile. | Code: account.save in both stores | We use it to greet you. If you have a roommate profile, its name changes too. |
| settings.deleteProfile.text | Said the group membership is deleted. The store does not do that. | Code: profiles.remove in both stores | Your photo, texts, likes and matches are deleted. You cannot undo this. Your account stays. Your group also stays: leave it on the group page. |
| settings.deleteAccount.intro | "Everything" is wrong: bonus check answers stay in the browser. | Code: deleteAccount; ledger.ts | This deletes your account and what you saved in it. |
| settings.deleteAccount.text.demo | Did not name flats and posts (deleted), nor bonus answers and reports (they stay). | Code: localStore.ts deleteAccount; ledger.ts | Your account, roommate profile, saved flats, ticked steps, and your own flats and posts are deleted from this device. Your bonus check answers and reports stay in this browser. You cannot undo this. |
| settings.deleteAccount.text.remote | Same gap. Here reports are deleted too. | Code: schema.sql (on delete cascade); ledger.ts | Your account, roommate profile, saved flats, ticked steps, reports, and your own flats and posts are deleted. Your bonus check answers stay in this browser. You cannot undo this. |
| profile.city.help | Promised an order (same city first). The deck has only a city filter. | Code: shared.ts filterDeck | Students can filter profiles by city. |
| matches.sub | Unclear English. | Clear English rule | You like their profile, and they like yours. |
| block.text | Said the match is removed and the person leaves the group. The store only hides them from you. | Code: blockedIds in both stores | You will not see {name} in the deck, your matches or your group any more. We do not tell {name}. |
| group.leave.text | Did not say that the group is deleted for everyone if its owner leaves. | Code: supabaseStore.ts groups.leave | You lose the shared flat list and the shared budget. If you made this group, it is deleted for everyone. Your matches stay. |
| flats.exampleNotice | Said that all flats are examples. Realtors' own flats appear on the same board. | PLAN 7, 8 | Flats marked "Example" are made up. They are not for rent. |
| flats.search.placeholder | "Street area" is unclear. | Clear English rule | District, city or word |
| flats.empty.group | "Costs less per person" is a price claim without a source. | No line in FACTS | If you share a bigger flat, you split the cost. Do you know someone to share with? |
| flat.energy.class.help | The scale (A++ to G) is not in FACTS.md, and a search result suggests the classes were changed recently. | No line; FACTS 241 names only the class | The class is printed on the energy certificate. |
| form.energy.why | Left out that some buildings are exempt. | FACTS 241-242 | Rental ads in Austria must show these values, with only a few exceptions. You find them in the energy certificate (Energieausweis). |
| wording.notPublished | False when a published flat is edited, or when the text is a post. | PLAN 7; code: assertPost | Your changes are not saved yet. Your text is still in the form. |
| wording.children.why | Imprecise: the source says that gender in this law also covers children and family status. | FACTS 238 | "No children" shuts families out. In this law, protection by gender also covers having children and family status. |
| wording.finderFee.instead | Assumed that every realtor's client is the landlord. | FACTS 221 | Delete the fee. If the landlord hired you, only the landlord may pay you. |

## Unverifiable

| line key | why | what I did |
|---|---|---|
| bonuses.familienbeihilfe.window | FACTS.md says nothing about application dates | now says "not checked yet" |
| flat.energy.class.help | the class scale is not in FACTS.md | claim removed, key kept |
| flat.energy.hwb.value, form.energy.hwb.label, form.energy.eeb.label | the unit is not in FACTS.md; one web search result (a commercial guide) uses the same unit | kept, because a number without a unit is useless; marked "not checked yet" in section 22, note 8 |

The mailbox behind `{contactEmail}` is also not proven to exist (section 22, note 7).

## Checked and clean

- Own prices €0, €39, €60, €149 and €390 match PLAN 3 and are marked as proposals. The deck names no market price.
- Fines €360, €1,450, €3,600 and €15,000 match FACTS 224, 237 and 241.
- No promise of a grant, flat or match; no "completely free"; no testimonial or user number; no university name in the texts (one appears in the source column and in a key, which visitors do not see).
- No offer of legal advice, representation, paid flat search, a contact fee or student commission. Where these words appear, the text says that we do not do it or that it is forbidden.
- No text says that something was sent.

## For the builder

- `src/data/bonuses.ts` fills `{programmeName}` with a name that contains a university. That name will be visible. The owner decides (section 22, note 4).
- `src/data/bonuses.ts` says Familienbeihilfe has "no application window". FACTS.md does not support this.
- The form has no EEB field, although FACTS 241 names EEB as required. The code also asks for HWB when only fGEE is entered, while `form.energy.fgee.help` says that fGEE is enough for older certificates.
- Delete profile does not remove the student from the group. Block only hides the person. The texts now say this; if the code changes, change the texts.
- New notes 10 to 13 in section 22 name texts to show only if the function exists.
- Pages were still being built, so I did not click anything.

## Count

- Lines checked: 877
- Lines changed: 36
- Left unverifiable: 4 (1 says "not checked yet" in the text, 3 are marked in the notes). 1 more unverifiable claim was removed.
