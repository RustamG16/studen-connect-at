import { Link } from "react-router-dom";
import { Heart, ImageOff } from "lucide-react";
import { photoInfo } from "@/components/app/photos";
import { toast } from "sonner";
import { useAuthIntent } from "@/hooks/useAuthIntent";
import { isBoosted, monthlyTotal, store } from "@/data/store";
import type { Flat } from "@/data/types";
import { common } from "@/i18n/en/common";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import ExampleBadge from "./ExampleBadge";

/** The cover photo. A listing without one says so: a stock picture would pretend to show the flat. */
export function FlatPhoto({ flat, className, sizes = "(min-width: 768px) 33vw, 100vw", bare }: { flat: Flat; className?: string; sizes?: string; /** Small tiles with text on them: the icon only, high up. */ bare?: boolean }) {
  if (!flat.photos[0]) {
    return (
      <span className={cn("ground-lagoon flex h-full w-full flex-col items-center justify-center gap-2 pb-[18%]", className, bare && "!justify-start !pb-0 pt-[22%]")}>
        <ImageOff className="h-8 w-8 text-depth" aria-hidden />
        <span className={bare ? "sr-only" : "text-sm font-bold text-ink"}>{common.labels.noPhoto}</span>
      </span>
    );
  }
  const info = photoInfo(flat.photos[0]);
  return <img src={info.src} srcSet={info.srcSet} sizes={info.srcSet ? sizes : undefined} alt={info.item?.alt ?? `${common.labels.photoOf} ${flat.title}`} loading="lazy" className={cn("h-full w-full object-cover", className)} />;
}

/** Badges that lie on a photo. */
export function FlatBadges({ flat, className }: { flat: Flat; className?: string }) {
  return (
    <span className={cn("flex flex-wrap gap-1.5", className)}>
      {isBoosted(flat) && <span className="rounded-full bg-ink px-2.5 py-0.5 text-xs font-bold text-white">{common.labels.sponsored}</span>}
      {flat.firstHere && <span className="rounded-full bg-warm px-2.5 py-0.5 text-xs font-bold text-ink">{common.labels.firstHere}</span>}
      {flat.isExample && <ExampleBadge kind="flat" />}
    </span>
  );
}

interface FlatCardProps {
  flat: Flat;
  saved?: boolean;
  /** Without it the heart saves through the store (signed out: sign-up first, the flat is kept). */
  onToggleSave?: (flat: Flat) => void;
  className?: string;
  /** The wide tile of a board: fills two columns from tablet width up. */
  big?: boolean;
}

/** A photo tile: price, badges and facts lie on the picture. */
export default function FlatCard({ flat, saved = false, onToggleSave, className, big }: FlatCardProps) {
  /* Without a photo the card is a column, so the panel can never lie on "No photo yet". */
  const photo = !!flat.photos[0];
  const run = useAuthIntent();
  const heart = async () => {
    if (onToggleSave) return onToggleSave(flat);
    try {
      if (saved) await store.saved.toggle(flat.id);
      else await run({ type: "save-flat", id: flat.id });
    } catch {
      toast.error(common.auth.intentFailed);
    }
  };

  return (
    <article data-flip-id={flat.id} data-reveal className={cn("relative flex min-w-0", big && "sm:col-span-2", className)}>
      <Link
        to={`/flats/${flat.id}`}
        className="group flex w-full rounded-[1.75rem] transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:hover:-translate-y-1.5"
      >
        <span className={cn("relative aspect-[4/5] w-full", photo ? "block overflow-hidden" : "flex flex-col overflow-clip", "rounded-[1.75rem] shadow-card group-hover:shadow-card-hover sm:aspect-[4/3.4]", big && "sm:aspect-auto sm:min-h-[22rem]")}>
          <span className={photo ? "absolute inset-0" : "flex flex-1 flex-col"}>
            <FlatPhoto flat={flat} sizes={big ? "(min-width: 768px) 60vw, 100vw" : "(min-width: 1536px) 24vw, (min-width: 640px) 48vw, 100vw"} className={photo ? "transition-transform duration-500 motion-safe:group-hover:scale-105" : "flex-1 !pb-2 pt-[4.5rem]"} />
          </span>
          {photo && <span aria-hidden className={cn("absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-black/85 via-black/45 to-transparent", big && "[@media(min-width:1024px)_and_(max-height:700px)]:bottom-auto [@media(min-width:1024px)_and_(max-height:700px)]:top-0 [@media(min-width:1024px)_and_(max-height:700px)]:rotate-180")} />}
          <FlatBadges flat={flat} className="absolute left-3 top-3 max-w-[calc(100%-4.5rem)]" />
          <span className={cn("flex flex-col items-start gap-1.5 p-4 text-white", big && "md:p-6", photo ? "absolute inset-x-0 bottom-0" : "bg-ink/90", photo && big && "[@media(min-width:1024px)_and_(max-height:700px)]:bottom-auto [@media(min-width:1024px)_and_(max-height:700px)]:top-0 [@media(min-width:1024px)_and_(max-height:700px)]:pt-14")}>
            <span className={cn("rounded-full bg-white px-3 py-1 font-extrabold text-ink", big ? "text-xl md:text-2xl" : "text-base")}>
              €{monthlyTotal(flat)} <span className="text-xs font-semibold">{common.labels.perMonth}</span>
            </span>
            <h3 className={cn("line-clamp-2 leading-snug text-white", big ? "type-subtitle" : "text-base")}>{flat.title}</h3>
            <span className="text-sm text-white/90">{flat.district ? `${flat.district}, ${flat.city}` : flat.city}</span>
            <span className="flex flex-wrap gap-x-3 text-xs font-semibold text-white/90">
              <span>{flat.rooms} {flat.rooms === 1 ? common.labels.room : common.labels.rooms}</span>
              <span>{flat.size} {common.labels.sqm}</span>
              <span>{common.labels.from} {formatDate(flat.availableFrom)}</span>
            </span>
          </span>
        </span>
      </Link>
      <button
        type="button"
        onClick={heart}
        aria-pressed={saved}
        aria-label={`${saved ? common.labels.unsave : common.labels.save}: ${flat.title}`}
        className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-card transition-transform active:scale-90"
      >
        <Heart className={cn("h-5 w-5", saved ? "fill-warm text-ink" : "text-ink")} aria-hidden />
      </button>
    </article>
  );
}
