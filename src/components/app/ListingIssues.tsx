import LibiLine from "@/components/family/LibiLine";
import type { ListingIssue } from "@/data/listingCheck";
import { appText } from "@/i18n/en/app";
import { common } from "@/i18n/en/common";

/** Why a listing or post cannot be saved. */
export default function ListingIssues({ issues }: { issues: ListingIssue[] }) {
  if (!issues.length) return null;
  return (
    <div role="alert" className="rounded-2xl border-2 border-destructive/60 bg-destructive/5 p-4 text-sm">
      <p className="font-bold">{appText.flatForm.fix}</p>
      <ul className="mt-1 list-disc space-y-1 pl-5">
        {issues.map((i) => (
          <li key={i.kind}>
            {common.listingIssues[i.kind]}
            {i.kind !== "energy" && <> {appText.flatForm.found(i.match)}</>}
          </li>
        ))}
      </ul>
      {issues.some((i) => i.kind !== "energy") && <LibiLine className="mt-3">{appText.flatForm.libi}</LibiLine>}
    </div>
  );
}
