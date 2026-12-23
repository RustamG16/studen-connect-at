import { Link } from "react-router-dom";
import PoseSwap from "@/components/family/PoseSwap";
import { Mascot, type MascotPose } from "@/components/family/Mascot";
import AuthCta from "@/components/layout/AuthCta";
import PageShell from "@/components/layout/PageShell";
import SectionShell from "@/components/layout/SectionShell";
import FamilyCard from "@/components/public/FamilyCard";
import PageHero from "@/components/public/PageHero";
import Tile from "@/components/public/Tile";
import { Button } from "@/components/ui/button";
import { common } from "@/i18n/en/common";
import { publicText } from "@/i18n/en/public";
import { useGsapReveal } from "@/lib/motion";
import { cn } from "@/lib/utils";

const t = publicText.how;

const paths: { span: string; ground: string; rest: MascotPose; active: MascotPose }[] = [
  { span: "lg:col-span-7 lg:row-span-2", ground: "bg-primary", rest: "map", active: "key" },
  { span: "lg:col-span-5", ground: "ground-lagoon", rest: "welcome", active: "high-five" },
  { span: "lg:col-span-5", ground: "bg-warm", rest: "think", active: "coin" },
];

export default function HowItWorks() {
  const reveal = useGsapReveal();
  return (
    <PageShell title={common.pageTitles.howItWorks} className="!pb-0">
      <PageHero title={t.title} lead={t.lead} libi={t.libi} status={t.status} scene={{ pose: "map", backdrop: "old-town" }} />

      <div ref={reveal}>
        <SectionShell tone="surface" stacked>
          <ul className="grid gap-4 lg:grid-cols-12 lg:gap-5">
            {t.paths.map((path, i) => (
              <Tile key={path.to} as="li" span={paths[i].span} className={cn("items-start gap-4", paths[i].ground)}>
                <h2 className="type-title">{path.title}</h2>
                <ol className="w-full list-decimal space-y-3 pl-5 marker:font-extrabold">
                  {path.steps.map((s) => (
                    <li key={s} className="max-w-xl">{s}</li>
                  ))}
                </ol>
                <Button asChild variant="pill-light" className="mt-auto">
                  <Link to={path.to}>{path.action}</Link>
                </Button>
                {i === 0 && <PoseSwap rest={paths[i].rest} active={paths[i].active} size={420} className="ml-auto h-56 w-full max-w-sm lg:h-80 3xl:h-96" />}
              </Tile>
            ))}
          </ul>
        </SectionShell>

        <SectionShell tone="depth" stacked>
          <div className="grid items-center gap-8 md:grid-cols-[1.4fr_1fr]">
            <div data-reveal className="flex flex-col items-start gap-4">
              <h2 className="type-title">{t.trackTitle}</h2>
              <p className="type-lead max-w-xl text-white/85">{t.trackText}</p>
              <Button asChild variant="warm" size="lg">
                <AuthCta to="/dashboard">{t.dashboard}</AuthCta>
              </Button>
            </div>
            <div data-reveal className="relative mx-auto aspect-square w-full max-w-sm 3xl:max-w-md">
              <span aria-hidden className="absolute inset-[6%] rounded-full bg-warm" />
              <Mascot pose="checklist" size={420} className="absolute inset-x-0 bottom-[8%] top-[6%] mx-auto !h-[86%] w-auto object-contain" />
            </div>
          </div>
        </SectionShell>

        <SectionShell tone="lagoon" stacked className="!pb-[calc(var(--section-y)+2rem)]">
          <h2 className="type-title">{t.moreTitle}</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-5">
            {t.more.map((m, i) => (
              <Tile key={m.to} span={i === 0 ? "lg:col-span-5" : "lg:col-span-4"} className="items-start gap-3 bg-surface">
                <h3 className="type-subtitle">{m.title}</h3>
                <p className="text-ink-2">{m.text}</p>
                <Button asChild variant="pill-dark" className="mt-auto">
                  <Link to={m.to}>{m.action}</Link>
                </Button>
              </Tile>
            ))}
            <FamilyCard span="md:col-span-2 lg:col-span-3" />
          </div>
        </SectionShell>
      </div>
    </PageShell>
  );
}
