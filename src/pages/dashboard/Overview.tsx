import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import EmptyState from "@/components/cards/EmptyState";
import TrackerCard from "@/components/cards/TrackerCard";
import { Mascot } from "@/components/family/Mascot";
import PageHeader from "@/components/layout/PageHeader";
import { usePageTitle } from "@/components/layout/usePageTitle";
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
    const [account, trackers, saved, matches, profile] = await Promise.all([s.account.get(), s.trackers.list(), s.saved.list(), s.matches.list(), s.profiles.mine()]);
    return { account, trackers, saved, matches, profile };
  });
  const ref = useGsapReveal([!!data]);
  const name = (data?.account?.name ?? user?.name ?? "").split(" ")[0];
  const isNew = data && !data.trackers.length && !data.saved.length && !data.matches.length && !data.profile;

  /* One next step: the tracker already started wins, then any open one, then what the account is missing. */
  let priority: Priority | null = null;
  if (data && !isNew) {
    const open = data.trackers.filter((x) => x.steps.some((s) => !s.doneAt));
    const tracker = open.find((x) => x.steps.some((s) => s.doneAt)) ?? open[0];
    const step = tracker?.steps.find((s) => !s.doneAt);
    if (tracker && step) {
      priority = {
        title: step.label,
        text: t.inTracker(tracker.title),
        action: step.action ?? { label: home[tracker.kind].label, to: home[tracker.kind].to },
        step: { trackerId: tracker.id, stepId: step.id },
      };
    } else if (!data.profile) priority = { title: t.createProfileTitle, text: t.createProfileText, action: { label: t.createProfile, to: "/dashboard/roommates/profile" } };
    else if (data.matches.length) priority = { title: t.matchTitle, text: t.matchText, action: { label: t.goMatches, to: "/dashboard/roommates/matches" } };
    else if (data.saved.length) priority = { title: t.savedTitle, text: t.savedText, action: { label: t.goSaved, to: "/dashboard/flats" } };
    else priority = { title: t.swipeTitle, text: t.swipeText, action: { label: t.goSwipe, to: "/dashboard/roommates" } };
  }

  const stats = data && [
    { to: "/dashboard/flats", label: t.savedFlats, value: data.saved.length },
    { to: "/dashboard/roommates/matches", label: t.matches, value: data.matches.length },
    { to: "/dashboard/roommates/profile", label: t.profile, value: data.profile ? (data.profile.hidden ? t.profileHidden : t.profileReady) : t.profileMissing },
  ];

  return (
    <div ref={ref}>
      <PageHeader title={name ? `${greeting()}, ${name}` : greeting()} lead={t.lead} />
      {isNew && (
        <EmptyState title={t.emptyTitle} text={t.emptyText} libi={t.libi} pose="welcome">
          <Button variant="warm" asChild><Link to="/bonuses">{t.checkBonuses}</Link></Button>
          <Button asChild><Link to="/flats">{t.findFlat}</Link></Button>
          <Button variant="outline" asChild><Link to="/dashboard/roommates/profile">{t.findRoommates}</Link></Button>
        </EmptyState>
      )}
      {priority && (
        <section data-reveal className="on-dark relative mb-4 overflow-hidden rounded-3xl bg-depth p-6 text-white md:p-8">
          <div className="relative z-10 max-w-xl sm:pr-4">
            <p className="w-fit rounded-full bg-warm px-3 py-0.5 text-sm font-bold text-ink">{t.nextStep}</p>
            <h2 className="type-title mt-1 text-white">{priority.title}</h2>
            <p className="mt-2 text-white/85">{priority.text}</p>
            <div className="mt-5 flex flex-wrap gap-3">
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
          </div>
          <Mascot pose="checklist" size={170} priority className="absolute -bottom-3 right-4 hidden w-40 lg:block xl:w-48" />
        </section>
      )}
      {data && !isNew && (
        <>
          <div className="grid grid-cols-3 gap-2 md:gap-4">
            {stats!.map((s) => (
              <Link key={s.label} to={s.to} data-reveal className="surface-card flex flex-col justify-between gap-1 p-3 transition-shadow hover:shadow-card-hover md:p-5">
                <span className="text-xs font-semibold text-ink-2 md:text-sm">{s.label}</span>
                <span className={typeof s.value === "number" ? "type-title" : "text-sm font-bold md:text-lg"}>{s.value}</span>
              </Link>
            ))}
          </div>
          {!!data.trackers.length && (
            <>
              <h2 className="type-subtitle mb-4 mt-10">{t.trackers}</h2>
              <div className="grid items-start gap-4 sm:grid-cols-2 xl:grid-cols-3 wide:grid-cols-4">
                {data.trackers.map((x) => (
                  <div key={x.id} data-reveal>
                    <TrackerCard tracker={x} compact removable={false} />
                    <Link to={home[x.kind].to} className="mt-1 inline-flex min-h-10 items-center px-2 text-sm font-bold text-primary-text underline-offset-4 hover:underline">
                      {home[x.kind].label}
                    </Link>
                  </div>
                ))}
              </div>
            </>
          )}
        </>
      )}
      <OffersSlot />
    </div>
  );
}
