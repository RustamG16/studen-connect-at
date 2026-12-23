import { useEffect } from "react";
import { common } from "@/i18n/en/common";

export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${common.brand}` : common.brand;
  }, [title]);
}
