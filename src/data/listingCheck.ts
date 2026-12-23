import type { FlatInput } from "./types";

export type ListingIssue = { kind: "discrimination" | "gender" | "fee"; match: string } | { kind: "energy" };

/* Wording examples from FACTS.md (equal treatment law and commission ban). A screen, not a legal check. */
const DISCRIMINATION = /\b(no foreigners|foreigners not|austrians only|only austrians|perfect german|native germans?|no children|no kids|keine ausländer|nur österreicher|keine kinder)\b/i;
/* Gender alone gets its own message: some shared flats may ask for it, but this site cannot check that. */
const GENDER = /\b((only|just)( for)?( a| an)? (women|woman|men|man|girls?|boys?|females?|males?|ladies|lady|gentlemen)|(women|woman|men|girls?|boys?|females?|males?|ladies|gentlemen)[- ]only|(female|male) (flatmates?|roommates?|tenants?|students?) (only|wanted|preferred)|nur (für )?(frauen|männer|studentinnen|damen|herren))(?![\wäöüß])/i;
const FEE = /\b(finder'?s? fee|reservation fee|commission|provision|ablöse|unlock fee|booking fee)\b/i;

export function checkListingText(text: string): ListingIssue[] {
  const issues: ListingIssue[] = [];
  const discrimination = text.match(DISCRIMINATION);
  if (discrimination) issues.push({ kind: "discrimination", match: discrimination[0] });
  const gender = text.match(GENDER);
  if (gender) issues.push({ kind: "gender", match: gender[0] });
  // "no commission" / "commission-free" is allowed wording.
  const fee = text.replace(/\b(no|without)\s+(commission|provision)\b|commission[- ]free|provisionsfrei/gi, "").match(FEE);
  if (fee) issues.push({ kind: "fee", match: fee[0] });
  return issues;
}

/** HWB, EEB and the energy class; older certificates: HWB and fGEE; or one exemption (WKO, FACTS.md). */
export function hasEnergyInfo(flat: Pick<FlatInput, "hwb" | "eeb" | "fgee" | "energyClass" | "energyExemption">): boolean {
  if (flat.energyExemption) return true;
  return flat.hwb != null && ((flat.eeb != null && !!flat.energyClass) || flat.fgee != null);
}

export function checkListing(flat: FlatInput): ListingIssue[] {
  const issues = checkListingText([flat.title, flat.description, ...flat.features].join(" \n "));
  if (!hasEnergyInfo(flat)) issues.push({ kind: "energy" });
  return issues;
}
