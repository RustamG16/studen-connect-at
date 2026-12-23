import { Newspaper, Info, CirclePlus } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import ConfirmDialog from "@/components/cards/ConfirmDialog";
import AppHero from "@/components/app/AppHero";
import Tile, { Split } from "@/components/app/Tile";
import EmptyState from "@/components/cards/EmptyState";
import { FlatBadges, FlatPhoto } from "@/components/cards/FlatCard";
import { usePageTitle } from "@/components/layout/usePageTitle";
import { failed, savedMessage } from "@/components/app/util";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { isBoosted, monthlyTotal, store } from "@/data/store";
import { useStoreQuery } from "@/data/store/hooks";
import { appText } from "@/i18n/en/app";
import { common } from "@/i18n/en/common";
import { TEST_MODE } from "@/config";
import { boost } from "@/data/plans";
import { formatDate } from "@/lib/format";
import { useGsapReveal } from "@/lib/motion";

const t = appText.realtor;
const u = appText.ui;

export default function RealtorHome() {
  usePageTitle(common.pageTitles.realtorHome);
  const { user, setRole } = useAuth();
  const navigate = useNavigate();
  const { data: all } = useStoreQuery(async (s) => {
    const [flats, posts] = await Promise.all([s.flats.list({ ownerId: user?.id }), s.posts.list({ ownerId: user?.id })]);
    return { flats, posts };
  });
  const data = all?.flats;
  const ref = useGsapReveal([!!all]);
  /* Test build only: sets the flag, charges nothing. */
  const boostFlat = (id: string) =>
    store.flats
      .update(id, { boostedUntil: new Date(Date.now() + boost.days * 86_400_000).toISOString() })
      .then(() => toast.success(t.boosted), failed);
  const asStudent = (to: string) => {
    setRole("student");
    navigate(to);
  };

  return (
    <>
      <AppHero
        title={t.title}
        lead={t.lead}
        pose="key"
        scene="old-town"
        actions={
          <>
            <Button variant="warm" asChild><Link to="/realtor/flats/new">{t.publish}</Link></Button>
            <Button asChild><Link to="/realtor/posts/new">{t.write}</Link></Button>
            <Button variant="outline" onClick={() => asStudent("/flats")}>{t.viewStudent}</Button>
          </>
        }
      />
      <div ref={ref}>
        {!!data?.length && (
          <ul className="mb-4 grid grid-cols-3 gap-2 md:gap-4">
            {[
              { label: u.published, value: data.length, tone: "ground-sun" },
              { label: u.firstHereCount, value: data.filter((f) => f.firstHere).length, tone: "ground-lagoon" },
              { label: u.postsCount, value: all!.posts.length, tone: "bg-surface" },
            ].map((s) => (
              <li key={s.label} data-reveal className={`${s.tone} flex flex-col justify-between gap-1 rounded-3xl p-3 shadow-card md:p-6`}>
                <span className="text-xs font-bold md:text-sm">{s.label}</span>
                <span className="type-title">{s.value}</span>
              </li>
            ))}
          </ul>
        )}
        {TEST_MODE && !!data?.length && <p className="mb-4 text-sm font-semibold text-ink-2">{t.boostNote(boost.price)} {t.firstHelp}</p>}
        <Split
          aside={
            <>
              <Tile to="/realtor/posts" tone="depth" icon={Newspaper} {...u.posts} />
              <Tile to="/for-realtors" tone="lagoon" icon={Info} title={appText.bands.firstTitle} text={appText.bands.firstText} action={appText.bands.realtorAction} />
            </>
          }
        >
          {data && !data.length && (
            <EmptyState title={t.emptyTitle} text={t.emptyText} libi={t.libi} pose={null} className="rounded-[2rem] py-14">
              <Button variant="warm" asChild><Link to="/realtor/flats/new">{t.publish}</Link></Button>
            </EmptyState>
          )}
          {/* One or two flats: two columns, so no empty third one; the add card is only as tall as its words. */}
          <div className={data && data.length < 3 ? "grid items-start gap-4 sm:grid-cols-2 lg:gap-5" : "grid gap-4 sm:grid-cols-[repeat(auto-fill,minmax(18rem,1fr))] lg:gap-5"}>
            {data?.map((f) => (
              <article key={f.id} data-reveal className="surface-card flex min-w-0 flex-col overflow-hidden rounded-[2rem] transition-shadow hover:shadow-card-hover">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <FlatPhoto flat={f} />
                  <FlatBadges flat={f} className="absolute left-3 top-3" />
                  <span className="absolute bottom-3 left-3 rounded-full bg-ink px-3 py-1.5 text-sm font-extrabold text-white">
                    €{monthlyTotal(f)} <span className="font-medium">{common.labels.perMonth}</span>
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-2 p-5">
                  <h2 className="text-lg">
                    <Link to={`/flats/${f.id}`} className="underline-offset-4 hover:underline">{f.title}</Link>
                  </h2>
                  <p className="text-sm text-ink-2">
                    {f.city}, {f.rooms} {f.rooms === 1 ? common.labels.room : common.labels.rooms}, {f.size} {common.labels.sqm}
                  </p>
                  <div className="mt-auto flex flex-wrap gap-2 pt-2">
                    <Button size="sm" variant="outline" asChild><Link to={`/realtor/flats/${f.id}/edit`}>{t.edit}</Link></Button>
                    <Button size="sm" variant="outline" aria-pressed={f.firstHere} onClick={() => store.flats.update(f.id, { firstHere: !f.firstHere }).then(savedMessage, failed)}>
                      {f.firstHere ? t.unmarkFirst : t.markFirst}
                    </Button>
                    {TEST_MODE && (
                      <Button size="sm" variant="outline" disabled={isBoosted(f)} onClick={() => void boostFlat(f.id)}>
                        {isBoosted(f) ? t.boostedUntil(formatDate(f.boostedUntil!)) : t.boost}
                      </Button>
                    )}
                    <Button size="sm" variant="ghost" onClick={() => asStudent(`/flats/${f.id}`)}>{t.viewStudent}</Button>
                    <ConfirmDialog
                      title={t.removeTitle(f.title)}
                      description={t.removeText}
                      confirmLabel={t.remove}
                      onConfirm={() => void store.flats.remove(f.id).then(() => toast.success(t.removed), failed)}
                      trigger={<Button size="sm" variant="ghost">{t.remove}</Button>}
                    />
                  </div>
                </div>
              </article>
            ))}
            {!!data?.length && data.length < 3 && <Tile to="/realtor/flats/new" tone="sun" icon={CirclePlus} {...u.listing} className={data.length === 2 ? "sm:col-span-2" : undefined} />}
          </div>
        </Split>
      </div>
    </>
  );
}
