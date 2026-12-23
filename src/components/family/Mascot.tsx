import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";
import { cn } from "@/lib/utils";
import manifest from "../../../public/mascot/manifest.json";

export type MascotPose = "welcome" | "explain" | "think" | "key" | "checklist" | "celebrate" | "peek" | "legal" | "rest" | "portrait" | "box" | "laptop" | "suitcase" | "high-five" | "coin" | "phone" | "map" | "point-down";
export type MascotClipName = "welcome-loop" | "celebrate" | "key" | "idle-loop" | "fly-across";

interface MascotProps {
  pose: MascotPose;
  /** Rendered width in px; a className width (w-40 md:w-72) overrides it. */
  size?: number;
  className?: string;
  /** Load at once (hero). */
  priority?: boolean;
  /** Libi is decoration by default. */
  alt?: string;
}

const file = (name: string) => asset(`/mascot/libi-${name}`);

/** Libi. Renders nothing if the picture is missing. */
export function Mascot({ pose, size = 240, className, priority, alt = "" }: MascotProps) {
  const [failed, setFailed] = useState<MascotPose | null>(null);
  if (failed === pose) return null;
  /* Real proportions from the manifest, so the space is reserved before the picture loads. */
  const real = manifest.poses[pose].size600;
  return (
    <img
      src={file(`${pose}-600.webp`)}
      srcSet={`${file(`${pose}-600.webp`)} 600w, ${file(`${pose}-1200.webp`)} 1200w`}
      sizes={`${size}px`}
      width={size}
      height={Math.round((size * real.height) / real.width)}
      alt={alt}
      draggable={false}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      onError={() => setFailed(pose)}
      className={cn("block h-auto max-w-full select-none", className)}
    />
  );
}

const stillWanted = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
  (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;

/** A looping clip of Libi; only the poster for reduced motion or data saver. */
export function MascotClip({ name, size = 360, className, priority }: Omit<MascotProps, "pose" | "alt"> & { name: MascotClipName }) {
  const [still] = useState(stillWanted);
  const [videoFailed, setVideoFailed] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  const poster = file(`${name}-poster.webp`);
  /* Square except "fly-across" (16:9). */
  const shape = manifest.clips[name].posterSize;
  const height = Math.round((size * shape.height) / shape.width);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    el.muted = true;
    el.play().catch(() => undefined);
  }, [name, videoFailed]);

  const classes = cn("h-auto max-w-full select-none", className);
  if (still || videoFailed) {
    if (posterFailed) return null;
    return <img src={poster} alt="" width={size} height={height} draggable={false} loading={priority ? "eager" : "lazy"} onError={() => setPosterFailed(true)} className={classes} />;
  }
  return (
    <video
      ref={video}
      src={file(`${name}.mp4`)}
      poster={poster}
      width={size}
      height={height}
      muted
      loop
      autoPlay
      playsInline
      preload={priority ? "auto" : "metadata"}
      aria-hidden
      onError={() => setVideoFailed(true)}
      className={classes}
    />
  );
}
