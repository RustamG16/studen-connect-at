import { Link } from "react-router-dom";
import { Check, ListChecks, Euro, LifeBuoy } from "lucide-react";
import { FlatPhoto } from "@/components/cards/FlatCard";
import ExampleBadge from "@/components/cards/ExampleBadge";
import TrackerCard from "@/components/app/TrackerCard";
import { Mascot } from "@/components/family/Mascot";
import PageHeader from "@/components/layout/PageHeader";
import { usePageTitle } from "@/components/layout/usePageTitle";
import FlatStrip from "@/components/app/FlatStrip";
import Tile from "@/components/app/Tile";
import OffersSlot from "@/components/app/OffersSlot";
import { failed } from "@/components/app/util";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { useStoreQuery } from "@/data/store/hooks";
import type { Tracker } from "@/data/types";
import { appText } from "@/i18n/en/app";
import { common } from "@/i18n/en/common";
import { useGsapReveal } from "@/lib/motion";
import { loadStepState, mainStep } from "@/lib/nextStep";
import { setStep } from "@/lib/sharedTicks";
import { cn } from "@/lib/utils";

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

export default function Overview() {
  usePageTitle(common.pageTitles.overview);
  const { user } = useAuth();
  const { data } = useStoreQuery(async (s) => {
    const [account, trackers, saved, flats, state] = await Promise.all([s.account.get(), s.trackers.list(), s.saved.list(), s.flats.list(), loadStepState(s)]);
    return { account, trackers, saved, flats, state, matches: state.matches, profile: state.profile };
  });
  const ref = useGsapReveal([!!data]);
  const name = (data?.account?.name ?? user?.name ?? "").split(" ")[0];
  const isNew = data && !data.trackers.length && !data.saved.length && !data.matches.length && !data.profile;

  const step = data && !isNew ? mainStep(data.trackers, data.state) : null;
  const priority = step && {
    ...step,
    text: step.from ? t.inTracker(step.from.title) : step.text,
    action: step.action ?? (step.from ? { label: home[step.from.kind].label, to: home[step.from.kind].to } : undefined),
  };

  const savedFlats = data?.flats.filter((f) => data.saved.includes(f.id)) ?? [];
  const others = data?.flats.filter((f) => !data.saved.includes(f.id)) ?? [];
  const profileState = data?.profile ? (data.profile.hidden ? t.profileHidden : t.profileReady) : t.profileMissing;

  return (
    <div ref={ref}>
      <PageHeader title={name ? `${greeting()}, ${name}` : greeting()} lead={t.lead} className="pb-5" />
      {data && (
        <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
          <section data-reveal className={cn("on-dark relative flex min-h-[20rem] flex-col overflow-hidden rounded-[2rem] bg-depth p-6 text-white md:p-8 3xl:p-12", isNew ? "lg:col-span-12" : "lg:col-span-7 lg:row-span-2 xl:col-span-8")}>
            <span aria-hidden className="absolute -bottom-24 -right-20 h-72 w-72 rounded-full bg-warm md:h-96 md:w-96 lg:h-72 lg:w-72 xl:h-96 xl:w-96 3xl:h-[28rem] 3xl:w-[28rem]" />
            <div className="relative z-10 max-w-xl pb-40 sm:pb-0 sm:pr-40 lg:pr-24 xl:pr-44">
              {priority ? (
                <>
                  <p className="w-fit rounded-full bg-warm px-3 py-0.5 text-sm font-bold text-ink">{t.nextStep}</p>
                  <h2 data-next-step className="type-page mt-3 text-white">{priority.label}</h2>
                  <p className="type-lead mt-3 text-white/85">{priority.text}</p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    {priority.action && (
                      <Button variant="warm" size="lg" asChild>
                        {priority.action.to ? (
                          <Link to={priority.action.to}>{priority.action.label}</Link>
                        ) : (
                          <a href={priority.action.href} target="_blank" rel="noreferrer">{priority.action.label}</a>
                        )}
                      </Button>
                    )}
                    {priority.canMark && priority.from && priority.id && (
                      <Button variant="pill-light" size="lg" onClick={() => setStep(priority.from!, priority.id!, true).catch(failed)}>
                        <Check aria-hidden />
                        {t.mark}
                      </Button>
                    )}
                  </div>
                </>
              ) : (
                <>
                  <p className="w-fit rounded-full bg-warm px-3 py-0.5 text-sm font-bold text-ink">{t.firstStep}</p>
                  <h2 className="type-page mt-3 text-white">{t.emptyTitle}</h2>
                  <p className="type-lead mt-3 text-white/85">{t.emptyText}</p>
                  <Button variant="warm" size="lg" className="mt-6" asChild><Link to="/first-weeks">{t.firstWeeks}</Link></Button>
                  <p className="mt-4 flex flex-wrap items-center gap-x-4 text-sm text-white/85">
                    <span>{t.orStart}</span>
                    {[["/bonuses", t.checkBonuses], ["/flats", t.findFlat], ["/dashboard/roommates/profile", t.findRoommates]].map(([to, label]) => (
                      <Link key={to} to={to} className="inline-flex min-h-10 items-center font-bold text-white underline underline-offset-4">{label}</Link>
                    ))}
                  </p>
                </>
              )}
            </div>
            <Mascot pose={isNew ? "welcome" : "checklist"} size={340} priority className="absolute -bottom-2 right-4 w-32 sm:w-40 lg:w-32 xl:w-48 3xl:right-10 3xl:w-64" />
          </section>

          {/* A new account has nothing to count yet. */}
          {!isNew && <>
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
              <Link to="/dashboard/roommates/matches" className={`${stat} ground-lagoon`}>
                <span className="text-sm font-bold">{t.matches}</span>
                <span className="type-page">{data.matches.length}</span>
                {data.matches.length ? (
                  <span className="mt-auto space-y-1 text-sm">
                    {data.matches.slice(0, 3).map((m) => (
                      <span key={m.profile.id} className="block break-words">
                        <span className="font-bold">{m.profile.name}</span>
                        {m.profile.isExample && ` (${common.labels.example})`}: {m.profile.contact ? t.matchContact : t.matchNoContact}
                      </span>
                    ))}
                    <span className="block font-semibold">{t.matchesGroup(data.state.others)}</span>
                  </span>
                ) : (
                  <span className="mt-auto text-sm font-semibold">{t.matchesNone}</span>
                )}
              </Link>
            </div>
            <div data-reveal>
              <Link to="/dashboard/roommates/profile" className={`${stat} bg-surface`}>
                <span className="text-sm font-bold">{t.profile}</span>
                <span className="type-subtitle">{profileState}</span>
                {data.profile ? (
                  <span className="mt-auto space-y-1 text-sm">
                    <span className="block font-semibold">
                      {[data.profile.city, data.profile.budget != null && `${common.labels.budget} €${data.profile.budget}`].filter(Boolean).join(", ")}
                    </span>
                    <span className="block">{data.profile.contact ? t.contactOn : t.contactOff}</span>
                  </span>
                ) : (
                  <span className="mt-auto text-sm font-semibold">{t.profileNone}</span>
                )}
              </Link>
            </div>
          </div>
          </>}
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
