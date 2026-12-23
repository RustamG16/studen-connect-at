/** Contacts that exist today, with official links (FACTS.md "Prices", "Legal limits" and "University partner", checked 23 Dec 2026). */
export interface LegalContact {
  id: string;
  name: string;
  what: string;
  /** Missing: there is no single page to link (a lawyer of your choice). */
  url?: string;
  /** free: gives free help. office: decides about a programme. paid: costs money, bills you itself. */
  kind: "free" | "office" | "paid";
  checkedOn: string;
}

const checkedOn = "2026-12-23";

export const legalContacts: LegalContact[] = [
  {
    id: "oeh",
    name: "ÖH, the national student union",
    what: "Free advice on housing law, residence permits, visas and grants. Advice for foreign students in Arabic, Bosnian/Croatian/Serbian, English, German, Kurdish, Persian, Russian and Turkish. Azerbaijani is not on the list.",
    url: "https://www.oeh.ac.at/beratung/",
    kind: "free",
    checkedOn,
  },
  {
    id: "law-clinics",
    name: "Vienna Law Clinics",
    what: "Students advise for free, supervised by law firms. Topics: asylum law and start-ups. The refugee clinic also lists residence law. Rent and student grants are not listed. Their page has no date and does not say who may use the clinic. Ask them first.",
    url: "https://vlc.univie.ac.at/",
    kind: "free",
    checkedOn,
  },
  {
    id: "stipendium",
    name: "Study grant office (Stipendienstelle)",
    what: "Official information and applications for Studienbeihilfe. Applying costs nothing.",
    url: "https://www.stipendium.at/stipendien/studienbeihilfe",
    kind: "office",
    checkedOn,
  },
  {
    id: "familienbeihilfe",
    name: "Tax office (Finanzamt), family allowance",
    what: "Official rules on who may claim Familienbeihilfe. Ask before you count on it.",
    url: "https://www.oesterreich.gv.at/themen/familie_und_partnerschaft/familienbeihilfe/Seite.080712.html",
    kind: "office",
    checkedOn,
  },
  {
    id: "ma50",
    name: "City of Vienna, housing aid (MA 50)",
    what: "Official leaflet on Wohnbeihilfe in Vienna, in English.",
    url: "https://www.wien.gv.at/pdf/ma50/infoblatt-wohnbeihilfe-englisch.pdf",
    kind: "office",
    checkedOn,
  },
  {
    id: "mietervereinigung",
    name: "Mietervereinigung (tenant association, Vienna)",
    what: "€124.37 per year (2027 rate), for at least 2 years. Joining fee: €90, or €45 if you pay by direct debit. Students under 27 pay no joining fee. If you were not a member for 6 months when the problem started, €175 per matter can be added.",
    url: "https://mietervereinigung.at/736/Mietervereinigung-Wien-Angebote",
    kind: "paid",
    checkedOn,
  },
  {
    id: "mieterschutzverband",
    name: "Mieterschutzverband (tenant association, Vienna)",
    what: "€275 in the first year, then €152 per year (2027 rates; the later price changes each year with inflation). It includes personal advice and representation in disputes with landlords. It can refuse cases it sees as hopeless.",
    url: "https://mieterschutzwien.at/hilfe-fuer-mitglieder",
    kind: "paid",
    checkedOn,
  },
  {
    id: "lawyer",
    name: "A lawyer",
    what: "A first talk costs €180 to €240 at five Vienna offices we looked at. The pages have no date, so ask for the price before you book.",
    kind: "paid",
    checkedOn,
  },
];

/** The official page behind each topic on /legal-help (labels in the i18n file). */
export const topicLinks = {
  flat: "https://www.oesterreich.gv.at/de/themen/bauen_und_wohnen/wohnen/3/1/Seite.210222",
  roommates: "https://wien.arbeiterkammer.at/beratung/wohnen/miete/wohnungssuche/Diskriminierung_bei_der_Wohnungssuche.html",
  bonuses: "https://www.stipendium.at/stipendien/studienbeihilfe",
  permits: "https://oead.at",
} as const;

export interface UniversityPartner {
  name: string;
  url: string;
  what: string;
}

/** Neutral slot: stays null until a university has agreed in writing. No name or logo before that. */
export const universityPartner: UniversityPartner | null = null;

/** No partner lawyer yet: the page says so instead of showing a dead button. */
export const partnerLawyer: null = null;
