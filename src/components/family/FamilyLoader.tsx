import { LottieLight } from "lottie-react";
import animation from "@/assets/loading.json";
import { common } from "@/i18n/en/common";
import { cn } from "@/lib/utils";

interface FamilyLoaderProps {
  name: "Care4Students" | "Education4Students";
  className?: string;
}

/** Frame in the artwork where the wings are fully open. */
const OPEN_FRAME: [number, number] = [13, 14];

/** The family's full-screen loader, shared with Education4Students. Only the name differs. */
export default function FamilyLoader({ name, className }: FamilyLoaderProps) {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return (
    <div role="status" aria-label={common.loader.loading} className={cn("fixed inset-0 z-[100] flex flex-col items-center justify-center gap-2 bg-background", className)}>
      <LottieLight
        key={still ? "still" : "moving"}
        src={animation}
        autoplay={!still}
        loop={!still}
        segment={still ? OPEN_FRAME : undefined}
        className="h-56 w-56 md:h-72 md:w-72"
        aria-hidden
      />
      <p className="type-subtitle text-ink">{name}</p>
    </div>
  );
}
