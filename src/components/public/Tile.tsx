import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Hover lift for a card. Never on the element GSAP reveals: the two would fight over transform. */
export const LIFT = "transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:shadow-card-hover motion-safe:hover:-translate-y-1";

/** A bento cell: the outer box takes the grid place and the scroll reveal, the inner one the look and the lift. */
export default function Tile({ as: Tag = "div", span, className, children }: { as?: "div" | "li"; span?: string; className?: string; children: ReactNode }) {
  return (
    <Tag data-reveal className={cn("flex", span)}>
      <div className={cn("group relative flex w-full flex-col overflow-hidden rounded-[2rem] p-6 md:p-8", LIFT, className)}>{children}</div>
    </Tag>
  );
}
