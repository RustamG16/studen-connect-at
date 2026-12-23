import LibiLine from "@/components/family/LibiLine";
import { useNavigate } from "react-router-dom";
import { Check } from "lucide-react";
import { Mascot, MascotClip } from "@/components/family/Mascot";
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
import { useGsapReveal, useHeroEntrance } from "@/lib/motion";

const t = publicText.realtors;
const NEW_FLAT = "/realtor/flats/new";
const tones = { free: "plain", pro: "teal", agency: "warm" } as const;

export default function ForRealtors() {
  const hero = useHeroEntrance();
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
    <PageShell title={common.pageTitles.forRealtors}>
      <div ref={hero} className="page-shell grid items-center gap-6 pb-16 md:grid-cols-[1.3fr_1fr]">
        <div>
          <h1 data-split className="type-page">{t.title}</h1>
          <p data-hero-fade className="type-lead mt-4 max-w-md text-ink-2">{t.lead}</p>
          <div data-hero-fade className="mt-6 flex flex-wrap gap-3">
            <Button variant="warm" size="lg" onClick={() => void open(NEW_FLAT)}>{t.publish}</Button>
            <MailtoButton variant="pill-light" size="lg" subject={t.pricingSubject} body={t.pricingBody}>{t.pricing}</MailtoButton>
          </div>
          <p data-hero-fade className="mt-4 max-w-md text-sm text-ink-2">{t.status}</p>
          <div data-hero-fade className="mt-3"><LibiLine>{t.libi}</LibiLine></div>
        </div>
        <div data-hero-fade className="hidden justify-center [mask-image:radial-gradient(closest-side,black_82%,transparent)] md:flex">
          <MascotClip name="key" size={360} priority className="aspect-square brightness-[1.01] [mask-image:radial-gradient(circle,black_60%,transparent_72%)] w-[min(100%,52svh,24rem)]" />
        </div>
      </div>

      <div ref={reveal}>
        <SectionShell tone="surface" stacked>
          <h2 className="type-title">{t.getTitle}</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {t.get.map((g) => (
              <li key={g.title} data-reveal className="rounded-3xl bg-background p-6">
                <h3 className="type-subtitle">{g.title}</h3>
                <p className="mt-2 text-ink-2">{g.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 font-semibold">{t.honest}</p>
          <div className="mt-12 grid gap-10 md:grid-cols-2">
            <div data-reveal>
              <h2 className="type-title">{t.howTitle}</h2>
              <ol className="mt-4 list-decimal space-y-3 pl-5 marker:font-extrabold">
                {t.how.map((h) => <li key={h}>{h}</li>)}
              </ol>
            </div>
            <div data-reveal>
              <h2 className="type-title">{t.firstTitle}</h2>
              <div className="mt-4 space-y-3 text-ink-2">
                {t.firstText.map((p) => <p key={p}>{p}</p>)}
              </div>
            </div>
          </div>
        </SectionShell>

        <SectionShell tone="accent" stacked>
          <h2 className="type-title">{t.priceTitle}</h2>
          <p className="mt-2 max-w-3xl text-ink-2">{t.lawyer} {t.vat}</p>
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {realtorTiers.map((tier) => (
              <PriceCard
                key={tier.id}
                name={tier.name}
                price={tier.price}
                tone={tones[tier.id]}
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
              <p className="text-sm font-semibold">{common.labels.proposal}</p>
              <p className="text-sm text-ink-2"><strong>{t.marketFound}</strong> {referenceLine(boost.reference)}</p>
            </article>
            <article data-reveal className="surface-card space-y-2 rounded-3xl p-6">
              <h3 className="type-subtitle">{t.referralTitle}</h3>
              <p>{t.referralText}</p>
              <p className="text-sm font-semibold">{common.labels.proposal}</p>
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

        <SectionShell id="partners" tabIndex={-1} tone="canvas" stacked>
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
