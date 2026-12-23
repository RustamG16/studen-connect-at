import LibiLine from "@/components/family/LibiLine";
import PageHero from "@/components/public/PageHero";
import Tile from "@/components/public/Tile";
import { useNavigate } from "react-router-dom";
import { Check, Home, Mail, Megaphone, Users } from "lucide-react";
import { Mascot } from "@/components/family/Mascot";
import PageShell from "@/components/layout/PageShell";
import SectionShell from "@/components/layout/SectionShell";
import MailtoButton from "@/components/cards/MailtoButton";
import PriceCard from "@/components/cards/PriceCard";
import { useHashScroll } from "@/components/public/parts";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { useAuthIntent } from "@/hooks/useAuthIntent";
import { boost, realtorTiers, referenceLine } from "@/data/plans";
import { common } from "@/i18n/en/common";
import { publicText } from "@/i18n/en/public";
import { useGsapReveal } from "@/lib/motion";

const t = publicText.realtors;
const NEW_FLAT = "/realtor/flats/new";
const getIcons = [Home, Megaphone, Mail, Users];
const tones = { free: "plain", pro: "teal", agency: "warm" } as const;

export default function ForRealtors() {
  const reveal = useGsapReveal();
  const { setRole } = useAuth();
  const authIntent = useAuthIntent();
  const navigate = useNavigate();
  useHashScroll();

  const open = async (to: string) => {
    setRole("realtor");
    if ((await authIntent(undefined, to)) === "done") navigate(to);
  };

  return (
    <PageShell title={common.pageTitles.forRealtors} className="!pb-0">
      <PageHero
        title={t.title}
        lead={t.lead}
        libi={t.libi}
        status={t.status}
        actions={
          <>
            <Button variant="warm" size="lg" onClick={() => void open(NEW_FLAT)}>{t.publish}</Button>
            <MailtoButton variant="pill-light" size="lg" subject={t.pricingSubject} body={t.pricingBody}>{t.pricing}</MailtoButton>
          </>
        }
        scene={{ pose: "key", backdrop: "old-town", alt: t.roomAlt }}
      />

      <div ref={reveal}>
        <SectionShell tone="surface" stacked>
          <h2 className="type-title">{t.getTitle}</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-5">
            {t.get.map((g, i) => (
              <Tile key={g.title} as="li" span={i === 0 || i === 3 ? "lg:col-span-7" : "lg:col-span-5"} className={["bg-primary", "bg-background", "bg-background", "ground-lagoon"][i]}>
                {(() => {
                  const Icon = getIcons[i] ?? Check;
                  return <Icon className="mb-3 h-7 w-7 text-depth" aria-hidden />;
                })()}
                <h3 className="type-subtitle">{g.title}</h3>
                <p className="mt-2">{g.text}</p>
              </Tile>
            ))}
          </ul>
          <p className="mt-6 font-semibold">{t.honest}</p>
        </SectionShell>

        <SectionShell tone="depth" stacked>
          <div className="grid gap-10 md:grid-cols-2 lg:gap-16">
            <div data-reveal>
              <h2 className="type-title">{t.howTitle}</h2>
              <ol className="mt-6 space-y-3">
                {t.how.map((h, i) => (
                  <li key={h} className="flex gap-4 rounded-3xl bg-white/10 p-4">
                    <span aria-hidden className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-warm font-extrabold text-ink">{i + 1}</span>
                    <span className="self-center">{h}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div data-reveal className="flex flex-col">
              <h2 className="type-title">{t.firstTitle}</h2>
              <div className="mt-6 space-y-3 text-white/85">
                {t.firstText.map((p) => <p key={p}>{p}</p>)}
              </div>
              <Mascot pose="laptop" size={360} className="mx-auto mt-8 w-48 md:mt-auto 3xl:w-64" />
            </div>
          </div>
        </SectionShell>

        <SectionShell tone="sun" stacked>
          <h2 className="type-title">{t.priceTitle}</h2>
          <p className="mt-2 max-w-3xl xl:max-w-[36em] text-ink-2">{t.lawyer} {t.vat}</p>
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {realtorTiers.map((tier) => (
              <PriceCard
                key={tier.id}
                name={tier.name}
                price={tier.price}
                tone={tones[tier.id]}
                note=""
                features={[...t.tiers[tier.id]]}
                footnote={<p><strong>{t.marketFound}</strong> {referenceLine(tier.reference)}</p>}
                action={
                  tier.id === "free" ? (
                    <Button variant="pill-dark" onClick={() => void open("/realtor")}>{t.startFree}</Button>
                  ) : (
                    <MailtoButton variant={tier.id === "pro" ? "warm" : "default"} subject={t.tierSubject(tier.name)} body={t.tierBody(tier.name, tier.price)}>
                      {t.askTier(tier.name)}
                    </MailtoButton>
                  )
                }
              />
            ))}
          </div>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <article data-reveal className="surface-card space-y-2 rounded-3xl p-6">
              <h3 className="type-subtitle">{t.boostTitle(boost.price, boost.days)}</h3>
              <p>{t.boostText}</p>
              <p className="text-sm text-ink-2"><strong>{t.marketFound}</strong> {referenceLine(boost.reference)}</p>
            </article>
            <article data-reveal className="surface-card space-y-2 rounded-3xl p-6">
              <h3 className="type-subtitle">{t.referralTitle}</h3>
              <p>{t.referralText}</p>
            </article>
          </div>
          <article data-reveal className="surface-card mt-5 rounded-3xl p-6">
            <h2 className="type-subtitle">{t.rulesTitle}</h2>
            <ul className="mt-4 grid gap-5 lg:grid-cols-3">
              {t.rules.map((r) => (
                <li key={r.title} className="flex gap-2">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-depth" aria-hidden />
                  <span>
                    <strong className="block">{r.title}</strong>
                    <span className="text-ink-2">{r.text}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-ink-2">{t.rulesCheck}</p>
          </article>
        </SectionShell>

        <SectionShell id="partners" tabIndex={-1} tone="lagoon" stacked className="!pb-[calc(var(--section-y)+2rem)]">
          <div data-reveal className="flex flex-col gap-6 md:flex-row md:items-center">
            <Mascot pose="key" size={180} className="w-32" />
            <div className="flex max-w-2xl flex-col items-start gap-3">
              <h2 className="type-title">{t.partnersTitle}</h2>
              <p className="type-lead text-ink-2">{t.partnersText}</p>
              <p className="text-sm text-ink-2">{t.partnersCap}</p>
              <LibiLine face={false}>{t.partnersLibi}</LibiLine>
              <MailtoButton variant="pill-dark" subject={t.partnersSubject} body={t.partnersBody}>{t.partnersButton}</MailtoButton>
            </div>
          </div>
        </SectionShell>
      </div>
    </PageShell>
  );
}
