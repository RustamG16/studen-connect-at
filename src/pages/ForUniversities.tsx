import { Check } from "lucide-react";
import MailtoButton from "@/components/cards/MailtoButton";
import { Mascot } from "@/components/family/Mascot";
import PageHeader from "@/components/layout/PageHeader";
import PageShell from "@/components/layout/PageShell";
import SectionShell from "@/components/layout/SectionShell";
import { referenceLine, university } from "@/data/plans";
import { common } from "@/i18n/en/common";
import { publicText } from "@/i18n/en/public";
import { useGsapReveal, useHeroEntrance } from "@/lib/motion";

const t = publicText.universities;

export default function ForUniversities() {
  const hero = useHeroEntrance();
  const reveal = useGsapReveal();

  return (
    <PageShell title={common.pageTitles.forUniversities}>
      <div ref={hero} className="page-shell">
        <PageHeader
          title={t.title}
          lead={t.lead}
          libi={t.libi}
          actions={<MailtoButton variant="warm" size="lg" subject={t.subject} body={t.body}>{t.talk}</MailtoButton>}
          aside={<Mascot pose="explain" size={220} priority className="hidden w-44 md:block lg:w-52" />}
        />
      </div>

      <div ref={reveal}>
        <SectionShell tone="surface" stacked>
          <h2 className="type-title">{t.getTitle}</h2>
          <p className="mt-2 text-ink-2">{t.status}</p>
          <dl className="mt-8 grid gap-4 md:grid-cols-2">
            {t.get.map((g) => (
              <div key={g.want} data-reveal className="rounded-3xl bg-background p-6">
                <dt className="type-subtitle">{g.want}</dt>
                <dd className="mt-2 text-ink-2">{g.gets}</dd>
              </div>
            ))}
          </dl>
        </SectionShell>

        <SectionShell tone="accent" stacked>
          <div className="grid gap-5 lg:grid-cols-2">
            <article data-reveal className="surface-card rounded-3xl p-6">
              <h2 className="type-subtitle">{t.pilotTitle}</h2>
              <p className="mt-3">{t.pilotText}</p>
              <ul className="mt-3 space-y-2">
                {t.measures.map((m) => (
                  <li key={m} className="flex gap-2">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-depth" aria-hidden />
                    {m}
                  </li>
                ))}
              </ul>
            </article>
            <article data-reveal className="surface-card rounded-3xl p-6">
              <h2 className="type-subtitle">{t.dataTitle}</h2>
              <p className="mt-3 font-semibold">{t.dataRule}</p>
              <p className="mt-3 text-ink-2">{t.dataToday}</p>
            </article>
            <article data-reveal className="surface-card overflow-hidden rounded-3xl">
              <div className="bg-warm p-6">
                <h2 className="type-subtitle">{t.priceTitle}</h2>
                <p className="mt-2 text-3xl font-extrabold">{university.price}</p>
                <p className="mt-1 text-sm font-semibold">{university.pilot}. {common.labels.proposal}</p>
              </div>
              <div className="space-y-2 p-6 text-sm text-ink-2">
                <p className="font-bold text-ink">{t.marketFound}</p>
                {[university.reference, ...university.otherReferences].map((r) => <p key={r.text}>{referenceLine(r)}</p>)}
                <p>{t.noCurrent}</p>
              </div>
            </article>
            <article data-reveal className="surface-card rounded-3xl p-6">
              <h2 className="type-subtitle">{t.respectTitle}</h2>
              <p className="mt-3">{t.respectText}</p>
            </article>
          </div>
        </SectionShell>
      </div>
    </PageShell>
  );
}
