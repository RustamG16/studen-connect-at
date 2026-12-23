import { Coins, Heart } from "lucide-react";
import { MascotClip } from "@/components/family/Mascot";
import FloatingChip from "@/components/family/FloatingChip";
import ExampleBadge from "@/components/cards/ExampleBadge";
import { publicText } from "@/i18n/en/public";
import { asset } from "@/lib/asset";

const t = publicText.home.scene;

/** Libi in a student room, with three product chips around. */
export default function HeroScene() {
  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-xl sm:aspect-square lg:aspect-auto lg:h-[clamp(28rem,calc(100svh-13rem),56rem)] lg:max-w-none">
      <span aria-hidden className="absolute -top-3 right-0 h-1/2 w-1/2 rounded-full bg-warm" />
      <span aria-hidden className="absolute -bottom-3 left-0 h-1/2 w-3/5 rounded-[3rem] bg-primary" />
      <div role="img" aria-label={t.roomAlt} className="absolute inset-3 overflow-hidden rounded-[2.5rem] bg-surface shadow-card-hover md:inset-5">
        <img
          src={asset("/scenes/student-room-1200.webp")}
          srcSet={`${asset("/scenes/student-room-1200.webp")} 1200w, ${asset("/scenes/student-room-2400.webp")} 2400w`}
          sizes="(min-width: 1024px) 90vw, 180vw"
          width={1200}
          height={675}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-bottom"
        />
        {/* Pale light behind Libi: keeps the colours true where the clip is multiplied. */}
        <span aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_44%_52%_at_50%_58%,rgba(255,255,255,0.96)_45%,rgba(255,255,255,0)_100%)]" />
        <span aria-hidden className="absolute bottom-[8%] left-1/2 -ml-[18%] h-[7%] w-[36%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(40,56,72,0.22),rgba(40,56,72,0))]" />
        <div className="absolute inset-x-0 bottom-[-2%] top-[20%] flex items-end justify-center sm:top-[4%]">
          <MascotClip name="idle-loop" size={720} priority className="clip-cutout aspect-square h-full w-auto max-w-none shrink-0" />
        </div>
      </div>

      <FloatingChip to="/flats" depth={22} className="-left-1 top-0 w-28 sm:top-[6%] sm:w-32 md:w-48 lg:-left-6 3xl:w-56">
        <span className="relative block overflow-hidden rounded-xl">
          <img src={asset("/flats/examples/room-balcony-600.webp")} width={600} height={450} alt="" className="aspect-[4/3] w-full object-cover" />
          <ExampleBadge kind="flat" className="absolute left-1.5 top-1.5 !px-2 !text-[10px] md:!text-xs" />
        </span>
        <span className="mt-1.5 block text-xs font-bold leading-tight md:text-sm">{t.flatTitle}</span>
        <span className="block text-xs font-semibold text-primary-text">{t.flatMeta}</span>
      </FloatingChip>

      <FloatingChip to="/roommates" depth={34} className="-right-1 top-[5%] sm:top-[34%] lg:-right-3">
        <span className="flex items-center gap-2 md:gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-warm md:h-11 md:w-11">
            <Heart className="h-5 w-5 fill-ink" aria-hidden />
          </span>
          <span className="pr-1">
            <span className="block text-sm font-extrabold md:text-base">{t.match}</span>
            <span className="hidden text-xs font-semibold text-ink-2 md:block">{t.matchMeta}</span>
          </span>
          <ExampleBadge className="!px-2 !text-[10px]" />
        </span>
      </FloatingChip>

      <FloatingChip to="/bonuses" depth={16} className="-bottom-2 left-1 max-w-[15rem] sm:bottom-[5%] md:max-w-xs lg:-left-2">
        <span className="flex items-center gap-2 md:gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary md:h-11 md:w-11">
            <Coins className="h-5 w-5" aria-hidden />
          </span>
          <span>
            <span className="block text-xs font-extrabold leading-tight md:text-sm">{t.bonus}</span>
            <span className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-ink-2">
              <span className="hidden md:inline">{t.bonusMeta}</span>
              <ExampleBadge className="!px-2 !text-[10px]" />
            </span>
          </span>
        </span>
      </FloatingChip>
    </div>
  );
}
