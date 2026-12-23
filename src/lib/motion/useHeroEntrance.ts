import { useRef } from "react";
import { gsap, useGSAP, SplitText, MOTION_OK } from "./register";

/** The one page-load moment: [data-split] headlines rise line by line, [data-hero-fade] items follow. */
export function useHeroEntrance<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const splits = gsap.utils.toArray<HTMLElement>("[data-split]", ref.current).map((el) =>
          SplitText.create(el, {
            type: "lines",
            mask: "lines",
            /* The mask wrapper becomes .split-line-mask (index.css): room for descenders. */
            linesClass: "split-line",
            autoSplit: true,
            onSplit: (self) => gsap.from(self.lines, { yPercent: 115, duration: 0.8, stagger: 0.09, ease: "power4.out" }),
          }),
        );
        const fades = gsap.utils.toArray<HTMLElement>("[data-hero-fade]", ref.current);
        if (fades.length) gsap.from(fades, { opacity: 0, y: 16, duration: 0.6, delay: 0.25, stagger: 0.08, ease: "power3.out", clearProps: "all" });
        return () => splits.forEach((s) => s.revert());
      });
    },
    { scope: ref },
  );
  return ref;
}
