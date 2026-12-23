import { Link } from "react-router-dom";
import EmptyState from "@/components/cards/EmptyState";
import TrackerCard from "@/components/cards/TrackerCard";
import PageHeader from "@/components/layout/PageHeader";
import { usePageTitle } from "@/components/layout/usePageTitle";
import { Button } from "@/components/ui/button";
import { useStoreQuery } from "@/data/store/hooks";
import { appText } from "@/i18n/en/app";
import { common } from "@/i18n/en/common";
import { useGsapReveal } from "@/lib/motion";

const t = appText.bonuses;

export default function MyBonuses() {
  usePageTitle(common.pageTitles.myBonuses);
  const { data } = useStoreQuery((s) => s.trackers.list());
  const list = data?.filter((x) => x.kind === "bonus");
  const ref = useGsapReveal([!!list?.length]);

  return (
    <>
      <PageHeader
        title={t.title}
        lead={t.lead}
        actions={list?.length ? (
          <>
            <Button variant="warm" asChild><Link to="/bonuses">{t.add}</Link></Button>
            <Button variant="outline" asChild><Link to="/dashboard/checklist">{t.checklist}</Link></Button>
          </>
        ) : undefined}
      />
      {list && !list.length && (
        <EmptyState title={t.emptyTitle} text={t.emptyText} libi={t.libi} pose="think">
          <Button variant="warm" asChild><Link to="/bonuses">{t.check}</Link></Button>
        </EmptyState>
      )}
      <div ref={ref} className="grid items-start gap-4 lg:grid-cols-2">
        {list?.map((x) => (
          <div key={x.id} data-reveal><TrackerCard tracker={x} /></div>
        ))}
      </div>
    </>
  );
}
