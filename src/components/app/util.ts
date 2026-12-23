import { toast } from "sonner";
import { isDemo } from "@/data/store";
import { common } from "@/i18n/en/common";

export const savedMessage = () => toast.success(isDemo ? common.demo.saved : common.demo.savedRemote);
export const failed = () => toast.error(common.auth.intentFailed);
export const inputClass = "mt-1 block min-h-11 w-full rounded-xl border border-input bg-surface px-3 py-2 text-base font-normal text-ink";
export const chipClass = (on: boolean) =>
  `min-h-10 shrink-0 rounded-full border px-4 text-sm font-semibold transition-colors active:scale-[0.97] ${
    on ? "border-depth bg-depth text-white" : "border-line bg-surface text-ink hover:border-ink/40"
  }`;
