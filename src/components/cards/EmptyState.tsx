import type { ReactNode } from "react";
import { Mascot, type MascotPose } from "@/components/family/Mascot";
import { cn } from "@/lib/utils";

/** Nothing here yet: Libi, one line and the buttons that fill it. */
export default function EmptyState({ title, text, pose = "peek", children, className }: { title: string; text?: string; pose?: MascotPose; children?: ReactNode; className?: string }) {
  /* Peek and portrait are cut off at the bottom: they sit on the card's lower edge, with no gap under them. */
  const onEdge = pose === "peek" || pose === "portrait";
  return (
    <div className={cn("surface-card flex flex-col items-center gap-3 px-6 py-10 text-center", className, onEdge && "pb-0")}>
      <Mascot pose={pose} size={160} className={onEdge ? "order-last mt-2" : undefined} />
      <h2 className="type-subtitle">{title}</h2>
      {text && <p className="max-w-md text-ink-2">{text}</p>}
      {children && <div className="mt-2 flex flex-wrap justify-center gap-3">{children}</div>}
    </div>
  );
}
