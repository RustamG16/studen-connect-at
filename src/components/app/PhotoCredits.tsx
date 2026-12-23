import { ChevronDown } from "lucide-react";
import { appText } from "@/i18n/en/app";
import { allCredits } from "./photos";

const t = appText.photos;

/** Where the example pictures come from. Data: public/flats/examples/manifest.json. */
export default function PhotoCredits() {
  return (
    <details className="group w-fit max-w-full justify-self-start text-sm open:w-full open:rounded-3xl open:bg-surface open:px-5 open:py-2 open:shadow-card">
      <summary className="flex min-h-11 w-fit cursor-pointer items-center gap-1 font-bold underline underline-offset-4">
        {t.credits}
        <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden />
      </summary>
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
