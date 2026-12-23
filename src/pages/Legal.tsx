import { byMode, type ModeText } from "@/lib/byMode";
import PageHeader from "@/components/layout/PageHeader";
import PageShell from "@/components/layout/PageShell";
import { JumpNav, useHashScroll } from "@/components/public/parts";
import { common } from "@/i18n/en/common";
import { publicText } from "@/i18n/en/public";
import { useHeroEntrance } from "@/lib/motion";

const t = publicText.legal;

export default function Legal() {
  const hero = useHeroEntrance();
  useHashScroll();
  return (
    <PageShell title={common.pageTitles.legal}>
      <div ref={hero} className="page-shell max-w-3xl pb-20">
        <PageHeader title={t.title} lead={t.pending} actions={<JumpNav label={t.jumpLabel} items={t.sections.map((s) => ({ id: s.id, label: s.title }))} />} />
        <div data-hero-fade className="surface-card space-y-10 rounded-3xl p-6 md:p-10">
          {t.sections.map((s) => (
            <section key={s.id} id={s.id} tabIndex={-1}>
              <h2 className="type-subtitle">{s.title}</h2>
              {(s.text as readonly ModeText[]).map(byMode).map((p) => (
                <p key={p} className="mt-3 text-ink-2">{p}</p>
              ))}
            </section>
          ))}
          <section>
            <h2 className="type-subtitle">{t.openTitle}</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-ink-2">
              {t.open.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </PageShell>
  );
}
