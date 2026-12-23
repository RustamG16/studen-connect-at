import { Link } from "react-router-dom";
import ExampleBadge from "@/components/cards/ExampleBadge";
import { FlatPhoto } from "@/components/cards/FlatCard";
import { Button } from "@/components/ui/button";
import { monthlyTotal } from "@/data/store";
import type { Flat } from "@/data/types";
import { appText } from "@/i18n/en/app";
import { common } from "@/i18n/en/common";
import { cn } from "@/lib/utils";

const t = appText.ui;

/** A short row of flats as photo tiles, with a link to the board. */
export default function FlatStrip({ flats, title, className }: { flats: Flat[]; title: string; className?: string }) {
  if (!flats.length) return null;
  return (
    <section className={className}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="type-subtitle">{title}</h2>
          {flats.some((f) => f.isExample) && <p className="text-sm text-ink">{t.examplesNote}</p>}
        </div>
        <Button asChild variant="pill-dark" size="sm">
          <Link to="/flats">{t.seeAll}</Link>
        </Button>
      </div>
      <ul className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
        {flats.slice(0, 4).map((f, i) => (
          <li key={f.id} data-reveal className={cn(i > 1 && "max-lg:hidden")}>
            <Link to={`/flats/${f.id}`} className="group relative block aspect-[4/5] overflow-hidden rounded-3xl shadow-card transition-transform duration-300 motion-safe:hover:-translate-y-1 md:aspect-[4/3]">
              <FlatPhoto flat={f} bare sizes="(min-width: 1024px) 20vw, 48vw" className="transition-transform duration-500 motion-safe:group-hover:scale-105" />
              <span aria-hidden className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/80 to-transparent" />
              {f.isExample && <ExampleBadge kind="flat" className="absolute left-2 top-2" />}
              <span className="absolute inset-x-0 bottom-0 p-3 text-white">
                <span className="block text-lg font-extrabold">€{monthlyTotal(f)} <span className="text-xs font-semibold">{common.labels.perMonth}</span></span>
                <span className="line-clamp-2 text-sm font-semibold">{f.title}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
