import { useNavigate } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import { Mascot } from "@/components/family/Mascot";
import PageHeader from "@/components/layout/PageHeader";
import PageShell from "@/components/layout/PageShell";
import SectionShell from "@/components/layout/SectionShell";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { useStoreQuery } from "@/data/store/hooks";
import { useAuthIntent } from "@/hooks/useAuthIntent";
import { common } from "@/i18n/en/common";
import { publicText } from "@/i18n/en/public";
import { useGsapReveal, useHeroEntrance } from "@/lib/motion";

const t = publicText.roommates;
const PROFILE = "/dashboard/roommates/profile";
const DECK = "/dashboard/roommates";

export default function Roommates() {
  const hero = useHeroEntrance();
  const reveal = useGsapReveal();
  const authIntent = useAuthIntent();
  const navigate = useNavigate();

  const { isAuthenticated } = useAuth();
  const { data: profile } = useStoreQuery((s) => s.profiles.mine(), [isAuthenticated]);
  const to = isAuthenticated && profile ? DECK : PROFILE;

  const open = async () => {
    if ((await authIntent(undefined, to)) === "done") navigate(to);
  };

  return (
    <PageShell title={common.pageTitles.roommatesPublic}>
      <div ref={hero} className="page-shell pb-10">
        <PageHeader
          title={t.title}
          lead={t.lead}
          libi={t.libi}
          actions={
            <div>
              <Button variant="warm" size="lg" onClick={open}>{to === DECK ? t.deck : t.create}</Button>
              {!isAuthenticated && <p className="mt-3 text-sm text-ink-2">{t.createHint}</p>}
            </div>
          }
          aside={<Mascot pose="celebrate" size={240} priority className="hidden w-48 md:block" />}
        />
      </div>
      <div ref={reveal}>
        <SectionShell tone="surface" stacked>
          <h2 className="type-title">{t.howTitle}</h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {t.steps.map((s, i) => (
              <li key={s.title} data-reveal className="rounded-3xl bg-background p-6">
                <span aria-hidden className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-lg font-extrabold">{i + 1}</span>
                <h3 className="type-subtitle mt-4">{s.title}</h3>
                <p className="mt-2 text-ink-2">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-ink-2">{t.testNote}</p>
        </SectionShell>
        <SectionShell tone="accent" stacked>
          <div data-reveal className="surface-card rounded-3xl p-6 md:p-8">
            <h2 className="type-title">{t.safetyTitle}</h2>
            <ul className="mt-5 grid gap-3 md:grid-cols-2 md:gap-x-10">
              {t.safety.map((s) => (
                <li key={s} className="flex gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-depth" aria-hidden />
                  {s}
                </li>
              ))}
            </ul>
            <h3 className="type-subtitle mt-8">{t.honestTitle}</h3>
            <p className="mt-2 text-ink-2">{t.honestText}</p>
          </div>
        </SectionShell>
      </div>
    </PageShell>
  );
}
