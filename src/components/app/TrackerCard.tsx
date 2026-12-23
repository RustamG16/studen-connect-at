import { useRef } from "react";
import { Link } from "react-router-dom";
import { Check, ExternalLink, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { store } from "@/data/store";
import type { Tracker, TrackerStep } from "@/data/types";
import { common } from "@/i18n/en/common";
import { appText } from "@/i18n/en/app";
import { useStoreQuery } from "@/data/store/hooks";
import { loadStepState, viewTracker, type AreaView, type NextStep, type StepView } from "@/lib/nextStep";
import { gsap, useGSAP, MOTION_OK } from "@/lib/motion";
import { formatDate as day } from "@/lib/format";
import { cn } from "@/lib/utils";
import ConfirmDialog from "@/components/cards/ConfirmDialog";

const t = common.tracker;

const byApp = (s: TrackerStep) => (s.doneAt && s.tickedByApp ? (t.byApp as Record<string, string>)[s.id] : undefined);

const fail = () => toast.error(common.auth.intentFailed);

function StepButton({ action, variant }: { action: NonNullable<NextStep["action"]>; variant: "warm" }) {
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

interface Props {
  tracker: Tracker;
  removable?: boolean;
  compact?: boolean;
  className?: string;
}

/** One item: where it stands now, what is done, and the next step (the same one the main card shows, src/lib/nextStep.ts). */
export default function TrackerCard(props: Props) {
  const { data } = useStoreQuery(loadStepState);
  return data ? <Card {...props} view={viewTracker(props.tracker, data)} /> : null;
}

function Card({ tracker, view, removable = true, compact, className }: Props & { view: AreaView }) {
  const ref = useRef<HTMLElement>(null);
  const { steps, next } = view;
  const done = steps.filter((s) => s.done);
  const share = steps.length ? done.length / steps.length : 0;
  const at = next?.id ? steps.findIndex((s) => s.id === next.id) + 1 : 0;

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

  const toggle = (step: Pick<StepView, "id" | "doneAt">) => (step.doneAt ? store.trackers.untick(tracker.id, step.id) : store.trackers.tick(tracker.id, step.id)).catch(fail);

  return (
    <article ref={ref} className={cn("surface-card flex flex-col gap-4 p-5 md:p-6", className)}>
      <div>
        <h3 className="text-lg leading-snug">{tracker.title}</h3>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
          <div data-rail className="h-full origin-left rounded-full bg-primary" style={{ width: `${share * 100}%` }} />
        </div>
        <p className="mt-1.5 text-xs font-semibold text-ink-2">{done.length} / {steps.length} {t.progress}</p>
      </div>

      <div>
        <p className="text-sm font-bold">{t.now}</p>
        <p className="text-base">{done.length === steps.length ? t.allDone : !next ? appText.next.nothing : !done.length ? t.notStarted : at ? t.atStep(at, steps.length) : null}</p>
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
                    {s.label} {s.doneAt && <span className="whitespace-nowrap">({day(s.doneAt)})</span>}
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
            <p data-next-step className="text-base">{next.label}</p>
          </div>
          {next.action && <StepButton action={next.action} variant="warm" />}
          {next.canMark && next.id && (
            <Button variant="outline" size="sm" onClick={() => toggle({ id: next.id!, doneAt: null })}>
              <Check aria-hidden />
              {t.markDone}
            </Button>
          )}
        </div>
      )}

      <details className="border-t border-line pt-3">
        <summary className="min-h-8 cursor-pointer text-sm font-bold">{t.steps}</summary>
        <ul className="mt-2">
          {steps.map((s) => (
            <li key={s.id}>
              <label className="flex min-h-10 cursor-pointer items-center gap-3 py-1 text-sm">
                <input type="checkbox" checked={s.done} disabled={s.locked} onChange={() => toggle(s)} className="h-5 w-5 shrink-0 accent-depth" />
                <span>
                  <span className={cn(s.done && "text-ink-2 line-through")}>{s.label}</span>
                  {(s.note ?? byApp(s)) && <span className="block text-xs text-ink-2">{s.note ?? byApp(s)}</span>}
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
