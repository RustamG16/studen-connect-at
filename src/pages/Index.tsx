import LibiLine from "@/components/family/LibiLine";
import { Link } from "react-router-dom";
import { Check, Gift, Home, Users, X } from "lucide-react";
import { Mascot, MascotClip } from "@/components/family/Mascot";
import PageShell from "@/components/layout/PageShell";
import SectionShell from "@/components/layout/SectionShell";
import { Button } from "@/components/ui/button";
import { PRICE_STATUS, packages } from "@/data/services";
import { common } from "@/i18n/en/common";
import { publicText } from "@/i18n/en/public";
import { useGsapReveal, useHeroEntrance, useMagneticButton, useFloat } from "@/lib/motion";

const t = publicText.home;

const cards = [
  { ...t.cards.flats, to: "/flats", icon: Home, tint: "bg-primary" },
  { ...t.cards.roommates, to: "/roommates", icon: Users, tint: "bg-accent" },
  { ...t.cards.bonuses, to: "/bonuses", icon: Gift, tint: "bg-warm" },
];

export default function Index() {
  const hero = useHeroEntrance();
  const magnet = useMagneticButton<HTMLSpanElement>();
  const reveal = useGsapReveal();
  const float = useFloat();

  return (
    <PageShell title={common.pageTitles.home} flush>
      <div ref={hero} className="page-shell pt-24 md:pt-28">
        <div className="grid items-center gap-2 md:grid-cols-[1.4fr_1fr]">
          <div className="py-4">
            <h1 data-split className="type-hero text-[clamp(2.5rem,min(5.3vw,10svh),4.75rem)]">{t.title}</h1>
            <p data-hero-fade className="type-lead mt-4 max-w-md text-ink-2">{t.lead}</p>
            <div data-hero-fade className="mt-6 flex flex-wrap gap-3">
              <span ref={magnet} className="inline-block">
                <Button asChild variant="warm" size="lg">
                  <Link to="/flats">{t.findFlat}</Link>
                </Button>
              </span>
              <Button asChild variant="pill-light" size="lg">
                <Link to="/bonuses">{t.checkBonuses}</Link>
              </Button>
            </div>
            <p data-hero-fade className="mt-5 max-w-md text-sm text-ink-2">{t.status}</p>
          </div>
          {/* The clip has the canvas colour behind Libi; the soft mask hides its edges. */}
          <div data-hero-fade className="flex justify-center [mask-image:radial-gradient(closest-side,black_82%,transparent)]">
            <div ref={float} className="flex w-full justify-center">
              <MascotClip name="welcome-loop" size={480} priority className="aspect-square brightness-[1.01] md:scale-110 w-[min(100%,22rem)] md:w-[min(100%,58svh,30rem)]" />
            </div>
          </div>
        </div>
      </div>

      <div ref={reveal}>
        <section aria-label={t.cardsLabel} className="page-shell pb-20 pt-4">
          <LibiLine className="mb-4">{t.libi}</LibiLine>
          <ul className="grid gap-4 md:grid-cols-3">
            {cards.map(({ to, icon: Icon, title, text, action, tint }) => (
              <li key={to} data-reveal>
                <Link to={to} className="surface-card group flex h-full flex-col rounded-3xl p-6 transition-shadow hover:shadow-card-hover">
                  <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${tint}`}>
                    <Icon className="h-6 w-6 text-ink" aria-hidden />
                  </span>
                  <h2 className="type-subtitle mt-4">{title}</h2>
                  <p className="mt-2 text-ink-2">{text}</p>
                  <span className="mt-auto pt-4 font-bold text-primary-text underline-offset-4 group-hover:underline">{action}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <SectionShell tone="surface" stacked>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h2 className="type-title">{t.nextTitle}</h2>
              <p className="type-lead mt-3 text-ink-2">{t.nextText}</p>
            </div>
            <Button asChild variant="outline">
              <Link to="/how-it-works">{t.howLink}</Link>
            </Button>
          </div>
          <ol className="mt-8 grid gap-8 md:grid-cols-3">
            {t.next.map((step, i) => (
              <li key={step.title} data-reveal>
                <span aria-hidden className="flex h-11 w-11 items-center justify-center rounded-full bg-warm text-lg font-extrabold">{i + 1}</span>
                <h3 className="type-subtitle mt-4">{step.title}</h3>
                <p className="mt-2 text-ink-2">{step.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 font-semibold">{t.noUpload}</p>
        </SectionShell>

        <SectionShell tone="canvas" stacked>
          <h2 className="type-title">{t.honestTitle}</h2>
          <p className="type-lead mt-3 text-ink-2">{t.honestLead}</p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {[
              { title: t.doTitle, items: t.do, icon: Check },
              { title: t.dontTitle, items: t.dont, icon: X },
            ].map(({ title, items, icon: Icon }) => (
              <article key={title} data-reveal className="surface-card rounded-3xl p-6 md:p-8">
                <h3 className="type-subtitle">{title}</h3>
                <ul className="mt-4 space-y-3">
                  {items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <Icon className="mt-1 h-4 w-4 shrink-0 text-depth" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </SectionShell>

        <SectionShell tone="accent" stacked>
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div data-reveal>
              <h2 className="type-title">{t.servicesTitle}</h2>
              <p className="type-lead mt-3 text-ink-2">{t.servicesText}</p>
              <Button asChild variant="pill-dark" size="lg" className="mt-6">
                <Link to="/services">{t.servicesLink}</Link>
              </Button>
            </div>
            <ul className="space-y-3">
              {packages.map((p) => (
                <li key={p.id} data-reveal className="surface-card flex items-center justify-between gap-4 px-6 py-5">
                  <span className="font-bold">{p.name}</span>
                  <span className="text-right">
                    <span className="block text-2xl font-extrabold">{p.price}</span>
                    <span className="block text-xs text-ink-2">{PRICE_STATUS}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </SectionShell>

        <SectionShell tone="canvas" stacked>
          <div className="grid gap-4 md:grid-cols-2">
            <div data-reveal className="surface-card flex flex-col items-start gap-3 rounded-3xl p-6 md:p-8">
              <Mascot pose="legal" size={140} className="w-28" />
              <h2 className="type-subtitle">{t.legalTitle}</h2>
              <p className="text-ink-2">{t.legalText}</p>
              <Button asChild className="mt-auto">
                <Link to="/legal-help">{t.legalLink}</Link>
              </Button>
            </div>
            <div data-reveal className="on-dark flex flex-col items-start gap-3 rounded-3xl bg-depth p-6 text-white md:p-8">
              <Mascot pose="key" size={140} className="w-28" />
              <h2 className="type-subtitle text-white">{t.realtorTitle}</h2>
              <p className="text-white/80">{t.realtorText}</p>
              <Button asChild variant="warm" className="mt-auto">
                <Link to="/for-realtors">{t.realtorLink}</Link>
              </Button>
            </div>
          </div>
        </SectionShell>
      </div>
    </PageShell>
  );
}
