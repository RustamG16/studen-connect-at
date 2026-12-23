import { CircleCheck, CircleHelp, CircleMinus } from "lucide-react";
import type { Openness } from "@/data/bonuses";
import { common } from "@/i18n/en/common";
import { cn } from "@/lib/utils";

const styles = {
  open: { icon: CircleCheck, className: "bg-primary/20 text-ink" },
  maybe: { icon: CircleHelp, className: "bg-warm/30 text-ink" },
  closed: { icon: CircleMinus, className: "bg-muted text-ink-2" },
};

export default function StatusBadge({ status, label, className }: { status: Openness; label?: string; className?: string }) {
  const { icon: Icon, className: tone } = styles[status];
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold", tone, className)}>
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden />
      {label ?? common.status[status]}
    </span>
  );
}
