import { useState } from "react";
import { Scale } from "lucide-react";
import { Mascot } from "@/components/family/Mascot";
import PageHeader from "@/components/layout/PageHeader";
import PageShell from "@/components/layout/PageShell";
import SectionShell from "@/components/layout/SectionShell";
import { ExternalButton, JumpNav, useHashScroll } from "@/components/public/parts";
import { Button } from "@/components/ui/button";
import { legalContacts, topicLinks } from "@/data/legalHelp";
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
          libi={t.libi}
          actions={<ExternalButton href={union.url!} variant="warm" size="lg">{t.union}</ExternalButton>}
          aside={<Mascot pose="legal" size={220} priority className="hidden w-44 md:block" />}
        />
      </div>

      <div ref={reveal}>
        <section aria-labelledby="rules-title" className="page-shell pb-20">
          <h2 id="rules-title" className="type-title">{t.rulesTitle}</h2>
          <p className="mt-2 max-w-3xl xl:max-w-[36em] text-ink-2">{t.notAdvice} {t.checked}</p>
          <div className="surface-card mt-5 flex flex-col items-start gap-3 rounded-3xl p-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="type-subtitle">{t.unionFirstTitle}</h3>
              <p className="mt-1 text-ink-2">{union.what}</p>
            </div>
            <ExternalButton href={union.url!} variant="pill-dark">{t.union}</ExternalButton>
          </div>
          <JumpNav label={t.topicsLabel} className="mt-5" items={t.topics.map((x) => ({ id: x.id, label: x.title }))} />
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {t.topics.map((topic) => (
              <article key={topic.id} id={topic.id} tabIndex={-1} data-reveal className="surface-card rounded-3xl p-6">
                <h3 className="type-subtitle">{topic.title}</h3>
                <ul className="mt-3 list-disc space-y-2 pl-5">
                  <li>{topic.points[0]}</li>
                </ul>
                {topic.points.length > 1 && (
                  <details>
                    <summary className="min-h-11 cursor-pointer py-3 text-sm font-bold text-primary-text">{t.more(topic.points.length - 1)}<span className="sr-only">: {topic.title}</span></summary>
                    <ul className="list-disc space-y-2 pl-5">
                      {topic.points.slice(1).map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </details>
                )}
                <p className="mt-4 text-sm">
                  <strong>{t.whoLabel}:</strong> {topic.who}
                </p>
                <a href={topicLinks[topic.id]} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block py-1 text-sm font-bold text-primary-text underline underline-offset-4">
                  {topic.link}
                  <span className="sr-only"> {publicText.shared.newTab}</span>
                </a>
              </article>
            ))}
          </div>
        </section>

        <SectionShell tone="surface" stacked>
          <div className="space-y-12">
            {(["free", "office", "paid"] as const).map((kind) => (
              <div key={kind}>
                <h2 className="type-title">{t.groups[kind].title}</h2>
                <p className="mt-2 text-ink-2">{t.groups[kind].text}</p>
                <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {legalContacts.filter((c) => c.kind === kind).map((c) => (
                    <article key={c.id} data-reveal className="flex flex-col items-start gap-3 rounded-3xl bg-background p-6">
                      <span className={`rounded-full px-3 py-1 text-xs font-bold ${kind === "paid" ? "bg-warm/30" : "bg-primary/20"}`}>{t.kinds[kind]}</span>
                      <h3 className="text-lg font-extrabold">{c.name}</h3>
                      <p className="text-sm text-ink-2">{c.what}</p>
                      <p className="mt-auto text-xs text-ink-2">{publicText.shared.checkedOn} {formatDate(c.checkedOn)}</p>
                      {c.url && (
                        <ExternalButton href={c.url} variant="outline" size="sm">
                          {t.official}
                          <span className="sr-only">: {c.name}</span>
                        </ExternalButton>
                      )}
                    </article>
                  ))}
                </div>
              </div>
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
