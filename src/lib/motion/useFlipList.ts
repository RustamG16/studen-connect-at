import { useCallback, useLayoutEffect, useRef, type DependencyList } from "react";
import { gsap, Flip, MOTION_OK } from "./register";

/**
 * Cards glide to their new place. Give each item data-flip-id, call capture() right before the state change
 * (filter click, save), and pass the rendered ids as deps.
 *
 *   const { ref, capture } = useFlipList<HTMLDivElement>([flats.map((f) => f.id).join()]);
 */
export function useFlipList<T extends HTMLElement = HTMLDivElement>(deps: DependencyList, selector = "[data-flip-id]") {
  const ref = useRef<T>(null);
  const state = useRef<ReturnType<typeof Flip.getState> | null>(null);

  const capture = useCallback(() => {
    if (!ref.current || !window.matchMedia(MOTION_OK).matches) return;
    const items = ref.current.querySelectorAll<HTMLElement>(selector);
    /* An item still waiting for its scroll reveal is shown first: the glide would carry its opacity 0 along. */
    items.forEach((el) => {
      if (el.style.opacity === "") return;
      /* Finish the reveal, do not only kill it: a survivor made the glide restore a half-faded opacity. */
      gsap.getTweensOf(el).forEach((tween) => tween.progress(1).kill());
      gsap.set(el, { clearProps: "opacity,transform" });
    });
    state.current = Flip.getState(items);
  }, [selector]);

  useLayoutEffect(() => {
    const before = state.current;
    if (!before || !ref.current) return;
    state.current = null;
    const animation = Flip.from(before, {
      targets: ref.current.querySelectorAll(selector),
      duration: 0.45,
      ease: "power2.inOut",
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: 0.35 }),
    });
    return () => {
      animation.progress(1);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return { ref, capture };
}
