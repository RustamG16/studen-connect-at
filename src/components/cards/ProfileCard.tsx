import type { ReactNode } from "react";
import type { RoommateProfile } from "@/data/types";
import { common } from "@/i18n/en/common";
import { cn } from "@/lib/utils";
import ExampleBadge from "./ExampleBadge";

const tints = ["bg-primary/35", "bg-warm/45", "bg-depth/25"];
/* "(You)" after a name is not part of it. */
const initials = (name: string) => name.replace(/\([^)]*\)/g, "").trim().split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase()).join("");

/** Photo, or initials on a tint: a profile works without a picture. */
export function ProfilePhoto({ profile, className }: { profile: RoommateProfile; className?: string }) {
  if (profile.photo) return <img src={profile.photo} alt={`${common.labels.photoOf} ${profile.name}`} draggable={false} className={cn("h-full w-full object-cover", className)} />;
  const tint = tints[[...profile.id].reduce((n, c) => n + c.charCodeAt(0), 0) % tints.length];
  return (
    <div role="img" aria-label={profile.name} className={cn("flex h-full w-full items-center justify-center font-extrabold text-ink", tint, className)}>
      {initials(profile.name)}
    </div>
  );
}

interface ProfileCardProps {
  profile: RoommateProfile;
  /** "deck": tall swipe card. "row": compact, for matches and the group. */
  variant?: "deck" | "row";
  /** Buttons under the card (row) or inside its foot (deck). */
  actions?: ReactNode;
  className?: string;
}

function facts(p: RoommateProfile) {
  const out: string[] = [];
  if (p.city) out.push(p.city);
  if (p.budget != null) out.push(`${common.labels.budget} €${p.budget}`);
  if (p.moveIn) out.push(`${common.labels.moveIn} ${new Date(p.moveIn).toLocaleDateString("en-GB", { month: "short", year: "numeric" })}`);
  return out;
}

export default function ProfileCard({ profile, variant = "deck", actions, className }: ProfileCardProps) {
  const chips = (
    <ul className="flex flex-wrap gap-1.5 text-xs font-semibold">
      {facts(profile).map((f) => (
        <li key={f} className="rounded-full bg-accent px-2.5 py-1">{f}</li>
      ))}
      {profile.habits?.map((h) => (
        <li key={h} className="rounded-full bg-muted px-2.5 py-1 text-ink-2">{common.habits[h]}</li>
      ))}
    </ul>
  );
  const name = (
    <h3 className={variant === "deck" ? "type-subtitle" : "text-base"}>
      {profile.name}
      {profile.age ? <span className="ml-2 font-medium text-ink-2">{profile.age} {common.labels.age}</span> : null}
    </h3>
  );

  if (variant === "row") {
    return (
      <article className={cn("surface-card flex flex-wrap items-start gap-4 p-4", className)}>
        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl text-xl">
          <ProfilePhoto profile={profile} />
        </div>
        <div className="min-w-0 flex-1 basis-48 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            {name}
            {profile.isExample && <ExampleBadge kind="profile" />}
          </div>
          {chips}
        </div>
        {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
      </article>
    );
  }

  return (
    <article className={cn("surface-card flex flex-col overflow-hidden rounded-3xl", className)}>
      <div className="relative aspect-[4/3] w-full overflow-hidden text-7xl">
        <ProfilePhoto profile={profile} />
        {profile.isExample && <ExampleBadge kind="profile" className="absolute left-3 top-3" />}
      </div>
      <div className="space-y-3 p-5">
        {name}
        {profile.about && <p className="line-clamp-3 text-sm text-ink-2">{profile.about}</p>}
        {chips}
        {actions && <div className="flex justify-center gap-3 pt-2">{actions}</div>}
      </div>
    </article>
  );
}
