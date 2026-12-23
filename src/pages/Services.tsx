import LibiLine from "@/components/family/LibiLine";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import CityArt from "@/components/art/CityArt";
import AuthCta from "@/components/layout/AuthCta";
import PageHeader from "@/components/layout/PageHeader";
import PageShell from "@/components/layout/PageShell";
import SectionShell from "@/components/layout/SectionShell";
import MailtoButton from "@/components/cards/MailtoButton";
import PriceCard from "@/components/cards/PriceCard";
import { JumpNav } from "@/components/public/parts";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { SERVICES_STATUS, SERVICE_NOTES, packages, singleServices } from "@/data/services";
import { store } from "@/data/store";
import { common } from "@/i18n/en/common";
import { publicText } from "@/i18n/en/public";
import { runIntent } from "@/lib/intent";
import { useGsapReveal, useHeroEntrance } from "@/lib/motion";

const t = publicText.services;
const tones = { start: "plain", arrival: "teal", "study-start": "warm" } as const;

export default function Services() {
  const hero = useHeroEntrance();
  const reveal = useGsapReveal();
  const { isAuthenticated } = useAuth();

  /* Signed in: keep a note under My services. The email itself is sent by the visitor, not by us. */
  const note = (id: string) => {
    if (!isAuthenticated) return;
    runIntent(store, { type: "add-service", id }).then(
      () => toast.success(t.noted),
      () => toast.error(common.auth.intentFailed),
    );
  };

  const ask = (id: keyof typeof common.serviceMail, label: string, variant: "default" | "warm" = "default") => {
    return (
      <MailtoButton variant={variant} {...common.serviceMail[id]} onOpen={() => note(id)}>
        {label}
      </MailtoButton>
    );
  };

  return (
    <PageShell title={common.pageTitles.services}>
      <div ref={hero} className="page-shell">
        <PageHeader
          title={t.title}
          lead={<span className="inline-block rounded-2xl border border-warm bg-warm/15 px-4 py-2 text-base text-ink">{SERVICES_STATUS}</span>}
          libi={t.libi}
          actions={
            <JumpNav
              label={t.jumpLabel}
              items={[
                { id: "packages", label: t.packagesNav },
                { id: "single", label: t.singleNav },
                { id: "not-sold", label: t.changedNav },
              ]}
            />
          }
          aside={<CityArt className="hidden w-80 md:block" />}
        />
      </div>

      <div ref={reveal}>
        <section aria-labelledby="who-pays" className="page-shell pb-12">
          <h2 id="who-pays" className="type-subtitle">{t.whoPaysTitle}</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {t.whoPays.map((w, i) => (
              <li key={w.who} data-reveal className={`rounded-2xl p-4 ${i === 0 ? "bg-primary" : "bg-accent"}`}>
                <span className="block font-extrabold">{w.who}</span>
                <span className="block text-sm">{w.what}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="packages" tabIndex={-1} aria-label={t.packagesTitle} className="page-shell pb-20">
          <h2 className="type-title">{t.packagesTitle}</h2>
          <p className="mb-6 mt-2 text-ink-2">{t.allProposals} {t.mailHint}</p>
          <div className="grid gap-5 lg:grid-cols-3">
            {packages.map((p) => (
              <PriceCard
                key={p.id}
                name={p.name}
                price={p.price}
                tone={tones[p.id]}
                description={p.line}
                features={p.includes}
                note=""
                footnote={
                  <div className="space-y-2">
                    {p.not && <p><strong>{t.not}</strong> {p.not}</p>}
                    <p><strong>{t.who}</strong> {p.who}</p>
                    <details>
                      <summary className="min-h-11 cursor-pointer py-3 font-bold text-primary-text">{t.compare}</summary>
                      <div className="space-y-2">
                        <p><strong>{t.marketFound}</strong> {p.marketFound}</p>
                        <p><strong>{t.why}</strong> {p.why}</p>
                      </div>
                    </details>
                  </div>
                }
                action={
                  p.id === "start" ? (
                    <Button asChild variant="pill-dark">
                      <AuthCta to="/dashboard">{t.startFree}</AuthCta>
                    </Button>
                  ) : (
                    ask(p.id, t.ask(p.name), p.id === "arrival" ? "warm" : "default")
                  )
                }
              />
            ))}
          </div>
        </section>

        <SectionShell id="single" tabIndex={-1} tone="surface" stacked>
          <h2 className="type-title">{t.singleTitle}</h2>
          <p className="type-lead mt-2 text-ink-2">{t.singleLead}</p>
          <p className="mt-2 text-sm font-semibold">{t.allProposals}</p>
          <table className="mt-8 block w-full text-left text-sm lg:table">
            <thead className="sr-only lg:not-sr-only lg:table-header-group">
              <tr className="border-b-2 border-ink/15">
                {Object.values(t.columns).map((c) => (
                  <th key={c} scope="col" className="py-3 pr-4 font-extrabold">{c}</th>
                ))}
              </tr>
            </thead>
            <tbody className="block space-y-4 lg:table-row-group">
              {singleServices.map((s) => (
                <tr key={s.id} data-reveal className="block rounded-2xl bg-background p-5 align-top lg:table-row lg:rounded-none lg:border-b lg:border-ink/10 lg:bg-transparent lg:p-0">
                  <th scope="row" className="block font-normal lg:table-cell lg:w-[24%] lg:py-4 lg:pr-4">
                    <span className="block text-base font-extrabold">{s.name}</span>
                    <span className="block text-ink-2">{s.what}</span>
                  </th>
                  <td className="hidden lg:table-cell lg:w-[24%] lg:py-4 lg:pr-4">
                    {s.who}
                  </td>
                  <td className="mt-3 block lg:mt-0 lg:table-cell lg:w-[22%] lg:py-4 lg:pr-4">
                                        <span className="block text-base font-extrabold">{s.price}</span>
                  </td>
                  <td className="block lg:table-cell lg:py-4">
                    <details>
                      <summary className="min-h-11 cursor-pointer py-3 font-bold text-primary-text">
                        <span className="lg:hidden">{t.columns.who} and </span>{t.columns.market}<span className="sr-only">: {s.name}</span>
                      </summary>
                      <p className="mb-2 lg:hidden">{s.who}</p>
                      <p>{s.marketFound}</p>
                    </details>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-6">{ask("consulting-hour", t.askConsulting)}</div>
        </SectionShell>

        <SectionShell id="not-sold" tabIndex={-1} tone="accent" stacked>
          <h2 className="type-title">{t.changedTitle}</h2>
          <p className="type-lead mt-2 text-ink-2">{t.changedLead}</p>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {t.limits.map((c) => (
              <article key={c.to} data-reveal className="surface-card flex flex-col items-start gap-3 rounded-3xl p-6">
                <h3 className="type-subtitle">{c.title}</h3>
                <p className="text-ink-2">{c.why}</p>
                <p>{c.now}</p>
                <Button asChild variant="pill-dark" className="mt-auto">
                  <Link to={c.to}>{c.button}</Link>
                </Button>
              </article>
            ))}
          </div>
          <LibiLine className="mt-6">{t.limitsLibi}</LibiLine>
          <div data-reveal className="mt-8 max-w-3xl">
            <h3 className="type-subtitle">{t.notesTitle}</h3>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-ink-2">
              {SERVICE_NOTES.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
            <h3 className="type-subtitle mt-8">{t.betterTitle}</h3>
            <p className="mt-3 text-ink-2">{t.better}</p>
          </div>
        </SectionShell>
      </div>
    </PageShell>
  );
}
