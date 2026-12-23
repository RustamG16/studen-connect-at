import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import MatchScreen from "@/components/app/MatchScreen";
import SwipeDeck, { DeckButtons } from "@/components/app/SwipeDeck";
import { failed } from "@/components/app/util";
import ConfirmDialog from "@/components/cards/ConfirmDialog";
import EmptyState from "@/components/cards/EmptyState";
import { ProfilePhoto } from "@/components/cards/ProfileCard";
import ReportDialog from "@/components/cards/ReportDialog";
import PageHeader from "@/components/layout/PageHeader";
import { usePageTitle } from "@/components/layout/usePageTitle";
import { Button } from "@/components/ui/button";
import { store } from "@/data/store";
import { useStoreQuery } from "@/data/store/hooks";
import type { RoommateProfile } from "@/data/types";
import { appText } from "@/i18n/en/app";
import { common } from "@/i18n/en/common";

const t = appText.swipe;

export default function RoommatesDeck() {
  usePageTitle(common.pageTitles.swipe);
  const { data } = useStoreQuery(async (s) => {
    const me = await s.profiles.mine();
    const [deck, matches] = me ? await Promise.all([s.deck.list({ city: me.city }), s.matches.list()]) : [[], []];
    return { me, deck, matches };
  });
  const [match, setMatch] = useState<RoommateProfile | null>(null);
  const close = useCallback(() => setMatch(null), []);
  const me = data?.me;
  const top = data?.deck[0];

  const undo = () => store.deck.undo().catch(failed);

  return (
    <>
      <PageHeader title={t.title} lead={t.lead} className="pb-4 [@media(max-height:700px)]:pb-2 [@media(max-height:700px)]:[&_h1]:text-3xl [@media(max-height:700px)]:[&_p]:hidden" />
      {data && !me && (
        <EmptyState title={t.noProfileTitle} text={t.noProfileText} pose="welcome">
          <Button variant="warm" asChild><Link to="/dashboard/roommates/profile">{t.create}</Link></Button>
        </EmptyState>
      )}
      {me && (
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_17.5rem]">
          <div>
            {me.hidden && (
              <p className="mb-4 rounded-2xl bg-warm/30 px-4 py-3 text-sm font-semibold">
                {t.hidden} <Link to="/dashboard/settings" className="underline">{t.settings}</Link>
              </p>
            )}
            {top ? (
              <>
                <SwipeDeck profiles={data.deck} onMatch={setMatch} paused={!!match} />
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  <ReportDialog key={top.id} targetType="profile" targetId={top.id} />
                  <ConfirmDialog
                    title={t.blockTitle(top.name)}
                    description={t.blockText(top.name)}
                    confirmLabel={t.block}
                    onConfirm={() => void store.blocks.add(top.id).catch(failed)}
                    trigger={<Button variant="ghost" size="sm">{t.block}</Button>}
                  />
                </div>
                <p className="mt-2 hidden text-center text-xs text-ink-2 md:block">{t.keys}</p>
              </>
            ) : (
              <>
                <EmptyState title={t.endTitle} text={t.endText} libi={t.libi} pose="rest">
                  <Button variant="warm" asChild><Link to="/dashboard/roommates/profile">{t.editFilters}</Link></Button>
                  <Button variant="outline" asChild><Link to="/dashboard/roommates/matches">{t.seeMatches}</Link></Button>
                </EmptyState>
                <DeckButtons onUndo={() => void undo()} />
              </>
            )}
          </div>
          <aside className="surface-card space-y-3 p-5">
            <p className="text-sm text-ink-2">{me.city ? t.showing(me.city) : t.showingAll}</p>
            {!!data.matches.length && (
              <ul className="flex -space-x-2">
                {data.matches.slice(0, 5).map((m) => (
                  <li key={m.profile.id} className="h-12 w-12 overflow-hidden rounded-full border-2 border-white text-sm"><ProfilePhoto profile={m.profile} /></li>
                ))}
              </ul>
            )}
            <div className="flex flex-col gap-2">
              <Button variant="outline" asChild><Link to="/dashboard/roommates/profile">{t.edit}</Link></Button>
              <Button variant="outline" asChild><Link to="/dashboard/roommates/matches">{t.matches} ({data.matches.length})</Link></Button>
              <Button variant="outline" asChild><Link to="/dashboard/roommates/group">{t.group}</Link></Button>
            </div>
          </aside>
          <MatchScreen me={me} other={match} onClose={close} />
        </div>
      )}
    </>
  );
}
