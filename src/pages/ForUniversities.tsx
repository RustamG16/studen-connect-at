import { Check } from "lucide-react";
import MailtoButton from "@/components/cards/MailtoButton";
import PoseSwap from "@/components/family/PoseSwap";
import PageShell from "@/components/layout/PageShell";
import SectionShell from "@/components/layout/SectionShell";
import PageHero from "@/components/public/PageHero";
import Tile from "@/components/public/Tile";
import { referenceLine, university } from "@/data/plans";
import { common } from "@/i18n/en/common";
import { publicText } from "@/i18n/en/public";
import { useGsapReveal } from "@/lib/motion";

const t = publicText.universities;

export default function ForUniversities() {
  const reveal = useGsapReveal();

  return (
    <PageShell title={common.pageTitles.forUniversities} className="!pb-0">
      <PageHero
        title={t.title}
        lead={t.lead}
        libi={t.libi}
        status={t.status}
        actions={<MailtoButton variant="warm" size="lg" subject={t.subject} body={t.body}>{t.talk}</MailtoButton>}
        scene={{ pose: "suitcase", backdrop: "old-town" }}
      />

      <div ref={reveal}>
        <SectionShell tone="surface" stacked>
          <h2 className="type-title">{t.getTitle}</h2>
          <dl className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-6 lg:gap-5">
            {t.get.map((g, i) => (
              <Tile key={g.want} span={i < 2 ? "lg:col-span-3" : "lg:col-span-2 md:last:col-span-2"} className={["bg-primary", "ground-lagoon", "bg-background", "bg-background", "ground-sun"][i]}>
                <dt className="type-subtitle">{g.want}</dt>
                <dd className="mt-2">{g.gets}</dd>
                {i < 2 && <dd><PoseSwap rest={i === 0 ? "welcome" : "think"} active={i === 0 ? "celebrate" : "checklist"} size={240} className="ml-auto mt-4 h-32 w-32 3xl:h-44 3xl:w-44" /></dd>}
              </Tile>
            ))}
          </dl>
        </SectionShell>

        <SectionShell tone="depth" stacked>
          <div className="grid gap-5 lg:grid-cols-12">
            <Tile span="lg:col-span-7" className="bg-white/10">
              <h2 className="type-subtitle">{t.pilotTitle}</h2>
              <p className="mt-3">{t.pilotText}</p>
              <ul className="mt-3 space-y-2">
                {t.measures.map((m) => (
                  <li key={m} className="flex gap-2">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-warm" aria-hidden />
                    {m}
                  </li>
                ))}
              </ul>
            </Tile>
            <Tile span="lg:col-span-5" className="bg-white/10">
              <h2 className="type-subtitle">{t.dataTitle}</h2>
              <p className="mt-3 font-semibold">{t.dataRule}</p>
              <p className="mt-3 text-white/85">{t.dataToday}</p>
            </Tile>
          </div>
        </SectionShell>

        <SectionShell tone="sun" stacked className="!pb-[calc(var(--section-y)+2rem)]">
          <div className="grid gap-5 lg:grid-cols-12">
            <Tile span="lg:col-span-7" className="bg-surface">
              <h2 className="type-subtitle">{t.priceTitle}</h2>
              <p className="mt-2 text-4xl font-extrabold">{university.price}</p>
              <p className="mt-1 text-sm font-semibold">{university.pilot}. {common.labels.proposal}</p>
              <div className="mt-5 space-y-2 text-sm text-ink-2">
                <p className="font-bold text-ink">{t.marketFound}</p>
                {[university.reference, ...university.otherReferences].map((r) => <p key={r.text}>{referenceLine(r)}</p>)}
                <p>{t.noCurrent}</p>
              </div>
            </Tile>
            <Tile span="lg:col-span-5" className="items-start gap-3 bg-warm">
              <h2 className="type-subtitle">{t.respectTitle}</h2>
              <p>{t.respectText}</p>
              <PoseSwap rest="explain" active="high-five" size={320} className="mx-auto mt-auto h-48 w-full 3xl:h-64" />
            </Tile>
          </div>
        </SectionShell>
      </div>
    </PageShell>
  );
}
