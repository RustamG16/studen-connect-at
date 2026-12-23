/** What a signed-out visitor wanted, kept through sign-up and done right after. */
import type { DataStore } from "@/data/store/api";
import { trackerFromBonus, trackerFromService } from "@/data/trackers";

export type Intent =
  | { type: "add-bonus"; id: string }
  | { type: "add-service"; id: string }
  | { type: "save-flat"; id: string }
  | { type: "group-flat"; id: string };

const INTENT = "c4s.v2.intent";
const RETURN = "c4s.v2.returnTo";

const get = (key: string) => {
  try {
    return window.sessionStorage.getItem(key);
  } catch {
    return null;
  }
};
const set = (key: string, value: string | null) => {
  try {
    if (value === null) window.sessionStorage.removeItem(key);
    else window.sessionStorage.setItem(key, value);
  } catch {
    // Without session storage the router state still carries the return path.
  }
};

export const saveReturnTo = (path: string) => set(RETURN, path);
export const readReturnTo = () => get(RETURN);
export const savePending = (intent: Intent | undefined, returnTo: string) => {
  set(RETURN, returnTo);
  set(INTENT, intent ? JSON.stringify(intent) : null);
};
export const takePending = (): Intent | null => {
  const raw = get(INTENT);
  set(INTENT, null);
  set(RETURN, null);
  try {
    return raw ? (JSON.parse(raw) as Intent) : null;
  } catch {
    return null;
  }
};
export const clearPending = () => {
  set(INTENT, null);
  set(RETURN, null);
};

export async function runIntent(store: DataStore, intent: Intent): Promise<void> {
  switch (intent.type) {
    case "add-bonus": {
      const tracker = trackerFromBonus(intent.id);
      if (tracker) await store.trackers.add(tracker);
      return;
    }
    case "add-service": {
      await store.services.add(intent.id);
      const tracker = trackerFromService(intent.id);
      if (tracker) await store.trackers.add(tracker);
      return;
    }
    case "save-flat":
      if (!(await store.saved.list()).includes(intent.id)) await store.saved.toggle(intent.id);
      return;
    case "group-flat":
      await store.groups.addFlat(intent.id);
  }
}
