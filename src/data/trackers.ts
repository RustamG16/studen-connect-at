/** Ready-made tracker cards. Feed the result to store.trackers.add (it never adds the same item twice). */
import { getBonus } from "./bonuses";
import { getService } from "./services";
import type { NewTracker } from "./types";

export function trackerFromBonus(bonusId: string): NewTracker | null {
  const bonus = getBonus(bonusId);
  if (!bonus) return null;
  return {
    kind: "bonus",
    refId: bonus.id,
    title: bonus.name,
    officialUrl: bonus.officialUrl,
    steps: bonus.steps.map((step) => ({ ...step, action: { label: "Official page", href: bonus.officialUrl } })),
  };
}

export function trackerFromService(serviceId: string): NewTracker | null {
  const service = getService(serviceId);
  if (!service) return null;
  return {
    kind: "service",
    refId: service.id,
    title: service.name,
    steps: [
      { id: "ask", label: "Send your request from your email app", action: { label: "Open services", to: "/services" } },
      { id: "date", label: "Agree a date for the call" },
      { id: "call", label: "Have the call" },
      { id: "plan", label: "Work through your plan", action: { label: "Open checklist", to: "/dashboard/checklist" } },
    ],
  };
}

export const flatSearchTracker = (): NewTracker => ({
  kind: "flat-search",
  refId: "default",
  title: "Flat search",
  steps: [
    { id: "browse", label: "Look through the flats", action: { label: "Open flats", to: "/flats" } },
    { id: "save", label: "Save the flats you like", action: { label: "Open flats", to: "/flats" } },
    { id: "contact", label: "Contact a realtor", action: { label: "My flats", to: "/dashboard/flats" } },
    { id: "view", label: "Visit the flat" },
    { id: "sign", label: "Read the contract before you sign", action: { label: "Get legal help", to: "/legal-help" } },
  ],
});

export const roommateTracker = (): NewTracker => ({
  kind: "roommate-search",
  refId: "default",
  title: "Roommate search",
  steps: [
    { id: "profile", label: "Create your profile", action: { label: "Edit profile", to: "/dashboard/roommates/profile" } },
    { id: "swipe", label: "Like or pass a few students", action: { label: "Start swiping", to: "/dashboard/roommates" } },
    { id: "match", label: "Say hello to a match", action: { label: "See matches", to: "/dashboard/roommates/matches" } },
    { id: "group", label: "Form a group", action: { label: "Open group", to: "/dashboard/roommates/group" } },
    { id: "flats", label: "Look at flats for your group", action: { label: "Open group", to: "/dashboard/roommates/group" } },
  ],
});
