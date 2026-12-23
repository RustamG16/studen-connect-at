import { createPortal } from "react-dom";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Heart, Users } from "lucide-react";
import FlatStrip from "@/components/app/FlatStrip";
import Gallery from "@/components/app/Gallery";
import Tile from "@/components/app/Tile";
import { toast } from "sonner";
import EmptyState from "@/components/cards/EmptyState";
import { FlatBadges } from "@/components/cards/FlatCard";
import MailtoButton from "@/components/cards/MailtoButton";
import ReportDialog from "@/components/cards/ReportDialog";
import StatusNote from "@/components/family/StatusNote";
import PageShell from "@/components/layout/PageShell";
import SectionShell from "@/components/layout/SectionShell";
import { Button } from "@/components/ui/button";
import { useAuthIntent } from "@/hooks/useAuthIntent";
import { monthlyTotal, store } from "@/data/store";
import { useStoreQuery } from "@/data/store/hooks";
import type { Flat } from "@/data/types";
import { appText } from "@/i18n/en/app";
import { common } from "@/i18n/en/common";
import { formatDate } from "@/lib/format";
import { useGsapReveal } from "@/lib/motion";

const t = appText.detail;

function Rows({ rows }: { rows: Array<[string, string | number | undefined]> }) {
  return (
    <dl className="divide-y divide-line">
      {rows.filter(([, v]) => v != null && v !== "").map(([k, v]) => (
        <div key={k} className="flex justify-between gap-4 py-2 text-sm">
          <dt className="text-ink-2">{k}</dt>
          <dd className="text-right font-bold">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function Detail({ flat, saved }: { flat: Flat; saved: boolean }) {
  const run = useAuthIntent();
  const navigate = useNavigate();
  const failed = () => toast.error(t.failed);

  const save = async () => {
    try {
      if (saved) await store.saved.toggle(flat.id);
      else await run({ type: "save-flat", id: flat.id });
    } catch {
      failed();
    }
  };
  const withGroup = async () => {
    try {
      if ((await run({ type: "group-flat", id: flat.id }, "/dashboard/roommates/group")) === "done") navigate("/dashboard/roommates/group");
    } catch {
      failed();
    }
  };
  const card = "surface-card rounded-3xl p-5 md:p-6";

  return (
    <div className="space-y-5">
      <Gallery
        photos={flat.photos}
        title={flat.title}
        overlay={
          <>
            <FlatBadges flat={flat} className="pointer-events-none absolute left-4 top-4" />
            <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-ink px-4 py-2 text-lg font-extrabold text-white md:bottom-4 md:left-4 md:text-2xl">
              €{monthlyTotal(flat)} <span className="text-sm font-semibold">{common.labels.perMonth}</span>
            </span>
          </>
        }
      />
      <div>
        <h1 className="type-page">{flat.title}</h1>
        <p className="type-lead mt-2 text-ink-2">{[flat.district, flat.city].filter(Boolean).join(", ")}</p>
        <ul className="mt-3 flex flex-wrap gap-2 text-sm font-bold">
          <li className="ground-sun rounded-full px-4 py-1.5">{flat.rooms} {flat.rooms === 1 ? common.labels.room : common.labels.rooms}</li>
          <li className="ground-lagoon rounded-full px-4 py-1.5">{flat.size} {common.labels.sqm}</li>
          <li className="rounded-full bg-muted px-4 py-1.5">{common.labels.from} {formatDate(flat.availableFrom)}</li>
        </ul>
      </div>
      {flat.isExample && <StatusNote>{t.exampleHint}</StatusNote>}
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_22.5rem] 3xl:grid-cols-[minmax(0,1fr)_26rem]">
      <div className="space-y-4">
        <section className={card}>
          <h2 className="type-subtitle mb-2">{t.about}</h2>
          <p className="whitespace-pre-line">{flat.description}</p>
          {!!flat.features.length && (
            <ul className="mt-3 flex flex-wrap gap-1.5 text-sm font-semibold">
              {flat.features.map((f) => <li key={f} className="rounded-full bg-muted px-3 py-1">{f}</li>)}
            </ul>
          )}
        </section>
        <div className="grid gap-4 md:grid-cols-2">
          <section className={card}>
            <h2 className="type-subtitle mb-2">{t.costs}</h2>
            <Rows rows={[[t.rent, `€${flat.rent}`], [t.running, `€${flat.costs}`], [t.total, `€${monthlyTotal(flat)}`], [t.deposit, flat.deposit != null ? `€${flat.deposit}` : undefined], [t.commission, t.commissionNone]]} />
            <p className="mt-2 text-xs text-ink-2">{t.ask}</p>
          </section>
          <section className={card}>
            <h2 className="type-subtitle mb-2">{t.energy}</h2>
            <Rows rows={[[t.hwb, flat.hwb], [t.eeb, flat.eeb], [t.fgee, flat.fgee], [t.energyClass, flat.energyClass], [t.exemption, flat.energyExemption && common.exemptions[flat.energyExemption]]]} />
            {!flat.energyExemption && <p className="mt-2 text-xs text-ink-2">{t.energyHelp}</p>}
          </section>
        </div>
      </div>

      <aside className="space-y-4 lg:sticky lg:top-24">
        <div className={`${card} space-y-3`}>
          <p><span className="type-title">€{monthlyTotal(flat)}</span> <span className="text-ink-2">{common.labels.perMonth}</span></p>
          <div className="flex flex-col gap-2">
            <MailtoButton variant="warm" size="lg" to={flat.realtor.email} subject={t.subject(flat.title)} body={t.body(flat.realtor.name, flat.title, flat.city)}>{t.contact}</MailtoButton>
            {!flat.isExample && <p className="text-xs text-ink-2">{t.contactHint}</p>}
            <Button variant="outline" onClick={() => void save()} aria-pressed={saved}>
              <Heart className={saved ? "fill-warm" : ""} aria-hidden />
              {saved ? t.saved : t.save}
            </Button>
            <Button onClick={() => void withGroup()}>
              <Users aria-hidden />
              {t.group}
            </Button>
            <div className="flex justify-center">
              <ReportDialog targetType="flat" targetId={flat.id} />
            </div>
          </div>
        </div>
        <section className={card}>
          <h2 className="type-subtitle mb-2">{t.realtor}</h2>
          <p className="font-bold">{flat.realtor.company || flat.realtor.name}</p>
          <div className="text-sm text-ink-2">
            {flat.realtor.company && <p>{flat.realtor.name}</p>}
            <p>{flat.realtor.address}</p>
            <p className="break-all">{flat.realtor.email}</p>
            {flat.realtor.phone && <p>{flat.realtor.phone}</p>}
            {flat.realtor.registration && <p>{t.registration}: {flat.realtor.registration}</p>}
            {!flat.isExample && <p className="mt-2 text-xs">{t.notChecked}</p>}
          </div>
        </section>
      </aside>
      </div>
      {/* Outside the page wrapper: its route-fade transform would pin "fixed" to the page, not the screen. */}
      {createPortal(
        <div data-contact-bar className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-3 border-t border-line bg-surface px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-card-hover lg:hidden">
          <p className="leading-tight">
            <span className="block text-xl font-extrabold">€{monthlyTotal(flat)}</span>
            <span className="text-xs text-ink-2">{common.labels.perMonth}</span>
          </p>
          <MailtoButton variant="warm" size="lg" to={flat.realtor.email} subject={t.subject(flat.title)} body={t.body(flat.realtor.name, flat.title, flat.city)}>{t.contact}</MailtoButton>
        </div>,
        document.body,
      )}
    </div>
  );
}

export default function FlatDetail() {
  const { id = "" } = useParams();
  const { data, loading } = useStoreQuery(async (s) => {
    const [flat, saved] = await Promise.all([s.flats.get(id), s.saved.list()]);
    return { flat, saved: saved.includes(id) };
  }, [id]);

  const flat = data?.flat;
  const { data: others } = useStoreQuery(async (s) => (flat ? (await s.flats.list({ city: flat.city })).filter((f) => f.id !== flat.id) : []), [flat?.id]);
  const reveal = useGsapReveal([!!others?.length]);

  return (
    <PageShell title={data?.flat?.title ?? common.pageTitles.flatDetail} className="!pb-0">
      <div className="page-shell pb-16">
        <Button variant="ghost" size="sm" asChild className="mb-3">
          <Link to="/flats">
            <ArrowLeft aria-hidden />
            {t.back}
          </Link>
        </Button>
        {data?.flat && <Detail key={data.flat.id} flat={data.flat} saved={data.saved} />}
        {!loading && !data?.flat && (
          <EmptyState title={t.missingTitle} text={t.missingText}>
            <Button variant="warm" asChild><Link to="/flats">{t.back}</Link></Button>
          </EmptyState>
        )}
      </div>
      <div ref={reveal}>
        <SectionShell tone="depth" stacked>
          <div className="grid items-center gap-6 lg:grid-cols-[1.5fr_1fr]">
            <div data-reveal>
              <h2 className="type-title">{appText.bands.groupTitle}</h2>
              <p className="type-lead mt-3 max-w-xl text-white/85">{appText.bands.groupText}</p>
            </div>
            <Tile to="/roommates" tone="surface" poses={["welcome", "high-five"]} title={appText.ui.roommates.title} text={appText.ui.roommates.text} action={appText.bands.groupAction} className="text-ink [&_h2]:!text-ink" />
          </div>
        </SectionShell>
        <SectionShell tone="sun" stacked className="!pb-[calc(var(--section-y)+2rem)]">
          <FlatStrip flats={others ?? []} title={appText.ui.moreFlats} />
        </SectionShell>
      </div>
    </PageShell>
  );
}
