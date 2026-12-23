import { Mascot } from "@/components/family/Mascot";
import PageShell from "@/components/layout/PageShell";
import SectionShell from "@/components/layout/SectionShell";
import PageHero from "@/components/public/PageHero";
import { jumpTo, useHashScroll } from "@/components/public/parts";
import { common } from "@/i18n/en/common";
import { publicText } from "@/i18n/en/public";
import { byMode, type ModeText } from "@/lib/byMode";
import { useGsapReveal } from "@/lib/motion";

const t = publicText.legal;

export default function Legal() {
  const reveal = useGsapReveal();
  useHashScroll();
  return (
    <PageShell title={common.pageTitles.legal} className="!pb-0">
      <PageHero title={t.title} libi={t.libi} status={t.pending} scene={{ pose: "checklist", backdrop: "desk-window" }} />

      <div ref={reveal}>
        <SectionShell tone="surface" stacked>
          <div className="grid gap-6 lg:grid-cols-[minmax(16rem,1fr)_3fr] lg:gap-8">
            <nav aria-label={t.jumpLabel} className="on-dark self-start rounded-[2rem] bg-depth p-5 text-white lg:sticky lg:top-24">
              <h2 className="type-subtitle px-2 text-white">{t.jumpLabel}</h2>
              <ul className="mt-3 flex flex-wrap gap-1 lg:block">
                {t.sections.map((s) => (
                  <li key={s.id}>
                    <button type="button" onClick={() => jumpTo(s.id)} className="min-h-11 w-full rounded-full px-4 text-left text-sm font-bold transition-colors hover:bg-white/15">
                      {s.title}
                    </button>
                  </li>
                ))}
              </ul>
              <Mascot pose="legal" size={240} className="mx-auto mt-4 hidden w-36 lg:block [@media(max-height:760px)]:!hidden" />
            </nav>
            <div className="grid items-start gap-4 xl:grid-cols-2 xl:gap-5">
              {t.sections.map((s) => (
                <section key={s.id} id={s.id} tabIndex={-1} data-reveal className="rounded-[2rem] bg-background p-6 md:p-8">
                  <h2 className="type-subtitle">{s.title}</h2>
                  {(s.text as readonly ModeText[]).map(byMode).map((p) => (
                    <p key={p} className="mt-3 max-w-[36em] text-ink-2">{p}</p>
                  ))}
                </section>
              ))}
            </div>
          </div>
        </SectionShell>

        <SectionShell tone="sun" stacked className="!pb-[calc(var(--section-y)+2rem)]">
          <h2 className="type-title">{t.openTitle}</h2>
          <ul className="mt-6 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {t.open.map((o) => (
              <li key={o} data-reveal className="rounded-3xl bg-surface p-5 font-semibold shadow-card">
                {o}
              </li>
            ))}
          </ul>
        </SectionShell>
      </div>
    </PageShell>
  );
}
