import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Camera, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { ProfilePhoto } from "@/components/cards/ProfileCard";
import AppHero from "@/components/app/AppHero";
import { usePageTitle } from "@/components/layout/usePageTitle";
import { chipClass, failed, inputClass, savedMessage } from "@/components/app/util";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { ListingError, store, type ProfilePatch } from "@/data/store";
import { checkProfileText } from "@/data/listingCheck";
import { roommateTracker } from "@/data/trackers";
import { CITIES, HABITS, type City, type Habit, type RoommateProfile as Profile } from "@/data/types";
import { appText } from "@/i18n/en/app";
import { common } from "@/i18n/en/common";
import { imageToDataUrl } from "@/lib/image";
import { gsap, useGSAP, MOTION_OK } from "@/lib/motion";

const t = appText.profile;
const u = appText.ui;
const LAST = t.steps.length - 1;
/* An email address, or a phone number with at least six digits. */
const isContact = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || (/^\+?[\d\s()/-]+$/.test(value) && value.replace(/\D/g, "").length >= 6);

function Wizard({ initial, fallbackName }: { initial: Profile | null; fallbackName: string }) {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  /* ?step=2 (from a match) or ?step=4 (from the group) opens that step, once the 18+ box was ticked before. */
  const [step, setStep] = useState(() => (initial?.isAdult ? Math.min(Math.max(Number(params.get("step")) || 1, 1), t.steps.length) - 1 : 0));
  const [adultError, setAdultError] = useState(false);
  const [contactError, setContactError] = useState(false);
  /* A typed contact without the tick: the student decides, we never keep or drop it silently. */
  const [contactAsk, setContactAsk] = useState<"ask" | "dropped" | null>(null);
  /* Words in a free text that shut people out: which field, and the phrase we found. */
  const [wording, setWording] = useState<{ field: "name" | "university" | "about"; match: string } | null>(null);
  const savedContact = useRef(initial?.contact ?? "");
  const [adult, setAdult] = useState(initial?.isAdult ?? false);
  const [photo, setPhoto] = useState(initial?.photo);
  const [name, setName] = useState(initial?.name ?? fallbackName);
  const [age, setAge] = useState(initial?.age?.toString() ?? "");
  const [university, setUniversity] = useState(initial?.university ?? "");
  const [about, setAbout] = useState(initial?.about ?? "");
  const [contact, setContact] = useState(initial?.contact ?? "");
  const [shareContact, setShareContact] = useState(!!initial?.contact);
  const [habits, setHabits] = useState<Habit[]>(initial?.habits ?? []);
  const [budget, setBudget] = useState(initial?.budget?.toString() ?? "");
  const [city, setCity] = useState<City | "">(initial?.city ?? "");
  const [moveIn, setMoveIn] = useState(initial?.moveIn ?? "");
  const [busy, setBusy] = useState(false);
  const file = useRef<HTMLInputElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(panel.current, { opacity: 0, x: 20 }, { opacity: 1, x: 0, duration: 0.25, ease: "power2.out", clearProps: "all" });
      });
    },
    { dependencies: [step] },
  );
  useEffect(() => {
    if (moved.current) heading.current?.focus();
  }, [step]);

  const go = (next: number) => {
    moved.current = true;
    setStep(next);
  };

  const patch = (share: boolean): ProfilePatch => {
    const parts: ProfilePatch[] = [
      { photo },
      { name: name.trim() || fallbackName, age: age ? Number(age) : undefined, university: university.trim() || undefined, about: about.trim() || undefined, contact: share && contact.trim() ? contact.trim() : undefined },
      { habits },
      { budget: budget ? Number(budget) : undefined },
      { city: city || undefined },
      { moveIn: moveIn || undefined },
    ];
    return parts[step];
  };

  /* Skip keeps what is stored; Next and Finish store what is on the screen. Both keep the 18+ confirmation. */
  const advance = async (keep: boolean, share = shareContact) => {
    if (!adult) {
      setAdultError(true);
      document.getElementById("adult")?.focus();
      return;
    }
    if (keep && step === 1) {
      const texts = { name, university, about };
      for (const field of ["name", "university", "about"] as const) {
        const [issue] = checkProfileText({ [field]: texts[field] });
        if (issue && "match" in issue) {
          setWording({ field, match: issue.match });
          document.getElementById(`profile-${field}`)?.focus();
          return;
        }
      }
    }
    const typed = step === 1 ? contact.trim() : "";
    if (keep && typed && !isContact(typed)) {
      setContactError(true);
      document.getElementById("contact")?.focus();
      return;
    }
    /* Skip would drop a new contact too, so it asks as well. */
    if (typed && (keep ? !share : typed !== savedContact.current)) {
      setContactAsk("ask");
      return;
    }
    setBusy(true);
    try {
      await store.profiles.save({ isAdult: true, name: initial?.name ?? fallbackName, ...(keep ? patch(share) : {}) });
      if (keep && step === 1) savedContact.current = share ? typed : "";
      setContactAsk(null);
      if (step < LAST) go(step + 1);
      else {
        const tracker = await store.trackers.add(roommateTracker());
        if (!tracker.steps.find((s) => s.id === "profile")?.doneAt) await store.trackers.tick(tracker.id, "profile", true);
        savedMessage();
        navigate("/dashboard/roommates");
      }
    } catch (problem) {
      /* The name from the sign-up is checked here for the first time: it can be changed on step 2. */
      const issue = problem instanceof ListingError ? problem.issues[0] : undefined;
      if (issue && "match" in issue) {
        setWording({ field: "name", match: issue.match });
        if (step !== 1) go(1);
      } else failed();
    } finally {
      setBusy(false);
    }
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    void advance(true);
  };

  const pickPhoto = async (event: ChangeEvent<HTMLInputElement>) => {
    const picked = event.target.files?.[0];
    event.target.value = "";
    if (!picked) return;
    try {
      setPhoto(await imageToDataUrl(picked));
    } catch {
      toast.error(t.photoFailed);
    }
  };

  const flag = (field: string) => (wording?.field === field ? { "aria-invalid": true, "aria-describedby": "wording-error" } : {});
  const complaint = (field: string) => wording?.field === field && <span id="wording-error" role="alert" className="mt-1 block text-sm font-semibold text-destructive">{t.wording(wording.match)}</span>;
  const title = [t.photoTitle, t.aboutTitle, t.habitsTitle, t.budgetTitle, t.cityTitle, t.moveTitle][step];
  const preview: Profile = { id: initial?.id ?? "me", name: name || fallbackName, photo, isAdult: adult, hidden: false, isExample: false };

  return (
    <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] xl:gap-6">
    <form onSubmit={submit} className="surface-card rounded-[2rem] p-5 md:p-8 3xl:p-10">
      <div className="flex gap-1.5" aria-hidden>
        {t.steps.map((s, i) => (
          <span key={s} className={`h-1.5 flex-1 rounded-full transition-colors ${i <= step ? "bg-primary" : "bg-muted"}`} />
        ))}
      </div>
      <p className="mt-2 text-sm font-semibold text-ink-2" aria-live="polite">{t.step(step + 1, t.steps.length)}: {t.steps[step]}</p>

      <div ref={panel} className="mt-4 min-h-[15rem]">
        <h2 ref={heading} tabIndex={-1} className="type-subtitle outline-none">{title}</h2>

        {step === 0 && (
          <div className="mt-3 space-y-4">
            <p className="max-w-xl text-ink-2">{t.photoText}</p>
            <div className="h-32 w-32 overflow-hidden rounded-3xl text-5xl"><ProfilePhoto profile={preview} /></div>
            <input ref={file} type="file" accept="image/*" onChange={pickPhoto} className="sr-only" tabIndex={-1} aria-hidden />
            <div className="flex flex-wrap gap-2">
              <Button type="button" variant="outline" onClick={() => file.current?.click()}>
                <Camera aria-hidden />
                {photo ? t.changePhoto : t.addPhoto}
              </Button>
              {photo && (
                <Button type="button" variant="ghost" onClick={() => setPhoto(undefined)}>
                  <Trash2 aria-hidden />
                  {t.removePhoto}
                </Button>
              )}
            </div>
          </div>
        )}
        {step === 1 && (
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <label className="text-sm font-bold">{t.name}<input id="profile-name" {...flag("name")} value={name} onChange={(e) => { setName(e.target.value); setWording(null); }} maxLength={60} className={inputClass} />{complaint("name")}</label>
            <label className="text-sm font-bold">{t.age}<input type="number" min={18} max={99} value={age} onChange={(e) => setAge(e.target.value)} className={inputClass} /></label>
            <label className="text-sm font-bold sm:col-span-2">{t.university}<input id="profile-university" {...flag("university")} value={university} onChange={(e) => { setUniversity(e.target.value); setWording(null); }} maxLength={100} className={inputClass} />{complaint("university")}</label>
            <label className="text-sm font-bold sm:col-span-2">{t.about}<textarea id="profile-about" {...flag("about")} value={about} onChange={(e) => { setAbout(e.target.value); setWording(null); }} maxLength={300} rows={3} className={inputClass} />{complaint("about")}</label>
            <p className="text-xs text-ink-2 sm:col-span-2">{t.aboutHint}</p>
            <label className="text-sm font-bold sm:col-span-2">{t.contact}<span className="block font-normal text-ink-2">{t.contactWhy}</span><input id="contact" aria-invalid={contactError} aria-describedby={contactError ? "contact-error" : undefined} value={contact} onChange={(e) => { setContact(e.target.value); setContactError(false); setContactAsk(null); }} maxLength={120} autoComplete="off" className={inputClass} /></label>
            {contactError && <p id="contact-error" role="alert" className="text-sm font-semibold text-destructive sm:col-span-2">{t.contactInvalid}</p>}
            <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm font-semibold sm:col-span-2">
              <input type="checkbox" checked={shareContact} onChange={(e) => { setShareContact(e.target.checked); setContactAsk(null); }} className="h-5 w-5 accent-depth" />
              {t.contactShare}
            </label>
            <p className="text-xs text-ink-2 sm:col-span-2">{t.contactHint}</p>
            {contactAsk === "ask" && (
              <div role="alert" className="ground-sun space-y-3 rounded-2xl p-4 sm:col-span-2" ref={(el) => el?.scrollIntoView({ block: "nearest" })}>
                <p className="text-sm font-bold">{t.contactAsk}</p>
                <div className="flex flex-wrap gap-2">
                  <Button type="button" variant="warm" size="sm" onClick={() => {
                    if (!isContact(contact.trim())) {
                      setContactAsk(null);
                      setContactError(true);
                      return;
                    }
                    setShareContact(true);
                    void advance(true, true);
                  }}>{t.contactAskShare}</Button>
                  <Button type="button" variant="outline" size="sm" onClick={() => { setContact(""); setContactAsk("dropped"); }}>{t.contactAskDrop}</Button>
                </div>
              </div>
            )}
            {contactAsk === "dropped" && <p role="status" className="text-sm font-semibold sm:col-span-2">{t.contactDropped}</p>}
          </div>
        )}
        {step === 2 && (
          <>
            <p className="mt-1 text-ink-2">{t.habitsText}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {HABITS.map((h) => {
                const on = habits.includes(h);
                return (
                  <button key={h} type="button" aria-pressed={on} onClick={() => setHabits(on ? habits.filter((x) => x !== h) : [...habits, h])} className={chipClass(on)}>
                    {common.habits[h]}
                  </button>
                );
              })}
            </div>
          </>
        )}
        {step === 3 && (
          <>
            <p className="mt-1 text-ink-2">{t.budgetText}</p>
            <label className="mt-4 block text-sm font-bold">{t.budget}<input type="number" inputMode="numeric" min={0} max={5000} value={budget} onChange={(e) => setBudget(e.target.value)} className={inputClass} /></label>
          </>
        )}
        {step === 4 && (
          <>
            <p className="mt-1 text-ink-2">{t.cityText}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {(["", ...CITIES] as const).map((c) => (
                <button key={c} type="button" aria-pressed={city === c} onClick={() => setCity(c)} className={chipClass(city === c)}>
                  {c || t.anyCity}
                </button>
              ))}
            </div>
          </>
        )}
        {step === 5 && (
          <>
            <p className="mt-1 text-ink-2">{t.moveText}</p>
            <label className="mt-4 block text-sm font-bold">{t.moveIn}<input type="date" value={moveIn} onChange={(e) => setMoveIn(e.target.value)} className={inputClass} /></label>
          </>
        )}
      </div>

      {!initial?.isAdult && step === 0 && (
        <label className="mt-3 flex min-h-11 cursor-pointer items-center gap-3 font-semibold">
          <input id="adult" type="checkbox" checked={adult} aria-invalid={adultError} aria-describedby={adultError ? "adult-error" : undefined} onChange={(e) => { setAdult(e.target.checked); setAdultError(false); }} className="h-5 w-5 accent-depth" />
          {t.adult}
        </label>
      )}
      {adultError && !adult && <p id="adult-error" role="alert" className="text-sm font-semibold text-destructive">{t.adultNeeded}</p>}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4">
        <Button type="button" variant="ghost" disabled={step === 0} onClick={() => go(step - 1)}>{t.back}</Button>
        <div className="flex gap-2">
          {step < LAST && <Button type="button" variant="outline" disabled={busy} onClick={() => void advance(false)}>{t.skip}</Button>}
          <Button type="submit" variant={step === LAST ? "warm" : "default"} disabled={busy}>{step === LAST ? t.finish : t.next}</Button>
        </div>
      </div>
    </form>
    <aside className="grid gap-4">
      <div className="ground-sun rounded-[2rem] p-5 shadow-card md:p-6">
        <h2 className="type-subtitle">{u.yourCard}</h2>
        <div className="mt-3 flex items-center gap-4">
          <div aria-hidden className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl text-2xl"><ProfilePhoto profile={preview} /></div>
          <p className="min-w-0 break-words text-lg font-bold">{preview.name}{age && `, ${age}`}</p>
        </div>
        {city || budget || habits.length ? (
          <ul className="mt-3 flex flex-wrap gap-1.5 text-xs font-bold">
            {city && <li className="rounded-full bg-white px-3 py-1">{city}</li>}
            {budget && <li className="rounded-full bg-white px-3 py-1">{common.labels.budget} €{budget}</li>}
            {habits.map((h) => <li key={h} className="rounded-full bg-white px-3 py-1">{common.habits[h]}</li>)}
          </ul>
        ) : (
          <p className="mt-3 text-sm">{u.cardEmpty}</p>
        )}
      </div>
    </aside>
    </div>
  );
}

export default function RoommateProfile() {
  usePageTitle(common.pageTitles.profile);
  const { user } = useAuth();
  /* Loaded once: saving a step must not reset the form. */
  const [loaded, setLoaded] = useState<{ profile: Profile | null } | null>(null);
  useEffect(() => {
    let live = true;
    store.profiles.mine().then((profile) => live && setLoaded({ profile }), () => live && setLoaded({ profile: null }));
    return () => {
      live = false;
    };
  }, []);

  return (
    <>
      <AppHero title={t.title} lead={t.lead} pose="portrait" compact />
      {loaded && <Wizard initial={loaded.profile} fallbackName={user?.name ?? t.fallbackName} />}
    </>
  );
}
