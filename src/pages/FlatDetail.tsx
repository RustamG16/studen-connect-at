import { useState } from "react";
import { createPortal } from "react-dom";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Heart, Users } from "lucide-react";
import { toast } from "sonner";
import EmptyState from "@/components/cards/EmptyState";
import ExampleBadge from "@/components/cards/ExampleBadge";
import { FlatPhoto } from "@/components/cards/FlatCard";
import MailtoButton from "@/components/cards/MailtoButton";
import ReportDialog from "@/components/cards/ReportDialog";
import PageShell from "@/components/layout/PageShell";
import { Button } from "@/components/ui/button";
import { useAuthIntent } from "@/hooks/useAuthIntent";
import { isBoosted, monthlyTotal, store } from "@/data/store";
import { useStoreQuery } from "@/data/store/hooks";
import type { Flat } from "@/data/types";
import { appText } from "@/i18n/en/app";
import { common } from "@/i18n/en/common";
import { asset } from "@/lib/asset";
import { formatDate } from "@/lib/format";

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
  const [photo, setPhoto] = useState(0);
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
  const card = "surface-card p-5";

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_22.5rem]">
      <div className="space-y-4">
        <div className={`relative overflow-hidden rounded-3xl ${flat.photos.length ? "aspect-[16/10]" : "h-[200px] md:h-[260px]"}`}>
          <FlatPhoto flat={{ ...flat, photos: flat.photos.slice(photo) }} />
          <div className="absolute left-3 top-3 flex gap-1.5">
            {isBoosted(flat) && <span className="rounded-full bg-ink px-2.5 py-0.5 text-xs font-bold text-white">{common.labels.sponsored}</span>}
            {flat.firstHere && <span className="rounded-full bg-warm px-2.5 py-0.5 text-xs font-bold text-ink">{common.labels.firstHere}</span>}
            {flat.isExample && <ExampleBadge kind="flat" />}
          </div>
          {!flat.photos.length && <span className="absolute bottom-3 right-3 rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-bold">{common.labels.illustration}</span>}
        </div>
        {flat.photos.length > 1 && (
          <div className="flex gap-2 overflow-x-auto p-1">
            {flat.photos.map((p, i) => (
              <button key={p} type="button" onClick={() => setPhoto(i)} aria-pressed={photo === i} aria-label={`${common.labels.photoOf} ${flat.title} ${i + 1}`} className="h-16 w-20 shrink-0 overflow-hidden rounded-xl aria-pressed:ring-2 aria-pressed:ring-depth">
                <img src={asset(p)} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        )}
        <div>
          <h1 className="type-title">{flat.title}</h1>
          <p className="mt-1 text-ink-2">{[flat.district, flat.city].filter(Boolean).join(", ")}</p>
          {/* Phone: price, rooms and date right under the title. */}
          <div className="mt-3 flex flex-wrap items-center gap-1.5 text-sm font-bold lg:hidden">
            <span className="rounded-full bg-ink px-3 py-1.5 text-white">€{monthlyTotal(flat)} {common.labels.perMonth}</span>
            <span className="rounded-full bg-muted px-3 py-1.5">{flat.rooms} {flat.rooms === 1 ? common.labels.room : common.labels.rooms}</span>
            <span className="rounded-full bg-muted px-3 py-1.5">{flat.size} {common.labels.sqm}</span>
            <span className="rounded-full bg-muted px-3 py-1.5">{common.labels.from} {formatDate(flat.availableFrom)}</span>
          </div>
        </div>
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
          <p className="hidden lg:block"><span className="type-title">€{monthlyTotal(flat)}</span> <span className="text-ink-2">{common.labels.perMonth}</span></p>
          <div className="hidden lg:block">
            <Rows rows={[[t.rooms, flat.rooms], [t.size, `${flat.size} ${common.labels.sqm}`], [t.availableFrom, formatDate(flat.availableFrom)]]} />
          </div>
          <div className="flex flex-col gap-2">
            <MailtoButton variant="warm" size="lg" to={flat.realtor.email} subject={t.subject(flat.title)} body={t.body(flat.realtor.name, flat.title, flat.city)}>{t.contact}</MailtoButton>
            <p className="text-xs text-ink-2">{flat.isExample ? t.exampleHint : t.contactHint}</p>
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

  return (
    <PageShell title={data?.flat?.title ?? common.pageTitles.flatDetail}>
      <div className="page-shell pb-20">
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
    </PageShell>
  );
}
