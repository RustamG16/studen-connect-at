import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import MatchScreen from "@/components/app/MatchScreen";
import SwipeDeck, { DeckButtons } from "@/components/app/SwipeDeck";
import { failed } from "@/components/app/util";
import ConfirmDialog from "@/components/cards/ConfirmDialog";
import EmptyState from "@/components/cards/EmptyState";
import { ProfilePhoto } from "@/components/cards/ProfileCard";
import ReportDialog from "@/components/cards/ReportDialog";
import AppHero from "@/components/app/AppHero";
import Tile from "@/components/app/Tile";
import { Mascot } from "@/components/family/Mascot";
import { usePageTitle } from "@/components/layout/usePageTitle";
import { Button } from "@/components/ui/button";
import { store } from "@/data/store";
import { useStoreQuery } from "@/data/store/hooks";
import type { RoommateProfile } from "@/data/types";
import { appText } from "@/i18n/en/app";
import { common } from "@/i18n/en/common";

const t = appText.swipe;
const u = appText.ui;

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
      <AppHero title={t.title} lead={t.lead} pose="phone" tone="lagoon" compact className="!mb-4 [@media(max-height:700px)]:!mb-2 [@media(max-height:700px)]:[&>div]:!py-2 [@media(max-height:700px)]:[&_img]:!w-11" />
      {data && !me && (
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] xl:gap-6">
          <EmptyState title={t.noProfileTitle} text={t.noProfileText} pose="welcome" className="justify-center rounded-[2rem] py-12">
            <Button variant="warm" asChild><Link to="/dashboard/roommates/profile">{t.create}</Link></Button>
          </EmptyState>
          <div className="grid gap-4">
            <Tile to="/dashboard/roommates/matches" tone="sun" poses={["think", "high-five"]} title={appText.matches.title} text={appText.matches.lead} action={t.seeMatches} />
            <Tile to="/dashboard/roommates/group" tone="depth" poses={["box", "celebrate"]} {...u.group} />
          </div>
        </div>
      )}
      {me && (
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_17.5rem] xl:grid-cols-[minmax(0,1fr)_minmax(22rem,1.2fr)_minmax(0,1fr)]">
          <div className="ground-sun hidden flex-col items-center gap-4 rounded-[2rem] p-6 text-center xl:flex">
            <p className="font-bold">{appText.match.steps.join(" → ")}</p>
            <Mascot pose={data.matches.length ? "celebrate" : "high-five"} size={280} className="w-40 3xl:w-56" />
          </div>
          <div className="min-w-0">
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
          <aside className="surface-card space-y-3 rounded-[2rem] p-5 md:p-6">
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
