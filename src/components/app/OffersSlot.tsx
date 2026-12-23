import { partnerOffers } from "@/data/plans";
import { appText } from "@/i18n/en/app";

const t = appText.overview;

/** Settling-in offers from partners, always labelled as advertising. Nothing is rendered while there is no partner. */
export default function OffersSlot() {
  if (!partnerOffers.length) return null;
  return (
    <section aria-labelledby="offers-title" className="mt-10">
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <h2 id="offers-title" className="type-subtitle">{t.offers}</h2>
        <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-bold">{t.advertising}</span>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 wide:grid-cols-4">
        {partnerOffers.map((o) => (
          <a key={o.id} href={o.url} target="_blank" rel="sponsored noopener noreferrer" className="surface-card block p-5">
            <span className="block font-extrabold">{o.title}</span>
            <span className="block text-sm text-ink-2">{o.text}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
