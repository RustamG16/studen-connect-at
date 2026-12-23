import { Link } from "react-router-dom";
import PageShell from "@/components/layout/PageShell";
import EmptyState from "@/components/cards/EmptyState";
import { Button } from "@/components/ui/button";
import { common } from "@/i18n/en/common";
import { publicText } from "@/i18n/en/public";

const t = publicText.notFound;

export default function NotFound() {
  return (
    <PageShell title={common.pageTitles.notFound}>
      <div className="page-shell pb-20 pt-4">
        <h1 className="sr-only">{common.pageTitles.notFound}</h1>
        <EmptyState title={t.title} text={t.text} libi={t.libi} pose="peek" className="rounded-3xl py-16">
          <Button asChild variant="warm" size="lg">
            <Link to="/">{t.home}</Link>
          </Button>
        </EmptyState>
      </div>
    </PageShell>
  );
}
