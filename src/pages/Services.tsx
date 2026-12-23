import LibiLine from "@/components/family/LibiLine";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import AuthCta from "@/components/layout/AuthCta";
import PageShell from "@/components/layout/PageShell";
import SectionShell from "@/components/layout/SectionShell";
import MailtoButton from "@/components/cards/MailtoButton";
import PriceCard from "@/components/cards/PriceCard";
import PoseSwap from "@/components/family/PoseSwap";
import FamilyCard from "@/components/public/FamilyCard";
import PageHero from "@/components/public/PageHero";
import Tile from "@/components/public/Tile";
import { JumpNav } from "@/components/public/parts";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { SERVICE_NOTES, packages, singleServices } from "@/data/services";
import { store } from "@/data/store";
import { common } from "@/i18n/en/common";
import { publicText } from "@/i18n/en/public";
import { runIntent } from "@/lib/intent";
import { useGsapReveal } from "@/lib/motion";

const t = publicText.services;
const tones = { start: "plain", arrival: "teal" } as const;
const spans = { start: "lg:col-span-4", arrival: "lg:col-span-5" } as const;

export default function Services() {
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
    <PageShell title={common.pageTitles.services} className="!pb-0">
      <PageHero
        title={t.title}
        lead={t.lead}
        libi={t.libi}
        status={t.status}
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
        scene={{ pose: "explain", backdrop: "desk-window", alt: t.roomAlt }}
      />

      <div ref={reveal}>
        <SectionShell id="packages" tabIndex={-1} tone="surface" stacked aria-label={t.packagesTitle}>
          <h2 className="type-title">{t.packagesTitle}</h2>
          <p className="mt-2 text-ink-2">{t.mailHint}</p>
          <div className="mt-8 grid gap-5 lg:grid-cols-12">
            {packages.map((p) => (
              <div key={p.id} className={`flex ${spans[p.id]}`}>
                <PriceCard
                  className="w-full border border-line !bg-background"
                  name={p.name}
                  price={p.price}
                  tone={tones[p.id]}
                  description={p.line}
                  features={p.includes}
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
                      ask(p.id, t.ask(p.name), "warm")
                    )
                  }
                />
              </div>
            ))}
            <FamilyCard span="lg:col-span-3" />
          </div>
        </SectionShell>

        <SectionShell tone="lagoon" stacked aria-labelledby="who-pays">
          <h2 id="who-pays" className="type-title">{t.whoPaysTitle}</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {t.whoPays.map((w, i) => (
              <Tile key={w.who} as="li" span={i < 2 ? "lg:col-span-3" : "lg:col-span-2"} className={i === 0 ? "bg-primary" : "bg-surface"}>
                <span className="type-subtitle block">{w.who}</span>
                <span className="mt-2 block">{w.what}</span>
                {i < 2 && <PoseSwap rest={i === 0 ? "welcome" : "think"} active={i === 0 ? "high-five" : "checklist"} size={240} className="ml-auto mt-4 h-32 w-32 3xl:h-44 3xl:w-44" />}
              </Tile>
            ))}
          </ul>
        </SectionShell>

        <SectionShell id="single" tabIndex={-1} tone="depth" stacked>
          <h2 className="type-title">{t.singleTitle}</h2>
          <p className="type-lead mt-2 text-white/85">{t.singleLead}</p>
          <div className="mt-8 rounded-[2rem] bg-surface p-4 text-ink md:p-8 [&_:focus-visible]:!outline-depth">
          <table className="block w-full text-left text-sm lg:table">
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
          </div>
          <div className="mt-6">{ask("consulting-hour", t.askConsulting, "warm")}</div>
        </SectionShell>

        <SectionShell id="not-sold" tabIndex={-1} tone="sun" stacked className="!pb-[calc(var(--section-y)+2rem)]">
          <h2 className="type-title">{t.changedTitle}</h2>
          <p className="type-lead mt-2 text-ink-2">{t.changedLead}</p>
          <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-5">
            {t.limits.map((c, i) => (
              <Tile key={c.to} as="li" span={i === 0 ? "lg:col-span-5 lg:row-span-2" : "lg:col-span-7"} className="items-start gap-3 bg-surface">
                <h3 className="type-subtitle">{c.title}</h3>
                <p className="text-ink-2">{c.why}</p>
                <p>{c.now}</p>
                <Button asChild variant="pill-dark" className={i === 0 ? "" : "mt-auto"}>
                  <Link to={c.to}>{c.button}</Link>
                </Button>
                {i === 0 && <PoseSwap rest="legal" active="explain" size={320} className="mx-auto mt-auto hidden h-56 w-full lg:block 3xl:h-72" />}
              </Tile>
            ))}
          </ul>
          <LibiLine className="mt-6">{t.limitsLibi}</LibiLine>
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <div data-reveal>
            <h3 className="type-subtitle">{t.notesTitle}</h3>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-ink-2">
              {SERVICE_NOTES.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
            </div>
            <div data-reveal>
            <h3 className="type-subtitle">{t.betterTitle}</h3>
            <p className="mt-3 text-ink-2">{t.better}</p>
            </div>
          </div>
        </SectionShell>
      </div>
    </PageShell>
  );
}
