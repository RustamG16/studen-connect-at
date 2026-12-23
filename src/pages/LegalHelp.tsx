import { useState } from "react";
import { Scale } from "lucide-react";
import PoseSwap from "@/components/family/PoseSwap";
import PageShell from "@/components/layout/PageShell";
import SectionShell from "@/components/layout/SectionShell";
import PageHero from "@/components/public/PageHero";
import Tile, { LIFT } from "@/components/public/Tile";
import { ExternalButton, JumpNav, useHashScroll } from "@/components/public/parts";
import { Button } from "@/components/ui/button";
import { legalContacts, topicLinks } from "@/data/legalHelp";
import { common } from "@/i18n/en/common";
import { publicText } from "@/i18n/en/public";
import { formatDate } from "@/lib/format";
import { useGsapReveal } from "@/lib/motion";

const t = publicText.legalHelp;
const union = legalContacts.find((c) => c.id === "oeh")!;

export default function LegalHelp() {
  const reveal = useGsapReveal();
  const [asked, setAsked] = useState(false);
  useHashScroll();

  return (
    <PageShell title={common.pageTitles.legalHelp} className="!pb-0">
      <PageHero
        title={t.title}
        lead={t.lead}
        libi={t.libi}
        status={t.notAdvice}
        actions={<ExternalButton href={union.url!} variant="warm" size="lg">{t.union}</ExternalButton>}
        scene={{ pose: "legal", ground: "primary" }}
      />

      <div ref={reveal}>
        <SectionShell tone="surface" stacked aria-labelledby="rules-title">
          <h2 id="rules-title" className="type-title">{t.rulesTitle}</h2>
          <p className="mt-2 text-ink-2">{t.checked}</p>
          <JumpNav label={t.topicsLabel} className="mt-5" items={t.topics.map((x) => ({ id: x.id, label: x.title }))} />
          <div className="mt-6 grid items-start gap-5 lg:grid-cols-12">
            {t.topics.map((topic, i) => (
              <article key={topic.id} id={topic.id} tabIndex={-1} data-reveal className={`rounded-[2rem] p-6 md:p-8 ${["ground-lagoon lg:col-span-7", "bg-background lg:col-span-5", "bg-background lg:col-span-5", "ground-sun lg:col-span-7"][i]}`}>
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
        </SectionShell>

        <SectionShell tone="depth" stacked aria-label={t.contactsTitle}>
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-[2rem] bg-surface p-6 text-ink md:p-8 [&_:focus-visible]:!outline-depth">
            <div className="max-w-2xl">
              <p className="type-subtitle">{t.unionFirstTitle}</p>
              <p className="mt-1 text-ink-2">{union.what}</p>
            </div>
            <ExternalButton href={union.url!} variant="pill-dark">{t.union}</ExternalButton>
          </div>
          <div className="mt-12 space-y-12">
            {(["free", "office", "paid"] as const).map((kind) => (
              <div key={kind}>
                <h2 className="type-title">{t.groups[kind].title}</h2>
                <p className="mt-2 text-white/85">{t.groups[kind].text}</p>
                <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(17rem,1fr))]">
                  {legalContacts.filter((c) => c.kind === kind).map((c) => (
                    <article key={c.id} data-reveal className="flex">
                      <div className={`flex w-full flex-col items-start gap-3 rounded-[2rem] bg-white/10 p-6 ${LIFT}`}>
                        <span className={`rounded-full px-3 py-1 text-xs font-bold text-ink ${kind === "paid" ? "bg-warm" : "bg-white"}`}>{t.kinds[kind]}</span>
                        <h3 className="text-lg font-extrabold">{c.name}</h3>
                        <p className="text-sm text-white/85">{c.what}</p>
                        <p className="mt-auto text-xs text-white/80">{publicText.shared.checkedOn} {formatDate(c.checkedOn)}</p>
                        {c.url && (
                          <ExternalButton href={c.url} variant="pill-light" size="sm">
                            {t.official}
                            <span className="sr-only">: {c.name}</span>
                          </ExternalButton>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </SectionShell>

        <SectionShell tone="lagoon" stacked className="!pb-[calc(var(--section-y)+2rem)]">
          <div className="grid gap-4 md:grid-cols-2 lg:gap-5">
            <Tile className="items-start gap-3 border-2 border-dashed border-depth/40">
              <h2 className="type-subtitle">{t.universityTitle}</h2>
              <p className="text-ink-2">{t.universityText}</p>
              <PoseSwap rest="rest" active="celebrate" size={240} className="mt-auto h-36 w-full" />
            </Tile>
            <Tile className="items-start gap-3 bg-surface">
              <Scale className="h-7 w-7 text-depth" aria-hidden />
              <h2 className="type-subtitle">{t.lawyerTitle}</h2>
              <p className="text-ink-2">{t.lawyerText}</p>
              <Button variant="pill-dark" aria-expanded={asked} aria-controls="lawyer-answer" onClick={() => setAsked(true)}>{t.lawyerButton}</Button>
              <p id="lawyer-answer" role="status" className="font-semibold">{asked ? t.lawyerAnswer : ""}</p>
              <PoseSwap rest="think" active="explain" size={240} className="mt-auto h-36 w-full" />
            </Tile>
          </div>
        </SectionShell>
      </div>
    </PageShell>
  );
}
