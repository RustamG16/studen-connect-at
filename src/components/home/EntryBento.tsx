import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import PoseSwap from "@/components/family/PoseSwap";
import ExampleBadge from "@/components/cards/ExampleBadge";
import { packages, PRICE_STATUS } from "@/data/services";
import { publicText } from "@/i18n/en/public";
import { asset } from "@/lib/asset";
import { cn } from "@/lib/utils";

const t = publicText.home;

/** One way in: the whole card is the link. It lifts and tilts, and Libi changes pose. */
function EntryCard({ id, to, title, text, action, className, tilt, children }: { id: string; to: string; title: string; text: string; action: string; className?: string; tilt: string; children?: ReactNode }) {
  return (
    <li data-reveal className={cn("flex", className)}>
      <Link
        to={to}
        aria-labelledby={`${id}-title ${id}-action`}
        className={cn(
          "group relative flex w-full flex-col overflow-hidden rounded-[2rem] shadow-card transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:shadow-card-hover active:scale-[0.99] motion-safe:hover:-translate-y-1.5",
          tilt,
          id === "flats" ? "bg-primary" : id === "roommates" ? "ground-lagoon" : id === "bonuses" ? "bg-warm" : "border border-line bg-background",
        )}
      >
        <span className="relative block p-6 md:p-8">
          <h2 id={`${id}-title`} className="type-title">{title}</h2>
          <p className={cn("type-lead mt-2 max-w-sm text-ink", (id === "roommates" || id === "bonuses") && "pr-24 sm:pr-36 3xl:pr-48")}>{text}</p>
          <span id={`${id}-action`} className="mt-5 inline-flex h-11 items-center rounded-full bg-ink px-6 text-sm font-bold text-white">
            {action}
          </span>
        </span>
        {children}
      </Link>
    </li>
  );
}

const photos = [
  { id: "bright-room", className: "-rotate-3" },
  { id: "two-room-living", className: "translate-y-5 rotate-2" },
];

export default function EntryBento() {
  return (
    <ul className="grid gap-4 lg:grid-cols-12 lg:gap-5">
      <EntryCard id="flats" to="/flats" {...t.cards.flats} tilt="motion-safe:hover:-rotate-[0.4deg]" className="lg:col-span-7 lg:row-span-2">
        <span className="relative mt-auto block min-h-[17rem] md:min-h-[22rem]">
          <span aria-hidden className="absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-white/35 md:h-[30rem] md:w-[30rem]" />
          <span className="absolute bottom-8 left-5 flex w-[64%] items-end gap-3 md:left-8 md:w-[62%] md:gap-4">
            {photos.map((photo) => (
              <span key={photo.id} className={cn("relative block w-1/2 rounded-2xl bg-white p-1.5 shadow-card-hover md:p-2", photo.className)}>
                <img src={asset(`/flats/examples/${photo.id}-600.webp`)} width={600} height={450} alt="" loading="lazy" className="aspect-[4/5] w-full rounded-xl object-cover md:aspect-[4/3]" />
                <ExampleBadge className="absolute left-3 top-3 !px-2 !text-[10px]" />
              </span>
            ))}
          </span>
          <PoseSwap rest="map" active="key" size={420} className="absolute bottom-3 right-2 h-[78%] w-[36%] md:right-6 md:h-[94%]" />
        </span>
      </EntryCard>
      <EntryCard id="roommates" to="/roommates" {...t.cards.roommates} tilt="motion-safe:hover:rotate-[0.6deg]" className="lg:col-span-5">
        <PoseSwap rest="welcome" active="high-five" size={280} className="absolute bottom-3 right-2 h-44 w-28 sm:w-40 3xl:h-64 3xl:w-52" />
      </EntryCard>
      <EntryCard id="bonuses" to="/bonuses" {...t.cards.bonuses} tilt="motion-safe:hover:-rotate-[0.6deg]" className="lg:col-span-5">
        <PoseSwap rest="think" active="coin" size={280} className="absolute bottom-3 right-2 h-44 w-28 sm:w-40 3xl:h-64 3xl:w-52" />
      </EntryCard>
      <li data-reveal className="flex lg:col-span-12">
        <Link
          to="/services"
          aria-labelledby="services-title services-action"
          className="group relative grid w-full items-center gap-6 overflow-hidden rounded-[2rem] border border-line bg-background p-6 shadow-card transition-[transform,box-shadow] duration-300 hover:shadow-card-hover active:scale-[0.99] motion-safe:hover:-translate-y-1.5 md:p-8 lg:grid-cols-[1.2fr_auto_1fr]"
        >
          <span className="block">
            <h2 id="services-title" className="type-title">{t.servicesTitle}</h2>
            <p className="type-lead mt-2 text-ink-2">{t.servicesText}</p>
            <span id="services-action" className="mt-5 inline-flex h-11 items-center rounded-full bg-ink px-6 text-sm font-bold text-white">{t.servicesLink}</span>
          </span>
          <PoseSwap rest="explain" active="laptop" size={300} className="hidden h-52 w-56 lg:block 3xl:h-64 3xl:w-72" />
          <span className="block space-y-2">
            {packages.map((p) => (
              <span key={p.id} className="flex items-center justify-between gap-3 rounded-2xl bg-surface px-5 py-3 shadow-card">
                <span className="font-bold">{p.name}</span>
                <span className="flex items-center gap-3">
                  <span className="rounded-full bg-warm/25 px-2.5 py-0.5 text-xs font-bold">{PRICE_STATUS}</span>
                  <span className="min-w-[3.5rem] text-right text-2xl font-extrabold">{p.price}</span>
                </span>
              </span>
            ))}
          </span>
        </Link>
      </li>
    </ul>
  );
}
