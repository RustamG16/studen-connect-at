/**
 * Programmes, checked against .olympus/FACTS.md on 23 Dec 2026. `check` is the "openTo" rule: it answers
 * "open", "maybe" or "closed" from the checker answers. It never promises a grant.
 */
export type ResidenceStatus = "austrian" | "eu" | "longterm" | "student-permit" | "other";
export type YearsInAustria = "under1" | "1to5" | "over5";
export type AgeBand = "under24" | "24to25" | "26plus";
export type CheckerCity = "klagenfurt" | "graz" | "vienna" | "linz" | "other";
export type CheckerUniversity = "aau" | "uniwien" | "other";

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
  url: string;
}

export interface Bonus {
  id: string;
  name: string;
  authority: string;
  amount: string;
  conditions: string[];
  nextWindow: string;
  officialUrl: string;
  checkedOn: string;
  check: (answers: CheckerAnswers) => Result;
  steps: { id: string; label: string }[];
  documents: BonusDocument[];
}

export const CHECKED_ON = "2026-12-23";

const BEIHILFE_URL = "https://www.stipendium.at/stipendien/studienbeihilfe";
const SOZIALFONDS_URL = "https://www.oeh.ac.at/en/service/funding-pots/social-fund/";
const UNIWIEN_FUND_URL = "https://oeh.univie.ac.at/fileadmin/foerderungen/sozialtopf/FUNDING_GUIDELINES_SOCIAL_FUND26.pdf";
const LEISTUNG_URL = "https://studienpraeses.univie.ac.at/fileadmin/user_upload/studienpraeses/Notfall-Go-Live/2025_2026_306.pdf";
const WOHN_URL = "https://www.wien.gv.at/pdf/ma50/infoblatt-wohnbeihilfe-englisch.pdf";
const FAMILIE_URL = "https://www.oesterreich.gv.at/themen/familie_und_partnerschaft/familienbeihilfe/Seite.080712.html";
const KLIMA_URL = "https://www.klimaticket.at/";
const VIENNA_PASS_URL = "https://www.wienerlinien.at/en/web/wl-en/tickets-for-students";

const equalStatus = (a: CheckerAnswers): Result => {
  if (a.status === "austrian" || a.status === "longterm") return { status: "open" };
  if (a.status === "student-permit") return { status: "closed", note: "A student permit alone does not give equal status." };
  return { status: "maybe", note: "Only with equal status under § 4 of the study grant law." };
};

export const bonuses: Bonus[] = [
  {
    id: "studienbeihilfe",
    name: "Studienbeihilfe (study grant)",
    authority: "Stipendienstelle (study grant office)",
    amount: "€451 per month basic. Up to €787 under 24 living away, €1,111 from 24, €1,151 from 27 (calculated; depends on income).",
    conditions: [
      "Austrian citizenship or equal status. For third-country nationals mainly the Daueraufenthalt-EU title or recognised refugee status.",
      "Financial need: parents', partner's and your own income count.",
      "Study progress. A bachelor's normally has to start before age 33.",
    ],
    nextWindow: "Opens 20 February 2027, closes 15 May 2027. The winter window (20 September to 15 December) is closed.",
    officialUrl: BEIHILFE_URL,
    checkedOn: CHECKED_ON,
    check: equalStatus,
    steps: [
      { id: "status", label: "Check that you have equal status" },
      { id: "papers", label: "Collect income and study papers" },
      { id: "apply", label: "Apply between 20 February and 15 May 2027" },
      { id: "answer", label: "Read the decision from the study grant office" },
    ],
    documents: [
      { id: "beihilfe-id", label: "ID Austria or the application form", where: "Study grant office", url: BEIHILFE_URL },
      { id: "beihilfe-status", label: "Proof of citizenship or equal status", where: "Your residence title or passport", url: BEIHILFE_URL },
      { id: "beihilfe-income", label: "Income information of you, your parents and partner", where: "Study grant office list", url: BEIHILFE_URL },
    ],
  },
  {
    id: "oeh-sozialfonds",
    name: "ÖH Sozialfonds (students' union social fund)",
    authority: "Österreichische Hochschüler_innenschaft (ÖH)",
    amount: "Up to €1,400 per academic year.",
    conditions: [
      "You are an ÖH member in financial hardship through no fault of your own; your expenses exceed your income.",
      "16 ECTS or 8 weekly hours in the last year (8 ECTS in your second semester; not needed in the first).",
      "Not more than twice the minimum study time, at a university that works with the fund, without a full student grant.",
      "Once every 12 months. There is no legal claim.",
    ],
    nextWindow: "No deadline. Processing takes about 3 months.",
    officialUrl: SOZIALFONDS_URL,
    checkedOn: CHECKED_ON,
    check: () => ({ status: "open", note: "No nationality condition. Only in real financial hardship." }),
    steps: [
      { id: "conditions", label: "Read the fund's conditions" },
      { id: "papers", label: "Collect proof of income, costs and study progress" },
      { id: "apply", label: "Apply online at sozialfonds.oeh.ac.at" },
      { id: "answer", label: "Wait for the decision (about 3 months)" },
    ],
    documents: [
      { id: "oeh-money", label: "Proof that your costs exceed your income", where: "Bank statements and rent contract", url: SOZIALFONDS_URL },
      { id: "oeh-study", label: "Study record (16 ECTS or 8 weekly hours)", where: "Your university's study portal", url: SOZIALFONDS_URL },
      { id: "oeh-online", label: "Online application", where: "sozialfonds.oeh.ac.at", url: "https://sozialfonds.oeh.ac.at" },
    ],
  },
  {
    id: "oeh-uniwien",
    name: "ÖH Uni Wien social fund",
    authority: "ÖH Uni Wien",
    amount: "Up to €750 per academic year.",
    conditions: [
      "Enrolled at the University of Vienna and in a precarious situation as the guidelines define it.",
      "No federal ÖH social fund grant in the last 6 months.",
      "Once per academic year. It depends on the budget; there is no legal claim.",
    ],
    nextWindow: "Once per academic year. Check the guidelines for current dates.",
    officialUrl: UNIWIEN_FUND_URL,
    checkedOn: CHECKED_ON,
    check: (a) =>
      a.university === "uniwien"
        ? { status: "open", note: "No nationality condition in the guidelines." }
        : { status: "closed", note: "Only for students of the University of Vienna." },
    steps: [
      { id: "conditions", label: "Read the funding guidelines" },
      { id: "papers", label: "Collect proof of your situation" },
      { id: "apply", label: "Apply with ÖH Uni Wien" },
      { id: "answer", label: "Wait for the decision" },
    ],
    documents: [
      { id: "wien-enrol", label: "Proof of enrolment at Uni Wien", where: "u:space", url: UNIWIEN_FUND_URL },
      { id: "wien-money", label: "Proof of your financial situation", where: "See the guidelines", url: UNIWIEN_FUND_URL },
    ],
  },
  {
    id: "leistungsstipendium",
    name: "Leistungsstipendium (merit grant)",
    authority: "Your university",
    amount: "€750 to €1,500 (figures for Uni Wien).",
    conditions: [
      "Austrian citizenship or equal status.",
      "Weighted grade average of 1.70 or better and at least 40 ECTS (Uni Wien).",
      "Within the permitted study time.",
    ],
    nextWindow: "Each university sets its own dates. Uni Wien's last window (1 October to 3 November 2026) is closed.",
    officialUrl: LEISTUNG_URL,
    checkedOn: CHECKED_ON,
    check: equalStatus,
    steps: [
      { id: "call", label: "Find your university's call and dates" },
      { id: "grades", label: "Check your grade average and ECTS" },
      { id: "apply", label: "Apply in your university's portal" },
      { id: "answer", label: "Wait for the result" },
    ],
    documents: [{ id: "merit-record", label: "Grade record for the study year", where: "Your university's study portal", url: LEISTUNG_URL }],
  },
  {
    id: "wohnbeihilfe",
    name: "Wohnbeihilfe (housing aid)",
    authority: "Your province (Vienna: MA 50)",
    amount: "No general amount. It depends on the province and your income.",
    conditions: [
      "Rules differ by province. Checked here: Vienna, Upper Austria and Styria only.",
      "Third-country nationals need about five years of residence or work, and in Vienna long-term status.",
      "Own tenancy, main residence there, income within limits.",
    ],
    nextWindow: "Vienna: any time, paid up to 4 months back.",
    officialUrl: WOHN_URL,
    checkedOn: CHECKED_ON,
    check: (a) => {
      if (a.city === "klagenfurt" || a.city === "other") return { status: "maybe", note: "This province is not checked yet." };
      if (a.city === "graz" && a.years !== "over5") return { status: "closed", note: "Styria asks for more than five years of main residence." };
      if (a.status !== "austrian" && a.status !== "eu" && (a.status === "student-permit" || a.years !== "over5"))
        return { status: "closed", note: "Third-country nationals need long-term status and about five years." };
      return { status: "maybe", note: "Depends on your income and household." };
    },
    steps: [
      { id: "province", label: "Read your province's conditions" },
      { id: "papers", label: "Collect rent contract and income papers" },
      { id: "apply", label: "Apply with the province's office" },
      { id: "answer", label: "Wait for the decision" },
    ],
    documents: [
      { id: "wohn-lease", label: "Your rent contract", where: "Your landlord", url: WOHN_URL },
      { id: "wohn-income", label: "Income of the household", where: "Employer, bank, parents' support", url: WOHN_URL },
    ],
  },
  {
    id: "familienbeihilfe",
    name: "Familienbeihilfe (family allowance)",
    authority: "Finanzamt (tax office)",
    amount: "€200.40 plus €70.90 child tax credit per month from age 19.",
    conditions: [
      "Normally claimed by your parents.",
      "Up to age 24 (25 in special cases), with study progress and own income up to €17,212 a year.",
      "For third-country students the rules are unsettled: it is case by case.",
    ],
    nextWindow: "Claimed at the tax office; no application window.",
    officialUrl: FAMILIE_URL,
    checkedOn: CHECKED_ON,
    check: (a) => {
      if (a.age === "26plus") return { status: "closed", note: "It ends at 24, or 25 in special cases." };
      if (a.status === "austrian" && a.age === "under24") return { status: "open", note: "Normally your parents claim it." };
      return { status: "maybe", note: "Ask the tax office. Never count on it before they answer." };
    },
    steps: [
      { id: "ask", label: "Ask the tax office whether you or your parents can claim" },
      { id: "papers", label: "Collect study progress and residence papers" },
      { id: "apply", label: "Claim at the tax office" },
      { id: "answer", label: "Wait for the decision" },
    ],
    documents: [{ id: "familie-study", label: "Proof of study progress (for example 16 ECTS in year one)", where: "Your university's study portal", url: FAMILIE_URL }],
  },
  {
    id: "klimaticket-jugend",
    name: "KlimaTicket Österreich Jugend (youth travel pass)",
    authority: "KlimaTicket",
    amount: "€1,050 a year in 2026. The price changes 1 January 2027, check the official page.",
    conditions: ["Up to age 25. It depends on age, not citizenship."],
    nextWindow: "Buy at any time.",
    officialUrl: KLIMA_URL,
    checkedOn: CHECKED_ON,
    check: (a) => (a.age === "26plus" ? { status: "closed", note: "Youth price up to age 25." } : { status: "open" }),
    steps: [
      { id: "price", label: "Check the 2027 price" },
      { id: "buy", label: "Buy the ticket" },
    ],
    documents: [{ id: "klima-id", label: "Photo ID showing your age", where: "Your passport or ID", url: KLIMA_URL }],
  },
  {
    id: "vienna-youth-pass",
    name: "Vienna youth annual pass (under 26)",
    authority: "Wiener Linien",
    amount: "€294 digital or €300 card in 2026. The price changes 1 January 2027, check the official page.",
    conditions: ["Under 26. It depends on age, not citizenship."],
    nextWindow: "Buy at any time.",
    officialUrl: VIENNA_PASS_URL,
    checkedOn: CHECKED_ON,
    check: (a) => {
      if (a.age === "26plus") return { status: "closed", note: "Only under 26." };
      if (a.city !== "vienna") return { status: "closed", note: "A Vienna public transport pass." };
      return { status: "open" };
    },
    steps: [
      { id: "price", label: "Check the 2027 price" },
      { id: "buy", label: "Buy the pass" },
    ],
    documents: [{ id: "pass-id", label: "Photo ID showing your age", where: "Your passport or ID", url: VIENNA_PASS_URL }],
  },
];

export const getBonus = (id: string) => bonuses.find((bonus) => bonus.id === id);
