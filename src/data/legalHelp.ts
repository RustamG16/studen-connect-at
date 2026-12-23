/** Free contacts that exist today, with official links (FACTS.md, checked 23 Dec 2026). */
export interface LegalContact {
  id: string;
  name: string;
  what: string;
  url: string;
  free: boolean;
  checkedOn: string;
}

export const legalContacts: LegalContact[] = [
  {
    id: "oeh",
    name: "ÖH advice (students' union)",
    what: "Free advice on grants, leases, deposits, dorms and residence permits. Foreign-student advice in Arabic, BKS, German, English, Kurdish, Persian, Russian and Turkish.",
    url: "https://www.oeh.ac.at/beratung/",
    free: true,
    checkedOn: "2026-12-23",
  },
  {
    id: "stipendium",
    name: "Study grant office (Stipendienstelle)",
    what: "Official information and applications for the study grant.",
    url: "https://www.stipendium.at/stipendien/studienbeihilfe",
    free: true,
    checkedOn: "2026-12-23",
  },
  {
    id: "familienbeihilfe",
    name: "Tax office, family allowance",
    what: "Official rules on who may claim Familienbeihilfe. Ask before you count on it.",
    url: "https://www.oesterreich.gv.at/themen/familie_und_partnerschaft/familienbeihilfe/Seite.080712.html",
    free: true,
    checkedOn: "2026-12-23",
  },
  {
    id: "ma50",
    name: "Vienna housing aid (MA 50)",
    what: "Official leaflet on Wohnbeihilfe in Vienna.",
    url: "https://www.wien.gv.at/pdf/ma50/infoblatt-wohnbeihilfe-englisch.pdf",
    free: true,
    checkedOn: "2026-12-23",
  },
  {
    id: "mietervereinigung",
    name: "Mietervereinigung (tenants' association, Vienna)",
    what: "Paid membership, €124.37 a year for 2027, at least 2 years; lease advice. No joining fee under 27.",
    url: "https://mietervereinigung.at/736/Mietervereinigung-Wien-Angebote",
    free: false,
    checkedOn: "2026-12-23",
  },
];

export interface UniversityPartner {
  name: string;
  url: string;
  what: string;
}

/** Neutral slot: stays null until a university has agreed in writing. No name or logo before that. */
export const universityPartner: UniversityPartner | null = null;

/** No partner lawyer yet: the page says so instead of showing a dead button. */
export const partnerLawyer: null = null;
