import { useEffect, useRef, useState, type ReactNode } from "react";
import { gsap, useGSAP, ScrollTrigger, MOTION_OK } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { Mascot, type MascotPose } from "./Mascot";

export interface Step {
  title: string;
  text: string;
  pose: MascotPose;
}

const PINNED = `${MOTION_OK} and (min-width: 1024px) and (min-height: 560px)`;
const discs = ["bg-warm", "bg-canvas", "bg-[#d6f0f2]", "bg-[#fdefc6]"];

function usePinned() {
  const [pinned, setPinned] = useState(() => window.matchMedia(PINNED).matches);
  useEffect(() => {
    const query = window.matchMedia(PINNED);
    const update = () => setPinned(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return pinned;
}

/**
 * "How it works" on a dark ground. On a desktop screen the block stays put while scrolling walks through the steps and
 * Libi changes pose; on phones and with reduced motion the steps are simply stacked, each with its own Libi.
 */
export default function PinnedSteps({ title, lead, steps, stepLabel, footer, className }: { title: string; lead: string; steps: readonly Step[]; stepLabel: (n: number) => string; footer?: ReactNode; className?: string }) {
  const pinned = usePinned();
  const frame = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      if (!pinned) return;
      const fill = gsap.quickSetter(bar.current, "scaleY");
      ScrollTrigger.create({
        trigger: frame.current,
        start: "top top",
        end: () => `+=${window.innerHeight * 2.2}`,
        pin: true,
        refreshPriority: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          fill(self.progress);
          setActive(Math.min(steps.length - 1, Math.floor(self.progress * steps.length)));
        },
      });
    },
    { dependencies: [pinned, steps.length], revertOnUpdate: true },
  );

  return (
    <section className={cn("on-dark rounded-stack-top relative z-10 -mt-8 bg-depth text-white", className)}>
      <div ref={frame} className={cn(pinned ? "flex h-svh items-center pb-6 pt-20" : "section-y")}>
        <div className={cn("page-shell", pinned && "grid grid-cols-[1.15fr_1fr] items-center gap-10 wide:gap-20")}>
          <div>
            <h2 className={cn("type-title text-white", pinned && "[@media(max-height:700px)]:text-3xl")}>{title}</h2>
            <p className={cn("type-lead mt-3 max-w-xl text-white/85", pinned && "[@media(max-height:700px)]:hidden")}>{lead}</p>
            <div className={cn("relative mt-6", pinned && "pl-6 [@media(max-height:700px)]:mt-3")}>
              {pinned && (
                <span aria-hidden className="absolute bottom-0 left-0 top-0 w-1.5 overflow-hidden rounded-full bg-white/15">
                  <span ref={bar} className="block h-full w-full origin-top bg-warm" style={{ transform: "scaleY(0)" }} />
                </span>
              )}
              <ol className={cn(pinned ? "space-y-2 [@media(max-height:700px)]:space-y-0.5" : "grid gap-4 sm:grid-cols-2")}>
                {steps.map((step, i) => {
                  const on = pinned && active === i;
                  return (
                    <li
                      key={step.title}
                      data-reveal={pinned ? undefined : ""}
                      aria-current={on ? "step" : undefined}
                      className={cn("relative isolate flex gap-4 rounded-3xl p-4", pinned ? "[@media(max-height:700px)]:py-1.5" : "flex-col bg-white/10 p-5")}
                    >
                      {pinned && <span aria-hidden className={cn("absolute inset-0 -z-10 rounded-3xl bg-white transition-opacity duration-300", on ? "opacity-100" : "opacity-0")} />}
                      {!pinned && (
                        <span className={cn("flex h-44 items-end justify-center overflow-hidden rounded-2xl pt-3", discs[i % discs.length])}>
                          <Mascot pose={step.pose} size={170} className="!h-full w-auto object-contain" />
                        </span>
                      )}
                      <span aria-hidden className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-warm font-extrabold text-ink">
                        {i + 1}
                      </span>
                      <span className="block">
                        <h3 className={cn("type-subtitle", pinned && "[@media(max-height:700px)]:text-lg", on ? "text-ink" : "text-white")}>
                          <span className="sr-only">{stepLabel(i + 1)}: </span>
                          {step.title}
                        </h3>
                        <p className={cn("mt-1", on ? "text-ink-2" : "text-white/80", pinned && "[@media(max-height:700px)]:text-sm")}>{step.text}</p>
                      </span>
                    </li>
                  );
                })}
              </ol>
            </div>
            {footer && <div className={cn("mt-5", pinned && "[@media(max-height:700px)]:mt-3")}>{footer}</div>}
          </div>

          {pinned && (
            <div aria-hidden className="relative mx-auto aspect-square w-full max-w-[min(100%,74svh)]">
              {steps.map((step, i) => (
                <div
                  key={step.title}
                  className={cn("absolute inset-0 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]", active === i ? "opacity-100" : "translate-y-6 scale-95 opacity-0")}
                >
                  <span className={cn("absolute inset-[6%] rounded-full", discs[i % discs.length])} />
                  <Mascot pose={step.pose} size={520} className="absolute inset-x-0 bottom-[10%] top-[8%] mx-auto !h-[82%] w-auto object-contain" />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
