import { forwardRef, useImperativeHandle, useRef, type HTMLAttributes } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/motion";
import { cn } from "@/lib/utils";

const tones = {
  canvas: "bg-background",
  surface: "bg-surface",
  accent: "bg-accent",
  warm: "bg-warm text-ink",
  sun: "ground-sun text-ink",
  lagoon: "ground-lagoon text-ink",
  depth: "on-dark bg-depth text-white [&_h1]:text-white [&_h2]:text-white [&_h3]:text-white",
};

interface SectionShellProps extends HTMLAttributes<HTMLElement> {
  tone?: keyof typeof tones;
  /** Rounded top that slides over the section above. */
  stacked?: boolean;
  /** false: no inner content column. */
  contained?: boolean;
}

const SectionShell = forwardRef<HTMLElement, SectionShellProps>(
  ({ tone = "canvas", stacked, contained = true, className, children, ...props }, ref) => {
    const own = useRef<HTMLElement>(null);
    useImperativeHandle(ref, () => own.current!, []);

    /* A stacked section slides up over the one above while it scrolls in. Its 32 px travel equals the overlap, so no gap opens. */
    useGSAP(
      () => {
        if (!stacked) return;
        const mm = gsap.matchMedia();
        mm.add(`${MOTION_OK} and (min-width: 768px)`, () => {
          gsap.fromTo(own.current, { y: 32 }, { y: 0, ease: "none", scrollTrigger: { trigger: own.current, start: "top bottom", end: "top 55%", scrub: true } });
        });
      },
      { dependencies: [stacked] },
    );

    return (
      <section ref={own} className={cn("section-y relative", tones[tone], stacked && "rounded-stack-top z-10 -mt-8", className)} {...props}>
        {contained ? <div className="page-shell">{children}</div> : children}
      </section>
    );
  },
);
SectionShell.displayName = "SectionShell";

export default SectionShell;
