import { useEffect, useRef, useState, type ChangeEvent, type FormEvent, type InputHTMLAttributes, type ReactNode } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Camera, ImageOff, X } from "lucide-react";
import ListingIssues from "@/components/app/ListingIssues";
import { failed, inputClass, savedMessage } from "@/components/app/util";
import EmptyState from "@/components/cards/EmptyState";
import AppHero from "@/components/app/AppHero";
import LibiLine from "@/components/family/LibiLine";
import { usePageTitle } from "@/components/layout/usePageTitle";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { checkListingText, hasEnergyInfo } from "@/data/listingCheck";
import { emailOk } from "@/components/public/AuthFrame";
import { store } from "@/data/store";
import { CITIES, ENERGY_CLASSES, ENERGY_EXEMPTIONS, type City, type EnergyClass, type EnergyExemption, type Flat, type FlatInput } from "@/data/types";
import { appText } from "@/i18n/en/app";
import { common } from "@/i18n/en/common";
import { asset } from "@/lib/asset";
import { imageToDataUrl } from "@/lib/image";
import { cn } from "@/lib/utils";

const t = appText.flatForm;
const u = appText.ui;
const MAX_PHOTOS = 6;

type Errors = Partial<Record<string, string>>;

const Note = ({ id, error }: { id: string; error?: string }) =>
  error ? <p id={`${id}-error`} className="mt-1 text-sm font-semibold text-destructive">{error}</p> : null;

/** What the browser needs to say "this field is wrong" to a screen reader. */
const marks = (id: string, error?: string, extra?: boolean) => ({
  id: `flat-${id}`,
  "aria-invalid": !!error || !!extra,
  "aria-describedby": [error && `flat-${id}-error`, extra && `flat-${id}-issues`].filter(Boolean).join(" ") || undefined,
});

/* Label, control and messages sit on three shared grid rows, so neighbours stay level with and without errors. */
const cell = "row-span-3 grid grid-rows-subgrid gap-y-0";
const cellLabel = "self-end text-sm font-bold";

function Field({ name, label, value, onChange, wide, error, children, ...input }: Omit<InputHTMLAttributes<HTMLInputElement>, "onChange"> & { name: string; label: string; value: string; onChange: (v: string) => void; wide?: boolean; error?: string; children?: ReactNode }) {
  return (
    <div className={cn(cell, wide && "sm:col-span-2")}>
      <label htmlFor={`flat-${name}`} className={cellLabel}>{label}</label>
      <input {...input} {...marks(name, error, !!children)} value={value} onChange={(e) => onChange(e.target.value)} className={`${inputClass} ${error || children ? "!border-destructive" : ""}`} />
      <div>
        <Note id={`flat-${name}`} error={error} />
        {children}
      </div>
    </div>
  );
}

function initialValues(flat: Flat | null, last: Flat | undefined, email: string) {
  const r = flat?.realtor ?? last?.realtor;
  const s = (v: unknown) => (v == null ? "" : String(v));
  return {
    title: s(flat?.title), city: s(flat?.city ?? "Klagenfurt"), district: s(flat?.district), rent: s(flat?.rent), costs: s(flat?.costs),
    deposit: s(flat?.deposit), size: s(flat?.size), rooms: s(flat?.rooms), availableFrom: s(flat?.availableFrom),
    description: s(flat?.description), features: flat?.features.join(", ") ?? "",
    hwb: s(flat?.hwb), eeb: s(flat?.eeb), fgee: s(flat?.fgee), energyClass: s(flat?.energyClass), energyExemption: s(flat?.energyExemption),
    name: s(r?.name), company: s(r?.company), email: s(r?.email ?? email), phone: s(r?.phone), address: s(r?.address), registration: s(r?.registration),
  };
}

function Form({ flat, last }: { flat: Flat | null; last?: Flat }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [v, setV] = useState(() => initialValues(flat, last, user?.email ?? ""));
  const [firstHere, setFirstHere] = useState(flat?.firstHere ?? false);
  const [photos, setPhotos] = useState<string[]>(flat?.photos ?? []);
  const [photoError, setPhotoError] = useState("");
  const [tried, setTried] = useState(false);
  const [busy, setBusy] = useState(false);
  const picker = useRef<HTMLInputElement>(null);
  const bind = (key: keyof typeof v) => ({ value: v[key], onChange: (value: string) => setV((c) => ({ ...c, [key]: value })) });
  const opt = (s: string) => s.trim() || undefined;
  const num = (s: string) => (s === "" ? undefined : Number(s));

  const input = (): FlatInput => ({
    title: v.title.trim(), city: v.city as City, district: opt(v.district), rent: Number(v.rent), costs: Number(v.costs),
    deposit: num(v.deposit), size: Number(v.size), rooms: Number(v.rooms), availableFrom: v.availableFrom,
    description: v.description.trim(), features: v.features.split(",").map((f) => f.trim()).filter(Boolean),
    photos, firstHere,
    hwb: num(v.hwb), eeb: num(v.eeb), fgee: num(v.fgee), energyClass: (v.energyClass || undefined) as EnergyClass | undefined,
    energyExemption: (v.energyExemption || undefined) as EnergyExemption | undefined,
    realtor: { name: v.name.trim(), company: opt(v.company), email: v.email.trim(), phone: opt(v.phone), address: v.address.trim(), registration: opt(v.registration) },
  });

  /* Wording is checked while typing, at the field it is in. The other messages show after a save attempt. */
  const wording = {
    title: checkListingText(v.title),
    description: checkListingText(v.description),
    features: checkListingText(v.features),
    district: checkListingText(v.district),
    name: checkListingText(v.name),
    company: checkListingText(v.company),
    address: checkListingText(v.address),
    registration: checkListingText(v.registration),
  };
  const issuesAt = (key: keyof typeof wording) =>
    wording[key].length ? <div id={`flat-${key}-issues`} className="mt-2"><ListingIssues issues={wording[key]} /></div> : null;

  /* Keys are in page order, so the first one with a message gets the focus. */
  const validate = (): Errors => {
    const e = t.errors;
    const whole = (s: string, min: number) => Number.isInteger(Number(s)) && Number(s) >= min;
    const need = (s: string, min: number) => (s === "" ? e.required : whole(s, min) ? undefined : e.whole(min));
    const positive = (s: string) => (s === "" || Number(s) >= 0 ? undefined : e.negative);
    const text = (s: string) => (s.trim() ? undefined : e.required);
    return {
      title: text(v.title),
      rent: need(v.rent, 1),
      costs: need(v.costs, 0),
      deposit: v.deposit === "" || whole(v.deposit, 0) ? undefined : e.whole(0),
      size: need(v.size, 1),
      rooms: need(v.rooms, 1),
      availableFrom: v.availableFrom ? undefined : e.date,
      description: text(v.description),
      hwb: positive(v.hwb),
      eeb: positive(v.eeb),
      fgee: positive(v.fgee),
      name: text(v.name),
      email: emailOk(v.email) ? undefined : e.email,
      address: text(v.address),
    };
  };
  const errors: Errors = tried ? validate() : {};
  const energyMissing = tried && !hasEnergyInfo(input());

  const firstBad = (): string | undefined => {
    const found = validate();
    const energy = hasEnergyInfo(input()) ? undefined : v.hwb === "" ? "hwb" : v.eeb === "" ? "eeb" : "energyClass";
    const order = ["title", "district", "rent", "costs", "deposit", "size", "rooms", "availableFrom", "description", "features", "hwb", "eeb", "fgee", "energy", "name", "company", "email", "address", "registration"];
    for (const key of order) {
      if (key === "energy") {
        if (energy) return energy;
      } else if (found[key] || (key in wording && wording[key as keyof typeof wording].length)) return key;
    }
  };

  const addPhotos = async (event: ChangeEvent<HTMLInputElement>) => {
    const picked = [...(event.target.files ?? [])];
    event.target.value = "";
    setPhotoError(picked.length > MAX_PHOTOS - photos.length ? t.photoMax(MAX_PHOTOS) : "");
    for (const file of picked.slice(0, MAX_PHOTOS - photos.length)) {
      try {
        const url = await imageToDataUrl(file, 960);
        setPhotos((current) => (current.length < MAX_PHOTOS ? [...current, url] : current));
      } catch {
        setPhotoError(t.photoFailed);
      }
    }
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setTried(true);
    const bad = firstBad();
    if (bad) {
      /* Focus the field, then bring the reason itself on screen (after React has drawn it). */
      requestAnimationFrame(() => {
        const field = document.getElementById(`flat-${bad}`);
        field?.focus({ preventScroll: true });
        const reason =
          document.getElementById(`flat-${bad}-issues`) ??
          document.getElementById(`flat-${bad}-error`) ??
          document.getElementById("flat-energy-error") ??
          field;
        reason?.scrollIntoView({ block: "center" });
      });
      return;
    }
    setBusy(true);
    try {
      if (flat) await store.flats.update(flat.id, input());
      else await store.flats.create(input());
      savedMessage();
      navigate("/realtor");
    } catch {
      failed();
      setBusy(false);
    }
  };
  const card = "surface-card grid gap-4 rounded-[2rem] p-5 sm:grid-cols-2 md:p-7";
  const whole = { type: "number", min: 0, step: 1, inputMode: "numeric" as const };

  return (
    <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)] xl:gap-6">
    <form onSubmit={submit} noValidate className="min-w-0 space-y-4">
      <section className={card}>
        <h2 className="type-subtitle sm:col-span-2">{t.flat}</h2>
        <Field name="title" label={t.title} required maxLength={120} wide error={errors.title} {...bind("title")}>
          {wording.title.length ? <div id="flat-title-issues" className="mt-2"><ListingIssues issues={wording.title} /></div> : null}
        </Field>
        <div className={cell}>
          <label htmlFor="flat-city" className={cellLabel}>{t.city}</label>
          <select id="flat-city" value={v.city} onChange={(e) => bind("city").onChange(e.target.value)} className={inputClass}>
            {CITIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <Field name="district" label={t.district} maxLength={60} {...bind("district")}>{issuesAt("district")}</Field>
        <Field name="rent" error={errors.rent} label={t.rent} required {...whole} min={1} {...bind("rent")} />
        <Field name="costs" error={errors.costs} label={t.costs} required {...whole} {...bind("costs")} />
        <Field name="deposit" error={errors.deposit} label={t.deposit} {...whole} {...bind("deposit")} />
        <Field name="size" error={errors.size} label={t.size} required {...whole} min={1} {...bind("size")} />
        <Field name="rooms" error={errors.rooms} label={t.rooms} required {...whole} min={1} {...bind("rooms")} />
        <Field name="availableFrom" error={errors.availableFrom} label={t.from} required type="date" {...bind("availableFrom")} />
        <div className="sm:col-span-2">
          <label className="block text-sm font-bold">
            {t.description}
            <textarea required rows={5} maxLength={3000} {...marks("description", errors.description, wording.description.length > 0)} value={v.description} onChange={(e) => bind("description").onChange(e.target.value)} className={`${inputClass} ${errors.description || wording.description.length ? "!border-destructive" : ""}`} />
          </label>
          <Note id="flat-description" error={errors.description} />
          {wording.description.length > 0 && <div id="flat-description-issues" className="mt-2"><ListingIssues issues={wording.description} /></div>}
          <p className="mt-1 text-xs text-ink-2">{t.wording}</p>
        </div>
        <Field name="features" label={t.features} wide {...bind("features")}>
          {wording.features.length ? <div id="flat-features-issues" className="mt-2"><ListingIssues issues={wording.features} /></div> : null}
        </Field>
        <div className="sm:col-span-2">
          <p className="text-sm font-bold">{t.photos}</p>
          <p className="text-xs text-ink-2">{t.photosHint(MAX_PHOTOS)}</p>
          {!!photos.length && (
            <ul className="mt-2 flex flex-wrap gap-2">
              {photos.map((src, i) => (
                <li key={src} className="relative">
                  <img src={asset(src)} alt={t.photoAlt(i + 1)} className="h-24 w-32 rounded-xl object-cover" />
                  <button type="button" aria-label={t.photoRemove(i + 1)} onClick={() => setPhotos((c) => c.filter((_, x) => x !== i))} className="absolute right-1 top-1 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-card">
                    <X className="h-4 w-4" aria-hidden />
                  </button>
                </li>
              ))}
            </ul>
          )}
          <input ref={picker} type="file" accept="image/*" multiple onChange={(e) => void addPhotos(e)} className="sr-only" tabIndex={-1} aria-hidden />
          <Button type="button" variant="outline" className="mt-2" disabled={photos.length >= MAX_PHOTOS} onClick={() => picker.current?.click()}>
            <Camera aria-hidden />
            {photos.length ? t.photoMore : t.photoAdd}
          </Button>
          <p role="status" className="mt-1 text-sm font-semibold text-destructive">{photoError}</p>
        </div>
        <label className="flex min-h-11 cursor-pointer items-center gap-3 font-semibold sm:col-span-2">
          <input type="checkbox" checked={firstHere} onChange={(e) => setFirstHere(e.target.checked)} className="h-5 w-5 accent-depth" />
          {t.firstHere}
        </label>
      </section>
      <section className={card}>
        <div className="sm:col-span-2">
          <h2 className="type-subtitle">{t.energy}</h2>
          <p className="text-sm text-ink-2">{t.energyHint}</p>
          <p className="mt-1 text-sm font-bold">{t.energyRule}</p>
          {energyMissing && <p id="flat-energy-error" role="alert" className="mt-1 text-sm font-semibold text-destructive">{common.listingIssues.energy}</p>}
        </div>
        <Field name="hwb" error={errors.hwb} label={t.hwb} type="number" min={0} step="any" {...bind("hwb")} />
        <Field name="eeb" error={errors.eeb} label={t.eeb} type="number" min={0} step="any" {...bind("eeb")} />
        <Field name="fgee" error={errors.fgee} label={t.fgee} type="number" min={0} step="any" {...bind("fgee")} />
        <div className={cell}>
          <label htmlFor="flat-energyClass" className={cellLabel}>{t.energyClass}</label>
          <select id="flat-energyClass" value={v.energyClass} onChange={(e) => bind("energyClass").onChange(e.target.value)} className={inputClass}>
            <option value="">{t.none}</option>
            {ENERGY_CLASSES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div className={cell}>
          <label htmlFor="flat-exemption" className={cellLabel}>{t.exemption}</label>
          <select id="flat-exemption" value={v.energyExemption} onChange={(e) => bind("energyExemption").onChange(e.target.value)} className={inputClass}>
            <option value="">{t.none}</option>
            {ENERGY_EXEMPTIONS.map((x) => <option key={x} value={x}>{common.exemptions[x]}</option>)}
          </select>
        </div>
      </section>
      <section className={card}>
        <div className="sm:col-span-2">
          <h2 className="type-subtitle">{t.trader}</h2>
          <p className="text-sm text-ink-2">{t.traderWhy}</p>
        </div>
        <Field name="name" error={errors.name} label={t.name} required {...bind("name")}>{issuesAt("name")}</Field>
        <Field name="company" label={t.company} {...bind("company")}>{issuesAt("company")}</Field>
        <Field name="email" error={errors.email} label={t.email} required type="email" {...bind("email")} />
        <Field name="phone" label={t.phone} type="tel" {...bind("phone")} />
        <Field name="address" error={errors.address} label={t.address} required wide {...bind("address")}>{issuesAt("address")}</Field>
        <Field name="registration" label={t.registration} wide {...bind("registration")}>{issuesAt("registration")}</Field>
      </section>
      <p role="alert" className="text-sm font-semibold text-destructive">{tried && firstBad() ? t.fixMarked : ""}</p>
      <div className="flex gap-2">
        <Button type="submit" variant="warm" size="lg" disabled={busy}>{flat ? t.save : t.publish}</Button>
        <Button variant="outline" size="lg" asChild><Link to="/realtor">{t.cancel}</Link></Button>
      </div>
    </form>
    <aside className="hidden space-y-4 xl:sticky xl:top-6 xl:block">
      <div className="ground-sun rounded-[2rem] p-6 shadow-card">
        <h2 className="type-subtitle">{u.preview}</h2>
        <div className="relative mt-3 flex aspect-[4/3.4] flex-col justify-end overflow-hidden rounded-[1.75rem] shadow-card">
          {photos[0] ? (
            <>
              <img src={asset(photos[0])} alt="" className="absolute inset-0 h-full w-full object-cover" />
              <span aria-hidden className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-black/85 via-black/45 to-transparent" />
            </>
          ) : (
            <div className="ground-lagoon absolute inset-0 flex flex-col items-center gap-2 px-4 pt-[18%]">
              <ImageOff className="h-8 w-8 text-depth" aria-hidden />
              <p className="text-center text-sm font-bold">{u.previewPhoto}</p>
            </div>
          )}
          <div className={cn("relative flex flex-col items-start gap-1.5 break-words p-4 text-white", !photos[0] && "bg-ink/90")}>
            <p className="rounded-full bg-white px-3 py-1 font-extrabold text-ink">€{(Number(v.rent) || 0) + (Number(v.costs) || 0)} <span className="text-xs font-semibold">{common.labels.perMonth}</span></p>
            <p className="font-bold leading-snug">{v.title.trim() || u.previewTitle}</p>
            <p className="text-sm text-white/90">{[v.district.trim(), v.city].filter(Boolean).join(", ")}</p>
          </div>
        </div>
        <LibiLine face={false} className="mt-4">{t.libi}</LibiLine>
      </div>
    </aside>
    </div>
  );
}

export default function FlatForm() {
  const { id } = useParams();
  const { user } = useAuth();
  usePageTitle(common.pageTitles.flatForm);
  /* Loaded once, so a save elsewhere never resets what is being typed. */
  const [loaded, setLoaded] = useState<{ flat: Flat | null; last?: Flat } | null>(null);
  useEffect(() => {
    let live = true;
    setLoaded(null);
    Promise.all([id ? store.flats.get(id) : null, store.flats.list({ ownerId: user?.id })]).then(
      ([flat, mine]) => live && setLoaded({ flat: flat && flat.ownerId === user?.id ? flat : null, last: mine[0] }),
      () => live && setLoaded({ flat: null }),
    );
    return () => {
      live = false;
    };
  }, [id, user?.id]);

  return (
    <div>
      <AppHero title={id ? t.editTitle : t.newTitle} lead={t.lead} pose="box" compact />
      {loaded && (id && !loaded.flat ? (
        <EmptyState title={t.notFound}>
          <Button asChild><Link to="/realtor">{t.back}</Link></Button>
        </EmptyState>
      ) : (
        <Form key={id ?? "new"} flat={loaded.flat} last={loaded.last} />
      ))}
    </div>
  );
}
