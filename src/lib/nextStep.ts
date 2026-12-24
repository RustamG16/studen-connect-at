/**
 * The one place that says what comes next. It reads the real state (profile, matches, group, shared contacts,
 * saved flats, ticked steps) and skips steps that are already true or cannot be done yet.
 */
import type { DataStore } from "@/data/store/api";
import { roommateTracker } from "@/data/trackers";
import type { MatchView, RoommateProfile, Tracker, TrackerStep } from "@/data/types";
import { appText } from "@/i18n/en/app";
import { doneInChecklist } from "@/lib/sharedTicks";

const t = appText.next;

export interface StepState {
  profile: RoommateProfile | null;
  matches: MatchView[];
  /** Group members besides you. */
  others: number;
  groupFlats: number;
  saved: number;
  /** Profiles still waiting in the deck. */
  deckLeft: number;
  /** Ticks of the checklist: some are the same thing as a bonus step. */
  checklist: Record<string, boolean>;
}

export async function loadStepState(s: DataStore): Promise<StepState> {
  const [profile, matches, group, saved, checklist] = await Promise.all([s.profiles.mine(), s.matches.list(), s.groups.mine(), s.saved.list(), s.checklist.all()]);
  const deck = profile ? await s.deck.list({ city: profile.city }) : [];
  return {
    profile,
    matches,
    others: group ? group.members.length - 1 : 0,
    groupFlats: group?.group.flatIds.length ?? 0,
    saved: saved.length,
    deckLeft: deck.length,
    checklist,
  };
}

export interface StepView extends TrackerStep {
  done: boolean;
  /** Can the student do it now. */
  possible: boolean;
  /** Decided by what is true on the site, so it cannot be ticked or unticked by hand. */
  locked: boolean;
  /** Why it is done without a date, or why it has to wait. */
  note?: string;
}

export interface NextStep {
  /** Missing for a hint that is not a step of a list. */
  id?: string;
  label: string;
  text?: string;
  action?: TrackerStep["action"];
  canMark: boolean;
}

export interface AreaView {
  steps: StepView[];
  done: number;
  next: NextStep | null;
}

function roommateStep(step: TrackerStep, s: StepState): StepView {
  const ticked = !!step.doneAt;
  const inGroup = s.others > 0;
  const view = (done: boolean, possible: boolean, locked: boolean, note?: string, patch?: Partial<TrackerStep>): StepView => ({ ...step, ...patch, done, possible, locked, note });
  switch (step.id) {
    case "profile": {
      const done = !!s.profile;
      return view(done, true, true, done && !ticked ? t.trueNow : undefined);
    }
    case "swipe": {
      const done = ticked || s.matches.length > 0 || inGroup;
      return view(done, !!s.profile && s.deckLeft > 0, true, done && !ticked ? t.trueNow : undefined);
    }
    case "match": {
      const possible = s.matches.some((m) => m.profile.contact);
      return view(ticked, possible, !ticked && !possible, !ticked && !possible ? t.noContactYet : undefined, { label: t.sayHello });
    }
    case "group":
      return view(inGroup, s.matches.length > 0, true, inGroup ? (ticked ? undefined : t.trueNow) : s.matches.length ? t.addFromMatches : t.needsMatch, {
        action: { label: t.seeMatches, to: "/dashboard/roommates/matches" },
      });
    case "flats": {
      const looking = inGroup && s.groupFlats > 0;
      const done = looking || (ticked && (inGroup || !step.tickedByApp));
      return view(done, inGroup, !ticked && (looking || !inGroup), looking && !ticked ? t.trueNow : !done && !inGroup ? t.needsGroup : undefined);
    }
    default:
      return view(ticked, true, false);
  }
}

function flatStep(step: TrackerStep, s: StepState): StepView {
  const ticked = !!step.doneAt;
  const truth = s.saved > 0 && (step.id === "browse" || step.id === "save");
  const action =
    step.id === "contact" && !s.saved ? { label: t.browseFlats, to: "/flats" } : step.action;
  return { ...step, action, done: ticked || truth, possible: true, locked: truth && !ticked, note: truth && !ticked ? t.trueNow : undefined };
}

export function viewTracker(tracker: Pick<Tracker, "kind" | "steps"> & { refId?: string }, s: StepState): AreaView {
  const steps = tracker.steps.map((step): StepView => {
    if (tracker.kind === "roommate-search") return roommateStep(step, s);
    if (tracker.kind === "flat-search") return flatStep(step, s);
    return { ...step, done: !!step.doneAt || doneInChecklist(tracker, step.id, s.checklist), possible: true, locked: false };
  });
  const open = steps.find((x) => !x.done && x.possible);
  let next: NextStep | null = open ? { id: open.id, label: open.label, action: open.action, canMark: !open.locked } : null;
  /* Without a group and with nothing else to do, the search itself goes on. */
  if (!next && tracker.kind === "roommate-search" && s.profile && !s.others) {
    next = s.deckLeft
      ? { label: t.keepLooking, text: t.keepLookingText, action: { label: t.openDeck, to: "/dashboard/roommates" }, canMark: false }
      : { label: t.changeCity, text: t.changeCityText, action: { label: t.changeCityAction, to: "/dashboard/roommates/profile?step=5" }, canMark: false };
  }
  return { steps, done: steps.filter((x) => x.done).length, next };
}

/** The roommate area even before there is a list for it. */
export function roommateView(tracker: Tracker | undefined, s: StepState): AreaView {
  const blank = roommateTracker();
  return viewTracker(tracker ?? { kind: blank.kind, steps: blank.steps.map((x) => ({ ...x, doneAt: null })) }, s);
}

/** The one step on the main card: a list already started wins, then any open one, then what the account is missing. */
export function mainStep(trackers: Tracker[], s: StepState): NextStep & { from?: Tracker } {
  const open = trackers.map((tracker) => ({ tracker, view: viewTracker(tracker, s) })).filter((x) => x.view.next);
  const chosen = open.find((x) => x.view.done > 0) ?? open[0];
  if (chosen) return { ...chosen.view.next!, from: chosen.tracker };
  const roommates = roommateView(trackers.find((x) => x.kind === "roommate-search"), s).next;
  if (roommates) return { ...roommates, canMark: false };
  if (s.saved) return { label: t.saved, text: t.savedText, action: { label: t.openSaved, to: "/dashboard/flats" }, canMark: false };
  return { label: t.flats, text: t.flatsText, action: { label: t.browseFlats, to: "/flats" }, canMark: false };
}
