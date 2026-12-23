import { Link } from "react-router-dom";
import { HelpCircle, KeyRound, Laptop, Scale } from "lucide-react";
import MailtoButton from "@/components/cards/MailtoButton";
import PoseSwap from "@/components/family/PoseSwap";
import PageShell from "@/components/layout/PageShell";
import SectionShell from "@/components/layout/SectionShell";
import PageHero from "@/components/public/PageHero";
import Tile, { LIFT } from "@/components/public/Tile";
import { CONTACT_EMAIL } from "@/config";
import { common } from "@/i18n/en/common";
import { publicText } from "@/i18n/en/public";
import { useGsapReveal } from "@/lib/motion";
import { cn } from "@/lib/utils";

const t = publicText.contact;

/** One look per topic, in the order of the texts. */
const looks = [
  { ground: "bg-surface", icon: Scale },
  { ground: "bg-primary", icon: KeyRound },
  { ground: "bg-warm", icon: Laptop },
  { ground: "bg-surface", icon: HelpCircle },
];

export default function Contact() {
  const reveal = useGsapReveal();
  return (
    <PageShell title={common.pageTitles.contact} className="!pb-0">
      <PageHero title={t.title} lead={t.lead} libi={t.libi} status={t.status} scene={{ pose: "phone", backdrop: "desk-window" }} />

      <div ref={reveal}>
        <SectionShell tone="lagoon" stacked className="!pb-[calc(var(--section-y)+2rem)]">
          <div className="grid items-start gap-4 lg:grid-cols-12 lg:gap-5">
            <Tile span="lg:col-span-5" className="on-dark items-start gap-4 bg-depth text-white">
              <h2 className="text-sm font-bold text-white/85">{t.addressLabel}</h2>
              <p className="type-subtitle break-all">{CONTACT_EMAIL}</p>
              <MailtoButton variant="warm" size="lg" subject={t.subject} body={t.body}>{t.write}</MailtoButton>
              <p className="text-sm text-white/85">{t.hint} {t.noApp}</p>
              <p className="text-sm font-semibold">{t.private}</p>
              <PoseSwap rest="welcome" active="high-five" size={320} className="mx-auto h-40 w-full 3xl:h-56" />
            </Tile>
            <div className="lg:col-span-7">
              <h2 className="type-title">{t.other}</h2>
              <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                {t.topics.map((topic, i) => (
                  <li key={topic.to} data-reveal className="flex">
                    <Link to={topic.to} className={cn("group flex w-full flex-col items-start gap-2 rounded-[2rem] p-6 shadow-card", LIFT, looks[i].ground)}>
                      {(() => {
                        const Icon = looks[i].icon;
                        return <Icon className="h-7 w-7" aria-hidden />;
                      })()}
                      <h3 className="type-subtitle">{topic.title}</h3>
                      <p>{topic.text}</p>
                      <span className="mt-auto inline-flex min-h-11 items-center rounded-full bg-ink px-5 text-sm font-bold text-white">{topic.button}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </SectionShell>
      </div>
    </PageShell>
  );
}
