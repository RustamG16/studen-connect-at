import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import RoomScene from "@/components/art/RoomScene";
import { toast } from "sonner";
import { useAuthIntent } from "@/hooks/useAuthIntent";
import { isBoosted, monthlyTotal, store } from "@/data/store";
import type { Flat } from "@/data/types";
import { common } from "@/i18n/en/common";
import { asset } from "@/lib/asset";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import ExampleBadge from "./ExampleBadge";

/** Photo, or a drawn room (marked "Illustration") when the listing has none. */
export function FlatPhoto({ flat, className }: { flat: Flat; className?: string }) {
  if (flat.photos[0]) {
    return <img src={asset(flat.photos[0])} alt={`${common.labels.photoOf} ${flat.title}`} loading="lazy" className={cn("h-full w-full object-cover", className)} />;
  }
  return <RoomScene seed={flat.id} label={common.labels.illustrationAlt} className={className} />;
}

interface FlatCardProps {
  flat: Flat;
  saved?: boolean;
  /** Without it the heart saves through the store (signed out: sign-up first, the flat is kept). */
  onToggleSave?: (flat: Flat) => void;
  className?: string;
  /** Shorter from tablet width up, so a whole row fits a low screen. */
  compact?: boolean;
}

export default function FlatCard({ flat, saved = false, onToggleSave, className, compact }: FlatCardProps) {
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
    <article data-flip-id={flat.id} data-reveal className={cn("group surface-card relative overflow-hidden transition-shadow hover:shadow-card-hover", className)}>
      <Link to={`/flats/${flat.id}`} className="block rounded-2xl">
        <div className={cn("relative aspect-[4/3] overflow-hidden", compact && "md:aspect-[16/9] md:[@media(max-height:700px)]:aspect-[2/1]")}>
          <FlatPhoto flat={flat} className="transition-transform duration-500 motion-safe:group-hover:scale-[1.03]" />
          <div className="absolute left-3 top-3 flex max-w-[calc(100%-4.5rem)] flex-wrap gap-1.5">
            {isBoosted(flat) && <span className="rounded-full bg-ink px-2.5 py-0.5 text-xs font-bold text-white">{common.labels.sponsored}</span>}
            {flat.firstHere && <span className="rounded-full bg-warm px-2.5 py-0.5 text-xs font-bold text-ink">{common.labels.firstHere}</span>}
            {flat.isExample && <ExampleBadge kind="flat" />}
          </div>
          {!flat.photos[0] && <span className="absolute bottom-3 right-3 rounded-full bg-white/90 px-2 py-0.5 text-[11px] font-bold text-ink">{common.labels.illustration}</span>}
          <p className="absolute bottom-3 left-3 rounded-full bg-ink px-3 py-1.5 text-sm font-bold text-white">
            €{monthlyTotal(flat)} <span className="font-medium">{common.labels.perMonth}</span>
          </p>
        </div>
        <div className={cn("space-y-1 p-4", compact && "md:p-3")}>
          <h3 className={cn("line-clamp-2 text-base leading-snug", compact && "md:[@media(max-height:700px)]:line-clamp-1")}>{flat.title}</h3>
          <p className="text-sm text-ink-2">{flat.district ? `${flat.district}, ${flat.city}` : flat.city}</p>
          <ul className="flex flex-wrap gap-1.5 pt-1 text-xs font-semibold text-ink-2">
            <li className="rounded-full bg-muted px-2.5 py-1">{flat.rooms} {flat.rooms === 1 ? common.labels.room : common.labels.rooms}</li>
            <li className="rounded-full bg-muted px-2.5 py-1">{flat.size} {common.labels.sqm}</li>
            <li className="rounded-full bg-muted px-2.5 py-1">{common.labels.from} {formatDate(flat.availableFrom)}</li>
          </ul>
        </div>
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
