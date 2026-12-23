/** Logic both adapters share. */
import type { Flat, GroupView, Group, RoommateProfile } from "../types";
import type { DeckFilters, FlatFilters } from "./api";
import { checkListing, checkListingText, type ListingIssue } from "../listingCheck";
import type { FlatInput, PostInput } from "../types";

export const monthlyTotal = (flat: Pick<Flat, "rent" | "costs">) => flat.rent + flat.costs;

export const isBoosted = (flat: Pick<Flat, "boostedUntil">) => !!flat.boostedUntil && Date.parse(flat.boostedUntil) > Date.now();

export function filterFlats(flats: Flat[], f: FlatFilters = {}): Flat[] {
  const q = f.q?.trim().toLowerCase();
  const out = flats.filter(
    (flat) =>
      (!q || `${flat.title} ${flat.district ?? ""} ${flat.city} ${flat.description}`.toLowerCase().includes(q)) &&
      (!f.city || flat.city === f.city) &&
      (f.maxTotal == null || monthlyTotal(flat) <= f.maxTotal) &&
      (f.rooms == null || flat.rooms >= f.rooms) &&
      (!f.moveInBy || flat.availableFrom <= f.moveInBy) &&
      (!f.firstHere || flat.firstHere) &&
      (!f.ownerId || flat.ownerId === f.ownerId),
  );
  if (f.sort === "rent-asc") return out.sort((a, b) => monthlyTotal(a) - monthlyTotal(b));
  if (f.sort === "rent-desc") return out.sort((a, b) => monthlyTotal(b) - monthlyTotal(a));
  /* The site's own order, explained under "How we sort": Sponsored, then "First here", then newest. */
  return out.sort(
    (a, b) => Number(isBoosted(b)) - Number(isBoosted(a)) || Number(b.firstHere) - Number(a.firstHere) || b.createdAt.localeCompare(a.createdAt),
  );
}

/** A contact is for matches only: everything that is not a match gets the profile without it. */
export function withoutContact({ contact: _contact, ...profile }: RoommateProfile): RoommateProfile {
  return profile;
}

export function filterDeck(profiles: RoommateProfile[], f: DeckFilters = {}): RoommateProfile[] {
  return profiles.filter(
    (p) =>
      !p.hidden &&
      p.isAdult &&
      (!f.city || p.city === f.city) &&
      (f.maxBudget == null || (p.budget ?? 0) <= f.maxBudget) &&
      (f.minBudget == null || (p.budget ?? 0) >= f.minBudget),
  );
}

export function groupView(group: Group, members: RoommateProfile[]): GroupView {
  return { group, members, totalBudget: members.reduce((sum, m) => sum + (m.budget ?? 0), 0), size: members.length };
}

export class ListingError extends Error {
  constructor(public issues: ListingIssue[]) {
    super("listing-rejected");
    this.name = "ListingError";
  }
}

export function assertListing(flat: FlatInput) {
  const issues = checkListing(flat);
  if (issues.length) throw new ListingError(issues);
}

export function assertPost(post: PostInput) {
  const issues = checkListingText(`${post.title}\n${post.body}`);
  if (issues.length) throw new ListingError(issues);
}

export const newId = (): string =>
  typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
