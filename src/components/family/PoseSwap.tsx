import { cn } from "@/lib/utils";
import { Mascot, type MascotPose } from "./Mascot";

const move = "absolute inset-0 !h-full w-full object-contain object-bottom transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]";

/**
 * Libi changes pose when the surrounding `.group` (a card link or button) is hovered or focused by keyboard.
 * The box keeps its size from `className`, so nothing moves in the layout.
 */
export default function PoseSwap({ rest, active, className, size = 240 }: { rest: MascotPose; active: MascotPose; className?: string; size?: number }) {
  return (
    <span aria-hidden className={cn("pointer-events-none relative block", className)}>
      <Mascot pose={rest} size={size} className={cn(move, "group-hover:scale-95 group-hover:opacity-0 group-focus-visible:scale-95 group-focus-visible:opacity-0")} />
      <Mascot pose={active} size={size} className={cn(move, "origin-bottom scale-95 opacity-0 group-hover:scale-105 group-hover:opacity-100 group-focus-visible:scale-105 group-focus-visible:opacity-100")} />
    </span>
  );
}
