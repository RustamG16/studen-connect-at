/**
 * One tick for two lists: a step of a bonus tracker and the checklist entry that means the same thing (`doc` in
 * data/bonuses.ts). Writing changes both. Reading takes a step or entry as done when either list has it, so older
 * ticks and a programme added later match too.
 */
import { getBonus } from "@/data/bonuses";
import { store } from "@/data/store";
import type { Tracker } from "@/data/types";

type Ref = Pick<Tracker, "kind"> & { refId?: string };

const docOf = (tracker: Ref, stepId: string) =>
  tracker.kind === "bonus" && tracker.refId ? getBonus(tracker.refId)?.steps.find((s) => s.id === stepId)?.doc : undefined;

/** Ticked in the checklist, for a tracker step that has a twin there. */
export const doneInChecklist = (tracker: Ref, stepId: string, checklist: Record<string, boolean>) => {
  const doc = docOf(tracker, stepId);
  return !!doc && !!checklist[doc];
};

/** The checklist with the ticks made in the trackers added. */
export function withTrackerTicks(checklist: Record<string, boolean>, trackers: Tracker[]): Record<string, boolean> {
  const all = { ...checklist };
  for (const tracker of trackers)
    for (const step of tracker.steps) {
      const doc = step.doneAt && docOf(tracker, step.id);
      if (doc) all[doc] = true;
    }
  return all;
}

/** Ticks or unticks a tracker step, and its checklist entry if it has one. */
export async function setStep(tracker: Tracker, stepId: string, done: boolean) {
  await (done ? store.trackers.tick(tracker.id, stepId) : store.trackers.untick(tracker.id, stepId));
  const doc = docOf(tracker, stepId);
  if (doc) await store.checklist.set(doc, done);
}

/** Ticks or unticks a checklist entry, and its step in the tracker of that programme if there is one. */
export async function setDocument(bonusId: string, docId: string, done: boolean) {
  await store.checklist.set(docId, done);
  const tracker = (await store.trackers.list()).find((x) => x.kind === "bonus" && x.refId === bonusId);
  const step = tracker?.steps.find((s) => docOf(tracker, s.id) === docId);
  if (tracker && step && !!step.doneAt !== done) await (done ? store.trackers.tick(tracker.id, step.id) : store.trackers.untick(tracker.id, step.id));
}
