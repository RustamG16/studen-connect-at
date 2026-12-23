import { useEffect, useRef, useState, type ChangeEvent, type FormEvent, type InputHTMLAttributes } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Camera, X } from "lucide-react";
import ListingIssues from "@/components/app/ListingIssues";
import { failed, inputClass, savedMessage } from "@/components/app/util";
import EmptyState from "@/components/cards/EmptyState";
import PageHeader from "@/components/layout/PageHeader";
import { usePageTitle } from "@/components/layout/usePageTitle";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { checkListing, checkListingText, type ListingIssue } from "@/data/listingCheck";
import { ListingError, store } from "@/data/store";
import { CITIES, ENERGY_CLASSES, ENERGY_EXEMPTIONS, type City, type EnergyClass, type EnergyExemption, type Flat, type FlatInput } from "@/data/types";
import { appText } from "@/i18n/en/app";
import { common } from "@/i18n/en/common";
import { asset } from "@/lib/asset";
import { imageToDataUrl } from "@/lib/image";

const t = appText.flatForm;
const MAX_PHOTOS = 6;

function Field({ label, value, onChange, wide, ...input }: Omit<InputHTMLAttributes<HTMLInputElement>, "onChange"> & { label: string; value: string; onChange: (v: string) => void; wide?: boolean }) {
  return (
    <label className={`block text-sm font-bold ${wide ? "sm:col-span-2" : ""}`}>
      {label}
      <input {...input} value={value} onChange={(e) => onChange(e.target.value)} className={inputClass} />
    </label>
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
  const [rejected, setRejected] = useState<ListingIssue[]>([]);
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

  /* Wording is checked while typing; the energy rule shows after a save attempt. */
  const wording = checkListingText([v.title, v.description, v.features].join(" \n "));
  const issues = [...wording, ...rejected.filter((i) => i.kind === "energy" && checkListing(input()).some((x) => x.kind === "energy"))];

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
    const found = checkListing(input());
    setRejected(found);
    if (found.length) return;
    setBusy(true);
    try {
      if (flat) await store.flats.update(flat.id, input());
      else await store.flats.create(input());
      savedMessage();
      navigate("/realtor");
    } catch (error) {
      if (error instanceof ListingError) setRejected(error.issues);
      else failed();
      setBusy(false);
    }
  };
  const card = "surface-card grid gap-4 p-5 sm:grid-cols-2 md:p-6";
  const whole = { type: "number", min: 0, step: 1, inputMode: "numeric" as const };

  return (
    <form onSubmit={submit} className="space-y-4">
      <section className={card}>
        <h2 className="type-subtitle sm:col-span-2">{t.flat}</h2>
        <Field label={t.title} required maxLength={120} wide {...bind("title")} />
        <label className="block text-sm font-bold">
          {t.city}
          <select value={v.city} onChange={(e) => bind("city").onChange(e.target.value)} className={inputClass}>
            {CITIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
        <Field label={t.district} maxLength={60} {...bind("district")} />
        <Field label={t.rent} required {...whole} min={1} {...bind("rent")} />
        <Field label={t.costs} required {...whole} {...bind("costs")} />
        <Field label={t.deposit} {...whole} {...bind("deposit")} />
        <Field label={t.size} required {...whole} min={1} {...bind("size")} />
        <Field label={t.rooms} required {...whole} min={1} {...bind("rooms")} />
        <Field label={t.from} required type="date" {...bind("availableFrom")} />
        <label className="block text-sm font-bold sm:col-span-2">
          {t.description}
          <textarea required rows={5} maxLength={3000} value={v.description} onChange={(e) => bind("description").onChange(e.target.value)} className={inputClass} />
        </label>
        <p className="text-xs text-ink-2 sm:col-span-2">{t.wording}</p>
        <Field label={t.features} wide {...bind("features")} />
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
        </div>
        <Field label={t.hwb} type="number" min={0} step="any" {...bind("hwb")} />
        <Field label={t.eeb} type="number" min={0} step="any" {...bind("eeb")} />
        <Field label={t.fgee} type="number" min={0} step="any" {...bind("fgee")} />
        <label className="block text-sm font-bold">
          {t.energyClass}
          <select value={v.energyClass} onChange={(e) => bind("energyClass").onChange(e.target.value)} className={inputClass}>
            <option value="">{t.none}</option>
            {ENERGY_CLASSES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
        <label className="block text-sm font-bold">
          {t.exemption}
          <select value={v.energyExemption} onChange={(e) => bind("energyExemption").onChange(e.target.value)} className={inputClass}>
            <option value="">{t.none}</option>
            {ENERGY_EXEMPTIONS.map((x) => <option key={x} value={x}>{common.exemptions[x]}</option>)}
          </select>
        </label>
      </section>
      <section className={card}>
        <div className="sm:col-span-2">
          <h2 className="type-subtitle">{t.trader}</h2>
          <p className="text-sm text-ink-2">{t.traderWhy}</p>
        </div>
        <Field label={t.name} required {...bind("name")} />
        <Field label={t.company} {...bind("company")} />
        <Field label={t.email} required type="email" {...bind("email")} />
        <Field label={t.phone} type="tel" {...bind("phone")} />
        <Field label={t.address} required wide {...bind("address")} />
        <Field label={t.registration} wide {...bind("registration")} />
      </section>
      <ListingIssues issues={issues} />
      <div className="flex gap-2">
        <Button type="submit" variant="warm" size="lg" disabled={busy}>{flat ? t.save : t.publish}</Button>
        <Button variant="outline" size="lg" asChild><Link to="/realtor">{t.cancel}</Link></Button>
      </div>
    </form>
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
    <div className="max-w-3xl">
      <PageHeader title={id ? t.editTitle : t.newTitle} lead={t.lead} />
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
