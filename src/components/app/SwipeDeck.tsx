import { useCallback, useEffect, useRef, useState } from "react";
import { Heart, RotateCcw, X } from "lucide-react";
import { toast } from "sonner";
import ProfileCard from "@/components/cards/ProfileCard";
import { Button } from "@/components/ui/button";
import { store } from "@/data/store";
import type { RoommateProfile } from "@/data/types";
import { appText } from "@/i18n/en/app";
import { Draggable, gsap, useGSAP, MOTION_OK } from "@/lib/motion";
import { trackRoommateStep } from "./trackStep";
import { failed } from "./util";

const t = appText.swipe;
const card = "h-full w-full [&>div:first-child]:aspect-auto [&>div:first-child]:h-[min(250px,28svh)] [&>div:first-child]:shrink-0";
const motion = () => window.matchMedia(MOTION_OK).matches;

interface Props {
  profiles: RoommateProfile[];
  onMatch: (profile: RoommateProfile) => void;
  /** Keyboard shortcuts off while the match screen is open. */
  paused: boolean;
}

/** Drag, buttons or arrow keys; Z takes the last card back. */
export default function SwipeDeck({ profiles, onMatch, paused }: Props) {
  const top = profiles[0];
  const ref = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const history = useRef<Array<{ id: string; liked: boolean }>>([]);
  const returning = useRef<{ id: string; liked: boolean } | null>(null);
  const [said, setSaid] = useState("");

  const decide = useCallback(
    async (liked: boolean) => {
      if (!top || busy.current) return;
      busy.current = true;
      const el = ref.current?.querySelector<HTMLElement>("[data-top]");
      if (el && motion()) {
        const stamp = el.querySelector(liked ? "[data-like]" : "[data-pass]");
        gsap.to(stamp, { opacity: 1, duration: 0.1 });
        await gsap.to(el, { x: (liked ? 1 : -1) * window.innerWidth * 0.7, rotation: liked ? 18 : -18, opacity: 0, duration: 0.28, ease: "power2.in" });
      }
      try {
        const match = liked ? (await store.deck.like(top.id)).match : (await store.deck.pass(top.id), null);
        history.current.push({ id: top.id, liked });
        setSaid(liked ? t.liked(top.name) : t.passed(top.name));
        if (match) onMatch(top);
        void trackRoommateStep("swipe");
      } catch {
        if (el) gsap.set(el, { x: 0, rotation: 0, opacity: 1 });
        failed();
      } finally {
        busy.current = false;
      }
    },
    [top, onMatch],
  );

  const undo = useCallback(async () => {
    if (busy.current) return;
    busy.current = true;
    try {
      const last = history.current.pop();
      returning.current = last ?? null;
      const id = await store.deck.undo();
      if (!id) toast(t.nothingUndo);
      else {
        returning.current = { id, liked: last?.id === id ? last.liked : false };
        setSaid(t.restored);
      }
    } catch {
      failed();
    } finally {
      busy.current = false;
    }
  }, []);

  useEffect(() => {
    if (paused) return;
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat || target.closest("input, textarea, select, [role='dialog'], [role='alertdialog']")) return;
      if (e.key === "ArrowLeft") void decide(false);
      else if (e.key === "ArrowRight") void decide(true);
      else if (e.key.toLowerCase() === "z") void undo();
      else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [decide, undo, paused]);

  /* Drag with tilt and stamps; an undone card flies back from the side it left to. */
  useGSAP(
    () => {
      const el = ref.current?.querySelector<HTMLElement>("[data-top]");
      if (!el) return;
      const like = el.querySelector("[data-like]");
      const pass = el.querySelector("[data-pass]");
      const back = returning.current;
      if (back && back.id === top?.id) {
        returning.current = null;
        if (motion()) gsap.from(el, { x: (back.liked ? 1 : -1) * 420, rotation: back.liked ? 16 : -16, opacity: 0, duration: 0.4, ease: "power3.out" });
      }
      let lastX = 0;
      let lastTime = 0;
      let speed = 0;
      const [drag] = Draggable.create(el, {
        type: "x",
        zIndexBoost: false,
        onPress() {
          lastX = this.x;
          lastTime = performance.now();
          speed = 0;
        },
        onDrag() {
          const now = performance.now();
          speed = (this.x - lastX) / Math.max(now - lastTime, 1);
          lastX = this.x;
          lastTime = now;
          gsap.set(el, { rotation: this.x / 18 });
          gsap.set(like, { opacity: gsap.utils.clamp(0, 1, this.x / 100) });
          gsap.set(pass, { opacity: gsap.utils.clamp(0, 1, -this.x / 100) });
        },
        onRelease() {
          const flick = Math.abs(speed) > 0.6 && Math.abs(this.x) > 30 && performance.now() - lastTime < 120;
          if (Math.abs(this.x) > 110 || flick) void decide(this.x > 0);
          else {
            gsap.to(el, { x: 0, rotation: 0, duration: motion() ? 0.45 : 0, ease: "back.out(1.6)" });
            gsap.to([like, pass], { opacity: 0, duration: 0.2 });
          }
        },
      });
      return () => drag.kill();
    },
    { scope: ref, dependencies: [top?.id, decide], revertOnUpdate: false },
  );

  if (!top) return null;
  const stamp = "pointer-events-none absolute top-12 rounded-xl border-4 bg-white/90 px-4 py-1 text-3xl font-extrabold opacity-0";

  return (
    <div ref={ref} className="mx-auto w-full max-w-[22.5rem]">
      <p className="sr-only" aria-live="polite">{said}</p>
      <div className="relative h-[calc(min(250px,28svh)+205px)]">
        {profiles.slice(1, 3).reverse().map((p, i, all) => {
          const depth = all.length - i;
          return (
            <div key={p.id} aria-hidden className="absolute inset-0" style={{ transform: `translateY(${depth * 10}px) rotate(${depth * -2.5}deg) scale(${1 - depth * 0.03})` }}>
              <ProfileCard profile={p} className={card} />
            </div>
          );
        })}
        <div key={top.id} data-top className="absolute inset-0 touch-pan-y select-none">
          <ProfileCard profile={top} className={`${card} shadow-card-hover`} />
          <span data-like aria-hidden className={`${stamp} right-4 rotate-12 border-depth text-depth`}>{t.likeStamp}</span>
          <span data-pass aria-hidden className={`${stamp} left-4 -rotate-12 border-destructive text-destructive`}>{t.passStamp}</span>
        </div>
      </div>
      <DeckButtons onPass={() => void decide(false)} onUndo={() => void undo()} onLike={() => void decide(true)} />
    </div>
  );
}

export function DeckButtons({ onPass, onUndo, onLike }: { onPass?: () => void; onUndo: () => void; onLike?: () => void }) {
  return (
    <div className="mt-6 flex items-center justify-center gap-5 [@media(max-height:700px)]:mt-4">
      {onPass && (
        <Button variant="pill-light" size="icon" className="h-16 w-16 [&_svg]:size-7" onClick={onPass} aria-label={t.pass}>
          <X aria-hidden />
        </Button>
      )}
      <Button variant="pill-light" size="icon" className="h-12 w-12" onClick={onUndo} aria-label={t.undo}>
        <RotateCcw aria-hidden />
      </Button>
      {onLike && (
        <Button data-deck-like variant="warm" size="icon" className="h-16 w-16 [&_svg]:size-7" onClick={onLike} aria-label={t.like}>
          <Heart className="fill-ink" aria-hidden />
        </Button>
      )}
    </div>
  );
}
