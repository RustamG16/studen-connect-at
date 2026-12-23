import type { ReactNode } from "react";
import LibiLine from "@/components/family/LibiLine";
import { Mascot, type MascotPose } from "@/components/family/Mascot";
import { asset } from "@/lib/asset";
import { useHeroEntrance } from "@/lib/motion";
import { cn } from "@/lib/utils";

const tones = {
  sun: "ground-sun",
  lagoon: "ground-lagoon",
  surface: "bg-surface shadow-card",
  teal: "bg-primary",
};

interface AppHeroProps {
  title: ReactNode;
  lead?: ReactNode;
  libi?: string;
  actions?: ReactNode;
  pose: MascotPose;
  tone?: keyof typeof tones;
  /** A backdrop from public/scenes, shown on the right from desktop width. */
  scene?: "student-room" | "old-town" | "desk-window";
  /** Low hero for pages where the work must fit the screen. */
  compact?: boolean;
  className?: string;
}

/** The page hero: title block on a toned panel, Libi on its lower edge. */
export default function AppHero({ title, lead, libi, actions, pose, tone = "sun", scene, compact, className }: AppHeroProps) {
  const ref = useHeroEntrance<HTMLElement>();
  return (
    <header ref={ref} className={cn("relative isolate mb-5 flex overflow-hidden rounded-[2rem] md:mb-6", tones[tone], className)}>
      {scene && (
        <img
          src={asset(`/scenes/${scene}-1200.webp`)}
          srcSet={`${asset(`/scenes/${scene}-1200.webp`)} 1200w, ${asset(`/scenes/${scene}-2400.webp`)} 2400w`}
          sizes="50vw"
          alt=""
          className="absolute inset-y-0 right-0 -z-10 hidden h-full w-1/2 object-cover [mask-image:linear-gradient(to_right,transparent,#000_55%)] lg:block"
        />
      )}
      <div className={cn("min-w-0 flex-1 self-center", compact ? "p-4 md:px-7 md:py-5" : "p-5 md:p-8 3xl:p-10")}>
        <h1 data-hero-fade className={compact ? "type-title" : "type-page"}>{title}</h1>
        {lead && <p data-hero-fade className={cn("type-lead mt-2 max-w-xl text-ink", compact && "[@media(max-height:700px)]:hidden")}>{lead}</p>}
        {libi && <div data-hero-fade className="mt-3"><LibiLine face={false}>{libi}</LibiLine></div>}
        {actions && <div data-hero-fade className="mt-4 flex flex-wrap gap-3 md:mt-5">{actions}</div>}
      </div>
      <span data-hero-fade className="flex shrink-0 items-end self-end pr-2 pt-3 md:pr-8 3xl:pr-16">
        <Mascot pose={pose} size={320} priority className={compact ? "w-16 sm:w-20 lg:w-24" : "w-20 sm:w-32 lg:w-44 3xl:w-56"} />
      </span>
    </header>
  );
}
