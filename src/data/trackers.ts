/** Ready-made tracker cards. Feed the result to store.trackers.add (it never adds the same item twice). Texts: common.trackers. */
import { common } from "@/i18n/en/common";
import { getBonus } from "./bonuses";
import { getService } from "./services";
import type { NewTracker } from "./types";

const t = common.trackers;

/** One step; `to` is where its button goes. */
const step = (id: string, text: { label: string; action?: string }, to?: string): NewTracker["steps"][number] => ({
  id,
  label: text.label,
  ...(to && text.action ? { action: { label: text.action, to } } : {}),
});

export function trackerFromBonus(bonusId: string): NewTracker | null {
  const bonus = getBonus(bonusId);
  if (!bonus) return null;
  return {
    kind: "bonus",
    refId: bonus.id,
    title: bonus.name,
    officialUrl: bonus.officialUrl,
    steps: bonus.steps.map((s) => ({ ...s, action: { label: common.tracker.official, href: bonus.officialUrl } })),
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
      step("ask", t.service.ask, "/services"),
      step("date", t.service.date),
      step("call", t.service.call),
      step("plan", t.service.plan, "/dashboard/checklist"),
    ],
  };
}

export const flatSearchTracker = (): NewTracker => ({
  kind: "flat-search",
  refId: "default",
  title: t.flatSearch.title,
  steps: [
    step("browse", t.flatSearch.browse, "/flats"),
    step("save", t.flatSearch.save, "/flats"),
    step("contact", t.flatSearch.contact, "/dashboard/flats"),
    step("view", t.flatSearch.view),
    step("sign", t.flatSearch.sign, "/legal-help"),
  ],
});

export const roommateTracker = (): NewTracker => ({
  kind: "roommate-search",
  refId: "default",
  title: t.roommateSearch.title,
  steps: [
    step("profile", t.roommateSearch.profile, "/dashboard/roommates/profile"),
    step("swipe", t.roommateSearch.swipe, "/dashboard/roommates"),
    step("match", t.roommateSearch.match, "/dashboard/roommates/matches"),
    step("group", t.roommateSearch.group, "/dashboard/roommates/group"),
    step("flats", t.roommateSearch.flats, "/dashboard/roommates/group"),
  ],
});
