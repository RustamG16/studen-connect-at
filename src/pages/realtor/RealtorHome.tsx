import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import ConfirmDialog from "@/components/cards/ConfirmDialog";
import EmptyState from "@/components/cards/EmptyState";
import { FlatPhoto } from "@/components/cards/FlatCard";
import PageHeader from "@/components/layout/PageHeader";
import { usePageTitle } from "@/components/layout/usePageTitle";
import { failed, savedMessage } from "@/components/app/util";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { monthlyTotal, store } from "@/data/store";
import { useStoreQuery } from "@/data/store/hooks";
import { appText } from "@/i18n/en/app";
import { common } from "@/i18n/en/common";
import { useGsapReveal } from "@/lib/motion";

const t = appText.realtor;

export default function RealtorHome() {
  usePageTitle(common.pageTitles.realtorHome);
  const { user, setRole } = useAuth();
  const navigate = useNavigate();
  const { data } = useStoreQuery((s) => s.flats.list({ ownerId: user?.id }));
  const ref = useGsapReveal([!!data?.length]);
  const asStudent = (to: string) => {
    setRole("student");
    navigate(to);
  };

  return (
    <>
      <PageHeader
        title={t.title}
        lead={t.lead}
        actions={
          <>
            <Button variant="warm" asChild><Link to="/realtor/flats/new">{t.publish}</Link></Button>
            <Button asChild><Link to="/realtor/posts/new">{t.write}</Link></Button>
            <Button variant="outline" onClick={() => asStudent("/flats")}>{t.viewStudent}</Button>
          </>
        }
      />
      {data && !data.length && <EmptyState title={t.emptyTitle} text={t.emptyText} pose="key" />}
      <div ref={ref} className="space-y-3">
        {data?.map((f) => (
          <article key={f.id} data-reveal className="surface-card flex flex-col gap-4 p-4 sm:flex-row">
            <div className="h-32 shrink-0 overflow-hidden rounded-2xl sm:h-28 sm:w-36"><FlatPhoto flat={f} /></div>
            <div className="min-w-0 flex-1 space-y-2">
              <h2 className="text-lg">
                <Link to={`/flats/${f.id}`} className="underline-offset-4 hover:underline">{f.title}</Link>
              </h2>
              <p className="text-sm text-ink-2">
                {f.city}, €{monthlyTotal(f)} {common.labels.perMonth}, {f.rooms} {f.rooms === 1 ? common.labels.room : common.labels.rooms}
                {f.firstHere && <span className="ml-2 rounded-full bg-warm px-2.5 py-0.5 text-xs font-bold text-ink">{common.labels.firstHere}</span>}
              </p>
              <div className="flex flex-wrap gap-2">
                <Button size="sm" variant="outline" asChild><Link to={`/realtor/flats/${f.id}/edit`}>{t.edit}</Link></Button>
                <Button size="sm" variant="outline" aria-pressed={f.firstHere} onClick={() => store.flats.update(f.id, { firstHere: !f.firstHere }).then(savedMessage, failed)}>
                  {f.firstHere ? t.unmarkFirst : t.markFirst}
                </Button>
                <Button size="sm" variant="ghost" onClick={() => asStudent(`/flats/${f.id}`)}>{t.viewStudent}</Button>
                <ConfirmDialog
                  title={t.removeTitle}
                  description={t.removeText}
                  confirmLabel={t.remove}
                  onConfirm={() => void store.flats.remove(f.id).then(() => toast.success(t.removed), failed)}
                  trigger={<Button size="sm" variant="ghost">{t.remove}</Button>}
                />
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
