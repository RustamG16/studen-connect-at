import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import ListingIssues from "@/components/app/ListingIssues";
import { failed, inputClass, savedMessage } from "@/components/app/util";
import EmptyState from "@/components/cards/EmptyState";
import AppHero from "@/components/app/AppHero";
import { FlatPhoto } from "@/components/cards/FlatCard";
import ExampleBadge from "@/components/cards/ExampleBadge";
import { usePageTitle } from "@/components/layout/usePageTitle";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { checkPostText } from "@/data/listingCheck";
import { store } from "@/data/store";
import type { Flat, Post } from "@/data/types";
import { appText } from "@/i18n/en/app";
import { common } from "@/i18n/en/common";

const t = appText.postForm;
const u = appText.ui;

function Form({ post, flats }: { post: Post | null; flats: Flat[] }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [title, setTitle] = useState(post?.title ?? "");
  const [author, setAuthor] = useState(post?.authorName ?? flats[0]?.realtor.company ?? user?.name ?? "");
  const [body, setBody] = useState(post?.body ?? "");
  const [flatIds, setFlatIds] = useState<string[]>(post?.flatIds ?? []);
  const [busy, setBusy] = useState(false);
  const issues = checkPostText({ title, body, authorName: author });

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (issues.length) return;
    setBusy(true);
    const input = { title: title.trim(), body: body.trim(), authorName: author.trim(), flatIds: flatIds.filter((id) => flats.some((f) => f.id === id)) };
    try {
      if (post) await store.posts.update(post.id, input);
      else await store.posts.create(input);
      savedMessage();
      navigate("/realtor/posts");
    } catch {
      failed();
      setBusy(false);
    }
  };

  const cover = flats.find((f) => flatIds.includes(f.id));

  return (
    <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] xl:gap-6">
    <form onSubmit={submit} className="space-y-4">
      <div className="surface-card space-y-4 rounded-[2rem] p-5 md:p-7">
        <label className="block text-sm font-bold">{t.title}<input required maxLength={120} value={title} onChange={(e) => setTitle(e.target.value)} className={inputClass} /></label>
        <label className="block text-sm font-bold">{t.author}<input required maxLength={80} value={author} onChange={(e) => setAuthor(e.target.value)} className={inputClass} /></label>
        <label className="block text-sm font-bold">{t.body}<textarea required rows={6} maxLength={2000} value={body} onChange={(e) => setBody(e.target.value)} className={inputClass} /></label>
        <p className="text-xs text-ink-2">{t.wording}</p>
        <fieldset>
          <legend className="text-sm font-bold">{t.link}</legend>
          {flats.length ? (
            flats.map((f) => (
              <label key={f.id} className="flex min-h-11 cursor-pointer items-center gap-3 text-sm">
                <input type="checkbox" checked={flatIds.includes(f.id)} onChange={(e) => setFlatIds(e.target.checked ? [...flatIds, f.id] : flatIds.filter((id) => id !== f.id))} className="h-5 w-5 accent-depth" />
                {f.title}
              </label>
            ))
          ) : (
            <p className="text-sm text-ink-2">{t.noFlats} <Link to="/realtor/flats/new" className="font-bold underline">{t.publishFlat}</Link></p>
          )}
        </fieldset>
      </div>
      <ListingIssues issues={issues} />
      <div className="flex gap-2">
        <Button type="submit" variant="warm" size="lg" disabled={busy}>{post ? t.save : t.publish}</Button>
        <Button variant="outline" size="lg" asChild><Link to="/realtor/posts">{t.cancel}</Link></Button>
      </div>
    </form>
    <aside className="ground-sun space-y-3 rounded-[2rem] p-5 shadow-card md:p-6 lg:sticky lg:top-6">
      <h2 className="type-subtitle">{u.preview}</h2>
      <div className="surface-card overflow-hidden rounded-3xl">
        {cover && (
          <div className="relative aspect-[16/9]">
            <FlatPhoto flat={cover} />
            {cover.isExample && <ExampleBadge kind="flat" className="absolute left-3 top-3" />}
          </div>
        )}
        <div className="space-y-1 break-words p-4">
          <p className="type-subtitle">{title.trim() || u.previewTitle}</p>
          <p className="text-sm text-ink-2">{author}</p>
          <p className="whitespace-pre-line">{body.trim() || u.previewBody}</p>
        </div>
      </div>
    </aside>
    </div>
  );
}

export default function PostForm() {
  const { id } = useParams();
  const { user } = useAuth();
  usePageTitle(common.pageTitles.postForm);
  const [loaded, setLoaded] = useState<{ post: Post | null; flats: Flat[] } | null>(null);
  useEffect(() => {
    let live = true;
    setLoaded(null);
    Promise.all([id ? store.posts.get(id) : null, store.flats.list({ ownerId: user?.id })]).then(
      ([post, flats]) => live && setLoaded({ post: post && post.ownerId === user?.id ? post : null, flats }),
      () => live && setLoaded({ post: null, flats: [] }),
    );
    return () => {
      live = false;
    };
  }, [id, user?.id]);

  return (
    <div>
      <AppHero title={id ? t.editTitle : t.newTitle} pose="phone" tone="lagoon" compact />
      {loaded && (id && !loaded.post ? (
        <EmptyState title={t.notFound}>
          <Button asChild><Link to="/realtor/posts">{t.back}</Link></Button>
        </EmptyState>
      ) : (
        <Form key={id ?? "new"} post={loaded.post} flats={loaded.flats} />
      ))}
    </div>
  );
}
