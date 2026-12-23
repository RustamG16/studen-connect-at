import { useNavigate } from "react-router-dom";
import { Heart, ShieldCheck } from "lucide-react";
import ExampleBadge from "@/components/cards/ExampleBadge";
import PoseSwap from "@/components/family/PoseSwap";
import PageShell from "@/components/layout/PageShell";
import SectionShell from "@/components/layout/SectionShell";
import PageHero from "@/components/public/PageHero";
import Tile from "@/components/public/Tile";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { useStoreQuery } from "@/data/store/hooks";
import { useAuthIntent } from "@/hooks/useAuthIntent";
import { common } from "@/i18n/en/common";
import { publicText } from "@/i18n/en/public";
import { useGsapReveal } from "@/lib/motion";

const t = publicText.roommates;
const PROFILE = "/dashboard/roommates/profile";
const DECK = "/dashboard/roommates";

const chip = "absolute z-10 flex items-center gap-2 rounded-2xl bg-white p-2.5 text-ink shadow-card-hover md:gap-3 md:p-3";

export default function Roommates() {
  const reveal = useGsapReveal();
  const authIntent = useAuthIntent();
  const navigate = useNavigate();

  const { isAuthenticated } = useAuth();
  const { data: profile } = useStoreQuery((s) => s.profiles.mine(), [isAuthenticated]);
  const to = isAuthenticated && profile ? DECK : PROFILE;

  const open = async () => {
    if ((await authIntent(undefined, to)) === "done") navigate(to);
  };
  const action = (
    <Button variant="warm" size="lg" onClick={open}>
      {to === DECK ? t.deck : t.create}
    </Button>
  );

  return (
    <PageShell title={common.pageTitles.roommatesPublic} className="!pb-0">
      <PageHero
        title={t.title}
        lead={t.lead}
        libi={t.libi}
        status={t.testNote}
        actions={
          <>
            {action}
            {!isAuthenticated && <p className="basis-full text-sm text-ink-2">{t.createHint}</p>}
          </>
        }
        scene={{
          pose: "high-five",
          backdrop: "student-room",
          chips: (
            <>
              <div data-depth={24} className="absolute -left-1 top-[8%] z-10 lg:-left-5">
                <div data-drift className={`${chip} !static`}>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-warm">
                    <Heart className="h-5 w-5 fill-ink" aria-hidden />
                  </span>
                  <span className="text-sm font-extrabold md:text-base">{t.matchChip}</span>
                  <ExampleBadge className="!px-2 !text-[10px]" />
                </div>
              </div>
              <div data-depth={14} className="absolute -bottom-2 right-0 z-10">
                <div data-drift className={`${chip} !static`}>
                  <span className="text-xs font-bold md:text-sm">{t.profileChip}</span>
                  <ExampleBadge className="!px-2 !text-[10px]" />
                </div>
              </div>
            </>
          ),
        }}
      />

      <div ref={reveal}>
        <SectionShell tone="depth" stacked>
          <h2 className="type-title">{t.howTitle}</h2>
          <p className="type-lead mt-3 max-w-xl text-white/85">{t.stepsLead}</p>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.steps.map((step, i) => (
              <li key={step.title} data-reveal className="rounded-3xl bg-white/10 p-5">
                <span aria-hidden className="flex h-10 w-10 items-center justify-center rounded-full bg-warm font-extrabold text-ink">{i + 1}</span>
                <h3 className="type-subtitle mt-3 text-white">
                  <span className="sr-only">{t.stepLabel(i + 1)}: </span>
                  {step.title}
                </h3>
                <p className="mt-1 text-white/80">{step.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-6">{action}</div>
        </SectionShell>

        <SectionShell tone="sun" stacked className="!pb-[calc(var(--section-y)+2rem)]">
          <h2 className="type-title">{t.safetyTitle}</h2>
          <div className="mt-8 grid gap-4 lg:grid-cols-12 lg:gap-5">
            <Tile span="lg:col-span-8" className="bg-surface">
              <ul className="grid gap-4 md:grid-cols-2 md:gap-x-10">
                {t.safety.map((s) => (
                  <li key={s} className="flex gap-3">
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-depth" aria-hidden />
                    {s}
                  </li>
                ))}
              </ul>
            </Tile>
            <Tile span="lg:col-span-4" className="ground-lagoon items-start gap-3">
              <h3 className="type-subtitle">{t.honestTitle}</h3>
              <p>{t.honestText}</p>
              <PoseSwap rest="think" active="explain" size={280} className="mx-auto mt-auto h-48 w-full 3xl:h-64" />
            </Tile>
          </div>
        </SectionShell>
      </div>
    </PageShell>
  );
}
