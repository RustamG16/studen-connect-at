import { Link } from "react-router-dom";
import { Mascot } from "@/components/family/Mascot";
import PageHeader from "@/components/layout/PageHeader";
import PageShell from "@/components/layout/PageShell";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { common } from "@/i18n/en/common";
import { publicText } from "@/i18n/en/public";
import { useGsapReveal, useHeroEntrance } from "@/lib/motion";

const t = publicText.faq;

export default function FAQ() {
  const hero = useHeroEntrance();
  const reveal = useGsapReveal();
  return (
    <PageShell title={common.pageTitles.faq}>
      <div ref={hero} className="page-shell [&_h1]:leading-[1.15]">
        <PageHeader title={t.title} lead={t.lead} aside={<Mascot pose="think" size={180} priority className="hidden w-36 md:block" />} />
      </div>
      <div ref={reveal} className="page-shell space-y-6 pb-20">
        {t.groups.map((group) => (
          <section key={group.title} data-reveal className="surface-card rounded-3xl px-6 py-5">
            <h2 className="type-subtitle">{group.title}</h2>
            <Accordion type="single" collapsible>
              {group.items.map((item) => (
                <AccordionItem key={item.q} value={item.q} className="last:border-b-0">
                  <AccordionTrigger className="text-left text-base font-bold">{item.q}</AccordionTrigger>
                  <AccordionContent className="max-w-3xl text-ink-2">{item.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>
        ))}
        <div data-reveal className="flex flex-wrap items-center gap-4">
          <p className="type-subtitle">{t.more}</p>
          <Button asChild variant="warm">
            <Link to="/contact">{t.contact}</Link>
          </Button>
        </div>
      </div>
    </PageShell>
  );
}
