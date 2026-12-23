import { cn } from "@/lib/utils";

/** One slim status bar for a page-wide note, so the note is said once. */
export default function StatusNote({ children, className }: { children: string; className?: string }) {
  return (
    <div role="note" className={cn("surface-card flex items-center gap-3 rounded-3xl px-4 py-2.5 text-sm font-semibold md:rounded-full", className)}>
      <span aria-hidden className="h-2.5 w-2.5 shrink-0 rounded-full bg-warm ring-4 ring-warm/30" />
      <span className="min-w-0">{children}</span>
    </div>
  );
}
