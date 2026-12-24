import { Link } from "react-router-dom";
import PageShell from "@/components/layout/PageShell";
import SectionShell from "@/components/layout/SectionShell";
import PageHero from "@/components/public/PageHero";
import Tile from "@/components/public/Tile";
import { ExternalButton, jumpTo } from "@/components/public/parts";
import { Button } from "@/components/ui/button";
import { FIRST_WEEKS_CHECKED, firstWeeksLinks } from "@/data/firstWeeks";
import { common } from "@/i18n/en/common";
import { firstWeeksText as t } from "@/i18n/en/firstWeeks";
import { publicText } from "@/i18n/en/public";
import { formatDate } from "@/lib/format";
import { useGsapReveal } from "@/lib/motion";

const grounds = ["ground-lagoon", "ground-sun", "bg-background"];

/** The free path for the first weeks: address, insurance, bank, then the rest of the site. */
export default function FirstWeeks() {
  const reveal = useGsapReveal();
  return (
    <PageShell title={common.pageTitles.firstWeeks} className="!pb-0">
      <PageHero
        title={t.title}
        lead={t.lead}
        libi={t.libi}
        status={t.status}
        actions={<Button variant="warm" size="lg" onClick={() => jumpTo(t.steps[0].id)}>{t.start}</Button>}
        scene={{ pose: "suitcase", backdrop: "old-town" }}
      />

      <div ref={reveal}>
        <SectionShell tone="surface" stacked aria-labelledby="steps-title">
          <h2 id="steps-title" className="type-title">{t.stepsTitle}</h2>
          <ol className="mt-8 grid items-stretch gap-5 lg:grid-cols-3">
            {t.steps.map((step, i) => (
              <li key={step.id} id={step.id} tabIndex={-1} data-reveal className={`flex flex-col items-start gap-4 rounded-[2rem] p-6 shadow-card outline-none md:p-8 ${grounds[i]}`}>
                <span aria-hidden className="flex h-12 w-12 items-center justify-center rounded-full bg-warm text-xl font-extrabold text-ink">{i + 1}</span>
                <h3 className="type-subtitle"><span className="sr-only">{t.stepLabel(i + 1)}: </span>{step.title}</h3>
                <p>{step.text}</p>
                <ul className="list-disc space-y-2 pl-5">
                  {step.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
                {step.bring.length > 0 && (
                  <div>
                    <h4 className="font-bold">{t.bring}</h4>
                    <ul className="mt-1 list-disc space-y-1 pl-5">
                      {step.bring.map((b) => <li key={b}>{b}</li>)}
                    </ul>
                  </div>
                )}
                <div className="mt-auto pt-2">
                  <ExternalButton href={firstWeeksLinks[step.id]} variant="pill-dark" className="h-auto min-h-11 whitespace-normal py-2 text-left">{step.link}</ExternalButton>
                  <p className="mt-2 text-xs text-ink-2">{publicText.shared.checkedOn} {formatDate(FIRST_WEEKS_CHECKED)}</p>
                </div>
              </li>
            ))}
          </ol>
        </SectionShell>

        <SectionShell tone="lagoon" stacked className="!pb-[calc(var(--section-y)+2rem)]" aria-labelledby="next-title">
          <h2 id="next-title" className="type-title">{t.nextTitle}</h2>
          <p className="type-lead mt-2">{t.nextLead}</p>
          <ul className="mt-8 grid gap-4 md:grid-cols-3 lg:gap-5">
            {t.next.map((n) => (
              <Tile key={n.to} as="li" className="items-start gap-3 bg-surface">
                <h3 className="type-subtitle">{n.title}</h3>
                <p className="text-ink-2">{n.text}</p>
                <Button asChild variant="pill-dark" className="mt-auto"><Link to={n.to}>{n.action}</Link></Button>
              </Tile>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-[2rem] bg-surface p-6 md:p-8">
            <div className="max-w-2xl">
              <h2 className="type-subtitle">{t.helpTitle}</h2>
              <p className="mt-1 text-ink-2">{t.helpText}</p>
            </div>
            <Button asChild><Link to="/legal-help">{t.help}</Link></Button>
          </div>
        </SectionShell>
      </div>
    </PageShell>
  );
}
