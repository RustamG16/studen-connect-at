import { House, CirclePlus, PenLine } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import ConfirmDialog from "@/components/cards/ConfirmDialog";
import AppHero from "@/components/app/AppHero";
import Tile, { Split } from "@/components/app/Tile";
import EmptyState from "@/components/cards/EmptyState";
import { FlatPhoto } from "@/components/cards/FlatCard";
import ExampleBadge from "@/components/cards/ExampleBadge";
import { usePageTitle } from "@/components/layout/usePageTitle";
import { failed } from "@/components/app/util";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { store } from "@/data/store";
import { useStoreQuery } from "@/data/store/hooks";
import { appText } from "@/i18n/en/app";
import { common } from "@/i18n/en/common";
import { formatDate } from "@/lib/format";

const t = appText.realtor;
const u = appText.ui;

export default function PostsList() {
  usePageTitle(common.pageTitles.postsList);
  const { user, setRole } = useAuth();
  const navigate = useNavigate();
  const { data } = useStoreQuery(async (s) => {
    const [posts, flats] = await Promise.all([s.posts.list({ ownerId: user?.id }), s.flats.list({ ownerId: user?.id })]);
    return { posts, flats };
  });

  return (
    <>
      <AppHero
        title={t.posts}
        lead={t.postsLead}
        pose="phone"
        tone="lagoon"
        scene="desk-window"
        actions={
          <>
            <Button variant="warm" asChild><Link to="/realtor/posts/new">{t.write}</Link></Button>
            <Button variant="outline" onClick={() => { setRole("student"); navigate("/feed"); }}>{t.viewStudent}</Button>
          </>
        }
      />
      <Split
        aside={
          <>
            <Tile to="/realtor" tone="sun" icon={House} title={t.title} text={t.lead} action={appText.flatForm.back} />
            <Tile to="/realtor/flats/new" tone="depth" icon={CirclePlus} {...u.listing} />
          </>
        }
      >
      {data && !data.posts.length && <EmptyState title={t.postsEmptyTitle} text={t.postsEmptyText} pose={null} className="rounded-[2rem] py-14" />}
      <div className="grid gap-4 sm:grid-cols-[repeat(auto-fill,minmax(19rem,1fr))]">
        {data?.posts.map((p) => (
          <article key={p.id} className="surface-card flex min-w-0 flex-col overflow-hidden rounded-[2rem]">
            {data.flats.filter((f) => p.flatIds.includes(f.id)).slice(0, 1).map((f) => (
              <div key={f.id} className="relative aspect-[16/9]">
                <FlatPhoto flat={f} />
                {f.isExample && <ExampleBadge kind="flat" className="absolute left-3 top-3" />}
              </div>
            ))}
            <div className="flex flex-1 flex-col gap-2 p-5">
            <h2 className="text-lg">{p.title}</h2>
            <p className="text-sm text-ink-2">{formatDate(p.createdAt)}</p>
            <p className="line-clamp-3 whitespace-pre-line">{p.body}</p>
            {!!p.flatIds.length && (
              <p className="text-sm text-ink-2">
                {t.linked}: {data.flats.filter((f) => p.flatIds.includes(f.id)).map((f) => f.title).join(", ")}
              </p>
            )}
            <div className="mt-auto flex flex-wrap gap-2 pt-2">
              <Button size="sm" variant="outline" asChild><Link to={`/realtor/posts/${p.id}/edit`}>{t.editPost}</Link></Button>
              <ConfirmDialog
                title={t.removeTitle(p.title)}
                description={t.removePostText}
                confirmLabel={t.removePost}
                onConfirm={() => void store.posts.remove(p.id).then(() => toast.success(t.postRemoved), failed)}
                trigger={<Button size="sm" variant="ghost">{t.removePost}</Button>}
              />
            </div>
            </div>
          </article>
        ))}
        {!!data?.posts.length && data.posts.length < 3 && <Tile to="/realtor/posts/new" tone="surface" icon={PenLine} title={appText.postForm.newTitle} text={t.postsEmptyText} action={u.listing.action} className="[&>a>span]:min-h-64" />}
      </div>
      </Split>
    </>
  );
}
