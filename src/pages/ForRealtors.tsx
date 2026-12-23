import { useNavigate } from "react-router-dom";
import { Check } from "lucide-react";
import { Mascot, MascotClip } from "@/components/family/Mascot";
import PageShell from "@/components/layout/PageShell";
import SectionShell from "@/components/layout/SectionShell";
import MailtoButton from "@/components/cards/MailtoButton";
import { useHashScroll } from "@/components/public/parts";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { useAuthIntent } from "@/hooks/useAuthIntent";
import { common } from "@/i18n/en/common";
import { publicText } from "@/i18n/en/public";
import { useGsapReveal, useHeroEntrance } from "@/lib/motion";

const t = publicText.realtors;
const NEW_FLAT = "/realtor/flats/new";

export default function ForRealtors() {
  const hero = useHeroEntrance();
  const reveal = useGsapReveal();
  const { setRole } = useAuth();
  const authIntent = useAuthIntent();
  const navigate = useNavigate();
  useHashScroll();

  const publish = async () => {
    setRole("realtor");
    if ((await authIntent(undefined, NEW_FLAT)) === "done") navigate(NEW_FLAT);
  };

  return (
    <PageShell title={common.pageTitles.forRealtors}>
      <div ref={hero} className="page-shell grid items-center gap-6 pb-16 md:grid-cols-[1.3fr_1fr]">
        <div>
          <h1 data-split className="type-page leading-[1.12]">{t.title}</h1>
          <p data-hero-fade className="type-lead mt-4 max-w-md text-ink-2">{t.lead}</p>
          <div data-hero-fade className="mt-6 flex flex-wrap gap-3">
            <Button variant="warm" size="lg" onClick={publish}>{t.publish}</Button>
            <MailtoButton variant="pill-light" size="lg" subject={t.pricingSubject} body={t.pricingBody}>{t.pricing}</MailtoButton>
          </div>
        </div>
        <div data-hero-fade className="hidden justify-center [mask-image:radial-gradient(closest-side,black_82%,transparent)] md:flex">
          <MascotClip name="key" size={360} priority className="aspect-square brightness-[1.01] w-[min(100%,52svh,24rem)]" />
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
          <div data-reveal className="mt-12 max-w-2xl">
            <h2 className="type-title">{t.firstTitle}</h2>
            <p className="type-lead mt-3 text-ink-2">{t.firstText}</p>
          </div>
        </SectionShell>

        <SectionShell tone="accent" stacked>
          <div className="grid gap-5 md:grid-cols-2">
            <article data-reveal className="surface-card overflow-hidden rounded-3xl">
              <div className="bg-warm p-6">
                <h2 className="type-subtitle">{t.priceTitle}</h2>
                <p className="mt-1 text-sm font-semibold">{common.labels.proposal}</p>
              </div>
              <dl className="space-y-4 p-6">
                <div>
                  <dt className="text-sm text-ink-2">{t.priceFirst}</dt>
                  <dd className="text-3xl font-extrabold">{t.priceFirstValue}</dd>
                </div>
                <div>
                  <dt className="text-sm text-ink-2">{t.priceNext}</dt>
                  <dd className="text-2xl font-extrabold">{t.priceNextValue}</dd>
                </div>
              </dl>
              <div className="space-y-2 px-6 pb-6 text-sm text-ink-2">
                <p>{t.priceMarket}</p>
                <p className="font-semibold text-ink">{t.lawyer}</p>
              </div>
            </article>
            <article data-reveal className="surface-card rounded-3xl p-6">
              <h2 className="type-subtitle">{t.rulesTitle}</h2>
              <ul className="mt-4 space-y-3">
                {t.rules.map((r) => (
                  <li key={r} className="flex gap-2">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-depth" aria-hidden />
                    {r}
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </SectionShell>

        <SectionShell id="partners" tabIndex={-1} tone="canvas" stacked>
          <div data-reveal className="flex flex-col gap-6 md:flex-row md:items-center">
            <Mascot pose="key" size={180} className="w-32" />
            <div className="flex max-w-2xl flex-col items-start gap-3">
              <h2 className="type-title">{t.partnersTitle}</h2>
              <p className="type-lead text-ink-2">{t.partnersText}</p>
              <MailtoButton variant="pill-dark" subject={t.partnersSubject} body={t.partnersBody}>{t.partnersButton}</MailtoButton>
            </div>
          </div>
        </SectionShell>
      </div>
    </PageShell>
  );
}
