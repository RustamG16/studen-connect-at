import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Images } from "lucide-react";
import { Mascot } from "@/components/family/Mascot";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { appText } from "@/i18n/en/app";
import { cn } from "@/lib/utils";
import { photoInfo } from "./photos";

const t = appText.gallery;
const p = appText.photos;

/* Desktop mosaic on a 4 x 2 grid, by the number of tiles. */
const layouts: Record<number, string[]> = {
  1: ["md:col-span-4 md:row-span-2"],
  2: ["md:col-span-2 md:row-span-2", "md:col-span-2 md:row-span-2"],
  3: ["md:col-span-3 md:row-span-2", "", ""],
  4: ["md:col-span-2 md:row-span-2", "md:col-span-2", "", ""],
  5: ["md:col-span-2 md:row-span-2", "", "", "", ""],
};

function Credit({ path, className }: { path: string; className?: string }) {
  const { item } = photoInfo(path);
  if (!item) return null;
  return (
    <p className={cn("text-xs text-ink-2", className)}>
      {p.one}{" "}
      <a href={item.sourceUrl} target="_blank" rel="noreferrer" className="inline-block py-1 font-semibold underline underline-offset-4">{item.photographer}</a>
      , {p.licence}
    </p>
  );
}

/** Photo mosaic (swipe strip on phones) and a large viewer with arrow keys. `overlay` sits on the first photo. */
export default function Gallery({ photos, title, overlay }: { photos: string[]; title: string; overlay?: ReactNode }) {
  const [open, setOpen] = useState<number | null>(null);
  const [seen, setSeen] = useState(0);
  /* The viewer has no Radix trigger, so it remembers where focus came from. */
  const opener = useRef<HTMLElement | null>(null);
  const all = photos.length;

  if (!all) {
    return (
      <div className="ground-lagoon relative flex h-60 items-end justify-center gap-4 overflow-hidden rounded-[2rem] md:h-72">
        <Mascot pose="key" size={200} className="w-32 md:w-40" />
        <p className="mb-6 text-lg font-bold">{p.none}</p>
        {overlay}
      </div>
    );
  }

  const step = (by: number) => setOpen((i) => (i === null ? i : (i + by + all) % all));
  const keys = (e: KeyboardEvent) => {
    if (e.key === "ArrowLeft") step(-1);
    else if (e.key === "ArrowRight") step(1);
  };
  const shown = Math.min(all, 5);
  const alt = (path: string, i: number) => photoInfo(path).item?.alt ?? `${title}, ${t.count(i + 1, all)}`;

  return (
    <div>
      <div className="relative">
        <ul
          aria-label={t.label}
          onScroll={(e) => setSeen(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
          className="flex snap-x snap-mandatory overflow-x-auto rounded-[2rem] [scrollbar-width:none] md:grid md:h-[clamp(22rem,30vw,40rem)] md:grid-cols-4 md:grid-rows-2 md:gap-2 md:overflow-hidden"
        >
          {photos.map((path, i) => {
            const info = photoInfo(path);
            return (
              <li key={`${path.slice(-40)}-${i}`} className={cn("w-full shrink-0 snap-center md:min-h-0 md:min-w-0", i < shown ? layouts[shown][i] : "md:hidden")}>
                <button type="button" onClick={(e) => { opener.current = e.currentTarget; setOpen(i); }} aria-label={t.open(i + 1, all)} className="group block h-full w-full overflow-hidden focus-visible:!outline-offset-[-4px]">
                  <img
                    src={info.src}
                    srcSet={info.srcSet}
                    sizes={i === 0 ? "(min-width: 768px) 60vw, 100vw" : "(min-width: 768px) 25vw, 100vw"}
                    alt={alt(path, i)}
                    loading={i ? "lazy" : "eager"}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105 md:aspect-auto md:h-full"
                  />
                </button>
              </li>
            );
          })}
        </ul>
        {overlay}
        {all > 1 && (
          <>
            <span aria-hidden className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold md:hidden">{t.count(Math.min(seen, all - 1) + 1, all)}</span>
            <button type="button" onClick={(e) => { opener.current = e.currentTarget; setOpen(0); }} className="absolute bottom-4 right-4 hidden min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-bold shadow-card-hover active:scale-[0.97] md:inline-flex">
              <Images className="h-4 w-4" aria-hidden />
              {t.all(all)}
            </button>
          </>
        )}
      </div>
      <Credit path={photos[0]} className="mt-1 px-2" />

      <Dialog open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-h-[96svh] w-[96vw] max-w-6xl gap-2 overflow-y-auto rounded-3xl p-3 pt-14 md:p-4 md:pt-14" data-lenis-prevent aria-describedby={undefined} onKeyDown={keys} onCloseAutoFocus={(e) => { e.preventDefault(); opener.current?.focus(); }}>
          <DialogTitle className="absolute left-4 top-4 max-w-[calc(100%-5rem)] truncate text-base">{title}</DialogTitle>
          {open !== null && (
            <>
              <img src={photoInfo(photos[open]).src} alt={alt(photos[open], open)} className="max-h-[72svh] w-full rounded-2xl object-contain" />
              <div className="flex items-center justify-between gap-3">
                <button type="button" onClick={() => step(-1)} aria-label={t.prev} disabled={all < 2} className="tactile flex h-12 w-12 items-center justify-center rounded-full bg-white disabled:opacity-40">
                  <ChevronLeft aria-hidden />
                </button>
                <p className="text-sm font-bold" aria-live="polite">{t.count(open + 1, all)}</p>
                <button type="button" onClick={() => step(1)} aria-label={t.next} disabled={all < 2} className="tactile flex h-12 w-12 items-center justify-center rounded-full bg-white disabled:opacity-40">
                  <ChevronRight aria-hidden />
                </button>
              </div>
              <Credit path={photos[open]} className="text-center" />
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
