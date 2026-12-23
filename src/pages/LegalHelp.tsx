import { useState } from "react";
import { Scale } from "lucide-react";
import { Mascot } from "@/components/family/Mascot";
import PageHeader from "@/components/layout/PageHeader";
import PageShell from "@/components/layout/PageShell";
import SectionShell from "@/components/layout/SectionShell";
import { ExternalButton, JumpNav, useHashScroll } from "@/components/public/parts";
import { Button } from "@/components/ui/button";
import { legalContacts } from "@/data/legalHelp";
import { common } from "@/i18n/en/common";
import { publicText } from "@/i18n/en/public";
import { formatDate } from "@/lib/format";
import { useGsapReveal, useHeroEntrance } from "@/lib/motion";

const t = publicText.legalHelp;
const union = legalContacts.find((c) => c.id === "oeh")!;

export default function LegalHelp() {
  const hero = useHeroEntrance();
  const reveal = useGsapReveal();
  const [asked, setAsked] = useState(false);
  useHashScroll();

  return (
    <PageShell title={common.pageTitles.legalHelp}>
      <div ref={hero} className="page-shell">
        <PageHeader
          title={t.title}
          lead={t.lead}
          actions={<ExternalButton href={union.url} variant="warm" size="lg">{t.union}</ExternalButton>}
          aside={<Mascot pose="legal" size={220} priority className="hidden w-44 md:block" />}
        />
      </div>

      <div ref={reveal}>
        <section aria-labelledby="rules-title" className="page-shell pb-20">
          <h2 id="rules-title" className="type-title">{t.rulesTitle}</h2>
          <p className="mt-2 text-ink-2">{t.notAdvice}</p>
          <div className="surface-card mt-5 flex flex-col items-start gap-3 rounded-3xl p-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="type-subtitle">{t.unionFirstTitle}</h3>
              <p className="mt-1 text-ink-2">{union.what}</p>
            </div>
            <ExternalButton href={union.url} variant="pill-dark">{t.union}</ExternalButton>
          </div>
          <JumpNav label={t.topicsLabel} className="mt-5" items={t.topics.map((x) => ({ id: x.id, label: x.title }))} />
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {t.topics.map((topic) => (
              <article key={topic.id} id={topic.id} tabIndex={-1} data-reveal className="surface-card rounded-3xl p-6">
                <h3 className="type-subtitle">{topic.title}</h3>
                <ul className="mt-3 space-y-3">
                  {topic.points.map((p) => (
                    <li key={p.text}>
                      {p.text}
                      {"url" in p && (
                        <a href={p.url} target="_blank" rel="noopener noreferrer" className="ml-1 inline-block py-1 text-sm font-bold text-primary-text underline underline-offset-4">
                          {publicText.shared.source}
                          <span className="sr-only"> {publicText.shared.newTab}</span>
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <SectionShell tone="surface" stacked>
          <h2 className="type-title">{t.whoTitle}</h2>
          <ul className="mt-6 divide-y divide-ink/10">
            {t.who.map((w) => (
              <li key={w.name} data-reveal className="grid gap-1 py-4 md:grid-cols-[1fr_2fr_1fr] md:gap-4">
                <span className="font-extrabold">{w.name}</span>
                <span className="text-ink-2">{w.text}</span>
                <span className="font-bold md:text-right">{w.cost}</span>
              </li>
            ))}
          </ul>

          <h2 className="type-title mt-16">{t.contactsTitle}</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {legalContacts.map((c) => (
              <article key={c.id} data-reveal className="flex flex-col items-start gap-3 rounded-3xl bg-background p-6">
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${c.free ? "bg-primary/20" : "bg-warm/30"}`}>{c.free ? t.free : t.paid}</span>
                <h3 className="text-lg font-extrabold">{c.name}</h3>
                <p className="text-sm text-ink-2">{c.what}</p>
                <p className="mt-auto text-xs text-ink-2">{publicText.shared.checkedOn} {formatDate(c.checkedOn)}</p>
                <ExternalButton href={c.url} variant="outline" size="sm">
                  {t.official}
                  <span className="sr-only">: {c.name}</span>
                </ExternalButton>
              </article>
            ))}
          </div>
        </SectionShell>

        <SectionShell tone="accent" stacked>
          <div className="grid gap-4 md:grid-cols-2">
            <div data-reveal className="rounded-3xl border-2 border-dashed border-depth/40 p-6">
              <h2 className="type-subtitle">{t.universityTitle}</h2>
              <p className="mt-3 text-ink-2">{t.universityText}</p>
            </div>
            <div data-reveal className="surface-card flex flex-col items-start gap-3 rounded-3xl p-6">
              <Scale className="h-7 w-7 text-depth" aria-hidden />
              <h2 className="type-subtitle">{t.lawyerTitle}</h2>
              <p className="text-ink-2">{t.lawyerText}</p>
              <Button variant="pill-dark" aria-expanded={asked} aria-controls="lawyer-answer" onClick={() => setAsked(true)}>{t.lawyerButton}</Button>
              <p id="lawyer-answer" role="status" className="font-semibold">{asked ? t.lawyerAnswer : ""}</p>
            </div>
          </div>
        </SectionShell>
      </div>
    </PageShell>
  );
}
