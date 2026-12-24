/**
 * Programmes, checked against .olympus/FACTS.md ("Student money 2026/27") on 23 Dec 2026. `check` is the "openTo" rule:
 * it answers "open", "maybe" or "closed" from the checker answers, or null when the programme belongs to another place.
 * It never promises a grant.
 */
export type ResidenceStatus = "austrian" | "eu" | "longterm" | "student-permit" | "other";
export type YearsInAustria = "none" | "upTo5" | "over5";
export type AgeBand = "under24" | "24to25" | "26to32" | "33plus";
export type CheckerCity = "carinthia" | "vienna" | "upper-austria" | "styria" | "other";
export type CheckerUniversity = "uniwien" | "other" | "none";

export interface CheckerAnswers {
  status: ResidenceStatus;
  years: YearsInAustria;
  age: AgeBand;
  city: CheckerCity;
  university: CheckerUniversity;
}

export type Openness = "open" | "maybe" | "closed";
export interface Result {
  status: Openness;
  /** Short reason, shown under the status. */
  note?: string;
}

export interface BonusDocument {
  id: string;
  label: string;
  /** Where to get it. */
  where: string;
  /** Only when there is an official page for it. */
  url?: string;
}

export interface Bonus {
  id: string;
  name: string;
  /** One line: what it is. */
  what: string;
  authority: string;
  amount: string;
  /** A cheaper price you pay, not money you get. Listed apart. */
  discount?: boolean;
  conditions: string[];
  nextWindow: string;
  officialUrl: string;
  /** Said next to the official link when it is not a normal information page. */
  urlNote?: string;
  checkedOn: string;
  check: (answers: CheckerAnswers) => Result | null;
  /** `doc`: the entry of `documents` that means the same thing. The two share one tick (lib/sharedTicks.ts). */
  steps: { id: string; label: string; doc?: string }[];
  documents: BonusDocument[];
}

export const CHECKED_ON = "2026-12-23";

const BEIHILFE_URL = "https://www.stipendium.at/stipendien/studienbeihilfe";
const SOZIALFONDS_URL = "https://www.oeh.ac.at/en/service/funding-pots/social-fund/";
const UNIWIEN_FUND_URL = "https://oeh.univie.ac.at/fileadmin/foerderungen/sozialtopf/FUNDING_GUIDELINES_SOCIAL_FUND26.pdf";
const LEISTUNG_URL = "https://studienpraeses.univie.ac.at/fileadmin/user_upload/studienpraeses/Notfall-Go-Live/2025_2026_306.pdf";
const WOHN_VIENNA_URL = "https://www.wien.gv.at/pdf/ma50/infoblatt-wohnbeihilfe-englisch.pdf";
const WOHN_UPPER_URL = "https://www.land-oberoesterreich.gv.at/wohnbeihilfe.htm";
const WOHN_STYRIA_URL = "https://www.verwaltung.steiermark.at/cms/beitrag/12540919/127384147/";
const WOHN_CARINTHIA_URL = "https://www.ktn.gv.at/Service/Formulare-und-Leistungen/BW-L58";
const FAMILIE_URL = "https://www.oesterreich.gv.at/themen/familie_und_partnerschaft/familienbeihilfe/Seite.080712.html";
const KLIMA_URL = "https://www.klimaticket.at/";
const VIENNA_PASS_URL = "https://www.wienerlinien.at/en/web/wl-en/tickets-for-students";

const REASON = {
  ageExceptions: "You are over the usual age limit, but there are exceptions. Ask the office.",
  years: "You need about five years in Austria first.",
  notStudying: "You must be a student first.",
};
const over25 = (a: CheckerAnswers) => a.age === "26to32" || a.age === "33plus";
const open = (note: string): Result => ({ status: "open", note });
const maybe = (note: string): Result => ({ status: "maybe", note });
const closed = (note: string): Result => ({ status: "closed", note });

export const bonuses: Bonus[] = [
  {
    id: "studienbeihilfe",
    name: "Studienbeihilfe (study grant)",
    what: "The state study grant, based on your income and your family's income.",
    authority: "Stipendienstelle (study grant office)",
    amount:
      "Basic rate: €451 per month. Up to €787 if you are under 24 and live away from your parents, up to €1,111 from 24, up to €1,151 from 27. We added up these maximums ourselves, without additions for children or a disability. Income makes the grant smaller.",
    conditions: [
      "Austrian citizenship or equal status, for example the title \"Daueraufenthalt-EU\" or recognised refugee status",
      "Financial need: the income of your parents, your partner and yourself counts",
      "Progress in your studies",
      "Bachelor studies normally started before you turn 33, with some exceptions up to 38",
    ],
    nextWindow: "Opens 20 Feb 2027, closes 15 May 2027. The winter window (20 Sep to 15 Dec) is closed.",
    officialUrl: BEIHILFE_URL,
    checkedOn: CHECKED_ON,
    check: (a) => {
      if (a.status === "student-permit") return closed("A student permit alone does not give equal status.");
      if (a.status === "eu") return maybe("You need equal status. Ask the Stipendienstelle (the grant office) if you have it.");
      if (a.status === "other") return maybe("Recognised refugees and some family members can qualify.");
      if (a.university === "none") return maybe(REASON.notStudying);
      if (a.age === "33plus") return maybe(REASON.ageExceptions);
      return open(`${a.status === "austrian" ? "Your status fits." : "The law names your title."} Income, age and study progress also count.`);
    },
    steps: [
      { id: "status", label: "Check your status on the official page" },
      { id: "papers", label: "Collect income information for you, your parents and your partner", doc: "beihilfe-income" },
      { id: "way", label: "Choose: apply online with ID Austria, or with the form" },
      { id: "apply", label: "Apply between 20 Feb and 15 May 2027" },
      { id: "answer", label: "Decision received" },
    ],
    documents: [
      { id: "beihilfe-access", label: "ID Austria to apply online, or the paper form", where: "The study grant office (Stipendienstelle)", url: BEIHILFE_URL },
      { id: "beihilfe-status", label: "Proof of citizenship or equal status, for example the title \"Daueraufenthalt-EU\"", where: "Your own papers. Ask the study grant office what it accepts." },
      { id: "beihilfe-income", label: "Income of your parents, your partner and yourself", where: "Ask the study grant office which papers it accepts.", url: BEIHILFE_URL },
      { id: "beihilfe-date", label: "The right date: apply from 20 Feb to 15 May 2027", where: "Dates on stipendium.at", url: BEIHILFE_URL },
    ],
  },
  {
    id: "oeh-sozialfonds",
    name: "ÖH social fund (Sozialfonds)",
    what: "Money from the national student union for students in financial need.",
    authority: "ÖH, the national student union",
    amount: "At most €1,400 per academic year. This limit is in the guidelines from 2022, which the ÖH still links.",
    conditions: [
      "You are an ÖH member and your costs are higher than your income",
      "The hard situation is not your own fault",
      "16 ECTS or 8 weekly hours in the last year. Not needed in semester 1; the guidelines ask for 8 ECTS in semester 2",
      "You have not studied longer than twice the minimum time",
      "Your university works with the fund, and you do not get the full student grant",
      "One grant every 12 months. You have no legal right to this money",
    ],
    nextWindow: "Open all year, no deadline. An answer takes about 3 months.",
    officialUrl: SOZIALFONDS_URL,
    checkedOn: CHECKED_ON,
    check: (a) => {
      if (a.university === "none") return maybe(REASON.notStudying);
      return open(
        a.status === "student-permit"
          ? "The rules name no citizenship, so a student permit does not exclude you. Your need and study progress count."
          : "The rules name no citizenship. Your need and study progress count.",
      );
    },
    steps: [
      { id: "university", label: "Check if your university works with the fund", doc: "oeh-university" },
      { id: "money", label: "Collect papers that show your income and costs", doc: "oeh-money" },
      { id: "study", label: "Get proof of your ECTS", doc: "oeh-study" },
      { id: "apply", label: "Apply online at sozialfonds.oeh.ac.at", doc: "oeh-online" },
      { id: "wait", label: "Wait for the answer (about 3 months)" },
      { id: "answer", label: "Decision received" },
    ],
    documents: [
      { id: "oeh-money", label: "Papers that show your costs are higher than your income", where: "Your own papers. The fund's page says how to apply.", url: SOZIALFONDS_URL },
      { id: "oeh-study", label: "Study record: 16 ECTS or 8 weekly hours in the last year. In your second semester 8 ECTS, in your first none", where: "Your university's study portal" },
      { id: "oeh-limits", label: "A check of the limits: not more than twice the minimum study time, no full student grant, no grant from this fund in the last 12 months", where: "The conditions on the ÖH page", url: SOZIALFONDS_URL },
      { id: "oeh-university", label: "A university that works with the fund", where: "Ask the ÖH", url: "https://www.oeh.ac.at/beratung/" },
      { id: "oeh-online", label: "The online application, sent by you", where: "sozialfonds.oeh.ac.at", url: "https://sozialfonds.oeh.ac.at" },
    ],
  },
  {
    /* The university is named only because this is its own student union's fund. It is not a partner. */
    id: "oeh-uniwien",
    name: "ÖH Uni Wien social fund",
    what: "A smaller fund for students of the University of Vienna in a hard financial situation.",
    authority: "ÖH Uni Wien",
    amount: "At most €750 per academic year (2026 guidelines).",
    conditions: [
      "You are enrolled at the University of Vienna",
      "You are in a hard financial situation, as the guidelines describe it",
      "You had no grant from the national ÖH social fund in the last 6 months",
      "One grant per academic year",
      "It depends on the budget, and you have no legal right to it",
    ],
    nextWindow: "We found no date. The rules we read are for 2026, so check the 2027 rules first.",
    officialUrl: UNIWIEN_FUND_URL,
    checkedOn: CHECKED_ON,
    check: (a) =>
      a.university === "uniwien"
        ? open("The rules name no citizenship. You must study at the University of Vienna.")
        : closed("This fund is only for students of the University of Vienna. Other universities have their own ÖH funds, so ask there."),
    steps: [
      { id: "read", label: "Read the guidelines" },
      { id: "choose", label: "Choose first: this fund or the national ÖH fund. A national grant blocks this one for 6 months" },
      { id: "money", label: "Collect papers that show your situation, as the guidelines define it", doc: "wien-money" },
      { id: "apply", label: "Apply to the ÖH Uni Wien" },
      { id: "answer", label: "Decision received" },
    ],
    documents: [
      { id: "wien-enrol", label: "Proof that you are enrolled there", where: "Your university's study portal" },
      { id: "wien-money", label: "Papers that show your difficult situation, as the guidelines define it", where: "The funding guidelines", url: UNIWIEN_FUND_URL },
      { id: "wien-other", label: "A check: no grant from the national ÖH social fund in the last 6 months", where: "Your own records" },
    ],
  },
  {
    id: "leistungsstipendium",
    name: "Leistungsstipendium (merit grant)",
    what: "A grant for very good marks. Each university runs its own call.",
    authority: "Your university",
    amount: "€750 to €1,500 (one university in Vienna, for the study year 2025/26). Yours may differ.",
    conditions: [
      "Austrian citizenship or equal status",
      "Average mark of 1.70 or better (a lower number is better)",
      "At least 40 ECTS in the year, unless you finished your degree that year",
      "You are inside the allowed study time: minimum time plus one extra semester per study or section",
      "A thesis, if you wrote one, has the mark \"Sehr gut\" (very good)",
      "We checked only one university, in Vienna. Other universities have their own dates and mark limits",
    ],
    nextWindow: "The call we checked is closed (1 Oct to 3 Nov 2026). We have no date for the next one. Ask your university.",
    officialUrl: LEISTUNG_URL,
    urlNote: "The official page is a closed call from one university in Vienna, as an example.",
    checkedOn: CHECKED_ON,
    check: (a) => {
      if (a.university === "none") return closed(REASON.notStudying);
      if (a.status === "student-permit") return closed("A student permit alone does not give equal status.");
      if (a.status === "austrian" || a.status === "longterm") return open("Your status fits. Your marks and study time decide.");
      return maybe("You need equal status. Ask your university.");
    },
    steps: [
      { id: "call", label: "Find the call of your own university", doc: "merit-call" },
      { id: "grades", label: "Get your grade record, with your average mark and ECTS for the year", doc: "merit-record" },
      { id: "dates", label: "Write down the dates of the next call" },
      { id: "apply", label: "Apply while the call is open" },
      { id: "answer", label: "Decision received" },
    ],
    documents: [
      { id: "merit-call", label: "Your university's call for this year, with its dates", where: "Your university's website or student office" },
      { id: "merit-record", label: "Grade record. At the university we checked: average of 1.70 or better and at least 40 ECTS", where: "Your university's study portal" },
      { id: "merit-status", label: "Proof of Austrian citizenship or equal status", where: "Your own papers" },
    ],
  },
  {
    id: "wohnbeihilfe-carinthia",
    name: "Wohnbeihilfe, Carinthia (housing aid)",
    what: "Help with the rent from the province of Carinthia, for example in Klagenfurt.",
    authority: "Province of Carinthia",
    amount:
      "At most €500 per month, €540 from 1 January 2027. For one person the office counts at most 50 m² at €6.50 (€7.00 from 2027), so at most €325 (€350 from 2027). Never more than your real costs.",
    conditions: [
      "Austrian citizenship or equal status. The official page names EU and EEA citizens, recognised refugees and holders of Daueraufenthalt EU as examples",
      "A student permit is not among these examples. We found no official page that decides it, so ask the office",
      "Students: the office asks for proof of enrolment",
      "You are 18 or older and the main tenant of the flat",
      "You live there all year, not only during term",
      "The rent in your contract is at most €11.66 per m² with VAT",
      "Up to €1,000 household income a month, nothing is taken off the aid. Money from parents counts as income",
    ],
    nextWindow: "We found no closing date. It is paid from the month your application is complete, for up to 12 months.",
    officialUrl: WOHN_CARINTHIA_URL,
    urlNote: "The official page is in German.",
    checkedOn: CHECKED_ON,
    check: (a) => {
      if (a.city !== "carinthia") return null;
      if (a.status === "austrian") return open("Your status fits. Your income and your flat decide the rest.");
      if (a.status === "longterm") return open("The official page names Daueraufenthalt EU. Your income and your flat decide the rest.");
      if (a.status === "eu") return maybe("The official page names EU citizens. Ask the office if this covers you as a student.");
      if (a.status === "student-permit") return maybe("A student permit is not among the groups the official page names. Do not count on this money. Ask the office.");
      return maybe("It depends on your title. Ask the office.");
    },
    steps: [
      { id: "read", label: "Read the conditions on the official page" },
      { id: "status", label: "Check that your status counts as equal to Austrian" },
      { id: "landlord", label: "Get the landlord's confirmation (form BW120) and your current rent bill", doc: "wohn-carinthia-landlord" },
      { id: "apply", label: "Apply to the province, online or on the form. It is free" },
      { id: "answer", label: "Decision received" },
    ],
    documents: [
      { id: "wohn-carinthia-landlord", label: "The landlord's confirmation and your current rent bill", where: "Your landlord. The form is on the official page", url: WOHN_CARINTHIA_URL },
      { id: "wohn-carinthia-income", label: "Income of everyone in the household, usually from last year, and proof of enrolment", where: "Your own papers and your university", url: WOHN_CARINTHIA_URL },
      { id: "wohn-carinthia-status", label: "ID, and for citizens of other countries proof of your status", where: "Your own papers. Ask the province what it accepts." },
    ],
  },
  {
    id: "wohnbeihilfe-vienna",
    name: "Wohnbeihilfe, Vienna (housing aid)",
    what: "Help with the rent from the City of Vienna.",
    authority: "City of Vienna, MA 50",
    amount: "No fixed amount. The office works it out for each case.",
    conditions: [
      "Your main residence is in Vienna",
      "You have your own rented flat. We could not confirm the rules for shared flats, so ask the office",
      "Your household income is between a legal minimum and maximum",
      "Citizens of countries outside the EU and EEA: long-term status and 5 years of residence",
    ],
    nextWindow: "No closing date found. You can get money for up to 4 months back.",
    officialUrl: WOHN_VIENNA_URL,
    checkedOn: CHECKED_ON,
    check: (a) => {
      if (a.city !== "vienna") return null;
      if (a.status === "austrian") return open("Your status fits. Your income must be inside the limits.");
      if (a.status === "eu") return maybe("We did not find a clear rule for your status. Ask MA 50.");
      if (a.status === "student-permit") return closed("You need long-term status and 5 years of residence.");
      if (a.status === "longterm") return a.years === "over5" ? open("Your title fits. Your income must be inside the limits.") : closed(REASON.years);
      return maybe("It depends on your title and your years here.");
    },
    steps: [
      { id: "read", label: "Read the official leaflet (it is in English)" },
      { id: "status", label: "Check your status and your years in Austria" },
      { id: "ask", label: "Ask MA 50 about your income and, if you share, your flat" },
      { id: "apply", label: "Apply to MA 50" },
      { id: "answer", label: "Decision received" },
    ],
    documents: [
      { id: "wohn-vienna-lease", label: "Your own rental contract and your main residence in the flat", where: "Contract: your landlord. Rules: leaflet of the office MA 50.", url: WOHN_VIENNA_URL },
      { id: "wohn-vienna-income", label: "Income of everyone in the household. Maintenance payments count as income", where: "Leaflet of the office MA 50", url: WOHN_VIENNA_URL },
      { id: "wohn-vienna-years", label: "Proof of how long you have lived in Austria, and your residence title", where: "Your own papers. Ask MA 50 what it accepts." },
    ],
  },
  {
    id: "wohnbeihilfe-upper-austria",
    name: "Wohnbeihilfe, Upper Austria (housing aid)",
    what: "Help with the rent from the province of Upper Austria.",
    authority: "Province of Upper Austria",
    amount: "At most €300 per month. For one person living alone, the official table shows €166.50.",
    conditions: [
      "The minimum income shown is €551.10 per month",
      "Students without Studienbeihilfe or the minimum income can get half the rate",
      "Citizens of countries outside the EEA: more than 5 years of main residence without a break",
      "Also for them: 54 months of taxed income or insured benefits in the last 5 years, or 240 months in total",
      "Also for them: proof of German",
    ],
    nextWindow: "We found no date. Check the official page.",
    officialUrl: WOHN_UPPER_URL,
    checkedOn: CHECKED_ON,
    check: (a) => {
      if (a.city !== "upper-austria") return null;
      if (a.status === "austrian") return open("Your status fits. Your income decides the rest.");
      if (a.status === "eu") return maybe("The extra rules for non-EEA citizens do not apply to you, but we did not find a clear rule for your status. Ask the province.");
      if (a.status === "student-permit") return closed("You need more than 5 years here, 54 months of income and proof of German.");
      if (a.status === "longterm") return a.years === "over5" ? maybe("You also need the months of income and proof of German.") : closed(REASON.years);
      return maybe("It depends on your citizenship, your years and your income.");
    },
    steps: [
      { id: "read", label: "Read the conditions and the income table", doc: "wohn-upper-rules" },
      { id: "income", label: "Compare your income with the minimum" },
      { id: "years", label: "From outside the EEA: collect proof of your years here, of income and of German", doc: "wohn-upper-years" },
      { id: "apply", label: "Apply to the province" },
      { id: "answer", label: "Decision received" },
    ],
    documents: [
      { id: "wohn-upper-rules", label: "The conditions and the income table", where: "Page of the province", url: WOHN_UPPER_URL },
      { id: "wohn-upper-years", label: "Citizens of countries outside the EEA: proof of your years in Austria, of income and of German", where: "Your own papers. Ask the province what it accepts." },
    ],
  },
  {
    id: "wohnunterstuetzung-styria",
    name: "Wohnunterstützung, Styria (housing aid)",
    what: "Help with housing costs from the province of Styria, under new rules since 1 April 2026.",
    authority: "Province of Styria",
    amount:
      "At most €188.25 per month for one person, by the law as it stands on 23 December 2026. The province's information page still shows €143.00, so ask which figure applies to you. The amount goes down with higher income.",
    conditions: [
      "More than 5 years of main residence in Austria without a break, for everyone",
      "Your status must be on the list in the law. A student permit is not on it",
      "For students, the parents' income counts too, even if you live apart",
      "Household income, weighted by household size, at most €1,414.00 a month",
      "With a permanent residence title: 54 months of income, or more than 240 months in total",
      "With a permanent residence title: proof of German",
    ],
    nextWindow: "We found no closing date. It is approved for up to 12 months at a time.",
    officialUrl: WOHN_STYRIA_URL,
    urlNote: "The official page is in German.",
    checkedOn: CHECKED_ON,
    check: (a) => {
      if (a.city !== "styria") return null;
      if (a.status === "student-permit") return closed("A student permit is not on the list.");
      if (a.years !== "over5") return closed("Styria asks everyone for more than 5 years of main residence in Austria.");
      if (a.status === "austrian") return open("You have the years. Ask the province about the other conditions.");
      if (a.status === "eu") return maybe("EU residence rights are on the list. Your income, and as a student your parents' income, decides.");
      if (a.status === "longterm") return maybe("You also need the months of income and proof of German.");
      return maybe("You need a status on the list.");
    },
    steps: [
      { id: "years", label: "Collect proof of your years of main residence in Austria, and your residence title", doc: "wohn-styria-years" },
      { id: "status", label: "Check if your status is on the list" },
      { id: "ask", label: "Ask the province which amount applies to you" },
      { id: "apply", label: "Application sent by you" },
      { id: "answer", label: "Decision received" },
    ],
    documents: [
      { id: "wohn-styria-years", label: "Proof of more than 5 years of main residence in Austria, and your residence title", where: "Your own papers. Ask the province what it accepts." },
      { id: "wohn-styria-list", label: "Enrolment and study grant papers, your income and your parents' income", where: "Information page of the province, in German", url: WOHN_STYRIA_URL },
    ],
  },
  {
    id: "familienbeihilfe",
    name: "Familienbeihilfe (family allowance)",
    what: "Family allowance. Normally your parents claim it, not you.",
    authority: "Finanzamt (tax office)",
    amount: "From age 19: €200.40 per month plus €70.90 Kinderabsetzbetrag (child tax credit), together €271.30 per month. These amounts are for 2026 and 2027.",
    conditions: [
      "Until you turn 24, or 25 in special cases",
      "Study progress, for example 16 ECTS in the first year",
      "Your own taxable income: up to €17,212 per year (2026). If you earn more, you normally pay back only the part above the limit",
      "You can claim it yourself only if you no longer share a household with your parents and they do not pay for you",
      "Living in another city for your studies does not by itself end the shared household",
    ],
    nextWindow: "Application dates: not checked yet. Ask the tax office.",
    officialUrl: FAMILIE_URL,
    checkedOn: CHECKED_ON,
    check: (a) => {
      if (over25(a)) return closed("It ends at 24, or 25 in special cases.");
      if (a.university === "none") return maybe(REASON.notStudying);
      if (a.status === "austrian")
        return a.age === "under24" ? open("Your parents normally claim it. Age, income and study progress also count.") : maybe("It ends at 24, or 25 in special cases. Ask the tax office.");
      if (a.status === "eu") return maybe("We did not find a clear rule for your status. Ask the tax office.");
      if (a.status === "longterm") return maybe("Your residence title and the centre of your life in Austria both count. Ask the tax office.");
      if (a.status === "student-permit")
        return maybe("The rules are not clear and each case is different. If your parents live outside Austria, do not plan with this money. Ask the tax office.");
      return maybe("Each case is different. Ask the tax office.");
    },
    steps: [
      { id: "parents", label: "Ask your parents if they already claim it" },
      { id: "ask", label: "Get an answer from the tax office about your case. In writing is best", doc: "familie-ask" },
      { id: "papers", label: "Get proof of your study progress", doc: "familie-study" },
      { id: "apply", label: "You or your parents apply at the tax office" },
      { id: "answer", label: "Decision received" },
    ],
    documents: [
      { id: "familie-ask", label: "An answer from the tax office: can you or your parents claim it?", where: "The tax office (Finanzamt). The ÖH also helps with applications, for free.", url: FAMILIE_URL },
      { id: "familie-study", label: "Study record, for example 16 ECTS in the first year", where: "Your university's study portal" },
      { id: "familie-income", label: "Your own taxable income. The limit is €17,212 per year (2026)", where: "Your own papers" },
    ],
  },
  {
    id: "klimaticket-jugend",
    name: "KlimaTicket Ö Jugend (youth travel ticket)",
    discount: true,
    what: "A cheaper yearly travel ticket for young people. A discount, not a grant.",
    authority: "KlimaTicket",
    amount: "You pay €1,050 per year (2026 price). The price changes on 1 Jan 2027. Check the official page.",
    conditions: ["You are 25 or younger", "Your citizenship and permit do not matter"],
    nextWindow: "No window. Look at the new price from 1 Jan 2027 first.",
    officialUrl: KLIMA_URL,
    checkedOn: CHECKED_ON,
    check: (a) => (over25(a) ? closed("The youth ticket is for people up to 25.") : open("Only your age counts.")),
    steps: [
      { id: "age", label: "Have proof of your age ready: up to 25", doc: "klima-age" },
      { id: "price", label: "Look up the 2027 price on the official page", doc: "klima-price" },
      { id: "compare", label: "Compare it with the trips you really make" },
      { id: "buy", label: "Ticket bought, or decided against it" },
    ],
    documents: [
      { id: "klima-age", label: "Proof of your age: this ticket is for people up to 25", where: "Your own ID. The official page says what is accepted.", url: KLIMA_URL },
      { id: "klima-price", label: "The price for 2027. It changes on 1 Jan 2027", where: "klimaticket.at", url: KLIMA_URL },
    ],
  },
  {
    id: "vienna-youth-pass",
    name: "Vienna yearly pass for people under 26",
    discount: true,
    what: "A cheaper yearly ticket for public transport in Vienna. It is a discount, not a grant. The old semester ticket no longer exists.",
    authority: "Wiener Linien",
    amount:
      "One payment: €294 digital or €300 as a card. Monthly payments: €309 digital or €315 as a card, for the year (2026 prices). The price changes on 1 Jan 2027. Check the official page.",
    conditions: ["You are under 26", "Your citizenship and permit do not matter"],
    nextWindow: "No window. Look at the new price from 1 Jan 2027 first.",
    officialUrl: VIENNA_PASS_URL,
    checkedOn: CHECKED_ON,
    check: (a) => {
      if (a.city !== "vienna") return null;
      return over25(a) ? closed("This pass is for people under 26.") : open("Only your age counts.");
    },
    steps: [
      { id: "age", label: "Have proof of your age ready: under 26", doc: "pass-age" },
      { id: "price", label: "Look up the 2027 price on the official page", doc: "pass-price" },
      { id: "choose", label: "Choose digital or card, and one payment or monthly" },
      { id: "buy", label: "Pass bought, or decided against it" },
    ],
    documents: [
      { id: "pass-age", label: "Proof of your age: this pass is for people under 26", where: "Your own ID. The official page says what is accepted.", url: VIENNA_PASS_URL },
      { id: "pass-price", label: "The price for 2027. It changes on 1 Jan 2027", where: "wienerlinien.at", url: VIENNA_PASS_URL },
    ],
  },
];

/** Housing aid was read for Carinthia, Vienna, Upper Austria and Styria only. */
export const housingAidUnchecked = (city?: CheckerCity) => city === "other";

export const getBonus = (id: string) => bonuses.find((bonus) => bonus.id === id);
