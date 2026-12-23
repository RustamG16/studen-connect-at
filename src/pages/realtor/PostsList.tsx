import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import ConfirmDialog from "@/components/cards/ConfirmDialog";
import EmptyState from "@/components/cards/EmptyState";
import PageHeader from "@/components/layout/PageHeader";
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
      <PageHeader
        title={t.posts}
        lead={t.postsLead}
        actions={
          <>
            <Button variant="warm" asChild><Link to="/realtor/posts/new">{t.write}</Link></Button>
            <Button variant="outline" onClick={() => { setRole("student"); navigate("/feed"); }}>{t.viewStudent}</Button>
          </>
        }
      />
      {data && !data.posts.length && <EmptyState title={t.postsEmptyTitle} text={t.postsEmptyText} pose="explain" />}
      <div className="space-y-3">
        {data?.posts.map((p) => (
          <article key={p.id} className="surface-card space-y-2 p-5">
            <h2 className="text-lg">{p.title}</h2>
            <p className="text-sm text-ink-2">{formatDate(p.createdAt)}</p>
            <p className="line-clamp-3 whitespace-pre-line">{p.body}</p>
            {!!p.flatIds.length && (
              <p className="text-sm text-ink-2">
                {t.linked}: {data.flats.filter((f) => p.flatIds.includes(f.id)).map((f) => f.title).join(", ")}
              </p>
            )}
            <div className="flex flex-wrap gap-2">
              <Button size="sm" variant="outline" asChild><Link to={`/realtor/posts/${p.id}/edit`}>{t.editPost}</Link></Button>
              <ConfirmDialog
                title={t.removeTitle(p.title)}
                description={t.removePostText}
                confirmLabel={t.removePost}
                onConfirm={() => void store.posts.remove(p.id).then(() => toast.success(t.postRemoved), failed)}
                trigger={<Button size="sm" variant="ghost">{t.removePost}</Button>}
              />
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
