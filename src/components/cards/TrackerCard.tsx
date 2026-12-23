import { useRef } from "react";
import { Link } from "react-router-dom";
import { Check, ExternalLink, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { store } from "@/data/store";
import type { Tracker, TrackerStep } from "@/data/types";
import { common } from "@/i18n/en/common";
import { gsap, useGSAP, MOTION_OK } from "@/lib/motion";
import { formatDate as day } from "@/lib/format";
import { cn } from "@/lib/utils";
import ConfirmDialog from "./ConfirmDialog";

const t = common.tracker;

const byApp = (s: TrackerStep) => (s.doneAt && s.tickedByApp ? (t.byApp as Record<string, string>)[s.id] : undefined);

const fail = () => toast.error(common.auth.intentFailed);

function StepButton({ action, variant }: { action: NonNullable<TrackerStep["action"]>; variant: "warm" }) {
  return (
    <Button variant={variant} size="sm" asChild>
      {action.to ? (
        <Link to={action.to}>{action.label}</Link>
      ) : (
        <a href={action.href} target="_blank" rel="noreferrer">
          {action.label}
          <ExternalLink aria-hidden />
        </a>
      )}
    </Button>
  );
}

/** One item: where it stands now, what is done (with dates), and the next step. The student ticks it; a step done on this site is ticked and says why. */
export default function TrackerCard({ tracker, removable = true, compact, className }: { tracker: Tracker; removable?: boolean; compact?: boolean; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  const done = tracker.steps.filter((s) => s.doneAt);
  const next = tracker.steps.find((s) => !s.doneAt);
  const share = tracker.steps.length ? done.length / tracker.steps.length : 0;

  /* A newly ticked step pops in. */
  const count = useRef(done.length);
  useGSAP(
    () => {
      const ticked = done.length > count.current;
      count.current = done.length;
      if (!ticked || !window.matchMedia(MOTION_OK).matches) return;
      const items = ref.current?.querySelectorAll("[data-done-item]");
      if (items?.length) gsap.from(items[items.length - 1], { scale: 0.85, opacity: 0, duration: 0.4, ease: "back.out(2)", clearProps: "all" });
    },
    { scope: ref, dependencies: [done.length] },
  );

  /* The rail draws in, and grows or shrinks on a tick. */
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from("[data-rail]", { scaleX: 0, duration: 0.7, ease: "power3.out" });
      });
    },
    { scope: ref, dependencies: [share], revertOnUpdate: true },
  );

  const toggle = (step: TrackerStep) => (step.doneAt ? store.trackers.untick(tracker.id, step.id) : store.trackers.tick(tracker.id, step.id)).catch(fail);

  return (
    <article ref={ref} className={cn("surface-card flex flex-col gap-4 p-5 md:p-6", className)}>
      <div>
        <h3 className="text-lg leading-snug">{tracker.title}</h3>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
          <div data-rail className="h-full origin-left rounded-full bg-primary" style={{ width: `${share * 100}%` }} />
        </div>
        <p className="mt-1.5 text-xs font-semibold text-ink-2">{done.length} / {tracker.steps.length} {t.progress}</p>
      </div>

      <div>
        <p className="text-sm font-bold">{t.now}</p>
        <p className="text-base">{!next ? t.allDone : done.length ? t.atStep(done.length + 1, tracker.steps.length) : t.notStarted}</p>
        {compact && done.some(byApp) && <p className="mt-1 text-xs text-ink-2">{t.someByApp(done.filter(byApp).length)}</p>}
      </div>

      {!compact && (
        <div>
          <p className="text-sm font-bold">{t.done}</p>
          {done.length ? (
            <ul className="mt-1 space-y-1">
              {done.map((s) => (
                <li key={s.id} data-done-item className="flex items-start gap-2 text-sm text-ink-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-depth" aria-hidden />
                  <span>
                    {s.label} <span className="whitespace-nowrap">({day(s.doneAt!)})</span>
                    {s.confirmedByStaff && <span className="ml-1 font-semibold">{t.confirmedBy}</span>}
                    {byApp(s) && <span className="block text-xs">{byApp(s)}</span>}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-ink-2">{t.nothingDone}</p>
          )}
        </div>
      )}

      {next && (
        <div className="flex flex-wrap items-center gap-2">
          <div className="w-full">
            <p className="text-sm font-bold">{t.next}</p>
            <p className="text-base">{next.label}</p>
          </div>
          {next.action && <StepButton action={next.action} variant="warm" />}
          <Button variant="outline" size="sm" onClick={() => toggle(next)}>
            <Check aria-hidden />
            {t.markDone}
          </Button>
        </div>
      )}

      <details className="border-t border-line pt-3">
        <summary className="min-h-8 cursor-pointer text-sm font-bold">{t.steps}</summary>
        <ul className="mt-2">
          {tracker.steps.map((s) => (
            <li key={s.id}>
              <label className="flex min-h-10 cursor-pointer items-center gap-3 py-1 text-sm">
                <input type="checkbox" checked={!!s.doneAt} onChange={() => toggle(s)} className="h-5 w-5 accent-depth" />
                <span>
                  <span className={cn(s.doneAt && "text-ink-2 line-through")}>{s.label}</span>
                  {byApp(s) && <span className="block text-xs text-ink-2">{byApp(s)}</span>}
                </span>
              </label>
            </li>
          ))}
        </ul>
      </details>

      {(tracker.officialUrl || removable) && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          {tracker.officialUrl ? (
            <Button variant="link" size="sm" className="px-0" asChild>
              <a href={tracker.officialUrl} target="_blank" rel="noreferrer">
                {t.official}
                <ExternalLink aria-hidden />
              </a>
            </Button>
          ) : <span />}
          {removable && (
            <ConfirmDialog
              title={t.removeTitle}
              description={t.removeText}
              confirmLabel={t.remove}
              onConfirm={() => void store.trackers.remove(tracker.id).catch(fail)}
              trigger={
                <Button variant="ghost" size="sm">
                  <Trash2 aria-hidden />
                  {t.remove}
                </Button>
              }
            />
          )}
        </div>
      )}
    </article>
  );
}
