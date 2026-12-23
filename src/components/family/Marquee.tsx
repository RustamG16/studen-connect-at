import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * A slow endless row of short words. Screen readers get one plain list. With reduced motion the row stands still,
 * centred and wrapping.
 */
export default function Marquee({ label, items, seconds = 40, className }: { label: string; items: readonly string[]; seconds?: number; className?: string }) {
  const track = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.to(track.current, { xPercent: -50, duration: seconds, ease: "none", repeat: -1 });
      });
    },
    { dependencies: [seconds] },
  );
  /* Each half is repeated so that it is wider than any screen. */
  const half = [...items, ...items];
  return (
    <div className={cn("overflow-hidden", className)}>
      <ul aria-label={label} className="sr-only">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div ref={track} aria-hidden className="flex w-max motion-reduce:w-full">
        {[0, 1].map((copy) => (
          <div key={copy} className={cn("flex shrink-0 items-center motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center", copy && "motion-reduce:hidden")}>
            {half.map((item, i) => (
              <span key={`${item}-${i}`} className={cn("type-title flex items-center gap-8 whitespace-nowrap py-1.5 pr-8", i >= items.length && "motion-reduce:hidden")}>
                {item}
                <span className="h-3 w-3 rounded-full bg-white" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
