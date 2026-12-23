import { Link } from "react-router-dom";
import PageShell from "@/components/layout/PageShell";
import PageHero from "@/components/public/PageHero";
import { Button } from "@/components/ui/button";
import { common } from "@/i18n/en/common";
import { publicText } from "@/i18n/en/public";

const t = publicText.notFound;

export default function NotFound() {
  return (
    <PageShell title={common.pageTitles.notFound}>
      <PageHero
        title={t.title}
        lead={t.text}
        libi={t.libi}
        actions={
          <Button asChild variant="warm" size="lg">
            <Link to="/">{t.home}</Link>
          </Button>
        }
        scene={{ pose: "map", backdrop: "old-town" }}
      />
    </PageShell>
  );
}
