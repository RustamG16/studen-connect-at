import { Link } from "react-router-dom";
import AppHero from "@/components/app/AppHero";
import FlatStrip from "@/components/app/FlatStrip";
import PhotoCredits from "@/components/app/PhotoCredits";
import Tile from "@/components/app/Tile";
import EmptyState from "@/components/cards/EmptyState";
import ExampleBadge from "@/components/cards/ExampleBadge";
import { FlatPhoto } from "@/components/cards/FlatCard";
import ReportDialog from "@/components/cards/ReportDialog";
import { Mascot } from "@/components/family/Mascot";
import StatusNote from "@/components/family/StatusNote";
import PageShell from "@/components/layout/PageShell";
import SectionShell from "@/components/layout/SectionShell";
import { Button } from "@/components/ui/button";
import { monthlyTotal } from "@/data/store";
import { useStoreQuery } from "@/data/store/hooks";
import type { Flat, Post } from "@/data/types";
import { appText } from "@/i18n/en/app";
import { common } from "@/i18n/en/common";
import { formatDate } from "@/lib/format";
import { useGsapReveal } from "@/lib/motion";
import { cn } from "@/lib/utils";

const t = appText.feed;
const b = appText.bands;

/* The bento: one large post, two beside it, the rest in halves; a single last one takes the row. */
const span = (i: number, all: number) => {
  if (i === 0) return all > 2 ? "lg:col-span-8 lg:row-span-2" : "lg:col-span-12";
  if (i < 3) return all > 2 ? "lg:col-span-4" : "lg:col-span-12";
  return (all - 3) % 2 && i === all - 1 ? "lg:col-span-12" : "lg:col-span-6";
};

function PostCard({ post, flats, featured, className }: { post: Post; flats: Flat[]; featured?: boolean; className?: string }) {
  const linked = post.flatIds.map((id) => flats.find((f) => f.id === id)).filter((f): f is Flat => !!f);
  return (
    <article data-reveal className={cn("surface-card flex min-w-0 flex-col overflow-hidden rounded-[2rem] transition-shadow hover:shadow-card-hover", className)}>
      {linked[0] && (
        <Link to={`/flats/${linked[0].id}`} tabIndex={-1} aria-hidden className={cn("group relative block overflow-hidden", featured && linked[0].photos.length ? "aspect-[4/3] md:aspect-[16/9] lg:aspect-auto lg:min-h-[18rem] lg:flex-1" : "aspect-[16/9]")}>
          <span className="absolute inset-0">
            <FlatPhoto flat={linked[0]} sizes={featured ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 1024px) 40vw, 100vw"} className="transition-transform duration-500 motion-safe:group-hover:scale-105" />
          </span>
          {linked[0].isExample && <ExampleBadge kind="flat" className="absolute left-3 top-3" />}
          <span className="absolute bottom-3 left-3 rounded-full bg-ink px-3 py-1.5 text-sm font-extrabold text-white">
            €{monthlyTotal(linked[0])} <span className="font-medium">{common.labels.perMonth}</span>
          </span>
        </Link>
      )}
      <div className={cn("space-y-2 p-5", featured && "md:p-8")}>
        <h2 className={featured ? "type-title" : "type-subtitle"}>
          {linked[0] ? <Link to={`/flats/${linked[0].id}`} className="underline-offset-4 hover:underline">{post.title}</Link> : post.title}
        </h2>
        <div className="flex flex-wrap items-center gap-2 text-sm text-ink-2">
          <span>{t.by(post.authorName, formatDate(post.createdAt))}</span>
          {post.isExample && <ExampleBadge kind="post" />}
        </div>
        <p className="whitespace-pre-line">{post.body}</p>
        {!!linked.length && (
          <ul className="flex flex-wrap gap-2 pt-1">
            {linked.map((f) => (
              <li key={f.id} className="max-w-full">
                <Link to={`/flats/${f.id}`} className="inline-flex min-h-10 max-w-full items-center gap-2 rounded-full bg-accent px-4 text-sm font-bold hover:bg-primary/30">
                  <span className="truncate">{f.title}</span>
                  <span className="shrink-0 text-ink-2">€{monthlyTotal(f)}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
        <ReportDialog targetType="post" targetId={post.id} />
      </div>
    </article>
  );
}

export default function Feed() {
  const { data } = useStoreQuery(async (s) => {
    const [posts, flats] = await Promise.all([s.posts.list(), s.flats.list()]);
    return { posts, flats };
  });
  const reveal = useGsapReveal([!!data]);
  const posts = data?.posts ?? [];
  /* Flats no post has shown yet. */
  const shown = new Set(posts.flatMap((p) => p.flatIds));
  const others = data?.flats.filter((f) => !shown.has(f.id)) ?? [];

  return (
    <PageShell title={common.pageTitles.feed} className="!pb-0">
      <div ref={reveal}>
        <div className="page-shell pb-16">
          <AppHero title={t.title} lead={t.lead} pose="phone" tone="lagoon" scene="desk-window" actions={<Button variant="pill-dark" asChild><Link to="/flats">{t.seeFlats}</Link></Button>} />
          {posts.some((p) => p.isExample) && <StatusNote className="mb-4">{b.examplePosts}</StatusNote>}
          <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
            {posts.map((p, i) => <PostCard key={p.id} post={p} flats={data!.flats} featured={i === 0} className={span(i, posts.length)} />)}
          </div>
          {data && !posts.length && (
            <EmptyState title={t.emptyTitle} text={t.emptyText} libi={t.libi}>
              <Button asChild><Link to="/flats">{t.seeFlats}</Link></Button>
            </EmptyState>
          )}
        </div>
        <SectionShell tone="depth" stacked>
          <div className="flex flex-col items-start gap-6 md:flex-row md:items-end">
            <div className="flex-1">
              <h2 className="type-title">{b.groupTitle}</h2>
              <p className="type-lead mt-3 max-w-xl text-white/85">{b.groupText}</p>
              <Button asChild variant="warm" size="lg" className="mt-6">
                <Link to="/roommates">{b.groupAction}</Link>
              </Button>
            </div>
            <Mascot pose="high-five" size={280} className="w-32 self-end md:w-48 3xl:w-60" />
          </div>
        </SectionShell>
        <SectionShell tone="sun" stacked className="!pb-[calc(var(--section-y)+2rem)]">
          <FlatStrip flats={others} title={appText.ui.moreFlats} />
          <div className="mt-6 grid items-start gap-4 lg:grid-cols-[1fr_1.6fr]">
            <Tile to="/for-realtors" poses={["point-down", "key"]} title={b.realtorTitle} text={b.realtorText} action={b.realtorAction} />
            <PhotoCredits />
          </div>
        </SectionShell>
      </div>
    </PageShell>
  );
}
