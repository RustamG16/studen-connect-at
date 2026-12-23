import { Link } from "react-router-dom";
import MailtoButton from "@/components/cards/MailtoButton";
import { Mascot } from "@/components/family/Mascot";
import PageHeader from "@/components/layout/PageHeader";
import { usePageTitle } from "@/components/layout/usePageTitle";
import { Button } from "@/components/ui/button";
import { appText } from "@/i18n/en/app";
import { common } from "@/i18n/en/common";
import { useGsapReveal } from "@/lib/motion";

const t = appText.help;

export default function Help() {
  usePageTitle(common.pageTitles.help);
  const ref = useGsapReveal();
  const card = "surface-card flex flex-col items-start gap-3 p-6";
  return (
    <>
      <PageHeader title={t.title} lead={t.lead} libi={t.libi} aside={<Mascot pose="explain" size={140} className="hidden sm:block" />} />
      <div ref={ref} className="grid gap-4 lg:grid-cols-3">
        <section data-reveal className={card}>
          <h2 className="type-subtitle">{t.legalTitle}</h2>
          <p className="flex-1 text-ink-2">{t.legalText}</p>
          <Button variant="warm" asChild><Link to="/legal-help">{t.legal}</Link></Button>
        </section>
        <section data-reveal className={card}>
          <h2 className="type-subtitle">{t.faqTitle}</h2>
          <p className="flex-1 text-ink-2">{t.faqText}</p>
          <Button variant="outline" asChild><Link to="/faq">{t.faq}</Link></Button>
        </section>
        <section data-reveal className={card}>
          <h2 className="type-subtitle">{t.emailTitle}</h2>
          <p className="flex-1 text-ink-2">{t.emailText}</p>
          <MailtoButton variant="outline" subject={t.subject} body={t.body}>{t.email}</MailtoButton>
        </section>
      </div>
    </>
  );
}
