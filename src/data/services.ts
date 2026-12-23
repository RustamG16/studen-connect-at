/** PLAN.md section 3. Every price is a proposal; market figures carry place and age. Nothing can be bought yet. */
import { realtorTiers } from "./plans";
export const SERVICES_STATUS = "Care4Students is in preparation. Nothing can be bought yet. Prices are proposals.";
export const PRICE_STATUS = "Proposal, owner decides";

export interface Package {
  id: "start" | "arrival" | "study-start";
  name: string;
  priceEur: number;
  price: string;
  includes: string[];
  marketFound: string;
  why: string;
  who: string;
  status: typeof PRICE_STATUS;
}

export const packages: Package[] = [
  {
    id: "start",
    name: "Start",
    priceEur: 0,
    price: "€0",
    includes: ["Bonus checker", "Checklists", "Rules explained", "Flats board", "Roommate matching", "Legal help directory"],
    marketFound: "Student union help is free (ÖH, Austria-wide, checked 23 December 2026).",
    why: "Free alternatives exist. We charge for time, not for access.",
    who: "The platform",
    status: PRICE_STATUS,
  },
  {
    id: "arrival",
    name: "Arrival coaching",
    priceEur: 149,
    price: "€149",
    includes: [
      "One call of 60 minutes",
      "Personal 30-day plan: registration, bank, insurance, transport, housing search",
      "Checklist review",
      "30 days of follow-up questions",
    ],
    marketFound: "Consultation €90 per hour (one Vienna agency, 2026); bundles €780 to €2,995 (Vienna, 2026).",
    why: "Sold as time. No admission or permit work, so far below agency bundles.",
    who: "Care4Students",
    status: PRICE_STATUS,
  },
  {
    id: "study-start",
    name: "Study start",
    priceEur: 390,
    price: "€390",
    includes: ["Everything in Arrival coaching", "Three sessions on study choice and admission steps", "You file everything yourself"],
    marketFound: "Admission only €1,200 to €1,875 (two Vienna agencies, 2026).",
    why: "Advice on study places is a free trade. We explain, we do not file.",
    who: "Care4Students",
    status: PRICE_STATUS,
  },
];

export interface SingleService {
  id: string;
  name: string;
  what: string;
  who: string;
  price: string;
  priceEur: number | null;
  marketFound: string;
  status: typeof PRICE_STATUS;
}

const single = (s: Omit<SingleService, "status">): SingleService => ({ ...s, status: PRICE_STATUS });

export const singleServices: SingleService[] = [
  single({ id: "consulting-hour", name: "Consulting hour", what: "One call on study or settling in", who: "Care4Students", price: "€60", priceEur: 60, marketFound: "€90 per hour (Vienna, 2026)" }),
  single({ id: "roommate-matching", name: "Roommate matching", what: "Profile, swipe, match, group", who: "The platform", price: "Free", priceEur: 0, marketFound: "€13.90 to €20.90 per month (WG-Gesucht Plus, Germany, undated)" }),
  single({ id: "flats", name: "Flats on the platform", what: "Browse, save, contact the realtor", who: "The platform", price: "Free, no commission, no fee to unlock a contact", priceEur: 0, marketFound: "By law a tenant pays only a broker the tenant hired first" }),
  single({ id: "flat-search", name: "Personal flat search", what: "Viewings and search on your behalf", who: "Licensed partner realtor, who contracts with and bills you (no partner yet)", price: "Not ours", priceEur: null, marketFound: "€780 to €2,900 (Vienna; two of three sources from 2021 and 2023). Legal cap: 1 to 2 gross monthly rents plus VAT" }),
  single({ id: "bonus-check", name: "Bonus check", what: "Which programmes may be open to you, next window, official link", who: "The platform", price: "Free", priceEur: 0, marketFound: "Free in Austria; €39.99 to €49.99 per application (Germany only)" }),
  single({ id: "forms", name: "Help with grant or permit forms", what: "Not for sale until a lawyer confirms it may be offered", who: "Nobody yet", price: "Not for sale", priceEur: null, marketFound: "Permit help €905 to €1,800 (Vienna) plus the €218 state fee" }),
  single({ id: "rules", name: "Rules explained", what: "Short general explanations: flats, roommates, bonuses, permits", who: "Care4Students, free", price: "Free", priceEur: 0, marketFound: "Student union: free" }),
  single({ id: "legal-case", name: "An individual legal case", what: "Advice, letters, representation", who: "Student union today (free); a university partner once agreed (free); a partner lawyer when someone must act for you, billed by the lawyer", price: "Not ours", priceEur: null, marketFound: "Lawyer first talk €180 to €240 (Vienna, undated); tenant association €124.37 per year (Vienna, 2027 rate)" }),
  single({ id: "realtor-listing", name: "Realtor listing", what: "Publish flats and posts", who: "The platform", price: `First listing free, then ${realtorTiers[1].price} per further active listing`, priceEur: 39, marketFound: "€49.90 plus VAT per month for one listing (WG-Gesucht Pro, Germany)" }),
];

export const SERVICE_NOTES = [
  "No Klagenfurt or Graz price was found for any service.",
  "VAT is mixed in the sources.",
];

export const getService = (id: string) => [...packages, ...singleServices].find((s) => s.id === id);
