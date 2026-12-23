import { Link } from "react-router-dom";
import { Check, ListChecks, Euro, LifeBuoy } from "lucide-react";
import LibiLine from "@/components/family/LibiLine";
import { FlatPhoto } from "@/components/cards/FlatCard";
import ExampleBadge from "@/components/cards/ExampleBadge";
import TrackerCard from "@/components/cards/TrackerCard";
import { Mascot } from "@/components/family/Mascot";
import PageHeader from "@/components/layout/PageHeader";
import { usePageTitle } from "@/components/layout/usePageTitle";
import FlatStrip from "@/components/app/FlatStrip";
import Tile from "@/components/app/Tile";
import OffersSlot from "@/components/app/OffersSlot";
import { failed } from "@/components/app/util";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { store } from "@/data/store";
import { useStoreQuery } from "@/data/store/hooks";
import type { Tracker } from "@/data/types";
import { appText } from "@/i18n/en/app";
import { common } from "@/i18n/en/common";
import { useGsapReveal } from "@/lib/motion";

const t = appText.overview;
const u = appText.ui;
const stat = "group relative flex h-full flex-col gap-1 overflow-hidden rounded-[2rem] p-5 shadow-card transition-[transform,box-shadow] duration-300 hover:shadow-card-hover motion-safe:hover:-translate-y-1";

const home: Record<Tracker["kind"], { to: string; label: string }> = {
  bonus: { to: "/dashboard/bonuses", label: t.openBonuses },
  "flat-search": { to: "/dashboard/flats", label: t.openFlats },
  "roommate-search": { to: "/dashboard/roommates", label: t.openRoommates },
  service: { to: "/dashboard/services", label: t.openServices },
};

const greeting = () => {
  const hour = new Date().getHours();
  return hour < 12 ? t.morning : hour < 18 ? t.afternoon : t.evening;
};

interface Priority {
  title: string;
  text: string;
  action: { label: string; to?: string; href?: string };
  step?: { trackerId: string; stepId: string };
}

export default function Overview() {
  usePageTitle(common.pageTitles.overview);
  const { user } = useAuth();
  const { data } = useStoreQuery(async (s) => {
    const [account, trackers, saved, matches, profile, flats] = await Promise.all([s.account.get(), s.trackers.list(), s.saved.list(), s.matches.list(), s.profiles.mine(), s.flats.list()]);
    return { account, trackers, saved, matches, profile, flats };
  });
  const ref = useGsapReveal([!!data]);
  const name = (data?.account?.name ?? user?.name ?? "").split(" ")[0];
  const isNew = data && !data.trackers.length && !data.saved.length && !data.matches.length && !data.profile;

  /* One next step: the tracker already started wins, then any open one, then what the account is missing. */
  let priority: Priority | null = null;
  if (data && !isNew) {
    const open = data.trackers.filter((x) => x.steps.some((s) => !s.doneAt));
    const tracker = open.find((x) => x.steps.some((s) => s.doneAt)) ?? open[0];
    /* With no address to write to, "say hello" is not a next step: the group is. */
    const silent = data.matches.length > 0 && !data.matches.some((m) => m.profile.contact);
    const step = tracker?.steps.find((s) => !s.doneAt && !(silent && s.id === "match"));
    const group: Priority = { title: t.groupTitle, text: t.groupText, action: { label: t.goMatches, to: "/dashboard/roommates/matches" } };
    if (silent && tracker?.kind === "roommate-search" && (!step || step.id === "group")) {
      priority = group;
    } else if (tracker && step) {
      priority = {
        title: step.label,
        text: t.inTracker(tracker.title),
        action: step.action ?? { label: home[tracker.kind].label, to: home[tracker.kind].to },
        step: { trackerId: tracker.id, stepId: step.id },
      };
    } else if (!data.profile) priority = { title: t.createProfileTitle, text: t.createProfileText, action: { label: t.createProfile, to: "/dashboard/roommates/profile" } };
    else if (silent) priority = group;
    else if (data.matches.length) priority = { title: t.matchTitle, text: t.matchText, action: { label: t.goMatches, to: "/dashboard/roommates/matches" } };
    else if (data.saved.length) priority = { title: t.savedTitle, text: t.savedText, action: { label: t.goSaved, to: "/dashboard/flats" } };
    else priority = { title: t.swipeTitle, text: t.swipeText, action: { label: t.goSwipe, to: "/dashboard/roommates" } };
  }

  const savedFlats = data?.flats.filter((f) => data.saved.includes(f.id)) ?? [];
  const others = data?.flats.filter((f) => !data.saved.includes(f.id)) ?? [];
  const profileState = data?.profile ? (data.profile.hidden ? t.profileHidden : t.profileReady) : t.profileMissing;

  return (
    <div ref={ref}>
      <PageHeader title={name ? `${greeting()}, ${name}` : greeting()} lead={t.lead} className="pb-5" />
      {data && (
        <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
          <section data-reveal className="on-dark relative flex min-h-[20rem] flex-col overflow-hidden rounded-[2rem] bg-depth p-6 text-white md:p-8 lg:col-span-7 lg:row-span-2 xl:col-span-8 3xl:p-12">
            <span aria-hidden className="absolute -bottom-24 -right-20 h-72 w-72 rounded-full bg-warm md:h-96 md:w-96 lg:h-72 lg:w-72 xl:h-96 xl:w-96 3xl:h-[28rem] 3xl:w-[28rem]" />
            <div className="relative z-10 max-w-xl pb-40 sm:pb-0 sm:pr-40 lg:pr-24 xl:pr-44">
              {priority ? (
                <>
                  <p className="w-fit rounded-full bg-warm px-3 py-0.5 text-sm font-bold text-ink">{t.nextStep}</p>
                  <h2 className="type-page mt-3 text-white">{priority.title}</h2>
                  <p className="type-lead mt-3 text-white/85">{priority.text}</p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Button variant="warm" size="lg" asChild>
                      {priority.action.to ? (
                        <Link to={priority.action.to}>{priority.action.label}</Link>
                      ) : (
                        <a href={priority.action.href} target="_blank" rel="noreferrer">{priority.action.label}</a>
                      )}
                    </Button>
                    {priority.step && (
                      <Button variant="pill-light" size="lg" onClick={() => store.trackers.tick(priority!.step!.trackerId, priority!.step!.stepId).catch(failed)}>
                        <Check aria-hidden />
                        {t.mark}
                      </Button>
                    )}
                  </div>
                </>
              ) : (
                <>
                  <h2 className="type-page text-white">{t.emptyTitle}</h2>
                  <p className="type-lead mt-3 text-white/85">{t.emptyText}</p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Button variant="warm" size="lg" asChild><Link to="/bonuses">{t.checkBonuses}</Link></Button>
                    <Button size="lg" asChild><Link to="/flats">{t.findFlat}</Link></Button>
                    <Button variant="pill-light" size="lg" asChild><Link to="/dashboard/roommates/profile">{t.findRoommates}</Link></Button>
                  </div>
                  <LibiLine face={false} className="mt-5 [&>span]:bg-surface">{t.libi}</LibiLine>
                </>
              )}
            </div>
            <Mascot pose={isNew ? "welcome" : "checklist"} size={340} priority className="absolute -bottom-2 right-4 w-32 sm:w-40 lg:w-32 xl:w-48 3xl:right-10 3xl:w-64" />
          </section>

          <div data-reveal className="lg:col-span-5 xl:col-span-4">
            <Link to="/dashboard/flats" className={`${stat} ground-sun`}>
              <span className="text-sm font-bold">{t.savedFlats}</span>
              <span className="type-page">{data.saved.length}</span>
              {savedFlats.length ? (
                <span className="mt-auto flex gap-2 pt-2">
                  {savedFlats.slice(0, 3).map((f) => (
                    <span key={f.id} className="relative block aspect-[4/3] w-1/3 overflow-hidden rounded-2xl">
                      <FlatPhoto flat={f} bare sizes="12vw" />
                      {f.isExample && <ExampleBadge className="absolute left-1 top-1 !px-1.5 !text-[10px]" />}
                    </span>
                  ))}
                </span>
              ) : (
                <span className="mt-auto max-w-[14rem] text-sm font-semibold">{u.saveHint}</span>
              )}
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 lg:col-span-5 lg:gap-5 xl:col-span-4">
            <div data-reveal>
              <Link to="/dashboard/roommates/matches" className={`${stat} ground-lagoon min-h-44`}>
                <span className="text-sm font-bold">{t.matches}</span>
                <span className="type-page">{data.matches.length}</span>
              </Link>
            </div>
            <div data-reveal>
              <Link to="/dashboard/roommates/profile" className={`${stat} min-h-44 bg-surface`}>
                <span className="text-sm font-bold">{t.profile}</span>
                <span className="type-subtitle">{profileState}</span>
              </Link>
            </div>
          </div>
        </div>
      )}

      {!!data?.trackers.length && (
        <>
          <h2 className="type-subtitle mb-4 mt-10">{t.trackers}</h2>
          <div className="grid items-start gap-4 sm:grid-cols-[repeat(auto-fit,minmax(18rem,1fr))] lg:gap-5">
            {data.trackers.map((x) => (
              <div key={x.id} data-reveal>
                <TrackerCard tracker={x} compact removable={false} className="rounded-[2rem]" />
                <Link to={home[x.kind].to} className="mt-1 inline-flex min-h-10 items-center px-2 text-sm font-bold text-primary-text underline-offset-4 hover:underline">
                  {home[x.kind].label}
                </Link>
              </div>
            ))}
          </div>
        </>
      )}

      {data && (
        <>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3 xl:gap-5">
            <Tile to="/dashboard/checklist" tone="lagoon" icon={ListChecks} {...u.checklist} />
            <Tile to="/dashboard/bonuses" tone="warm" icon={Euro} {...u.myBonuses} />
            <Tile to="/dashboard/help" icon={LifeBuoy} className="sm:col-span-2 xl:col-span-1" {...u.help} />
          </div>
          <FlatStrip flats={others} title={u.examples} className="mt-10" />
        </>
      )}
      <OffersSlot />
    </div>
  );
}
