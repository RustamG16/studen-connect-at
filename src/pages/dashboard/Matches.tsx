import { UsersRound, Heart } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import ConfirmDialog from "@/components/cards/ConfirmDialog";
import EmptyState from "@/components/cards/EmptyState";
import ProfileCard from "@/components/cards/ProfileCard";
import ReportDialog from "@/components/cards/ReportDialog";
import AppHero from "@/components/app/AppHero";
import Tile, { Split } from "@/components/app/Tile";
import { usePageTitle } from "@/components/layout/usePageTitle";
import SayHello from "@/components/app/SayHello";
import { trackRoommateStep } from "@/components/app/trackStep";
import { failed } from "@/components/app/util";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { store } from "@/data/store";
import { useStoreQuery } from "@/data/store/hooks";
import type { RoommateProfile } from "@/data/types";
import { appText } from "@/i18n/en/app";
import { common } from "@/i18n/en/common";
import { otherCities } from "@/lib/groupCities";
import { useGsapReveal } from "@/lib/motion";

const t = appText.matches;
const u = appText.ui;

export default function Matches() {
  usePageTitle(common.pageTitles.matches);
  const { data } = useStoreQuery(async (s) => {
    const [matches, group, blocks, mine] = await Promise.all([s.matches.list(), s.groups.mine(), s.blocks.list(), s.profiles.mine()]);
    const blocked = await Promise.all(blocks.map(async (b) => ({ id: b.profileId, name: (await s.profiles.get(b.profileId))?.name ?? b.profileId })));
    return { matches, members: group?.group.memberIds ?? [], people: group?.members ?? (mine ? [mine] : []), ownContact: !!mine?.contact, blocked };
  });
  const [open, setOpen] = useState<RoommateProfile | null>(null);
  const ref = useGsapReveal([!!data?.matches.length]);

  const add = async (id: string) => {
    try {
      await store.groups.addMember(id);
      await trackRoommateStep("group");
      toast.success(t.added);
    } catch {
      failed();
    }
  };

  return (
    <>
      <AppHero title={t.title} lead={t.lead} pose="high-five" tone="lagoon" actions={data?.matches.length ? <><Button asChild><Link to="/dashboard/roommates">{t.swipe}</Link></Button><Button variant="outline" asChild><Link to="/dashboard/roommates/group">{appText.swipe.group}</Link></Button></> : undefined} />
      <Split
        aside={
          <>
            <Tile to="/dashboard/roommates/group" tone="sun" icon={UsersRound} {...u.group} />
            <Tile to="/dashboard/flats" tone="depth" icon={Heart} {...u.savedFlats} />
          </>
        }
      >
      {data && !data.matches.length && (
        <EmptyState title={t.emptyTitle} text={t.emptyText} pose={null} className="rounded-[2rem] py-14">
          <Button variant="warm" asChild><Link to="/dashboard/roommates">{t.swipe}</Link></Button>
        </EmptyState>
      )}
      <div ref={ref} className="grid gap-4 2xl:grid-cols-2">
        {data?.matches.map(({ profile }) => {
          const inGroup = data.members.includes(profile.id);
          const elsewhere = inGroup ? null : otherCities(profile, data.people);
          return (
            <div key={profile.id} data-reveal className="min-w-0">
              <ProfileCard
                profile={profile}
                variant="row"
                note={
                  <div className="space-y-1 break-words text-sm font-semibold text-ink">
                    <p>{profile.contact ? appText.match.shared(profile.contact) : data.ownContact ? `${t.noContact} ${appText.match.ownShared}` : `${t.noContact} ${t.noContactOwn}`}</p>
                    {elsewhere && <p data-other-city>{appText.group.otherCity(profile.name, profile.city!, elsewhere.join(", "), data.people.length > 1)}</p>}
                  </div>
                }
                className="h-full rounded-3xl"
                actions={
                  <>
                    {profile.contact && <Button size="sm" variant="warm" onClick={() => setOpen(profile)}>{appText.match.hello}</Button>}
                    {!profile.contact && (
                      <Button size="sm" variant="warm" asChild>
                        {data.ownContact ? <Link to="/dashboard/roommates">{appText.match.keepLooking}</Link> : <Link to="/dashboard/roommates/profile?step=2">{appText.match.addContact}</Link>}
                      </Button>
                    )}
                    <Button size="sm" variant="outline" onClick={() => setOpen(profile)}>{t.open}</Button>
                    <Button size="sm" disabled={inGroup} onClick={() => void add(profile.id)}>{inGroup ? t.added : t.add}</Button>
                    <ConfirmDialog
                      title={appText.swipe.blockTitle(profile.name)}
                      description={appText.swipe.blockText(profile.name)}
                      confirmLabel={t.block}
                      onConfirm={() => void store.blocks.add(profile.id).then(() => toast.success(t.blockedToast(profile.name)), failed)}
                      trigger={<Button size="sm" variant="ghost">{t.block}</Button>}
                    />
                    <ReportDialog targetType="profile" targetId={profile.id} />
                  </>
                }
              />
            </div>
          );
        })}
      </div>
      {!!data?.blocked.length && (
        <section className="pt-4">
          <h2 className="type-subtitle mb-3">{t.blocked}</h2>
          <ul className="space-y-2">
            {data.blocked.map((b) => (
              <li key={b.id} className="surface-card flex items-center justify-between gap-3 px-4 py-2">
                <span className="font-semibold">{b.name}</span>
                <Button size="sm" variant="ghost" onClick={() => store.blocks.remove(b.id).catch(failed)}>{t.unblock}</Button>
              </li>
            ))}
          </ul>
        </section>
      )}
      </Split>
      <Dialog open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-h-[92svh] max-w-sm overflow-y-auto rounded-3xl p-4 pt-12" data-lenis-prevent aria-describedby={undefined}>
          <DialogTitle className="sr-only">{open?.name}</DialogTitle>
          {open && (
            <ProfileCard
              profile={{ ...open, about: undefined }}
              className="shadow-none"
              actions={
                <div className="space-y-3 text-center">
                  <p className="text-sm text-ink-2">{[open.university, open.about].filter(Boolean).join(". ")}</p>
                  <SayHello other={open} deckLink />
                </div>
              }
            />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
