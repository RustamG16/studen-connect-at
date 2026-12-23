import { Link } from "react-router-dom";
import { Mascot } from "@/components/family/Mascot";
import PageShell from "@/components/layout/PageShell";
import SectionShell from "@/components/layout/SectionShell";
import PageHero from "@/components/public/PageHero";
import Tile from "@/components/public/Tile";
import { ExternalButton, jumpTo } from "@/components/public/parts";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { sisterSite } from "@/data/family";
import { common } from "@/i18n/en/common";
import { publicText } from "@/i18n/en/public";
import { byMode, type ModeText } from "@/lib/byMode";
import { useGsapReveal } from "@/lib/motion";

const t = publicText.faq;

interface Item {
  q: string;
  a: readonly ModeText[];
  link?: { to: string; label: string };
  /** Also offer the way to the sister site. */
  external?: boolean;
}

export default function FAQ() {
  const reveal = useGsapReveal();
  return (
    <PageShell title={common.pageTitles.faq} className="!pb-0">
      <PageHero title={t.title} lead={t.lead} libi={t.libi} status={t.status} scene={{ pose: "think", ground: "sun" }} />

      <div ref={reveal}>
        <SectionShell tone="surface" stacked>
          <div className="grid gap-6 lg:grid-cols-[minmax(16rem,1fr)_3fr] lg:gap-8">
            {/* Stays beside the questions on wide screens. */}
            <nav aria-label={t.topicsLabel} className="on-dark self-start rounded-[2rem] bg-depth p-5 text-white lg:sticky lg:top-24">
              <h2 className="type-subtitle px-2 text-white">{t.topicsLabel}</h2>
              <ul className="mt-3 flex flex-wrap gap-1 lg:block">
                {t.groups.map((group, i) => (
                  <li key={group.title}>
                    <button type="button" onClick={() => jumpTo(`topic-${i}`)} className="min-h-11 w-full rounded-full px-4 text-left text-sm font-bold transition-colors hover:bg-white/15">
                      {group.title}
                    </button>
                  </li>
                ))}
              </ul>
              <Mascot pose="explain" size={240} className="mx-auto mt-4 hidden w-40 lg:block [@media(max-height:700px)]:!hidden" />
            </nav>
            {/* Two columns where there is room, so no line of text runs long. */}
            <div className="gap-5 3xl:columns-2">
              {t.groups.map((group, i) => (
                <section key={group.title} id={`topic-${i}`} tabIndex={-1} data-reveal className="mb-5 break-inside-avoid rounded-[2rem] bg-background px-6 py-5 md:px-8">
                  <h2 className="type-subtitle">{group.title}</h2>
                  <Accordion type="single" collapsible>
                    {(group.items as readonly Item[]).map((item) => (
                      <AccordionItem key={item.q} value={item.q} className="last:border-b-0">
                        <AccordionTrigger className="text-left text-base font-bold">{item.q}</AccordionTrigger>
                        <AccordionContent className="max-w-3xl space-y-3 text-ink-2">
                          {item.a.map(byMode).map((p) => (
                            <p key={p}>{p}</p>
                          ))}
                          {item.link && (
                            <Link to={item.link.to} className="inline-block py-1 font-bold text-primary-text underline underline-offset-4">{item.link.label}</Link>
                          )}
                          {item.external && (
                            <ExternalButton href={sisterSite.url} variant="pill-dark" size="sm">{common.family.cardButton}</ExternalButton>
                          )}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </section>
              ))}
            </div>
          </div>
        </SectionShell>

        <SectionShell tone="lagoon" stacked className="!pb-[calc(var(--section-y)+2rem)]">
          <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
            <Tile span="lg:col-span-7" className="items-start gap-3 bg-surface">
              <h2 className="type-title">{t.more}</h2>
              <p className="type-lead text-ink-2">{t.moreText}</p>
              <div className="mt-auto flex flex-wrap gap-3">
                <Button asChild variant="warm" size="lg">
                  <Link to="/contact">{t.contact}</Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/legal-help">{t.legal}</Link>
                </Button>
              </div>
            </Tile>
            <Tile span="lg:col-span-5" className="items-center bg-warm">
              <Mascot pose="point-down" size={280} className="w-36 3xl:w-48" />
            </Tile>
          </div>
        </SectionShell>
      </div>
    </PageShell>
  );
}
