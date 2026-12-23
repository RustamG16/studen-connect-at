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
      <div ref={hero} className="page-shell [&_h1]:leading-[1.15] pb-20">
        <PageHeader title={t.title} lead={t.lead} aside={<Mascot pose="welcome" size={200} priority className="hidden w-40 md:block" />} />
        <div data-hero-fade className="grid gap-4 md:grid-cols-[3fr_2fr]">
          <section className="surface-card flex flex-col items-start gap-4 rounded-3xl p-6 md:p-8">
            <h2 className="text-sm font-bold text-ink-2">{t.addressLabel}</h2>
            <p className="type-subtitle break-all">{CONTACT_EMAIL}</p>
            <MailtoButton variant="warm" size="lg" subject={t.subject} body={t.body}>{t.write}</MailtoButton>
          </section>
          <section className="flex flex-col items-start gap-3 rounded-3xl bg-accent p-6 md:p-8">
            <h2 className="type-subtitle">{t.other}</h2>
            <Button asChild variant="pill-light">
              <Link to="/faq">{t.faq}</Link>
            </Button>
            <Button asChild variant="pill-light">
              <Link to="/legal-help">{t.legal}</Link>
            </Button>
          </section>
        </div>
      </div>
    </PageShell>
  );
}
