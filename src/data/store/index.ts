/** Pick the adapter once, and tell the app when something was written so lists can reload. */
import type { DataStore } from "./api";
import { localStore } from "./localStore";
import { supabase } from "./supabaseClient";
import { supabaseStore } from "./supabaseStore";

export * from "./api";
export { ListingError, isBoosted, monthlyTotal } from "./shared";

/** True without Supabase keys: everything is "saved on this device (demo)". */
export const isDemo = !supabase;

export const STORE_CHANGED = "c4s:store-changed";
export const notifyStoreChanged = () => window.dispatchEvent(new Event(STORE_CHANGED));

const READS = new Set(["list", "get", "mine", "all"]);

function announceWrites(source: DataStore): DataStore {
  return Object.fromEntries(
    Object.entries(source).map(([group, methods]) => [
      group,
      Object.fromEntries(
        Object.entries(methods as Record<string, (...args: unknown[]) => Promise<unknown>>).map(([name, method]) => [
          name,
          READS.has(name)
            ? method.bind(methods)
            : async (...args: unknown[]) => {
                const result = await method.apply(methods, args);
                notifyStoreChanged();
                return result;
              },
        ]),
      ),
    ]),
  ) as unknown as DataStore;
}

export const store: DataStore = announceWrites(supabase ? supabaseStore : localStore);
