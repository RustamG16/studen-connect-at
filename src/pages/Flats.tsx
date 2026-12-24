import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal } from "lucide-react";
import AppHero from "@/components/app/AppHero";
import PhotoCredits from "@/components/app/PhotoCredits";
import { chipClass, inputClass } from "@/components/app/util";
import EmptyState from "@/components/cards/EmptyState";
import ExampleBadge from "@/components/cards/ExampleBadge";
import FlatCard from "@/components/cards/FlatCard";
import { Mascot } from "@/components/family/Mascot";
import StatusNote from "@/components/family/StatusNote";
import PageShell from "@/components/layout/PageShell";
import SectionShell from "@/components/layout/SectionShell";
import { Button } from "@/components/ui/button";
import { useStoreQuery } from "@/data/store/hooks";
import type { FlatFilters } from "@/data/store";
import { CITIES, type City, type Post } from "@/data/types";
import { appText } from "@/i18n/en/app";
import { common } from "@/i18n/en/common";
import { formatDate } from "@/lib/format";
import { useFlipList, useGsapReveal } from "@/lib/motion";
import { scrollToPosition } from "@/lib/scroll";
import { cn } from "@/lib/utils";

const t = appText.flats;
const u = appText;
const BUDGETS = ["400", "600", "1000", "1500"];
const ROOMS = ["1", "2", "3", "4"];
const DATES = ["2027-02-01", "2027-03-01", "2027-04-01"];
/* The last tile of the board takes the rest of its row. Cells: every flat is 1, the first (wide) one is 2. */
const fill = {
  sm: ["sm:col-span-1", "sm:col-span-2"],
  lg: ["lg:col-span-1", "lg:col-span-2", "lg:col-span-3"],
  xl: ["2xl:col-span-1", "2xl:col-span-2", "2xl:col-span-3", "2xl:col-span-4"],
};
const rest = (classes: string[], cells: number) => classes[(classes.length - (cells % classes.length) || classes.length) - 1];
const selectClass = "block min-h-11 w-full rounded-xl border border-input bg-surface px-2 text-sm font-semibold text-ink";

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

function FilterSelect({ label, value, options, text, all, onPick }: { label: string; value: string; options: string[]; text: (v: string) => string; all: string; onPick: (v: string) => void }) {
  return (
    <label className="hidden text-xs font-bold md:block">
      {label}
      <select value={value} onChange={(e) => onPick(e.target.value)} className={selectClass}>
        <option value="">{all}</option>
        {options.map((o) => <option key={o} value={o}>{text(o)}</option>)}
      </select>
    </label>
  );
}

/* The last cell of the board: the newest posts themselves, then the way to all of them. */
function PostsCell({ posts }: { posts: Post[] }) {
  return (
    <section data-reveal aria-labelledby="board-posts" className="ground-sun flex w-full min-w-0 flex-col gap-3 rounded-[2rem] p-5 shadow-card md:p-6">
      <h2 id="board-posts" className="type-subtitle">{u.bands.postsTitle}</h2>
      <p>{u.bands.postsText}</p>
      <ul className="grid flex-1 content-start gap-2 [grid-template-columns:repeat(auto-fit,minmax(14rem,1fr))]">
        {posts.map((p) => (
          <li key={p.id} className="rounded-2xl bg-surface p-4">
            <h3 className="text-base font-extrabold leading-snug">{p.title}</h3>
            <p className="mt-1 line-clamp-3 text-sm text-ink-2">{p.body}</p>
            <p className="mt-2 text-xs text-ink-2">{appText.feed.by(p.authorName, formatDate(p.createdAt))}</p>
            {p.isExample && <ExampleBadge kind="post" className="mt-2" />}
          </li>
        ))}
      </ul>
      <Button asChild variant="pill-dark" className="self-start">
        <Link to="/feed">{u.bands.postsAction}</Link>
      </Button>
    </section>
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
    const [flats, saved, posts] = await Promise.all([s.flats.list(filters), s.saved.list(), s.posts.list()]);
    return { flats, saved, posts };
  }, [params.toString()]);

  const { ref: grid, capture } = useFlipList<HTMLDivElement>([data?.flats.map((f) => f.id).join()]);
  const reveal = useGsapReveal([!!data]);
  const band = useGsapReveal();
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
  const results = useRef<HTMLParagraphElement>(null);
  /* Phone: closes the filter panel and goes to the flats below it. */
  const showResults = () => {
    setFiltersOpen(false);
    requestAnimationFrame(() => {
      const line = results.current;
      if (!line) return;
      scrollToPosition(line.getBoundingClientRect().top + window.scrollY - 96);
      line.focus({ preventScroll: true });
    });
  };
  const budgets = get("budget") && !BUDGETS.includes(get("budget")) ? [...BUDGETS, get("budget")] : BUDGETS;
  const rooms = get("rooms") && !ROOMS.includes(get("rooms")) ? [...ROOMS, get("rooms")] : ROOMS;

  const count = data?.flats.length ?? 0;
  const cells = count + 1;

  return (
    <PageShell title={common.pageTitles.flats} className="!pb-0 md:!pt-24">
      <div className="page-shell pb-16">
        <AppHero title={t.title} lead={t.lead} pose="map" scene="old-town" compact className="mb-3 md:mb-4" />
        {data?.flats.some((f) => f.isExample) && <StatusNote className="mb-3 md:mb-4">{t.exampleNotice}</StatusNote>}
        <div className="surface-card p-3">
          <div className="flex flex-wrap items-end gap-2">
            <label className="relative block min-w-0 flex-1 md:min-w-[12rem]">
              <span className="sr-only">{t.search}</span>
              <Search className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-2" aria-hidden />
              <input
                type="search"
                value={query}
                placeholder={t.searchPlaceholder}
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
            {/* Phone: chips behind the Filters button. Wider: everything in the one row with the search. */}
            <div id="flat-filters" className={`flex w-full flex-col items-start gap-2 md:contents ${filtersOpen ? "" : "max-md:hidden"}`}>
              <div className="w-full space-y-2 md:hidden">
                <ChipRow label={t.city} value={get("city")} options={[...CITIES]} text={(v) => v} all={t.all} onPick={(v) => set("city", v)} />
                <ChipRow label={t.rent} value={get("budget")} options={budgets} text={(v) => `€${v}`} all={t.any} onPick={(v) => set("budget", v)} />
                <ChipRow label={t.rooms} value={get("rooms")} options={rooms} text={(v) => t.roomsPlus(Number(v))} all={t.any} onPick={(v) => set("rooms", v)} />
                <ChipRow label={t.moveIn} value={get("movein")} options={DATES} text={formatDate} all={t.any} onPick={(v) => set("movein", v)} />
              </div>
              <FilterSelect label={t.city} value={get("city")} options={[...CITIES]} text={(v) => v} all={t.all} onPick={(v) => set("city", v)} />
              <FilterSelect label={t.rent} value={get("budget")} options={budgets} text={(v) => `€${v}`} all={t.any} onPick={(v) => set("budget", v)} />
              <FilterSelect label={t.rooms} value={get("rooms")} options={rooms} text={(v) => t.roomsPlus(Number(v))} all={t.any} onPick={(v) => set("rooms", v)} />
              <FilterSelect label={t.moveIn} value={get("movein")} options={DATES} text={formatDate} all={t.any} onPick={(v) => set("movein", v)} />
              <button type="button" aria-pressed={!!filters.firstHere} onClick={() => set("first", filters.firstHere ? "" : "1")} className={`${chipClass(!!filters.firstHere)} md:min-h-11`}>{t.firstHere}</button>
              <label className="text-xs font-bold">
                {t.sort}
                <select value={filters.sort} onChange={(e) => set("sort", e.target.value === "newest" ? "" : e.target.value)} className={selectClass}>
                  <option value="newest">{t.newest}</option>
                  <option value="rent-asc">{t.cheap}</option>
                  <option value="rent-desc">{t.dear}</option>
                </select>
              </label>
              <div className="sticky bottom-3 z-10 w-full pt-1 md:hidden">
                <Button variant="warm" size="lg" className="w-full shadow-card-hover" onClick={showResults}>{t.show(count)}</Button>
              </div>
            </div>
          </div>
        </div>

        {get("rooms") && (
          <p className="mt-4 rounded-2xl bg-accent px-4 py-3 text-sm font-semibold">
            {get("budget") ? t.group(get("budget"), get("rooms")) : t.groupRooms(get("rooms"))}
          </p>
        )}
        <div className="my-2 flex flex-wrap items-center justify-between gap-x-4">
          <p ref={results} tabIndex={-1} className="text-sm font-semibold text-ink-2 outline-none" aria-live="polite">{data ? t.count(data.flats.length) : common.loader.loading}</p>
          <div className="flex flex-wrap items-center gap-1">
            <Button variant="ghost" size="sm" onClick={clear} disabled={!active}>{t.clear}</Button>
            <Button variant="ghost" size="sm" aria-expanded={howSort} aria-controls="how-we-sort" onClick={() => setHowSort((open) => !open)}>{t.howSort}</Button>
          </div>
        </div>
        <ul id="how-we-sort" hidden={!howSort} className="mb-3 space-y-1 rounded-2xl bg-accent px-4 py-3 text-sm">
          {t.howSortText.map((line) => <li key={line}>{line}</li>)}
        </ul>
        {error && (
          <EmptyState title={t.loadFailed}>
            <Button onClick={reload}>{t.retry}</Button>
          </EmptyState>
        )}
        <h2 className="sr-only">{common.pageTitles.flats}</h2>
        <div ref={reveal}>
          <div ref={grid} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
            {data?.flats.map((f, i) => <FlatCard key={f.id} flat={f} saved={data.saved.includes(f.id)} big={i === 0 && count > 2} />)}
            {count > 2 && (
              <div className={cn("flex", rest(fill.sm, cells), rest(fill.lg, cells), rest(fill.xl, cells))}>
                <PostsCell posts={data!.posts.slice(0, 3)} />
              </div>
            )}
          </div>
        </div>
        {data && !data.flats.length && (
          <EmptyState title={t.emptyTitle} text={t.emptyText} libi={t.libi} pose="think">
            <Button variant="warm" onClick={clear}>{t.clear}</Button>
          </EmptyState>
        )}
      </div>

      <div ref={band}>
        <SectionShell tone="depth" stacked>
          <div className="grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div data-reveal className="flex flex-col items-start gap-5 sm:flex-row sm:items-end">
              <div className="flex-1">
                <h2 className="type-title">{u.bands.groupTitle}</h2>
                <p className="type-lead mt-3 max-w-xl text-white/85">{u.bands.groupText}</p>
                <Button asChild variant="warm" size="lg" className="mt-6">
                  <Link to="/roommates">{u.bands.groupAction}</Link>
                </Button>
              </div>
              <Mascot pose="high-five" size={280} className="w-32 self-end md:w-48 3xl:w-60" />
            </div>
            <div data-reveal className="rounded-[2rem] bg-white/10 p-6 md:p-8">
              <h2 className="type-subtitle">{u.bands.firstTitle}</h2>
              <p className="mt-2 text-white/85">{u.bands.firstText}</p>
            </div>
          </div>
        </SectionShell>
        <SectionShell tone="lagoon" stacked className="!pb-[calc(var(--section-y)+2rem)]">
          <div className="grid gap-4">
            <div data-reveal className="surface-card flex flex-wrap items-center justify-between gap-4 rounded-[2rem] p-5 md:p-6">
              <div>
                <h2 className="type-subtitle">{u.bands.realtorTitle}</h2>
                <p className="mt-1">{u.bands.realtorText}</p>
              </div>
              <Button asChild variant="pill-dark">
                <Link to="/for-realtors">{u.bands.realtorAction}</Link>
              </Button>
            </div>
            <PhotoCredits />
          </div>
        </SectionShell>
      </div>
    </PageShell>
  );
}
