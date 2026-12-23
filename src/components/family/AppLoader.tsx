import { common } from "@/i18n/en/common";
import { useEffect, useState, type ReactNode } from "react";
import FamilyLoader from "./FamilyLoader";

const SHOW_MS = 1400;

/** Shows the family loader for 1.4 s on a full page load. */
export default function AppLoader({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = window.setTimeout(() => setLoading(false), SHOW_MS);
    return () => window.clearTimeout(t);
  }, []);
  return loading ? <FamilyLoader name={common.brand} /> : <>{children}</>;
}
