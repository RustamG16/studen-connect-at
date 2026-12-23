/**
 * Who pays for Care4Students: every tier and price in one place (.olympus/MONETIZATION.md).
 * All prices are proposals, the owner decides. Nothing is charged; a lawyer confirms before anything is.
 */
export interface Reference {
  text: string;
  place: string;
  /** How old the figure is. */
  age: string;
}
export interface Price {
  price: string;
  proposal: true;
  reference: Reference;
}

const listingReference: Reference = { text: "WG-Gesucht Pro from €49.90 plus VAT per month for 1 listing", place: "Germany", age: "undated, checked 23 Dec 2026" };

export const realtorTiers: (Price & { id: "free" | "pro" | "agency"; name: string })[] = [
  { id: "free", name: "Free", price: "€0", proposal: true, reference: listingReference },
  { id: "pro", name: "Pro", price: "€39 per month", proposal: true, reference: listingReference },
  { id: "agency", name: "Agency", price: "€99 per month", proposal: true, reference: listingReference },
];

export const boost: Price & { days: number } = {
  price: "€19",
  days: 7,
  proposal: true,
  reference: { text: "WG-Gesucht listing boost from €35.58", place: "Germany", age: "undated, checked 23 Dec 2026" },
};

export const university: Price & { pilot: string; otherReferences: Reference[] } = {
  pilot: "Free pilot for one semester",
  price: "€6,000 per year",
  proposal: true,
  reference: { text: "A school subscription for a student housing platform, about €3,000 to €4,500 (period not stated)", place: "France", age: "2015" },
  otherReferences: [
    { text: "A housing platform for universities, €2,000 to €5,000 per year", place: "not stated", age: "2015" },
    { text: "A university recruitment tool, £41,441 for 10 months (another kind of product)", place: "United Kingdom", age: "2024" },
  ],
};

/** No partner has a written offer yet, so no offer is shown anywhere. */
export const partnerOffers: { id: string; title: string; text: string; url: string }[] = [];

export const referenceLine = (r: Reference) => `${r.text} (${r.place}, ${r.age}).`;
