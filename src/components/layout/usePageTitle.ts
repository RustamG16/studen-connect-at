import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { common } from "@/i18n/en/common";
import { applyPageMeta } from "./pageMeta";

/** Tab title, plus what search engines read about the current route (see pageMeta). One call per page. */
export function usePageTitle(title?: string) {
  const { pathname } = useLocation();
  useEffect(() => {
    const fullTitle = title ? `${title} | ${common.brand}` : common.brand;
    document.title = fullTitle;
    return applyPageMeta(pathname, title, fullTitle);
  }, [pathname, title]);
}
