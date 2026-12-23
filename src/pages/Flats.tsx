import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal } from "lucide-react";
import { chipClass, inputClass } from "@/components/app/util";
import EmptyState from "@/components/cards/EmptyState";
import FlatCard from "@/components/cards/FlatCard";
import { Mascot } from "@/components/family/Mascot";
import PageHeader from "@/components/layout/PageHeader";
import PageShell from "@/components/layout/PageShell";
import { Button } from "@/components/ui/button";
import { useStoreQuery } from "@/data/store/hooks";
import type { FlatFilters } from "@/data/store";
import { CITIES, type City } from "@/data/types";
import { appText } from "@/i18n/en/app";
import { common } from "@/i18n/en/common";
import { formatDate } from "@/lib/format";
import { useFlipList, useGsapReveal, useHeroEntrance } from "@/lib/motion";

const t = appText.flats;
const BUDGETS = ["400", "600", "1000", "1500"];
const ROOMS = ["1", "2", "3", "4"];
const DATES = ["2027-02-01", "2027-03-01", "2027-04-01"];

function ChipRow({ label, value, options, text, all, onPick }: { label: string; value: string; options: string[]; text: (v: string) => string; all: string; onPick: (v: string) => void }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap items-center gap-2 p-1">
      <span className="w-full shrink-0 text-sm font-bold sm:w-20">{label}</span>
      <button type="button" aria-pressed={!value} onClick={() => onPick("")} className={chipClass(!value)}>{all}</button>
      {options.map((o) => (
        <button key={o} type="button" aria-pressed={value === o} onClick={() => onPick(value === o ? "" : o)} className={chipClass(value === o)}>{text(o)}</button>
      ))}
    </div>
  );
}

export default function Flats() {
  const [params, setParams] = useSearchParams();
  const get = (key: string) => params.get(key) ?? "";
  const number = (key: string) => (Number(params.get(key)) > 0 ? Number(params.get(key)) : undefined);
  const filters: FlatFilters = {
    q: get("q") || undefined,
    city: (CITIES as readonly string[]).includes(get("city")) ? (get("city") as City) : undefined,
    maxTotal: number("budget"),
    rooms: number("rooms"),
    moveInBy: get("movein") || undefined,
    firstHere: get("first") === "1" || undefined,
    sort: (get("sort") || "newest") as FlatFilters["sort"],
  };
  const { data, error, reload } = useStoreQuery(async (s) => {
    const [flats, saved] = await Promise.all([s.flats.list(filters), s.saved.list()]);
    return { flats, saved };
  }, [params.toString()]);

  const { ref: grid, capture } = useFlipList<HTMLDivElement>([data?.flats.map((f) => f.id).join()]);
  const reveal = useGsapReveal([!!data]);
  const hero = useHeroEntrance();
  const [query, setQuery] = useState(get("q"));
  const [howSort, setHowSort] = useState(false);
  const urlQuery = get("q");
  useEffect(() => setQuery(urlQuery), [urlQuery]);

  const set = (key: string, value: string) => {
    capture();
    setParams(
      (current) => {
        const next = new URLSearchParams(current);
        if (value) next.set(key, value);
        else next.delete(key);
        return next;
      },
      { replace: true, preventScrollReset: true },
    );
  };
  const clear = () => {
    capture();
    setQuery("");
    setParams({}, { replace: true });
  };
  const active = [...params.keys()].some((k) => k !== "sort");
  const activeCount = ["city", "budget", "rooms", "movein", "first"].filter((k) => params.get(k)).length;
  const [filtersOpen, setFiltersOpen] = useState(false);
  const budgets = get("budget") && !BUDGETS.includes(get("budget")) ? [...BUDGETS, get("budget")] : BUDGETS;
  const rooms = get("rooms") && !ROOMS.includes(get("rooms")) ? [...ROOMS, get("rooms")] : ROOMS;

  return (
    <PageShell title={common.pageTitles.flats}>
      <div ref={hero} className="page-shell pb-20">
        <PageHeader title={t.title} lead={t.lead} className="pb-3 md:pb-5" aside={<Mascot pose="key" size={128} priority className="hidden w-28 md:block lg:w-32" />} />
        <div className="surface-card space-y-2 p-3 md:p-4">
          <div className="flex gap-2">
          <label className="relative block min-w-0 flex-1">
            <span className="sr-only">{t.search}</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-2" aria-hidden />
            <input
              type="search"
              value={query}
              placeholder={t.search}
              onChange={(e) => {
                setQuery(e.target.value);
                set("q", e.target.value);
              }}
              className={`${inputClass} !mt-0 pl-11`}
            />
          </label>
            <Button variant="outline" className="shrink-0 md:hidden" aria-expanded={filtersOpen} aria-controls="flat-filters" onClick={() => setFiltersOpen((o) => !o)}>
              <SlidersHorizontal aria-hidden />
              {t.filters}
              {activeCount > 0 && <span className="rounded-full bg-warm px-2 text-xs text-ink">{activeCount}</span>}
            </Button>
          </div>
          <div id="flat-filters" className={`space-y-2 ${filtersOpen ? "" : "max-md:hidden"}`}>
          <div className="grid gap-x-4 gap-y-1 lg:grid-cols-2">
          <ChipRow label={t.city} value={get("city")} options={[...CITIES]} text={(v) => v} all={t.all} onPick={(v) => set("city", v)} />
          <ChipRow label={t.rent} value={get("budget")} options={budgets} text={(v) => `€${v}`} all={t.any} onPick={(v) => set("budget", v)} />
          <ChipRow label={t.rooms} value={get("rooms")} options={rooms} text={(v) => t.roomsPlus(Number(v))} all={t.any} onPick={(v) => set("rooms", v)} />
          <ChipRow label={t.moveIn} value={get("movein")} options={DATES} text={formatDate} all={t.any} onPick={(v) => set("movein", v)} />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-1 pt-3">
            <button type="button" aria-pressed={!!filters.firstHere} onClick={() => set("first", filters.firstHere ? "" : "1")} className={chipClass(!!filters.firstHere)}>{t.firstHere}</button>
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="ghost" size="sm" onClick={clear} disabled={!active}>{t.clear}</Button>
              <Button variant="ghost" size="sm" aria-expanded={howSort} aria-controls="how-we-sort" onClick={() => setHowSort((open) => !open)}>{t.howSort}</Button>
              <label className="flex items-center gap-2 text-sm font-bold">
                {t.sort}
                <select value={filters.sort} onChange={(e) => set("sort", e.target.value === "newest" ? "" : e.target.value)} className="min-h-10 rounded-full border border-input bg-surface px-3 font-semibold">
                  <option value="newest">{t.newest}</option>
                  <option value="rent-asc">{t.cheap}</option>
                  <option value="rent-desc">{t.dear}</option>
                </select>
              </label>
            </div>
          </div>
          <ul id="how-we-sort" hidden={!howSort} className="space-y-1 rounded-2xl bg-accent px-4 py-3 text-sm">
            {t.howSortText.map((line) => <li key={line}>{line}</li>)}
          </ul>
          </div>
        </div>

        {get("rooms") && (
          <p className="mt-4 rounded-2xl bg-accent px-4 py-3 text-sm font-semibold">
            {get("budget") ? t.group(get("budget"), get("rooms")) : t.groupRooms(get("rooms"))}
          </p>
        )}
        <p className="mb-3 mt-3 text-sm font-semibold text-ink-2" aria-live="polite">{data?.flats.some((f) => f.isExample) && `${t.exampleNotice} `}{data ? t.count(data.flats.length) : common.loader.loading}</p>
        {error && (
          <EmptyState title={t.loadFailed}>
            <Button onClick={reload}>{t.retry}</Button>
          </EmptyState>
        )}
        <div ref={reveal}>
          <div ref={grid} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data?.flats.map((f) => <FlatCard key={f.id} flat={f} saved={data.saved.includes(f.id)} />)}
          </div>
        </div>
        {data && !data.flats.length && (
          <EmptyState title={t.emptyTitle} text={t.emptyText} libi={t.libi} pose="think">
            <Button variant="warm" onClick={clear}>{t.clear}</Button>
          </EmptyState>
        )}
      </div>
    </PageShell>
  );
}
