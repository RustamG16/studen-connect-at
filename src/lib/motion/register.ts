/** Plugins are registered once, here. Import gsap and plugins from "@/lib/motion". */
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Draggable } from "gsap/Draggable";
import { Flip } from "gsap/Flip";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP, ScrollTrigger, Draggable, Flip, SplitText);

/** Every animation goes inside gsap.matchMedia() under this query, so reduced motion switches it off. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

export { gsap, useGSAP, ScrollTrigger, Draggable, Flip, SplitText };
