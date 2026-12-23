import { forwardRef, type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const tones = {
  canvas: "bg-background",
  surface: "bg-surface",
  accent: "bg-accent",
  warm: "bg-warm text-ink",
  depth: "on-dark bg-depth text-white [&_h1]:text-white [&_h2]:text-white [&_h3]:text-white",
};

interface SectionShellProps extends HTMLAttributes<HTMLElement> {
  tone?: keyof typeof tones;
  /** Rounded top that slides over the section above. */
  stacked?: boolean;
  /** false: no inner 1200 px column. */
  contained?: boolean;
}

const SectionShell = forwardRef<HTMLElement, SectionShellProps>(
  ({ tone = "canvas", stacked, contained = true, className, children, ...props }, ref) => (
    <section ref={ref} className={cn("section-y relative", tones[tone], stacked && "rounded-stack-top z-10 -mt-8", className)} {...props}>
      {contained ? <div className="page-shell">{children}</div> : children}
    </section>
  ),
);
SectionShell.displayName = "SectionShell";

export default SectionShell;
