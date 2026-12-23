import { store } from "@/data/store";

/** Ticks a step of the roommate search when the app itself saw it happen. Does nothing without that tracker. */
export async function trackRoommateStep(stepId: "swipe" | "match" | "group" | "flats") {
  try {
    const tracker = (await store.trackers.list()).find((t) => t.kind === "roommate-search");
    const step = tracker?.steps.find((s) => s.id === stepId);
    if (tracker && step && !step.doneAt) await store.trackers.tick(tracker.id, stepId);
  } catch {
    // The tracker is a convenience: the action itself already worked.
  }
}
