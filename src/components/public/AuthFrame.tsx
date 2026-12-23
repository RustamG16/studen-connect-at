import LibiLine from "@/components/family/LibiLine";
import type { InputHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router-dom";
import { Mascot, type MascotPose } from "@/components/family/Mascot";
import PageShell from "@/components/layout/PageShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useHeroEntrance, useFloat } from "@/lib/motion";

/** Log in, sign up and forgot password: one card, Libi beside it on wider screens. */
export default function AuthFrame({ title, lead, libi, pose = "welcome", children }: { title: string; lead?: string; /** Libi's helper line. */ libi?: string; pose?: MascotPose; children: ReactNode }) {
  const hero = useHeroEntrance();
  const float = useFloat();
  return (
    <PageShell title={title}>
      <div ref={hero} className="page-shell grid items-center gap-10 pb-20 pt-4 md:grid-cols-[1fr_minmax(0,28rem)]">
        <div ref={float} className="hidden flex-col items-center gap-4 md:flex">
          <Mascot pose={pose} size={320} priority />
          {libi && <LibiLine face={false}>{libi}</LibiLine>}
        </div>
        <div className="surface-card rounded-3xl p-6 sm:p-8">
          <h1 data-split className="type-title">{title}</h1>
          {lead && <p data-hero-fade className="mt-2 text-ink-2">{lead}</p>}
          <div className="mt-6 space-y-5">{children}</div>
        </div>
      </div>
    </PageShell>
  );
}

export function Field({ id, label, hint, error, ...input }: { id: string; label: string; hint?: string; /** Our own message; the forms are noValidate. */ error?: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-bold">{label}</label>
      <Input id={id} name={id} className={`h-12 rounded-xl ${error ? "border-destructive" : ""}`} aria-invalid={!!error} aria-describedby={[error && `${id}-error`, hint && `${id}-hint`].filter(Boolean).join(" ") || undefined} {...input} />
      {error && <p id={`${id}-error`} className="mt-1 text-sm font-semibold text-destructive">{error}</p>}
      {hint && <p id={`${id}-hint`} className="mt-1 text-sm text-ink-2">{hint}</p>}
    </div>
  );
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const emailOk = (value: string) => EMAIL.test(value.trim());

/** True when nothing failed; otherwise focuses the first field with a message. */
export function firstError(errors: Record<string, string | undefined>): boolean {
  const id = Object.keys(errors).find((key) => errors[key]);
  if (id) document.getElementById(id)?.focus();
  return !id;
}

export function SignedIn({ text, action, to }: { text: string; action: string; to: string }) {
  return (
    <>
      <p>{text}</p>
      <Button asChild size="lg" className="w-full">
        <Link to={to}>{action}</Link>
      </Button>
    </>
  );
}
