import type { ReactNode } from "react";
import LibiLine from "@/components/family/LibiLine";
import { Mascot, type MascotPose } from "@/components/family/Mascot";
import StatusNote from "@/components/family/StatusNote";
import { useSceneMotion } from "@/components/family/useSceneMotion";
import { asset } from "@/lib/asset";
import { useHeroEntrance } from "@/lib/motion";
import { cn } from "@/lib/utils";

export type Backdrop = "student-room" | "old-town" | "desk-window";

const grounds = { canvas: "bg-surface", primary: "bg-primary", warm: "bg-warm", lagoon: "ground-lagoon", sun: "ground-sun", depth: "bg-depth" };

interface SceneProps {
  pose: MascotPose;
  /** A photo behind Libi; without it a flat colour with two round shapes. */
  backdrop?: Backdrop;
  ground?: keyof typeof grounds;
  alt?: string;
  /** Small cards floating over the scene, placed by their own classes. They carry data-drift / data-depth. */
  chips?: ReactNode;
  className?: string;
}

/** Libi in a place of its own: a photo or a colour field, with shapes peeking out behind. */
export function LibiScene({ pose, backdrop, ground = "lagoon", alt, chips, className }: SceneProps) {
  const ref = useSceneMotion();
  return (
    <div ref={ref} className={cn("relative mx-auto h-72 w-full max-w-2xl sm:h-96 lg:h-[clamp(24rem,62svh,44rem)] lg:max-w-none", className)}>
      <span aria-hidden className="absolute -top-3 right-0 h-1/2 w-1/2 rounded-full bg-warm" />
      <span aria-hidden className="absolute -bottom-3 left-0 h-1/2 w-3/5 rounded-[3rem] bg-primary" />
      <div role={alt ? "img" : undefined} aria-label={alt} className={cn("absolute inset-3 overflow-hidden rounded-[2.5rem] shadow-card-hover md:inset-4", grounds[ground])}>
        {backdrop ? (
          <>
            <img
              src={asset(`/scenes/${backdrop}-1200.webp`)}
              srcSet={`${asset(`/scenes/${backdrop}-1200.webp`)} 1200w, ${asset(`/scenes/${backdrop}-2400.webp`)} 2400w`}
              sizes="(min-width: 1024px) 60vw, 180vw"
              width={1200}
              height={675}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
            />
            <span aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_40%_55%_at_50%_60%,rgba(255,255,255,0.7)_30%,rgba(255,255,255,0)_100%)]" />
          </>
        ) : (
          <>
            <span aria-hidden className="absolute -left-[10%] -top-[20%] aspect-square w-3/5 rounded-full bg-white/35" />
            <span aria-hidden className="absolute left-1/2 top-[12%] aspect-square h-[105%] -translate-x-1/2 rounded-full bg-white/45" />
          </>
        )}
        <span aria-hidden className="absolute bottom-[4%] left-1/2 h-[6%] w-[34%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(40,56,72,0.3),rgba(40,56,72,0))]" />
        <div data-depth={8} className="absolute inset-x-0 bottom-[5%] top-[7%] flex justify-center">
          <Mascot pose={pose} size={600} priority className="!h-full w-auto max-w-full object-contain object-bottom" />
        </div>
      </div>
      {chips}
    </div>
  );
}

interface HeroProps {
  title: string;
  lead?: string;
  libi?: string;
  actions?: ReactNode;
  /** The one status line of the page. */
  status?: string;
  scene: SceneProps;
  /** Less air below, for a page whose work starts right after. */
  low?: boolean;
}

/** The top of a public page: headline and actions beside Libi's scene, then one status line. */
export default function PageHero({ title, lead, libi, actions, status, scene, low }: HeroProps) {
  const ref = useHeroEntrance();
  return (
    <div ref={ref} className={cn("page-shell", low ? "pb-12" : "pb-16 md:pb-20")}>
      <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-12 wide:gap-20">
        <div>
          <h1 data-split className="type-page wide:text-[5.25rem]">{title}</h1>
          {lead && <p data-hero-fade className="type-lead mt-4 max-w-xl text-ink-2">{lead}</p>}
          {actions && <div data-hero-fade className="mt-6 flex flex-wrap items-center gap-3">{actions}</div>}
          {libi && (
            <div data-hero-fade className="mt-6">
              <LibiLine face={false}>{libi}</LibiLine>
            </div>
          )}
        </div>
        <div data-hero-fade>
          <LibiScene {...scene} />
        </div>
      </div>
      {status && <StatusNote className={low ? "mt-6" : "mt-10"}>{status}</StatusNote>}
    </div>
  );
}
