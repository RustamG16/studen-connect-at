import { byMode, type ModeText } from "@/lib/byMode";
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

interface Item {
  q: string;
  a: readonly ModeText[];
  link?: { to: string; label: string };
}

export default function FAQ() {
  const hero = useHeroEntrance();
  const reveal = useGsapReveal();
  return (
    <PageShell title={common.pageTitles.faq}>
      <div ref={hero} className="page-shell">
        <PageHeader title={t.title} lead={t.lead} libi={t.libi} aside={<Mascot pose="think" size={180} priority className="hidden w-36 md:block" />} />
      </div>
      <div ref={reveal} className="page-shell space-y-6 pb-20">
        {t.groups.map((group) => (
          <section key={group.title} data-reveal className="surface-card rounded-3xl px-6 py-5">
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
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>
        ))}
        <div data-reveal className="flex flex-wrap items-center gap-4">
          <div className="max-w-xl">
            <p className="type-subtitle">{t.more}</p>
            <p className="mt-1 text-ink-2">{t.moreText}</p>
          </div>
          <Button asChild variant="warm">
            <Link to="/contact">{t.contact}</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/legal-help">{t.legal}</Link>
          </Button>
        </div>
      </div>
    </PageShell>
  );
}
