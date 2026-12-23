import { Link } from "react-router-dom";
import EmptyState from "@/components/cards/EmptyState";
import FlatCard from "@/components/cards/FlatCard";
import TrackerCard from "@/components/cards/TrackerCard";
import PageHeader from "@/components/layout/PageHeader";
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

export default function MyFlats() {
  usePageTitle(common.pageTitles.myFlats);
  const { data } = useStoreQuery(async (s) => {
    const [ids, all, trackers, group] = await Promise.all([s.saved.list(), s.flats.list(), s.trackers.list(), s.groups.mine()]);
    return {
      saved: all.filter((f) => ids.includes(f.id)),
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
      <PageHeader title={t.title} lead={t.lead} actions={<Button variant="warm" asChild><Link to="/flats">{t.browse}</Link></Button>} />
      {data && (
        <div className="space-y-10">
          <section>
            <h2 className="type-subtitle mb-4">{t.saved}</h2>
            {data.saved.length ? (
              <div ref={ref} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 4xl:grid-cols-5">
                {data.saved.map((f) => <FlatCard key={f.id} flat={f} saved onToggleSave={toggle} />)}
              </div>
            ) : (
              <EmptyState title={t.emptyTitle} text={t.emptyText} pose="key">
                <Button asChild><Link to="/flats">{t.browse}</Link></Button>
              </EmptyState>
            )}
          </section>
          <div className="grid items-start gap-4 lg:grid-cols-2">
            <section>
              <h2 className="type-subtitle mb-4">{t.search}</h2>
              {data.tracker ? (
                <TrackerCard tracker={data.tracker} />
              ) : (
                <div className="surface-card space-y-3 p-5">
                  <p className="text-ink-2">{t.trackText}</p>
                  <Button onClick={() => store.trackers.add(flatSearchTracker()).catch(failed)}>{t.track}</Button>
                </div>
              )}
            </section>
            <section>
              <h2 className="type-subtitle mb-4">{t.group}</h2>
              <div className="surface-card space-y-3 p-5">
                {data.group ? (
                  <>
                    <p className="font-bold">{t.groupMembers(data.group.size)}</p>
                    <p>{t.groupBudget(data.group.totalBudget)}</p>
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
                  <p className="text-ink-2">{t.groupNone}</p>
                )}
                <Button variant="outline" asChild>
                  {data.group ? <Link to="/dashboard/roommates/group">{t.openGroup}</Link> : <Link to="/dashboard/roommates">{t.findRoommates}</Link>}
                </Button>
              </div>
            </section>
          </div>
        </div>
      )}
    </>
  );
}
