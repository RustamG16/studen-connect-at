import { Users, House } from "lucide-react";
import { Link } from "react-router-dom";
import ConfirmDialog from "@/components/cards/ConfirmDialog";
import EmptyState from "@/components/cards/EmptyState";
import ProfileCard from "@/components/cards/ProfileCard";
import AppHero from "@/components/app/AppHero";
import Tile from "@/components/app/Tile";
import { usePageTitle } from "@/components/layout/usePageTitle";
import { trackRoommateStep } from "@/components/app/trackStep";
import { failed } from "@/components/app/util";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { store } from "@/data/store";
import { useStoreQuery } from "@/data/store/hooks";
import { appText } from "@/i18n/en/app";
import { common } from "@/i18n/en/common";
import { groupCities } from "@/lib/groupCities";

const t = appText.group;
const u = appText.ui;

export default function Group() {
  usePageTitle(common.pageTitles.group);
  const { user } = useAuth();
  const { data } = useStoreQuery(async (s) => {
    const [view, flats] = await Promise.all([s.groups.mine(), s.flats.list()]);
    return { view, flats: flats.filter((f) => view?.group.flatIds.includes(f.id)) };
  });
  const view = data?.view;
  const query = new URLSearchParams();
  /* A missing budget would make the total too low and hide every flat, so the price filter waits. */
  const entered = view?.members.filter((p) => p.budget != null).length ?? 0;
  const missing = !!view && entered < view.members.length;
  const mineMissing = !!view?.members.some((p) => p.id === user?.id && p.budget == null);
  if (view?.totalBudget && !missing) query.set("budget", String(view.totalBudget));
  if (view) query.set("rooms", String(view.size));
  const { cities, byCity, without } = groupCities(view?.members ?? []);
  const names = (people: { id: string; name: string }[]) => people.map((p) => (p.id === user?.id ? t.you : p.name)).join(", ");
  if (cities.length === 1 && !without.length) query.set("city", cities[0]);

  return (
    <>
      <AppHero title={t.title} lead={t.lead} libi={view && view.size > 1 ? t.libi(view.size) : undefined} pose="box" />
      {data && !view && (
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] xl:gap-6">
          <EmptyState title={t.emptyTitle} text={t.emptyText} pose={null} className="justify-center rounded-[2rem] py-14">
            <Button variant="warm" asChild><Link to="/dashboard/roommates/matches">{t.matches}</Link></Button>
          </EmptyState>
          <div className="grid gap-4">
            <Tile to="/dashboard/roommates" tone="lagoon" icon={Users} {...u.roommates} />
            <Tile to="/flats" tone="depth" icon={House} {...u.browse} />
          </div>
        </div>
      )}
      {view && (
        <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,28rem)] xl:gap-6">
          <section className="space-y-3" aria-label={t.members}>
            {view.size > 1 && cities.length > 1 && (
              <div role="note" data-city-warning className="ground-sun rounded-3xl p-4 text-sm font-semibold md:p-5">
                <p>{t.cities(byCity.map(([city, people]) => `${city} (${names(people)})`).join(", "))}</p>
                <Link to="/dashboard/roommates/profile?step=5" className="mt-1 inline-block py-1 font-bold underline underline-offset-4">{t.changeCity}</Link>
              </div>
            )}
            {view.size > 1 && !!without.length && <p className="px-1 text-sm text-ink-2">{t.noCity(names(without))}</p>}
            {view.members.map((p) => {
              const self = p.id === user?.id;
              return (
                <ProfileCard
                  key={p.id}
                  profile={self ? { ...p, name: `${p.name} (${t.you})` } : p}
                  variant="row"
                  actions={self ? undefined : (
                    <Button size="sm" variant="ghost" aria-label={`${t.remove}: ${p.name}`} onClick={() => store.groups.removeMember(p.id).catch(failed)}>{t.remove}</Button>
                  )}
                />
              );
            })}
            <Button variant="outline" asChild><Link to="/dashboard/roommates/matches">{t.addMore}</Link></Button>
            {!!data!.flats.length && (
              <div className="surface-card p-4">
                <h2 className="text-base">{t.looking}</h2>
                <ul>
                  {data!.flats.map((f) => (
                    <li key={f.id} className="flex items-center justify-between gap-2">
                      <Link to={`/flats/${f.id}`} className="py-2 text-sm font-semibold text-primary-text hover:underline">{f.title}</Link>
                      <Button size="sm" variant="ghost" aria-label={`${t.removeFlat}: ${f.title}`} onClick={() => store.groups.removeFlat(f.id).catch(failed)}>{t.removeFlat}</Button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
          <aside className="on-dark space-y-3 rounded-[2rem] bg-depth p-6 text-white md:p-8">
            <p className="w-fit rounded-full bg-warm px-3 py-0.5 text-sm font-bold text-ink">{missing ? t.totalPartial : t.total}</p>
            {/* With no budget at all there is no sum to show. */}
            {entered > 0 && (
              <>
                <p className="type-page text-white">€{view.totalBudget}</p>
                <p className="text-white/80">{t.perMonth}</p>
              </>
            )}
            {missing ? <p className="text-sm font-bold text-white">{t.entered(entered, view.members.length)}</p> : <p className="text-xs text-white/80">{t.totalHelp}</p>}
            {missing && (
              <p className="text-xs text-white/80">
                {t.missing}{" "}
                {mineMissing && <Link to="/dashboard/roommates/profile?step=4" className="inline-block py-1 font-bold text-white underline underline-offset-4">{t.addBudget}</Link>}
              </p>
            )}
            <div className="flex flex-col gap-2 pt-2">
              <Button variant="warm" asChild>
                <Link to={`/flats?${query}`} onClick={() => void trackRoommateStep("flats")}>{t.flats}</Link>
              </Button>
              <ConfirmDialog
                title={t.leaveTitle}
                description={t.leaveText}
                confirmLabel={t.leave}
                onConfirm={() => void store.groups.leave().catch(failed)}
                trigger={<Button variant="pill-light">{t.leave}</Button>}
              />
            </div>
            <p className="text-xs text-white/80">{t.agree}</p>
          </aside>
        </div>
      )}
    </>
  );
}
