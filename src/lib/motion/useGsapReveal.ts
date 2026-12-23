import { useRef, type DependencyList } from "react";
import { gsap, useGSAP, ScrollTrigger, MOTION_OK } from "./register";

/**
 * Staggered reveal of [data-reveal] children as they scroll into view. Pass `deps` for lists that load
 * later, e.g. useGsapReveal([flats?.length]).
 */
export function useGsapReveal<T extends HTMLElement = HTMLDivElement>(
  deps: DependencyList = [],
  { y = 18, stagger = 0.05, start = "top 100%", selector = "[data-reveal]" } = {},
) {
  const ref = useRef<T>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const targets = gsap.utils.toArray<HTMLElement>(selector, ref.current);
        if (!targets.length) return;
        gsap.set(targets, { opacity: 0, y });
        ScrollTrigger.batch(targets, {
          start,
          once: true,
          onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.4, stagger, ease: "power3.out", overwrite: true, clearProps: "transform" }),
        });
      });
    },
    { scope: ref, dependencies: [...deps], revertOnUpdate: true },
  );
  return ref;
}
