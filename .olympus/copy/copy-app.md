# Care4Students copy deck: dashboard, roommates, flats, feed, realtor area

English, 23 December 2026. Every key below is meant for `src/i18n/en/app.ts` (or the data file named in the section).

**How to read this file**

- `{name}` in curly brackets is filled in by the code. `.one` / `.other` are singular and plural.
- `\n` in email bodies is a line break.
- `source` names the section of FACTS.md. "PLAN 3 (proposal)" marks our own price, which the owner still decides.
- Texts ending in `.demo` are for on-device mode. Texts ending in `.remote` are for the database mode. Use a `.remote` text only if the code really does what it says.
- Labels that already exist in `src/i18n/en/common.ts` keep the same wording here.
- Show a success toast only after the store has confirmed the save.

---

## 1. Shared: tracker card

| key | text |
|---|---|
| tracker.now | Now |
| tracker.now.notStarted | Not started yet |
| tracker.now.stepOf | Step {current} of {total}: {step} |
| tracker.now.allDone | All steps done. |
| tracker.done | Done so far |
| tracker.done.empty | Nothing ticked yet. |
| tracker.done.item | {step}, ticked on {date} |
| tracker.done.count.one | 1 of {total} steps done |
| tracker.done.count.other | {done} of {total} steps done |
| tracker.next | Next step |
| tracker.next.none | Nothing left to do here. |
| tracker.steps | All steps |
| tracker.steps.show | Show all steps |
| tracker.steps.hide | Hide steps |
| tracker.tick | Mark done |
| tracker.tick.aria | Mark "{step}" as done |
| tracker.untick | Mark as not done |
| tracker.untick.aria | Mark "{step}" as not done |
| tracker.official | Official page |
| tracker.official.hint | Opens in a new tab |
| tracker.remove | Remove from dashboard |
| tracker.remove.title | Remove "{title}" from your dashboard? |
| tracker.remove.text | Your ticked steps for this item are deleted. An application you already made is not affected. |
| tracker.remove.confirm | Remove |
| tracker.remove.cancel | Keep it |
| tracker.whoTicks | You tick the steps yourself. You apply yourself, so only you know where it stands. |
| tracker.confirmedByStaff | Confirmed by Care4Students |
| tracker.libi.firstTick | One down. The first step is the hardest. |
| tracker.libi.allDone | All ticked. I would take a nap now. |

### Steps: flat search

| key | text | source |
|---|---|---|
| tracker.flat-search.title | Flat search | |
| tracker.flat-search.browse | Look through the flats | |
| tracker.flat-search.browse.action | Browse flats | |
| tracker.flat-search.save | Save the flats you like | |
| tracker.flat-search.save.action | Browse flats | |
| tracker.flat-search.contact | Contact a realtor | |
| tracker.flat-search.contact.action | Open my flats | |
| tracker.flat-search.view | Visit the flat | |
| tracker.flat-search.view.hint | Go there before you pay or sign anything. | |
| tracker.flat-search.sign | Read the contract before you sign | |
| tracker.flat-search.sign.action | Get legal help | |
| tracker.flat-search.sign.hint | The students' union (ÖH) gives free advice on leases and deposits. | Prices, (3) and (4) Free alternative |

### Steps: roommate search

| key | text |
|---|---|
| tracker.roommate-search.title | Roommate search |
| tracker.roommate-search.profile | Create your profile |
| tracker.roommate-search.profile.action | Edit my profile |
| tracker.roommate-search.swipe | Like or pass a few students |
| tracker.roommate-search.swipe.action | Start swiping |
| tracker.roommate-search.match | Say hello to a match |
| tracker.roommate-search.match.action | See my matches |
| tracker.roommate-search.group | Form a group |
| tracker.roommate-search.group.action | Open my group |
| tracker.roommate-search.flats | Look at flats for your group |
| tracker.roommate-search.flats.action | See flats for our group |

### Steps: service

| key | text |
|---|---|
| tracker.service.ask | Send your request from your email app |
| tracker.service.ask.action | Open services |
| tracker.service.date | Agree a date for the call |
| tracker.service.call | Have the call |
| tracker.service.plan | Work through your plan |
| tracker.service.plan.action | Open checklist |

---

## 2. Dashboard: overview

| key | text |
|---|---|
| overview.title | Overview |
| overview.greeting | Hello, {name} |
| overview.greeting.noName | Hello |
| overview.sub | Where you stand, what is done and what comes next. |
| overview.demoNotice | Test mode. What you enter stays on this device (demo). |
| overview.next.label | Your next step |
| overview.next.from | From: {trackerTitle} |
| overview.next.cta | {actionLabel} |
| overview.next.ctaFallback | Open this item |
| overview.next.done | I have done this |
| overview.next.none.title | Nothing waiting for you |
| overview.next.none.text | All your steps are ticked. Start something new when you like. |
| overview.trackers.title | What you are working on |
| overview.trackers.count.one | 1 item |
| overview.trackers.count.other | {count} items |
| overview.trackers.open | Open |
| overview.empty.title | Where do you want to start? |
| overview.empty.text | Pick one. You can add the others later. |
| overview.empty.libi | I have moved house a few times. Start with the thing that worries you most. |
| overview.empty.bonuses.title | Check bonuses |
| overview.empty.bonuses.text | Answer a few questions and see which programmes may be open to you. |
| overview.empty.bonuses.cta | Check bonuses |
| overview.empty.flats.title | Find a flat |
| overview.empty.flats.text | Browse flats and write to the realtor yourself. |
| overview.empty.flats.cta | Find a flat |
| overview.empty.roommates.title | Find roommates |
| overview.empty.roommates.text | Make a short profile and see who is looking too. |
| overview.empty.roommates.cta | Find roommates |

---

## 3. Dashboard: My bonuses

| key | text | source |
|---|---|---|
| bonuses.title | My bonuses | |
| bonuses.sub | The programmes you added, and your next step for each. | |
| bonuses.noGuarantee | No grant is guaranteed. The office named on each card decides. | Student money 2026/27, advice for the build |
| bonuses.youApply | You apply yourself, on the official page. We do not send applications for you. | |
| bonuses.add | Add a programme | |
| bonuses.recheck | Check my answers again | |
| bonuses.status.open | Open to you | |
| bonuses.status.maybe | Maybe, ask here | |
| bonuses.status.closed | Usually not open to you | |
| bonuses.status.why | Based on your answers in the bonus check, not on a decision by the office. | |
| bonuses.checkedOn | Checked on 23 December 2026 | Student money 2026/27 |
| bonuses.checklist | See what you need | |
| bonuses.ask | Ask about this | |
| bonuses.empty.title | No programmes yet | |
| bonuses.empty.text | The bonus check asks about your permit, age, city and studies. Then you choose what to add here. | |
| bonuses.empty.cta | Check bonuses | |
| bonuses.empty.libi | Some will not be open to you. I would rather tell you now than in March. | |

### Programme texts (short form for the cards)

Programme names come from `src/data/bonuses.ts` as `{programmeName}`, so no university name is written in this deck.

| key | text | source |
|---|---|---|
| bonuses.studienbeihilfe.name | Studienbeihilfe (study grant) | |
| bonuses.studienbeihilfe.amount | €451 per month is the basic rate. Up to €787 if you are under 24 and live away from your parents, €1,111 from 24, €1,151 from 27. We calculated these maximums, without the additions for children or a disability. Your sum depends on income. | Student money 2026/27, Studienbeihilfe 2026/27 |
| bonuses.studienbeihilfe.who | Austrian citizens and people with equal status, for example with the title Daueraufenthalt-EU or as a recognised refugee. A student permit alone is not enough. Income, study progress and age also count: you must normally start a bachelor's degree before you are 33. | Student money 2026/27, Studienbeihilfe third-country nationals |
| bonuses.studienbeihilfe.window | The next window is 20 February to 15 May 2027. The winter window closed on 15 December 2026. | Student money 2026/27, Studienbeihilfe windows |
| bonuses.oeh-sozialfonds.name | ÖH Sozialfonds (students' union social fund) | |
| bonuses.oeh-sozialfonds.amount | Up to €1,400 per academic year (guidelines from December 2022, still linked by the ÖH). | Student money 2026/27, OeH federal Sozialfonds maximum |
| bonuses.oeh-sozialfonds.who | ÖH members in financial need who did not cause it themselves and whose costs are higher than their income. After your first semester you also need study progress. Your university must work with the fund. The fund's page names no nationality condition. There is no right to the money. | Student money 2026/27, OeH federal Sozialfonds (Correction) |
| bonuses.oeh-sozialfonds.window | No deadline. One grant every 12 months. A decision takes about 3 months. | Student money 2026/27, OeH federal Sozialfonds |
| bonuses.oeh-uniwien.name | {programmeName} | |
| bonuses.oeh-uniwien.amount | Up to €750 per academic year (2026 guidelines). | Student money 2026/27, OeH Uni Wien social fund 2026 |
| bonuses.oeh-uniwien.who | Only for students of the university in the name of the fund, in a difficult situation as the guidelines define it. The guidelines name no nationality condition. There is no right to the money. | Student money 2026/27, OeH Uni Wien social fund 2026 |
| bonuses.oeh-uniwien.window | One grant per academic year, while there is budget. Not if you had a grant from the national fund in the last 6 months. | Student money 2026/27, OeH Uni Wien social fund 2026 |
| bonuses.leistungsstipendium.name | Leistungsstipendium (merit grant) | |
| bonuses.leistungsstipendium.amount | €750 to €1,500 at the one university we checked, in Vienna (call for 2025/26). Yours may differ. | Student money 2026/27, Leistungsstipendium (Correction) |
| bonuses.leistungsstipendium.who | Austrian citizens and people with equal status. At the university we checked: an average of 1.70 or better, at least 40 ECTS, and still within the permitted study time. | Student money 2026/27, Leistungsstipendium (Correction) |
| bonuses.leistungsstipendium.window | Each university sets its own dates. At the university we checked, the last window closed on 3 November 2026. | Student money 2026/27, Leistungsstipendium |
| bonuses.wohnbeihilfe.name | Wohnbeihilfe (housing aid) | |
| bonuses.wohnbeihilfe.amount | There is no general amount. It depends on the province, your home and your income. | Student money 2026/27, errors 2; Wohnbeihilfe Vienna |
| bonuses.wohnbeihilfe.who | Vienna asks citizens of non-EU countries for long-term status and 5 years of residence. Styria asks everyone for more than 5 years of unbroken main residence in Austria, and a student permit is not on its list. Upper Austria asks citizens of countries outside the EEA for more than 5 years of unbroken main residence, years of taxed income and proof of German. There are more conditions. We have not checked the other provinces. | Student money 2026/27, Wohnbeihilfe Vienna, Upper Austria, Styria |
| bonuses.wohnbeihilfe.window | Vienna can pay up to 4 months back. | Student money 2026/27, Wohnbeihilfe Vienna |
| bonuses.familienbeihilfe.name | Familienbeihilfe (family allowance) | |
| bonuses.familienbeihilfe.amount | From age 19: €200.40 per month, plus €70.90 child tax credit per month. | Student money 2026/27, Familienbeihilfe from age 19 |
| bonuses.familienbeihilfe.who | Normally your parents claim it, not you. It ends at 24, or 25 in special cases. With a student permit it is case by case. Ask the tax office before you count on it. | Student money 2026/27, Familienbeihilfe for students; third-country (Not confirmed) |
| bonuses.familienbeihilfe.window | Application dates: not checked yet. Ask the tax office (Finanzamt). | Student money 2026/27, Familienbeihilfe for students |
| bonuses.klimaticket-jugend.name | KlimaTicket Österreich Jugend (youth travel pass) | |
| bonuses.klimaticket-jugend.amount | €1,050 per year in 2026. The price changes on 1 January 2027. Check the official page. | Student money 2026/27, Transport |
| bonuses.klimaticket-jugend.who | Up to age 25. Your age counts, not your citizenship. | Student money 2026/27, Transport |
| bonuses.vienna-youth-pass.name | Vienna youth annual pass | |
| bonuses.vienna-youth-pass.amount | One payment of €294 (digital) or €300 (card) in 2026. The price changes on 1 January 2027. Check the official page. | Student money 2026/27, Transport |
| bonuses.vienna-youth-pass.who | Under 26. Your age counts, not your citizenship. | Student money 2026/27, Transport |

---

## 4. Dashboard: My flats

| key | text | source |
|---|---|---|
| myFlats.title | My flats | |
| myFlats.sub | Your saved flats and your flat search. | |
| myFlats.browse | Browse flats | |
| myFlats.saved.title | Saved flats | |
| myFlats.saved.count.one | 1 saved flat | |
| myFlats.saved.count.other | {count} saved flats | |
| myFlats.saved.open | Open flat | |
| myFlats.saved.remove | Remove from saved flats | |
| myFlats.saved.gone | This flat is no longer here. | |
| myFlats.saved.gone.cta | Remove from my list | |
| myFlats.empty.title | No saved flats yet | |
| myFlats.empty.text | Press the heart on a flat to keep it here. | |
| myFlats.empty.cta | Browse flats | |
| myFlats.search.title | My flat search | |
| myFlats.search.start | Track my flat search | |
| myFlats.search.start.text | A short list of steps from the first look to the contract. You tick what is done. | |
| myFlats.group.title | Search with my group | |
| myFlats.group.text | Your group has {count} people and a budget of {total} per month. | |
| myFlats.group.cta | See flats for our group | |
| myFlats.group.empty.text | Sharing a bigger flat? Find roommates first, then search together. | |
| myFlats.group.empty.cta | Find roommates | |
| myFlats.cost | You pay no commission for flats advertised here. | Legal limits in Austria, COMMISSION (§ 17a MaklerG) |

---

## 5. Dashboard: My services

| key | text | source |
|---|---|---|
| services.title | My services | |
| services.sub | Coaching you asked about, and where it stands. | |
| services.status | Care4Students is in preparation. Nothing can be bought yet. Prices are proposals. | |
| services.requests.title | My requests | |
| services.request.now | You opened an email about this on {date}. | |
| services.request.note | We cannot see if you sent it. If you did, tick the first step. | |
| services.request.again | Open the email again | |
| services.request.remove | Remove from my list | |
| services.request.remove.title | Remove this request from your list? | |
| services.request.remove.text | This only clears your list. An email you already sent is not cancelled. | |
| services.empty.title | No requests yet | |
| services.empty.text | Most things here cost nothing: flats, roommates, bonus check and checklists. Coaching is for when you want to talk it through with a person. | |
| services.empty.cta | See services | |
| services.offer.title | What you can ask about | |
| services.offer.arrival.name | Arrival coaching | |
| services.offer.arrival.price | €149 (proposal) | PLAN 3 (proposal) |
| services.offer.arrival.text | One call of 60 minutes, a personal plan for your first 30 days, a review of your checklist and 30 days of follow-up questions. | PLAN 3 (proposal) |
| services.offer.arrival.cta | Ask about Arrival coaching | |
| services.offer.study-start.name | Study start | |
| services.offer.study-start.price | €390 (proposal) | PLAN 3 (proposal) |
| services.offer.study-start.text | Arrival coaching plus three sessions on study choice and admission steps. You file everything yourself. | PLAN 3 (proposal) |
| services.offer.study-start.cta | Ask about Study start | |
| services.offer.consulting-hour.name | Consulting hour | |
| services.offer.consulting-hour.price | €60 (proposal) | PLAN 3 (proposal) |
| services.offer.consulting-hour.text | One call about your studies or settling in. | |
| services.offer.consulting-hour.cta | Ask about a consulting hour | |
| services.who.title | Who does what, and who bills | |
| services.who.coaching | Coaching: Care4Students does it and would bill you, once it is for sale. | |
| services.who.flats | Flats: the realtor publishes them. You write to the realtor directly. | |
| services.who.search | Personal flat search: not ours. Only a licensed realtor can do this for money, under a contract with you, and bills you. We have no partner realtor yet. | Legal limits in Austria, FLAT FINDING (§ 117 GewO) |
| services.who.legal | Legal cases: not ours. The students' union (ÖH) advises for free. If someone must act for you, you may need a lawyer, who bills you directly. We have no partner lawyer yet. | Legal limits in Austria, LEGAL WORK (§ 8 RAO); University partner |
| services.who.legal.cta | Get legal help | |
| services.mailHint | Opens your email app. Nothing is sent until you press send there. | |

---

## 6. Dashboard: Checklist

| key | text | source |
|---|---|---|
| checklist.title | Checklist | |
| checklist.sub | What you need for each programme, and where to get it. | |
| checklist.noFiles | Tick what you have. Your papers stay with you. | |
| checklist.officialRules | The official page has the last word. It can ask for more than this list. | |
| checklist.col.need | What you need | |
| checklist.col.where | Where to get it | |
| checklist.tick.aria | I have: {item} | |
| checklist.untick.aria | I do not have this yet: {item} | |
| checklist.where.cta | Where to get it | |
| checklist.where.hint | Opens the official page in a new tab | |
| checklist.count | {done} of {total} ready | |
| checklist.complete | You have everything on this list. | |
| checklist.complete.cta | Open the official page | |
| checklist.filter.mine | My programmes | |
| checklist.filter.all | All programmes | |
| checklist.empty.title | No programmes on your list | |
| checklist.empty.text | Add a programme from the bonus check, or look at all lists. | |
| checklist.empty.cta | Check bonuses | |
| checklist.empty.showAll | Show all lists | |
| checklist.libi | Paper first, coffee second. That order saves you a trip. | |

### Studienbeihilfe

| key | text | source |
|---|---|---|
| checklist.studienbeihilfe.intro | Only with Austrian citizenship or equal status. A student permit alone is not enough. | Student money 2026/27, Studienbeihilfe third-country nationals |
| checklist.studienbeihilfe.access.need | ID Austria to apply online, or the paper form | Student money 2026/27, Studienbeihilfe windows |
| checklist.studienbeihilfe.access.where | The study grant office (Stipendienstelle), stipendium.at | Student money 2026/27, Studienbeihilfe windows |
| checklist.studienbeihilfe.status.need | Proof of citizenship or equal status, for example the title Daueraufenthalt-EU | Student money 2026/27, Studienbeihilfe third-country nationals |
| checklist.studienbeihilfe.status.where | Your own papers. Ask the study grant office what it accepts. | |
| checklist.studienbeihilfe.income.need | Income of your parents, your partner and yourself | Student money 2026/27, Studienbeihilfe 2026/27 |
| checklist.studienbeihilfe.income.where | Ask the study grant office which papers it accepts. | |
| checklist.studienbeihilfe.date.need | The right date: apply from 20 February to 15 May 2027 | Student money 2026/27, Studienbeihilfe windows |
| checklist.studienbeihilfe.date.where | Dates on stipendium.at | Student money 2026/27, Studienbeihilfe windows |

### ÖH Sozialfonds

| key | text | source |
|---|---|---|
| checklist.oeh-sozialfonds.intro | For ÖH members in financial need. The fund decides. There is no right to the money. | Student money 2026/27, OeH federal Sozialfonds (Correction) |
| checklist.oeh-sozialfonds.money.need | Papers that show your costs are higher than your income | Student money 2026/27, OeH federal Sozialfonds (Correction) |
| checklist.oeh-sozialfonds.money.where | Your own papers. The fund's page says how to apply. | |
| checklist.oeh-sozialfonds.study.need | Study record: 16 ECTS or 8 weekly hours in the last year. In your second semester 8 ECTS. In your first semester none. | Student money 2026/27, OeH federal Sozialfonds (Correction) |
| checklist.oeh-sozialfonds.study.where | Your university's study portal | |
| checklist.oeh-sozialfonds.limits.need | A check of the limits: not more than twice the minimum study time, no full student grant, no grant from this fund in the last 12 months | Student money 2026/27, OeH federal Sozialfonds (Correction) |
| checklist.oeh-sozialfonds.limits.where | The conditions on the ÖH page | |
| checklist.oeh-sozialfonds.uni.need | A university that works with the fund | Student money 2026/27, OeH federal Sozialfonds (Correction) |
| checklist.oeh-sozialfonds.uni.where | Ask the ÖH | |
| checklist.oeh-sozialfonds.apply.need | The online application | Student money 2026/27, OeH federal Sozialfonds |
| checklist.oeh-sozialfonds.apply.where | sozialfonds.oeh.ac.at | Student money 2026/27, OeH federal Sozialfonds |

### University students' union fund (`oeh-uniwien`)

| key | text | source |
|---|---|---|
| checklist.oeh-uniwien.intro | Only for students of the university in the name of the fund. It depends on the budget. | Student money 2026/27, OeH Uni Wien social fund 2026 |
| checklist.oeh-uniwien.enrol.need | Proof that you are enrolled there | Student money 2026/27, OeH Uni Wien social fund 2026 |
| checklist.oeh-uniwien.enrol.where | Your university's study portal | |
| checklist.oeh-uniwien.situation.need | Papers that show your difficult situation, as the guidelines define it | Student money 2026/27, OeH Uni Wien social fund 2026 |
| checklist.oeh-uniwien.situation.where | The funding guidelines | Student money 2026/27, OeH Uni Wien social fund 2026 |
| checklist.oeh-uniwien.other.need | A check: no grant from the national ÖH social fund in the last 6 months | Student money 2026/27, OeH Uni Wien social fund 2026 |
| checklist.oeh-uniwien.other.where | Your own records | |

### Leistungsstipendium

| key | text | source |
|---|---|---|
| checklist.leistungsstipendium.intro | Each university sets its own rules and dates. The numbers here come from one university in Vienna. | Student money 2026/27, Leistungsstipendium (Correction) |
| checklist.leistungsstipendium.call.need | Your university's call for this year, with its dates | Student money 2026/27, Leistungsstipendium |
| checklist.leistungsstipendium.call.where | Your university's website or student office | |
| checklist.leistungsstipendium.grades.need | Grade record. At the university we checked: average of 1.70 or better and at least 40 ECTS. | Student money 2026/27, Leistungsstipendium (Correction) |
| checklist.leistungsstipendium.grades.where | Your university's study portal | |
| checklist.leistungsstipendium.status.need | Proof of Austrian citizenship or equal status | Student money 2026/27, Leistungsstipendium |
| checklist.leistungsstipendium.status.where | Your own papers | |

### Wohnbeihilfe

| key | text | source |
|---|---|---|
| checklist.wohnbeihilfe.intro | Each province has its own rules. We checked Vienna, Upper Austria and Styria only. | Student money 2026/27, open points |
| checklist.wohnbeihilfe.lease.need | Vienna: your own rental contract and your main residence in the flat | Student money 2026/27, Wohnbeihilfe Vienna |
| checklist.wohnbeihilfe.lease.where | Contract: your landlord. Rules: leaflet of the office MA 50. | Student money 2026/27, Wohnbeihilfe Vienna |
| checklist.wohnbeihilfe.income.need | Vienna: income of everyone in the household. Maintenance payments count as income. | Student money 2026/27, Wohnbeihilfe Vienna |
| checklist.wohnbeihilfe.income.where | Leaflet of the office MA 50 | Student money 2026/27, Wohnbeihilfe Vienna |
| checklist.wohnbeihilfe.residence.need | Proof of how long you have lived in Austria, and your residence title | Student money 2026/27, Wohnbeihilfe Vienna, Upper Austria, Styria |
| checklist.wohnbeihilfe.residence.where | Your own papers. Ask your province's housing aid office what it accepts. | |
| checklist.wohnbeihilfe.upperAustria.need | Upper Austria, citizens of countries outside the EEA: also proof of income and of German | Student money 2026/27, Wohnbeihilfe Upper Austria |
| checklist.wohnbeihilfe.upperAustria.where | www.land-oberoesterreich.gv.at/wohnbeihilfe.htm | Student money 2026/27, Wohnbeihilfe Upper Austria |

### Familienbeihilfe

| key | text | source |
|---|---|---|
| checklist.familienbeihilfe.intro | Normally your parents claim it. With a student permit it is case by case, so ask first. | Student money 2026/27, Familienbeihilfe for students; third-country (Not confirmed) |
| checklist.familienbeihilfe.ask.need | An answer from the tax office: can you or your parents claim it? | Student money 2026/27, Familienbeihilfe third-country |
| checklist.familienbeihilfe.ask.where | The tax office (Finanzamt). The ÖH also helps with applications, for free. | Student money 2026/27, Familienbeihilfe for students; Prices, (3) and (4) Free alternative |
| checklist.familienbeihilfe.study.need | Study record, for example 16 ECTS in the first year | Student money 2026/27, Familienbeihilfe income limit |
| checklist.familienbeihilfe.study.where | Your university's study portal | |
| checklist.familienbeihilfe.income.need | Your own taxable income. The limit is €17,212 per year (2026). | Student money 2026/27, Familienbeihilfe income limit |
| checklist.familienbeihilfe.income.where | Your own papers | |

### Travel passes

| key | text | source |
|---|---|---|
| checklist.klimaticket-jugend.age.need | Proof of your age: this pass is for people up to 25 | Student money 2026/27, Transport |
| checklist.klimaticket-jugend.age.where | Your own ID. The official page says what is accepted. | |
| checklist.klimaticket-jugend.price.need | The price for 2027. It changes on 1 January 2027. | Student money 2026/27, Transport |
| checklist.klimaticket-jugend.price.where | klimaticket.at | Student money 2026/27, Transport |
| checklist.vienna-youth-pass.age.need | Proof of your age: this pass is for people under 26 | Student money 2026/27, Transport |
| checklist.vienna-youth-pass.age.where | Your own ID. The official page says what is accepted. | |
| checklist.vienna-youth-pass.price.need | The price for 2027. It changes on 1 January 2027. | Student money 2026/27, Transport |
| checklist.vienna-youth-pass.price.where | wienerlinien.at | Student money 2026/27, Transport |

---

## 7. Dashboard: Help

| key | text | source |
|---|---|---|
| help.title | Help | |
| help.sub | Three ways to get an answer. | |
| help.legal.title | A question about a lease, a permit or a grant | |
| help.legal.text | We explain general rules only. The students' union (ÖH) gives free advice on all three. | Prices, (3) and (4) Free alternative |
| help.legal.cta | Get legal help | |
| help.faq.title | A question about this site | |
| help.faq.text | Short answers to common questions. | |
| help.faq.cta | Open the FAQ | |
| help.email.title | Something else | |
| help.email.text | Write to us. There is no chat here, and no robot pretending to be one. | |
| help.email.cta | Email us | |
| help.email.hint | Opens your email app | |
| help.libi | No question is silly. I once asked where the door was. It was open. | |

---

## 8. Dashboard: Settings

| key | text |
|---|---|
| settings.title | Settings |
| settings.sub | Your details and your roommate profile. |
| settings.account.title | Your details |
| settings.name.label | Name |
| settings.name.help | We use it to greet you. If you have a roommate profile, its name changes too. |
| settings.email.label | Email |
| settings.email.help | You log in with this address. You cannot change it here yet. |
| settings.city.label | City (optional) |
| settings.city.placeholder | Choose a city |
| settings.university.label | University (optional) |
| settings.university.placeholder | Type the name |
| settings.save | Save |
| settings.saving | Saving |
| settings.profile.title | Your roommate profile |
| settings.profile.none | You have no roommate profile yet. |
| settings.profile.none.cta | Create my profile |
| settings.profile.edit | Edit my profile |
| settings.profile.visible | Other students can see your profile. |
| settings.profile.hidden | Your profile is hidden. Nobody new sees it. |
| settings.hide.cta | Hide my roommate profile |
| settings.hide.title | Hide your roommate profile? |
| settings.hide.text | You leave the deck. Your matches and your group stay. You can show the profile again at any time. |
| settings.hide.confirm | Hide profile |
| settings.show.cta | Show my roommate profile |
| settings.deleteProfile.cta | Delete roommate profile |
| settings.deleteProfile.title | Delete your roommate profile? |
| settings.deleteProfile.text | Your photo, texts, likes and matches are deleted. You cannot undo this. Your account stays. Your group also stays: leave it on the group page. |
| settings.deleteProfile.alt | Hide it instead |
| settings.deleteProfile.confirm | Delete profile |
| settings.deleteAccount.heading | Delete account |
| settings.deleteAccount.intro | This deletes your account and what you saved in it. |
| settings.deleteAccount.cta | Delete account |
| settings.deleteAccount.title | Delete your account? |
| settings.deleteAccount.text.demo | Your account, roommate profile, saved flats, ticked steps, and your own flats and posts are deleted from this device. Your bonus check answers and reports stay in this browser. You cannot undo this. |
| settings.deleteAccount.text.remote | Your account, roommate profile, saved flats, ticked steps, reports, and your own flats and posts are deleted. Your bonus check answers stay in this browser. You cannot undo this. |
| settings.deleteAccount.type.label | Type DELETE to confirm |
| settings.deleteAccount.type.error | Type DELETE in capital letters. |
| settings.deleteAccount.confirm | Delete account |
| settings.dialog.cancel | Cancel |
| settings.logout | Log out |

---

## 9. Roommates: profile in 6 steps

### Frame, 18+ and privacy

| key | text | source |
|---|---|---|
| profile.title | Your roommate profile | |
| profile.sub | Six short steps. Everything marked "optional" can stay empty. | |
| profile.progress | Step {current} of 6 | |
| profile.optional | Optional | |
| profile.next | Next | |
| profile.back | Back | |
| profile.skip | Skip this step | |
| profile.finish | Finish and start swiping | |
| profile.saveExit | Save and leave | |
| profile.adult.title | Before you start | |
| profile.adult.text | Roommate search is for people aged 18 or older. | Legal limits in Austria, MINORS (our product choice, not a law) |
| profile.adult.check | I am 18 or older. | |
| profile.adult.error | Tick this box to go on. Roommate search is only for people aged 18 or older. | |
| profile.adult.cta | Start my profile | |
| profile.privacy.title | Who sees this | |
| profile.privacy.demo | Test mode: your profile stays on this device (demo). The other students here are made-up examples. | |
| profile.privacy.remote | Signed-in students can see your profile while it is visible. | |
| profile.privacy.control | You can hide or delete it at any time in Settings. | Legal limits in Austria, GDPR (Consent, Art 17) |
| profile.privacy.sensitive | Please leave out your religion, ethnic origin, health, politics and sexual orientation. Nobody needs them to share a kitchen. | Legal limits in Austria, GDPR (Art 9) |
| profile.libi | Tell them how you live, not your whole life story. | |

### Step 1: photo

| key | text |
|---|---|
| profile.photo.title | Add a photo |
| profile.photo.optional | Optional. Without a photo we show your initials. |
| profile.photo.help | Pick a clear photo of you alone. No papers, no ID card. |
| profile.photo.add | Add photo |
| profile.photo.change | Choose another photo |
| profile.photo.remove | Remove photo |
| profile.photo.alt | Your profile photo |
| profile.photo.consent | Show my photo to other students here. You can remove it at any time. |
| profile.photo.error.type | This file is not a photo we can show. Use a JPG, PNG or WebP. |
| profile.photo.error.size | This photo is too big. Choose a smaller one. |
| profile.photo.error.consent | Tick the box to show your photo, or remove the photo. |

### Step 2: about me

| key | text |
|---|---|
| profile.about.title | About me |
| profile.about.name.label | First name or nickname |
| profile.about.name.help | You do not need your full name. |
| profile.about.name.error | Enter a name other students can call you. |
| profile.about.age.label | Age (optional) |
| profile.about.age.error | Enter an age of 18 or more, or leave it empty. |
| profile.about.university.label | University (optional) |
| profile.about.text.label | A few lines about you (optional) |
| profile.about.text.placeholder | What you study, how you spend an evening, what makes a flat feel good |
| profile.about.text.help | Do not write your phone number or address here. |
| profile.about.text.count | {count} of {max} characters |

### Step 3: habits

| key | text |
|---|---|
| profile.habits.title | How you live |
| profile.habits.optional | Optional. Choose what fits. |
| profile.habits.help | Be honest. A night owl next to an early riser can work, if both know. |
| profile.habits.early-riser | Early riser |
| profile.habits.night-owl | Night owl |
| profile.habits.non-smoker | Non-smoker |
| profile.habits.smoker | Smoker |
| profile.habits.quiet-home | Quiet at home |
| profile.habits.social-home | Likes company |
| profile.habits.cooks-often | Cooks often |
| profile.habits.tidy | Tidy |
| profile.habits.pets-ok | Pets are fine |

### Step 4: budget

| key | text |
|---|---|
| profile.budget.title | Your budget |
| profile.budget.label | Your share per month, in euros (optional) |
| profile.budget.help | Rent and running costs together, for you alone. In a group we add up everyone's budget. |
| profile.budget.empty | Without a budget, your share counts as €0 in a group. |
| profile.budget.error | Enter a whole number above 0, or leave it empty. |

### Step 5: city

| key | text |
|---|---|
| profile.city.title | Your city |
| profile.city.label | Where do you want to live? (optional) |
| profile.city.help | Students can filter profiles by city. |
| profile.city.any | Not sure yet |

### Step 6: move-in date

| key | text |
|---|---|
| profile.moveIn.title | Move-in date |
| profile.moveIn.label | From when do you need a room? (optional) |
| profile.moveIn.help | A rough date is fine. You can change it later. |
| profile.moveIn.error | Choose a date from today on, or leave it empty. |
| profile.done.title | Your profile is ready |
| profile.done.text | You can change it whenever you like. |
| profile.done.cta | Start swiping |

### Safety rules

| key | text | source |
|---|---|---|
| safety.title | Stay safe | |
| safety.meet | Meet for the first time in a public place. | |
| safety.tell | Tell a friend where you are going. | |
| safety.money | Do not send money to someone you have not met, or for a flat you have not seen. | |
| safety.id | Do not send photos of your passport, residence card or bank card. | |
| safety.contract | Read the contract before you sign. The ÖH gives free advice on leases. | Prices, (3) and (4) Free alternative |
| safety.report | If something feels wrong, block and report the profile. | |
| safety.checked | We do not check who people are. Use your own judgement. | |
| safety.cta | I understand | |

---

## 10. Roommates: swipe deck

| key | text |
|---|---|
| deck.title | Roommates |
| deck.sub | If you both like each other, it is a match. |
| deck.like | Like |
| deck.pass | Pass |
| deck.undo | Undo |
| deck.like.aria | Like {name} |
| deck.pass.aria | Pass on {name} |
| deck.undo.aria | Bring back the last profile |
| deck.stamp.like | Like |
| deck.stamp.pass | Pass |
| deck.undo.none | There is nothing to undo. |
| deck.hint.keyboard | Keys: ← pass, → like, Z undo |
| deck.hint.touch | Swipe right to like, left to pass |
| deck.hint.private | Nobody is told that you passed. |
| deck.card.example | Example profile |
| deck.card.age | {age} years old |
| deck.card.budget | Up to {budget} per month |
| deck.card.budget.none | No budget given |
| deck.card.moveIn | From {date} |
| deck.card.moveIn.none | Move-in date open |
| deck.card.city.none | City open |
| deck.card.about.none | No text yet |
| deck.card.more | Show more |
| deck.card.less | Show less |
| deck.menu | More options for {name} |
| deck.menu.block | Block |
| deck.menu.report | Report |
| deck.editProfile | Edit my profile |
| deck.filters | Filters |
| deck.filters.city | City |
| deck.filters.budget | Budget up to |
| deck.filters.moveIn | Move-in by |
| deck.filters.apply | Show profiles |
| deck.filters.clear | Clear filters |
| deck.needProfile.title | Make your profile first |
| deck.needProfile.text | Other students want to know who likes them. It takes six short steps. |
| deck.needProfile.cta | Create my profile |
| deck.hidden.title | Your profile is hidden |
| deck.hidden.text | Show it again to like other students. |
| deck.hidden.cta | Show my profile |
| deck.end.title | That was everyone for now |
| deck.end.text | Change your filters, or look at the people you matched with. |
| deck.end.filters | Edit my filters |
| deck.end.matches | See my matches |
| deck.end.libi | No more cards. My wings needed a break anyway. |
| deck.endFiltered.title | Nobody fits these filters |
| deck.endFiltered.text | Try another city or a higher budget. |

---

## 11. Roommates: match screen

| key | text |
|---|---|
| match.title | It is a match |
| match.text | You and {name} like each other's profile. |
| match.example | {name} is an example profile, not a real person. |
| match.hello | Say hello |
| match.hello.hint | Opens your email app |
| match.hello.noAddress | The email opens without an address. We do not share email addresses between students. |
| match.addToGroup | Add to my group |
| match.keepSwiping | Keep swiping |
| match.libi | Ask who does the dishes. Ask early. |

---

## 12. Roommates: matches

| key | text |
|---|---|
| matches.title | My matches |
| matches.sub | You like their profile, and they like yours. |
| matches.count.one | 1 match |
| matches.count.other | {count} matches |
| matches.since | Matched on {date} |
| matches.open | Open profile |
| matches.close | Close profile |
| matches.hello | Say hello |
| matches.addToGroup | Add to my group |
| matches.inGroup | In your group |
| matches.block | Block |
| matches.report | Report |
| matches.empty.title | No matches yet |
| matches.empty.text | A match needs two likes. Keep looking at profiles. |
| matches.empty.cta | Start swiping |
| matches.unavailable | This profile is no longer available. |

---

## 13. Block and report

| key | text | source |
|---|---|---|
| block.title | Block {name}? | |
| block.text | You will not see {name} in the deck, your matches or your group any more. We do not tell {name}. | |
| block.confirm | Block | |
| block.cancel | Cancel | |
| block.alsoReport | Report this profile too | |
| report.trigger | Report | |
| report.title.profile | Report this profile | |
| report.title.flat | Report this flat | |
| report.title.post | Report this post | |
| report.description | Say what is wrong. The report is stored; nobody is emailed automatically. | |
| report.reason.label | Reason | |
| report.reason.scam | Looks like a scam or asks for money up front | |
| report.reason.scam.help | For example: pay before you see the flat, or a fee to get the contact. | |
| report.reason.discrimination | Discriminatory wording | |
| report.reason.discrimination.help | For example: "no foreigners" or "women only" for a flat. | Legal limits in Austria, DISCRIMINATION |
| report.reason.wrong | Wrong or out-of-date information | |
| report.reason.wrong.help | For example: the flat is gone, or the price is different. | |
| report.reason.offensive | Offensive or unsafe behaviour | |
| report.reason.offensive.help | For example: insults, threats or pressure. | |
| report.reason.other | Something else | |
| report.reason.error | Choose a reason. | |
| report.details.label | Details (optional) | |
| report.details.placeholder | What happened? | |
| report.submit | Save report | |
| report.cancel | Cancel | |
| report.blockToo | Block this person too | |
| report.emergency | This report is not an emergency call. | |
| report.signIn | Sign in to report | |

---

## 14. Roommates: group

| key | text |
|---|---|
| group.title | My group |
| group.sub | Add your matches and look for a bigger flat together. |
| group.name.label | Group name |
| group.name.default | {name}'s group |
| group.members | Members |
| group.you | You |
| group.member.budget | {budget} per month |
| group.member.noBudget | No budget given |
| group.total.label | Your budget together |
| group.total.value | {total} per month |
| group.total.help | Everyone's budget added up. This is what you entered, not a rent we found. |
| group.total.missing.one | 1 person has no budget yet, so the real total may be higher. |
| group.total.missing.other | {count} people have no budget yet, so the real total may be higher. |
| group.rooms | Rooms for {count} people |
| group.seeFlats | See flats for our group |
| group.seeFlats.hint | Shows flats up to {total} per month with at least {rooms} rooms. |
| group.add | Add a match |
| group.add.none | No more matches to add. |
| group.flats.title | Flats we are looking at |
| group.flats.empty | Open a flat and press "Look for this with my group". |
| group.flats.remove | Remove from group list |
| group.remove | Remove from group |
| group.remove.title | Remove {name} from the group? |
| group.remove.text | You stay matched. You can add {name} again. |
| group.remove.confirm | Remove |
| group.leave | Leave group |
| group.leave.title | Leave this group? |
| group.leave.text | You lose the shared flat list and the shared budget. If you made this group, it is deleted for everyone. Your matches stay. |
| group.leave.confirm | Leave group |
| group.empty.title | No group yet |
| group.empty.text | Match with someone first, then add them here. |
| group.empty.cta | Find roommates |
| group.empty.hasMatches.cta | Choose from my matches |
| group.agree | Being in a group here is not a contract. Talk about money and dates before you sign anything together. |
| group.libi | Three people, one bathroom. Make a plan. |

---

## 15. Flats board

| key | text | source |
|---|---|---|
| flats.title | Flats | |
| flats.sub | Realtors publish here. You write to them yourself. | |
| flats.cost | You pay no commission for flats advertised here, and no fee to see a contact. | Legal limits in Austria, COMMISSION (§ 17a MaklerG); FLAT FINDING (Adressenbüro) |
| flats.exampleNotice | Flats marked "Example" are made up. They are not for rent. | |
| flats.search.label | Search flats | |
| flats.search.placeholder | District, city or word | |
| flats.filter.title | Filters | |
| flats.filter.city | City | |
| flats.filter.city.all | All cities | |
| flats.filter.rent | Total per month up to | |
| flats.filter.rent.help | Rent plus running costs | |
| flats.filter.rooms | Rooms | |
| flats.filter.rooms.value | {count} or more | |
| flats.filter.moveIn | Free by | |
| flats.filter.firstHere | First here | |
| flats.filter.clear | Clear filters | |
| flats.filter.active | {count} active | |
| flats.filter.group | For your group: up to {total}, {rooms} or more rooms | |
| flats.filter.group.clear | Stop searching for the group | |
| flats.sort.label | Sort | |
| flats.sort.newest | Newest first | |
| flats.sort.cheapest | Lowest monthly cost first | |
| flats.sort.largest | Largest first | |
| flats.sort.earliest | Free soonest first | |
| flats.count.one | 1 flat | |
| flats.count.other | {count} flats | |
| flats.badge.firstHere | First here | |
| flats.badge.firstHere.help | The realtor says this flat was published here before anywhere else. | |
| flats.badge.example | Example | |
| flats.badge.example.help | A made-up flat that shows how the board works. | |
| flats.card.total | {total} per month | |
| flats.card.total.help | Rent and running costs | |
| flats.card.rooms.one | 1 room | |
| flats.card.rooms.other | {count} rooms | |
| flats.card.size | {size} m² | |
| flats.card.from | Free from {date} | |
| flats.card.noPhoto | No photo yet | |
| flats.card.open.aria | Open {title} | |
| flats.save.aria | Save {title} | |
| flats.unsave.aria | Remove {title} from saved flats | |
| flats.save.signIn | Sign in to save this flat. We keep it for you. | |
| flats.empty.title | No flat fits these filters | |
| flats.empty.text | Try a higher amount, fewer rooms or another city. | |
| flats.empty.cta | Clear filters | |
| flats.empty.group | If you share a bigger flat, you split the cost. Do you know someone to share with? | |
| flats.empty.group.cta | Find roommates | |
| flats.none.title | No flats published yet | |
| flats.none.text | Realtors have not published anything here so far. | |
| flats.empty.libi | I looked behind every door. Nothing with these filters. | |

---

## 16. Flat detail

| key | text | source |
|---|---|---|
| flat.back | Back to flats | |
| flat.example | This is an example flat. It is not for rent, and the realtor is made up. | |
| flat.section.about | About the flat | |
| flat.section.features | What it has | |
| flat.size | Size | |
| flat.rooms | Rooms | |
| flat.district | District | |
| flat.from | Free from | |
| flat.costs.title | What it costs | |
| flat.costs.rent | Rent | |
| flat.costs.running | Running costs | |
| flat.costs.total | Total per month | |
| flat.costs.deposit | Deposit, paid once | |
| flat.costs.deposit.none | The realtor gave no deposit. Ask before you visit. | |
| flat.costs.perPerson | {amount} per person, if {count} people share | |
| flat.costs.ask | Ask what is included: heating, electricity, internet. | |
| flat.costs.commission | Commission: none for you | Legal limits in Austria, COMMISSION (§ 17a MaklerG) |
| flat.costs.commission.help | For flats advertised here, students pay no commission. If someone asks you for one, report the flat. | Legal limits in Austria, COMMISSION (§ 17a MaklerG) |
| flat.energy.title | Energy details | |
| flat.energy.help | From the energy certificate. The lower the number, the less energy the flat needs. | |
| flat.energy.hwb | HWB (heating demand) | Legal limits in Austria, RENTAL ADS |
| flat.energy.hwb.value | {value} kWh per m² and year | |
| flat.energy.eeb | EEB (final energy demand) | Legal limits in Austria, RENTAL ADS |
| flat.energy.fgee | fGEE (energy efficiency factor) | Legal limits in Austria, RENTAL ADS |
| flat.energy.class | Energy class | Legal limits in Austria, RENTAL ADS |
| flat.energy.class.help | The class is printed on the energy certificate. | |
| flat.energy.exempt | No energy values needed: {exemption} | Legal limits in Austria, RENTAL ADS |
| flat.energy.exempt.holiday-home | Holiday home | Legal limits in Austria, RENTAL ADS |
| flat.energy.exempt.small-detached | Detached building under 50 m² | Legal limits in Austria, RENTAL ADS |
| flat.realtor.title | Realtor | |
| flat.realtor.name | Name | |
| flat.realtor.company | Company | |
| flat.realtor.address | Address | |
| flat.realtor.registration | Licence or register number | |
| flat.realtor.notChecked | The realtor entered these details. We have not checked them. | |
| flat.contact | Contact realtor | |
| flat.contact.hint | Opens your email app. You write to the realtor directly. | |
| flat.contact.example | Example flat: the address is made up, so an email will not reach anyone. | |
| flat.contact.signIn | Sign in to contact the realtor | |
| flat.save | Save flat | |
| flat.unsave | Remove from saved flats | |
| flat.group.cta | Look for this with my group | |
| flat.group.added | In your group list | |
| flat.group.none | You have no group yet. Find roommates first. | |
| flat.group.none.cta | Find roommates | |
| flat.report | Report | |
| flat.safety | See the flat before you pay anything. | |
| flat.notFound.title | This flat is not here any more | |
| flat.notFound.text | The realtor may have removed it. | |
| flat.notFound.cta | Back to flats | |

---

## 17. Feed

| key | text |
|---|---|
| feed.title | Realtor posts |
| feed.sub | News about flats, written by realtors. |
| feed.badge.example | Example post |
| feed.by | By {author} |
| feed.date | {date} |
| feed.flats | Flats in this post |
| feed.openFlat | Open flat |
| feed.flatGone | This flat was removed. |
| feed.readMore | Read more |
| feed.readLess | Show less |
| feed.report | Report |
| feed.empty.title | No posts yet |
| feed.empty.text | When a realtor writes something, you find it here. |
| feed.empty.cta | Browse flats |
| feed.empty.libi | Nothing new today. That is news too. |

---

## 18. Realtor area

### Home

| key | text | source |
|---|---|---|
| realtor.title | My flats | |
| realtor.sub | What students see, and what you can change. | |
| realtor.testMode | Test mode. Nothing is charged. | |
| realtor.publish | Publish a flat | |
| realtor.posts | My posts | |
| realtor.viewAsStudent | View as student | |
| realtor.price | First listing €0, then €39 per month for each active listing (proposal) | PLAN 3 (proposal) |
| realtor.price.note | Nothing can be bought yet. We will not charge for listings before a lawyer has checked it. | Legal limits in Austria, needs a real lawyer 1 |
| realtor.flat.edit | Edit | |
| realtor.flat.remove | Remove | |
| realtor.flat.preview | See it as a student | |
| realtor.flat.firstHere.mark | Mark "First here" | |
| realtor.flat.firstHere.unmark | Remove "First here" | |
| realtor.flat.firstHere.help | Use this only if you publish the flat here before anywhere else. | |
| realtor.flat.published | Published on {date} | |
| realtor.flat.remove.title | Remove "{title}"? | |
| realtor.flat.remove.text | Students no longer see this flat. You cannot undo this. | |
| realtor.flat.remove.confirm | Remove flat | |
| realtor.flat.remove.cancel | Keep it | |
| realtor.empty.title | No flats published yet | |
| realtor.empty.text | One form, about the things a student asks first. | |
| realtor.empty.cta | Publish your first flat | |
| realtor.empty.libi | An empty board and a full key ring. Shall we? | |

### Publish form

| key | text | source |
|---|---|---|
| form.title.new | Publish a flat | |
| form.title.edit | Edit flat | |
| form.required | Fields without "optional" are required. | |
| form.section.basics | The flat | |
| form.title.label | Title | |
| form.title.placeholder | Two rooms with balcony near the park | |
| form.title.help | Say what it is and where. | |
| form.city.label | City | |
| form.district.label | District (optional) | |
| form.size.label | Size in m² | |
| form.rooms.label | Rooms | |
| form.availableFrom.label | Free from | |
| form.description.label | Description | |
| form.description.help | Describe the flat, not the tenant you want. | |
| form.features.label | What it has (optional) | |
| form.features.help | For example: furnished, lift, washing machine. One per line. | |
| form.photos.label | Photos (optional) | |
| form.photos.add | Add photos | |
| form.photos.remove | Remove photo | |
| form.photos.help | Use only photos you are allowed to use. No people in the picture. | |
| form.section.costs | Costs | |
| form.rent.label | Rent per month in euros, without running costs | |
| form.costs.label | Running costs per month in euros | |
| form.costs.help | Students see rent and running costs as one total. | |
| form.deposit.label | Deposit in euros (optional) | |
| form.deposit.help | Students ask about it. It saves you an email. | |
| form.commission | Students pay no commission for flats advertised here. | Legal limits in Austria, COMMISSION (§ 17a MaklerG) |
| form.section.energy | Energy details | |
| form.energy.why | Rental ads in Austria must show these values, with only a few exceptions. You find them in the energy certificate (Energieausweis). | Legal limits in Austria, RENTAL ADS |
| form.energy.fine | Landlord and realtor are both responsible. The fine is up to €1,450. | Legal limits in Austria, RENTAL ADS |
| form.energy.hwb.label | HWB (heating demand), kWh per m² and year | Legal limits in Austria, RENTAL ADS |
| form.energy.eeb.label | EEB (final energy demand), kWh per m² and year | Legal limits in Austria, RENTAL ADS |
| form.energy.class.label | Energy class | Legal limits in Austria, RENTAL ADS |
| form.energy.fgee.label | fGEE (energy efficiency factor) | Legal limits in Austria, RENTAL ADS |
| form.energy.fgee.help | For older certificates that are still valid, fGEE is enough. | Legal limits in Austria, RENTAL ADS |
| form.energy.exempt.toggle | This building is exempt | |
| form.energy.exempt.label | Exempt, because | Legal limits in Austria, RENTAL ADS |
| form.energy.exempt.placeholder | Choose a reason | |
| form.energy.exempt.holiday-home | Holiday home | Legal limits in Austria, RENTAL ADS |
| form.energy.exempt.small-detached | Detached building under 50 m² | Legal limits in Austria, RENTAL ADS |
| form.energy.exempt.help | "No certificate yet" is not a reason. If your reason is not here, get the certificate before you publish. | Legal limits in Austria, RENTAL ADS (Checked) |
| form.section.trader | About you | |
| form.trader.why | Students see these details, so they know who they are writing to. | |
| form.trader.name.label | Your name | |
| form.trader.company.label | Company (optional) | |
| form.trader.email.label | Email for students | |
| form.trader.email.help | "Contact realtor" opens an email to this address. | |
| form.trader.phone.label | Phone (optional) | |
| form.trader.address.label | Business address | |
| form.trader.registration.label | Trade licence or company register number (optional) | |
| form.trader.registration.help | We show it as you enter it. We do not check it. | |
| form.firstHere.label | First here | |
| form.firstHere.help | I publish this flat here before anywhere else. | |
| form.publish | Publish flat | |
| form.save | Save changes | |
| form.cancel | Cancel | |
| form.leave.title | Leave without saving? | |
| form.leave.text | Your changes are lost. | |
| form.leave.confirm | Leave | |
| form.leave.cancel | Keep editing | |

### Form errors

| key | text |
|---|---|
| form.error.summary.one | One field needs your attention. |
| form.error.summary.other | {count} fields need your attention. |
| form.error.title | Enter a title. |
| form.error.city | Choose a city. |
| form.error.size | Enter the size in m², for example 45. |
| form.error.rooms | Enter the number of rooms. |
| form.error.availableFrom | Choose the date the flat is free. |
| form.error.description | Write at least one sentence about the flat. |
| form.error.rent | Enter the rent as a number, for example 480. |
| form.error.costs | Enter the running costs. If there are none, enter 0. |
| form.error.energy | Add the energy values from the certificate, or choose an exemption. |
| form.error.trader.name | Enter your name. |
| form.error.trader.email | Enter an email address like name@example.com. |
| form.error.trader.address | Enter your business address. |

### Wording check

Show `wording.title`, the phrase that was found, the reason and the suggestion. The check blocks saving until the text is changed.

| key | text | source |
|---|---|---|
| wording.title | Please change this wording | |
| wording.found | We found: "{phrase}" | |
| wording.notPublished | Your changes are not saved yet. Your text is still in the form. | |
| wording.edit | Go to the text | |
| wording.notLegalCheck | This check only looks for some words. It is not a legal check. You stay responsible for your ad. | Legal limits in Austria, DISCRIMINATION |
| wording.law | Housing ads must not discriminate by gender or ethnic origin. The first breach brings a warning, later ones a fine of up to €360. People affected can also claim damages. | Legal limits in Austria, DISCRIMINATION (§§ 36, 37 GlBG) |
| wording.origin.why | "No foreigners" shuts people out because of their origin. That is not allowed in a housing ad. | Legal limits in Austria, DISCRIMINATION |
| wording.origin.instead | Delete it. Write about the flat, the costs and the date. | |
| wording.gender.why | "Women only" or "men only" shuts people out because of their gender. That is not allowed in an ad for a whole flat. | Legal limits in Austria, DISCRIMINATION |
| wording.gender.instead | Delete it. | |
| wording.gender.sharedFlat | The law can treat a room in a shared flat differently. This form cannot judge that, so it blocks the phrase everywhere. | Legal limits in Austria, DISCRIMINATION (very close shared living) |
| wording.language.why | "Perfect German" is on the Austrian Economic Chamber's list of bad examples. It can shut people out because of their origin. | Legal limits in Austria, DISCRIMINATION (WKO examples) |
| wording.language.instead | Say what you offer, for example "Viewings in German or English". | |
| wording.children.why | "No children" shuts families out. In this law, protection by gender also covers having children and family status. | Legal limits in Austria, DISCRIMINATION (Checked) |
| wording.children.instead | Give the size and the number of rooms. People can decide if it fits. | |
| wording.finderFee.why | A finder fee is not allowed here. For an advertised flat, the student may not be asked for commission. | Legal limits in Austria, COMMISSION (§ 17a MaklerG) |
| wording.finderFee.instead | Delete the fee. If the landlord hired you, only the landlord may pay you. | Legal limits in Austria, COMMISSION (§ 17a MaklerG) |
| wording.reservationFee.why | We block reservation fees. Students should not pay to hold a flat they found here. | Legal limits in Austria, COMMISSION (Product) |
| wording.reservationFee.instead | Delete the fee. Agree a viewing date instead. | |
| wording.commission.why | Students pay no commission for flats advertised here. | Legal limits in Austria, COMMISSION (§ 17a MaklerG) |
| wording.commission.instead | Delete it, or write "no commission". | |
| wording.keyMoney.why | We block "Ablöse" (a payment to take over a flat). Payments to a former tenant without equal value are not allowed. | Legal limits in Austria, COMMISSION (Correction) |
| wording.keyMoney.instead | Delete it. | |
| wording.unlockFee.why | Contact details are free for students here. | Legal limits in Austria, FLAT FINDING (Adressenbüro) |
| wording.unlockFee.instead | Delete the fee. | |
| wording.fee.law | Forbidden payments can cost a fine of up to €3,600, or up to €15,000 under the tenancy law (§ 27 MRG). | Legal limits in Austria, COMMISSION (Correction) |
| wording.libi | Tell them about the balcony. That works better. | |

### Posts

| key | text |
|---|---|
| posts.title | My posts |
| posts.sub | Short news about your flats. Students read it in the feed. |
| posts.new | Write a post |
| posts.edit | Edit post |
| posts.remove | Remove post |
| posts.remove.title | Remove "{title}"? |
| posts.remove.text | Students no longer see this post. Your flats stay. |
| posts.remove.confirm | Remove post |
| posts.empty.title | No posts yet |
| posts.empty.text | Tell students about a new flat or a viewing day. |
| posts.empty.cta | Write a post |
| posts.form.title.label | Title |
| posts.form.body.label | Text |
| posts.form.body.help | Keep it short. The same wording check applies as for flats. |
| posts.form.author.label | Shown as |
| posts.form.flats.label | Flats in this post (optional) |
| posts.form.flats.help | Students can open them from the post. |
| posts.form.flats.none | You have no published flats to add. |
| posts.form.publish | Publish post |
| posts.form.save | Save changes |
| posts.form.cancel | Cancel |
| posts.error.title | Enter a title. |
| posts.error.body | Write at least one sentence. |
| posts.error.author | Enter the name students should see. |

---

## 19. Toasts

Rule: `.demo` when the data stays on the device, `.remote` when the database confirmed it. No toast ever says that something was sent.

| key | text |
|---|---|
| toast.saved.demo | Saved on this device (demo) |
| toast.saved.remote | Saved |
| toast.step.ticked | Step ticked |
| toast.step.unticked | Step open again |
| toast.tracker.added | Added to your dashboard |
| toast.tracker.exists | This is already on your dashboard |
| toast.tracker.removed | Removed from your dashboard |
| toast.flat.saved.demo | Flat saved on this device (demo) |
| toast.flat.saved.remote | Flat saved |
| toast.flat.unsaved | Flat removed from your list |
| toast.group.flatAdded | Added to your group list |
| toast.group.memberAdded | {name} is in your group |
| toast.group.memberRemoved | {name} is no longer in your group |
| toast.group.left | You left the group |
| toast.profile.saved.demo | Profile saved on this device (demo) |
| toast.profile.saved.remote | Profile saved |
| toast.profile.hidden | Your profile is hidden |
| toast.profile.shown | Your profile is visible again |
| toast.profile.deleted | Your roommate profile is deleted |
| toast.photo.removed | Photo removed |
| toast.deck.undone | {name} is back |
| toast.block.done | {name} is blocked |
| toast.report.saved.demo | Report saved on this device (demo) |
| toast.report.saved.remote | Report saved |
| toast.settings.saved.demo | Your details are saved on this device (demo) |
| toast.settings.saved.remote | Your details are saved |
| toast.account.deleted | Your account is deleted |
| toast.listing.published.demo | Flat saved on this device (demo). Switch to student view to see it. |
| toast.listing.published.remote | Flat published |
| toast.listing.updated | Flat updated |
| toast.listing.removed | Flat removed |
| toast.listing.firstHere.on | Marked "First here" |
| toast.listing.firstHere.off | "First here" removed |
| toast.post.published.demo | Post saved on this device (demo). Switch to student view to see it. |
| toast.post.published.remote | Post published |
| toast.post.updated | Post updated |
| toast.post.removed | Post removed |
| toast.mail.opened | Your email app should open now. Nothing is sent until you press send there. |
| toast.copied | Text copied |
| toast.undo | Undo |

## 20. Error messages

| key | text |
|---|---|
| error.save | That was not saved. Please try again. |
| error.save.storageFull | That was not saved. The storage in this browser is full. Remove a photo and try again. |
| error.save.storageBlocked | That was not saved. This browser does not allow the site to store data. Check your privacy settings. |
| error.load | This did not load. |
| error.load.retry | Try again |
| error.offline | You are offline. Check your connection and try again. |
| error.signIn | Log in to do this. |
| error.signIn.cta | Log in |
| error.session | You were logged out. Log in again to go on. |
| error.permission | You can only change your own items. |
| error.role.realtor | This page is for realtors. |
| error.role.realtor.cta | View as realtor |
| error.role.student | This page is for students. |
| error.role.student.cta | View as student |
| error.required | Fill in this field. |
| error.number | Enter a number. |
| error.date | Choose a date. |
| error.mail | No email app opened? Copy the text and send it from your own mailbox. |
| error.mail.copy | Copy text |
| error.mail.copyAddress | Copy address |
| error.copy | The text was not copied. Select it and copy it by hand. |
| error.photo | The photo was not added. Try another one. |
| error.report | The report was not saved. Log in and try again. |
| error.delete | That was not deleted. Please try again. |
| error.unknown | Something went wrong on our side. Please try again. |

---

## 21. Email templates

They open in the visitor's own email app. The visitor can change everything before sending. Square brackets are for the visitor to fill in. Leave out a line if its `{value}` is empty. Do not add the visitor's personal data unless it is listed here.

### Contact realtor (to: the realtor's address)

| key | text | source |
|---|---|---|
| email.realtor.subject | Question about your flat: {flatTitle} | |
| email.realtor.body | Hello {realtorName},\n\nI saw your flat "{flatTitle}" in {city} on Care4Students.\n{flatUrl}\n\nI am a student and would like to visit it.\nMove-in date: [your date]\n\nCould you please tell me:\n1. Is the flat still free?\n2. When can I visit it?\n3. What do I pay each month in total, and what is included?\n4. How much is the deposit?\n5. How long is the contract?\n\nThank you\n{studentName} | |
| email.realtor.group.subject | Question about your flat for {count} people: {flatTitle} | |
| email.realtor.group.body | Hello {realtorName},\n\nI saw your flat "{flatTitle}" in {city} on Care4Students.\n{flatUrl}\n\nWe are {count} students and would like to rent it together.\nMove-in date: [your date]\n\nCould you please tell us:\n1. Is the flat still free?\n2. Can we rent it as a group? Who signs the contract?\n3. When can we visit it?\n4. What do we pay each month in total, and what is included?\n5. How much is the deposit?\n\nThank you\n{studentName} | |

### Say hello to a match (to: empty, the student adds it)

| key | text |
|---|---|
| email.match.subject | Hello from Care4Students |
| email.match.body | Hello {matchName},\n\nwe matched on Care4Students. I am {studentName}.\n\nI am looking for a room in [city] from [date]. My budget is about [amount] euros per month.\n\nThree quick questions:\n1. Are you still looking?\n2. What matters most to you in a shared flat?\n3. Would you like to meet for a coffee or have a short call?\n\nBest wishes\n{studentName} |

### Ask about a service (to: {contactEmail})

| key | text | source |
|---|---|---|
| email.service.arrival.subject | Question about Arrival coaching | |
| email.service.arrival.body | Hello Care4Students,\n\nI am interested in Arrival coaching (€149, proposal). I know it cannot be bought yet.\n\nMy city: [city]\nI arrive or arrived on: [date]\nWhat I need help with: [your words]\n\nPlease tell me when it starts.\n\nThank you\n{studentName} | PLAN 3 (proposal) |
| email.service.study-start.subject | Question about Study start | |
| email.service.study-start.body | Hello Care4Students,\n\nI am interested in Study start (€390, proposal). I know it cannot be bought yet, and that I file every application myself.\n\nWhat I want to study: [subject]\nWhere I am now: [country or city]\nWhen I want to start: [semester]\nMy question: [your words]\n\nThank you\n{studentName} | PLAN 3 (proposal) |
| email.service.consulting-hour.subject | Question about a consulting hour | |
| email.service.consulting-hour.body | Hello Care4Students,\n\nI am interested in a consulting hour (€60, proposal). I know it cannot be bought yet.\n\nWhat I want to talk about: [your words]\nTimes that suit me: [days and times]\n\nThank you\n{studentName} | PLAN 3 (proposal) |
| email.service.note | Please do not send us passports, permits or bank papers by email. | |

### Ask about pricing as a realtor (to: {contactEmail})

| key | text | source |
|---|---|---|
| email.pricing.subject | Question about listing flats on Care4Students | |
| email.pricing.body | Hello Care4Students,\n\nI rent out flats and would like to publish them on your site.\n\nI saw your price proposal: first listing €0, then €39 per month for each active listing.\n\nName and company: [your details]\nCity: [city]\nHow many flats at a time: [number]\nMy question: [your words]\n\nThank you\n{realtorName} | PLAN 3 (proposal) |

### General help (to: {contactEmail})

| key | text |
|---|---|
| email.help.subject | Question about Care4Students |
| email.help.body | Hello Care4Students,\n\nmy question: [your words]\nThe page it is about: [page]\n\nThank you\n{studentName} |

---

## 22. Notes for the builder and the owner

| # | Point | What I did |
|---|---|---|
| 1 | FACTS.md says a rental ad needs HWB, EEB and energy class; for older valid certificates fGEE is enough. `types.ts` and `listingCheck.ts` have no EEB field and accept HWB plus class. | Texts for EEB are ready (`form.energy.eeb.label`, `flat.energy.eeb`). The field should be added. |
| 2 | Roommate profiles hold no email address. | "Say hello" opens an email without an address and says so. For real use, students need a way to agree to share contact details. |
| 3 | The documents in `bonuses.ts` name some papers that FACTS.md does not (bank statements, employer, photo ID). | The checklist here says only what FACTS.md supports and points to the official page. |
| 4 | `bonuses.ts` writes a university name in the programme name and conditions. | This deck uses `{programmeName}` and "the university in the name of the fund". The name inside the data file is the owner's decision. |
| 5 | `form.error.*`, `settings.deleteAccount.text.*`, `settings.deleteProfile.text`, `block.text` and `settings.hide.text` describe behaviour. | Check that the store does exactly this. If not, change the text, not only the code comment. |
| 6 | The exemption list has only the two cases FACTS.md names. | A lawyer completes it before launch. |
| 7 | The contact address in `config.ts` is a proposal. | Templates use `{contactEmail}`. The owner confirms that the mailbox exists. |
| 8 | The unit "kWh per m² and year" is the usual unit, but not in FACTS.md: not checked yet. | The line about the A++ to G scale was removed from the text. Check the unit against a real certificate before launch. |
| 9 | "€0" for the Start package and first listing is part of the price proposal. | Every price here says "proposal". |
| 10 | `tracker.confirmedByStaff` has no function behind it. | Do not show it until a staff screen exists. |
| 11 | `overview.demoNotice` is true on-device only. | Do not show it in database mode. |
| 12 | The deck filter in the store knows city and budget, not a move-in date. The flat sort knows newest and price, not size or date. | Show `deck.filters.moveIn`, `flats.sort.largest` and `flats.sort.earliest` only if the page really does this. |
| 13 | In the checklist, "Where to get it" is a link. Some answers are "Your own papers". | Show the button only where there is an official page. |
