import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { common } from "@/i18n/en/common";
import { cn } from "@/lib/utils";

const tones = { teal: "bg-primary", warm: "bg-warm", plain: "bg-accent" };

interface PriceCardProps {
  name: string;
  price: string;
  features: string[];
  /** Tint of the column head. */
  tone?: keyof typeof tones;
  description?: string;
  /** Market figure, reason, anything under the list. */
  footnote?: ReactNode;
  /** The button. */
  action: ReactNode;
  /** Defaults to "Proposal, owner decides". */
  note?: string;
  className?: string;
}

export default function PriceCard({ name, price, features, tone = "plain", description, footnote, action, note = common.labels.proposal, className }: PriceCardProps) {
  return (
    <article data-reveal className={cn("surface-card flex flex-col overflow-hidden rounded-3xl", className)}>
      <div className={cn("p-6 text-ink", tones[tone])}>
        <h3 className="type-subtitle">{name}</h3>
        <p className="mt-2 text-4xl font-extrabold tracking-tight">{price}</p>
        <p className="mt-1 text-sm font-semibold">{note}</p>
      </div>
      <div className="flex flex-1 flex-col gap-4 p-6">
        {description && <p className="text-ink-2">{description}</p>}
        <ul className="space-y-2">
          {features.map((f) => (
            <li key={f} className="flex gap-2 text-sm">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-depth" aria-hidden />
              {f}
            </li>
          ))}
        </ul>
        {footnote && <div className="text-sm text-ink-2">{footnote}</div>}
        <div className="mt-auto pt-2 [&>*]:w-full">{action}</div>
      </div>
    </article>
  );
}
