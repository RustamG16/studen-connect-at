import { appText } from "@/i18n/en/app";
import { allCredits } from "./photos";

const t = appText.photos;

/** Where the example pictures come from. Data: public/flats/examples/manifest.json. */
export default function PhotoCredits() {
  return (
    <details className="surface-card rounded-3xl px-5 py-2 text-sm">
      <summary className="flex min-h-11 cursor-pointer items-center font-bold">{t.credits}</summary>
      <p className="text-ink-2">
        {t.intro}{" "}
        <a href="https://unsplash.com/license" target="_blank" rel="noreferrer" className="underline underline-offset-4">{t.licence}</a>
      </p>
      <ul className="grid gap-x-6 pb-3 pt-2 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
        {allCredits.map((c) => (
          <li key={c.sourceUrl}>
            <a href={c.sourceUrl} target="_blank" rel="noreferrer" className="inline-block py-1 underline-offset-4 hover:underline">
              <span className="font-semibold">{c.photographer}</span>: {c.alt.replace(/^Example: /, "")}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
