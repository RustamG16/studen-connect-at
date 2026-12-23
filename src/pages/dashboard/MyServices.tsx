import { Euro, Scale, CircleHelp } from "lucide-react";
import { Link } from "react-router-dom";
import ConfirmDialog from "@/components/cards/ConfirmDialog";
import EmptyState from "@/components/cards/EmptyState";
import MailtoButton from "@/components/cards/MailtoButton";
import TrackerCard from "@/components/cards/TrackerCard";
import AppHero from "@/components/app/AppHero";
import Tile, { Split } from "@/components/app/Tile";
import { usePageTitle } from "@/components/layout/usePageTitle";
import { failed } from "@/components/app/util";
import { Button } from "@/components/ui/button";
import { getService } from "@/data/services";
import { store } from "@/data/store";
import { useStoreQuery } from "@/data/store/hooks";
import type { ServiceRequest } from "@/data/types";
import { appText } from "@/i18n/en/app";
import { common } from "@/i18n/en/common";
import { formatDate } from "@/lib/format";
import { useGsapReveal } from "@/lib/motion";

const t = appText.services;
const u = appText.ui;

export default function MyServices() {
  usePageTitle(common.pageTitles.myServices);
  const { data } = useStoreQuery(async (s) => {
    const [requests, trackers] = await Promise.all([s.services.list(), s.trackers.list()]);
    return { requests, trackers: trackers.filter((x) => x.kind === "service") };
  });
  const ref = useGsapReveal([!!data]);
  const empty = data && !data.requests.length && !data.trackers.length;

  const remove = async (request: ServiceRequest) => {
    try {
      const tracker = data?.trackers.find((x) => x.refId === request.serviceId);
      if (tracker) await store.trackers.remove(tracker.id);
      await store.services.remove(request.id);
    } catch {
      failed();
    }
  };

  return (
    <>
      <AppHero title={t.title} lead={t.lead} pose="explain" tone="lagoon" actions={empty ? undefined : <Button variant="warm" asChild><Link to="/services">{t.browse}</Link></Button>} />
      <div ref={ref}>
      <Split
        aside={
          <>
            <Tile to="/dashboard/bonuses" tone="warm" icon={Euro} {...u.myBonuses} />
            <Tile to="/legal-help" tone="depth" icon={Scale} {...u.legal} />
            <Tile to="/faq" icon={CircleHelp} className="sm:col-span-2 xl:col-span-1" {...u.faq} />
          </>
        }
      >
      {empty && (
        <EmptyState title={t.emptyTitle} text={t.emptyText} pose={null} className="rounded-[2rem] py-14">
          <Button variant="warm" asChild><Link to="/services">{t.browse}</Link></Button>
        </EmptyState>
      )}
      {!!data?.requests.length && (
        <section>
          <h2 className="type-subtitle mb-4">{t.requests}</h2>
          <ul className="space-y-3">
            {data.requests.map((r) => {
              const name = getService(r.serviceId)?.name ?? t.retired;
              const mail = r.serviceId in common.serviceMail ? common.serviceMail[r.serviceId as keyof typeof common.serviceMail] : null;
              return (
                <li key={r.id} data-reveal className="surface-card flex flex-wrap items-center justify-between gap-3 rounded-3xl p-5">
                  <div>
                    <p className="font-bold">{name}</p>
                    <p className="text-sm text-ink-2">{t.opened(formatDate(r.createdAt))}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {mail && <MailtoButton size="sm" variant="outline" {...mail}>{t.again}</MailtoButton>}
                    <ConfirmDialog
                      title={t.removeTitle}
                      description={t.removeText}
                      confirmLabel={t.remove}
                      onConfirm={() => void remove(r)}
                      trigger={<Button variant="ghost" size="sm">{t.remove}</Button>}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      )}
      <div className="grid items-start gap-4 sm:grid-cols-[repeat(auto-fit,minmax(19rem,1fr))]">
        {data?.trackers.map((x) => <TrackerCard key={x.id} tracker={x} className="rounded-[2rem]" />)}
      </div>
      </Split>
      </div>
    </>
  );
}
