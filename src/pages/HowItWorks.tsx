import { Link } from "react-router-dom";
import { Mascot } from "@/components/family/Mascot";
import AuthCta from "@/components/layout/AuthCta";
import PageHeader from "@/components/layout/PageHeader";
import PageShell from "@/components/layout/PageShell";
import SectionShell from "@/components/layout/SectionShell";
import { Button } from "@/components/ui/button";
import { common } from "@/i18n/en/common";
import { publicText } from "@/i18n/en/public";
import { useGsapReveal, useHeroEntrance } from "@/lib/motion";

const t = publicText.how;
const tints = ["bg-primary", "bg-accent", "bg-warm"];

export default function HowItWorks() {
  const hero = useHeroEntrance();
  const reveal = useGsapReveal();
  return (
    <PageShell title={common.pageTitles.howItWorks}>
      <div ref={hero} className="page-shell">
        <PageHeader title={t.title} lead={t.lead} libi={t.libi} aside={<Mascot pose="explain" size={220} priority className="hidden w-44 md:block" />} />
      </div>
      <div ref={reveal}>
        <div className="page-shell grid gap-5 pb-20 lg:grid-cols-3">
          {t.paths.map((path, i) => (
            <article key={path.to} data-reveal className="surface-card flex flex-col overflow-hidden rounded-3xl">
              <h2 className={`type-subtitle p-6 ${tints[i]}`}>{path.title}</h2>
              <ol className="list-decimal space-y-3 py-6 pl-10 pr-6 marker:font-extrabold">
                {path.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
              <Button asChild variant="outline" className="mx-6 mb-6 mt-auto">
                <Link to={path.to}>{path.action}</Link>
              </Button>
            </article>
          ))}
        </div>
        <SectionShell tone="surface" stacked>
          <h2 className="type-title">{t.moreTitle}</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {t.more.map((m) => (
              <article key={m.to} data-reveal className="flex flex-col items-start gap-3 rounded-3xl bg-background p-6">
                <h3 className="type-subtitle">{m.title}</h3>
                <p className="text-ink-2">{m.text}</p>
                <Button asChild variant="outline" className="mt-auto">
                  <Link to={m.to}>{m.action}</Link>
                </Button>
              </article>
            ))}
          </div>
        </SectionShell>
        <SectionShell tone="accent" stacked>
          <div data-reveal className="flex flex-col items-start gap-4 md:max-w-2xl">
            <h2 className="type-title">{t.trackTitle}</h2>
            <p className="type-lead text-ink-2">{t.trackText}</p>
            <Button asChild variant="pill-dark" size="lg">
              <AuthCta to="/dashboard">{t.dashboard}</AuthCta>
            </Button>
          </div>
        </SectionShell>
      </div>
    </PageShell>
  );
}
