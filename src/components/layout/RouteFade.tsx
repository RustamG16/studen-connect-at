import { useRef, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { gsap, useGSAP, MOTION_OK } from "@/lib/motion";

/** 200 ms fade and raise on a route change. */
export default function RouteFade({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(ref.current, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.2, ease: "power2.out", clearProps: "all" });
      });
    },
    { dependencies: [pathname] },
  );
  return <div ref={ref}>{children}</div>;
}
