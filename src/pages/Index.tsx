import { Link } from "react-router-dom";
import { Check, X } from "lucide-react";
import LibiLine from "@/components/family/LibiLine";
import Marquee from "@/components/family/Marquee";
import { Mascot } from "@/components/family/Mascot";
import PinnedSteps from "@/components/family/PinnedSteps";
import StatusNote from "@/components/family/StatusNote";
import { useSceneMotion } from "@/components/family/useSceneMotion";
import EntryBento from "@/components/home/EntryBento";
import FlatsTeaser from "@/components/home/FlatsTeaser";
import HeroScene from "@/components/home/HeroScene";
import PageShell from "@/components/layout/PageShell";
import SectionShell from "@/components/layout/SectionShell";
import { Button } from "@/components/ui/button";
import { common } from "@/i18n/en/common";
import { publicText } from "@/i18n/en/public";
import { useGsapReveal, useHeroEntrance, useMagneticButton } from "@/lib/motion";

const t = publicText.home;

export default function Index() {
  const hero = useHeroEntrance();
  const scene = useSceneMotion();
  const magnet = useMagneticButton<HTMLSpanElement>();
  const reveal = useGsapReveal();

  return (
    <PageShell title={common.pageTitles.home} flush className="!pb-0">
      <div ref={hero} className="page-shell pb-16 pt-24 md:pb-20 lg:pt-28">
        <div ref={scene} className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-12 wide:gap-20">
          <div>
            <h1 data-split className="type-hero text-[clamp(2.5rem,min(6.2vw,12.5svh),7.5rem)]">{t.title}</h1>
            <p data-hero-fade className="type-lead mt-5 max-w-lg text-ink-2 3xl:text-2xl">{t.lead}</p>
            <div data-hero-fade className="mt-7 flex flex-wrap gap-3">
              <span ref={magnet} className="inline-block">
                <Button asChild variant="warm" size="xl" className="max-sm:h-14 max-sm:px-6 max-sm:text-base">
                  <Link to="/flats">{t.findFlat}</Link>
                </Button>
              </span>
              <Button asChild variant="pill-light" size="xl" className="max-sm:h-14 max-sm:px-6 max-sm:text-base">
                <Link to="/bonuses">{t.checkBonuses}</Link>
              </Button>
            </div>
            <div data-hero-fade className="mt-8">
              <LibiLine>{t.libi}</LibiLine>
            </div>
          </div>
          <div data-hero-fade>
            <HeroScene />
          </div>
        </div>
        <StatusNote className="mt-10">{t.status}</StatusNote>
      </div>

      <div ref={reveal}>
        <SectionShell tone="surface" stacked aria-label={t.cardsLabel} className="md:!py-16">
          <EntryBento />
        </SectionShell>

        <PinnedSteps
          title={t.how.title}
          lead={t.how.lead}
          steps={t.how.steps}
          stepLabel={t.how.stepLabel}
          footer={
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <Button asChild variant="warm">
                <Link to="/how-it-works">{t.how.link}</Link>
              </Button>
              <Button asChild variant="pill-light">
                <Link to="/first-weeks">{t.how.firstWeeks}</Link>
              </Button>
              <p className="max-w-md text-sm font-semibold text-white/85">{t.how.noUpload}</p>
            </div>
          }
        />

        <div className="rounded-stack-top relative z-10 -mt-8 bg-primary pb-14 pt-7 text-ink md:pb-16 md:pt-9">
          <Marquee label={t.marqueeLabel} items={t.marquee} />
        </div>

        <SectionShell tone="sun" stacked>
          <FlatsTeaser />
        </SectionShell>

        <SectionShell tone="lagoon" stacked className="!pb-[calc(var(--section-y)+2rem)]">
          <h2 className="type-title">{t.honestTitle}</h2>
          <p className="type-lead mt-3 text-ink">{t.honestLead}</p>
          <div className="mt-8 grid gap-4 md:grid-cols-2 md:gap-5">
            {[
              { title: t.doTitle, items: t.do, icon: Check, dot: "bg-primary" },
              { title: t.dontTitle, items: t.dont, icon: X, dot: "bg-warm" },
            ].map(({ title, items, icon: Icon, dot }) => (
              <article key={title} data-reveal className="surface-card rounded-[2rem] p-6 md:p-8">
                <h3 className="type-subtitle">{title}</h3>
                <ul className="mt-4 space-y-3">
                  {items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${dot}`}>
                        <Icon className="h-3.5 w-3.5 text-ink" aria-hidden />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className="mt-4 grid gap-4 md:mt-5 md:grid-cols-2 md:gap-5">
            <div data-reveal className="surface-card flex flex-col items-start gap-4 rounded-[2rem] p-6 sm:flex-row sm:items-end md:p-8">
              <div className="flex flex-1 flex-col items-start gap-3 self-stretch">
                <h2 className="type-subtitle">{t.legalTitle}</h2>
                <p className="text-ink-2">{t.legalText}</p>
                <Button asChild className="mt-auto">
                  <Link to="/legal-help">{t.legalLink}</Link>
                </Button>
              </div>
              <Mascot pose="legal" size={180} className="w-28 shrink-0 self-end 3xl:w-40" />
            </div>
            <div data-reveal className="on-dark flex flex-col items-start gap-4 rounded-[2rem] bg-depth p-6 text-white sm:flex-row sm:items-end md:p-8">
              <div className="flex flex-1 flex-col items-start gap-3 self-stretch">
                <h2 className="type-subtitle text-white">{t.realtorTitle}</h2>
                <p className="text-white/85">{t.realtorText}</p>
                <Button asChild variant="warm" className="mt-auto">
                  <Link to="/for-realtors">{t.realtorLink}</Link>
                </Button>
              </div>
              <Mascot pose="point-down" size={180} className="w-28 shrink-0 self-end 3xl:w-40" />
            </div>
          </div>
        </SectionShell>
      </div>
    </PageShell>
  );
}
