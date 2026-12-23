import { Link } from "react-router-dom";
import { Mascot } from "@/components/family/Mascot";
import PageHeader from "@/components/layout/PageHeader";
import PageShell from "@/components/layout/PageShell";
import MailtoButton from "@/components/cards/MailtoButton";
import { Button } from "@/components/ui/button";
import { CONTACT_EMAIL } from "@/config";
import { common } from "@/i18n/en/common";
import { publicText } from "@/i18n/en/public";
import { useHeroEntrance } from "@/lib/motion";

const t = publicText.contact;

export default function Contact() {
  const hero = useHeroEntrance();
  return (
    <PageShell title={common.pageTitles.contact}>
      <div ref={hero} className="page-shell pb-20">
        <PageHeader title={t.title} lead={t.lead} libi={t.libi} aside={<Mascot pose="welcome" size={200} priority className="hidden w-40 md:block" />} />
        <div data-hero-fade className="grid gap-4 md:grid-cols-[3fr_2fr]">
          <section className="surface-card flex flex-col items-start gap-4 rounded-3xl p-6 md:p-8">
            <h2 className="text-sm font-bold text-ink-2">{t.addressLabel}</h2>
            <p className="type-subtitle break-all">{CONTACT_EMAIL}</p>
            <MailtoButton variant="warm" size="lg" subject={t.subject} body={t.body}>{t.write}</MailtoButton>
            <p className="text-sm text-ink-2">{t.hint} {t.noApp}</p>
            <p className="text-sm font-semibold">{t.private}</p>
          </section>
          <section className="flex flex-col items-start gap-3 rounded-3xl bg-accent p-6 md:p-8">
            <h2 className="type-subtitle">{t.other}</h2>
            <ul className="w-full space-y-4">
              {t.topics.map((topic) => (
                <li key={topic.to}>
                  <h3 className="font-extrabold">{topic.title}</h3>
                  <p className="text-sm text-ink-2">{topic.text}</p>
                  <Button asChild variant="pill-light" size="sm" className="mt-2">
                    <Link to={topic.to}>{topic.button}</Link>
                  </Button>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </PageShell>
  );
}
