import { Link } from "react-router-dom";
import AppHero from "@/components/app/AppHero";
import MailtoButton from "@/components/cards/MailtoButton";
import PoseSwap from "@/components/family/PoseSwap";
import { usePageTitle } from "@/components/layout/usePageTitle";
import { Button } from "@/components/ui/button";
import { appText } from "@/i18n/en/app";
import { common } from "@/i18n/en/common";
import { useGsapReveal } from "@/lib/motion";

const t = appText.help;
const card = "group relative flex min-w-0 flex-col items-start gap-3 overflow-hidden rounded-[2rem] p-6 shadow-card transition-shadow hover:shadow-card-hover md:p-8";

export default function Help() {
  usePageTitle(common.pageTitles.help);
  const ref = useGsapReveal();
  return (
    <>
      <AppHero title={t.title} lead={t.lead} libi={t.libi} pose="explain" tone="lagoon" />
      <div ref={ref} className="grid gap-4 lg:grid-cols-12 lg:gap-5">
        <section data-reveal className={`${card} on-dark min-h-[22rem] bg-depth text-white lg:col-span-7 lg:row-span-2`}>
          <h2 className="type-title text-white">{t.legalTitle}</h2>
          <p className="type-lead text-white/85">{t.legalText}</p>
          <Button variant="warm" size="lg" asChild><Link to="/legal-help">{t.legal}</Link></Button>
          <PoseSwap rest="legal" active="explain" size={360} className="mt-auto h-40 w-full self-end md:h-56 3xl:h-72" />
        </section>
        <section data-reveal className={`${card} ground-sun lg:col-span-5`}>
          <h2 className="type-subtitle">{t.faqTitle}</h2>
          <p className="pr-24">{t.faqText}</p>
          <Button variant="pill-dark" asChild className="mt-auto"><Link to="/faq">{t.faq}</Link></Button>
          <PoseSwap rest="think" active="laptop" size={200} className="absolute bottom-3 right-2 h-32 w-24 3xl:h-44 3xl:w-32" />
        </section>
        <section data-reveal className={`${card} bg-surface lg:col-span-5`}>
          <h2 className="type-subtitle">{t.emailTitle}</h2>
          <p className="pr-24">{t.emailText}</p>
          <MailtoButton variant="outline" className="mt-auto" subject={t.subject} body={t.body}>{t.email}</MailtoButton>
          <PoseSwap rest="phone" active="welcome" size={200} className="absolute bottom-3 right-2 h-32 w-24 3xl:h-44 3xl:w-32" />
        </section>
      </div>
    </>
  );
}
