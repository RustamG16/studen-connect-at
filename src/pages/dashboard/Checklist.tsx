import { ExternalLink, Euro, Scale } from "lucide-react";
import { Link } from "react-router-dom";
import AppHero from "@/components/app/AppHero";
import Tile, { Split } from "@/components/app/Tile";
import { usePageTitle } from "@/components/layout/usePageTitle";
import { failed } from "@/components/app/util";
import { Button } from "@/components/ui/button";
import { bonuses, type Bonus } from "@/data/bonuses";
import { useStoreQuery } from "@/data/store/hooks";
import { appText } from "@/i18n/en/app";
import { common } from "@/i18n/en/common";
import { setDocument, withTrackerTicks } from "@/lib/sharedTicks";
import { cn } from "@/lib/utils";

const t = appText.checklist;
const u = appText.ui;

function List({ bonus, done, open }: { bonus: Bonus; done: Record<string, boolean>; open: boolean }) {
  const count = bonus.documents.filter((d) => done[d.id]).length;
  return (
    <details open={open} className="surface-card rounded-3xl px-5 py-3 md:px-6">
      <summary className="flex min-h-11 cursor-pointer flex-wrap items-center justify-between gap-2">
        <span className="font-bold">{bonus.name}</span>
        <span className="text-sm text-ink-2">{t.count(count, bonus.documents.length)}</span>
      </summary>
      <ul className="divide-y divide-line">
        {bonus.documents.map((d) => (
          <li key={d.id} className="flex flex-wrap items-center justify-between gap-x-4 py-2">
            <label className="flex min-h-11 flex-1 basis-60 cursor-pointer items-center gap-3">
              <input type="checkbox" checked={!!done[d.id]} onChange={(e) => setDocument(bonus.id, d.id, e.target.checked).catch(failed)} className="h-5 w-5 shrink-0 accent-depth transition-transform active:scale-90" />
              <span>
                <span className={cn("block", done[d.id] && "text-ink-2 line-through")}>{d.label}</span>
                <span className="block text-sm text-ink-2">{d.where}</span>
              </span>
            </label>
            {d.url && (
              <Button variant="link" size="sm" className="px-0" asChild>
                <a href={d.url} target="_blank" rel="noreferrer" aria-label={`${t.where}: ${d.label}`}>
                  {t.where}
                  <ExternalLink aria-hidden />
                </a>
              </Button>
            )}
          </li>
        ))}
      </ul>
    </details>
  );
}

export default function Checklist() {
  usePageTitle(common.pageTitles.checklist);
  const { data } = useStoreQuery(async (s) => {
    const [done, trackers] = await Promise.all([s.checklist.all(), s.trackers.list()]);
    return { done: withTrackerTicks(done, trackers), mine: trackers.filter((x) => x.kind === "bonus").map((x) => x.refId) };
  });
  const hero = <AppHero title={t.title} lead={t.lead} libi={t.libi} pose="checklist" actions={<Button variant="outline" asChild><Link to="/bonuses">{t.checker}</Link></Button>} />;
  if (!data) return hero;
  const mine = bonuses.filter((b) => data.mine.includes(b.id));
  const others = bonuses.filter((b) => !data.mine.includes(b.id));
  const counted = (mine.length ? mine : others).flatMap((b) => b.documents);
  const ready = counted.filter((d) => data.done[d.id]).length;

  return (
    <>
      {hero}
      <Split
        aside={
          <>
            <div className="ground-lagoon rounded-[2rem] p-6 shadow-card">
              <p className="type-page">{ready} / {counted.length}</p>
              <p className="font-bold">{mine.length ? `${t.yours}: ${u.ready}` : u.ready}</p>
              <div className="mt-3 h-3 overflow-hidden rounded-full bg-white">
                <div className="h-full origin-left bg-depth transition-transform duration-300" style={{ transform: `scaleX(${counted.length ? ready / counted.length : 0})` }} />
              </div>
            </div>
            <Tile to="/dashboard/bonuses" tone="warm" icon={Euro} {...u.myBonuses} />
            <Tile to="/legal-help" tone="depth" icon={Scale} className="sm:col-span-2 xl:col-span-1" {...u.legal} />
          </>
        }
      >
      {mine.length ? (
        <section className="space-y-3">
          <h2 className="type-subtitle">{t.yours}</h2>
          {mine.map((b) => <List key={b.id} bonus={b} done={data.done} open />)}
          <h2 className="type-subtitle pt-6">{t.others}</h2>
        </section>
      ) : (
        <p className="mb-4 text-ink-2">{t.none}</p>
      )}
      <div className="mt-3 space-y-3">
        <p className="text-sm text-ink-2">{t.rules}</p>
        {others.map((b) => <List key={b.id} bonus={b} done={data.done} open={false} />)}
      </div>
      </Split>
    </>
  );
}
