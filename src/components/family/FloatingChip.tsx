import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

/**
 * A small product card that floats over a scene. Position it with `className`; `depth` is how far (px) it follows the
 * mouse. Motion comes from useSceneMotion on the scene root; without it the chip simply stands still.
 */
export default function FloatingChip({ to, depth = 14, className, children }: { to: string; depth?: number; className?: string; children: ReactNode }) {
  return (
    <div data-depth={depth} className={cn("absolute z-10", className)}>
      <div data-drift>
        <Link to={to} className="block rounded-2xl bg-white p-2.5 text-ink shadow-card-hover transition-transform duration-200 hover:scale-[1.04] active:scale-[0.98] md:p-3">
          {children}
        </Link>
      </div>
    </div>
  );
}
