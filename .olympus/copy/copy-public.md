# Copy deck: public pages (English)

Written 23 Dec 2026. Checked against `.olympus/FACTS.md` (corrections beat summaries) and `.olympus/PLAN.md`.

How to use this file:

- One section per page. Each row is `key | text | source`. The source column names the FACTS.md section. It is empty where no number, date, amount or legal statement is used. "Product rule" means the PLAN.md decision, not an outside fact.
- `{braces}` are placeholders filled by code. `{contactEmail}` is `CONTACT_EMAIL` in `src/config.ts`. The owner still has to confirm that this mailbox exists.
- Keys ending in `.demo` are shown in on-device mode (no database keys). Keys ending in `.online` are shown when the test database is connected. Never show both.
- Libi lines (`libi.*`) sit next to the mascot. They are helper lines, never the only place where important information stands.
- Most labels match `src/i18n/en/common.ts`. Known differences at the time of the check: `footer.line`, `footer.faq` ("FAQ" there), `notice.price` ("Proposal, owner decides" there) and `notice.test`. Use one wording in both places.
- Checked line by line on 23 Dec 2026. Changes are listed in `check-public.md`.

## 1. Menu, footer, loader, shared notices

| key | text | source |
|---|---|---|
| loader.name | Care4Students | |
| loader.aria | Loading Care4Students | |
| nav.home | Care4Students home | |
| nav.flats | Flats | |
| nav.roommates | Roommates | |
| nav.bonuses | Bonuses | |
| nav.services | Services | |
| nav.legalHelp | Legal help | |
| nav.login | Log in | |
| nav.signup | Sign up | |
| nav.dashboard | Dashboard | |
| nav.logout | Log out | |
| nav.openMenu | Open menu | |
| nav.closeMenu | Close menu | |
| nav.skip | Skip to content | |
| nav.viewAs.label | View as | |
| nav.viewAs.student | Student | |
| nav.viewAs.realtor | Realtor | |
| nav.viewAs.hint | Test mode only. Switch to see the other side. | |
| tabs.home | Home | |
| tabs.flats | Flats | |
| tabs.roommates | Roommates | |
| tabs.bonuses | Bonuses | |
| tabs.signup | Sign up | |
| tabs.dashboard | Dashboard | |
| footer.line | Free to start. Coaching is paid. You pay no commission for flats on this platform. | Legal limits in Austria (commission, product rules) |
| footer.preparation | Care4Students is in preparation. Nothing can be bought yet. | |
| footer.linksTitle | More pages | |
| footer.howItWorks | How it works | |
| footer.faq | Questions and answers | |
| footer.contact | Contact | |
| footer.forRealtors | For realtors | |
| footer.feed | Realtor posts | |
| footer.legal | Legal | |
| footer.email | Email us | |
| footer.info | General information, not legal advice. | Legal limits in Austria (legal work) |
| notice.test | Test mode. Flats and people marked "Example" are not real. | |
| notice.saved.demo | Saved on this device (demo) | |
| notice.saved.online | Saved | |
| notice.stays.demo | What you enter stays on this device (demo). | |
| notice.mail | Opens your email app. Nothing is sent until you press send there. | |
| notice.price | Proposal | |
| notice.noGuarantee | No grant is guaranteed. | Student money 2026/27 (open points) |
| badge.example | Example | |
| badge.firstHere | First here | |

## 2. Home (`/`)

| key | text | source |
|---|---|---|
| home.meta.title | Care4Students: flats, roommates and bonuses in Austria | |
| home.meta.description | One place for international students in Austria. Look at flats, find roommates, check bonuses and see your next step. | |
| home.hero.title | Start your student life in Austria | |
| home.hero.lead | Flats, roommates, bonuses and a clear next step, all in one place. Free to start. | |
| home.hero.primary | Find a flat | |
| home.hero.secondary | See services | |
| home.hero.status | Care4Students is in preparation. You can try everything with example data. Nothing can be bought yet. | |
| home.libi.hero | Hi, I am Libi. I know the forms, so you do not have to love them. | |
| home.entry.flats.title | Flats | |
| home.entry.flats.text | See flats from realtors. Save the ones you like and contact the realtor directly. | |
| home.entry.flats.button | Find a flat | |
| home.entry.roommates.title | Roommates | |
| home.entry.roommates.text | Make a profile, swipe, and look for a bigger flat together. | |
| home.entry.roommates.button | Find roommates | |
| home.entry.bonuses.title | Bonuses | |
| home.entry.bonuses.text | Answer a few questions. See what may be open to you, and what usually is not. | |
| home.entry.bonuses.button | Check bonuses | |
| home.next.title | You always see your next step | |
| home.next.text | Your dashboard shows three things for each task. You tick the steps yourself, because only you know what you have done. | |
| home.next.now.title | Now | |
| home.next.now.text | Where you are today. | |
| home.next.done.title | Done so far | |
| home.next.done.text | The steps you ticked, with dates. | |
| home.next.next.title | Next step | |
| home.next.next.text | One thing to do, with a button that takes you there. | |
| home.next.noUpload | You never upload documents here. We tell you what you need and where to get it. | |
| home.honest.title | What we do, and what we do not do | |
| home.honest.lead | It is better to know this before you start. | |
| home.honest.do.title | We do | |
| home.honest.do.1 | Show flats that realtors publish | |
| home.honest.do.2 | Help students find each other as roommates | |
| home.honest.do.3 | Show which bonuses may be open to you, with official links | |
| home.honest.do.4 | Explain general rules in simple words | |
| home.honest.do.5 | Prepare paid coaching about study and settling in. You cannot buy it yet. | |
| home.honest.dont.title | We do not | |
| home.honest.dont.1 | Promise you a flat, a roommate or a grant | |
| home.honest.dont.2 | Give legal advice or act for you | Legal limits in Austria (legal work) |
| home.honest.dont.3 | Search for a flat for you for money | Legal limits in Austria (flat finding) |
| home.honest.dont.4 | File applications for you | |
| home.honest.dont.5 | Ask you to pay to see a realtor's contact details | Legal limits in Austria (flat finding, commission) |
| home.who.title | Who does what, and who sends the bill | |
| home.who.col.task | You need | |
| home.who.col.who | Who does it | |
| home.who.col.bill | Who sends the bill | |
| home.who.flats.task | To look at flats | |
| home.who.flats.who | Realtors publish, you contact them | |
| home.who.flats.bill | Nobody. You pay no commission for flats here. | Legal limits in Austria (commission, product rules) |
| home.who.roommates.task | To find roommates | |
| home.who.roommates.who | The platform and you | |
| home.who.roommates.bill | Nobody. It is free (proposal). | |
| home.who.bonuses.task | To check bonuses | |
| home.who.bonuses.who | The platform shows them, you apply | |
| home.who.bonuses.bill | Nobody. It is free (proposal). | |
| home.who.coaching.task | Personal coaching | |
| home.who.coaching.who | Care4Students | |
| home.who.coaching.bill | Care4Students, once we open. Prices are proposals. | |
| home.who.search.task | Someone to search for a flat for you | |
| home.who.search.who | A licensed partner realtor. We have no partner yet. | Legal limits in Austria (flat finding) |
| home.who.search.bill | The realtor, not us | |
| home.who.legal.task | Help with your own legal case | |
| home.who.legal.who | The student union (ÖH) today. If someone must act for you, a lawyer. We have no partner lawyer yet. | Prices (3 and 4, student union); Legal limits in Austria (legal work) |
| home.who.legal.bill | The student union is free. A lawyer bills you directly. | Prices (3 and 4, student union) |
| home.who.button | Get legal help | |
| home.services.title | Need a person, not a page? | |
| home.services.text | We plan paid coaching for your first weeks and for study choice. All prices are proposals, and we show what others charge. | |
| home.services.button | See services | |
| home.realtors.title | Do you rent out flats? | |
| home.realtors.text | Publish them here first. Students can email you directly. | |
| home.realtors.button | See how it works for realtors | |
| home.close.title | Start with one small step | |
| home.close.text | You can look at flats and check bonuses without an account. | |
| home.close.primary | Check bonuses | |
| home.close.secondary | Create account | |
| home.libi.close | One step today is enough. I will still be here tomorrow. | |

## 3. How it works (`/how-it-works`)

| key | text | source |
|---|---|---|
| how.meta.title | How Care4Students works | |
| how.title | How it works | |
| how.lead | You decide, you apply, you sign. We show the way and keep the list. | |
| how.libi.top | Four steps. I counted twice. | |
| how.step1.title | Look around | |
| how.step1.text | Look at flats, check bonuses and read the rules. You do not need an account for this. | |
| how.step1.button | Check bonuses | |
| how.step2.title | Create your account | |
| how.step2.text | You need an account to save flats, contact realtors, find roommates and keep your steps. | |
| how.step2.button | Create account | |
| how.step3.title | Follow your next step | |
| how.step3.text | Add a bonus, a flat search or a roommate search to your dashboard. Each one shows what is done and what comes next. You tick each step when it is done. | |
| how.step3.button | Open my dashboard | |
| how.step4.title | Do it at the right place | |
| how.step4.text | Our buttons take you to the official page, the realtor or the right contact. You send applications yourself. | |
| how.step4.button | Find a flat | |
| how.flats.title | How flats work | |
| how.flats.text | Realtors publish flats. You read the costs and energy details, save a flat, or email the realtor. You sign any lease with the landlord, not with us. | |
| how.flats.fee | You pay no commission for flats on this platform. | Legal limits in Austria (commission, product rules) |
| how.flats.button | Find a flat | |
| how.roommates.title | How roommates work | |
| how.roommates.text | Make a profile and swipe. If two people like each other, it is a match. Then you can form a group and look at flats for your shared budget. | |
| how.roommates.button | Find roommates | |
| how.bonuses.title | How bonuses work | |
| how.bonuses.text | We first ask about your citizenship or permit, because many programmes depend on it. Then each programme says "Open to you", "Maybe, ask here" or "Usually not open to you". | Student money 2026/27 |
| how.bonuses.note | No grant is guaranteed. The responsible office decides, not we. | Student money 2026/27 |
| how.bonuses.button | Check bonuses | |
| how.legal.title | How legal questions work | |
| how.legal.text | We explain general rules. For your own case, we show you who can help. The student union (ÖH) gives free advice on grants, leases and residence permits. | Prices (3 and 4, student union) |
| how.legal.button | Get legal help | |
| how.coaching.title | How coaching will work | |
| how.coaching.text | Coaching is personal time with us. We explain and plan with you. You file everything yourself. It cannot be bought yet, and all prices are proposals. | |
| how.coaching.button | See services | |
| how.noUpload.title | No uploads | |
| how.noUpload.text | We do not ask for your documents. The checklist tells you what you need and where to get it. | |

## 4. Questions and answers (`/faq`)

| key | text | source |
|---|---|---|
| faq.meta.title | Questions and answers | |
| faq.title | Questions and answers | |
| faq.lead | Short, honest answers. If the answer is no, we say no. | |
| faq.libi.top | Ask me anything. Except why flats are never as big as in the photos. | |
| faq.group.basics | The basics | |
| faq.group.flats | Flats and realtors | |
| faq.group.roommates | Roommates | |
| faq.group.bonuses | Bonuses | |
| faq.group.legal | Legal questions and permits | |
| faq.group.data | Your data | |
| faq.isItFree.q | Is it free? | |
| faq.isItFree.a | You can start for free. The flats board, roommate matching, bonus checker and checklists cost students €0 (proposal). Personal coaching will cost money. Nothing can be bought yet, and all prices are proposals. | PLAN.md section 3 (our own prices) |
| faq.isItOpen.q | Can I use Care4Students now? | |
| faq.isItOpen.a | You can try it. The platform is in test mode. Flats and people marked "Example" are not real, so please do not plan your move around them. | |
| faq.coachingPrice.q | What will coaching cost? | |
| faq.coachingPrice.a | Our proposals are: €60 (proposal) for one consulting hour, €149 (proposal) for Arrival coaching and €390 (proposal) for Study start. The services page shows what is included and what others charge. | PLAN.md section 3 (our own prices); market comparison: Prices |
| faq.findFlat.q | Do you find me a flat? | |
| faq.findFlat.a | No. We show flats that realtors publish, and you contact the realtor yourself. We do not search for you and we cannot promise a flat. In Austria, finding a flat for someone for money needs a broker licence. A licensed partner realtor may offer this later. That realtor would sign the contract with you and send you the bill. We have no partner yet. | Legal limits in Austria (flat finding) |
| faq.commission.q | Do I pay commission for a flat? | |
| faq.commission.a | Not for flats on this platform. You also pay nothing to see a realtor's contact details. If someone asks you for a finder fee or a reservation fee for a flat here, use "Report" on the flat. Ask the student union (ÖH) for free advice before you pay anything. | Legal limits in Austria (commission, product rules) |
| faq.realtors.q | Who are the realtors? | |
| faq.realtors.a | Realtors are the people or companies who publish flats here. Each flat shows the name and contact details the realtor gave. We do not check licences yet. In test mode, realtors on example flats are not real. | |
| faq.firstHere.q | What does "First here" mean? | |
| faq.firstHere.a | The realtor says this flat was published here before any other site. It is the realtor's own statement. We do not check it. It does not mean that the flat is better, cheaper or kept for you. | |
| faq.matching.q | How does roommate matching work? | |
| faq.matching.a | You make a short profile. Your photo and personal details are optional. Then you see other profiles and choose "Like" or "Pass". If you both like each other, it is a match. You can then write by email or form a group. We do not calculate a match score, and we cannot promise a match. | |
| faq.adult.q | Do I have to be 18? | |
| faq.adult.a | For roommate matching, yes. This is our own rule to keep things simple and safe. | Legal limits in Austria (minors: 18+ is a product choice) |
| faq.origin.q | Can I filter roommates by country? | |
| faq.origin.a | No. We do not ask for origin or nationality in roommate profiles, and there is no filter for it. | Legal limits in Austria (discrimination, GDPR) |
| faq.nonEu.q | Which bonuses can a student from a non-EU country get? | |
| faq.nonEu.a1 | Only a few. With only a student permit, most Austrian student grants are usually not open to you. This includes Studienbeihilfe, the main study grant. | Student money 2026/27 (summary; Studienbeihilfe third-country nationals) |
| faq.nonEu.a2 | A realistic option is the social fund of the national student union (ÖH): up to €1,400 per academic year (guidelines from December 2022). You can get it once every 12 months. It is for students in need whose costs are higher than their income. After your first semester you also need enough study progress. Your university must work with the fund. There are more conditions, and nobody has a legal right to this money. | Student money 2026/27 (ÖH federal Sozialfonds, correction and maximum) |
| faq.nonEu.a3 | The ÖH at your own university may have a separate social fund with its own rules. Ask there too. | Student money 2026/27 (ÖH Uni Wien social fund: other universities' ÖH bodies have their own funds) |
| faq.nonEu.a4 | Youth transport tickets depend on your age, not your citizenship. Some prices change on 1 January 2027, so check the official page. | Student money 2026/27 (transport) |
| faq.nonEu.a5 | Some non-EU students have more options, for example with the permit "Daueraufenthalt-EU" or as a recognised refugee. The bonus checker asks about this first. No grant is guaranteed. | Student money 2026/27 (Studienbeihilfe third-country nationals) |
| faq.nonEu.button | Check bonuses | |
| faq.family.q | Can I get Familienbeihilfe (family allowance) with a student permit? | |
| faq.family.a | Maybe, but do not plan with it. Normally the parents claim it, not the student. The rules are not clear for students with only a student permit, so it is decided case by case. Ask the tax office (Finanzamt) or the student union (ÖH) before you count on it. | Student money 2026/27 (Familienbeihilfe: claimed by parents; third-country, not confirmed; open points) |
| faq.applyForMe.q | Do you apply for bonuses for me? | |
| faq.applyForMe.a | No. You apply yourself on the official page. We show the steps, the dates and what you need. Applying for Studienbeihilfe costs nothing. | Prices (3, Grants, Austria) |
| faq.legalAdvice.q | Do you give legal advice? | |
| faq.legalAdvice.a | No. We explain general rules in simple words. We do not check your own case, write letters for you or speak for you. In Austria, this work is largely reserved for lawyers. The student union (ÖH) gives free advice. If someone must act for you, you may need a lawyer. The lawyer sends you the bill, not us. | Legal limits in Austria (legal work); Prices (3 and 4, student union) |
| faq.legalAdvice.button | Get legal help | |
| faq.permit.q | Can you apply for my residence permit? | |
| faq.permit.a | No. You must apply in person yourself. The state fee for a student permit is €218 (checked in December 2026). It is not paid back, even if the answer is no. The student union (ÖH) gives free advice on permits. | Prices (4, residence-permit help: €218, non-refundable, in person; student union) |
| faq.university.q | What does the university do? | |
| faq.university.a | At the moment, nothing. We have no university partner. We would like to work with one later, for example so that it can check our general information and tell new students about it. If that happens, we will say so here. We will not give your data to a university unless you agree to it separately. | |
| faq.union.q | The student union is free. Why use Care4Students? | |
| faq.union.a | Use both. The student union gives free personal advice on grants, leases and permits. We put flats, roommates, bonuses and your next steps in one place. | Prices (3 and 4, student union) |
| faq.dataSafe.q | Is my data safe? | |
| faq.dataSafe.a.demo | In this demo, what you enter stays in this browser on this device. It is not sent to us. Anyone who uses this browser could see it, and it is gone if you clear your browser data. Please do not enter real private information. | |
| faq.dataSafe.a.online | This is a test version. What you enter is saved in our test database. Only your bonus checker answers stay in this browser. Please use only test data, not your real private information. We will publish a full privacy notice before the platform opens. | |
| faq.dataShared.q | Who can see my roommate profile? | |
| faq.dataShared.a.demo | In this demo, your profile stays on this device. Only people who use this browser can see it. | |
| faq.dataShared.a.online | Other people who are logged in to the test version can see it. You can hide or delete it at any time in Settings. | |
| faq.upload.q | Do I have to upload documents? | |
| faq.upload.a | No. There is no document upload. The checklist tells you what you need and where to get it. As a student, the only file you can add is a photo for your roommate profile, and it is optional. | |
| faq.delete.q | Can I delete my account? | |
| faq.delete.a | Yes. Go to Settings and choose "Delete account". You can also hide or delete only your roommate profile. | |
| faq.more.title | Is your question not here? | |
| faq.more.text | Write to us. For questions about your own legal case, go to "Get legal help" first. | |
| faq.more.contact | Contact us | |
| faq.more.legal | Get legal help | |

## 5. Contact (`/contact`)

Phone, address, opening hours and reply time are left out on purpose. Nothing proves them.

| key | text | source |
|---|---|---|
| contact.meta.title | Contact | |
| contact.title | Write to us | |
| contact.lead | We use email. The button opens your email app with a short text that you can change. | |
| contact.button | Write to us | |
| contact.hint | Opens your email app. Nothing is sent until you press send there. | |
| contact.address.label | Our email address | |
| contact.address.value | {contactEmail} | Mailbox not checked yet (owner confirms) |
| contact.address.copy | Copy email address | |
| contact.address.copied | Email address copied | |
| contact.address.copyFailed | We could not copy it. Please select the address and copy it yourself. | |
| contact.noApp | No email app? Copy the address and write from your usual email account. | |
| contact.topics.title | Maybe there is a faster way | |
| contact.topics.legal.title | A legal question | |
| contact.topics.legal.text | We cannot answer questions about your own case. We can show you who can. | Legal limits in Austria (legal work) |
| contact.topics.legal.button | Get legal help | |
| contact.topics.flat.title | A question about a flat | |
| contact.topics.flat.text | Ask the realtor. The contact button is on the page of each flat. | |
| contact.topics.flat.button | Find a flat | |
| contact.topics.realtor.title | You are a realtor | |
| contact.topics.realtor.text | See what you get and what we plan to charge. | |
| contact.topics.realtor.button | Go to For realtors | |
| contact.topics.faq.title | Something else | |
| contact.topics.faq.text | Your answer may already be there. | |
| contact.topics.faq.button | Read questions and answers | |
| contact.private | Please do not send passports, bank details or other private documents by email. | |
| contact.mail.subject | Question for Care4Students | |
| contact.mail.body | Hello Care4Students team,\n\nmy question is:\n\n\nBest regards | |
| contact.libi | Short questions are welcome. Long ones too. I have four wings and some time. | |

## 6. Legal (`/legal`)

Skeleton only. The final text needs the company details and a lawyer. Do not fill gaps with sample names, numbers or addresses.

| key | text | source |
|---|---|---|
| legal.meta.title | Legal information | |
| legal.title | Legal information | |
| legal.lead | Care4Students is in preparation. This page shows what we can already say and what is still missing. | |
| legal.company.title | Company details | |
| legal.company.text | Company details follow before launch. | |
| legal.company.contact | Until then you can write to {contactEmail}. | Mailbox not checked yet (owner confirms) |
| legal.general.title | General information, not legal advice | |
| legal.general.text | Our texts explain general rules in Austria. They do not replace advice about your own case. Rules and amounts can change. Always check the official page we link to. | Legal limits in Austria (legal work) |
| legal.general.checked | We last checked our facts about prices, grants and law on 23 December 2026. | FACTS.md, introduction (collected 23 Dec 2026) |
| legal.privacy.title | Privacy | |
| legal.privacy.status | The full privacy notice follows before launch. | |
| legal.privacy.now.demo | In this demo, what you enter is stored in this browser on this device. This includes your name, email address, bonus checker answers, saved flats, roommate profile, steps, and any flats, posts or reports you write. It is not sent to us. | |
| legal.privacy.now.online | In this test version, what you enter is saved in our test database. Your bonus checker answers are different: they stay in this browser. Please use only test data, not real private information. | |
| legal.privacy.optional | In your roommate profile, your photo and personal details are optional. | |
| legal.privacy.noDocs | We do not ask you to upload documents. | |
| legal.privacy.delete | You can hide or delete your roommate profile, or delete your account, in Settings. Your bonus checker answers stay in this browser until you change them or clear your browser data. | |
| legal.privacy.mail | If you write us an email, we receive your address and everything you write in it. | |
| legal.terms.title | Terms of use | |
| legal.terms.status | The terms follow before launch. | |
| legal.terms.now | Until then, the platform is only for testing. Nothing can be bought. Flats and people marked "Example" are not real. | |
| legal.withdrawal.title | Your right to withdraw | |
| legal.withdrawal.text | Nothing can be bought yet. Before we sell a service online, this page will explain your 14-day right to withdraw and will have a button for it. | Legal limits in Austria (platform and checkout) |
| legal.flats.title | Flats and realtors | |
| legal.flats.text | Realtors write their own listings and must make sure that they are correct. We are not part of your lease. You pay no commission for flats on this platform. | Legal limits in Austria (commission, rental ads) |
| legal.report.title | Report something | |
| legal.report.text | Every flat, post and roommate profile has a "Report" button. | |
| legal.report.now.demo | In this demo, a report is only saved on this device. We do not receive it. If something is serious, write to {contactEmail}. | Mailbox not checked yet (owner confirms) |
| legal.report.now.online | In this test version, your report is saved. Nobody gets an automatic email. If something is serious, also write to {contactEmail}. | Mailbox not checked yet (owner confirms) |
| legal.libi | Not my most exciting page. But an important one. | |

## 7. Roommates, public intro (`/roommates`)

| key | text | source |
|---|---|---|
| roommates.meta.title | Find roommates | |
| roommates.title | Find people to live with | |
| roommates.lead | Meet other students, form a group and look for a bigger flat together. | |
| roommates.primary | Create my profile | |
| roommates.primary.hint | You need an account. After you log in, you go straight to your profile. | |
| roommates.price | Free for students (proposal) | |
| roommates.libi.top | Tell people if you sing in the shower. It is only fair. | |
| roommates.step1.title | Make your profile | |
| roommates.step1.text | Six short steps: photo, about you, habits, budget, city and move-in date. Your photo and personal details are optional. | |
| roommates.step2.title | Like or pass | |
| roommates.step2.text | See one profile at a time. Swipe, use the buttons or use your keyboard. You can undo your last choice. | |
| roommates.step3.title | Match | |
| roommates.step3.text | If you both like each other, it is a match. You can then write by email. There is no chat here. | |
| roommates.step4.title | Look for a flat together | |
| roommates.step4.text | Form a group. We add up your budgets and show flats that fit the total. | |
| roommates.example.title | How a group budget works | |
| roommates.example.text | Example: three people with €400, €450 and €500 per month have €1,350 together. | Invented sum, only to explain. Show it with the "Example" badge |
| roommates.safe.title | You stay in control | |
| roommates.safe.adult | You must be 18 or older. | Legal limits in Austria (minors: 18+ is a product choice) |
| roommates.safe.optional | Optional fields are empty until you fill them in. | |
| roommates.safe.origin | We do not ask for your origin or nationality. | Legal limits in Austria (discrimination, GDPR) |
| roommates.safe.hide | You can hide or delete your profile at any time. | |
| roommates.safe.block | You can block or report a person. | |
| roommates.safe.meet | Meet in a public place first, and never send money to someone you have not met. | |
| roommates.honest.title | What we cannot promise | |
| roommates.honest.text | We do not check who people are, and we cannot promise a match. Take your time before you sign a lease together. | |
| roommates.testMode | Test mode. Profiles marked "Example profile" are not real people. | |
| roommates.close.title | Ready to say hello? | |
| roommates.close.button | Create my profile | |

## 8. For realtors (`/for-realtors`)

| key | text | source |
|---|---|---|
| realtors.meta.title | For realtors | |
| realtors.title | Show your flats to students first | |
| realtors.lead | Publish flats and write posts. Students who look for a home in Austria can email you directly. | |
| realtors.primary | Publish your first flat | |
| realtors.secondary | Ask about pricing | |
| realtors.status | The platform is in preparation. You can try publishing in test mode. Nothing is charged. | |
| realtors.libi.top | Good light, honest photos, real costs. Students notice. | |
| realtors.get.title | What you get | |
| realtors.get.1.title | A page for each flat | |
| realtors.get.1.text | Photos, costs, size, energy details and your contact details in one place. | |
| realtors.get.2.title | Posts | |
| realtors.get.2.text | Write short posts about your flats. Each post can link to your listings. | |
| realtors.get.3.title | Direct contact | |
| realtors.get.3.text | Students can write to you by email. We do not stand between you. | |
| realtors.get.4.title | Groups | |
| realtors.get.4.text | Roommate groups can look for flats that fit their shared budget. This can help with bigger flats. | |
| realtors.get.honest | We are new. We cannot promise a number of views or requests. | |
| realtors.how.title | How to publish | |
| realtors.how.1 | Add the flat: title, city, rent, running costs, size, rooms and move-in date. | |
| realtors.how.2 | Add the energy details: HWB, plus fGEE or energy class. If your energy certificate shows an EEB value, write it in the description too, because the ad must show it. If the flat is exempt, choose the reason from the list. | Legal limits in Austria (rental ads) |
| realtors.how.3 | Add your name, address and email so that students know who you are. | |
| realtors.how.4 | Publish. You can edit or remove the flat at any time. | |
| realtors.first.title | How "First here" works | |
| realtors.first.text | You can mark a flat "First here" if you publish it on Care4Students before any other site. Students see the badge on the photo and can filter for it. | |
| realtors.first.rule | Please use it only when it is true. Remove the mark if the flat was already online somewhere else. | |
| realtors.first.check | We do not check this ourselves. We tell students that it is your statement. | |
| realtors.price.title | What it will cost | |
| realtors.price.badge | Proposal | |
| realtors.price.first.label | Your first listing | |
| realtors.price.first.amount | €0 (proposal) | PLAN.md section 3 (our own price) |
| realtors.price.next.label | Each further active listing | |
| realtors.price.next.amount | €39 per month (proposal) | PLAN.md section 3 (our own price) |
| realtors.price.example | Example: with three active flats, you would pay €0 for the first and €39 each for the other two. That is €78 per month (proposal). | Calculated from the proposal in PLAN.md section 3 |
| realtors.price.market | For comparison: WG-Gesucht Pro starts at €49.90 per month plus VAT for one listing. This is the price on its German site. The page has no date. We checked it in December 2026. | Prices (6, listing a flat, correction) |
| realtors.price.vat | We have not decided yet how VAT is shown in our price. | Prices (open points: VAT is mixed) |
| realtors.price.lawyer | Before we charge for listings, a lawyer or the trade authority must confirm that we may offer them this way. Until then we charge nothing. | Legal limits in Austria (needs a real lawyer, point 1; open points) |
| realtors.price.bill | If we start to charge, Care4Students sends you the bill. Students do not pay for your listing. | |
| realtors.price.button | Ask about pricing | |
| realtors.rules.title | Three rules for listings | |
| realtors.rules.1.title | No fees for students | |
| realtors.rules.1.text | Do not ask students for commission, a finder fee or a reservation fee for flats you advertise here. | Legal limits in Austria (commission) |
| realtors.rules.2.title | Fair words | |
| realtors.rules.2.text | Do not exclude people because of their origin, gender, family status or children. Do not write "no foreigners", "women only" or "no children". | Legal limits in Austria (discrimination) |
| realtors.rules.3.title | Energy details | |
| realtors.rules.3.text | Rental ads in Austria must show the energy values: HWB, EEB and energy class. For older valid certificates, HWB and fGEE are enough. There are only a few exceptions. | Legal limits in Austria (rental ads) |
| realtors.rules.check | We check your text for some common problem words before it is saved. This is a simple check, not a legal review. | |
| realtors.partners.title | Partner realtor search | |
| realtors.partners.text | Some students want someone to search for them. We do not offer this. A licensed partner realtor could. The realtor signs the contract with the student and sends the bill. | Legal limits in Austria (flat finding) |
| realtors.partners.cap | The law limits the commission, even if the student hired the realtor first: at most two gross monthly rents, or one for leases of up to three years, plus 20% VAT. The limit is lower if the realtor also manages the building. If you advertise a flat with the landlord's consent, the student pays no commission for it. | Legal limits in Austria (commission, search mandate and § 17a MaklerG) |
| realtors.partners.status | We have no partner yet. | |
| realtors.partners.contact | Are you a licensed realtor and interested? Write to {contactEmail}. | Mailbox not checked yet (owner confirms) |
| realtors.libi.partners | You bring the keys. I bring the students' questions. | |
| realtors.mail.subject | Question about listing prices | |
| realtors.mail.body | Hello Care4Students team,\n\nI would like to know more about listing flats.\n\nCompany:\nCity:\nNumber of flats:\n\nMy question:\n\n\nBest regards | |
| realtors.close.title | Try it with one flat | |
| realtors.close.text.demo | In test mode, your flat is saved only on this device (demo). People on other devices cannot see it. | |
| realtors.close.text.online | In test mode, only people who are logged in to the test version can see your flat. | |
| realtors.close.button | Publish your first flat | |

## 9. Log in (`/login`)

| key | text | source |
|---|---|---|
| login.meta.title | Log in | |
| login.title | Welcome back | |
| login.lead | Log in to see your next step. | |
| login.lead.returnTo | Log in to continue. We take you back to the page you wanted. | |
| login.email.label | Email | |
| login.email.placeholder | name@example.com | |
| login.password.label | Password | |
| login.password.show | Show password | |
| login.password.hide | Hide password | |
| login.submit | Log in | |
| login.submitting | Logging in | |
| login.forgot | Forgot password? | |
| login.noAccount | No account yet? | |
| login.noAccount.link | Create account | |
| login.notice.demo | Demo: we do not check or save your password. Please do not use a real one. | |
| login.notice.online | Test version. Please use a password that you do not use anywhere else. | |
| login.error.emailEmpty | Enter your email address. | |
| login.error.emailFormat | Check your email address. It should look like name@example.com. | |
| login.error.passwordEmpty | Enter your password. | |
| login.error.wrong | Email or password is not correct. Try again or reset your password. | |
| login.error.network | We could not reach the server. Check your internet connection and try again. | |
| login.libi | There you are. I kept your place. | |

## 10. Sign up (`/signup`)

| key | text | source |
|---|---|---|
| signup.meta.title | Sign up | |
| signup.title | Create your account | |
| signup.lead | Save flats, find roommates and keep track of your steps. | |
| signup.lead.withItem | Create an account to continue. We keep the item you chose: {item}. | |
| signup.price | An account is free for students (proposal) | |
| signup.name.label | First name | |
| signup.name.hint | We use it to greet you. A nickname is fine. | |
| signup.email.label | Email | |
| signup.email.placeholder | name@example.com | |
| signup.password.label | Password | |
| signup.password.hint | At least 6 characters | Dead ends in Care4Students (mock login: 6+ characters) |
| signup.password.show | Show password | |
| signup.password.hide | Hide password | |
| signup.submit | Create account | |
| signup.submitting | Creating your account | |
| signup.hasAccount | Already have an account? | |
| signup.hasAccount.link | Log in | |
| signup.notice.demo | Demo: your name and email are saved only on this device. We do not save your password, so please do not use a real one. | Dead ends in Care4Students (mock login) |
| signup.notice.online | Test version. Please use only test data, and a password that you do not use anywhere else. | |
| signup.legal | The terms and the privacy notice follow before launch. See what we can already say on the | |
| signup.legal.link | Legal page | |
| signup.error.nameEmpty | Enter your first name or a nickname. | |
| signup.error.emailEmpty | Enter your email address. | |
| signup.error.emailFormat | Check your email address. It should look like name@example.com. | |
| signup.error.passwordShort | Your password is too short. Use at least 6 characters. | Dead ends in Care4Students (mock login: 6+ characters) |
| signup.error.exists | There is already an account with this email. Log in instead. | |
| signup.error.network | We could not reach the server. Check your internet connection and try again. | |
| signup.confirmEmail.online | Check your email and open the link to finish. No email? Look in your spam folder. | Show only if the database asks for email confirmation |
| signup.libi | Welcome. The first step is the smallest one. | |

## 11. Forgot password (`/forgot-password`)

| key | text | source |
|---|---|---|
| forgot.meta.title | Forgot password | |
| forgot.title | Forgot your password? | |
| forgot.lead.demo | In this demo there is no password to reset. We do not save it. Log in with your email address and any password. | Dead ends in Care4Students (mock login) |
| forgot.button.demo | Back to log in | |
| forgot.lead.online | Enter your email address. We send you a link to set a new password. | |
| forgot.email.label | Email | |
| forgot.email.placeholder | name@example.com | |
| forgot.submit.online | Send reset link | |
| forgot.submitting.online | Sending | |
| forgot.done.title.online | Check your email | |
| forgot.done.text.online | If there is an account for {email}, you will get a link soon. No email? Look in your spam folder. | |
| forgot.error.emailFormat | Check your email address. It should look like name@example.com. | |
| forgot.error.network.online | The link was not sent. Check your internet connection and try again. | |
| forgot.back | Back to log in | |
| forgot.libi | It happens. I once forgot where I parked, and I can fly. | |

## 12. Not Found (`*`)

| key | text | source |
|---|---|---|
| notFound.meta.title | Page not found | |
| notFound.title | This page does not exist | |
| notFound.text | The link may be old, or there is a typing mistake in the address. | |
| notFound.button | Take me home | |
| notFound.libi | I looked behind the sofa too. Nothing. | |

## Notes for the builder and the owner

| topic | decision taken here |
|---|---|
| Email address | `{contactEmail}` must be a mailbox that works before anyone outside sees the site. |
| "First here" | The site calls it the realtor's own statement. How long a flat must be only here is not decided, so no period is named. |
| Price per listing | Read as: the first listing stays free, and each further active listing costs €39 per month (proposal). PLAN.md can also be read as "free only at first, then €39 for every listing". The owner decides. If the second reading is right, change `realtors.price.next.label` and `realtors.price.example`. |
| Realtor checks | The copy says that licences are not checked yet. Change it only when a real check exists. |
| Database region | Not mentioned, because FACTS.md does not confirm it. |
| University names | None are used, also not for the ÖH fund of one university. The bonus list needs that name for the fund; this deck does not. |
| Transport prices | Left out on purpose, because they change on 1 January 2027. |
| Line breaks | `\n` in mail bodies is a line break. Encode the text with `encodeURIComponent`. |
| Buttons | All buttons follow the button map in PLAN.md, with a few extra links between pages. The only new action is "Copy email address" on Contact. Leave out all its `contact.address.copy*` keys if it is not built. |
