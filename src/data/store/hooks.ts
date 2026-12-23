import { useCallback, useEffect, useRef, useState, type DependencyList } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { store, STORE_CHANGED, type DataStore } from "./index";

export function useStore(): DataStore {
  return store;
}

/**
 * Loads from the store and reloads after any write, or when the signed-in user or `deps` change.
 *   const { data: flats, loading } = useStoreQuery((s) => s.flats.list(filters), [filters.city]);
 */
export function useStoreQuery<T>(query: (s: DataStore) => Promise<T>, deps: DependencyList = []) {
  const { user } = useAuth();
  const [data, setData] = useState<T | undefined>(undefined);
  const [error, setError] = useState<Error | null>(null);
  const [loading, setLoading] = useState(true);
  const queryRef = useRef(query);
  queryRef.current = query;
  const run = useRef(0);

  const reload = useCallback(() => {
    const id = ++run.current;
    queryRef.current(store).then(
      (value) => {
        if (id !== run.current) return;
        setData(value);
        setError(null);
        setLoading(false);
      },
      (problem: Error) => {
        if (id !== run.current) return;
        setError(problem);
        setLoading(false);
      },
    );
  }, []);

  useEffect(() => {
    reload();
    window.addEventListener(STORE_CHANGED, reload);
    return () => window.removeEventListener(STORE_CHANGED, reload);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reload, user?.id, ...deps]);

  return { data, loading, error, reload };
}
