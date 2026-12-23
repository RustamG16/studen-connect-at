import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "./register";

/** Libi floats gently. Desktop and tablet only, to stay light on phones. */
export function useFloat<T extends HTMLElement = HTMLDivElement>({ distance = 10, duration = 2.6 } = {}) {
  const ref = useRef<T>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and (min-width: 768px)`, () => {
        if (ref.current) gsap.to(ref.current, { y: -distance, duration, ease: "sine.inOut", repeat: -1, yoyo: true });
      });
    },
    { dependencies: [distance, duration] },
  );
  return ref;
}
