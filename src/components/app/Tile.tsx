import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import type { LucideIcon } from "lucide-react";
import PoseSwap from "@/components/family/PoseSwap";
import type { MascotPose } from "@/components/family/Mascot";
import { cn } from "@/lib/utils";

const tileTones = {
  sun: "ground-sun",
  lagoon: "ground-lagoon",
  surface: "bg-surface",
  teal: "bg-primary",
  warm: "bg-warm",
  depth: "on-dark bg-depth text-white",
};

interface TileProps {
  to: string;
  title: string;
  text?: string;
  action: string;
  tone?: keyof typeof tileTones;
  /** An icon in the corner. The page hero already has Libi, so app pages use this. */
  icon?: LucideIcon;
  /** Libi at rest and on hover or focus. Public pages only. */
  poses?: [MascotPose, MascotPose];
  className?: string;
}

/** One way in: the whole card is the link. It lifts and Libi changes pose. */
export default function Tile({ to, title, text, action, tone = "surface", icon: Icon, poses, className }: TileProps) {
  const id = `tile-${to.replace(/\W/g, "")}-${tone}`;
  const dark = tone === "depth";
  return (
    <div data-reveal className={cn("flex min-w-0", className)}>
      <Link
        to={to}
        aria-labelledby={`${id}-title ${id}-action`}
        className="group flex w-full rounded-[2rem] transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.99] motion-safe:hover:-translate-y-1"
      >
        <span className={cn("relative flex w-full flex-col items-start overflow-hidden rounded-[2rem] p-5 shadow-card group-hover:shadow-card-hover md:p-6", tileTones[tone])}>
          <h2 id={`${id}-title`} className={cn("type-subtitle", dark && "text-white", (poses || Icon) && "pr-20")}>{title}</h2>
          {text && <p className={cn("mt-2", dark ? "text-white/85" : "text-ink", poses && "pr-20 3xl:pr-32", Icon && "pr-20")}>{text}</p>}
          <span className="mt-auto pt-4">
            <span id={`${id}-action`} className={cn("inline-flex min-h-10 items-center rounded-full px-5 text-sm font-bold", dark ? "bg-warm text-ink" : "bg-ink text-white")}>{action}</span>
          </span>
          {Icon && (
            <span aria-hidden className={cn("absolute right-5 top-5 flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-300 motion-safe:group-hover:-rotate-6 motion-safe:group-hover:scale-110", dark ? "bg-white/15 text-warm" : "bg-white/70 text-depth")}>
              <Icon className="h-7 w-7" />
            </span>
          )}
          {poses && <PoseSwap rest={poses[0]} active={poses[1]} size={200} className="absolute bottom-2 right-2 h-28 w-20 3xl:h-44 3xl:w-32" />}
        </span>
      </Link>
    </div>
  );
}

/** Work on the left, useful side cards on the right, so a page with two items still fills a wide screen. */
export function Split({ children, aside, className }: { children: ReactNode; aside: ReactNode; className?: string }) {
  return (
    <div className={cn("grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(19rem,24rem)] xl:gap-6", className)}>
      <div className="min-w-0 space-y-4">{children}</div>
      <aside className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">{aside}</aside>
    </div>
  );
}
