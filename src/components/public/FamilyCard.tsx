import PoseSwap from "@/components/family/PoseSwap";
import { sisterSite } from "@/data/family";
import { common } from "@/i18n/en/common";
import { cn } from "@/lib/utils";
import { ExternalButton } from "./parts";
import Tile from "./Tile";

/** "Not in Austria yet?": the way to the sister site, which does study choice and applications. */
export default function FamilyCard({ span, className }: { span?: string; className?: string }) {
  return (
    <Tile span={span} className={cn("ground-sun items-start gap-4", className)}>
      <h3 className="type-subtitle">{common.family.cardTitle}</h3>
      <p>{common.family.cardText}</p>
      <ExternalButton href={sisterSite.url} variant="pill-dark" className="h-auto min-h-11 whitespace-normal py-2 text-center">
        {common.family.cardButton}
      </ExternalButton>
      <PoseSwap rest="suitcase" active="welcome" size={320} className="mx-auto mt-auto h-56 w-full 3xl:h-72" />
    </Tile>
  );
}
