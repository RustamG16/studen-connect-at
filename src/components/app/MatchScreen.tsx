import LibiLine from "@/components/family/LibiLine";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { ProfilePhoto } from "@/components/cards/ProfileCard";
import ExampleBadge from "@/components/cards/ExampleBadge";
import { Mascot } from "@/components/family/Mascot";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { store } from "@/data/store";
import { useStoreQuery } from "@/data/store/hooks";
import type { RoommateProfile } from "@/data/types";
import { appText } from "@/i18n/en/app";
import { gsap, useGSAP, MOTION_OK } from "@/lib/motion";
import SayHello from "./SayHello";
import { trackRoommateStep } from "./trackStep";
import { failed } from "./util";

const t = appText.match;
const dots = Array.from({ length: 18 }, (_, i) => i);
const colours = ["bg-primary", "bg-warm", "bg-depth"];

function Body({ me, other, onClose }: { me: RoommateProfile; other: RoommateProfile; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  /* The deck never carries a contact; it comes with the match. */
  const { data: matches } = useStoreQuery((s) => s.matches.list(), [other.id]);
  const matched = matches?.find((m) => m.profile.id === other.id)?.profile ?? other;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .from("[data-photo='left']", { x: -90, rotation: -14, opacity: 0, duration: 0.55 })
          .from("[data-photo='right']", { x: 90, rotation: 14, opacity: 0, duration: 0.55 }, "<")
          .fromTo(
            "[data-dot]",
            { x: 0, y: 0, opacity: 1, scale: 1 },
            { x: (i) => Math.cos((i / dots.length) * Math.PI * 2) * (90 + (i % 3) * 30), y: (i) => Math.sin((i / dots.length) * Math.PI * 2) * (60 + (i % 3) * 20), opacity: 0, scale: 0.6, duration: 0.9, immediateRender: false },
            "-=0.15",
          )
          .from("[data-after]", { y: 12, opacity: 0, stagger: 0.06, duration: 0.35 }, "<");
      });
    },
    { scope: ref },
  );

  const add = async () => {
    try {
      await store.groups.addMember(other.id);
      await trackRoommateStep("group");
      onClose();
      navigate("/dashboard/roommates/group");
    } catch {
      failed();
    }
  };

  return (
    <div ref={ref} className="space-y-4 text-center">
      <DialogTitle className="text-4xl font-extrabold leading-none md:text-6xl">{t.title}</DialogTitle>
      <div className="grid items-center gap-4 md:grid-cols-2 md:gap-8">
        <div className="space-y-4">
          <div className="relative flex items-center justify-center">
            <div data-photo="left" className="h-28 w-28 -rotate-6 overflow-hidden rounded-3xl border-4 border-white text-4xl shadow-card-hover"><ProfilePhoto profile={me} /></div>
            <div data-photo="right" className="-ml-4 h-28 w-28 rotate-6 overflow-hidden rounded-3xl border-4 border-white text-4xl shadow-card-hover"><ProfilePhoto profile={other} /></div>
            {dots.map((i) => (
              <span key={i} data-dot aria-hidden className={`pointer-events-none absolute left-1/2 top-1/2 h-2.5 w-2.5 rounded-full opacity-0 ${colours[i % 3]}`} />
            ))}
          </div>
          {other.isExample && <ExampleBadge kind="profile" />}
          <Mascot pose="celebrate" size={160} priority className="mx-auto w-28 max-md:[@media(max-height:700px)]:hidden" />
          <LibiLine face={false} className="max-md:hidden [@media(max-height:700px)]:hidden">{t.libi}</LibiLine>
        </div>
        <div className="space-y-4">
          <DialogDescription className="text-base text-ink-2">{t.text(other.name)}</DialogDescription>
          <ol data-after className="flex justify-center gap-2 text-xs font-bold">
            {t.steps.map((s, i) => (
              <li key={s} className={`flex-1 border-t-4 pt-1.5 ${i === 0 ? "border-primary" : "border-muted text-ink-2"}`}>{s}</li>
            ))}
          </ol>
          <div data-after className="flex flex-col gap-2">
            {/* With an address, writing comes first; without one, the group is the way forward. */}
            {/* Until the match is loaded we do not know whether there is an address, so we say nothing about it. */}
            {!matches ? (
              <Button variant="warm" onClick={() => void add()}>{t.add}</Button>
            ) : matched.contact ? (
              <>
                <SayHello other={matched} />
                <Button onClick={() => void add()}>{t.add}</Button>
              </>
            ) : (
              <>
                <Button variant="warm" onClick={() => void add()}>{t.add}</Button>
                <SayHello other={matched} />
              </>
            )}
            <Button variant="outline" onClick={onClose}>{t.keep}</Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MatchScreen({ me, other, onClose }: { me: RoommateProfile; other: RoommateProfile | null; onClose: () => void }) {
  return (
    <Dialog open={!!other} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[95svh] max-w-md md:max-w-3xl overflow-y-auto overflow-x-hidden rounded-3xl" data-lenis-prevent
        /* Opened by a swipe, so there is no trigger to go back to: focus the deck's Like button. */
        onCloseAutoFocus={(e) => {
          const like = document.querySelector<HTMLElement>("[data-deck-like]");
          if (like) {
            e.preventDefault();
            like.focus();
          }
        }}
      >
        {other && <Body me={me} other={other} onClose={onClose} />}
      </DialogContent>
    </Dialog>
  );
}
