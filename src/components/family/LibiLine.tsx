import { cn } from "@/lib/utils";
import { Mascot } from "./Mascot";

/** One short helper line from Libi. Never the only place for something important. */
export default function LibiLine({ children, face = true, className }: { children: string; /** false: Libi is already next to it. */ face?: boolean; className?: string }) {
  return (
    <p className={cn("inline-flex max-w-full items-center gap-2 text-left text-sm font-semibold text-ink", className)}>
      {face && <Mascot pose="portrait" size={40} className="w-9 shrink-0" />}
      <span className="rounded-2xl bg-warm/25 px-3 py-1.5">{children}</span>
    </p>
  );
}
