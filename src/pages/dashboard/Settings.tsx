import { Heart, LifeBuoy } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import ConfirmDialog from "@/components/cards/ConfirmDialog";
import AppHero from "@/components/app/AppHero";
import Tile from "@/components/app/Tile";
import { usePageTitle } from "@/components/layout/usePageTitle";
import { failed, inputClass, savedMessage } from "@/components/app/util";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { checkProfileText } from "@/data/listingCheck";
import { store } from "@/data/store";
import { useStoreQuery } from "@/data/store/hooks";
import { CITIES, type City, type UserAccount } from "@/data/types";
import { appText } from "@/i18n/en/app";
import { common } from "@/i18n/en/common";
import { clearDeviceData } from "@/lib/clearDevice";
import { useGsapReveal } from "@/lib/motion";

const t = appText.settings;
const u = appText.ui;

function Details({ account }: { account: UserAccount }) {
  const { updateName } = useAuth();
  const [name, setName] = useState(account.name);
  const [city, setCity] = useState<string>(account.city ?? "");
  const [university, setUniversity] = useState(account.university ?? "");

  const save = async (event: FormEvent) => {
    event.preventDefault();
    /* The name is also the name on the roommate profile, so it follows the same rule. */
    const [issue] = name.trim() !== account.name ? checkProfileText({ name }) : [];
    if (issue && "match" in issue) {
      toast.error(t.nameWording(issue.match));
      return;
    }
    try {
      await store.account.save({ city: (city || undefined) as City | undefined, university: university.trim() || undefined });
      await updateName(name.trim() || account.name);
      savedMessage();
    } catch {
      toast.error(t.failed);
    }
  };

  return (
    <form onSubmit={save} className="surface-card space-y-4 rounded-[2rem] p-5 md:p-7">
      <h2 className="type-subtitle">{t.you}</h2>
      <label className="block text-sm font-bold">
        {t.name}
        <input required value={name} onChange={(e) => setName(e.target.value)} maxLength={60} autoComplete="name" className={inputClass} />
        <span className="mt-1 block text-xs font-normal text-ink-2">{t.nameHelp}</span>
      </label>
      <label className="block text-sm font-bold">
        {t.city}
        <select value={city} onChange={(e) => setCity(e.target.value)} className={inputClass}>
          <option value="">{t.none}</option>
          {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </label>
      <label className="block text-sm font-bold">
        {t.university}
        <input value={university} onChange={(e) => setUniversity(e.target.value)} maxLength={100} className={inputClass} />
      </label>
      <Button type="submit">{t.save}</Button>
    </form>
  );
}

export default function Settings() {
  usePageTitle(common.pageTitles.settings);
  const { logout } = useAuth();
  const navigate = useNavigate();
  const { data } = useStoreQuery(async (s) => {
    const [account, profile] = await Promise.all([s.account.get(), s.profiles.mine()]);
    return { account, profile };
  });
  /* Keep the form's first values: later reloads must not overwrite what is being typed. */
  const [account, setAccount] = useState<UserAccount | null>(null);
  useEffect(() => {
    if (data?.account && !account) setAccount(data.account);
  }, [data, account]);

  const leave = () => {
    navigate("/");
    void logout();
  };
  const deleteAccount = async () => {
    try {
      await store.account.deleteAccount();
      clearDeviceData();
      toast.success(t.accountDone);
      leave();
    } catch {
      failed();
    }
  };
  const profile = data?.profile;
  const ref = useGsapReveal();

  return (
    <>
      <AppHero title={t.title} lead={t.lead} pose="laptop" tone="lagoon" />
      <div ref={ref} className="grid items-start gap-4 lg:grid-cols-2 2xl:grid-cols-3 2xl:gap-5">
        {account && <Details account={account} />}
        <div className="space-y-4">
          {data && (
            <section className="ground-sun space-y-3 rounded-[2rem] p-5 shadow-card md:p-7">
              <h2 className="type-subtitle">{t.roommate}</h2>
              {profile ? (
                <>
                  <p>{profile.hidden ? t.hidden : t.visible}</p>
                  <div className="flex flex-wrap gap-2">
                    <Button variant="outline" asChild><Link to="/dashboard/roommates/profile">{t.edit}</Link></Button>
                    <Button variant="outline" onClick={() => store.profiles.setHidden(!profile.hidden).then(savedMessage, failed)}>
                      {profile.hidden ? t.show : t.hide}
                    </Button>
                    <ConfirmDialog
                      title={t.deleteTitle}
                      description={t.deleteText}
                      confirmLabel={t.delete}
                      onConfirm={() => void store.profiles.remove().then(() => toast.success(t.deleted), failed)}
                      trigger={<Button variant="ghost">{t.delete}</Button>}
                    />
                  </div>
                </>
              ) : (
                <>
                  <p>{t.noProfile}</p>
                  <Button asChild><Link to="/dashboard/roommates/profile">{t.create}</Link></Button>
                </>
              )}
            </section>
          )}
          <section className="surface-card space-y-3 rounded-[2rem] p-5 md:p-7">
            <h2 className="type-subtitle">{t.account}</h2>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" onClick={leave}>{t.logout}</Button>
              <ConfirmDialog
                title={t.accountTitle}
                description={t.accountText}
                confirmLabel={t.deleteAccount}
                onConfirm={() => void deleteAccount()}
                trigger={<Button variant="ghost">{t.deleteAccount}</Button>}
              />
            </div>
          </section>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2 2xl:col-span-1 2xl:grid-cols-1">
          <Tile to="/dashboard/flats" tone="teal" icon={Heart} {...u.savedFlats} />
          <Tile to="/dashboard/help" tone="depth" icon={LifeBuoy} {...u.help} />
        </div>
      </div>
    </>
  );
}
