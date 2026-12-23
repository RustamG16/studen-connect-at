import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/motion";

/** [data-drift] elements bob gently; on a mouse screen, [data-depth] elements also follow the pointer. */
export function useSceneMotion<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>("[data-drift]", ref.current).forEach((el, i) => {
          gsap.fromTo(el, { y: -5 }, { y: 7, duration: 2.4 + i * 0.5, delay: i * 0.3, ease: "sine.inOut", repeat: -1, yoyo: true });
        });
      });
      mm.add(`${MOTION_OK} and (pointer: fine) and (min-width: 768px)`, () => {
        const root = ref.current;
        if (!root) return;
        const layers = gsap.utils.toArray<HTMLElement>("[data-depth]", root).map((el) => ({
          depth: Number(el.dataset.depth),
          x: gsap.quickTo(el, "x", { duration: 0.7, ease: "power3.out" }),
          y: gsap.quickTo(el, "y", { duration: 0.7, ease: "power3.out" }),
        }));
        const follow = (px: number, py: number) => layers.forEach((l) => (l.x(px * l.depth * 2), l.y(py * l.depth * 2)));
        const onMove = (e: PointerEvent) => {
          const r = root.getBoundingClientRect();
          follow((e.clientX - r.left) / r.width - 0.5, (e.clientY - r.top) / r.height - 0.5);
        };
        const onLeave = () => follow(0, 0);
        root.addEventListener("pointermove", onMove);
        root.addEventListener("pointerleave", onLeave);
        return () => {
          root.removeEventListener("pointermove", onMove);
          root.removeEventListener("pointerleave", onLeave);
        };
      });
    },
    { scope: ref },
  );
  return ref;
}
