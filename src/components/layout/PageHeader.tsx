import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Title block for inner pages (public and app). The h1 carries data-split for useHeroEntrance. */
export default function PageHeader({ title, lead, actions, aside, className }: { title: ReactNode; lead?: ReactNode; actions?: ReactNode; aside?: ReactNode; className?: string }) {
  return (
    <header className={cn("flex flex-wrap items-end justify-between gap-6 pb-8", className)}>
      <div className="max-w-2xl">
        <h1 data-split className="type-page">{title}</h1>
        {lead && <p data-hero-fade className="type-lead mt-3 text-ink-2">{lead}</p>}
        {actions && <div data-hero-fade className="mt-5 flex flex-wrap gap-3">{actions}</div>}
      </div>
      {aside}
    </header>
  );
}
