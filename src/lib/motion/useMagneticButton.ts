import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "./register";

/** The main button leans toward a mouse pointer. Put the ref on the button or a wrapper. */
export function useMagneticButton<T extends HTMLElement>({ strength = 0.3 }: { strength?: number } = {}) {
  const ref = useRef<T>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and (pointer: fine)`, () => {
        const el = ref.current;
        if (!el) return;
        const onMove = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * strength, y: (e.clientY - r.top - r.height / 2) * strength, duration: 0.4, ease: "power2.out" });
        };
        const onLeave = () => gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.5)" });
        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerleave", onLeave);
        return () => {
          el.removeEventListener("pointermove", onMove);
          el.removeEventListener("pointerleave", onLeave);
          gsap.set(el, { clearProps: "transform" });
        };
      });
    },
    { dependencies: [strength] },
  );
  return ref;
}
