import { Link } from "react-router-dom";
import EmptyState from "@/components/cards/EmptyState";
import ExampleBadge from "@/components/cards/ExampleBadge";
import { FlatPhoto } from "@/components/cards/FlatCard";
import ReportDialog from "@/components/cards/ReportDialog";
import PageHeader from "@/components/layout/PageHeader";
import PageShell from "@/components/layout/PageShell";
import { Button } from "@/components/ui/button";
import { monthlyTotal } from "@/data/store";
import { useStoreQuery } from "@/data/store/hooks";
import type { Flat, Post } from "@/data/types";
import { appText } from "@/i18n/en/app";
import { common } from "@/i18n/en/common";
import { formatDate } from "@/lib/format";
import { useGsapReveal, useHeroEntrance } from "@/lib/motion";
import { cn } from "@/lib/utils";

const t = appText.feed;

function PostCard({ post, flats, featured }: { post: Post; flats: Flat[]; featured?: boolean }) {
  const linked = post.flatIds.map((id) => flats.find((f) => f.id === id)).filter((f): f is Flat => !!f);
  return (
    <article data-reveal className={cn("surface-card overflow-hidden", featured ? "rounded-3xl md:grid md:grid-cols-2" : "flex flex-col sm:flex-row")}>
      {linked[0] && (
        <Link to={`/flats/${linked[0].id}`} tabIndex={-1} aria-hidden className={cn("block shrink-0 overflow-hidden", featured ? "aspect-[16/10] md:aspect-auto" : "h-32 sm:h-auto sm:w-44")}>
          <FlatPhoto flat={linked[0]} />
        </Link>
      )}
      <div className={cn("min-w-0 flex-1 space-y-2 p-5", featured && "md:p-8")}>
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
  const hero = useHeroEntrance();
  const [first, ...rest] = data?.posts ?? [];

  return (
    <PageShell title={common.pageTitles.feed}>
      <div ref={hero} className="page-shell">
        <PageHeader className="[&_h1]:leading-[1.15]" title={t.title} lead={t.lead} actions={<Button variant="outline" asChild><Link to="/flats">{t.seeFlats}</Link></Button>} />
        <div ref={reveal} className="space-y-4">
          {first && <PostCard post={first} flats={data!.flats} featured />}
          {rest.map((p) => <PostCard key={p.id} post={p} flats={data!.flats} />)}
        </div>
        {data && !first && (
          <EmptyState title={t.emptyTitle} text={t.emptyText}>
            <Button asChild><Link to="/flats">{t.seeFlats}</Link></Button>
          </EmptyState>
        )}
      </div>
    </PageShell>
  );
}
