import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import type { Role } from "@/data/types";
import { common } from "@/i18n/en/common";
import { cn } from "@/lib/utils";

/** Test mode only: "View as: Student / Realtor". */
export default function RoleSwitch({ dark, showLabel, onSwitch, className }: { dark?: boolean; showLabel?: boolean; onSwitch?: () => void; className?: string }) {
  const { role, setRole } = useAuth();
  const navigate = useNavigate();
  const pick = (next: Role) => {
    setRole(next);
    onSwitch?.();
    navigate(next === "realtor" ? "/realtor" : "/dashboard");
  };
  return (
    <div role="group" aria-label={common.nav.viewAs} className={cn("flex items-center gap-2 text-xs font-semibold", dark ? "text-white/80" : "text-ink-2", className)}>
      <span aria-hidden className={cn("whitespace-nowrap", !showLabel && "sr-only")}>{common.nav.viewAs}</span>
      <span className={cn("flex rounded-full p-0.5", dark ? "bg-white/15" : "bg-ink/10")}>
        {(["student", "realtor"] as const).map((r) => (
          <button
            key={r}
            type="button"
            aria-pressed={role === r}
            onClick={() => pick(r)}
            className={cn("min-h-8 rounded-full px-2.5 transition-colors", role === r ? "bg-white text-ink shadow-card" : dark ? "hover:text-white" : "hover:text-ink")}
          >
            {common.nav[r]}
          </button>
        ))}
      </span>
    </div>
  );
}
