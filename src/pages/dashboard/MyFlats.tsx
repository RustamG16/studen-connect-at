import { Search, LifeBuoy } from "lucide-react";
import { Link } from "react-router-dom";
import EmptyState from "@/components/cards/EmptyState";
import FlatCard from "@/components/cards/FlatCard";
import TrackerCard from "@/components/cards/TrackerCard";
import AppHero from "@/components/app/AppHero";
import FlatStrip from "@/components/app/FlatStrip";
import Tile from "@/components/app/Tile";
import { usePageTitle } from "@/components/layout/usePageTitle";
import { failed } from "@/components/app/util";
import { Button } from "@/components/ui/button";
import { store } from "@/data/store";
import { useStoreQuery } from "@/data/store/hooks";
import { flatSearchTracker } from "@/data/trackers";
import type { Flat } from "@/data/types";
import { appText } from "@/i18n/en/app";
import { common } from "@/i18n/en/common";
import { useFlipList } from "@/lib/motion";

const t = appText.myFlats;
const u = appText.ui;

export default function MyFlats() {
  usePageTitle(common.pageTitles.myFlats);
  const { data } = useStoreQuery(async (s) => {
    const [ids, all, trackers, group] = await Promise.all([s.saved.list(), s.flats.list(), s.trackers.list(), s.groups.mine()]);
    return {
      saved: all.filter((f) => ids.includes(f.id)),
      others: all.filter((f) => !ids.includes(f.id)),
      tracker: trackers.find((x) => x.kind === "flat-search"),
      group,
      groupFlats: all.filter((f) => group?.group.flatIds.includes(f.id)),
    };
  });
  const { ref, capture } = useFlipList<HTMLDivElement>([data?.saved.map((f) => f.id).join()]);

  const toggle = (flat: Flat) => {
    capture();
    store.saved.toggle(flat.id).catch(failed);
  };

  return (
    <>
      <AppHero title={t.title} lead={t.lead} pose="key" scene="student-room" actions={<Button variant="warm" asChild><Link to="/flats">{t.browse}</Link></Button>} />
      {data && (
        <div className="space-y-10">
          <section>
            <h2 className="type-subtitle mb-4">{t.saved}</h2>
            {data.saved.length ? (
              <div ref={ref} className="grid gap-4 sm:grid-cols-[repeat(auto-fill,minmax(17rem,1fr))] 3xl:grid-cols-[repeat(auto-fill,minmax(22rem,1fr))]">
                {data.saved.map((f) => <FlatCard key={f.id} flat={f} saved onToggleSave={toggle} />)}
                {data.saved.length < 3 && <Tile to="/flats" tone="sun" icon={Search} {...u.browse} className="[&>a>span]:min-h-56" />}
              </div>
            ) : (
              <>
                <EmptyState title={t.emptyTitle} text={t.emptyText} pose={null} className="rounded-[2rem]">
                  <Button asChild><Link to="/flats">{t.browse}</Link></Button>
                </EmptyState>
                <FlatStrip flats={data.others} title={u.examples} className="mt-8" />
              </>
            )}
          </section>
          <div className="grid items-start gap-4 lg:grid-cols-2 2xl:grid-cols-3">
            <section>
              <h2 className="type-subtitle mb-4">{t.search}</h2>
              {data.tracker ? (
                <TrackerCard tracker={data.tracker} />
              ) : (
                <div className="ground-sun space-y-3 rounded-[2rem] p-6 shadow-card">
                  <p>{t.trackText}</p>
                  <Button onClick={() => store.trackers.add(flatSearchTracker()).catch(failed)}>{t.track}</Button>
                </div>
              )}
            </section>
            <section>
              <h2 className="type-subtitle mb-4">{t.group}</h2>
              <div className="ground-lagoon space-y-3 rounded-[2rem] p-6 shadow-card">
                {data.group ? (
                  <>
                    <p className="font-bold">{t.groupMembers(data.group.size)}</p>
                    {(() => {
                      const entered = data.group.members.filter((p) => p.budget != null).length;
                      if (entered === data.group.members.length) return <p>{t.groupBudget(data.group.totalBudget)}</p>;
                      return (
                        <p>
                          {entered > 0 && <>{t.groupBudgetPartial(data.group.totalBudget)}<br /></>}
                          <span className="font-bold">{appText.group.entered(entered, data.group.members.length)}</span>
                        </p>
                      );
                    })()}
                    {!!data.groupFlats.length && (
                      <div>
                        <p className="text-sm font-bold">{t.groupFlats}</p>
                        <ul className="mt-1">
                          {data.groupFlats.map((f) => (
                            <li key={f.id} className="flex items-center justify-between gap-2">
                              <Link to={`/flats/${f.id}`} className="py-2 text-sm font-semibold text-primary-text underline-offset-4 hover:underline">{f.title}</Link>
                              <Button variant="ghost" size="sm" onClick={() => store.groups.removeFlat(f.id).catch(failed)} aria-label={`${t.removeFromGroup}: ${f.title}`}>{t.removeFromGroup}</Button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </>
                ) : (
                  <p>{t.groupNone}</p>
                )}
                <Button variant="outline" asChild>
                  {data.group ? <Link to="/dashboard/roommates/group">{t.openGroup}</Link> : <Link to="/dashboard/roommates">{t.findRoommates}</Link>}
                </Button>
              </div>
            </section>
            <Tile to="/dashboard/help" tone="depth" icon={LifeBuoy} className="lg:col-span-2 2xl:col-span-1 2xl:mt-11" {...u.help} />
          </div>
        </div>
      )}
    </>
  );
}
