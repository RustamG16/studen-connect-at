import { common } from "@/i18n/en/common";
import { cn } from "@/lib/utils";

const labels = { flat: common.labels.exampleFlat, profile: common.labels.exampleProfile, post: common.labels.examplePost };

/** Required on every sample flat, person and post. */
export default function ExampleBadge({ kind, className }: { kind?: keyof typeof labels; className?: string }) {
  return (
    <span className={cn("inline-flex items-center rounded-full border border-ink/25 bg-white/95 px-2.5 py-0.5 text-xs font-bold text-ink", className)}>
      {kind ? labels[kind] : common.labels.example}
    </span>
  );
}
