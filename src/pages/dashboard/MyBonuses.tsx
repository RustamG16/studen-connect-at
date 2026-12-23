import { ListChecks, Scale } from "lucide-react";
import { Link } from "react-router-dom";
import EmptyState from "@/components/cards/EmptyState";
import TrackerCard from "@/components/cards/TrackerCard";
import AppHero from "@/components/app/AppHero";
import Tile, { Split } from "@/components/app/Tile";
import { usePageTitle } from "@/components/layout/usePageTitle";
import { Button } from "@/components/ui/button";
import { useStoreQuery } from "@/data/store/hooks";
import { appText } from "@/i18n/en/app";
import { common } from "@/i18n/en/common";
import { useGsapReveal } from "@/lib/motion";

const t = appText.bonuses;
const u = appText.ui;

export default function MyBonuses() {
  usePageTitle(common.pageTitles.myBonuses);
  const { data } = useStoreQuery((s) => s.trackers.list());
  const list = data?.filter((x) => x.kind === "bonus");
  const ref = useGsapReveal([!!list]);

  return (
    <>
      <AppHero
        title={t.title}
        lead={t.lead}
        pose="coin"
        actions={list?.length ? (
          <>
            <Button variant="warm" asChild><Link to="/bonuses">{t.add}</Link></Button>
            <Button variant="outline" asChild><Link to="/dashboard/checklist">{t.checklist}</Link></Button>
          </>
        ) : undefined}
      />
      <div ref={ref}>
        <Split
          aside={
            <>
              <Tile to="/dashboard/checklist" tone="lagoon" icon={ListChecks} {...u.checklist} />
              <Tile to="/legal-help" tone="depth" icon={Scale} {...u.legal} />
            </>
          }
        >
          {list && !list.length && (
            <EmptyState title={t.emptyTitle} text={t.emptyText} libi={t.libi} pose={null} className="rounded-[2rem] py-14">
              <Button variant="warm" asChild><Link to="/bonuses">{t.check}</Link></Button>
            </EmptyState>
          )}
          <div className="grid items-start gap-4 sm:grid-cols-[repeat(auto-fit,minmax(19rem,1fr))]">
            {list?.map((x) => (
              <div key={x.id} data-reveal><TrackerCard tracker={x} className="rounded-[2rem]" /></div>
            ))}
          </div>
        </Split>
      </div>
    </>
  );
}
