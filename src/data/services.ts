/** PLAN.md section 3, market figures corrected to FACTS.md "Prices". Every price is a proposal. Nothing can be bought yet. */
import { realtorTiers } from "./plans";
export const SERVICES_STATUS = "Care4Students is in preparation. Nothing can be bought yet. Prices are proposals.";
export const PRICE_STATUS = "Proposal";

export interface Package {
  id: "start" | "arrival";
  name: string;
  /** One line under the price. */
  line: string;
  priceEur: number;
  price: string;
  includes: string[];
  /** What it does not contain. */
  not?: string;
  marketFound: string;
  why: string;
  who: string;
  status: typeof PRICE_STATUS;
}

export const packages: Package[] = [
  {
    id: "start",
    name: "Start",
    line: "The tools, for doing it yourself.",
    priceEur: 0,
    price: "€0",
    includes: ["Bonus checker", "Checklists with your next step", "The rules in simple words", "Flats board", "Roommate matching", "List of places that give legal help"],
    marketFound: "Advice from the national student union (ÖH) is free too.",
    why: "Free help already exists. So we do not charge for access.",
    who: "The platform. You use it yourself.",
    status: PRICE_STATUS,
  },
  {
    id: "arrival",
    name: "Arrival coaching",
    line: "One call, one plan, 30 days of questions.",
    priceEur: 149,
    price: "€149",
    includes: [
      "One 60-minute call",
      "Your personal 30-day plan: registration, bank, insurance, transport and how you search for a home yourself",
      "We go through your checklist with you",
      "30 days to ask follow-up questions",
    ],
    not: "No flat search, no legal advice, no forms filled in for you.",
    marketFound:
      "One Vienna agency lists €90 for a 1-hour talk about housing (2026). Larger Vienna bundles with more services cost €1,490 to €3,350 (two agencies, 2026; the lowest is a reduced price). Those bundles contain more than ours.",
    why: "You pay for our time. We file nothing for you, so the price is lower.",
    who: "Care4Students does it and would bill you.",
    status: PRICE_STATUS,
  },
];

export interface SingleService {
  id: string;
  name: string;
  what: string;
  who: string;
  price: string;
  /** null: we do not sell it, so there is no proposal either. */
  priceEur: number | null;
  marketFound: string;
  status?: typeof PRICE_STATUS;
}

const single = (s: Omit<SingleService, "status">): SingleService => ({ ...s, status: s.priceEur === null ? undefined : PRICE_STATUS });

export const singleServices: SingleService[] = [
  single({
    id: "consulting-hour",
    name: "Consulting hour",
    what: "One call about settling in. 60 minutes and your questions. General information only, no legal advice.",
    who: "Care4Students does it and would bill you.",
    price: "€60 per hour",
    priceEur: 60,
    marketFound: "€90 for a 1-hour talk about housing (one Vienna agency, 2026). We do not know if you can book it alone.",
  }),
  single({
    id: "roommate-matching",
    name: "Roommate matching",
    what: "Find people to share a home with. Your profile, swiping, matches and a group with a joint budget. We cannot promise a match.",
    who: "The platform. You decide who you talk to.",
    price: "Free",
    priceEur: 0,
    marketFound: "€13.90 to €20.90 per month for the paid tier of WG-Gesucht. This is a price from Germany, and the page has no date. Basic registration there is free.",
  }),
  single({
    id: "flats",
    name: "Flats on the platform",
    what: "A board where realtors publish flats. Browse, save and contact the realtor directly. To save, you need to sign in.",
    who: "The realtor offers the flat. The platform only shows it.",
    price: "Free. No commission and no fee to see a contact.",
    priceEur: 0,
    marketFound: "No price to compare. A broker who advertises a flat with the landlord's consent may not take commission from the tenant.",
  }),
  single({
    id: "flat-search",
    name: "Personal flat search",
    what: "A realtor searches for you and goes to viewings. The realtor tells you what is included.",
    who: "Only a licensed realtor may do this for money. The contract is between you and the realtor, and the realtor bills you. We have no partner realtor yet.",
    price: "We do not sell this",
    priceEur: null,
    marketFound:
      "€780 to €2,900 (three Vienna providers: 2026, 2023 and 2021, so partly old; the highest price is without VAT). Legal limit for a broker's commission: 2 gross monthly rents, or 1 if the lease is for 3 years or less, plus 20% VAT. You pay only if you hired the broker first, and there are more exceptions.",
  }),
  single({
    id: "bonus-check",
    name: "Bonus check",
    what: "See which programmes may be open to you, with the next window and the official link. No grant is guaranteed.",
    who: "The platform sorts the list. The authority decides.",
    price: "Free",
    priceEur: 0,
    marketFound:
      "In Austria, applying for Studienbeihilfe costs nothing, and ÖH help is free. In Germany, two paid services charge €39.99 and €49.99 per application for a German grant (pages without a date).",
  }),
  single({
    id: "forms",
    name: "Help with grant or permit forms",
    what: "Someone fills in or checks your form with you.",
    who: "Not us. The ÖH helps with grant applications for free.",
    price: "We do not offer this",
    priceEur: null,
    marketFound: "Permit help: €900 to €1,800 (one agency and one lawyer, Vienna; the agency page is from 2026, the lawyer's page has no date). The state fee of €218 is extra.",
  }),
  single({
    id: "rules",
    name: "The rules in simple words",
    what: "Short, general explanations about flats, roommates, bonuses and residence permits, with official links. Not an answer to your personal case.",
    who: "Care4Students writes them.",
    price: "Free",
    priceEur: 0,
    marketFound: "Advice from the ÖH is free.",
  }),
  single({
    id: "legal-case",
    name: "Your own legal case",
    what: "Someone looks at your contract, your letter or your permit, or speaks for you. We only show you where to go.",
    who: "The ÖH, for free. If someone must act for you: a lawyer, who has a contract with you and bills you.",
    price: "We do not sell this",
    priceEur: null,
    marketFound:
      "First talk with a lawyer: €180 to €240 (five Vienna offices, pages without a date). Mietervereinigung, a tenant association: €124.37 per year, for at least 2 years (Vienna, 2027 rate). A joining fee can be added.",
  }),
  single({
    id: "realtor-listing",
    name: "Listing for realtors",
    what: "Realtors publish flats and posts here. Nothing is charged yet.",
    who: "The realtor writes the listing. The platform shows it and would bill the realtor, never the student.",
    price: `First listing free, then ${realtorTiers[1].price} for each further active listing`,
    priceEur: 39,
    marketFound: "From €49.90 per month plus VAT for one listing (WG-Gesucht Pro, Germany, page without a date).",
  }),
];

export const SERVICE_NOTES = [
  "\"Proposal\" means: this price can still change before we open.",
  "Most prices from others are from Vienna. Some are from Germany, and we say so each time.",
  "Some of them are from 2021 or 2023, or from a page without a date. Use them as a guide only.",
  "VAT may or may not be included, so ask before you book.",
  "Prices checked on 23 Dec 2026.",
];

export const getService = (id: string) => [...packages, ...singleServices].find((s) => s.id === id);
