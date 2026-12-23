# Check of the public copy deck

Checked 23 Dec 2026 against `FACTS.md`, `PLAN.md` and the owner's hard limits. Line numbers are lines in `FACTS.md`. Links were not opened again. Where FACTS.md has nothing to say about the site itself, the plan or the code is named.

## Changed lines

| line key | what was wrong | source | new text |
|---|---|---|---|
| home.honest.do.5 | "Plan paid coaching" listed under "We do" read as if it were already on sale. | PLAN.md section 3 (nothing can be bought yet) | Prepare paid coaching about study and settling in. You cannot buy it yet. |
| home.who.legal.who | Promised a partner lawyer "later". None is agreed. | FACTS line 186-187 (partner lawyer only a recommendation); PLAN.md section 3 | The student union (ÖH) today. If someone must act for you, a lawyer. We have no partner lawyer yet. |
| home.realtors.text | "Reach students directly" sounded like a promised audience. The site has no users yet. | PLAN.md section 8 (no unproven claims) | Publish them here first. Students can email you directly. |
| how.bonuses.note | "The office that pays the money" has no source. | FACTS line 176 (only: no grant is guaranteed) | No grant is guaranteed. The responsible office decides, not we. |
| how.legal.text | The student union was not named, so a newcomer could not find it. | FACTS line 45 | We explain general rules. For your own case, we show you who can help. The student union (ÖH) gives free advice on grants, leases and residence permits. |
| faq.commission.a | "Do not pay" told the reader what to do in an own case, which is close to legal advice. | FACTS lines 205-207, 221-224, 45 | Not for flats on this platform. You also pay nothing to see a realtor's contact details. If someone asks you for a finder fee or a reservation fee for a flat here, use "Report" on the flat. Ask the student union (ÖH) for free advice before you pay anything. |
| faq.nonEu.a1 | "Fewer than many websites say" is a comparison nobody checked. | FACTS line 97 (no comparison with other websites) | Only a few. With only a student permit, most Austrian student grants are usually not open to you. This includes Studienbeihilfe, the main study grant. |
| faq.nonEu.a2 | "Most realistic" is stronger than the source. Missing: age of the amount, once in 12 months, costs above income, first-semester exception, no legal claim. | FACTS lines 142-144 | A realistic option is the social fund of the national student union (ÖH): up to €1,400 per academic year (guidelines from December 2022). You can get it once every 12 months. It is for students in need whose costs are higher than their income. After your first semester you also need enough study progress. Your university must work with the fund. There are more conditions, and nobody has a legal right to this money. |
| faq.family.q | German word without an explanation. | Clear English rule | Can I get Familienbeihilfe (family allowance) with a student permit? |
| faq.family.a | The main condition was missing: parents normally claim it. | FACTS lines 136, 140-141, 163 | Maybe, but do not plan with it. Normally the parents claim it, not the student. The rules are not clear for students with only a student permit, so it is decided case by case. Ask the tax office (Finanzamt) or the student union (ÖH) before you count on it. |
| faq.legalAdvice.a | "You need a lawyer" is too absolute: a tenant association can also represent its members. | FACTS lines 65, 201-202 | No. We explain general rules in simple words. We do not check your own case, write letters for you or speak for you. In Austria, this work is largely reserved for lawyers. The student union (ÖH) gives free advice. If someone must act for you, you may need a lawyer. The lawyer sends you the bill, not us. |
| faq.permit.a | Fee had no date, and the refund sentence was narrower than the source (non-refundable in general). | FACTS lines 61-62, 45 | No. You must apply in person yourself. The state fee for a student permit is €218 (checked in December 2026). It is not paid back, even if the answer is no. The student union (ÖH) gives free advice on permits. |
| faq.dataSafe.a.online | Checker answers are not saved in the database. | Code: src/lib/ledger.ts line 1 | This is a test version. What you enter is saved in our test database. Only your bonus checker answers stay in this browser. Please use only test data, not your real private information. We will publish a full privacy notice before the platform opens. |
| faq.dataShared.a.demo | "Only you" contradicted faq.dataSafe.a.demo: anyone using the browser can see it. | PLAN.md section 7 (on-device mode) | In this demo, your profile stays on this device. Only people who use this browser can see it. |
| faq.upload.a | Not true for realtors, who add flat photos. | PLAN.md sections 6 and 7 | No. There is no document upload. The checklist tells you what you need and where to get it. As a student, the only file you can add is a photo for your roommate profile, and it is optional. |
| legal.general.checked | "Last checked" did not say what was checked. The university notes were read only once. | FACTS lines 3, 383 | We last checked our facts about prices, grants and law on 23 December 2026. |
| legal.privacy.now.demo | The list left out checker answers (citizenship or permit), flats, posts and reports, which are also stored. | PLAN.md sections 4 and 7; code: src/lib/ledger.ts, src/data/store/localStore.ts | In this demo, what you enter is stored in this browser on this device. This includes your name, email address, bonus checker answers, saved flats, roommate profile, steps, and any flats, posts or reports you write. It is not sent to us. |
| legal.privacy.now.online | Checker answers are not saved in the database. | Code: src/lib/ledger.ts line 1 | In this test version, what you enter is saved in our test database. Your bonus checker answers are different: they stay in this browser. Please use only test data, not real private information. |
| legal.privacy.delete | Deleting the account does not remove the checker answers. | Code: src/data/store/localStore.ts deleteAccount, src/lib/ledger.ts | You can hide or delete your roommate profile, or delete your account, in Settings. Your bonus checker answers stay in this browser until you change them or clear your browser data. |
| legal.flats.text | "Are responsible for them" read as if the platform had no liability. That question is open. | FACTS lines 198, 254 | Realtors write their own listings and must make sure that they are correct. We are not part of your lease. You pay no commission for flats on this platform. |
| realtors.lead | "Get emails" promised requests. | PLAN.md section 8 (no unproven claims) | Publish flats and write posts. Students who look for a home in Austria can email you directly. |
| realtors.get.3.text | "Students write to you" promised requests. | PLAN.md section 8 (no unproven claims) | Students can write to you by email. We do not stand between you. |
| realtors.how.2 | EEB (final energy demand) was missing. The law asks for HWB, EEB and class; fGEE is enough only for older valid certificates. | FACTS line 241 | Add the energy details: HWB, plus fGEE or energy class. If your energy certificate shows an EEB value, write it in the description too, because the ad must show it. If the flat is exempt, choose the reason from the list. |
| realtors.price.market | Date of our check was missing. | FACTS lines 71-72, 79 | For comparison: WG-Gesucht Pro starts at €49.90 per month plus VAT for one listing. This is the price on its German site. The page has no date. We checked it in December 2026. |
| realtors.rules.2.text | "Not allowed for whole flats" suggested that "no foreigners" is fine for a room. No source allows that. Family status and children were missing. | FACTS lines 237-240 | Do not exclude people because of their origin, gender, family status or children. Do not write "no foreigners", "women only" or "no children". |
| realtors.rules.3.text | Did not say which values. | FACTS lines 241-242 | Rental ads in Austria must show the energy values: HWB, EEB and energy class. For older valid certificates, HWB and fGEE are enough. There are only a few exceptions. |
| realtors.partners.cap | Missing conditions: the student must be the first client, and the cap is lower for a realtor who is also the manager. The VAT seemed to apply to only one of the two caps. | FACTS lines 37-38, 221, 225-226 | The law limits the commission, even if the student hired the realtor first: at most two gross monthly rents, or one for leases of up to three years, plus 20% VAT. The limit is lower if the realtor also manages the building. If you advertise a flat with the landlord's consent, the student pays no commission for it. |
| realtors.close.text.demo | "Students do not see it yet" was wrong: you see it when you switch to "View as: Student". | PLAN.md section 7 (role switch) | In test mode, your flat is saved only on this device (demo). People on other devices cannot see it. |
| signup.price | "Free for students" could be read as "everything is free". Coaching will cost money. | PLAN.md page one ("completely free") and section 3 | An account is free for students (proposal) |

## Unverifiable, kept and marked

The mailbox behind `{contactEmail}` is not proven to exist (`src/config.ts` calls it a proposal). These lines now say "Mailbox not checked yet" in the source column. The visible text is unchanged: `contact.address.value`, `legal.company.contact`, `legal.report.now.demo`, `legal.report.now.online`, `realtors.partners.contact`. Every "email us" button depends on the same mailbox. No line was removed.

## Checked and clean

- Own prices €0, €39, €60, €149 and €390 match PLAN.md section 3 and are marked as proposals. Sums are right: 2 x €39 = €78; €400 + €450 + €500 = €1,350.
- No university name as a partner, no testimonial, no user number, no "completely free", no fee to see a contact, no paid flat search by us, no commission from students.
- Email buttons say that nothing is sent until the visitor presses send. On-device texts do not claim that we receive anything.
- The deck contains no web address, so there was no URL to check.

## For the builder

- The flat form and `supabase/schema.sql` have no EEB field, but FACTS.md line 241 names EEB as required. The deck asks realtors to write it in the description. A real field is better.
- `legal.privacy.delete` describes the code as read today: the bonus checker answers stay after "Delete account". If the code starts to clear them, remove the second sentence.
- Several rows describe pages that were still being built (block, report, undo, "First here" filter, photos). They match PLAN.md; I did not click them.
- `footer.line`, `footer.faq`, `notice.price` and `notice.test` differ from `src/i18n/en/common.ts`. Use one wording.

## Count

- Lines checked: 433
- Lines changed (text): 29
- Left unverifiable, marked "not checked yet": 5
- Removed: 0
