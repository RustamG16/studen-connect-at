import { common } from "@/i18n/en/common";
import { useEffect, useState, type ReactNode } from "react";
import FamilyLoader from "./FamilyLoader";

const SHOW_MS = 1400;

const SEEN = "c4s-loader-seen";
const seen = () => {
  try {
    return !!window.sessionStorage.getItem(SEEN);
  } catch {
    return false;
  }
};

/** Shows the family loader for 1.4 s on the first page load in a tab, not on later reloads or new addresses. */
export default function AppLoader({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(() => !seen());
  useEffect(() => {
    if (!loading) return;
    const t = window.setTimeout(() => {
      try {
        window.sessionStorage.setItem(SEEN, "1");
      } catch {
        /* storage blocked: the loader just shows again next time */
      }
      setLoading(false);
    }, SHOW_MS);
    return () => window.clearTimeout(t);
  }, [loading]);
  return loading ? <FamilyLoader name={common.brand} /> : <>{children}</>;
}
