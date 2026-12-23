import { useRef, type DependencyList } from "react";
import { gsap, useGSAP, MOTION_OK } from "./register";

/**
 * Staggered reveal of [data-reveal] children as they scroll into view. Pass `deps` for lists that load
 * later, e.g. useGsapReveal([flats?.length]). Items added after that are never hidden.
 *
 * An IntersectionObserver watches where the items really are. Positions measured once (ScrollTrigger) go
 * stale when a filter or sort moves the items, and they then stayed at opacity 0.
 */
export function useGsapReveal<T extends HTMLElement = HTMLDivElement>(
  deps: DependencyList = [],
  { y = 18, stagger = 0.05, selector = "[data-reveal]" } = {},
) {
  const ref = useRef<T>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const targets = gsap.utils.toArray<HTMLElement>(selector, ref.current);
        if (!targets.length) return;
        gsap.set(targets, { opacity: 0, y });
        const observer = new IntersectionObserver(
          (entries) => {
            const seen = entries.filter((e) => e.isIntersecting).map((e) => e.target as HTMLElement);
            seen.forEach((el) => observer.unobserve(el));
            /* Skip what a list change has already shown (useFlipList), so its glide is not cut off. */
            const hidden = seen.filter((el) => el.style.opacity === "0");
            if (hidden.length) gsap.to(hidden, { opacity: 1, y: 0, duration: 0.4, stagger, ease: "power3.out", overwrite: "auto", clearProps: "transform" });
          },
          /* The top margin counts everything above the screen as seen: a jump down the page leaves nothing hidden. */
          { rootMargin: "100000px 0px 0px 0px" },
        );
        targets.forEach((el) => observer.observe(el));
        return () => {
          observer.disconnect();
          gsap.killTweensOf(targets);
          gsap.set(targets, { clearProps: "opacity,transform" });
        };
      });
    },
    { scope: ref, dependencies: [...deps], revertOnUpdate: true },
  );
  return ref;
}
