import { useState } from "react";
import { Link } from "react-router-dom";
import { LottieLight } from "lottie-react";
import logo from "@/assets/logo-256.webp";
import animation from "@/assets/loading.json";
import { common } from "@/i18n/en/common";
import { cn } from "@/lib/utils";

/** Dragonfly and wordmark; the wings flap while the pointer is on it. */
export default function Logo({ className, nameClassName, onClick }: { className?: string; nameClassName?: string; onClick?: () => void }) {
  const [flap, setFlap] = useState(false);
  const hover = () => setFlap(window.matchMedia("(prefers-reduced-motion: no-preference) and (hover: hover)").matches);
  return (
    <Link to="/" onClick={onClick} onPointerEnter={hover} onPointerLeave={() => setFlap(false)} aria-label={common.nav.home} className={cn("flex min-h-11 shrink-0 items-center gap-2", className)}>
      <span className="relative h-10 w-10">
        <img src={logo} alt="" width={40} height={40} className={cn("h-10 w-10 object-contain", flap && "opacity-0")} />
        {flap && <LottieLight src={animation} autoplay loop aria-hidden className="absolute inset-0 h-10 w-10" />}
      </span>
      <span className={cn("text-base font-extrabold tracking-tight", nameClassName)}>{common.brand}</span>
    </Link>
  );
}
